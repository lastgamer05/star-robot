(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nd="170",bx=0,fm=1,Ex=2,Fd=1,Tx=2,ys=3,Ao=0,$n=1,Pe=2,Os=0,nr=1,ri=2,hm=3,dm=4,Ax=5,Wo=100,Rx=101,Cx=102,Px=103,Lx=104,Ix=200,Dx=201,Ux=202,Nx=203,eh=204,nh=205,Fx=206,Ox=207,zx=208,kx=209,Bx=210,Hx=211,Vx=212,Gx=213,Wx=214,ih=0,sh=1,oh=2,_a=3,rh=4,ah=5,ch=6,lh=7,r2=0,Xx=1,qx=2,Mo=0,a2=1,c2=2,l2=3,Od=4,$x=5,u2=6,f2=7,h2=300,xa=301,Ma=302,uh=303,fh=304,uu=306,hh=1e3,Ko=1001,dh=1002,vi=1003,Yx=1004,Sl=1005,es=1006,Ou=1007,Zo=1008,Ws=1009,d2=1010,p2=1011,Dc=1012,zd=1013,Ro=1014,ns=1015,rs=1016,kd=1017,Bd=1018,ya=1020,m2=35902,g2=1021,v2=1022,Bi=1023,_2=1024,x2=1025,oa=1026,Sa=1027,fu=1028,Hd=1029,M2=1030,Vd=1031,Gd=1033,S0=33776,w0=33777,b0=33778,E0=33779,ph=35840,mh=35841,gh=35842,vh=35843,_h=36196,xh=37492,Mh=37496,yh=37808,Sh=37809,wh=37810,bh=37811,Eh=37812,Th=37813,Ah=37814,Rh=37815,Ch=37816,Ph=37817,Lh=37818,Ih=37819,Dh=37820,Uh=37821,T0=36492,Nh=36494,Fh=36495,y2=36283,Oh=36284,zh=36285,kh=36286,Kx=3200,Zx=3201,S2=0,jx=1,go="",wi="srgb",Fa="srgb-linear",hu="linear",ze="srgb",pr=7680,pm=519,Jx=512,Qx=513,tM=514,w2=515,eM=516,nM=517,iM=518,sM=519,mm=35044,gm="300 es",Ps=2e3,X0=2001;class Oa{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vm=1234567;const xc=Math.PI/180,Uc=180/Math.PI;function fr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function En(n,t,e){return Math.max(t,Math.min(e,n))}function Wd(n,t){return(n%t+t)%t}function oM(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function rM(n,t,e){return n!==t?(e-n)/(t-n):0}function Mc(n,t,e){return(1-e)*n+e*t}function aM(n,t,e,i){return Mc(n,t,1-Math.exp(-e*i))}function cM(n,t=1){return t-Math.abs(Wd(n,t*2)-t)}function lM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function uM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function fM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hM(n,t){return n+Math.random()*(t-n)}function dM(n){return n*(.5-Math.random())}function pM(n){n!==void 0&&(vm=n);let t=vm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mM(n){return n*xc}function gM(n){return n*Uc}function vM(n){return(n&n-1)===0&&n!==0}function _M(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function MM(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+i)/2),u=r((t+i)/2),f=o((t-i)/2),h=r((t-i)/2),d=o((i-t)/2),v=r((i-t)/2);switch(s){case"XYX":n.set(a*u,c*f,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*v,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*v,a*l);break;case"ZYZ":n.set(c*v,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Br(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const q0={DEG2RAD:xc,RAD2DEG:Uc,generateUUID:fr,clamp:En,euclideanModulo:Wd,mapLinear:oM,inverseLerp:rM,lerp:Mc,damp:aM,pingpong:cM,smoothstep:lM,smootherstep:uM,randInt:fM,randFloat:hM,randFloatSpread:dM,seededRandom:pM,degToRad:mM,radToDeg:gM,isPowerOfTwo:vM,ceilPowerOfTwo:_M,floorPowerOfTwo:xM,setQuaternionFromProperEuler:MM,normalize:Wn,denormalize:Br};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(t,e,i,s,o,r,a,c,l){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l)}set(t,e,i,s,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],v=i[8],x=s[0],g=s[3],m=s[6],S=s[1],w=s[4],y=s[7],U=s[2],R=s[5],D=s[8];return o[0]=r*x+a*S+c*U,o[3]=r*g+a*w+c*R,o[6]=r*m+a*y+c*D,o[1]=l*x+u*S+f*U,o[4]=l*g+u*w+f*R,o[7]=l*m+u*y+f*D,o[2]=h*x+d*S+v*U,o[5]=h*g+d*w+v*R,o[8]=h*m+d*y+v*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-i*o*u+i*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*r-a*l,h=a*c-u*o,d=l*o-r*c,v=e*f+i*h+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=f*x,t[1]=(s*l-u*i)*x,t[2]=(a*i-s*r)*x,t[3]=h*x,t[4]=(u*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(r*e-i*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zu.makeScale(t,e)),this}rotate(t){return this.premultiply(zu.makeRotation(-t)),this}translate(t,e){return this.premultiply(zu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zu=new ce;function b2(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function $0(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yM(){const n=$0("canvas");return n.style.display="block",n}const _m={};function lc(n){n in _m||(_m[n]=!0,console.warn(n))}function SM(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function wM(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bM(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ze&&(n.r=zs(n.r),n.g=zs(n.g),n.b=zs(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ze&&(n.r=ra(n.r),n.g=ra(n.g),n.b=ra(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===go?hu:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const xm=[.64,.33,.3,.6,.15,.06],Mm=[.2126,.7152,.0722],ym=[.3127,.329],Sm=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wm=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Fa]:{primaries:xm,whitePoint:ym,transfer:hu,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:Mm,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:xm,whitePoint:ym,transfer:ze,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:Mm,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}});let mr;class EM{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mr===void 0&&(mr=$0("canvas")),mr.width=t.width,mr.height=t.height;const i=mr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=mr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$0("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=zs(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zs(e[i]/255)*255):e[i]=zs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let TM=0;class E2{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:TM++}),this.uuid=fr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ku(s[r].image)):o.push(ku(s[r]))}else o=ku(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?EM.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let AM=0;class Yn extends Oa{constructor(t=Yn.DEFAULT_IMAGE,e=Yn.DEFAULT_MAPPING,i=Ko,s=Ko,o=es,r=Zo,a=Bi,c=Ws,l=Yn.DEFAULT_ANISOTROPY,u=go){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=fr(),this.name="",this.source=new E2(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==h2)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hh:t.x=t.x-Math.floor(t.x);break;case Ko:t.x=t.x<0?0:1;break;case dh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hh:t.y=t.y-Math.floor(t.y);break;case Ko:t.y=t.y<0?0:1;break;case dh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=h2;Yn.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,i=0,s=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],v=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(v+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,y=(d+1)/2,U=(m+1)/2,R=(u+h)/4,D=(f+x)/4,O=(v+g)/4;return w>y&&w>U?w<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(w),s=R/i,o=D/i):y>U?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=R/s,o=O/s):U<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(U),i=D/o,s=O/o),this.set(i,s,o,e),this}let S=Math.sqrt((g-v)*(g-v)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-v)/S,this.y=(f-x)/S,this.z=(h-u)/S,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class RM extends Oa{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:es,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new E2(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends RM{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class T2 extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Ko,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class CM extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Ko,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3];const h=o[r+0],d=o[r+1],v=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=v,t[e+3]=x;return}if(f!==x||c!==h||l!==d||u!==v){let g=1-a;const m=c*h+l*d+u*v+f*x,S=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const U=Math.sqrt(w),R=Math.atan2(U,m*S);g=Math.sin(g*R)/U,a=Math.sin(a*R)/U}const y=a*S;if(c=c*g+h*y,l=l*g+d*y,u=u*g+v*y,f=f*g+x*y,g===1-a){const U=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=U,l*=U,u*=U,f*=U}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=o[r],h=o[r+1],d=o[r+2],v=o[r+3];return t[e]=a*v+u*f+c*d-l*h,t[e+1]=c*v+u*h+l*f-a*d,t[e+2]=l*v+u*d+a*h-c*f,t[e+3]=u*v-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(o/2),h=c(i/2),d=c(s/2),v=c(o/2);switch(r){case"XYZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"YZX":this._x=h*u*f+l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f-h*d*v;break;case"XZY":this._x=h*u*f-l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f+h*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-i*l,this._z=o*u+r*l+i*c-s*a,this._w=r*u-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=r*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=o*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,i=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bm.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*i),u=2*(a*e-o*s),f=2*(o*i-r*e);return this.x=e+c*l+r*f-a*u,this.y=i+c*u+a*l-o*f,this.z=s+c*f+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bu.copy(this).projectOnVector(t),this.sub(Bu)}reflect(t){return this.sub(Bu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bu=new k,bm=new Dn;class Po{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ui):Ui.fromBufferAttribute(o,r),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wl.copy(i.boundingBox)),wl.applyMatrix4(t.matrixWorld),this.union(wl)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qa),bl.subVectors(this.max,qa),gr.subVectors(t.a,qa),vr.subVectors(t.b,qa),_r.subVectors(t.c,qa),to.subVectors(vr,gr),eo.subVectors(_r,vr),Uo.subVectors(gr,_r);let e=[0,-to.z,to.y,0,-eo.z,eo.y,0,-Uo.z,Uo.y,to.z,0,-to.x,eo.z,0,-eo.x,Uo.z,0,-Uo.x,-to.y,to.x,0,-eo.y,eo.x,0,-Uo.y,Uo.x,0];return!Hu(e,gr,vr,_r,bl)||(e=[1,0,0,0,1,0,0,0,1],!Hu(e,gr,vr,_r,bl))?!1:(El.crossVectors(to,eo),e=[El.x,El.y,El.z],Hu(e,gr,vr,_r,bl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ms=[new k,new k,new k,new k,new k,new k,new k,new k],Ui=new k,wl=new Po,gr=new k,vr=new k,_r=new k,to=new k,eo=new k,Uo=new k,qa=new k,bl=new k,El=new k,No=new k;function Hu(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){No.fromArray(n,o);const a=s.x*Math.abs(No.x)+s.y*Math.abs(No.y)+s.z*Math.abs(No.z),c=t.dot(No),l=e.dot(No),u=i.dot(No);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const PM=new Po,$a=new k,Vu=new k;class Zs{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):PM.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$a.subVectors(t,this.center);const e=$a.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($a,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($a.copy(t.center).add(Vu)),this.expandByPoint($a.copy(t.center).sub(Vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gs=new k,Gu=new k,Tl=new k,no=new k,Wu=new k,Al=new k,Xu=new k;let Xd=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gu.copy(t).add(e).multiplyScalar(.5),Tl.copy(e).sub(t).normalize(),no.copy(this.origin).sub(Gu);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Tl),a=no.dot(this.direction),c=-no.dot(Tl),l=no.lengthSq(),u=Math.abs(1-r*r);let f,h,d,v;if(u>0)if(f=r*c-a,h=r*a-c,v=o*u,f>=0)if(h>=-v)if(h<=v){const x=1/u;f*=x,h*=x,d=f*(f+r*h+2*a)+h*(r*f+h+2*c)+l}else h=o,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;else h=-o,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-v?(f=Math.max(0,-(-r*o+a)),h=f>0?-o:Math.min(Math.max(-o,-c),o),d=-f*f+h*(h+2*c)+l):h<=v?(f=0,h=Math.min(Math.max(-o,-c),o),d=h*(h+2*c)+l):(f=Math.max(0,-(r*o+a)),h=f>0?o:Math.min(Math.max(-o,-c),o),d=-f*f+h*(h+2*c)+l);else h=r>0?-o:o,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gu).addScaledVector(Tl,h),d}intersectSphere(t,e){gs.subVectors(t.center,this.origin);const i=gs.dot(this.direction),s=gs.dot(gs)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(o=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(o=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,i,s,o){Wu.subVectors(e,t),Al.subVectors(i,t),Xu.crossVectors(Wu,Al);let r=this.direction.dot(Xu),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;no.subVectors(this.origin,t);const c=a*this.direction.dot(Al.crossVectors(no,Al));if(c<0)return null;const l=a*this.direction.dot(Wu.cross(no));if(l<0||c+l>r)return null;const u=-a*no.dot(Xu);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class ue{constructor(t,e,i,s,o,r,a,c,l,u,f,h,d,v,x,g){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l,u,f,h,d,v,x,g)}set(t,e,i,s,o,r,a,c,l,u,f,h,d,v,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=v,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),o=1/xr.setFromMatrixColumn(t,1).length(),r=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const h=r*u,d=r*f,v=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+v*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=v+d*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*u,d=c*f,v=l*u,x=l*f;e[0]=h+x*a,e[4]=v*a-d,e[8]=r*l,e[1]=r*f,e[5]=r*u,e[9]=-a,e[2]=d*a-v,e[6]=x+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*u,d=c*f,v=l*u,x=l*f;e[0]=h-x*a,e[4]=-r*f,e[8]=v+d*a,e[1]=d+v*a,e[5]=r*u,e[9]=x-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*u,d=r*f,v=a*u,x=a*f;e[0]=c*u,e[4]=v*l-d,e[8]=h*l+x,e[1]=c*f,e[5]=x*l+h,e[9]=d*l-v,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,d=r*l,v=a*c,x=a*l;e[0]=c*u,e[4]=x-h*f,e[8]=v*f+d,e[1]=f,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+v,e[10]=h-x*f}else if(t.order==="XZY"){const h=r*c,d=r*l,v=a*c,x=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+x,e[5]=r*u,e[9]=d*f-v,e[2]=v*f-d,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(LM,t,IM)}lookAt(t,e,i){const s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),io.crossVectors(i,ui),io.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),io.crossVectors(i,ui)),io.normalize(),Rl.crossVectors(ui,io),s[0]=io.x,s[4]=Rl.x,s[8]=ui.x,s[1]=io.y,s[5]=Rl.y,s[9]=ui.y,s[2]=io.z,s[6]=Rl.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],v=i[2],x=i[6],g=i[10],m=i[14],S=i[3],w=i[7],y=i[11],U=i[15],R=s[0],D=s[4],O=s[8],A=s[12],b=s[1],z=s[5],G=s[9],W=s[13],$=s[2],j=s[6],Q=s[10],ot=s[14],J=s[3],vt=s[7],Tt=s[11],zt=s[15];return o[0]=r*R+a*b+c*$+l*J,o[4]=r*D+a*z+c*j+l*vt,o[8]=r*O+a*G+c*Q+l*Tt,o[12]=r*A+a*W+c*ot+l*zt,o[1]=u*R+f*b+h*$+d*J,o[5]=u*D+f*z+h*j+d*vt,o[9]=u*O+f*G+h*Q+d*Tt,o[13]=u*A+f*W+h*ot+d*zt,o[2]=v*R+x*b+g*$+m*J,o[6]=v*D+x*z+g*j+m*vt,o[10]=v*O+x*G+g*Q+m*Tt,o[14]=v*A+x*W+g*ot+m*zt,o[3]=S*R+w*b+y*$+U*J,o[7]=S*D+w*z+y*j+U*vt,o[11]=S*O+w*G+y*Q+U*Tt,o[15]=S*A+w*W+y*ot+U*zt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],v=t[3],x=t[7],g=t[11],m=t[15];return v*(+o*c*f-s*l*f-o*a*h+i*l*h+s*a*d-i*c*d)+x*(+e*c*d-e*l*h+o*r*h-s*r*d+s*l*u-o*c*u)+g*(+e*l*f-e*a*d-o*r*f+i*r*d+o*a*u-i*l*u)+m*(-s*a*u-e*c*f+e*a*h+s*r*f-i*r*h+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],v=t[12],x=t[13],g=t[14],m=t[15],S=f*g*l-x*h*l+x*c*d-a*g*d-f*c*m+a*h*m,w=v*h*l-u*g*l-v*c*d+r*g*d+u*c*m-r*h*m,y=u*x*l-v*f*l+v*a*d-r*x*d-u*a*m+r*f*m,U=v*f*c-u*x*c-v*a*h+r*x*h+u*a*g-r*f*g,R=e*S+i*w+s*y+o*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/R;return t[0]=S*D,t[1]=(x*h*o-f*g*o-x*s*d+i*g*d+f*s*m-i*h*m)*D,t[2]=(a*g*o-x*c*o+x*s*l-i*g*l-a*s*m+i*c*m)*D,t[3]=(f*c*o-a*h*o-f*s*l+i*h*l+a*s*d-i*c*d)*D,t[4]=w*D,t[5]=(u*g*o-v*h*o+v*s*d-e*g*d-u*s*m+e*h*m)*D,t[6]=(v*c*o-r*g*o-v*s*l+e*g*l+r*s*m-e*c*m)*D,t[7]=(r*h*o-u*c*o+u*s*l-e*h*l-r*s*d+e*c*d)*D,t[8]=y*D,t[9]=(v*f*o-u*x*o-v*i*d+e*x*d+u*i*m-e*f*m)*D,t[10]=(r*x*o-v*a*o+v*i*l-e*x*l-r*i*m+e*a*m)*D,t[11]=(u*a*o-r*f*o-u*i*l+e*f*l+r*i*d-e*a*d)*D,t[12]=U*D,t[13]=(u*x*s-v*f*s+v*i*h-e*x*h-u*i*g+e*f*g)*D,t[14]=(v*a*s-r*x*s-v*i*c+e*x*c+r*i*g-e*a*g)*D,t[15]=(r*f*s-u*a*s+u*i*c-e*f*c-r*i*h+e*a*h)*D,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,f=a+a,h=o*l,d=o*u,v=o*f,x=r*u,g=r*f,m=a*f,S=c*l,w=c*u,y=c*f,U=i.x,R=i.y,D=i.z;return s[0]=(1-(x+m))*U,s[1]=(d+y)*U,s[2]=(v-w)*U,s[3]=0,s[4]=(d-y)*R,s[5]=(1-(h+m))*R,s[6]=(g+S)*R,s[7]=0,s[8]=(v+w)*D,s[9]=(g-S)*D,s[10]=(1-(h+x))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=xr.set(s[0],s[1],s[2]).length();const r=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ni.copy(this);const l=1/o,u=1/r,f=1/a;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=f,Ni.elements[9]*=f,Ni.elements[10]*=f,e.setFromRotationMatrix(Ni),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=Ps){const c=this.elements,l=2*o/(e-t),u=2*o/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s);let d,v;if(a===Ps)d=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===X0)d=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Ps){const c=this.elements,l=1/(e-t),u=1/(i-s),f=1/(r-o),h=(e+t)*l,d=(i+s)*u;let v,x;if(a===Ps)v=(r+o)*f,x=-2*f;else if(a===X0)v=o*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const xr=new k,Ni=new ue,LM=new k(0,0,0),IM=new k(1,1,1),io=new k,Rl=new k,ui=new k,Em=new ue,Tm=new Dn;class Ln{constructor(t=0,e=0,i=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(En(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-En(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-En(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Em.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Em,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tm.setFromEuler(this),this.setFromQuaternion(Tm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class qd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let DM=0;const Am=new k,Mr=new Dn,vs=new ue,Cl=new k,Ya=new k,UM=new k,NM=new Dn,Rm=new k(1,0,0),Cm=new k(0,1,0),Pm=new k(0,0,1),Lm={type:"added"},FM={type:"removed"},yr={type:"childadded",child:null},qu={type:"childremoved",child:null};class cn extends Oa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new k,e=new Ln,i=new Dn,s=new k(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new ce}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Rm,t)}rotateY(t){return this.rotateOnAxis(Cm,t)}rotateZ(t){return this.rotateOnAxis(Pm,t)}translateOnAxis(t,e){return Am.copy(t).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rm,t)}translateY(t){return this.translateOnAxis(Cm,t)}translateZ(t){return this.translateOnAxis(Pm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cl.copy(t):Cl.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(Ya,Cl,this.up):vs.lookAt(Cl,Ya,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(vs),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lm),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(FM),qu.child=t,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lm),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,t,UM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,NM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),d=r(t.animations),v=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new k(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fi=new k,_s=new k,$u=new k,xs=new k,Sr=new k,wr=new k,Im=new k,Yu=new k,Ku=new k,Zu=new k,ju=new Be,Ju=new Be,Qu=new Be;class ki{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Fi.subVectors(s,e),_s.subVectors(i,e),$u.subVectors(t,e);const r=Fi.dot(Fi),a=Fi.dot(_s),c=Fi.dot($u),l=_s.dot(_s),u=_s.dot($u),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,v=(r*u-a*c)*h;return o.set(1-d-v,v,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,i,s,o,r,a,c){return this.getBarycoord(t,e,i,s,xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,xs.x),c.addScaledVector(r,xs.y),c.addScaledVector(a,xs.z),c)}static getInterpolatedAttribute(t,e,i,s,o,r){return ju.setScalar(0),Ju.setScalar(0),Qu.setScalar(0),ju.fromBufferAttribute(t,e),Ju.fromBufferAttribute(t,i),Qu.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ju,o.x),r.addScaledVector(Ju,o.y),r.addScaledVector(Qu,o.z),r}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),_s.subVectors(t,e),Fi.cross(_s).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Fi.cross(_s).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ki.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ki.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return ki.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return ki.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ki.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Sr.subVectors(s,i),wr.subVectors(o,i),Yu.subVectors(t,i);const c=Sr.dot(Yu),l=wr.dot(Yu);if(c<=0&&l<=0)return e.copy(i);Ku.subVectors(t,s);const u=Sr.dot(Ku),f=wr.dot(Ku);if(u>=0&&f<=u)return e.copy(s);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(i).addScaledVector(Sr,r);Zu.subVectors(t,o);const d=Sr.dot(Zu),v=wr.dot(Zu);if(v>=0&&d<=v)return e.copy(o);const x=d*l-c*v;if(x<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(i).addScaledVector(wr,a);const g=u*v-d*f;if(g<=0&&f-u>=0&&d-v>=0)return Im.subVectors(o,s),a=(f-u)/(f-u+(d-v)),e.copy(s).addScaledVector(Im,a);const m=1/(g+x+h);return r=x*m,a=h*m,e.copy(i).addScaledVector(Sr,r).addScaledVector(wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const A2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},so={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function tf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Lt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Wd(t,1),e=En(e,0,1),i=En(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=tf(r,o,t+1/3),this.g=tf(r,o,t),this.b=tf(r,o,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=wi){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wi){const i=A2[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return Ee.fromWorkingColorSpace(On.copy(this),t),Math.round(En(On.r*255,0,255))*65536+Math.round(En(On.g*255,0,255))*256+Math.round(En(On.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(On.copy(this),e);const i=On.r,s=On.g,o=On.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=u<=.5?f/(r+a):f/(2-r-a),r){case i:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-i)/f+2;break;case o:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=wi){Ee.fromWorkingColorSpace(On.copy(this),t);const e=On.r,i=On.g,s=On.b;return t!==wi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(so),this.setHSL(so.h+t,so.s+e,so.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(so),t.getHSL(Pl);const i=Mc(so.h,Pl.h,e),s=Mc(so.s,Pl.s,e),o=Mc(so.l,Pl.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Lt;Lt.NAMES=A2;let OM=0;class za extends Oa{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:OM++}),this.uuid=fr(),this.name="",this.blending=nr,this.side=Ao,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=nh,this.blendEquation=Wo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(i.blending=this.blending),this.side!==Ao&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==eh&&(i.blendSrc=this.blendSrc),this.blendDst!==nh&&(i.blendDst=this.blendDst),this.blendEquation!==Wo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_a&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class In extends za{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=r2,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const hn=new k,Ll=new at;class mn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mm,this.updateRanges=[],this.gpuType=ns,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ll.fromBufferAttribute(this,e),Ll.applyMatrix3(t),this.setXY(e,Ll.x,Ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Br(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Br(e,this.array)),e}setX(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Br(e,this.array)),e}setY(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Br(e,this.array)),e}setW(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),i=Wn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),i=Wn(i,this.array),s=Wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),i=Wn(i,this.array),s=Wn(s,this.array),o=Wn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mm&&(t.usage=this.usage),t}}class R2 extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class C2 extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let zM=0;const yi=new ue,ef=new cn,br=new k,fi=new Po,Ka=new Po,wn=new k;class Ge extends Oa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b2(t)?C2:R2)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ce().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return ef.lookAt(t),ef.updateMatrix(),this.applyMatrix4(ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new te(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Po);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];fi.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ka.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(fi.min,Ka.min),fi.expandByPoint(wn),wn.addVectors(fi.max,Ka.max),fi.expandByPoint(wn)):(fi.expandByPoint(Ka.min),fi.expandByPoint(Ka.max))}fi.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)wn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(wn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)wn.fromBufferAttribute(a,l),c&&(br.fromBufferAttribute(t,l),wn.add(br)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let O=0;O<i.count;O++)a[O]=new k,c[O]=new k;const l=new k,u=new k,f=new k,h=new at,d=new at,v=new at,x=new k,g=new k;function m(O,A,b){l.fromBufferAttribute(i,O),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,b),h.fromBufferAttribute(o,O),d.fromBufferAttribute(o,A),v.fromBufferAttribute(o,b),u.sub(l),f.sub(l),d.sub(h),v.sub(h);const z=1/(d.x*v.y-v.x*d.y);isFinite(z)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(z),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(z),a[O].add(x),a[A].add(x),a[b].add(x),c[O].add(g),c[A].add(g),c[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let O=0,A=S.length;O<A;++O){const b=S[O],z=b.start,G=b.count;for(let W=z,$=z+G;W<$;W+=3)m(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const w=new k,y=new k,U=new k,R=new k;function D(O){U.fromBufferAttribute(s,O),R.copy(U);const A=a[O];w.copy(A),w.sub(U.multiplyScalar(U.dot(A))).normalize(),y.crossVectors(R,A);const z=y.dot(c[O])<0?-1:1;r.setXYZW(O,w.x,w.y,w.z,z)}for(let O=0,A=S.length;O<A;++O){const b=S[O],z=b.start,G=b.count;for(let W=z,$=z+G;W<$;W+=3)D(t.getX(W+0)),D(t.getX(W+1)),D(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new k,o=new k,r=new k,a=new k,c=new k,l=new k,u=new k,f=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){const v=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,v=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let m=0;m<u;m++)h[v++]=l[d++]}return new mn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],f=o[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dm=new ue,Fo=new Xd,Il=new Zs,Um=new k,Dl=new k,Ul=new k,Nl=new k,nf=new k,Fl=new k,Nm=new k,Ol=new k;class me extends cn{constructor(t=new Ge,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Fl.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],f=o[c];u!==0&&(nf.fromBufferAttribute(f,t),r?Fl.addScaledVector(nf,u):Fl.addScaledVector(nf.sub(e),u))}e.add(Fl)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(o),Fo.copy(t.ray).recast(t.near),!(Il.containsPoint(Fo.origin)===!1&&(Fo.intersectSphere(Il,Um)===null||Fo.origin.distanceToSquared(Um)>(t.far-t.near)**2))&&(Dm.copy(o).invert(),Fo.copy(t.ray).applyMatrix4(Dm),!(i.boundingBox!==null&&Fo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fo)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,h=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,x=h.length;v<x;v++){const g=h[v],m=r[g.materialIndex],S=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,U=w;y<U;y+=3){const R=a.getX(y),D=a.getX(y+1),O=a.getX(y+2);s=zl(this,m,t,i,l,u,f,R,D,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=v,m=x;g<m;g+=3){const S=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);s=zl(this,r,t,i,l,u,f,S,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,x=h.length;v<x;v++){const g=h[v],m=r[g.materialIndex],S=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,U=w;y<U;y+=3){const R=y,D=y+1,O=y+2;s=zl(this,m,t,i,l,u,f,R,D,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=v,m=x;g<m;g+=3){const S=g,w=g+1,y=g+2;s=zl(this,r,t,i,l,u,f,S,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function kM(n,t,e,i,s,o,r,a){let c;if(t.side===$n?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,t.side===Ao,a),c===null)return null;Ol.copy(a),Ol.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ol);return l<e.near||l>e.far?null:{distance:l,point:Ol.clone(),object:n}}function zl(n,t,e,i,s,o,r,a,c,l){n.getVertexPosition(a,Dl),n.getVertexPosition(c,Ul),n.getVertexPosition(l,Nl);const u=kM(n,t,e,i,Dl,Ul,Nl,Nm);if(u){const f=new k;ki.getBarycoord(Nm,Dl,Ul,Nl,f),s&&(u.uv=ki.getInterpolatedAttribute(s,a,c,l,f,new at)),o&&(u.uv1=ki.getInterpolatedAttribute(o,a,c,l,f,new at)),r&&(u.normal=ki.getInterpolatedAttribute(r,a,c,l,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new k,materialIndex:0};ki.getNormal(Dl,Ul,Nl,h.normal),u.face=h,u.barycoord=f}return u}class ve extends Ge{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],f=[];let h=0,d=0;v("z","y","x",-1,-1,i,e,t,r,o,0),v("z","y","x",1,-1,i,e,-t,r,o,1),v("x","z","y",1,1,t,i,e,s,r,2),v("x","z","y",1,-1,t,i,-e,s,r,3),v("x","y","z",1,-1,t,e,i,s,o,4),v("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function v(x,g,m,S,w,y,U,R,D,O,A){const b=y/D,z=U/O,G=y/2,W=U/2,$=R/2,j=D+1,Q=O+1;let ot=0,J=0;const vt=new k;for(let Tt=0;Tt<Q;Tt++){const zt=Tt*z-W;for(let ie=0;ie<j;ie++){const Ue=ie*b-G;vt[x]=Ue*S,vt[g]=zt*w,vt[m]=$,l.push(vt.x,vt.y,vt.z),vt[x]=0,vt[g]=0,vt[m]=R>0?1:-1,u.push(vt.x,vt.y,vt.z),f.push(ie/D),f.push(1-Tt/O),ot+=1}}for(let Tt=0;Tt<O;Tt++)for(let zt=0;zt<D;zt++){const ie=h+zt+j*Tt,Ue=h+zt+j*(Tt+1),st=h+(zt+1)+j*(Tt+1),mt=h+(zt+1)+j*Tt;c.push(ie,Ue,mt),c.push(Ue,st,mt),J+=6}a.addGroup(d,J,A),d+=J,h+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wa(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Xn(n){const t={};for(let e=0;e<n.length;e++){const i=wa(n[e]);for(const s in i)t[s]=i[s]}return t}function BM(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function P2(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const Nc={clone:wa,merge:Xn};var HM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class De extends za{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=HM,this.fragmentShader=VM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wa(t.uniforms),this.uniformsGroups=BM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class L2 extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ps}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oo=new k,Fm=new at,Om=new at;class pi extends L2{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Uc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uc*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oo.x,oo.y).multiplyScalar(-t/oo.z),oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oo.x,oo.y).multiplyScalar(-t/oo.z)}getViewSize(t,e){return this.getViewBounds(t,Fm,Om),e.subVectors(Om,Fm)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Er=-90,Tr=1;class GM extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pi(Er,Tr,t,e);s.layers=this.layers,this.add(s);const o=new pi(Er,Tr,t,e);o.layers=this.layers,this.add(o);const r=new pi(Er,Tr,t,e);r.layers=this.layers,this.add(r);const a=new pi(Er,Tr,t,e);a.layers=this.layers,this.add(a);const c=new pi(Er,Tr,t,e);c.layers=this.layers,this.add(c);const l=new pi(Er,Tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Ps)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===X0)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class I2 extends Yn{constructor(t,e,i,s,o,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:xa,super(t,e,i,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class WM extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new I2(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:es}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),o=new De({name:"CubemapFromEquirect",uniforms:wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:Os});o.uniforms.tEquirect.value=e;const r=new me(s,o),a=e.minFilter;return e.minFilter===Zo&&(e.minFilter=es),new GM(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}const sf=new k,XM=new k,qM=new ce;class po{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=sf.subVectors(i,e).cross(XM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(sf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||qM.getNormalMatrix(t),s=this.coplanarPoint(sf).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oo=new Zs,kl=new k;class $d{constructor(t=new po,e=new po,i=new po,s=new po,o=new po,r=new po){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ps){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],h=s[7],d=s[8],v=s[9],x=s[10],g=s[11],m=s[12],S=s[13],w=s[14],y=s[15];if(i[0].setComponents(c-o,h-l,g-d,y-m).normalize(),i[1].setComponents(c+o,h+l,g+d,y+m).normalize(),i[2].setComponents(c+r,h+u,g+v,y+S).normalize(),i[3].setComponents(c-r,h-u,g-v,y-S).normalize(),i[4].setComponents(c-a,h-f,g-x,y-w).normalize(),e===Ps)i[5].setComponents(c+a,h+f,g+x,y+w).normalize();else if(e===X0)i[5].setComponents(a,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oo)}intersectsSprite(t){return Oo.center.set(0,0,0),Oo.radius=.7071067811865476,Oo.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oo)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(kl.x=s.normal.x>0?t.max.x:t.min.x,kl.y=s.normal.y>0?t.max.y:t.min.y,kl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function D2(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function $M(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((d,v)=>d.start-v.start);let h=0;for(let d=1;d<f.length;d++){const v=f[h],x=f[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,v=f.length;d<v;d++){const x=f[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class _n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,h=e/c,d=[],v=[],x=[],g=[];for(let m=0;m<u;m++){const S=m*h-r;for(let w=0;w<l;w++){const y=w*f-o;v.push(y,-S,0),x.push(0,0,1),g.push(w/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){const w=S+l*m,y=S+l*(m+1),U=S+1+l*(m+1),R=S+1+l*m;d.push(w,y,R),d.push(y,U,R)}this.setIndex(d),this.setAttribute("position",new te(v,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.widthSegments,t.heightSegments)}}var YM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KM=`#ifdef USE_ALPHAHASH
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
#endif`,ZM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,QM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ty=`#ifdef USE_AOMAP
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
#endif`,ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ny=`#ifdef USE_BATCHING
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
#endif`,iy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ay=`#ifdef USE_IRIDESCENCE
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
#endif`,cy=`#ifdef USE_BUMPMAP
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vy=`#define PI 3.141592653589793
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
} // validated`,_y=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xy=`vec3 transformedNormal = objectNormal;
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
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,by="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Oy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ky=`uniform bool receiveShadow;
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
#endif`,By=`#ifdef USE_ENVMAP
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
#endif`,Hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xy=`PhysicalMaterial material;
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
#endif`,qy=`struct PhysicalMaterial {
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
}`,$y=`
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i3=`#if defined( USE_POINTS_UV )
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
#endif`,s3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l3=`#ifdef USE_MORPHTARGETS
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
#endif`,u3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g3=`#ifdef USE_NORMALMAP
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
#endif`,v3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I3=`float getShadowMask() {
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
}`,D3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U3=`#ifdef USE_SKINNING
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
#endif`,N3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F3=`#ifdef USE_SKINNING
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
#endif`,O3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H3=`#ifdef USE_TRANSMISSION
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
#endif`,V3=`#ifdef USE_TRANSMISSION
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
#endif`,G3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y3=`uniform sampler2D t2D;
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q3=`#include <common>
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
}`,tS=`#if DEPTH_PACKING == 3200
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
}`,eS=`#define DISTANCE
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
}`,nS=`#define DISTANCE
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
}`,iS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oS=`uniform float scale;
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
}`,rS=`uniform vec3 diffuse;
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
}`,aS=`#include <common>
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
}`,cS=`uniform vec3 diffuse;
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
}`,lS=`#define LAMBERT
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
}`,uS=`#define LAMBERT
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
}`,fS=`#define MATCAP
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
}`,hS=`#define MATCAP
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
}`,dS=`#define NORMAL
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
}`,pS=`#define NORMAL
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
}`,mS=`#define PHONG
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
}`,gS=`#define PHONG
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
}`,vS=`#define STANDARD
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
}`,_S=`#define STANDARD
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
}`,xS=`#define TOON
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
}`,MS=`#define TOON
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
}`,yS=`uniform float size;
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
}`,SS=`uniform vec3 diffuse;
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
}`,wS=`#include <common>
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
}`,bS=`uniform vec3 color;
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
}`,ES=`uniform float rotation;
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
}`,TS=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:YM,alphahash_pars_fragment:KM,alphamap_fragment:ZM,alphamap_pars_fragment:jM,alphatest_fragment:JM,alphatest_pars_fragment:QM,aomap_fragment:ty,aomap_pars_fragment:ey,batching_pars_vertex:ny,batching_vertex:iy,begin_vertex:sy,beginnormal_vertex:oy,bsdfs:ry,iridescence_fragment:ay,bumpmap_pars_fragment:cy,clipping_planes_fragment:ly,clipping_planes_pars_fragment:uy,clipping_planes_pars_vertex:fy,clipping_planes_vertex:hy,color_fragment:dy,color_pars_fragment:py,color_pars_vertex:my,color_vertex:gy,common:vy,cube_uv_reflection_fragment:_y,defaultnormal_vertex:xy,displacementmap_pars_vertex:My,displacementmap_vertex:yy,emissivemap_fragment:Sy,emissivemap_pars_fragment:wy,colorspace_fragment:by,colorspace_pars_fragment:Ey,envmap_fragment:Ty,envmap_common_pars_fragment:Ay,envmap_pars_fragment:Ry,envmap_pars_vertex:Cy,envmap_physical_pars_fragment:By,envmap_vertex:Py,fog_vertex:Ly,fog_pars_vertex:Iy,fog_fragment:Dy,fog_pars_fragment:Uy,gradientmap_pars_fragment:Ny,lightmap_pars_fragment:Fy,lights_lambert_fragment:Oy,lights_lambert_pars_fragment:zy,lights_pars_begin:ky,lights_toon_fragment:Hy,lights_toon_pars_fragment:Vy,lights_phong_fragment:Gy,lights_phong_pars_fragment:Wy,lights_physical_fragment:Xy,lights_physical_pars_fragment:qy,lights_fragment_begin:$y,lights_fragment_maps:Yy,lights_fragment_end:Ky,logdepthbuf_fragment:Zy,logdepthbuf_pars_fragment:jy,logdepthbuf_pars_vertex:Jy,logdepthbuf_vertex:Qy,map_fragment:t3,map_pars_fragment:e3,map_particle_fragment:n3,map_particle_pars_fragment:i3,metalnessmap_fragment:s3,metalnessmap_pars_fragment:o3,morphinstance_vertex:r3,morphcolor_vertex:a3,morphnormal_vertex:c3,morphtarget_pars_vertex:l3,morphtarget_vertex:u3,normal_fragment_begin:f3,normal_fragment_maps:h3,normal_pars_fragment:d3,normal_pars_vertex:p3,normal_vertex:m3,normalmap_pars_fragment:g3,clearcoat_normal_fragment_begin:v3,clearcoat_normal_fragment_maps:_3,clearcoat_pars_fragment:x3,iridescence_pars_fragment:M3,opaque_fragment:y3,packing:S3,premultiplied_alpha_fragment:w3,project_vertex:b3,dithering_fragment:E3,dithering_pars_fragment:T3,roughnessmap_fragment:A3,roughnessmap_pars_fragment:R3,shadowmap_pars_fragment:C3,shadowmap_pars_vertex:P3,shadowmap_vertex:L3,shadowmask_pars_fragment:I3,skinbase_vertex:D3,skinning_pars_vertex:U3,skinning_vertex:N3,skinnormal_vertex:F3,specularmap_fragment:O3,specularmap_pars_fragment:z3,tonemapping_fragment:k3,tonemapping_pars_fragment:B3,transmission_fragment:H3,transmission_pars_fragment:V3,uv_pars_fragment:G3,uv_pars_vertex:W3,uv_vertex:X3,worldpos_vertex:q3,background_vert:$3,background_frag:Y3,backgroundCube_vert:K3,backgroundCube_frag:Z3,cube_vert:j3,cube_frag:J3,depth_vert:Q3,depth_frag:tS,distanceRGBA_vert:eS,distanceRGBA_frag:nS,equirect_vert:iS,equirect_frag:sS,linedashed_vert:oS,linedashed_frag:rS,meshbasic_vert:aS,meshbasic_frag:cS,meshlambert_vert:lS,meshlambert_frag:uS,meshmatcap_vert:fS,meshmatcap_frag:hS,meshnormal_vert:dS,meshnormal_frag:pS,meshphong_vert:mS,meshphong_frag:gS,meshphysical_vert:vS,meshphysical_frag:_S,meshtoon_vert:xS,meshtoon_frag:MS,points_vert:yS,points_frag:SS,shadow_vert:wS,shadow_frag:bS,sprite_vert:ES,sprite_frag:TS},St={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Ji={basic:{uniforms:Xn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Xn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Xn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Xn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Xn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Lt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Xn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Xn([St.points,St.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Xn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Xn([St.common,St.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Xn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Xn([St.sprite,St.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Xn([St.common,St.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Xn([St.lights,St.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Ji.physical={uniforms:Xn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Bl={r:0,b:0,g:0},zo=new Ln,AS=new ue;function RS(n,t,e,i,s,o,r){const a=new Lt(0);let c=o===!0?0:1,l,u,f=null,h=0,d=null;function v(S){let w=S.isScene===!0?S.background:null;return w&&w.isTexture&&(w=(S.backgroundBlurriness>0?e:t).get(w)),w}function x(S){let w=!1;const y=v(S);y===null?m(a,c):y&&y.isColor&&(m(y,1),w=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,w){const y=v(w);y&&(y.isCubeTexture||y.mapping===uu)?(u===void 0&&(u=new me(new ve(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:wa(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),zo.copy(w.backgroundRotation),zo.x*=-1,zo.y*=-1,zo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zo.y*=-1,zo.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(AS.makeRotationFromEuler(zo)),u.material.toneMapped=Ee.getTransfer(y.colorSpace)!==ze,(f!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new _n(2,2),new De({name:"BackgroundMaterial",uniforms:wa(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ao,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(y.colorSpace)!==ze,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,w){S.getRGB(Bl,P2(n)),i.buffers.color.setClear(Bl.r,Bl.g,Bl.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(a,c)},render:x,addToRenderList:g}}function CS(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let o=s,r=!1;function a(b,z,G,W,$){let j=!1;const Q=f(W,G,z);o!==Q&&(o=Q,l(o.object)),j=d(b,W,G,$),j&&v(b,W,G,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(b,z,G,W),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,z,G){const W=G.wireframe===!0;let $=i[b.id];$===void 0&&($={},i[b.id]=$);let j=$[z.id];j===void 0&&(j={},$[z.id]=j);let Q=j[W];return Q===void 0&&(Q=h(c()),j[W]=Q),Q}function h(b){const z=[],G=[],W=[];for(let $=0;$<e;$++)z[$]=0,G[$]=0,W[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:G,attributeDivisors:W,object:b,attributes:{},index:null}}function d(b,z,G,W){const $=o.attributes,j=z.attributes;let Q=0;const ot=G.getAttributes();for(const J in ot)if(ot[J].location>=0){const Tt=$[J];let zt=j[J];if(zt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(zt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(zt=b.instanceColor)),Tt===void 0||Tt.attribute!==zt||zt&&Tt.data!==zt.data)return!0;Q++}return o.attributesNum!==Q||o.index!==W}function v(b,z,G,W){const $={},j=z.attributes;let Q=0;const ot=G.getAttributes();for(const J in ot)if(ot[J].location>=0){let Tt=j[J];Tt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(Tt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(Tt=b.instanceColor));const zt={};zt.attribute=Tt,Tt&&Tt.data&&(zt.data=Tt.data),$[J]=zt,Q++}o.attributes=$,o.attributesNum=Q,o.index=W}function x(){const b=o.newAttributes;for(let z=0,G=b.length;z<G;z++)b[z]=0}function g(b){m(b,0)}function m(b,z){const G=o.newAttributes,W=o.enabledAttributes,$=o.attributeDivisors;G[b]=1,W[b]===0&&(n.enableVertexAttribArray(b),W[b]=1),$[b]!==z&&(n.vertexAttribDivisor(b,z),$[b]=z)}function S(){const b=o.newAttributes,z=o.enabledAttributes;for(let G=0,W=z.length;G<W;G++)z[G]!==b[G]&&(n.disableVertexAttribArray(G),z[G]=0)}function w(b,z,G,W,$,j,Q){Q===!0?n.vertexAttribIPointer(b,z,G,$,j):n.vertexAttribPointer(b,z,G,W,$,j)}function y(b,z,G,W){x();const $=W.attributes,j=G.getAttributes(),Q=z.defaultAttributeValues;for(const ot in j){const J=j[ot];if(J.location>=0){let vt=$[ot];if(vt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),vt!==void 0){const Tt=vt.normalized,zt=vt.itemSize,ie=t.get(vt);if(ie===void 0)continue;const Ue=ie.buffer,st=ie.type,mt=ie.bytesPerElement,Bt=st===n.INT||st===n.UNSIGNED_INT||vt.gpuType===zd;if(vt.isInterleavedBufferAttribute){const xt=vt.data,$t=xt.stride,ee=vt.offset;if(xt.isInstancedInterleavedBuffer){for(let jt=0;jt<J.locationSize;jt++)m(J.location+jt,xt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let jt=0;jt<J.locationSize;jt++)g(J.location+jt);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let jt=0;jt<J.locationSize;jt++)w(J.location+jt,zt/J.locationSize,st,Tt,$t*mt,(ee+zt/J.locationSize*jt)*mt,Bt)}else{if(vt.isInstancedBufferAttribute){for(let xt=0;xt<J.locationSize;xt++)m(J.location+xt,vt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let xt=0;xt<J.locationSize;xt++)g(J.location+xt);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let xt=0;xt<J.locationSize;xt++)w(J.location+xt,zt/J.locationSize,st,Tt,zt*mt,zt/J.locationSize*xt*mt,Bt)}}else if(Q!==void 0){const Tt=Q[ot];if(Tt!==void 0)switch(Tt.length){case 2:n.vertexAttrib2fv(J.location,Tt);break;case 3:n.vertexAttrib3fv(J.location,Tt);break;case 4:n.vertexAttrib4fv(J.location,Tt);break;default:n.vertexAttrib1fv(J.location,Tt)}}}}S()}function U(){O();for(const b in i){const z=i[b];for(const G in z){const W=z[G];for(const $ in W)u(W[$].object),delete W[$];delete z[G]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;const z=i[b.id];for(const G in z){const W=z[G];for(const $ in W)u(W[$].object),delete W[$];delete z[G]}delete i[b.id]}function D(b){for(const z in i){const G=i[z];if(G[b.id]===void 0)continue;const W=G[b.id];for(const $ in W)u(W[$].object),delete W[$];delete G[b.id]}}function O(){A(),r=!0,o!==s&&(o=s,l(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:A,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function PS(n,t,e){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let v=0;v<f;v++)d+=u[v];e.update(d,i,1)}function c(l,u,f,h){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)r(l[v],u[v],h[v]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,f);let v=0;for(let x=0;x<f;x++)v+=u[x]*h[x];e.update(v,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function LS(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(D){return!(D!==Bi&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const O=D===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Ws&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ns&&!O)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=v>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:U,maxSamples:R}}function IS(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new po,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const v=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||v===null||v.length===0||o&&!g)o?u(null):l();else{const S=o?0:i,w=S*4;let y=m.clippingState||null;c.value=y,y=u(v,h,w,d);for(let U=0;U!==w;++U)y[U]=e[U];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,v){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=c.value,v!==!0||g===null){const m=d+x*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,y=d;w!==x;++w,y+=4)r.copy(f[w]).applyMatrix4(S,a),r.normal.toArray(g,y),g[y+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function DS(n){let t=new WeakMap;function e(r,a){return a===uh?r.mapping=xa:a===fh&&(r.mapping=Ma),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===uh||a===fh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new WM(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class Yd extends L2{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Yr=4,zm=[.125,.215,.35,.446,.526,.582],Xo=20,of=new Yd,km=new Lt;let rf=null,af=0,cf=0,lf=!1;const Ho=(1+Math.sqrt(5))/2,Ar=1/Ho,Bm=[new k(-Ho,Ar,0),new k(Ho,Ar,0),new k(-Ar,0,Ho),new k(Ar,0,Ho),new k(0,Ho,-Ar),new k(0,Ho,Ar),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Hm{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){rf=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rf,af,cf),this._renderer.xr.enabled=lf,t.scissorTest=!1,Hl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xa||t.mapping===Ma?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rf=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:es,minFilter:es,generateMipmaps:!1,type:rs,format:Bi,colorSpace:Fa,depthBuffer:!1},s=Vm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vm(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=US(o)),this._blurMaterial=NS(o,t,e)}return s}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,of)}_sceneToCubeUV(t,e,i,s){const a=new pi(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(km),u.toneMapping=Mo,u.autoClear=!1;const d=new In({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),v=new me(new ve,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(km),x=!0);for(let m=0;m<6;m++){const S=m%3;S===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):S===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const w=this._cubeSize;Hl(s,S*w,m>2?w:0,w,w),u.setRenderTarget(s),x&&u.render(v,a),u.render(t,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===xa||t.mapping===Ma;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gm());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new me(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Hl(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,of)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Bm[(s-o-1)%Bm.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new me(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[i]-1,v=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Xo-1),x=o/v,g=isFinite(o)?1+Math.floor(u*x):Xo;g>Xo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xo}`);const m=[];let S=0;for(let D=0;D<Xo;++D){const O=D/x,A=Math.exp(-O*O/2);m.push(A),D===0?S+=A:D<g&&(S+=2*A)}for(let D=0;D<m.length;D++)m[D]=m[D]/S;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:w}=this;h.dTheta.value=v,h.mipInt.value=w-i;const y=this._sizeLods[s],U=3*y*(s>w-Yr?s-w+Yr:0),R=4*(this._cubeSize-y);Hl(e,U,R,3*y,2*y),c.setRenderTarget(e),c.render(f,of)}}function US(n){const t=[],e=[],i=[];let s=n;const o=n-Yr+1+zm.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>n-Yr?c=zm[r-n+Yr-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,v=6,x=3,g=2,m=1,S=new Float32Array(x*v*d),w=new Float32Array(g*v*d),y=new Float32Array(m*v*d);for(let R=0;R<d;R++){const D=R%3*2/3-1,O=R>2?0:-1,A=[D,O,0,D+2/3,O,0,D+2/3,O+1,0,D,O,0,D+2/3,O+1,0,D,O+1,0];S.set(A,x*v*R),w.set(h,g*v*R);const b=[R,R,R,R,R,R];y.set(b,m*v*R)}const U=new Ge;U.setAttribute("position",new mn(S,x)),U.setAttribute("uv",new mn(w,g)),U.setAttribute("faceIndex",new mn(y,m)),t.push(U),s>Yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vm(n,t,e){const i=new Ai(n,t,e);return i.texture.mapping=uu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function NS(n,t,e){const i=new Float32Array(Xo),s=new k(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Xo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kd(),fragmentShader:`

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
		`,blending:Os,depthTest:!1,depthWrite:!1})}function Gm(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kd(),fragmentShader:`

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
		`,blending:Os,depthTest:!1,depthWrite:!1})}function Wm(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Os,depthTest:!1,depthWrite:!1})}function Kd(){return`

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
	`}function FS(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===uh||c===fh,u=c===xa||c===Ma;if(l||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Hm(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Hm(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function OS(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&lc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function zS(n,t,e,i){const s={},o=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const v in h.attributes)t.remove(h.attributes[v]);for(const v in h.morphAttributes){const x=h.morphAttributes[v];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}h.removeEventListener("dispose",r),delete s[h.id];const d=o.get(h);d&&(t.remove(d),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const v in h)t.update(h[v],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const v in d){const x=d[v];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function l(f){const h=[],d=f.index,v=f.attributes.position;let x=0;if(d!==null){const S=d.array;x=d.version;for(let w=0,y=S.length;w<y;w+=3){const U=S[w+0],R=S[w+1],D=S[w+2];h.push(U,R,R,D,D,U)}}else if(v!==void 0){const S=v.array;x=v.version;for(let w=0,y=S.length/3-1;w<y;w+=3){const U=w+0,R=w+1,D=w+2;h.push(U,R,R,D,D,U)}}else return;const g=new(b2(h)?C2:R2)(h,1);g.version=x;const m=o.get(f);m&&t.remove(m),o.set(f,g)}function u(f){const h=o.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function kS(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function c(h,d){n.drawElements(i,d,o,h*r),e.update(d,i,1)}function l(h,d,v){v!==0&&(n.drawElementsInstanced(i,d,o,h*r,v),e.update(d,i,v))}function u(h,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,v);let g=0;for(let m=0;m<v;m++)g+=d[m];e.update(g,i,1)}function f(h,d,v,x){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)l(h[m]/r,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,o,h,0,x,0,v);let m=0;for(let S=0;S<v;S++)m+=d[S]*x[S];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function BS(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function HS(n,t,e){const i=new WeakMap,s=new Be;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let b=function(){O.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;h!==void 0&&h.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let U=a.attributes.position.count*y,R=1;U>t.maxTextureSize&&(R=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const D=new Float32Array(U*R*4*f),O=new T2(D,U,R,f);O.type=ns,O.needsUpdate=!0;const A=y*4;for(let z=0;z<f;z++){const G=m[z],W=S[z],$=w[z],j=U*R*4*z;for(let Q=0;Q<G.count;Q++){const ot=Q*A;v===!0&&(s.fromBufferAttribute(G,Q),D[j+ot+0]=s.x,D[j+ot+1]=s.y,D[j+ot+2]=s.z,D[j+ot+3]=0),x===!0&&(s.fromBufferAttribute(W,Q),D[j+ot+4]=s.x,D[j+ot+5]=s.y,D[j+ot+6]=s.z,D[j+ot+7]=0),g===!0&&(s.fromBufferAttribute($,Q),D[j+ot+8]=s.x,D[j+ot+9]=s.y,D[j+ot+10]=s.z,D[j+ot+11]=$.itemSize===4?s.w:1)}}h={count:f,texture:O,size:new at(U,R)},i.set(a,h),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let v=0;for(let g=0;g<l.length;g++)v+=l[g];const x=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function VS(n,t,e,i){let s=new WeakMap;function o(c){const l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Zd extends Yn{constructor(t,e,i,s,o,r,a,c,l,u=oa){if(u!==oa&&u!==Sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===oa&&(i=Ro),i===void 0&&u===Sa&&(i=ya),super(null,s,o,r,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:vi,this.minFilter=c!==void 0?c:vi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const U2=new Yn,Xm=new Zd(1,1),N2=new T2,F2=new CM,O2=new I2,qm=[],$m=[],Ym=new Float32Array(16),Km=new Float32Array(9),Zm=new Float32Array(4);function ka(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=qm[s];if(o===void 0&&(o=new Float32Array(s),qm[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function yn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function du(n,t){let e=$m[t];e===void 0&&(e=new Int32Array(t),$m[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function GS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function WS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),yn(e,t)}}function XS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),yn(e,t)}}function qS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),yn(e,t)}}function $S(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,i))return;Zm.set(i),n.uniformMatrix2fv(this.addr,!1,Zm),yn(e,i)}}function YS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,i))return;Km.set(i),n.uniformMatrix3fv(this.addr,!1,Km),yn(e,i)}}function KS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,i))return;Ym.set(i),n.uniformMatrix4fv(this.addr,!1,Ym),yn(e,i)}}function ZS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function jS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),yn(e,t)}}function JS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),yn(e,t)}}function QS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),yn(e,t)}}function tw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ew(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),yn(e,t)}}function nw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),yn(e,t)}}function iw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),yn(e,t)}}function sw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Xm.compareFunction=w2,o=Xm):o=U2,e.setTexture2D(t||o,s)}function ow(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||F2,s)}function rw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||O2,s)}function aw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||N2,s)}function cw(n){switch(n){case 5126:return GS;case 35664:return WS;case 35665:return XS;case 35666:return qS;case 35674:return $S;case 35675:return YS;case 35676:return KS;case 5124:case 35670:return ZS;case 35667:case 35671:return jS;case 35668:case 35672:return JS;case 35669:case 35673:return QS;case 5125:return tw;case 36294:return ew;case 36295:return nw;case 36296:return iw;case 35678:case 36198:case 36298:case 36306:case 35682:return sw;case 35679:case 36299:case 36307:return ow;case 35680:case 36300:case 36308:case 36293:return rw;case 36289:case 36303:case 36311:case 36292:return aw}}function lw(n,t){n.uniform1fv(this.addr,t)}function uw(n,t){const e=ka(t,this.size,2);n.uniform2fv(this.addr,e)}function fw(n,t){const e=ka(t,this.size,3);n.uniform3fv(this.addr,e)}function hw(n,t){const e=ka(t,this.size,4);n.uniform4fv(this.addr,e)}function dw(n,t){const e=ka(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function pw(n,t){const e=ka(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function mw(n,t){const e=ka(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gw(n,t){n.uniform1iv(this.addr,t)}function vw(n,t){n.uniform2iv(this.addr,t)}function _w(n,t){n.uniform3iv(this.addr,t)}function xw(n,t){n.uniform4iv(this.addr,t)}function Mw(n,t){n.uniform1uiv(this.addr,t)}function yw(n,t){n.uniform2uiv(this.addr,t)}function Sw(n,t){n.uniform3uiv(this.addr,t)}function ww(n,t){n.uniform4uiv(this.addr,t)}function bw(n,t,e){const i=this.cache,s=t.length,o=du(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),yn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||U2,o[r])}function Ew(n,t,e){const i=this.cache,s=t.length,o=du(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),yn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||F2,o[r])}function Tw(n,t,e){const i=this.cache,s=t.length,o=du(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),yn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||O2,o[r])}function Aw(n,t,e){const i=this.cache,s=t.length,o=du(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),yn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||N2,o[r])}function Rw(n){switch(n){case 5126:return lw;case 35664:return uw;case 35665:return fw;case 35666:return hw;case 35674:return dw;case 35675:return pw;case 35676:return mw;case 5124:case 35670:return gw;case 35667:case 35671:return vw;case 35668:case 35672:return _w;case 35669:case 35673:return xw;case 5125:return Mw;case 36294:return yw;case 36295:return Sw;case 36296:return ww;case 35678:case 36198:case 36298:case 36306:case 35682:return bw;case 35679:case 36299:case 36307:return Ew;case 35680:case 36300:case 36308:case 36293:return Tw;case 36289:case 36303:case 36311:case 36292:return Aw}}class Cw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cw(e.type)}}class Pw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rw(e.type)}}class Lw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const uf=/(\w+)(\])?(\[|\.)?/g;function jm(n,t){n.seq.push(t),n.map[t.id]=t}function Iw(n,t,e){const i=n.name,s=i.length;for(uf.lastIndex=0;;){const o=uf.exec(i),r=uf.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){jm(e,l===void 0?new Cw(a,n,t):new Pw(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Lw(a),jm(e,f)),e=f}}}class A0{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Iw(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Jm(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Dw=37297;let Uw=0;function Nw(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Qm=new ce;function Fw(n){Ee._getMatrix(Qm,Ee.workingColorSpace,n);const t=`mat3( ${Qm.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case hu:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function t1(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Nw(n.getShaderSource(t),r)}else return s}function Ow(n,t){const e=Fw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zw(n,t){let e;switch(t){case a2:e="Linear";break;case c2:e="Reinhard";break;case l2:e="Cineon";break;case Od:e="ACESFilmic";break;case u2:e="AgX";break;case f2:e="Neutral";break;case $x:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vl=new k;function kw(){Ee.getLuminanceCoefficients(Vl);const n=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function Hw(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vw(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function uc(n){return n!==""}function e1(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function n1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace(Gw,Xw)}const Ww=new Map;function Xw(n,t){let e=he[t];if(e===void 0){const i=Ww.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bh(e)}const qw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i1(n){return n.replace(qw,$w)}function $w(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function s1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Yw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tx?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ys&&(t="SHADOWMAP_TYPE_VSM"),t}function Kw(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xa:case Ma:t="ENVMAP_TYPE_CUBE";break;case uu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zw(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ma:t="ENVMAP_MODE_REFRACTION";break}return t}function jw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case r2:t="ENVMAP_BLENDING_MULTIPLY";break;case Xx:t="ENVMAP_BLENDING_MIX";break;case qx:t="ENVMAP_BLENDING_ADD";break}return t}function Jw(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Qw(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Yw(e),l=Kw(e),u=Zw(e),f=jw(e),h=Jw(e),d=Bw(e),v=Hw(o),x=s.createProgram();let g,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(uc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(uc).join(`
`),m.length>0&&(m+=`
`)):(g=[s1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),m=[s1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mo?"#define TONE_MAPPING":"",e.toneMapping!==Mo?he.tonemapping_pars_fragment:"",e.toneMapping!==Mo?zw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Ow("linearToOutputTexel",e.outputColorSpace),kw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uc).join(`
`)),r=Bh(r),r=e1(r,e),r=n1(r,e),a=Bh(a),a=e1(a,e),a=n1(a,e),r=i1(r),a=i1(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===gm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=S+g+r,y=S+m+a,U=Jm(s,s.VERTEX_SHADER,w),R=Jm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,U),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(z){if(n.debug.checkShaderErrors){const G=s.getProgramInfoLog(x).trim(),W=s.getShaderInfoLog(U).trim(),$=s.getShaderInfoLog(R).trim();let j=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,U,R);else{const ot=t1(s,U,"vertex"),J=t1(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+ot+`
`+J)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||$==="")&&(Q=!1);Q&&(z.diagnostics={runnable:j,programLog:G,vertexShader:{log:W,prefix:g},fragmentShader:{log:$,prefix:m}})}s.deleteShader(U),s.deleteShader(R),O=new A0(s,x),A=Vw(s,x)}let O;this.getUniforms=function(){return O===void 0&&D(this),O};let A;this.getAttributes=function(){return A===void 0&&D(this),A};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Dw)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uw++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=R,this}let tb=0;class eb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new nb(t),e.set(t,i)),i}}class nb{constructor(t){this.id=tb++,this.code=t,this.usedTimes=0}}function ib(n,t,e,i,s,o,r){const a=new qd,c=new eb,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,b,z,G,W){const $=G.fog,j=W.geometry,Q=A.isMeshStandardMaterial?G.environment:null,ot=(A.isMeshStandardMaterial?e:t).get(A.envMap||Q),J=ot&&ot.mapping===uu?ot.image.height:null,vt=v[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));const Tt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,zt=Tt!==void 0?Tt.length:0;let ie=0;j.morphAttributes.position!==void 0&&(ie=1),j.morphAttributes.normal!==void 0&&(ie=2),j.morphAttributes.color!==void 0&&(ie=3);let Ue,st,mt,Bt;if(vt){const Oe=Ji[vt];Ue=Oe.vertexShader,st=Oe.fragmentShader}else Ue=A.vertexShader,st=A.fragmentShader,c.update(A),mt=c.getVertexShaderID(A),Bt=c.getFragmentShaderID(A);const xt=n.getRenderTarget(),$t=n.state.buffers.depth.getReversed(),ee=W.isInstancedMesh===!0,jt=W.isBatchedMesh===!0,Ae=!!A.map,ct=!!A.matcap,dt=!!ot,N=!!A.aoMap,Xt=!!A.lightMap,ut=!!A.bumpMap,Ut=!!A.normalMap,yt=!!A.displacementMap,Yt=!!A.emissiveMap,It=!!A.metalnessMap,C=!!A.roughnessMap,E=A.anisotropy>0,X=A.clearcoat>0,nt=A.dispersion>0,lt=A.iridescence>0,it=A.sheen>0,Ht=A.transmission>0,wt=E&&!!A.anisotropyMap,Dt=X&&!!A.clearcoatMap,_e=X&&!!A.clearcoatNormalMap,ft=X&&!!A.clearcoatRoughnessMap,Nt=lt&&!!A.iridescenceMap,Kt=lt&&!!A.iridescenceThicknessMap,Jt=it&&!!A.sheenColorMap,Ft=it&&!!A.sheenRoughnessMap,be=!!A.specularMap,fe=!!A.specularColorMap,Xe=!!A.specularIntensityMap,B=Ht&&!!A.transmissionMap,bt=Ht&&!!A.thicknessMap,et=!!A.gradientMap,rt=!!A.alphaMap,Pt=A.alphaTest>0,Rt=!!A.alphaHash,re=!!A.extensions;let sn=Mo;A.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(sn=n.toneMapping);const Nn={shaderID:vt,shaderType:A.type,shaderName:A.name,vertexShader:Ue,fragmentShader:st,defines:A.defines,customVertexShaderID:mt,customFragmentShaderID:Bt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:jt,batchingColor:jt&&W._colorsTexture!==null,instancing:ee,instancingColor:ee&&W.instanceColor!==null,instancingMorph:ee&&W.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Fa,alphaToCoverage:!!A.alphaToCoverage,map:Ae,matcap:ct,envMap:dt,envMapMode:dt&&ot.mapping,envMapCubeUVHeight:J,aoMap:N,lightMap:Xt,bumpMap:ut,normalMap:Ut,displacementMap:h&&yt,emissiveMap:Yt,normalMapObjectSpace:Ut&&A.normalMapType===jx,normalMapTangentSpace:Ut&&A.normalMapType===S2,metalnessMap:It,roughnessMap:C,anisotropy:E,anisotropyMap:wt,clearcoat:X,clearcoatMap:Dt,clearcoatNormalMap:_e,clearcoatRoughnessMap:ft,dispersion:nt,iridescence:lt,iridescenceMap:Nt,iridescenceThicknessMap:Kt,sheen:it,sheenColorMap:Jt,sheenRoughnessMap:Ft,specularMap:be,specularColorMap:fe,specularIntensityMap:Xe,transmission:Ht,transmissionMap:B,thicknessMap:bt,gradientMap:et,opaque:A.transparent===!1&&A.blending===nr&&A.alphaToCoverage===!1,alphaMap:rt,alphaTest:Pt,alphaHash:Rt,combine:A.combine,mapUv:Ae&&x(A.map.channel),aoMapUv:N&&x(A.aoMap.channel),lightMapUv:Xt&&x(A.lightMap.channel),bumpMapUv:ut&&x(A.bumpMap.channel),normalMapUv:Ut&&x(A.normalMap.channel),displacementMapUv:yt&&x(A.displacementMap.channel),emissiveMapUv:Yt&&x(A.emissiveMap.channel),metalnessMapUv:It&&x(A.metalnessMap.channel),roughnessMapUv:C&&x(A.roughnessMap.channel),anisotropyMapUv:wt&&x(A.anisotropyMap.channel),clearcoatMapUv:Dt&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(A.sheenRoughnessMap.channel),specularMapUv:be&&x(A.specularMap.channel),specularColorMapUv:fe&&x(A.specularColorMap.channel),specularIntensityMapUv:Xe&&x(A.specularIntensityMap.channel),transmissionMapUv:B&&x(A.transmissionMap.channel),thicknessMapUv:bt&&x(A.thicknessMap.channel),alphaMapUv:rt&&x(A.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ut||E),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!j.attributes.uv&&(Ae||rt),fog:!!$,useFog:A.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:$t,skinning:W.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:zt,morphTextureStride:ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:sn,decodeVideoTexture:Ae&&A.map.isVideoTexture===!0&&Ee.getTransfer(A.map.colorSpace)===ze,decodeVideoTextureEmissive:Yt&&A.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(A.emissiveMap.colorSpace)===ze,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Pe,flipSided:A.side===$n,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:re&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&A.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Nn.vertexUv1s=l.has(1),Nn.vertexUv2s=l.has(2),Nn.vertexUv3s=l.has(3),l.clear(),Nn}function m(A){const b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(const z in A.defines)b.push(z),b.push(A.defines[z]);return A.isRawShaderMaterial===!1&&(S(b,A),w(b,A),b.push(n.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function S(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function w(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){const b=v[A.type];let z;if(b){const G=Ji[b];z=Nc.clone(G.uniforms)}else z=A.uniforms;return z}function U(A,b){let z;for(let G=0,W=u.length;G<W;G++){const $=u[G];if($.cacheKey===b){z=$,++z.usedTimes;break}}return z===void 0&&(z=new Qw(n,b,A,o),u.push(z)),z}function R(A){if(--A.usedTimes===0){const b=u.indexOf(A);u[b]=u[u.length-1],u.pop(),A.destroy()}}function D(A){c.remove(A)}function O(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:U,releaseProgram:R,releaseShaderCache:D,programs:u,dispose:O}}function sb(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function ob(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function o1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function r1(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(f,h,d,v,x,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:h,material:d,groupOrder:v,renderOrder:f.renderOrder,z:x,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=d,m.groupOrder=v,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,h,d,v,x,g){const m=r(f,h,d,v,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(f,h,d,v,x,g){const m=r(f,h,d,v,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,h){e.length>1&&e.sort(f||ob),i.length>1&&i.sort(h||o1),s.length>1&&s.sort(h||o1)}function u(){for(let f=t,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function rb(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new r1,n.set(i,[r])):s>=o.length?(r=new r1,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function ab(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Lt};break;case"SpotLight":e={position:new k,direction:new k,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function cb(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let lb=0;function ub(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fb(n){const t=new ab,e=cb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);const s=new k,o=new ue,r=new ue;function a(l){let u=0,f=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,v=0,x=0,g=0,m=0,S=0,w=0,y=0,U=0,R=0,D=0;l.sort(ub);for(let A=0,b=l.length;A<b;A++){const z=l[A],G=z.color,W=z.intensity,$=z.distance,j=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=G.r*W,f+=G.g*W,h+=G.b*W;else if(z.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(z.sh.coefficients[Q],W);D++}else if(z.isDirectionalLight){const Q=t.get(z);if(Q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ot=z.shadow,J=e.get(z);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=j,i.directionalShadowMatrix[d]=z.shadow.matrix,S++}i.directional[d]=Q,d++}else if(z.isSpotLight){const Q=t.get(z);Q.position.setFromMatrixPosition(z.matrixWorld),Q.color.copy(G).multiplyScalar(W),Q.distance=$,Q.coneCos=Math.cos(z.angle),Q.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Q.decay=z.decay,i.spot[x]=Q;const ot=z.shadow;if(z.map&&(i.spotLightMap[U]=z.map,U++,ot.updateMatrices(z),z.castShadow&&R++),i.spotLightMatrix[x]=ot.matrix,z.castShadow){const J=e.get(z);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=j,y++}x++}else if(z.isRectAreaLight){const Q=t.get(z);Q.color.copy(G).multiplyScalar(W),Q.halfWidth.set(z.width*.5,0,0),Q.halfHeight.set(0,z.height*.5,0),i.rectArea[g]=Q,g++}else if(z.isPointLight){const Q=t.get(z);if(Q.color.copy(z.color).multiplyScalar(z.intensity),Q.distance=z.distance,Q.decay=z.decay,z.castShadow){const ot=z.shadow,J=e.get(z);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,J.shadowCameraNear=ot.camera.near,J.shadowCameraFar=ot.camera.far,i.pointShadow[v]=J,i.pointShadowMap[v]=j,i.pointShadowMatrix[v]=z.shadow.matrix,w++}i.point[v]=Q,v++}else if(z.isHemisphereLight){const Q=t.get(z);Q.skyColor.copy(z.color).multiplyScalar(W),Q.groundColor.copy(z.groundColor).multiplyScalar(W),i.hemi[m]=Q,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const O=i.hash;(O.directionalLength!==d||O.pointLength!==v||O.spotLength!==x||O.rectAreaLength!==g||O.hemiLength!==m||O.numDirectionalShadows!==S||O.numPointShadows!==w||O.numSpotShadows!==y||O.numSpotMaps!==U||O.numLightProbes!==D)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=y+U-R,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=D,O.directionalLength=d,O.pointLength=v,O.spotLength=x,O.rectAreaLength=g,O.hemiLength=m,O.numDirectionalShadows=S,O.numPointShadows=w,O.numSpotShadows=y,O.numSpotMaps=U,O.numLightProbes=D,i.version=lb++)}function c(l,u){let f=0,h=0,d=0,v=0,x=0;const g=u.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){const w=l[m];if(w.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(w.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(w.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),r.identity(),o.copy(w.matrixWorld),o.premultiply(g),r.extractRotation(o),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),v++}else if(w.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),h++}else if(w.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function a1(n){const t=new fb(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function o(u){e.push(u)}function r(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function hb(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new a1(n),t.set(s,[a])):o>=r.length?(a=new a1(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class db extends za{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pb extends za{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gb=`uniform sampler2D shadow_pass;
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
}`;function vb(n,t,e){let i=new $d;const s=new at,o=new at,r=new Be,a=new db({depthPacking:Zx}),c=new pb,l={},u=e.maxTextureSize,f={[Ao]:$n,[$n]:Ao,[Pe]:Pe},h=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:mb,fragmentShader:gb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const v=new Ge;v.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new me(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fd;let m=this.type;this.render=function(R,D,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const A=n.getRenderTarget(),b=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Os),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const W=m!==ys&&this.type===ys,$=m===ys&&this.type!==ys;for(let j=0,Q=R.length;j<Q;j++){const ot=R[j],J=ot.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const vt=J.getFrameExtents();if(s.multiply(vt),o.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/vt.x),s.x=o.x*vt.x,J.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/vt.y),s.y=o.y*vt.y,J.mapSize.y=o.y)),J.map===null||W===!0||$===!0){const zt=this.type!==ys?{minFilter:vi,magFilter:vi}:{};J.map!==null&&J.map.dispose(),J.map=new Ai(s.x,s.y,zt),J.map.texture.name=ot.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();const Tt=J.getViewportCount();for(let zt=0;zt<Tt;zt++){const ie=J.getViewport(zt);r.set(o.x*ie.x,o.y*ie.y,o.x*ie.z,o.y*ie.w),G.viewport(r),J.updateMatrices(ot,zt),i=J.getFrustum(),y(D,O,J.camera,ot,this.type)}J.isPointLightShadow!==!0&&this.type===ys&&S(J,O),J.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(A,b,z)};function S(R,D){const O=t.update(x);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ai(s.x,s.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(D,null,O,h,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(D,null,O,d,x,null)}function w(R,D,O,A){let b=null;const z=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)b=z;else if(b=O.isPointLight===!0?c:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const G=b.uuid,W=D.uuid;let $=l[G];$===void 0&&($={},l[G]=$);let j=$[W];j===void 0&&(j=b.clone(),$[W]=j,D.addEventListener("dispose",U)),b=j}if(b.visible=D.visible,b.wireframe=D.wireframe,A===ys?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:f[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const G=n.properties.get(b);G.light=O}return b}function y(R,D,O,A,b){if(R.visible===!1)return;if(R.layers.test(D.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===ys)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);const W=t.update(R),$=R.material;if(Array.isArray($)){const j=W.groups;for(let Q=0,ot=j.length;Q<ot;Q++){const J=j[Q],vt=$[J.materialIndex];if(vt&&vt.visible){const Tt=w(R,vt,A,b);R.onBeforeShadow(n,R,D,O,W,Tt,J),n.renderBufferDirect(O,null,W,Tt,R,J),R.onAfterShadow(n,R,D,O,W,Tt,J)}}}else if($.visible){const j=w(R,$,A,b);R.onBeforeShadow(n,R,D,O,W,j,null),n.renderBufferDirect(O,null,W,j,R,null),R.onAfterShadow(n,R,D,O,W,j,null)}}const G=R.children;for(let W=0,$=G.length;W<$;W++)y(G[W],D,O,A,b)}function U(R){R.target.removeEventListener("dispose",U);for(const O in l){const A=l[O],b=R.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}const _b={[ih]:sh,[oh]:ch,[rh]:lh,[_a]:ah,[sh]:ih,[ch]:oh,[lh]:rh,[ah]:_a};function xb(n,t){function e(){let B=!1;const bt=new Be;let et=null;const rt=new Be(0,0,0,0);return{setMask:function(Pt){et!==Pt&&!B&&(n.colorMask(Pt,Pt,Pt,Pt),et=Pt)},setLocked:function(Pt){B=Pt},setClear:function(Pt,Rt,re,sn,Nn){Nn===!0&&(Pt*=sn,Rt*=sn,re*=sn),bt.set(Pt,Rt,re,sn),rt.equals(bt)===!1&&(n.clearColor(Pt,Rt,re,sn),rt.copy(bt))},reset:function(){B=!1,et=null,rt.set(-1,0,0,0)}}}function i(){let B=!1,bt=!1,et=null,rt=null,Pt=null;return{setReversed:function(Rt){if(bt!==Rt){const re=t.get("EXT_clip_control");bt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);const sn=Pt;Pt=null,this.setClear(sn)}bt=Rt},getReversed:function(){return bt},setTest:function(Rt){Rt?xt(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(Rt){et!==Rt&&!B&&(n.depthMask(Rt),et=Rt)},setFunc:function(Rt){if(bt&&(Rt=_b[Rt]),rt!==Rt){switch(Rt){case ih:n.depthFunc(n.NEVER);break;case sh:n.depthFunc(n.ALWAYS);break;case oh:n.depthFunc(n.LESS);break;case _a:n.depthFunc(n.LEQUAL);break;case rh:n.depthFunc(n.EQUAL);break;case ah:n.depthFunc(n.GEQUAL);break;case ch:n.depthFunc(n.GREATER);break;case lh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=Rt}},setLocked:function(Rt){B=Rt},setClear:function(Rt){Pt!==Rt&&(bt&&(Rt=1-Rt),n.clearDepth(Rt),Pt=Rt)},reset:function(){B=!1,et=null,rt=null,Pt=null,bt=!1}}}function s(){let B=!1,bt=null,et=null,rt=null,Pt=null,Rt=null,re=null,sn=null,Nn=null;return{setTest:function(Oe){B||(Oe?xt(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(Oe){bt!==Oe&&!B&&(n.stencilMask(Oe),bt=Oe)},setFunc:function(Oe,Ii,ds){(et!==Oe||rt!==Ii||Pt!==ds)&&(n.stencilFunc(Oe,Ii,ds),et=Oe,rt=Ii,Pt=ds)},setOp:function(Oe,Ii,ds){(Rt!==Oe||re!==Ii||sn!==ds)&&(n.stencilOp(Oe,Ii,ds),Rt=Oe,re=Ii,sn=ds)},setLocked:function(Oe){B=Oe},setClear:function(Oe){Nn!==Oe&&(n.clearStencil(Oe),Nn=Oe)},reset:function(){B=!1,bt=null,et=null,rt=null,Pt=null,Rt=null,re=null,sn=null,Nn=null}}}const o=new e,r=new i,a=new s,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],v=null,x=!1,g=null,m=null,S=null,w=null,y=null,U=null,R=null,D=new Lt(0,0,0),O=0,A=!1,b=null,z=null,G=null,W=null,$=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,ot=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=ot>=2);let vt=null,Tt={};const zt=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),Ue=new Be().fromArray(zt),st=new Be().fromArray(ie);function mt(B,bt,et,rt){const Pt=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(B,Rt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<et;re++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(bt+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return Rt}const Bt={};Bt[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),xt(n.DEPTH_TEST),r.setFunc(_a),ut(!1),Ut(fm),xt(n.CULL_FACE),N(Os);function xt(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function $t(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function ee(B,bt){return f[B]!==bt?(n.bindFramebuffer(B,bt),f[B]=bt,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=bt),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function jt(B,bt){let et=d,rt=!1;if(B){et=h.get(bt),et===void 0&&(et=[],h.set(bt,et));const Pt=B.textures;if(et.length!==Pt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,re=Pt.length;Rt<re;Rt++)et[Rt]=n.COLOR_ATTACHMENT0+Rt;et.length=Pt.length,rt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,rt=!0);rt&&n.drawBuffers(et)}function Ae(B){return v!==B?(n.useProgram(B),v=B,!0):!1}const ct={[Wo]:n.FUNC_ADD,[Rx]:n.FUNC_SUBTRACT,[Cx]:n.FUNC_REVERSE_SUBTRACT};ct[Px]=n.MIN,ct[Lx]=n.MAX;const dt={[Ix]:n.ZERO,[Dx]:n.ONE,[Ux]:n.SRC_COLOR,[eh]:n.SRC_ALPHA,[Bx]:n.SRC_ALPHA_SATURATE,[zx]:n.DST_COLOR,[Fx]:n.DST_ALPHA,[Nx]:n.ONE_MINUS_SRC_COLOR,[nh]:n.ONE_MINUS_SRC_ALPHA,[kx]:n.ONE_MINUS_DST_COLOR,[Ox]:n.ONE_MINUS_DST_ALPHA,[Hx]:n.CONSTANT_COLOR,[Vx]:n.ONE_MINUS_CONSTANT_COLOR,[Gx]:n.CONSTANT_ALPHA,[Wx]:n.ONE_MINUS_CONSTANT_ALPHA};function N(B,bt,et,rt,Pt,Rt,re,sn,Nn,Oe){if(B===Os){x===!0&&($t(n.BLEND),x=!1);return}if(x===!1&&(xt(n.BLEND),x=!0),B!==Ax){if(B!==g||Oe!==A){if((m!==Wo||y!==Wo)&&(n.blendEquation(n.FUNC_ADD),m=Wo,y=Wo),Oe)switch(B){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFunc(n.ONE,n.ONE);break;case hm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dm:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dm:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,w=null,U=null,R=null,D.set(0,0,0),O=0,g=B,A=Oe}return}Pt=Pt||bt,Rt=Rt||et,re=re||rt,(bt!==m||Pt!==y)&&(n.blendEquationSeparate(ct[bt],ct[Pt]),m=bt,y=Pt),(et!==S||rt!==w||Rt!==U||re!==R)&&(n.blendFuncSeparate(dt[et],dt[rt],dt[Rt],dt[re]),S=et,w=rt,U=Rt,R=re),(sn.equals(D)===!1||Nn!==O)&&(n.blendColor(sn.r,sn.g,sn.b,Nn),D.copy(sn),O=Nn),g=B,A=!1}function Xt(B,bt){B.side===Pe?$t(n.CULL_FACE):xt(n.CULL_FACE);let et=B.side===$n;bt&&(et=!et),ut(et),B.blending===nr&&B.transparent===!1?N(Os):N(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const rt=B.stencilWrite;a.setTest(rt),rt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Yt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function Ut(B){B!==bx?(xt(n.CULL_FACE),B!==z&&(B===fm?n.cullFace(n.BACK):B===Ex?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),z=B}function yt(B){B!==G&&(Q&&n.lineWidth(B),G=B)}function Yt(B,bt,et){B?(xt(n.POLYGON_OFFSET_FILL),(W!==bt||$!==et)&&(n.polygonOffset(bt,et),W=bt,$=et)):$t(n.POLYGON_OFFSET_FILL)}function It(B){B?xt(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function C(B){B===void 0&&(B=n.TEXTURE0+j-1),vt!==B&&(n.activeTexture(B),vt=B)}function E(B,bt,et){et===void 0&&(vt===null?et=n.TEXTURE0+j-1:et=vt);let rt=Tt[et];rt===void 0&&(rt={type:void 0,texture:void 0},Tt[et]=rt),(rt.type!==B||rt.texture!==bt)&&(vt!==et&&(n.activeTexture(et),vt=et),n.bindTexture(B,bt||Bt[B]),rt.type=B,rt.texture=bt)}function X(){const B=Tt[vt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ht(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Kt(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(B){Ue.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ue.copy(B))}function Ft(B){st.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),st.copy(B))}function be(B,bt){let et=l.get(bt);et===void 0&&(et=new WeakMap,l.set(bt,et));let rt=et.get(B);rt===void 0&&(rt=n.getUniformBlockIndex(bt,B.name),et.set(B,rt))}function fe(B,bt){const rt=l.get(bt).get(B);c.get(bt)!==rt&&(n.uniformBlockBinding(bt,rt,B.__bindingPointIndex),c.set(bt,rt))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},vt=null,Tt={},f={},h=new WeakMap,d=[],v=null,x=!1,g=null,m=null,S=null,w=null,y=null,U=null,R=null,D=new Lt(0,0,0),O=0,A=!1,b=null,z=null,G=null,W=null,$=null,Ue.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:xt,disable:$t,bindFramebuffer:ee,drawBuffers:jt,useProgram:Ae,setBlending:N,setMaterial:Xt,setFlipSided:ut,setCullFace:Ut,setLineWidth:yt,setPolygonOffset:Yt,setScissorTest:It,activeTexture:C,bindTexture:E,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:lt,texImage2D:Nt,texImage3D:Kt,updateUBOMapping:be,uniformBlockBinding:fe,texStorage2D:_e,texStorage3D:ft,texSubImage2D:it,texSubImage3D:Ht,compressedTexSubImage2D:wt,compressedTexSubImage3D:Dt,scissor:Jt,viewport:Ft,reset:Xe}}function c1(n,t,e,i){const s=Mb(i);switch(e){case g2:return n*t;case _2:return n*t;case x2:return n*t*2;case fu:return n*t/s.components*s.byteLength;case Hd:return n*t/s.components*s.byteLength;case M2:return n*t*2/s.components*s.byteLength;case Vd:return n*t*2/s.components*s.byteLength;case v2:return n*t*3/s.components*s.byteLength;case Bi:return n*t*4/s.components*s.byteLength;case Gd:return n*t*4/s.components*s.byteLength;case S0:case w0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case b0:case E0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mh:case vh:return Math.max(n,16)*Math.max(t,8)/4;case ph:case gh:return Math.max(n,8)*Math.max(t,8)/2;case _h:case xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case bh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Th:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case T0:case Nh:case Fh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case y2:case Oh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zh:case kh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mb(n){switch(n){case Ws:case d2:return{byteLength:1,components:1};case Dc:case p2:case rs:return{byteLength:2,components:1};case kd:case Bd:return{byteLength:2,components:4};case Ro:case zd:case ns:return{byteLength:4,components:1};case m2:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function yb(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,E){return d?new OffscreenCanvas(C,E):$0("canvas")}function x(C,E,X){let nt=1;const lt=It(C);if((lt.width>X||lt.height>X)&&(nt=X/Math.max(lt.width,lt.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const it=Math.floor(nt*lt.width),Ht=Math.floor(nt*lt.height);f===void 0&&(f=v(it,Ht));const wt=E?v(it,Ht):f;return wt.width=it,wt.height=Ht,wt.getContext("2d").drawImage(C,0,0,it,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+Ht+")."),wt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,E,X,nt,lt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=E;if(E===n.RED&&(X===n.FLOAT&&(it=n.R32F),X===n.HALF_FLOAT&&(it=n.R16F),X===n.UNSIGNED_BYTE&&(it=n.R8)),E===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.R8UI),X===n.UNSIGNED_SHORT&&(it=n.R16UI),X===n.UNSIGNED_INT&&(it=n.R32UI),X===n.BYTE&&(it=n.R8I),X===n.SHORT&&(it=n.R16I),X===n.INT&&(it=n.R32I)),E===n.RG&&(X===n.FLOAT&&(it=n.RG32F),X===n.HALF_FLOAT&&(it=n.RG16F),X===n.UNSIGNED_BYTE&&(it=n.RG8)),E===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RG8UI),X===n.UNSIGNED_SHORT&&(it=n.RG16UI),X===n.UNSIGNED_INT&&(it=n.RG32UI),X===n.BYTE&&(it=n.RG8I),X===n.SHORT&&(it=n.RG16I),X===n.INT&&(it=n.RG32I)),E===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGB8UI),X===n.UNSIGNED_SHORT&&(it=n.RGB16UI),X===n.UNSIGNED_INT&&(it=n.RGB32UI),X===n.BYTE&&(it=n.RGB8I),X===n.SHORT&&(it=n.RGB16I),X===n.INT&&(it=n.RGB32I)),E===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),X===n.UNSIGNED_INT&&(it=n.RGBA32UI),X===n.BYTE&&(it=n.RGBA8I),X===n.SHORT&&(it=n.RGBA16I),X===n.INT&&(it=n.RGBA32I)),E===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),E===n.RGBA){const Ht=lt?hu:Ee.getTransfer(nt);X===n.FLOAT&&(it=n.RGBA32F),X===n.HALF_FLOAT&&(it=n.RGBA16F),X===n.UNSIGNED_BYTE&&(it=Ht===ze?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(C,E){let X;return C?E===null||E===Ro||E===ya?X=n.DEPTH24_STENCIL8:E===ns?X=n.DEPTH32F_STENCIL8:E===Dc&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ro||E===ya?X=n.DEPTH_COMPONENT24:E===ns?X=n.DEPTH_COMPONENT32F:E===Dc&&(X=n.DEPTH_COMPONENT16),X}function U(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==vi&&C.minFilter!==es?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){const E=C.target;E.removeEventListener("dispose",R),O(E),E.isVideoTexture&&u.delete(E)}function D(C){const E=C.target;E.removeEventListener("dispose",D),b(E)}function O(C){const E=i.get(C);if(E.__webglInit===void 0)return;const X=C.source,nt=h.get(X);if(nt){const lt=nt[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&A(C),Object.keys(nt).length===0&&h.delete(X)}i.remove(C)}function A(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const X=C.source,nt=h.get(X);delete nt[E.__cacheKey],r.memory.textures--}function b(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let lt=0;lt<E.__webglFramebuffer[nt].length;lt++)n.deleteFramebuffer(E.__webglFramebuffer[nt][lt]);else n.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[nt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const X=C.textures;for(let nt=0,lt=X.length;nt<lt;nt++){const it=i.get(X[nt]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),r.memory.textures--),i.remove(X[nt])}i.remove(C)}let z=0;function G(){z=0}function W(){const C=z;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function $(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function j(C,E){const X=i.get(C);if(C.isVideoTexture&&yt(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){const nt=C.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(X,C,E);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+E)}function Q(C,E){const X=i.get(C);if(C.version>0&&X.__version!==C.version){st(X,C,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+E)}function ot(C,E){const X=i.get(C);if(C.version>0&&X.__version!==C.version){st(X,C,E);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+E)}function J(C,E){const X=i.get(C);if(C.version>0&&X.__version!==C.version){mt(X,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+E)}const vt={[hh]:n.REPEAT,[Ko]:n.CLAMP_TO_EDGE,[dh]:n.MIRRORED_REPEAT},Tt={[vi]:n.NEAREST,[Yx]:n.NEAREST_MIPMAP_NEAREST,[Sl]:n.NEAREST_MIPMAP_LINEAR,[es]:n.LINEAR,[Ou]:n.LINEAR_MIPMAP_NEAREST,[Zo]:n.LINEAR_MIPMAP_LINEAR},zt={[Jx]:n.NEVER,[sM]:n.ALWAYS,[Qx]:n.LESS,[w2]:n.LEQUAL,[tM]:n.EQUAL,[iM]:n.GEQUAL,[eM]:n.GREATER,[nM]:n.NOTEQUAL};function ie(C,E){if(E.type===ns&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===es||E.magFilter===Ou||E.magFilter===Sl||E.magFilter===Zo||E.minFilter===es||E.minFilter===Ou||E.minFilter===Sl||E.minFilter===Zo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,vt[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,vt[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,vt[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Tt[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Tt[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,zt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vi||E.minFilter!==Sl&&E.minFilter!==Zo||E.type===ns&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ue(C,E){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",R));const nt=E.source;let lt=h.get(nt);lt===void 0&&(lt={},h.set(nt,lt));const it=$(E);if(it!==C.__cacheKey){lt[it]===void 0&&(lt[it]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,X=!0),lt[it].usedTimes++;const Ht=lt[C.__cacheKey];Ht!==void 0&&(lt[C.__cacheKey].usedTimes--,Ht.usedTimes===0&&A(E)),C.__cacheKey=it,C.__webglTexture=lt[it].texture}return X}function st(C,E,X){let nt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=n.TEXTURE_3D);const lt=Ue(C,E),it=E.source;e.bindTexture(nt,C.__webglTexture,n.TEXTURE0+X);const Ht=i.get(it);if(it.version!==Ht.__version||lt===!0){e.activeTexture(n.TEXTURE0+X);const wt=Ee.getPrimaries(Ee.workingColorSpace),Dt=E.colorSpace===go?null:Ee.getPrimaries(E.colorSpace),_e=E.colorSpace===go||wt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ft=x(E.image,!1,s.maxTextureSize);ft=Yt(E,ft);const Nt=o.convert(E.format,E.colorSpace),Kt=o.convert(E.type);let Jt=w(E.internalFormat,Nt,Kt,E.colorSpace,E.isVideoTexture);ie(nt,E);let Ft;const be=E.mipmaps,fe=E.isVideoTexture!==!0,Xe=Ht.__version===void 0||lt===!0,B=it.dataReady,bt=U(E,ft);if(E.isDepthTexture)Jt=y(E.format===Sa,E.type),Xe&&(fe?e.texStorage2D(n.TEXTURE_2D,1,Jt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,Jt,ft.width,ft.height,0,Nt,Kt,null));else if(E.isDataTexture)if(be.length>0){fe&&Xe&&e.texStorage2D(n.TEXTURE_2D,bt,Jt,be[0].width,be[0].height);for(let et=0,rt=be.length;et<rt;et++)Ft=be[et],fe?B&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Ft.width,Ft.height,Nt,Kt,Ft.data):e.texImage2D(n.TEXTURE_2D,et,Jt,Ft.width,Ft.height,0,Nt,Kt,Ft.data);E.generateMipmaps=!1}else fe?(Xe&&e.texStorage2D(n.TEXTURE_2D,bt,Jt,ft.width,ft.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft.width,ft.height,Nt,Kt,ft.data)):e.texImage2D(n.TEXTURE_2D,0,Jt,ft.width,ft.height,0,Nt,Kt,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){fe&&Xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Jt,be[0].width,be[0].height,ft.depth);for(let et=0,rt=be.length;et<rt;et++)if(Ft=be[et],E.format!==Bi)if(Nt!==null)if(fe){if(B)if(E.layerUpdates.size>0){const Pt=c1(Ft.width,Ft.height,E.format,E.type);for(const Rt of E.layerUpdates){const re=Ft.data.subarray(Rt*Pt/Ft.data.BYTES_PER_ELEMENT,(Rt+1)*Pt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Rt,Ft.width,Ft.height,1,Nt,re)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Ft.width,Ft.height,ft.depth,Nt,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Jt,Ft.width,Ft.height,ft.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Ft.width,Ft.height,ft.depth,Nt,Kt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Jt,Ft.width,Ft.height,ft.depth,0,Nt,Kt,Ft.data)}else{fe&&Xe&&e.texStorage2D(n.TEXTURE_2D,bt,Jt,be[0].width,be[0].height);for(let et=0,rt=be.length;et<rt;et++)Ft=be[et],E.format!==Bi?Nt!==null?fe?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,Ft.width,Ft.height,Nt,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Jt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?B&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Ft.width,Ft.height,Nt,Kt,Ft.data):e.texImage2D(n.TEXTURE_2D,et,Jt,Ft.width,Ft.height,0,Nt,Kt,Ft.data)}else if(E.isDataArrayTexture)if(fe){if(Xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Jt,ft.width,ft.height,ft.depth),B)if(E.layerUpdates.size>0){const et=c1(ft.width,ft.height,E.format,E.type);for(const rt of E.layerUpdates){const Pt=ft.data.subarray(rt*et/ft.data.BYTES_PER_ELEMENT,(rt+1)*et/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ft.width,ft.height,1,Nt,Kt,Pt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Nt,Kt,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Jt,ft.width,ft.height,ft.depth,0,Nt,Kt,ft.data);else if(E.isData3DTexture)fe?(Xe&&e.texStorage3D(n.TEXTURE_3D,bt,Jt,ft.width,ft.height,ft.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Nt,Kt,ft.data)):e.texImage3D(n.TEXTURE_3D,0,Jt,ft.width,ft.height,ft.depth,0,Nt,Kt,ft.data);else if(E.isFramebufferTexture){if(Xe)if(fe)e.texStorage2D(n.TEXTURE_2D,bt,Jt,ft.width,ft.height);else{let et=ft.width,rt=ft.height;for(let Pt=0;Pt<bt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,Jt,et,rt,0,Nt,Kt,null),et>>=1,rt>>=1}}else if(be.length>0){if(fe&&Xe){const et=It(be[0]);e.texStorage2D(n.TEXTURE_2D,bt,Jt,et.width,et.height)}for(let et=0,rt=be.length;et<rt;et++)Ft=be[et],fe?B&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Nt,Kt,Ft):e.texImage2D(n.TEXTURE_2D,et,Jt,Nt,Kt,Ft);E.generateMipmaps=!1}else if(fe){if(Xe){const et=It(ft);e.texStorage2D(n.TEXTURE_2D,bt,Jt,et.width,et.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Kt,ft)}else e.texImage2D(n.TEXTURE_2D,0,Jt,Nt,Kt,ft);g(E)&&m(nt),Ht.__version=it.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function mt(C,E,X){if(E.image.length!==6)return;const nt=Ue(C,E),lt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);const it=i.get(lt);if(lt.version!==it.__version||nt===!0){e.activeTexture(n.TEXTURE0+X);const Ht=Ee.getPrimaries(Ee.workingColorSpace),wt=E.colorSpace===go?null:Ee.getPrimaries(E.colorSpace),Dt=E.colorSpace===go||Ht===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const _e=E.isCompressedTexture||E.image[0].isCompressedTexture,ft=E.image[0]&&E.image[0].isDataTexture,Nt=[];for(let rt=0;rt<6;rt++)!_e&&!ft?Nt[rt]=x(E.image[rt],!0,s.maxCubemapSize):Nt[rt]=ft?E.image[rt].image:E.image[rt],Nt[rt]=Yt(E,Nt[rt]);const Kt=Nt[0],Jt=o.convert(E.format,E.colorSpace),Ft=o.convert(E.type),be=w(E.internalFormat,Jt,Ft,E.colorSpace),fe=E.isVideoTexture!==!0,Xe=it.__version===void 0||nt===!0,B=lt.dataReady;let bt=U(E,Kt);ie(n.TEXTURE_CUBE_MAP,E);let et;if(_e){fe&&Xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,be,Kt.width,Kt.height);for(let rt=0;rt<6;rt++){et=Nt[rt].mipmaps;for(let Pt=0;Pt<et.length;Pt++){const Rt=et[Pt];E.format!==Bi?Jt!==null?fe?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,Rt.width,Rt.height,Jt,Rt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,be,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,Rt.width,Rt.height,Jt,Ft,Rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,be,Rt.width,Rt.height,0,Jt,Ft,Rt.data)}}}else{if(et=E.mipmaps,fe&&Xe){et.length>0&&bt++;const rt=It(Nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,be,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ft){fe?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Nt[rt].width,Nt[rt].height,Jt,Ft,Nt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,be,Nt[rt].width,Nt[rt].height,0,Jt,Ft,Nt[rt].data);for(let Pt=0;Pt<et.length;Pt++){const re=et[Pt].image[rt].image;fe?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,re.width,re.height,Jt,Ft,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,be,re.width,re.height,0,Jt,Ft,re.data)}}else{fe?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Jt,Ft,Nt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,be,Jt,Ft,Nt[rt]);for(let Pt=0;Pt<et.length;Pt++){const Rt=et[Pt];fe?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,Jt,Ft,Rt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,be,Jt,Ft,Rt.image[rt])}}}g(E)&&m(n.TEXTURE_CUBE_MAP),it.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Bt(C,E,X,nt,lt,it){const Ht=o.convert(X.format,X.colorSpace),wt=o.convert(X.type),Dt=w(X.internalFormat,Ht,wt,X.colorSpace),_e=i.get(E),ft=i.get(X);if(ft.__renderTarget=E,!_e.__hasExternalTextures){const Nt=Math.max(1,E.width>>it),Kt=Math.max(1,E.height>>it);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Dt,Nt,Kt,E.depth,0,Ht,wt,null):e.texImage2D(lt,it,Dt,Nt,Kt,0,Ht,wt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Ut(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,lt,ft.__webglTexture,0,ut(E)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,lt,ft.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(C,E,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const nt=E.depthTexture,lt=nt&&nt.isDepthTexture?nt.type:null,it=y(E.stencilBuffer,lt),Ht=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=ut(E);Ut(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,it,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,it,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,it,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,C)}else{const nt=E.textures;for(let lt=0;lt<nt.length;lt++){const it=nt[lt],Ht=o.convert(it.format,it.colorSpace),wt=o.convert(it.type),Dt=w(it.internalFormat,Ht,wt,it.colorSpace),_e=ut(E);X&&Ut(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,Dt,E.width,E.height):Ut(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,Dt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=i.get(E.depthTexture);nt.__renderTarget=E,(!nt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),j(E.depthTexture,0);const lt=nt.__webglTexture,it=ut(E);if(E.depthTexture.format===oa)Ut(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(E.depthTexture.format===Sa)Ut(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function ee(C){const E=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const nt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){const lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",lt)};nt.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=nt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");$t(E.__webglFramebuffer,C)}else if(X){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=n.createRenderbuffer(),xt(E.__webglDepthbuffer[nt],C,!1);else{const lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),xt(E.__webglDepthbuffer,C,!1);else{const nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(C,E,X){const nt=i.get(C);E!==void 0&&Bt(nt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ee(C)}function Ae(C){const E=C.texture,X=i.get(C),nt=i.get(E);C.addEventListener("dispose",D);const lt=C.textures,it=C.isWebGLCubeRenderTarget===!0,Ht=lt.length>1;if(Ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=E.version,r.memory.textures++),it){X.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[wt]=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)X.__webglFramebuffer[wt][Dt]=n.createFramebuffer()}else X.__webglFramebuffer[wt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let wt=0;wt<E.mipmaps.length;wt++)X.__webglFramebuffer[wt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let wt=0,Dt=lt.length;wt<Dt;wt++){const _e=i.get(lt[wt]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&Ut(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let wt=0;wt<lt.length;wt++){const Dt=lt[wt];X.__webglColorRenderbuffer[wt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[wt]);const _e=o.convert(Dt.format,Dt.colorSpace),ft=o.convert(Dt.type),Nt=w(Dt.internalFormat,_e,ft,Dt.colorSpace,C.isXRRenderTarget===!0),Kt=ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Nt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,X.__webglColorRenderbuffer[wt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ie(n.TEXTURE_CUBE_MAP,E);for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)Bt(X.__webglFramebuffer[wt][Dt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt);else Bt(X.__webglFramebuffer[wt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let wt=0,Dt=lt.length;wt<Dt;wt++){const _e=lt[wt],ft=i.get(_e);e.bindTexture(n.TEXTURE_2D,ft.__webglTexture),ie(n.TEXTURE_2D,_e),Bt(X.__webglFramebuffer,C,_e,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,0),g(_e)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let wt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(wt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,nt.__webglTexture),ie(wt,E),E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)Bt(X.__webglFramebuffer[Dt],C,E,n.COLOR_ATTACHMENT0,wt,Dt);else Bt(X.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,wt,0);g(E)&&m(wt),e.unbindTexture()}C.depthBuffer&&ee(C)}function ct(C){const E=C.textures;for(let X=0,nt=E.length;X<nt;X++){const lt=E[X];if(g(lt)){const it=S(C),Ht=i.get(lt).__webglTexture;e.bindTexture(it,Ht),m(it),e.unbindTexture()}}}const dt=[],N=[];function Xt(C){if(C.samples>0){if(Ut(C)===!1){const E=C.textures,X=C.width,nt=C.height;let lt=n.COLOR_BUFFER_BIT;const it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(C),wt=E.length>1;if(wt)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),wt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Dt]);const _e=i.get(E[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,X,nt,0,0,X,nt,lt,n.NEAREST),c===!0&&(dt.length=0,N.length=0,dt.push(n.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(dt.push(it),N.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),wt)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Dt]);const _e=i.get(E[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,_e,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ut(C){return Math.min(s.maxSamples,C.samples)}function Ut(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(C){const E=r.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Yt(C,E){const X=C.colorSpace,nt=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Fa&&X!==go&&(Ee.getTransfer(X)===ze?(nt!==Bi||lt!==Ws)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=Q,this.setTexture3D=ot,this.setTextureCube=J,this.rebindTextures=jt,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=Ut}function Sb(n,t){function e(i,s=go){let o;const r=Ee.getTransfer(s);if(i===Ws)return n.UNSIGNED_BYTE;if(i===kd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===m2)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===d2)return n.BYTE;if(i===p2)return n.SHORT;if(i===Dc)return n.UNSIGNED_SHORT;if(i===zd)return n.INT;if(i===Ro)return n.UNSIGNED_INT;if(i===ns)return n.FLOAT;if(i===rs)return n.HALF_FLOAT;if(i===g2)return n.ALPHA;if(i===v2)return n.RGB;if(i===Bi)return n.RGBA;if(i===_2)return n.LUMINANCE;if(i===x2)return n.LUMINANCE_ALPHA;if(i===oa)return n.DEPTH_COMPONENT;if(i===Sa)return n.DEPTH_STENCIL;if(i===fu)return n.RED;if(i===Hd)return n.RED_INTEGER;if(i===M2)return n.RG;if(i===Vd)return n.RG_INTEGER;if(i===Gd)return n.RGBA_INTEGER;if(i===S0||i===w0||i===b0||i===E0)if(r===ze)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===S0)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===w0)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===b0)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===E0)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===S0)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===w0)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===b0)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===E0)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ph||i===mh||i===gh||i===vh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ph)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_h||i===xh||i===Mh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===_h||i===xh)return r===ze?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Mh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yh||i===Sh||i===wh||i===bh||i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Lh||i===Ih||i===Dh||i===Uh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===yh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Th)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ah)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ch)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ph)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ih)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uh)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===T0||i===Nh||i===Fh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===T0)return r===ze?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===y2||i===Oh||i===zh||i===kh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===T0)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Oh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ya?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class wb extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qt extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bb={type:"move"};class ff{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;l.inputState.pinching&&h>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tb=`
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

}`;class Ab{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Yn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new De({vertexShader:Eb,fragmentShader:Tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new _n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rb extends Oa{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,v=null;const x=new Ab,g=e.getContextAttributes();let m=null,S=null;const w=[],y=[],U=new at;let R=null;const D=new pi;D.viewport=new Be;const O=new pi;O.viewport=new Be;const A=[D,O],b=new wb;let z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let mt=w[st];return mt===void 0&&(mt=new ff,w[st]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(st){let mt=w[st];return mt===void 0&&(mt=new ff,w[st]=mt),mt.getGripSpace()},this.getHand=function(st){let mt=w[st];return mt===void 0&&(mt=new ff,w[st]=mt),mt.getHandSpace()};function W(st){const mt=y.indexOf(st.inputSource);if(mt===-1)return;const Bt=w[mt];Bt!==void 0&&(Bt.update(st.inputSource,st.frame,l||r),Bt.dispatchEvent({type:st.type,data:st.inputSource}))}function $(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let st=0;st<w.length;st++){const mt=y[st];mt!==null&&(y[st]=null,w[st].disconnect(mt))}z=null,G=null,x.reset(),t.setRenderTarget(m),d=null,h=null,f=null,s=null,S=null,Ue.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){o=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ai(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:Ws,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let mt=null,Bt=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=g.stencil?Sa:oa,Bt=g.stencil?ya:Ro);const $t={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:o};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer($t),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Ai(h.textureWidth,h.textureHeight,{format:Bi,type:Ws,depthTexture:new Zd(h.textureWidth,h.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(st){for(let mt=0;mt<st.removed.length;mt++){const Bt=st.removed[mt],xt=y.indexOf(Bt);xt>=0&&(y[xt]=null,w[xt].disconnect(Bt))}for(let mt=0;mt<st.added.length;mt++){const Bt=st.added[mt];let xt=y.indexOf(Bt);if(xt===-1){for(let ee=0;ee<w.length;ee++)if(ee>=y.length){y.push(Bt),xt=ee;break}else if(y[ee]===null){y[ee]=Bt,xt=ee;break}if(xt===-1)break}const $t=w[xt];$t&&$t.connect(Bt)}}const Q=new k,ot=new k;function J(st,mt,Bt){Q.setFromMatrixPosition(mt.matrixWorld),ot.setFromMatrixPosition(Bt.matrixWorld);const xt=Q.distanceTo(ot),$t=mt.projectionMatrix.elements,ee=Bt.projectionMatrix.elements,jt=$t[14]/($t[10]-1),Ae=$t[14]/($t[10]+1),ct=($t[9]+1)/$t[5],dt=($t[9]-1)/$t[5],N=($t[8]-1)/$t[0],Xt=(ee[8]+1)/ee[0],ut=jt*N,Ut=jt*Xt,yt=xt/(-N+Xt),Yt=yt*-N;if(mt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Yt),st.translateZ(yt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),$t[10]===-1)st.projectionMatrix.copy(mt.projectionMatrix),st.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const It=jt+yt,C=Ae+yt,E=ut-Yt,X=Ut+(xt-Yt),nt=ct*Ae/C*It,lt=dt*Ae/C*It;st.projectionMatrix.makePerspective(E,X,nt,lt,It,C),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function vt(st,mt){mt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(mt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let mt=st.near,Bt=st.far;x.texture!==null&&(x.depthNear>0&&(mt=x.depthNear),x.depthFar>0&&(Bt=x.depthFar)),b.near=O.near=D.near=mt,b.far=O.far=D.far=Bt,(z!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,G=b.far),D.layers.mask=st.layers.mask|2,O.layers.mask=st.layers.mask|4,b.layers.mask=D.layers.mask|O.layers.mask;const xt=st.parent,$t=b.cameras;vt(b,xt);for(let ee=0;ee<$t.length;ee++)vt($t[ee],xt);$t.length===2?J(b,D,O):b.projectionMatrix.copy(D.projectionMatrix),Tt(st,b,xt)};function Tt(st,mt,Bt){Bt===null?st.matrix.copy(mt.matrixWorld):(st.matrix.copy(Bt.matrixWorld),st.matrix.invert(),st.matrix.multiply(mt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(mt.projectionMatrix),st.projectionMatrixInverse.copy(mt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Uc*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(st){c=st,h!==null&&(h.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let zt=null;function ie(st,mt){if(u=mt.getViewerPose(l||r),v=mt,u!==null){const Bt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let xt=!1;Bt.length!==b.cameras.length&&(b.cameras.length=0,xt=!0);for(let ee=0;ee<Bt.length;ee++){const jt=Bt[ee];let Ae=null;if(d!==null)Ae=d.getViewport(jt);else{const dt=f.getViewSubImage(h,jt);Ae=dt.viewport,ee===0&&(t.setRenderTargetTextures(S,dt.colorTexture,h.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(S))}let ct=A[ee];ct===void 0&&(ct=new pi,ct.layers.enable(ee),ct.viewport=new Be,A[ee]=ct),ct.matrix.fromArray(jt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(jt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ee===0&&(b.matrix.copy(ct.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xt===!0&&b.cameras.push(ct)}const $t=s.enabledFeatures;if($t&&$t.includes("depth-sensing")){const ee=f.getDepthInformation(Bt[0]);ee&&ee.isValid&&ee.texture&&x.init(t,ee,s.renderState)}}for(let Bt=0;Bt<w.length;Bt++){const xt=y[Bt],$t=w[Bt];xt!==null&&$t!==void 0&&$t.update(xt,mt,l||r)}zt&&zt(st,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),v=null}const Ue=new D2;Ue.setAnimationLoop(ie),this.setAnimationLoop=function(st){zt=st},this.dispose=function(){}}}const ko=new Ln,Cb=new ue;function Pb(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,P2(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,w,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),f(g,m)):m.isMeshPhongMaterial?(o(g,m),u(g,m)):m.isMeshStandardMaterial?(o(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(o(g,m),v(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),x(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,S,w):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=t.get(m),w=S.envMap,y=S.envMapRotation;w&&(g.envMap.value=w,ko.copy(y),ko.x*=-1,ko.y*=-1,ko.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ko.y*=-1,ko.z*=-1),g.envMapRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(ko)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Lb(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,w){const y=w.program;i.uniformBlockBinding(S,y)}function l(S,w){let y=s[S.id];y===void 0&&(v(S),y=u(S),s[S.id]=y,S.addEventListener("dispose",g));const U=w.program;i.updateUBOMapping(S,U);const R=t.render.frame;o[S.id]!==R&&(h(S),o[S.id]=R)}function u(S){const w=f();S.__bindingPointIndex=w;const y=n.createBuffer(),U=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,U,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,y),y}function f(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const w=s[S.id],y=S.uniforms,U=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let R=0,D=y.length;R<D;R++){const O=Array.isArray(y[R])?y[R]:[y[R]];for(let A=0,b=O.length;A<b;A++){const z=O[A];if(d(z,R,A,U)===!0){const G=z.__offset,W=Array.isArray(z.value)?z.value:[z.value];let $=0;for(let j=0;j<W.length;j++){const Q=W[j],ot=x(Q);typeof Q=="number"||typeof Q=="boolean"?(z.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,G+$,z.__data)):Q.isMatrix3?(z.__data[0]=Q.elements[0],z.__data[1]=Q.elements[1],z.__data[2]=Q.elements[2],z.__data[3]=0,z.__data[4]=Q.elements[3],z.__data[5]=Q.elements[4],z.__data[6]=Q.elements[5],z.__data[7]=0,z.__data[8]=Q.elements[6],z.__data[9]=Q.elements[7],z.__data[10]=Q.elements[8],z.__data[11]=0):(Q.toArray(z.__data,$),$+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,w,y,U){const R=S.value,D=w+"_"+y;if(U[D]===void 0)return typeof R=="number"||typeof R=="boolean"?U[D]=R:U[D]=R.clone(),!0;{const O=U[D];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return U[D]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function v(S){const w=S.uniforms;let y=0;const U=16;for(let D=0,O=w.length;D<O;D++){const A=Array.isArray(w[D])?w[D]:[w[D]];for(let b=0,z=A.length;b<z;b++){const G=A[b],W=Array.isArray(G.value)?G.value:[G.value];for(let $=0,j=W.length;$<j;$++){const Q=W[$],ot=x(Q),J=y%U,vt=J%ot.boundary,Tt=J+vt;y+=vt,Tt!==0&&U-Tt<ot.storage&&(y+=U-Tt),G.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=ot.storage}}}const R=y%U;return R>0&&(y+=U-R),S.__size=y,S.__cache={},this}function x(S){const w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function g(S){const w=S.target;w.removeEventListener("dispose",g);const y=r.indexOf(w.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function m(){for(const S in s)n.deleteBuffer(s[S]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class Ib{constructor(t={}){const{canvas:e=yM(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const v=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const S=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wi,this.toneMapping=Mo,this.toneMappingExposure=1;const y=this;let U=!1,R=0,D=0,O=null,A=-1,b=null;const z=new Be,G=new Be;let W=null;const $=new Lt(0);let j=0,Q=e.width,ot=e.height,J=1,vt=null,Tt=null;const zt=new Be(0,0,Q,ot),ie=new Be(0,0,Q,ot);let Ue=!1;const st=new $d;let mt=!1,Bt=!1;const xt=new ue,$t=new ue,ee=new k,jt=new Be,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function dt(){return O===null?J:1}let N=i;function Xt(T,H){return e.getContext(T,H)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nd}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),N===null){const H="webgl2";if(N=Xt(H,T),N===null)throw Xt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ut,Ut,yt,Yt,It,C,E,X,nt,lt,it,Ht,wt,Dt,_e,ft,Nt,Kt,Jt,Ft,be,fe,Xe,B;function bt(){ut=new OS(N),ut.init(),fe=new Sb(N,ut),Ut=new LS(N,ut,t,fe),yt=new xb(N,ut),Ut.reverseDepthBuffer&&h&&yt.buffers.depth.setReversed(!0),Yt=new BS(N),It=new sb,C=new yb(N,ut,yt,It,Ut,fe,Yt),E=new DS(y),X=new FS(y),nt=new $M(N),Xe=new CS(N,nt),lt=new zS(N,nt,Yt,Xe),it=new VS(N,lt,nt,Yt),Jt=new HS(N,Ut,C),ft=new IS(It),Ht=new ib(y,E,X,ut,Ut,Xe,ft),wt=new Pb(y,It),Dt=new rb,_e=new hb(ut),Kt=new RS(y,E,X,yt,it,d,c),Nt=new vb(y,it,Ut),B=new Lb(N,Yt,Ut,yt),Ft=new PS(N,ut,Yt),be=new kS(N,ut,Yt),Yt.programs=Ht.programs,y.capabilities=Ut,y.extensions=ut,y.properties=It,y.renderLists=Dt,y.shadowMap=Nt,y.state=yt,y.info=Yt}bt();const et=new Rb(y,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(Q,ot,!1))},this.getSize=function(T){return T.set(Q,ot)},this.setSize=function(T,H,K=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,ot=H,e.width=Math.floor(T*J),e.height=Math.floor(H*J),K===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Q*J,ot*J).floor()},this.setDrawingBufferSize=function(T,H,K){Q=T,ot=H,J=K,e.width=Math.floor(T*K),e.height=Math.floor(H*K),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(zt)},this.setViewport=function(T,H,K,Z){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,H,K,Z),yt.viewport(z.copy(zt).multiplyScalar(J).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,H,K,Z){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,H,K,Z),yt.scissor(G.copy(ie).multiplyScalar(J).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){yt.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){Tt=T},this.getClearColor=function(T){return T.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(T=!0,H=!0,K=!0){let Z=0;if(T){let V=!1;if(O!==null){const gt=O.texture.format;V=gt===Gd||gt===Vd||gt===Hd}if(V){const gt=O.texture.type,Ct=gt===Ws||gt===Ro||gt===Dc||gt===ya||gt===kd||gt===Bd,Vt=Kt.getClearColor(),Gt=Kt.getClearAlpha(),ne=Vt.r,ae=Vt.g,Wt=Vt.b;Ct?(v[0]=ne,v[1]=ae,v[2]=Wt,v[3]=Gt,N.clearBufferuiv(N.COLOR,0,v)):(x[0]=ne,x[1]=ae,x[2]=Wt,x[3]=Gt,N.clearBufferiv(N.COLOR,0,x))}else Z|=N.COLOR_BUFFER_BIT}H&&(Z|=N.DEPTH_BUFFER_BIT),K&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Dt.dispose(),_e.dispose(),It.dispose(),E.dispose(),X.dispose(),it.dispose(),Xe.dispose(),B.dispose(),Ht.dispose(),et.dispose(),et.removeEventListener("sessionstart",im),et.removeEventListener("sessionend",sm),Do.stop()};function rt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const T=Yt.autoReset,H=Nt.enabled,K=Nt.autoUpdate,Z=Nt.needsUpdate,V=Nt.type;bt(),Yt.autoReset=T,Nt.enabled=H,Nt.autoUpdate=K,Nt.needsUpdate=Z,Nt.type=V}function Rt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function re(T){const H=T.target;H.removeEventListener("dispose",re),sn(H)}function sn(T){Nn(T),It.remove(T)}function Nn(T){const H=It.get(T).programs;H!==void 0&&(H.forEach(function(K){Ht.releaseProgram(K)}),T.isShaderMaterial&&Ht.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,K,Z,V,gt){H===null&&(H=Ae);const Ct=V.isMesh&&V.matrixWorld.determinant()<0,Vt=yx(T,H,K,Z,V);yt.setMaterial(Z,Ct);let Gt=K.index,ne=1;if(Z.wireframe===!0){if(Gt=lt.getWireframeAttribute(K),Gt===void 0)return;ne=2}const ae=K.drawRange,Wt=K.attributes.position;let Re=ae.start*ne,qe=(ae.start+ae.count)*ne;gt!==null&&(Re=Math.max(Re,gt.start*ne),qe=Math.min(qe,(gt.start+gt.count)*ne)),Gt!==null?(Re=Math.max(Re,0),qe=Math.min(qe,Gt.count)):Wt!=null&&(Re=Math.max(Re,0),qe=Math.min(qe,Wt.count));const Ze=qe-Re;if(Ze<0||Ze===1/0)return;Xe.setup(V,Z,Vt,K,Gt);let jn,Ne=Ft;if(Gt!==null&&(jn=nt.get(Gt),Ne=be,Ne.setIndex(jn)),V.isMesh)Z.wireframe===!0?(yt.setLineWidth(Z.wireframeLinewidth*dt()),Ne.setMode(N.LINES)):Ne.setMode(N.TRIANGLES);else if(V.isLine){let qt=Z.linewidth;qt===void 0&&(qt=1),yt.setLineWidth(qt*dt()),V.isLineSegments?Ne.setMode(N.LINES):V.isLineLoop?Ne.setMode(N.LINE_LOOP):Ne.setMode(N.LINE_STRIP)}else V.isPoints?Ne.setMode(N.POINTS):V.isSprite&&Ne.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ne.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qt=V._multiDrawStarts,ps=V._multiDrawCounts,Fe=V._multiDrawCount,Di=Gt?nt.get(Gt).bytesPerElement:1,dr=It.get(Z).currentProgram.getUniforms();for(let li=0;li<Fe;li++)dr.setValue(N,"_gl_DrawID",li),Ne.render(qt[li]/Di,ps[li])}else if(V.isInstancedMesh)Ne.renderInstances(Re,Ze,V.count);else if(K.isInstancedBufferGeometry){const qt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ps=Math.min(K.instanceCount,qt);Ne.renderInstances(Re,Ze,ps)}else Ne.render(Re,Ze)};function Oe(T,H,K){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=$n,T.needsUpdate=!0,yl(T,H,K),T.side=Ao,T.needsUpdate=!0,yl(T,H,K),T.side=Pe):yl(T,H,K)}this.compile=function(T,H,K=null){K===null&&(K=T),m=_e.get(K),m.init(H),w.push(m),K.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),T!==K&&T.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const Z=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const gt=V.material;if(gt)if(Array.isArray(gt))for(let Ct=0;Ct<gt.length;Ct++){const Vt=gt[Ct];Oe(Vt,K,V),Z.add(Vt)}else Oe(gt,K,V),Z.add(gt)}),w.pop(),m=null,Z},this.compileAsync=function(T,H,K=null){const Z=this.compile(T,H,K);return new Promise(V=>{function gt(){if(Z.forEach(function(Ct){It.get(Ct).currentProgram.isReady()&&Z.delete(Ct)}),Z.size===0){V(T);return}setTimeout(gt,10)}ut.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Ii=null;function ds(T){Ii&&Ii(T)}function im(){Do.stop()}function sm(){Do.start()}const Do=new D2;Do.setAnimationLoop(ds),typeof self<"u"&&Do.setContext(self),this.setAnimationLoop=function(T){Ii=T,et.setAnimationLoop(T),T===null?Do.stop():Do.start()},et.addEventListener("sessionstart",im),et.addEventListener("sessionend",sm),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(H),H=et.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,H,O),m=_e.get(T,w.length),m.init(H),w.push(m),$t.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),st.setFromProjectionMatrix($t),Bt=this.localClippingEnabled,mt=ft.init(this.clippingPlanes,Bt),g=Dt.get(T,S.length),g.init(),S.push(g),et.enabled===!0&&et.isPresenting===!0){const gt=y.xr.getDepthSensingMesh();gt!==null&&Fu(gt,H,-1/0,y.sortObjects)}Fu(T,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(vt,Tt),ct=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ct&&Kt.addToRenderList(g,T),this.info.render.frame++,mt===!0&&ft.beginShadows();const K=m.state.shadowsArray;Nt.render(K,T,H),mt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){const gt=H.cameras;if(V.length>0)for(let Ct=0,Vt=gt.length;Ct<Vt;Ct++){const Gt=gt[Ct];rm(Z,V,T,Gt)}ct&&Kt.render(T);for(let Ct=0,Vt=gt.length;Ct<Vt;Ct++){const Gt=gt[Ct];om(g,T,Gt,Gt.viewport)}}else V.length>0&&rm(Z,V,T,H),ct&&Kt.render(T),om(g,T,H);O!==null&&(C.updateMultisampleRenderTarget(O),C.updateRenderTargetMipmap(O)),T.isScene===!0&&T.onAfterRender(y,T,H),Xe.resetDefaultState(),A=-1,b=null,w.pop(),w.length>0?(m=w[w.length-1],mt===!0&&ft.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Fu(T,H,K,Z){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||st.intersectsSprite(T)){Z&&jt.setFromMatrixPosition(T.matrixWorld).applyMatrix4($t);const Ct=it.update(T),Vt=T.material;Vt.visible&&g.push(T,Ct,Vt,K,jt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||st.intersectsObject(T))){const Ct=it.update(T),Vt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),jt.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),jt.copy(Ct.boundingSphere.center)),jt.applyMatrix4(T.matrixWorld).applyMatrix4($t)),Array.isArray(Vt)){const Gt=Ct.groups;for(let ne=0,ae=Gt.length;ne<ae;ne++){const Wt=Gt[ne],Re=Vt[Wt.materialIndex];Re&&Re.visible&&g.push(T,Ct,Re,K,jt.z,Wt)}}else Vt.visible&&g.push(T,Ct,Vt,K,jt.z,null)}}const gt=T.children;for(let Ct=0,Vt=gt.length;Ct<Vt;Ct++)Fu(gt[Ct],H,K,Z)}function om(T,H,K,Z){const V=T.opaque,gt=T.transmissive,Ct=T.transparent;m.setupLightsView(K),mt===!0&&ft.setGlobalState(y.clippingPlanes,K),Z&&yt.viewport(z.copy(Z)),V.length>0&&Ml(V,H,K),gt.length>0&&Ml(gt,H,K),Ct.length>0&&Ml(Ct,H,K),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function rm(T,H,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new Ai(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?rs:Ws,minFilter:Zo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const gt=m.state.transmissionRenderTarget[Z.id],Ct=Z.viewport||z;gt.setSize(Ct.z,Ct.w);const Vt=y.getRenderTarget();y.setRenderTarget(gt),y.getClearColor($),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),ct&&Kt.render(K);const Gt=y.toneMapping;y.toneMapping=Mo;const ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),mt===!0&&ft.setGlobalState(y.clippingPlanes,Z),Ml(T,K,Z),C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Wt=0,Re=H.length;Wt<Re;Wt++){const qe=H[Wt],Ze=qe.object,jn=qe.geometry,Ne=qe.material,qt=qe.group;if(Ne.side===Pe&&Ze.layers.test(Z.layers)){const ps=Ne.side;Ne.side=$n,Ne.needsUpdate=!0,am(Ze,K,Z,jn,Ne,qt),Ne.side=ps,Ne.needsUpdate=!0,ae=!0}}ae===!0&&(C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt))}y.setRenderTarget(Vt),y.setClearColor($,j),ne!==void 0&&(Z.viewport=ne),y.toneMapping=Gt}function Ml(T,H,K){const Z=H.isScene===!0?H.overrideMaterial:null;for(let V=0,gt=T.length;V<gt;V++){const Ct=T[V],Vt=Ct.object,Gt=Ct.geometry,ne=Z===null?Ct.material:Z,ae=Ct.group;Vt.layers.test(K.layers)&&am(Vt,H,K,Gt,ne,ae)}}function am(T,H,K,Z,V,gt){T.onBeforeRender(y,H,K,Z,V,gt),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(y,H,K,Z,T,gt),V.transparent===!0&&V.side===Pe&&V.forceSinglePass===!1?(V.side=$n,V.needsUpdate=!0,y.renderBufferDirect(K,H,Z,V,T,gt),V.side=Ao,V.needsUpdate=!0,y.renderBufferDirect(K,H,Z,V,T,gt),V.side=Pe):y.renderBufferDirect(K,H,Z,V,T,gt),T.onAfterRender(y,H,K,Z,V,gt)}function yl(T,H,K){H.isScene!==!0&&(H=Ae);const Z=It.get(T),V=m.state.lights,gt=m.state.shadowsArray,Ct=V.state.version,Vt=Ht.getParameters(T,V.state,gt,H,K),Gt=Ht.getProgramCacheKey(Vt);let ne=Z.programs;Z.environment=T.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(T.isMeshStandardMaterial?X:E).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,ne===void 0&&(T.addEventListener("dispose",re),ne=new Map,Z.programs=ne);let ae=ne.get(Gt);if(ae!==void 0){if(Z.currentProgram===ae&&Z.lightsStateVersion===Ct)return lm(T,Vt),ae}else Vt.uniforms=Ht.getUniforms(T),T.onBeforeCompile(Vt,y),ae=Ht.acquireProgram(Vt,Gt),ne.set(Gt,ae),Z.uniforms=Vt.uniforms;const Wt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=ft.uniform),lm(T,Vt),Z.needsLights=wx(T),Z.lightsStateVersion=Ct,Z.needsLights&&(Wt.ambientLightColor.value=V.state.ambient,Wt.lightProbe.value=V.state.probe,Wt.directionalLights.value=V.state.directional,Wt.directionalLightShadows.value=V.state.directionalShadow,Wt.spotLights.value=V.state.spot,Wt.spotLightShadows.value=V.state.spotShadow,Wt.rectAreaLights.value=V.state.rectArea,Wt.ltc_1.value=V.state.rectAreaLTC1,Wt.ltc_2.value=V.state.rectAreaLTC2,Wt.pointLights.value=V.state.point,Wt.pointLightShadows.value=V.state.pointShadow,Wt.hemisphereLights.value=V.state.hemi,Wt.directionalShadowMap.value=V.state.directionalShadowMap,Wt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Wt.spotShadowMap.value=V.state.spotShadowMap,Wt.spotLightMatrix.value=V.state.spotLightMatrix,Wt.spotLightMap.value=V.state.spotLightMap,Wt.pointShadowMap.value=V.state.pointShadowMap,Wt.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=ae,Z.uniformsList=null,ae}function cm(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=A0.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function lm(T,H){const K=It.get(T);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function yx(T,H,K,Z,V){H.isScene!==!0&&(H=Ae),C.resetTextureUnits();const gt=H.fog,Ct=Z.isMeshStandardMaterial?H.environment:null,Vt=O===null?y.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Fa,Gt=(Z.isMeshStandardMaterial?X:E).get(Z.envMap||Ct),ne=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ae=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Wt=!!K.morphAttributes.position,Re=!!K.morphAttributes.normal,qe=!!K.morphAttributes.color;let Ze=Mo;Z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ze=y.toneMapping);const jn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ne=jn!==void 0?jn.length:0,qt=It.get(Z),ps=m.state.lights;if(mt===!0&&(Bt===!0||T!==b)){const Mi=T===b&&Z.id===A;ft.setState(Z,T,Mi)}let Fe=!1;Z.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==ps.state.version||qt.outputColorSpace!==Vt||V.isBatchedMesh&&qt.batching===!1||!V.isBatchedMesh&&qt.batching===!0||V.isBatchedMesh&&qt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&qt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&qt.instancing===!1||!V.isInstancedMesh&&qt.instancing===!0||V.isSkinnedMesh&&qt.skinning===!1||!V.isSkinnedMesh&&qt.skinning===!0||V.isInstancedMesh&&qt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&qt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&qt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&qt.instancingMorph===!1&&V.morphTexture!==null||qt.envMap!==Gt||Z.fog===!0&&qt.fog!==gt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ft.numPlanes||qt.numIntersection!==ft.numIntersection)||qt.vertexAlphas!==ne||qt.vertexTangents!==ae||qt.morphTargets!==Wt||qt.morphNormals!==Re||qt.morphColors!==qe||qt.toneMapping!==Ze||qt.morphTargetsCount!==Ne)&&(Fe=!0):(Fe=!0,qt.__version=Z.version);let Di=qt.currentProgram;Fe===!0&&(Di=yl(Z,H,V));let dr=!1,li=!1,Wa=!1;const je=Di.getUniforms(),Yi=qt.uniforms;if(yt.useProgram(Di.program)&&(dr=!0,li=!0,Wa=!0),Z.id!==A&&(A=Z.id,li=!0),dr||b!==T){yt.buffers.depth.getReversed()?(xt.copy(T.projectionMatrix),wM(xt),bM(xt),je.setValue(N,"projectionMatrix",xt)):je.setValue(N,"projectionMatrix",T.projectionMatrix),je.setValue(N,"viewMatrix",T.matrixWorldInverse);const Js=je.map.cameraPosition;Js!==void 0&&Js.setValue(N,ee.setFromMatrixPosition(T.matrixWorld)),Ut.logarithmicDepthBuffer&&je.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&je.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,li=!0,Wa=!0)}if(V.isSkinnedMesh){je.setOptional(N,V,"bindMatrix"),je.setOptional(N,V,"bindMatrixInverse");const Mi=V.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),je.setValue(N,"boneTexture",Mi.boneTexture,C))}V.isBatchedMesh&&(je.setOptional(N,V,"batchingTexture"),je.setValue(N,"batchingTexture",V._matricesTexture,C),je.setOptional(N,V,"batchingIdTexture"),je.setValue(N,"batchingIdTexture",V._indirectTexture,C),je.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&je.setValue(N,"batchingColorTexture",V._colorsTexture,C));const Xa=K.morphAttributes;if((Xa.position!==void 0||Xa.normal!==void 0||Xa.color!==void 0)&&Jt.update(V,K,Di),(li||qt.receiveShadow!==V.receiveShadow)&&(qt.receiveShadow=V.receiveShadow,je.setValue(N,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Yi.envMap.value=Gt,Yi.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(Yi.envMapIntensity.value=H.environmentIntensity),li&&(je.setValue(N,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&Sx(Yi,Wa),gt&&Z.fog===!0&&wt.refreshFogUniforms(Yi,gt),wt.refreshMaterialUniforms(Yi,Z,J,ot,m.state.transmissionRenderTarget[T.id]),A0.upload(N,cm(qt),Yi,C)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(A0.upload(N,cm(qt),Yi,C),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&je.setValue(N,"center",V.center),je.setValue(N,"modelViewMatrix",V.modelViewMatrix),je.setValue(N,"normalMatrix",V.normalMatrix),je.setValue(N,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Mi=Z.uniformsGroups;for(let Js=0,Qs=Mi.length;Js<Qs;Js++){const um=Mi[Js];B.update(um,Di),B.bind(um,Di)}}return Di}function Sx(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function wx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(T,H,K){It.get(T.texture).__webglTexture=H,It.get(T.depthTexture).__webglTexture=K;const Z=It.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){const K=It.get(T);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,K=0){O=T,R=H,D=K;let Z=!0,V=null,gt=!1,Ct=!1;if(T){const Gt=It.get(T);if(Gt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(Gt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Gt.__hasExternalTextures)C.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Wt=T.depthTexture;if(Gt.__boundDepthTexture!==Wt){if(Wt!==null&&It.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const ne=T.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ct=!0);const ae=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ae[H])?V=ae[H][K]:V=ae[H],gt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?V=It.get(T).__webglMultisampledFramebuffer:Array.isArray(ae)?V=ae[K]:V=ae,z.copy(T.viewport),G.copy(T.scissor),W=T.scissorTest}else z.copy(zt).multiplyScalar(J).floor(),G.copy(ie).multiplyScalar(J).floor(),W=Ue;if(yt.bindFramebuffer(N.FRAMEBUFFER,V)&&Z&&yt.drawBuffers(T,V),yt.viewport(z),yt.scissor(G),yt.setScissorTest(W),gt){const Gt=It.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Gt.__webglTexture,K)}else if(Ct){const Gt=It.get(T.texture),ne=H||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,K||0,ne)}A=-1},this.readRenderTargetPixels=function(T,H,K,Z,V,gt,Ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Vt=Vt[Ct]),Vt){yt.bindFramebuffer(N.FRAMEBUFFER,Vt);try{const Gt=T.texture,ne=Gt.format,ae=Gt.type;if(!Ut.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Z&&K>=0&&K<=T.height-V&&N.readPixels(H,K,Z,V,fe.convert(ne),fe.convert(ae),gt)}finally{const Gt=O!==null?It.get(O).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,H,K,Z,V,gt,Ct){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Vt=Vt[Ct]),Vt){const Gt=T.texture,ne=Gt.format,ae=Gt.type;if(!Ut.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-Z&&K>=0&&K<=T.height-V){yt.bindFramebuffer(N.FRAMEBUFFER,Vt);const Wt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Wt),N.bufferData(N.PIXEL_PACK_BUFFER,gt.byteLength,N.STREAM_READ),N.readPixels(H,K,Z,V,fe.convert(ne),fe.convert(ae),0);const Re=O!==null?It.get(O).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,Re);const qe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await SM(N,qe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Wt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,gt),N.deleteBuffer(Wt),N.deleteSync(qe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,K=0){T.isTexture!==!0&&(lc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);const Z=Math.pow(2,-K),V=Math.floor(T.image.width*Z),gt=Math.floor(T.image.height*Z),Ct=H!==null?H.x:0,Vt=H!==null?H.y:0;C.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,Ct,Vt,V,gt),yt.unbindTexture()},this.copyTextureToTexture=function(T,H,K=null,Z=null,V=0){T.isTexture!==!0&&(lc("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],H=arguments[2],V=arguments[3]||0,K=null);let gt,Ct,Vt,Gt,ne,ae,Wt,Re,qe;const Ze=T.isCompressedTexture?T.mipmaps[V]:T.image;K!==null?(gt=K.max.x-K.min.x,Ct=K.max.y-K.min.y,Vt=K.isBox3?K.max.z-K.min.z:1,Gt=K.min.x,ne=K.min.y,ae=K.isBox3?K.min.z:0):(gt=Ze.width,Ct=Ze.height,Vt=Ze.depth||1,Gt=0,ne=0,ae=0),Z!==null?(Wt=Z.x,Re=Z.y,qe=Z.z):(Wt=0,Re=0,qe=0);const jn=fe.convert(H.format),Ne=fe.convert(H.type);let qt;H.isData3DTexture?(C.setTexture3D(H,0),qt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(C.setTexture2DArray(H,0),qt=N.TEXTURE_2D_ARRAY):(C.setTexture2D(H,0),qt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const ps=N.getParameter(N.UNPACK_ROW_LENGTH),Fe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Di=N.getParameter(N.UNPACK_SKIP_PIXELS),dr=N.getParameter(N.UNPACK_SKIP_ROWS),li=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ze.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ze.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Gt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ne),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ae);const Wa=T.isDataArrayTexture||T.isData3DTexture,je=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Yi=It.get(T),Xa=It.get(H),Mi=It.get(Yi.__renderTarget),Js=It.get(Xa.__renderTarget);yt.bindFramebuffer(N.READ_FRAMEBUFFER,Mi.__webglFramebuffer),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Js.__webglFramebuffer);for(let Qs=0;Qs<Vt;Qs++)Wa&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(T).__webglTexture,V,ae+Qs),T.isDepthTexture?(je&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(H).__webglTexture,V,qe+Qs),N.blitFramebuffer(Gt,ne,gt,Ct,Wt,Re,gt,Ct,N.DEPTH_BUFFER_BIT,N.NEAREST)):je?N.copyTexSubImage3D(qt,V,Wt,Re,qe+Qs,Gt,ne,gt,Ct):N.copyTexSubImage2D(qt,V,Wt,Re,qe+Qs,Gt,ne,gt,Ct);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else je?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(qt,V,Wt,Re,qe,gt,Ct,Vt,jn,Ne,Ze.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(qt,V,Wt,Re,qe,gt,Ct,Vt,jn,Ze.data):N.texSubImage3D(qt,V,Wt,Re,qe,gt,Ct,Vt,jn,Ne,Ze):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,V,Wt,Re,gt,Ct,jn,Ne,Ze.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,V,Wt,Re,Ze.width,Ze.height,jn,Ze.data):N.texSubImage2D(N.TEXTURE_2D,V,Wt,Re,gt,Ct,jn,Ne,Ze);N.pixelStorei(N.UNPACK_ROW_LENGTH,ps),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Fe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Di),N.pixelStorei(N.UNPACK_SKIP_ROWS,dr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,li),V===0&&H.generateMipmaps&&N.generateMipmap(qt),yt.unbindTexture()},this.copyTextureToTexture3D=function(T,H,K=null,Z=null,V=0){return T.isTexture!==!0&&(lc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],H=arguments[3],V=arguments[4]||0),lc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,K,Z,V)},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){R=0,D=0,O=null,yt.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ps}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}class jd{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=i}clone(){return new jd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Db extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class z2 extends Yn{constructor(t=null,e=1,i=1,s,o,r,a,c,l=vi,u=vi,f,h){super(null,r,a,c,l,u,s,o,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Y0 extends mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Rr=new ue,l1=new ue,Gl=[],u1=new Po,Ub=new ue,Za=new me,ja=new Zs;class Wi extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Y0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ub)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Po),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),u1.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(u1)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),ja.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(ja)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Za.geometry=this.geometry,Za.material=this.material,Za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),t.ray.intersectsSphere(ja)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Rr),l1.multiplyMatrices(i,Rr),Za.matrixWorld=l1,Za.raycast(t,Gl);for(let r=0,a=Gl.length;r<a;r++){const c=Gl[r];c.instanceId=o,c.object=this,e.push(c)}Gl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Y0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new z2(new Float32Array(s*this.count),s,this.count,fu,ns));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Nb extends za{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const f1=new ue,Hh=new Xd,Wl=new Zs,Xl=new k;class k2 extends cn{constructor(t=new Ge,e=new Nb){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=o,t.ray.intersectsSphere(Wl)===!1)return;f1.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(f1);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const h=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let v=h,x=d;v<x;v++){const g=l.getX(v);Xl.fromBufferAttribute(f,g),h1(Xl,g,c,s,t,e,this)}}else{const h=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let v=h,x=d;v<x;v++)Xl.fromBufferAttribute(f,v),h1(Xl,v,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function h1(n,t,e,i,s,o,r){const a=Hh.distanceSqToPoint(n);if(a<e){const c=new k;Hh.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class hs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);const u=i[s],h=i[s+1]-u,d=(r-u)/h;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new at:new k);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new k,s=[],o=[],r=[],a=new k,c=new ue;for(let d=0;d<=t;d++){const v=d/t;s[d]=this.getTangentAt(v,new k)}o[0]=new k,r[0]=new k;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(En(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,v))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(En(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let v=1;v<=t;v++)o[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),r[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Jd extends hs{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Fb extends Jd{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Qd(){let n=0,t=0,e=0,i=0;function s(o,r,a,c){n=o,t=a,e=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,f){let h=(r-o)/l-(a-o)/(l+u)+(a-r)/u,d=(a-r)/u-(c-r)/(u+f)+(c-a)/f;h*=u,d*=u,s(r,a,h,d)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const ql=new k,hf=new Qd,df=new Qd,pf=new Qd;class tp extends hs{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(ql.subVectors(s[0],s[1]).add(s[0]),l=ql);const f=s[a%o],h=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(ql.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=ql),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),hf.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,v,x,g),df.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,v,x,g),pf.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,v,x,g)}else this.curveType==="catmullrom"&&(hf.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),df.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),pf.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return i.set(hf.calc(c),df.calc(c),pf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function d1(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+r)*c+(-3*e+3*i-2*o-r)*a+o*n+e}function Ob(n,t){const e=1-n;return e*e*t}function zb(n,t){return 2*(1-n)*n*t}function kb(n,t){return n*n*t}function yc(n,t,e,i){return Ob(n,t)+zb(n,e)+kb(n,i)}function Bb(n,t){const e=1-n;return e*e*e*t}function Hb(n,t){const e=1-n;return 3*e*e*n*t}function Vb(n,t){return 3*(1-n)*n*n*t}function Gb(n,t){return n*n*n*t}function Sc(n,t,e,i,s){return Bb(n,t)+Hb(n,e)+Vb(n,i)+Gb(n,s)}class B2 extends hs{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Sc(t,s.x,o.x,r.x,a.x),Sc(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wb extends hs{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Sc(t,s.x,o.x,r.x,a.x),Sc(t,s.y,o.y,r.y,a.y),Sc(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class H2 extends hs{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xb extends hs{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class V2 extends hs{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(yc(t,s.x,o.x,r.x),yc(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class G2 extends hs{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(yc(t,s.x,o.x,r.x),yc(t,s.y,o.y,r.y),yc(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class W2 extends hs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(d1(a,c.x,l.x,u.x,f.x),d1(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var K0=Object.freeze({__proto__:null,ArcCurve:Fb,CatmullRomCurve3:tp,CubicBezierCurve:B2,CubicBezierCurve3:Wb,EllipseCurve:Jd,LineCurve:H2,LineCurve3:Xb,QuadraticBezierCurve:V2,QuadraticBezierCurve3:G2,SplineCurve:W2});class qb extends hs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new K0[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new K0[s.type]().fromJSON(s))}return this}}class Z0 extends qb{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new H2(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new V2(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new B2(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new W2(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,o,r,a,c),this}absellipse(t,e,i,s,o,r,a,c){const l=new Jd(t,e,i,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ep extends Ge{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=En(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],u=1/e,f=new k,h=new at,d=new k,v=new k,x=new k;let g=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(v)}for(let S=0;S<=e;S++){const w=i+S*u*s,y=Math.sin(w),U=Math.cos(w);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*y,f.y=t[R].y,f.z=t[R].x*U,r.push(f.x,f.y,f.z),h.x=S/e,h.y=R/(t.length-1),a.push(h.x,h.y);const D=c[3*R+0]*y,O=c[3*R+1],A=c[3*R+0]*U;l.push(D,O,A)}}for(let S=0;S<e;S++)for(let w=0;w<t.length-1;w++){const y=w+S*t.length,U=y,R=y+t.length,D=y+t.length+1,O=y+1;o.push(U,R,O),o.push(D,O,R)}this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ep(t.points,t.segments,t.phiStart,t.phiLength)}}class ba extends Ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new k,u=new at;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=i+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[h]/t+1)/2,u.y=(r[h+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ba(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class tt extends Ge{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],f=[],h=[],d=[];let v=0;const x=[],g=i/2;let m=0;S(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function S(){const y=new k,U=new k;let R=0;const D=(e-t)/i;for(let O=0;O<=o;O++){const A=[],b=O/o,z=b*(e-t)+t;for(let G=0;G<=s;G++){const W=G/s,$=W*c+a,j=Math.sin($),Q=Math.cos($);U.x=z*j,U.y=-b*i+g,U.z=z*Q,f.push(U.x,U.y,U.z),y.set(j,D,Q).normalize(),h.push(y.x,y.y,y.z),d.push(W,1-b),A.push(v++)}x.push(A)}for(let O=0;O<s;O++)for(let A=0;A<o;A++){const b=x[A][O],z=x[A+1][O],G=x[A+1][O+1],W=x[A][O+1];(t>0||A!==0)&&(u.push(b,z,W),R+=3),(e>0||A!==o-1)&&(u.push(z,G,W),R+=3)}l.addGroup(m,R,0),m+=R}function w(y){const U=v,R=new at,D=new k;let O=0;const A=y===!0?t:e,b=y===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,g*b,0),h.push(0,b,0),d.push(.5,.5),v++;const z=v;for(let G=0;G<=s;G++){const $=G/s*c+a,j=Math.cos($),Q=Math.sin($);D.x=A*Q,D.y=g*b,D.z=A*j,f.push(D.x,D.y,D.z),h.push(0,b,0),R.x=j*.5+.5,R.y=Q*.5*b+.5,d.push(R.x,R.y),v++}for(let G=0;G<s;G++){const W=U+G,$=z+G;y===!0?u.push($,$+1,W):u.push($+1,$,W),O+=3}l.addGroup(m,O,y===!0?1:2),m+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jc extends tt{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Jc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qc extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),l(i),u(),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(o.slice(),3)),this.setAttribute("uv",new te(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const w=new k,y=new k,U=new k;for(let R=0;R<e.length;R+=3)d(e[R+0],w),d(e[R+1],y),d(e[R+2],U),c(w,y,U,S)}function c(S,w,y,U){const R=U+1,D=[];for(let O=0;O<=R;O++){D[O]=[];const A=S.clone().lerp(y,O/R),b=w.clone().lerp(y,O/R),z=R-O;for(let G=0;G<=z;G++)G===0&&O===R?D[O][G]=A:D[O][G]=A.clone().lerp(b,G/z)}for(let O=0;O<R;O++)for(let A=0;A<2*(R-O)-1;A++){const b=Math.floor(A/2);A%2===0?(h(D[O][b+1]),h(D[O+1][b]),h(D[O][b])):(h(D[O][b+1]),h(D[O+1][b+1]),h(D[O+1][b]))}}function l(S){const w=new k;for(let y=0;y<o.length;y+=3)w.x=o[y+0],w.y=o[y+1],w.z=o[y+2],w.normalize().multiplyScalar(S),o[y+0]=w.x,o[y+1]=w.y,o[y+2]=w.z}function u(){const S=new k;for(let w=0;w<o.length;w+=3){S.x=o[w+0],S.y=o[w+1],S.z=o[w+2];const y=g(S)/2/Math.PI+.5,U=m(S)/Math.PI+.5;r.push(y,1-U)}v(),f()}function f(){for(let S=0;S<r.length;S+=6){const w=r[S+0],y=r[S+2],U=r[S+4],R=Math.max(w,y,U),D=Math.min(w,y,U);R>.9&&D<.1&&(w<.2&&(r[S+0]+=1),y<.2&&(r[S+2]+=1),U<.2&&(r[S+4]+=1))}}function h(S){o.push(S.x,S.y,S.z)}function d(S,w){const y=S*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function v(){const S=new k,w=new k,y=new k,U=new k,R=new at,D=new at,O=new at;for(let A=0,b=0;A<o.length;A+=9,b+=6){S.set(o[A+0],o[A+1],o[A+2]),w.set(o[A+3],o[A+4],o[A+5]),y.set(o[A+6],o[A+7],o[A+8]),R.set(r[b+0],r[b+1]),D.set(r[b+2],r[b+3]),O.set(r[b+4],r[b+5]),U.copy(S).add(w).add(y).divideScalar(3);const z=g(U);x(R,b+0,S,z),x(D,b+2,w,z),x(O,b+4,y,z)}}function x(S,w,y,U){U<0&&S.x===1&&(r[w]=S.x-1),y.x===0&&y.z===0&&(r[w]=U/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qc(t.vertices,t.indices,t.radius,t.details)}}class ai extends Z0{constructor(t){super(t),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Z0().fromJSON(s))}return this}}const $b={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=X2(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,u,f,h,d;if(i&&(o=Jb(n,t,o,e)),n.length>80*e){a=l=n[0],c=u=n[1];for(let v=e;v<s;v+=e)f=n[v],h=n[v+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Fc(o,r,e,a,c,d,0),r}};function X2(n,t,e,i,s){let o,r;if(s===l5(n,t,e,i)>0)for(o=t;o<e;o+=i)r=p1(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=p1(o,n[o],n[o+1],r);return r&&pu(r,r.next)&&(zc(r),r=r.next),r}function rr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pu(e,e.next)||nn(e.prev,e,e.next)===0)){if(zc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Fc(n,t,e,i,s,o,r){if(!n)return;!r&&o&&i5(n,i,s,o);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,o?Kb(n,i,s,o):Yb(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),zc(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=Zb(rr(n),t,e),Fc(n,t,e,i,s,o,2)):r===2&&jb(n,t,e,i,s,o):Fc(rr(n),t,e,i,s,o,1);break}}}function Yb(n){const t=n.prev,e=n,i=n.next;if(nn(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,c=e.y,l=i.y,u=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,h=s>o?s>r?s:r:o>r?o:r,d=a>c?a>l?a:l:c>l?c:l;let v=i.next;for(;v!==t;){if(v.x>=u&&v.x<=h&&v.y>=f&&v.y<=d&&Kr(s,a,o,c,r,l,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Kb(n,t,e,i){const s=n.prev,o=n,r=n.next;if(nn(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,u=s.y,f=o.y,h=r.y,d=a<c?a<l?a:l:c<l?c:l,v=u<f?u<h?u:h:f<h?f:h,x=a>c?a>l?a:l:c>l?c:l,g=u>f?u>h?u:h:f>h?f:h,m=Vh(d,v,t,e,i),S=Vh(x,g,t,e,i);let w=n.prevZ,y=n.nextZ;for(;w&&w.z>=m&&y&&y.z<=S;){if(w.x>=d&&w.x<=x&&w.y>=v&&w.y<=g&&w!==s&&w!==r&&Kr(a,u,c,f,l,h,w.x,w.y)&&nn(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=x&&y.y>=v&&y.y<=g&&y!==s&&y!==r&&Kr(a,u,c,f,l,h,y.x,y.y)&&nn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=x&&w.y>=v&&w.y<=g&&w!==s&&w!==r&&Kr(a,u,c,f,l,h,w.x,w.y)&&nn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=v&&y.y<=g&&y!==s&&y!==r&&Kr(a,u,c,f,l,h,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Zb(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!pu(s,o)&&q2(s,i,i.next,o)&&Oc(s,o)&&Oc(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),zc(i),zc(i.next),i=n=o),i=i.next}while(i!==n);return rr(i)}function jb(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&r5(r,a)){let c=$2(r,a);r=rr(r,r.next),c=rr(c,c.next),Fc(r,t,e,i,s,o,0),Fc(c,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Jb(n,t,e,i){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*i,c=o<r-1?t[o+1]*i:n.length,l=X2(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(o5(l));for(s.sort(Qb),o=0;o<s.length;o++)e=t5(s[o],e);return e}function Qb(n,t){return n.x-t.x}function t5(n,t){const e=e5(n,t);if(!e)return t;const i=$2(e,n);return rr(i,i.next),rr(e,e.next)}function e5(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=o&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,f;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Kr(r<l?o:i,r,c,l,r<l?i:o,r,e.x,e.y)&&(f=Math.abs(r-e.y)/(o-e.x),Oc(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&n5(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function n5(n,t){return nn(n.prev,n,t.prev)<0&&nn(t.next,n,n.next)<0}function i5(n,t,e,i){let s=n;do s.z===0&&(s.z=Vh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,s5(s)}function s5(n){let t,e,i,s,o,r,a,c,l=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,l*=2}while(r>1);return n}function Vh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function o5(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Kr(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function r5(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!a5(n,t)&&(Oc(n,t)&&Oc(t,n)&&c5(n,t)&&(nn(n.prev,n,t.prev)||nn(n,t.prev,t))||pu(n,t)&&nn(n.prev,n,n.next)>0&&nn(t.prev,t,t.next)>0)}function nn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pu(n,t){return n.x===t.x&&n.y===t.y}function q2(n,t,e,i){const s=Yl(nn(n,t,e)),o=Yl(nn(n,t,i)),r=Yl(nn(e,i,n)),a=Yl(nn(e,i,t));return!!(s!==o&&r!==a||s===0&&$l(n,e,t)||o===0&&$l(n,i,t)||r===0&&$l(e,n,i)||a===0&&$l(e,t,i))}function $l(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Yl(n){return n>0?1:n<0?-1:0}function a5(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&q2(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Oc(n,t){return nn(n.prev,n,n.next)<0?nn(n,t,n.next)>=0&&nn(n,n.prev,t)>=0:nn(n,t,n.prev)<0||nn(n,n.next,t)<0}function c5(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $2(n,t){const e=new Gh(n.i,n.x,n.y),i=new Gh(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function p1(n,t,e,i){const s=new Gh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function l5(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class yo{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return yo.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];m1(t),g1(i,t);let r=t.length;e.forEach(m1);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,g1(i,e[c]);const a=$b.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function m1(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function g1(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ci extends Ge{constructor(t=new ai([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:u5;let w,y=!1,U,R,D,O;m&&(w=m.getSpacedPoints(u),y=!0,h=!1,U=m.computeFrenetFrames(u,!1),R=new k,D=new k,O=new k),h||(g=0,d=0,v=0,x=0);const A=a.extractPoints(l);let b=A.shape;const z=A.holes;if(!yo.isClockWise(b)){b=b.reverse();for(let ct=0,dt=z.length;ct<dt;ct++){const N=z[ct];yo.isClockWise(N)&&(z[ct]=N.reverse())}}const W=yo.triangulateShape(b,z),$=b;for(let ct=0,dt=z.length;ct<dt;ct++){const N=z[ct];b=b.concat(N)}function j(ct,dt,N){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(dt,N)}const Q=b.length,ot=W.length;function J(ct,dt,N){let Xt,ut,Ut;const yt=ct.x-dt.x,Yt=ct.y-dt.y,It=N.x-ct.x,C=N.y-ct.y,E=yt*yt+Yt*Yt,X=yt*C-Yt*It;if(Math.abs(X)>Number.EPSILON){const nt=Math.sqrt(E),lt=Math.sqrt(It*It+C*C),it=dt.x-Yt/nt,Ht=dt.y+yt/nt,wt=N.x-C/lt,Dt=N.y+It/lt,_e=((wt-it)*C-(Dt-Ht)*It)/(yt*C-Yt*It);Xt=it+yt*_e-ct.x,ut=Ht+Yt*_e-ct.y;const ft=Xt*Xt+ut*ut;if(ft<=2)return new at(Xt,ut);Ut=Math.sqrt(ft/2)}else{let nt=!1;yt>Number.EPSILON?It>Number.EPSILON&&(nt=!0):yt<-Number.EPSILON?It<-Number.EPSILON&&(nt=!0):Math.sign(Yt)===Math.sign(C)&&(nt=!0),nt?(Xt=-Yt,ut=yt,Ut=Math.sqrt(E)):(Xt=yt,ut=Yt,Ut=Math.sqrt(E/2))}return new at(Xt/Ut,ut/Ut)}const vt=[];for(let ct=0,dt=$.length,N=dt-1,Xt=ct+1;ct<dt;ct++,N++,Xt++)N===dt&&(N=0),Xt===dt&&(Xt=0),vt[ct]=J($[ct],$[N],$[Xt]);const Tt=[];let zt,ie=vt.concat();for(let ct=0,dt=z.length;ct<dt;ct++){const N=z[ct];zt=[];for(let Xt=0,ut=N.length,Ut=ut-1,yt=Xt+1;Xt<ut;Xt++,Ut++,yt++)Ut===ut&&(Ut=0),yt===ut&&(yt=0),zt[Xt]=J(N[Xt],N[Ut],N[yt]);Tt.push(zt),ie=ie.concat(zt)}for(let ct=0;ct<g;ct++){const dt=ct/g,N=d*Math.cos(dt*Math.PI/2),Xt=v*Math.sin(dt*Math.PI/2)+x;for(let ut=0,Ut=$.length;ut<Ut;ut++){const yt=j($[ut],vt[ut],Xt);xt(yt.x,yt.y,-N)}for(let ut=0,Ut=z.length;ut<Ut;ut++){const yt=z[ut];zt=Tt[ut];for(let Yt=0,It=yt.length;Yt<It;Yt++){const C=j(yt[Yt],zt[Yt],Xt);xt(C.x,C.y,-N)}}}const Ue=v+x;for(let ct=0;ct<Q;ct++){const dt=h?j(b[ct],ie[ct],Ue):b[ct];y?(D.copy(U.normals[0]).multiplyScalar(dt.x),R.copy(U.binormals[0]).multiplyScalar(dt.y),O.copy(w[0]).add(D).add(R),xt(O.x,O.y,O.z)):xt(dt.x,dt.y,0)}for(let ct=1;ct<=u;ct++)for(let dt=0;dt<Q;dt++){const N=h?j(b[dt],ie[dt],Ue):b[dt];y?(D.copy(U.normals[ct]).multiplyScalar(N.x),R.copy(U.binormals[ct]).multiplyScalar(N.y),O.copy(w[ct]).add(D).add(R),xt(O.x,O.y,O.z)):xt(N.x,N.y,f/u*ct)}for(let ct=g-1;ct>=0;ct--){const dt=ct/g,N=d*Math.cos(dt*Math.PI/2),Xt=v*Math.sin(dt*Math.PI/2)+x;for(let ut=0,Ut=$.length;ut<Ut;ut++){const yt=j($[ut],vt[ut],Xt);xt(yt.x,yt.y,f+N)}for(let ut=0,Ut=z.length;ut<Ut;ut++){const yt=z[ut];zt=Tt[ut];for(let Yt=0,It=yt.length;Yt<It;Yt++){const C=j(yt[Yt],zt[Yt],Xt);y?xt(C.x,C.y+w[u-1].y,w[u-1].x+N):xt(C.x,C.y,f+N)}}}st(),mt();function st(){const ct=s.length/3;if(h){let dt=0,N=Q*dt;for(let Xt=0;Xt<ot;Xt++){const ut=W[Xt];$t(ut[2]+N,ut[1]+N,ut[0]+N)}dt=u+g*2,N=Q*dt;for(let Xt=0;Xt<ot;Xt++){const ut=W[Xt];$t(ut[0]+N,ut[1]+N,ut[2]+N)}}else{for(let dt=0;dt<ot;dt++){const N=W[dt];$t(N[2],N[1],N[0])}for(let dt=0;dt<ot;dt++){const N=W[dt];$t(N[0]+Q*u,N[1]+Q*u,N[2]+Q*u)}}i.addGroup(ct,s.length/3-ct,0)}function mt(){const ct=s.length/3;let dt=0;Bt($,dt),dt+=$.length;for(let N=0,Xt=z.length;N<Xt;N++){const ut=z[N];Bt(ut,dt),dt+=ut.length}i.addGroup(ct,s.length/3-ct,1)}function Bt(ct,dt){let N=ct.length;for(;--N>=0;){const Xt=N;let ut=N-1;ut<0&&(ut=ct.length-1);for(let Ut=0,yt=u+g*2;Ut<yt;Ut++){const Yt=Q*Ut,It=Q*(Ut+1),C=dt+Xt+Yt,E=dt+ut+Yt,X=dt+ut+It,nt=dt+Xt+It;ee(C,E,X,nt)}}}function xt(ct,dt,N){c.push(ct),c.push(dt),c.push(N)}function $t(ct,dt,N){jt(ct),jt(dt),jt(N);const Xt=s.length/3,ut=S.generateTopUV(i,s,Xt-3,Xt-2,Xt-1);Ae(ut[0]),Ae(ut[1]),Ae(ut[2])}function ee(ct,dt,N,Xt){jt(ct),jt(dt),jt(Xt),jt(dt),jt(N),jt(Xt);const ut=s.length/3,Ut=S.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);Ae(Ut[0]),Ae(Ut[1]),Ae(Ut[3]),Ae(Ut[1]),Ae(Ut[2]),Ae(Ut[3])}function jt(ct){s.push(c[ct*3+0]),s.push(c[ct*3+1]),s.push(c[ct*3+2])}function Ae(ct){o.push(ct.x),o.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return f5(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new K0[s.type]().fromJSON(s)),new ci(i,t.options)}}const u5={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new at(o,r),new at(a,c),new at(l,u)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],v=t[s*3+2],x=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new at(r,1-c),new at(l,1-f),new at(h,1-v),new at(x,1-m)]:[new at(a,1-c),new at(u,1-f),new at(d,1-v),new at(g,1-m)]}};function f5(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class mu extends Qc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mu(t.radius,t.detail)}}class tl extends Qc{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tl(t.radius,t.detail)}}class el extends Ge{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let f=t;const h=(e-t)/s,d=new k,v=new at;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const m=o+g/i*r;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,u.push(v.x,v.y)}f+=h}for(let x=0;x<s;x++){const g=x*(i+1);for(let m=0;m<i;m++){const S=m+g,w=S,y=S+i+1,U=S+i+2,R=S+1;a.push(w,y,R),a.push(y,U,R)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class np extends Ge{constructor(t=new ai([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(r,2));function l(u){const f=s.length/3,h=u.extractPoints(e);let d=h.shape;const v=h.holes;yo.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=v.length;g<m;g++){const S=v[g];yo.isClockWise(S)===!0&&(v[g]=S.reverse())}const x=yo.triangulateShape(d,v);for(let g=0,m=v.length;g<m;g++){const S=v[g];d=d.concat(S)}for(let g=0,m=d.length;g<m;g++){const S=d[g];s.push(S.x,S.y,0),o.push(0,0,1),r.push(S.x,S.y)}for(let g=0,m=x.length;g<m;g++){const S=x[g],w=S[0]+f,y=S[1]+f,U=S[2]+f;i.push(w,y,U),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return h5(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new np(i,t.curveSegments)}}function h5(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class un extends Ge{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const u=[],f=new k,h=new k,d=[],v=[],x=[],g=[];for(let m=0;m<=i;m++){const S=[],w=m/i;let y=0;m===0&&r===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let U=0;U<=e;U++){const R=U/e;f.x=-t*Math.cos(s+R*o)*Math.sin(r+w*a),f.y=t*Math.cos(r+w*a),f.z=t*Math.sin(s+R*o)*Math.sin(r+w*a),v.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(R+y,1-w),S.push(l++)}u.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){const w=u[m][S+1],y=u[m][S],U=u[m+1][S],R=u[m+1][S+1];(m!==0||r>0)&&d.push(w,y,R),(m!==i-1||c<Math.PI)&&d.push(y,U,R)}this.setIndex(d),this.setAttribute("position",new te(v,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ip extends Qc{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ip(t.radius,t.detail)}}class Qe extends Ge{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new k,f=new k,h=new k;for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){const x=v/s*o,g=d/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(v/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){const x=(s+1)*d+v-1,g=(s+1)*(d-1)+v-1,m=(s+1)*(d-1)+v,S=(s+1)*d+v;r.push(x,g,S),r.push(g,m,S)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class gu extends Ge{constructor(t=new G2(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new k,c=new k,l=new at;let u=new k;const f=[],h=[],d=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function x(){for(let w=0;w<e;w++)g(w);g(o===!1?e:0),S(),m()}function g(w){u=t.getPointAt(w/e,u);const y=r.normals[w],U=r.binormals[w];for(let R=0;R<=s;R++){const D=R/s*Math.PI*2,O=Math.sin(D),A=-Math.cos(D);c.x=A*y.x+O*U.x,c.y=A*y.y+O*U.y,c.z=A*y.z+O*U.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){const U=(s+1)*(w-1)+(y-1),R=(s+1)*w+(y-1),D=(s+1)*w+y,O=(s+1)*(w-1)+y;v.push(U,R,O),v.push(R,D,O)}}function S(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)l.x=w/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new gu(new K0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class d5 extends De{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class nl extends za{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=S2,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sp extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class p5 extends sp{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const mf=new ue,v1=new k,_1=new k;class Y2{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $d,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;v1.setFromMatrixPosition(t.matrixWorld),e.position.copy(v1),_1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_1),e.updateMatrixWorld(),mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const x1=new ue,Ja=new k,gf=new k;class m5 extends Y2{constructor(){super(new pi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,o=t.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Ja.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ja),gf.copy(i.position),gf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(gf),i.updateMatrixWorld(),s.makeTranslation(-Ja.x,-Ja.y,-Ja.z),x1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(x1)}}class So extends sp{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new m5}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class g5 extends Y2{constructor(){super(new Yd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class v5 extends sp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new g5}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _5{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=M1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=M1();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function M1(){return performance.now()}const y1=new ue;class K2{constructor(t,e,i=0,s=1/0){this.ray=new Xd(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return y1.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(y1),this}intersectObject(t,e=!0,i=[]){return Wh(t,this,i,e),i.sort(S1),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Wh(t[s],this,i,e);return i.sort(S1),i}}function S1(n,t){return n.distance-t.distance}function Wh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Wh(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nd);const ye=n=>document.getElementById(n),F=(n=0,t=0,e=0)=>new k(n,t,e),Se=(n,t,e)=>Math.min(e,Math.max(t,n)),Y=(n,t,e)=>n+(t-n)*e,_t=(n,t,e)=>(e=Se((e-n)/(t-n),0,1),e*e*(3-2*e)),we=(n,t,e,i)=>Y(n,t,1-Math.exp(-e*i)),il=n=>Math.atan2(Math.sin(n),Math.cos(n)),Pi=(n,t,e,i)=>n+il(t-n)*(1-Math.exp(-e*i));let Hr=11;const x5=n=>Hr=n,on=()=>{Hr=Hr+1831565813|0;let n=Math.imul(Hr^Hr>>>15,1|Hr);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},q=(n,t)=>n+(t-n)*on(),$e=n=>n[on()*n.length|0],ar=matchMedia("(prefers-reduced-motion:reduce)").matches,Ke=n=>F((Math.random()-.5)*2*n,(Math.random()-.5)*2*n,(Math.random()-.5)*2*n),Ea=new Lt("#86735b"),M5=new Lt("#0d2150"),vu=47,_u=105,Xi=new Ib({canvas:ye("c"),antialias:!1,powerPreference:"high-performance"});Xi.shadowMap.enabled=!0;Xi.shadowMap.type=Fd;Xi.toneMapping=Od;Xi.toneMappingExposure=1.12;const Mt=new Db;Mt.fog=new jd(Ea.clone(),vu,_u);Mt.background=null;const le=new pi(26,1,.5,600);function Ba(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,c=new Ge;let l=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+u);u+=n[h].attributes.position.count}c.setIndex(f)}for(const u in o){const f=w1(o[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in r){const f=r[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let x=0;x<r[u].length;++x)d.push(r[u][x][h]);const v=w1(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}function w1(n){let t,e,i,s=-1,o=0;for(let l=0;l<n.length;++l){const u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*e}const r=new t(o),a=new mn(r,e,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let h=0,d=u.count;h<d;h++)for(let v=0;v<e;v++){const x=u.getComponent(h,v);a.setComponent(h+f,v,x)}}else r.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const y5=`
float paintHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float paintNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(paintHash(i),paintHash(i+vec3(1,0,0)),f.x),mix(paintHash(i+vec3(0,1,0)),paintHash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(paintHash(i+vec3(0,0,1)),paintHash(i+vec3(1,0,1)),f.x),mix(paintHash(i+vec3(0,1,1)),paintHash(i+vec3(1,1,1)),f.x),f.y),f.z);}`,b1="varying vec3 vPaint;varying float vHigh;",S5=`vPaint=position;
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vHigh=(modelMatrix*w).y;}`,w5="vec3(.30,.235,.165)",b5="vec3(1.13,.93,.76)",E5="vec3(.50,.45,.46)",T5=`{
  float up=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
  float side=1.-smoothstep(.5,.8,abs(up));
  // 붓 자국: 옆면은 위아래로, 윗면은 비스듬히 길게 끈다
  vec3 st=mix(vec3(vPaint.x*.7+vPaint.z*.5,vPaint.y,vPaint.z*4.2-vPaint.x*2.6),vec3(vPaint.x*4.6,vPaint.y*.8,vPaint.z*4.6),side);
  float big=smoothstep(.2,.8,paintNoise(vPaint*.33+3.7)),brush=paintNoise(st+big*1.5);
  float patchy=big*.62+smoothstep(.25,.75,brush)*.38;
  vec3 c=diffuseColor.rgb;
  c*=mix(.84,1.13,patchy);
  c=mix(c,c*${b5},smoothstep(.55,.95,brush)*mix(.25,.9,big));
  c=mix(c,${w5},smoothstep(.55,.95,up)*mix(.12,.34,big)*uDust);
  float low=(1.-smoothstep(.2,.8,up))*smoothstep(1.5,-.1,vHigh+brush*.5);
  c=mix(c,c*${E5},low);
  c*=mix(.8,1.,smoothstep(-.7,.2,up)); // 아래를 보는 면은 더 어둡다
  diffuseColor.rgb=c;
  roughnessFactor=clamp(roughnessFactor+(patchy-.5)*.22,.08,1.);
}`;function A5(n,t=1){n.uniforms.uDust={value:t},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${b1}`).replace("#include <project_vertex>",`#include <project_vertex>
${S5}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${b1}uniform float uDust;${y5}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${T5}`)}const xu={value:new Lt("#ffcf96")},Mu={value:.75};function Vn({each:n=null,dust:t=1,edge:e=null,edgeS:i=1.5,...s}={}){const o=new nl({flatShading:!0,vertexColors:!0,roughness:.62,metalness:.22,...s});return o.onBeforeCompile=r=>{n==null||n.patch(r),A5(r,t),r.uniforms.uRim=e?{value:new Lt(e)}:xu,r.uniforms.uRimS=e?{value:i}:Mu,r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim;uniform float uRimS;`).replace("#include <opaque_fragment>",`float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
      float up=smoothstep(-.1,.9,dot(normal,(viewMatrix*vec4(-.45,.75,-.48,0.)).xyz));
      outgoingLight+=uRim*fr*uRimS*(.25+up);
      #include <opaque_fragment>`)},o.customProgramCacheKey=()=>`iron${(n==null?void 0:n.key)??""}`,o}const Ha=Vn(),kc=Vn({side:Pe}),P=(n,t,e,i=.05)=>{i=Math.min(i,n/3,t/3,e/3);const s=new ai,o=n/2-i,r=t/2-i;s.moveTo(-o,-r),s.lineTo(o,-r),s.lineTo(o,r),s.lineTo(-o,r);const a=new ci(s,{depth:e-2*i,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1});return a.translate(0,0,-e/2+i),a},rn=(n,t=10)=>new ep(n.map(e=>new at(e[0],e[1])),t),gn=(n,t,e=9)=>rn([[n*.78,-t/2],[n*1.18,-t/2],[n*1.18,-t/2+.12],[n,-t/2+.14],[n,t/2-.14],[n*1.18,t/2-.12],[n*1.18,t/2],[n*.78,t/2],[n*.78,-t/2]],e),aa=(n,t)=>rn([[0,-t/2],[n,-t/2],[n,-t*.2],[n*1.06,-t*.17],[n,-t*.14],[n,t*.14],[n*1.06,t*.17],[n,t*.2],[n,t/2],[n*.9,t/2],[n*.9,t/2-.06],[0,t/2-.06]],11),Z2=n=>{const t=new ai;[[-.3,-.35],[.3,-.35],[.3,-.24],[.07,-.24],[.07,.24],[.3,.24],[.3,.35],[-.3,.35],[-.3,.24],[-.07,.24],[-.07,-.24],[-.3,-.24]].forEach((i,s)=>s?t.lineTo(...i):t.moveTo(...i));const e=new ci(t,{depth:n,bevelEnabled:!1});return e.translate(0,0,-n/2),e},op=(n,t,e,i=28)=>{const s=new ai;s.absarc(0,0,n,0,Math.PI*2);const o=new Z0;o.absarc(0,0,t,0,Math.PI*2,!0),s.holes.push(o);const r=.035,a=new ci(s,{depth:e-2*r,curveSegments:i,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:1});return a.translate(0,0,-e/2+r),a},p=(n,t,e,i=0,s=0,o=0,r=1)=>new ue().compose(F(n,t,e),new Dn().setFromEuler(new Ln(i,s,o)),typeof r=="number"?F(r,r,r):r),Kl=new Lt;function L(n,t,e,i=0,s=.09){n=n.index?n.toNonIndexed():n.clone(),e&&n.applyMatrix4(e),n.deleteAttribute("uv"),n.computeVertexNormals();const o=n.attributes.position,r=new Float32Array(o.count*3);Kl.set(t);const a=1+q(-s,s);for(let c=0;c<o.count;c+=3){const l=a*(1+q(-.05,.05));for(let u=0;u<3;u++){const f=o.getY(c+u),h=l*(i?Y(.34,1,_t(-.2,i,f)):1);r.set([Kl.r*h,Kl.g*h,Kl.b*h],(c+u)*3)}}return n.setAttribute("color",new mn(r,3)),n}const Et=(n,t=Ha)=>{const e=new me(n.length>1?Ba(n):n[0],t);return e.castShadow=e.receiveShadow=!0,e},_={k0:"#1d1915",k1:"#2c2620",k2:"#40372e",k3:"#5b4e40",r0:"#542d1c",r1:"#74432b",r2:"#8a5536",b0:"#7a5b2c",b1:"#a67c3a",s:"#c9bda6",g0:"#4c443b",g1:"#5a5045"},qi=(n,t,e)=>{const i=e.clone().sub(t),s=i.length()||.01;n.position.copy(t).addScaledVector(i,.5),n.quaternion.setFromUnitVectors(n.up0,i.divideScalar(s)),n.scale.set(1,s,1)},I={mode:"title",time:0,slow:0,focus:0,shake:0,kick:F(),got:0,cp:F(0,0,4),wave:0,cin:0,wind:0,halt:!1,gateY:0,guideT:0,atk:0,dod:0,wakeT:0,area:null},R0=[],Lo=(n,t)=>R0.push({t:n,f:t});function R5(n){for(let t=R0.length-1;t>=0;t--)(R0[t].t-=n)<=0&&R0.splice(t,1)[0].f()}const C5=[[0,5,6,0,-2,6.5],[0,-2,4.2,3,-16,4.2],[3,-17,8,3,-17,8],[3,-17,4,-3,-28,3.6],[-3,-28,3.5,-3,-41,3.5],[-3,-41,4,0,-53,4],[0,-53,10.5,0,-53,10.5],[0,-53,3.6,3,-74,3.6],[3,-74,7.2,3,-74,7.2]],He=(n,t)=>{let e=1e9;for(const[i,s,o,r,a,c]of C5){const l=r-i,u=a-s,f=l*l+u*u,h=f?Se(((n-i)*l+(t-s)*u)/f,0,1):0;e=Math.min(e,Math.hypot(n-i-l*h,t-s-u*h)-Y(o,c,h))}return e},Oi=(n,t)=>{const e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Bc=(n,t)=>{const e=Math.floor(n),i=Math.floor(t),s=_t(0,1,n-e),o=_t(0,1,t-i);return Y(Y(Oi(e,i),Oi(e+1,i),s),Y(Oi(e,i+1),Oi(e+1,i+1),s),o)},Ve=.42,vf=.84,is=[-Math.sin(Ve),-Math.cos(Ve)],sl=(n,t)=>{let e=9;for(let i=1;i<11;i+=1.4)e=Math.min(e,He(n+is[0]*i,t+is[1]*i));return _t(-1,6,e)},Ie=(n,t)=>{const e=He(n,t);if(e<0)return-.08;const i=Y(.16,1,sl(n,t));return-.08+_t(0,7,e)*(3+3.4*Bc(n*.16,t*.16))*i+_t(.3,2,e)*.35*Bc(n*.9,t*.9)},j0=(n,t)=>{for(let e=0;e<3;e++){const i=He(n.x,n.z)+t;if(i<=0)break;const s=.05,o=He(n.x+s,n.z)-He(n.x-s,n.z),r=He(n.x,n.z+s)-He(n.x,n.z-s),a=Math.hypot(o,r)||1;n.x-=o/a*i,n.z-=r/a*i}I.gateY>-3&&n.z<-63.7&&n.z>-68&&(n.z=-63.7)},P5=[{z:-8,big:["#5a3526","#4d3a2e","#44332a"],rust:"#7d4327",dirt:"#3f2f26",tile:["#6f5a48","#685442"]},{z:-25,big:["#4b4a40","#403f37","#56503f"],rust:"#70422a",dirt:"#37322a",tile:["#6b6353","#645b4b"]},{z:-43,big:["#50302a","#3b2b28","#472d27"],rust:"#7a3524",dirt:"#332622",tile:["#665044","#5e4a3f"]},{z:-65,big:["#35302e","#2c2726","#423630"],rust:"#6e3d26",dirt:"#2d2624",tile:["#6c5b4b","#645344"]},{z:-999,big:["#62584a","#554c40","#6c6150"],rust:"#74482f",dirt:"#433a30",tile:["#7a6c59","#726451"]}],L5=7,Hc=(n,t)=>P5.find(e=>t+(Bc(n*.12+40,t*.12)-.5)*L5>e.z),j2=n=>1.06-.34*_t(-2.6,.4,n);function rp(n,t){return[1,3,5].map(e=>Math.min(255,Math.round(parseInt(n.slice(e,e+2),16)*t)).toString(16).padStart(2,"0")).join("")}const fc=2.3,I5=.02,D5=.2;function U5(n){const t=n.attributes.position,e=n.attributes.color,i=new Lt;for(let s=0;s<t.count;s+=3){const o=t.getX(s),r=t.getZ(s);i.set(Hc(o,r).dirt).multiplyScalar(.9+.2*Oi(o,r));for(let a=0;a<3;a++)e.setXYZ(s+a,i.r,i.g,i.b)}}const J2=[];{const n=[],r=[],a=(d,v)=>{const x=-36+d*1.06+(Oi(d,v)-.5)*.5,g=-114+v*1.06+(Oi(v,d)-.5)*.5;return[x,Ie(x,g),g]};for(let d=0;d<74;d++)for(let v=0;v<142;v++){const x=a(d,v),g=a(d+1,v),m=a(d,v+1),S=a(d+1,v+1);r.push(...x,...m,...g,...g,...m,...S)}const c=new Ge;c.setAttribute("position",new te(r,3)),c.setAttribute("uv",new te(new Float32Array(r.length/3*2),2));const l=L(c,"#fff",null,0,0);U5(l);const u=Et([l]);u.castShadow=!1,Mt.add(u);let f=0;for(let d=-84;d<13;d+=fc,f++)for(let v=-16+f%2*fc*.5;v<18;v+=fc){const x=He(v,d);if(x>.6)continue;const g=fc-.07,m=_t(-2.5,.5,x),S=Hc(v,d),w=Oi(Math.round(v*9)+.5,Math.round(d*9)+.5),y=Y(I5,D5,_t(-4,-.5,x)),U="#"+rp(Oi(d,v)<.06?"#6b4f3a":S.tile[w*97%1<.6?0:1],j2(x));if(w<y){J2.push({x:v,z:d,c:U,k:w/y});continue}const R=p(v,-.05-m*.02,d,q(-.01,.01)*(1+m*3),q(-.012,.012)*(1+m*4),q(-.01,.01)*(1+m*3));if(Oi(v,d)<.3)for(const D of[-1,1])n.push(L(P(g/2-.03,.12,g,.035),U,R.clone().multiply(p(D*g/4,0,0)),0,.05));else n.push(L(P(g,.12,g,.035),U,R,0,.05));if(Oi(d+3,v)<.22)for(const D of[-1,1])for(const O of[-1,1])n.push(L(new tt(.05,.07,.05,6,1),_.k2,p(v+D*g*.42,.03,d+O*g*.42)))}const h=Et(n);h.castShadow=!1,Mt.add(h)}const N5=.26,F5=13,O5=6,z5=.18,Q2=[[0,.8],[0,1.6],[0,2.5],[-.5,1.5],[.5,1.5]],k5=3.2,Zr=64,wc=new z2(new Uint8Array(Zr*Zr),Zr,Zr,fu);wc.needsUpdate=!0;const B5={value:wc};function H5(n){n.uniforms.uGone=B5,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float oid;uniform sampler2D uGone;`).replace("#include <project_vertex>",`#include <project_vertex>
      int id=int(oid+.5);if(texelFetch(uGone,ivec2(id%${Zr},id/${Zr}),0).r>.5)gl_Position=vec4(2.,2.,2.,1.);`)}const V5=new In({colorWrite:!1,transparent:!0,side:Pe,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});function G5(n){const t=n.clone();return t.onBeforeCompile=n.onBeforeCompile,t.customProgramCacheKey=n.customProgramCacheKey,t.transparent=!0,t.forceSinglePass=!0,t}const J0=[],ap=()=>{const n={id:J0.length,parts:[],extra:[],a:1,hold:0,ball:new Zs};return J0.push(n),n};function tv(n,t,e=!0){const i={o:t,solid:t.material,order:t.renderOrder,ghost:null,depth:null};(e?n.parts:n.extra).push(i)}function si(n,t){const e=t??ap();return n.traverse(i=>i.isMesh&&tv(e,i,!t)),e}function W5(n,t,e,i,s){const o=new Ge;for(const l in t.attributes)o.setAttribute(l,t.attributes[l]);o.setDrawRange(e,i);const r=new Po,a=F();for(let l=e;l<e+i;l++)r.expandByPoint(a.fromBufferAttribute(t.attributes.position,l));o.boundingBox=r,o.boundingSphere=r.getBoundingSphere(new Zs);const c=new me(o,s);c.receiveShadow=!0,c.userData.lone=!0,tv(n,c)}function Xh(n,t){const e=t<.995,{o:i}=n;i.userData.lone&&(e&&!i.parent&&Mt.add(i),!e&&i.parent&&Mt.remove(i)),e&&!n.ghost&&(n.ghost=G5(n.solid),i.isInstancedMesh||(n.depth=new me(i.geometry,V5),n.depth.renderOrder=20,i.add(n.depth))),n.depth&&(n.depth.visible=e),i.material=e?n.ghost:n.solid,i.renderOrder=e?21:n.order,e&&(n.ghost.opacity=t,n.ghost.color.copy(n.solid.color),n.solid.emissive&&n.ghost.emissive.copy(n.solid.emissive))}const _f=new K2,bc=F(),qh=F(),$h=F(),E1=F(),T1=F(),Zl=new Zs,xf=[],Yh=Q2.map(()=>({d:F(),far:0}));function X5(n){const{o:t}=n;t.geometry.boundingSphere||t.geometry.computeBoundingSphere(),Zl.copy(t.geometry.boundingSphere),t.userData.lone||Zl.applyMatrix4(t.matrixWorld);const e=Math.max(0,Math.min(qh.length(),T1.copy(Zl.center).sub(bc).dot($h)));if(T1.addScaledVector($h,-e).length()>Zl.radius+k5)return!1;for(const i of Yh)if(_f.set(bc,i.d),_f.far=i.far,xf.length=0,t.raycast(_f,xf),xf.length)return!0;return!1}let C0=0;function q5(){const n=e=>e.o.userData.lone,t=J0.flatMap(e=>e.parts);for(const e of[t.find(n),t.find(i=>!n(i))])if(e){Xh(e,C0?1:.98);for(const i of[e.o,e.depth])i&&(i.frustumCulled=!!C0)}C0++}function $5(n,t){C0<2&&q5();const e=I.mode==="play"||I.mode==="wake";e&&(bc.copy(le.position),E1.setFromMatrixColumn(le.matrixWorld,0),qh.copy(n).setY(n.y+1.5).sub(bc),$h.copy(qh).normalize(),Q2.forEach(([s,o],r)=>{const{d:a}=Yh[r];a.copy(n).addScaledVector(E1,s),a.y+=o,a.sub(bc),Yh[r].far=a.length()-.5,a.normalize()}));let i=!1;for(const s of J0){e&&s.parts.some(X5)?s.hold=z5:s.hold-=t;const o=e&&s.hold>0?N5:1;if(s.a===o)continue;s.a=we(s.a,o,o<1?F5:O5,t),Math.abs(s.a-o)<.006&&(s.a=o);for(const a of s.parts)Xh(a,s.a);for(const a of s.extra)Xh(a,s.a);const r=s.a<.995?255:0;wc.image.data[s.id]!==r&&(wc.image.data[s.id]=r,i=!0)}i&&(wc.needsUpdate=!0)}const Y5=26,K5=Vn({roughness:.55,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-4}),Z5=Vn({side:Pe,each:{key:"tall",patch:H5}}),j5={tall:Z5,floor:Ha,oil:K5},jo={};let Kh=null;function cp(n,t,e,i){var o;e&&(t=e.z??(e.z=t));const s=jo[o=`${n} ${Math.floor(t/Y5)}`]??(jo[o]=new Map);s.has(e)||s.set(e,[]),s.get(e).push(...i)}const ev=n=>n==="tall"?Kh??ap():null,ke=(n,t,...e)=>cp(n,t,ev(n),e),J5=(n,t,...e)=>cp("tall",t,n,e);function Ls(n){const t=Kh=ap();return n(),Kh=null,t}function Q5(){for(const n in jo){const t=n.split(" ")[0],e=Et([...jo[n].values()].flat(),j5[t]);if(e.castShadow=t==="tall",t==="tall"){const i=new Float32Array(e.geometry.attributes.position.count);e.geometry.setAttribute("oid",new mn(i,1));let s=0;for(const[o,r]of jo[n]){const a=r.reduce((c,l)=>c+l.attributes.position.count,0);i.fill(o.id,s,s+a),W5(o,e.geometry,s,a,kc),s+=a}}Mt.add(e),delete jo[n]}}const Li=(n,t,e,i=0,s=0,o=0,r=1)=>new ue().compose(F(n,t,e),new Dn().setFromEuler(new Ln(-s,i,o,"YXZ")),F(r,r,r)),tE=F(0,1,0),At=(n,t,e,i=4,s=e)=>{const o=F(t[0]-n[0],t[1]-n[1],t[2]-n[2]),r=o.length(),a=new tt(s,e,r,i);return a.applyQuaternion(new Dn().setFromUnitVectors(tE,o.divideScalar(r))),a.translate((n[0]+t[0])/2,(n[1]+t[1])/2,(n[2]+t[2])/2),a},Cn=(n,t,e,i=ev(n))=>(s,o,r,a=0)=>cp(n,t,i,[L(s,o,r?e.clone().multiply(r):e,a)]);function fs(n,t,e){for(let s=0;s<30;s++){const o=He(n,t)-e,r=(He(n+.05,t)-He(n-.05,t))/(2*.05),a=(He(n,t+.05)-He(n,t-.05))/(2*.05);if(Math.abs(o)<.02)break;n-=r*o*.8,t-=a*o*.8}return[n,t]}const jr="#15110f",Qn=Math.PI/2,jl=()=>new tt(.045,.06,.06,5,1),P0=(n,t,e=12)=>new tt(n,n,t,e,1,!0),hi=(n,t,e=12)=>new tt(n,n,t,e),A1={box(n,t,e){const i=q(2.6,3.4),s=q(1.3,1.8),o=q(1.5,1.9);n(P(i-.12,s-.1,o-.12,.03),t,p(0,s/2,0));for(const a of[.07,s-.07])for(const c of[-1,1])n(P(i,.16,.16,.03),e,p(0,a,c*(o-.14)/2));for(const a of[-1,1]){for(const c of[-1,1])n(P(.17,s,.17,.03),e,p(a*(i-.15)/2,s/2,c*(o-.15)/2));n(P(.14,.15,o,.03),e,p(a*(i-.12)/2,s-.07,0))}const r=Math.round(i/.42);for(let a=1;a<r;a++)for(const c of[-1,1])n(P(.15,s-.3,.1,.03),t,p(-i/2+a*i/r,s/2,c*(o/2-.05)));for(const a of[-1,1])n(P(.07,s-.3,.06,.015),e,p(i/2-.02,s/2,a*.14))},tank(n,t,e){const i=q(.8,1.15),s=q(2.6,3.4),o=p(0,i*.82,0,0,0,Qn),r=(a,c,l)=>n(a,c,l?o.clone().multiply(l):o);r(rn([[i*.9,-s/2+.1],[i*.92,-s/2],[i,-s/2],[i,s/2],[i*.72,s/2+i*.26],[i*.3,s/2+i*.36],[0,s/2+i*.36]],14),t),r(new ba(i*.95,14),jr,p(0,-s/2+.06,0,Qn));for(const a of[-s/2+.12,0,s/2-.05])r(hi(i*1.05,.16,14),e,p(0,a,0));r(hi(i*.34,.16,8),e,p(0,s/2+i*.34,0)),r(P0(i*.22,.6,8),t,p(0,s*.2,-i-.2,Qn)),r(hi(i*.32,.1,8),e,p(0,s*.2,-i-.45,Qn));for(let a=0;a<7;a++)for(const c of[-s/2+.12,0])r(jl(),_.b0,p(Math.cos(a*.9)*i*1.06,c,Math.sin(a*.9)*i*1.06,Qn,0,Qn-a*.9))},duct(n,t,e){const i=q(.42,.62),s=q(3,4.2),o=p(0,i,0,0,0,Qn),r=(a,c,l)=>n(a,c,l?o.clone().multiply(l):o);r(P0(i,s),t);for(const a of[-1,1]){r(rn([[i*.86,-.08],[i*1.28,-.08],[i*1.28,.08],[i*.86,.08]],12),e,p(0,a*s/2,0)),r(new ba(i*.95,12),jr,p(0,a*(s/2-.05),0,-a*Qn));for(let c=0;c<6;c++)r(jl(),_.b0,p(Math.cos(c*1.047)*i*1.12,a*(s/2+.1),Math.sin(c*1.047)*i*1.12))}r(hi(i*1.07,.1),e,p(0,s*.12,0))},slab(n,t,e){const i=q(2.6,3.6),s=q(1.7,2.3);n(P(i,.1,s,.03),t,p(0,.1,0));for(const o of[-1,1]){n(P(i,.14,.14,.03),e,p(0,.2,o*(s/2-.1))),n(P(.14,.14,s-.2,.03),e,p(o*(i/2-.1),.2,0));for(const r of[-.3,.3])n(jl(),_.b0,p(r*i,.29,o*(s/2-.1)))}for(const o of[-.17,.17])n(P(.12,.12,s-.3,.03),t,p(o*i,.19,0))},truss(n,t,e){const i=q(4,5.6),s=.85,o=Math.round(i/.9);for(const r of[.1,s])n(P(i,.18,.26,.03),t,p(0,r,0));for(let r=0;r<o;r++){const a=-i/2+.15+r*(i-.3)/o,c=a+(i-.3)/o;n(At([a,r%2?.1:s,0],[c,r%2?s:.1,0],.075),t),n(P(.3,.24,.32,.03),e,p(a,r%2?.12:s-.02,0))}},engine(n,t,e){n(P(2.3,.2,1.5,.04),e,p(0,.1,0)),n(P(1.9,1.05,1.15,.08),t,p(0,.7,0)),n(P(1.2,.62,.08,.02),jr,p(-.2,.7,.58));for(let i=0;i<4;i++)n(P(1.24,.08,.14,.02),e,p(-.2,.48+i*.15,.6,.5));for(const i of[-.5,.25])n(hi(.34,.5,10),t,p(i,1.4,0)),n(hi(.42,.12,10),e,p(i,1.3,0)),n(hi(.24,.2,8),_.b0,p(i,1.72,0));n(P0(.2,1.1,8),e,p(.82,1.5,-.2)),n(hi(.28,.1,8),e,p(.82,2.05,-.2));for(const i of[-1,1])for(const s of[-.6,.6])n(jl(),_.b0,p(i,.24,s))},spool(n,t,e){const i=q(.85,1.1),s=1,o=p(0,i,0,Qn,0,0),r=(a,c,l)=>n(a,c,o.clone().multiply(l));for(const a of[-1,1])r(hi(i,.12,14),t,p(0,a*s/2,0)),r(hi(i*.78,.06,14),e,p(0,a*(s/2+.07),0)),r(hi(i*.24,.12,8),_.b0,p(0,a*(s/2+.12),0));for(let a=0;a<4;a++)r(hi(i*(a%2?.66:.71),s/4,12),jr,p(0,-s/2+(a+.5)*(s/4),0))}},R1={plate(n,t){const e=q(1.1,1.8),i=q(.2,.8);n(P(e,.08,.8,.02),t,p(0,.06,-.35)),n(P(e,.08,.7,.02),t,p(0,.06+Math.sin(i)*.33,.05+Math.cos(i)*.33,-i))},crate(n,t,e){const i=q(.7,1.1),s=q(.6,.9);n(P(i,s,.8,.05),t,p(0,s/2,0)),n(P(i+.1,.1,.9,.03),e,p(0,s-.1,0)),n(P(i*.6,s*.4,.05,.01),jr,p(0,s*.42,.41))},pipe(n,t,e){const i=q(.16,.26),s=q(1.6,2.6);n(P0(i,s,8),t,p(0,i,0,0,0,Qn));for(const o of[-1,1])n(hi(i*1.4,.1,8),e,p(o*(s/2-.05),i,0,0,0,Qn)),n(new ba(i*.8,8),jr,p(o*(s/2+.01),i,0,0,o*Qn))},beam:(n,t)=>n(Z2(q(1.8,3)),t,p(0,.35,0,0,Qn)),drum:(n,t)=>n(aa(.48,1.15),t,on()<.5?p(0,.57,0):p(0,.48,0,Qn))},C1=1.45,eE=3.4,nE=1.9,P1=11.5,iE=.32,Mf=[-22,24],yf=[-98,20],lp=[[-14,-24,1.5,19],[-17,-36,1.8,24],[-9,-70,1.6,21],[13.5,-88,1.9,13],[-9.5,-101,1.7,16],[22,-101,1.7,17],[4,-113,1.7,9],[-19,-90,2,30],[-15,3,1.5,18]],L1=[[-10,-8,1.9,5,1.1,"#74402a"],[-13,-50,2.3,6,.3,"#4f443a"],[10,-30,1.6,4.5,.8,"#6b4c2a"],[13,-66,2,5,2.2,"#5a3123"],[-8,-84,2.2,6,1.3,"#5d5344"]],Jl=(n,t,e,i,s,o)=>{const a=(Ie(n+.8,t)-Ie(n-.8,t))/1.6,c=(Ie(n,t+.8)-Ie(n,t-.8))/(2*.8);return p(n,Ie(n,t)-e,t,-Math.atan(c)+q(-1,1)*s,0,Math.atan(a)+q(-1,1)*s,o).multiply(p(0,0,0,0,i))},Sf=()=>Ve+$e([0,0,Math.PI/2])+q(-.4,.4);{const n=(i,s,o,r,a,c,l,u)=>{const f=Cn("tall",r,a);i[s]((h,d,v)=>f(h,d,v,u),c,l)},t=(i,s,o)=>{const r=on(),a=r<.5?P(q(.3,.7),q(.2,.45),q(.3,.6),.04):P(q(.5,1),.07,q(.4,.8),.02);Cn("tall",s,Jl(i,s,-.08,q(0,6),.35,1))(a,o,null,Ie(i,s)+.7)};for(let i=Mf[0];i<Mf[1];i+=C1)for(let s=yf[0];s<yf[1];s+=C1){const o=i+q(-.5,.5),r=s+q(-.5,.5),a=He(o,r);if(a<1.2||a>P1+1||on()<.12)continue;const c=Hc(o,r),l=P(q(1.1,2.3),q(.1,.24),q(.9,1.7),.04);Cn("tall",r,Jl(o,r,-.03,Sf(),.13,1))(l,"#"+rp($e(c.big),q(.42,.62)))}const e=[];for(let i=0;i<5e3;i++){const s=q(...Mf),o=q(...yf),r=He(s,o);if(r<nE||r>P1||e.some(x=>Math.hypot(x[0]-s,x[1]-o)<eE)||L1.some(x=>Math.hypot(x[0]-s,x[1]-o)<x[3]*.62)||Bc(s*.17,o*.17+9)<iE&&r>3)continue;e.push([s,o]);const a=sl(s,o),c=Hc(s,o),l=$e(c.big),u=a<.4,f=Ie(s,o),h=$e(u?["slab","duct","truss","slab"]:Object.keys(A1)),d=Y(.72,1.3,a)*q(.85,1.15)*(r<3?.8:1);n(A1,h,s,o,Jl(s,o,.3*d,Sf(),.16,d),l,$e([_.k1,_.k2,c.rust]),f+1.5);const v=2+(on()*3|0);for(let x=0;x<v+3;x++){const g=q(0,6.3),m=q(1.5,2.3),S=s+Math.cos(g)*m,w=o+Math.sin(g)*m;He(S,w)<1.1||(x<v?n(R1,$e(Object.keys(R1)),S,w,Jl(S,w,.12,Sf(),.3,Y(.75,1.15,a)),on()<.22?c.rust:$e(c.big),_.k1,Ie(S,w)+1):t(S,w,$e(c.big)))}}for(const[i,s,o,r,a,c]of L1){const l=Cn("tall",s,p(i,Ie(i,s)+o*.6,s,0,a-Math.PI/2+0).multiply(p(0,0,0,0,0,Math.PI/2))),u=Ie(i,s)+o;l(rn([[0,-r/2-o*.45],[o*.6,-r/2-o*.32],[o,-r/2],[o,r/2],[o*.6,r/2+o*.32],[0,r/2+o*.45]],18),c,null,u);const f=(h,d,v,x)=>l(rn([[o*.98,-v],[o*d,-v],[o*d,v],[o*.98,v]],18),x,p(0,h,0),u);for(const h of[-.46,0,.46])f(h*r,1.06,.13,_.k2);for(const h of[-.23,.23])f(h*r,1.02,.05,_.k1);for(let h=0;h<18;h++)for(const d of[-.46,.46])l(new tt(.05,.08,.08,5,1),_.b0,p(0,d*r,0,0,(h+.5)*.349).multiply(p(0,0,o*1.07,Math.PI/2)));for(const h of[-1,1])l(new tt(o*.42,o*.46,.16,12),_.k2,p(0,h*(r/2+o*.38),0)),l(P(o*.7,.08,.12,.02),_.b0,p(0,h*(r/2+o*.38+.1),0));l(new tt(o*.26,o*.32,1,10),_.k2,p(o*1.15,r*.22,0,0,0,-Math.PI/2)),l(new tt(o*.38,o*.38,.14,10),_.k1,p(o*1.15+.5,r*.22,0,0,0,-Math.PI/2))}for(const[i,s,o,r]of lp){const a=Ie(i,s)-1,c=Cn("tall",s,p(i,a,s));c(rn([[o*1.25,0],[o*1.25,1.6],[o,1.9],[o*.74,r],[o*.95,r+.1],[o*.95,r+1],[o*.6,r+1],[o*.55,r-2]],14),_.k2,null,a+7);for(let u=1;u<6;u++){const f=Y(o,o*.74,u/6)*1.06;c(new tt(f,f,.3,14),u%2?"#5a3123":_.k1,p(0,r*u/6,0))}const l=p(0,0,0,0,Ve+.5);for(const u of[-.24,.24])c(P(.07,r*.8,.07,.01),_.k3,l.clone().multiply(p(u,r*.5,o+.12)));for(let u=r*.12;u<r*.88;u+=.55)c(P(.46,.05,.05,.01),_.k3,l.clone().multiply(p(0,u,o+.12)))}}const Vi=new p5("#cfc0ab","#3d3128",2.1);Mt.add(Vi);const Je=new v5("#ffdcb4",3.5);Je.castShadow=!0;Je.shadow.mapSize.set(2048,2048);Object.assign(Je.shadow.camera,{left:-38,right:27,top:27,bottom:-27,near:1,far:80});Je.shadow.bias=-6e-4;Je.shadow.normalBias=.035;Je.shadow.radius=3;Mt.add(Je,Je.target);const sE=new nl({color:0,emissive:"#ffb04e",emissiveIntensity:2.4,roughness:1}),oE=[[-5.6,-.5],[-3.6,-13],[9.8,-21],[-7,-34],[-9.2,-49],[9.6,-56],[-4,-69.4],[9.6,-73]].map(([n,t])=>{const e=Ie(n,t)-.2,i=Et([L(P(.5,.3,.5),_.k1,p(0,.1,0)),L(new tt(.06,.1,4,6),_.k1,p(0,2,0)),L(P(1,.09,.09,.02),_.k1,p(.45,3.95,0)),L(new tt(.06,.36,.32,8),_.b0,p(.9,3.75,0))]),s=new me(new un(.15,10,8),sE);return s.position.set(.9,3.55,0),i.add(s),i.position.set(n,e,t),i.rotation.y=Math.atan2(t-(t-0),-n)*0+(n>0?Math.PI:0),Mt.add(i),si(i),F(n+(n>0?-.9:.9),e+3.4,t)}),rE=[0,1].map(()=>{const n=new So("#ffab5e",30,13,1.8);return Mt.add(n),n}),up=new De({transparent:!0,depthWrite:!1,blending:ri,side:Pe,uniforms:{t:{value:0},k:{value:1}},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec2 u;varying vec3 w;uniform float t,k;void main(){float e=smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x);float s=.7+.3*sin(u.x*17.+w.z+t*.3)*sin(u.x*7.-t*.2);gl_FragColor=vec4(vec3(1.,.74,.44)*e*s*smoothstep(0.,.35,u.y)*smoothstep(1.,.6,u.y)*.13*k,1.);}"});for(const[n,t,e]of[[-3,-5,3],[1,-14,4],[6,-19,2.4],[-4,-33,2.6],[-5,-50,4],[3,-55,5],[5,-72,3.4]]){const i=new me(new _n(e,17),up);i.position.set(n-3,6.6,t-2.5),i.rotation.set(-.42,Ve,.5,"YXZ"),i.renderOrder=5,Mt.add(i)}function aE(n){const t=[...oE].sort((e,i)=>e.distanceToSquared(n)-i.distanceToSquared(n));rE.forEach((e,i)=>{e.position.copy(t[i]);const s=t[i].distanceTo(n);e.intensity=22*_t(20,10,s)*(.93+.07*Math.sin(I.time*13+i*4))*(I.mode==="sky"?1-_t(4,9,I.cin)*.45:1)}),Je.target.position.copy(n).add(F(is[0]*3,0,is[1]*3)),Je.position.copy(Je.target.position).add(F(-17,25,-15))}const fp=`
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
  return c;}`,ca=4.4,cE=new k(-.12,.62,-1).normalize(),en={t:{value:0},flow:{value:0},slit:{value:0},dusk:{value:0},glow:{value:.12},star:{value:1},fog:{value:Ea.clone()}},lE=n=>`vec3(${n.toArray().map(t=>t.toFixed(5))})`,yu=new me(new un(380,48,32),new De({side:$n,depthWrite:!1,uniforms:en,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float t,flow,slit,dusk,glow,star;uniform vec3 fog;${fp}
 const vec3 SD=${lE(cE)};const float GAP=${ca.toFixed(2)};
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
 }`}));yu.renderOrder=-10;yu.frustumCulled=!1;Mt.add(yu);const uE=F(9,.5,1.2);function nv(n,t){const e=new Ge,i=new Float32Array(n*3),s=new Float32Array(n*4),o=new Float32Array(n*3);e.setAttribute("position",new mn(i,3)),e.setAttribute("dat",new mn(s,4)),e.setAttribute("col",new mn(o,3));const r=new De({transparent:!0,depthWrite:!1,blending:t?ri:nr,uniforms:{H:{value:900}},vertexShader:"attribute vec4 dat;attribute vec3 col;uniform float H;varying vec4 v;varying vec3 c;void main(){v=dat;c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=dat.x*H*projectionMatrix[1][1]*.5/-p.z;}",fragmentShader:t?"varying vec4 v;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c*a*a*v.y,1.);}":`varying vec4 v;varying vec3 c;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float q=n(p*5.+v.z*30.)*.6+n(p*11.+v.z*50.)*.4;float a=smoothstep(1.,.15,r+(q-.5)*.9);if(a*v.y<.003)discard;vec3 k=c*mix(.72,1.18,clamp(.5-p.x*.5-p.y*.9+(q-.5)*.5,0.,1.));gl_FragColor=vec4(k,a*v.y);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     }`}),a=new k2(e,r);a.frustumCulled=!1,a.renderOrder=t?8:6,Mt.add(a);const c=[];return{m:r,emit(l){c.length>=n&&c.shift(),c.push({p:F(),v:F(),l:1,s0:.3,s1:1,a:.5,c:_.s,g:0,dr:1,sd:Math.random(),...l,t:0,cc:new Lt(l.c??_.s)})},up(l){for(let u=c.length-1;u>=0;u--){const f=c[u];if(f.t+=l,f.t>f.l){c.splice(u,1);continue}f.v.y-=f.g*l,f.v.multiplyScalar(Math.exp(-f.dr*l)),f.p.addScaledVector(f.v,l),!t&&I.wind&&f.p.addScaledVector(uE,I.wind*l*(.8+f.sd*.4)),t&&f.p.y<.04&&f.g&&(f.p.y=.04,f.v.y*=-.4)}for(let u=0;u<n;u++){const f=c[u];if(!f){s[u*4+1]=0,s[u*4]=0;continue}const h=f.t/f.l;i.set([f.p.x,f.p.y,f.p.z],u*3),s.set([Y(f.s0,f.s1,Math.sqrt(h)),f.a*Math.min(1,h*8)*(1-h)*(t?1:1-h*.3),f.sd,0],u*4),o.set([f.cc.r,f.cc.g,f.cc.b],u*3)}for(const u in e.attributes)e.attributes[u].needsUpdate=!0},L:c}}const Le=nv(340,!1),ol=nv(260,!0),Sn=(n,t,e=1.5,i={})=>{for(let s=0;s<t;s++)Le.emit({p:n.clone().add(Ke(.2)),v:Ke(e).add(F(0,e*.5,0)),l:.6+Math.random()*.7,s0:.3,s1:1.7,a:.42,c:"#bba98d",dr:2.4,...i})},Un=(n,t,e="#ffb65a",i=7)=>{for(let s=0;s<t;s++)ol.emit({p:n.clone(),v:Ke(i).add(F(0,3,0)),l:.35+Math.random()*.5,s0:.2,s1:.05,a:3,c:e,g:16,dr:1.2})},Kn={t:{value:0},c:{value:F()},H:{value:900},k:{value:1},w:{value:0}};{const t=new Ge,e=new Float32Array(420*3);for(let s=0;s<420*3;s++)e[s]=Math.random()*30;t.setAttribute("position",new mn(e,3));const i=new k2(t,new De({transparent:!0,depthWrite:!1,blending:ri,uniforms:Kn,vertexShader:"uniform float t,H,w;uniform vec3 c;varying float a;void main(){vec3 q=position+vec3(sin(t*.4+position.y)*.8+t*.5+w*(.7+.6*fract(position.y*3.)),-t*.32,cos(t*.3+position.x)*.8);q=mod(q-c,30.)-15.+c;vec4 p=viewMatrix*vec4(q,1.);a=.35+.65*fract(position.x*7.);gl_Position=projectionMatrix*p;gl_PointSize=(.05+.06*fract(position.z*5.))*H*projectionMatrix[1][1]*.5/max(-p.z,9.);}",fragmentShader:"varying float a;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.8,.55)*a*k*.5*smoothstep(1.,.2,length(gl_PointCoord-.5)*2.),1.);}"}));i.frustumCulled=!1,i.renderOrder=7,Mt.add(i)}function iv(n,t,e,i){const s=n.onBeforeCompile;return n.onBeforeCompile=(o,r)=>{s.call(n,o,r),o.uniforms.uGlow=t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;uniform float uGlow;`).replace("#include <opaque_fragment>",`{float g=uGlow*(${e});outgoingLight+=${i};}
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>s.toString()+e+i,n}const fE=[[0,1],[.66,.52],[1,.02],[.74,-.74],[0,-1],[-.74,-.74],[-1,.02],[-.66,.52]],Cr=([n,t,e,i,s=0],o)=>{const[r,a]=fE[(o+8)%8];return[s+r*t,n,a*(a>0?e:i)]};function Pn(n,{from:t=0,to:e=8,cap:i=!0}={}){const s=[],o=(a,c,l)=>s.push(...a,...c,...l);for(let a=0;a+1<n.length;a++)for(let c=t;c<e;c++){const l=Cr(n[a],c),u=Cr(n[a],c+1),f=Cr(n[a+1],c+1),h=Cr(n[a+1],c);o(l,u,f),o(l,f,h)}if(i&&e-t===8)for(const[a,c]of[[n[0],!1],[n.at(-1),!0]]){const l=[a[4]??0,a[0],(a[2]+a[3])*.4];for(let u=0;u<8;u++){const f=Cr(a,u),h=Cr(a,u+1);c?o(l,f,h):o(l,h,f)}}const r=new Ge;return r.setAttribute("position",new te(s,3)),r.setAttribute("uv",new te(new Float32Array(s.length/3*2),2)),r}function Io(n,t,e=1.9){const i=n.attributes.position,s=n.attributes.color;for(let o=0;o<i.count;o++){const r=1+(e-1)*t(i.getX(o),i.getY(o),i.getZ(o));s.setXYZ(o,s.getX(o)*r,s.getY(o)*r*.97,s.getZ(o)*r*.92)}return n}const sv=[0,.35,-.02],I1=(n,t,e)=>Math.abs(n)<.02&&e>0?1:0,ov=(n,t,e,i)=>{const s=(r,a,c)=>L(r,a,c?i.clone().multiply(c):i,0,.03),o=(r,a,c)=>Io(L(r,a,null,0,.03),c).applyMatrix4(i);return[o(Pn([[0,.12,.14,.12],[.09,.19,.31,.18],[.2,.225,.415,.225]]),t,(r,a,c)=>I1(r,a,c)*.7),s(Pn([[.2,.228,.3,.228],[.36,.232,.3,.24]],{from:2,to:6}),n),s(Pn([[.2,.19,.3,.2],[.36,.19,.3,.2]]),"#0d0b09"),o(Pn([[.345,.25,.385,.25],[.385,.252,.375,.262],[.47,.215,.27,.25],[.565,.13,.1,.2],[.61,.035,-.02,.12]]),n,(r,a,c)=>Math.max(I1(r,a,c)*.8,a<.39&&c>.1?.55:0)),s(P(.045,.07,.34,.015),e,p(0,.575,-.05,.33)),...[-1,1].flatMap(r=>[s(new tt(.062,.062,.05,8),e,p(r*.245,.35,-.02,0,0,Math.PI/2)),s(new tt(.026,.026,.04,6),_.k0,p(r*.275,.35,-.02,0,0,Math.PI/2)),s(new tt(.03,.036,.3,6),_.k0,p(r*.09,.2,-.24,.12))]),s(new tt(.075,.1,.16,7),_.k0,p(0,-.04,-.02))]},Q0=n=>.435-(n-.18)*.22,rv=(n,t,e)=>{const i=e.clone().multiply(p(-0,-.35,.02)),s=(o,r,a,c)=>L(Pn([[o,.243,Q0(o)+a,.2],[r,.256,Q0(r)+a,.2]],{from:-2,to:2}),c,i,0,.03);return[s(.18,.375,.012,n),s(.18,.205,.026,t),s(.36,.385,.026,t)]},hE=()=>[.25,.305].map(n=>Pn([[n,.249,Q0(n)+.018,.2],[n+.022,.25,Q0(n+.022)+.018,.2]],{from:-1,to:1}).translate(-0,-.35,.02));function Su(n,t,e=new ue){return[...ov(n,t,_.b0,e),...rv(_.k3,_.b0,e.clone().multiply(p(...sv)))]}const dE=()=>{const n={t:en.t,lit:{value:1},off:{value:new at}},t=new De({side:Pe,uniforms:n,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float t,lit;uniform vec2 off;${fp}
     void main(){vec2 u=vec2(p.x*3.4,(p.y-.275)*3.4);vec3 d=normalize(vec3(u*.62+off,-1.));
      vec3 c=galaxy(d,t,1.)*1.1+vec3(.015,.09,.42);float e=1.-smoothstep(.14,.215,abs(p.x));
      gl_FragColor=vec4(c*(.45+.75*e)*lit+vec3(.012,.01,.008),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`});return{o:new me(Pn([[.195,.222,.4,.2],[.35,.236,.365,.2]],{from:-2,to:2}),t),u:n}};function wu({open:n=!1,broken:t=!1,color:e="#3f372f",dark:i="#28221c",trim:s=_.b0,m:o=Vn({side:Pe}),eye:r}={}){const a=new Qt,c=new Qt,{o:l,u}=dE();r??(r=new In({color:new Lt("#ff9430").multiplyScalar(1.6),side:Pe})),a.add(Et(ov(e,i,s,new ue),o),l,c),c.position.set(...sv),c.add(Et(rv(_.k3,s,new ue),o));for(const d of hE())c.add(new me(d,r));const f=d=>{c.rotation.x=-1.32*d,l.visible=d>.01};f(n?1:0);const h=new cn;return h.position.set(0,.275,.39),a.add(h),a.userData.eye=h,t&&(c.rotation.set(-.5,.12,-.62),c.position.x-=.03,c.position.y+=.02,l.visible=!0,u.lit.value=.35,r.color.set("#0d0b09")),{g:a,lid:c,eye:r,m:o,u,spot:h,openTo:f,lit:d=>u.lit.value=d}}const Ta="#74664f",Ri="#29221c",Xs="#483d31",D1={from:-2,to:2},av=n=>(t,e,i)=>Math.abs(t)<.02&&i>0?n:0,pE=(n,t,e=.7)=>(i,s,o)=>Math.max(s<n+.01||s>t-.01?e:0,av(.6)(i,s,o)),Aa=(n,t,e,i)=>Io(L(Pn(n,e),t,null,0,.03),pE(n[0][0],n.at(-1)[0],i)),Ec=(n,t)=>n.applyMatrix4(t),Tc=(n,t,e,i=.02)=>L(new tl(i),_.b1,p(n,t,e)),cv=(n,t,e)=>L(new gu(new tp(n.map(i=>F(...i))),8,t,5),e),mE=()=>[L(Pn([[1,.15,.13,.13],[1.16,.21,.17,.17]]),Ri),L(Pn([[1.12,.16,.13,.13],[1.4,.18,.15,.15]]),Ri),...[1.2,1.28,1.36].map((n,t)=>Aa([[n-.045,.185+t*.012,.19+t*.015,.1],[n+.035,.2+t*.012,.2+t*.015,.1]],Xs,D1,.5)),L(Pn([[1.36,.19,.17,.16],[1.52,.3,.27,.21],[1.74,.37,.31,.25],[1.92,.3,.18,.22],[2,.15,.11,.13]]),Xs),Aa([[1.44,.27,.27,.1],[1.6,.345,.36,.1],[1.76,.36,.35,.1],[1.88,.29,.23,.1]],Ta,D1),...[-1,1].flatMap(n=>[Tc(n*.27,1.8,.17),Tc(n*.27,1.6,.19),cv([[n*.12,1.42,.2],[n*.27,1.32,.12],[n*.25,1.4,-.14]],.024,_.b0)]),L(rn([[.13,1.96],[.23,2],[.25,2.1],[.2,2.1],[.13,2.02]],8),Ri),L(new Qe(.205,.034,5,10),_.r1,p(0,1.13,0,Math.PI/2,0,0,F(1,.86,1))),L(P(.15,.13,.05,.02),_.b1,p(0,1.13,.19)),...[[.17,.13,.55],[-.17,.13,-.55],[.2,-.08,1.9],[-.2,-.08,-1.9]].flatMap(([n,t,e])=>{const i=p(n,1.1,t,0,e).multiply(p(0,0,.02,-.3));return[Ec(L(P(.2,.24,.03,.012),Ta,p(0,-.12,0),0,.03),i),Ec(L(P(.15,.1,.03,.012),_.r1,p(0,-.28,0),0,.03),i),Ec(Tc(0,-.05,.02),i)]})],lv=n=>{const t=p(n*.4,1.9,0,0,0,n*-.32),e=(i,s,o,r)=>Ec(Io(L(rn([[i,-r],[i*.96,0],[i*.68,i*.55],[.02,i*.78]],7),o,p(n*.05,s,0),0,.03),(a,c)=>c<s-r+.01?.8:0),t);return[e(.2,-.11,Xs,.06),e(.215,0,Ta,.05),Ec(Tc(n*.05,.17,0,.035),t)]},Ac=.54,gE=n=>[L(new tt(.075,.05,Ac,6),Ri,p(0,-Ac/2,0)),Aa([[-.45,.075,.085,.06],[-.28,.1,.115,.08],[-.08,.105,.12,.09]],Xs,{},.5),L(new tt(.068,.068,.17,7),_.b0,p(0,-Ac,0,0,0,Math.PI/2)),L(new tt(.02,.02,.34,5),_.b1,p(n*.1,-.3,-.05,.1))],hp=.46,vE=.12,_E=()=>[L(new tt(.05,.04,.5,6),Ri,p(0,-.25,0)),Aa([[-.46,.075,.085,.075],[-.28,.105,.115,.11],[-.1,.1,.14,.08],[.07,.06,.15,.02]],Ta,{},.6),L(new Qe(.1,.018,4,8),_.b1,p(0,-.36,0,Math.PI/2)),L(new un(.068,7,5),_.b0,p(0,-hp,0))],xE=()=>[Io(L(Pn([[-.12,.1,.25,.13],[-.06,.105,.26,.13],[.02,.08,.1,.09]]),Ri),av(.8)),L(new tt(.045,.065,.12,7),_.b0,p(0,.03,-.14,.7))],bu=()=>[L(new tt(.05,.055,1,6),Ri),Aa([[-.3,.078,.078,.078],[.3,.07,.07,.07]],Xs,{},.5),L(new tt(.066,.066,.16,7),_.b0,p(0,.48,0))],dp=()=>[L(new tt(.042,.05,1,6),Ri),Aa([[-.42,.1,.1,.1],[.1,.092,.092,.092],[.42,.066,.066,.066]],Ta,{},.6),L(new tt(.076,.076,.07,7),_.b1,p(0,.38,0))],pp=()=>[L(P(.13,.13,.15,.03),Ri),Io(L(P(.14,.06,.13,.02),Ta,p(0,.06,.01),0,.03),()=>.25),L(P(.05,.1,.06,.015),Ri,p(.07,-.02,.05))],ME=()=>[L(new tt(.17,.2,.2,9),_.k2,p(-.42,1.86,0,0,0,Math.PI/2)),L(new Qe(.19,.035,5,10),_.b1,p(-.5,1.86,0,0,Math.PI/2)),...[0,1,2,3,4].map(n=>{const t=n*1.257;return Tc(-.54,1.86+Math.cos(t)*.19,Math.sin(t)*.19,.032)}),L(P(.34,.06,.3,.02),_.r1,p(-.36,2.03,-.02,0,.1,.3),0,.03),L(P(.1,.34,.03,.01),_.r0,p(-.2,1.72,.32,-.2,-.45,.5),0,.03)],yE=()=>[L(rn([[.09,.1],[.17,.02],[.15,-.12],[.1,-.1]],6),Xs,p(-.42,1.86,0,0,.3,-1.1)),...[[-.62,1.52,.05,_.b1],[-.54,1.42,-.06,_.r1],[-.68,1.62,-.03,Ri]].map(([n,t,e,i])=>cv([[-.44,1.86,0],[(n-.5)/2,1.8,e],[n,t,e*2]],.016,i))],SE=1.2,U1=1.45,N1="#8d8272",wE="#a3957d",bE=F(0,1.5,0),EE=F(0,.68,0),uv=[-.06,.13,.32],fv={value:0},mp=n=>iv(Vn({side:Pe,roughness:.55,metalness:.25}),fv,`(${n})*(1.5+.18*uGlow)/max(uGlow,.01)`,"mix(vec3(.01,.2,.7),vec3(.05,.32,.98),smoothstep(1.5,2.1,g))*g*.42"),gp=mp(uv.map((n,t)=>`step(${(n-.055).toFixed(3)},vLocal.y)*step(vLocal.y,${(n+.055).toFixed(3)})*step(.206,length(vLocal.xz))*step(length(vLocal.xz),.275)*smoothstep(${t}.,${t+1}.,uGlow)`).join("+")),TE=mp("smoothstep(1.2,1.5,vLocal.y)*.9*smoothstep(1.,2.,uGlow)"),AE=mp("1.25*smoothstep(2.,3.,uGlow)+.18*smoothstep(1.,2.,uGlow)*step(uGlow,2.6)"),an=new Qt;an.scale.setScalar(SE);const Is=(n,t,e,i,s,o=9)=>L(new tt(t,n,i-e,o),s,p(0,(e+i)/2,0)),hv=(n,t)=>Io(n,t,1.8);an.add(Et([Is(.17,.19,-.34,-.2,_.k1),Is(.2,.2,-.2,.5,_.k0),...uv.map(n=>L(new Qe(.222,.05,6,14),"#575047",p(0,n,0,Math.PI/2))),...[-.17,.035,.225,.42].map(n=>Is(.225,.225,n-.03,n+.03,_.b0)),L(rn([[.19,.44],[.25,.52],[.25,.6],[.18,.7],[.13,.7],[.13,.5]],9),_.b1),hv(L(Pn([[-.4,.07,.03,.05],[-.24,.11,.05,.1],[.3,.12,.05,.11],[.5,.07,.04,.06]]),_.r1,p(0,0,-.2),0,.03),(n,t,e)=>e<-.28?.5:0),L(P(.14,.07,.03,.01),_.b1,p(0,.2,-.32)),L(P(.14,.07,.03,.01),_.b1,p(0,-.1,-.315)),...[-1,1].map(n=>L(new tt(.035,.035,.66,6),_.b0,p(n*.17,.12,.17))),L(gn(.05,.3,7),_.k3,p(.12,-.32,-.2,-.9)),L(gn(.05,.24,7),_.k3,p(-.12,-.3,-.2,-.9)),...[-1,1].map(n=>L(new tt(.1,.1,.2,8),_.k3,p(n*.27,.46,0,Math.PI/2))),...[-1,1].map(n=>L(new tt(.05,.05,.25,6),_.b1,p(n*.27,.46,0,Math.PI/2)))],gp));const dv=Et([Is(.115,.115,-.3,.74,_.k3),Is(.135,.135,.68,.76,_.b1)],gp),tu=Et([Is(.07,.07,-.78,.86,N1,7),Is(.11,.11,-.84,-.74,_.b1),Is(.12,.17,.78,.88,_.b0),Is(.17,.17,.88,.94,_.b1),hv(L(rn([[.1,.9],[.19,.98],[.15,1.2],[0,1.56]],4),N1,p(0,0,0,0,0,0,F(1,1,.72)),0,.03),(n,t,e)=>Math.abs(n*e)<.002?.6:0),...[-1,1].map(n=>L(P(.07,.2,.05,.015),_.r1,p(n*.17,.95,0,0,0,n*.5)))],TE);an.add(dv,tu);const F1=(n,t,e,i)=>{const s=new ci(new ai(n.map(o=>new at(...o))),{depth:t,bevelEnabled:!1}).translate(0,0,-t/2);return L(s,e,i,0,.02)};function pv(n,t){const e=new Qt,i=.13+n*.05,s=(a,c)=>[a*i*t,c*n],o=[s(-.5,0),s(-1,.2),s(-1.15,.5),s(-.9,.8),s(.3,1),s(.35,.72),s(.6,.3),s(.55,0)],r=[s(-.4,-.04),s(-.62,.2),s(-.7,.5),s(-.4,.76),s(.1,.72),s(.45,.3),s(.45,-.04)];return e.add(Et([F1(o,.022,wE)],AE)),e.add(Et([F1(r,.07,_.k3),...[.22,.42,.6].map(a=>L(new tt(.03,.03,.09,6),_.b1,p(-.12*i*t,a*n,0,Math.PI/2))),L(P(.05,n*.42,.09,.012),_.r1,p(i*.2*t,n*.3,0,0,0,t*.05))],gp)),e.position.set(t*.27,.46,0),an.add(e),e}const RE=pv(1.75,-1),CE=pv(.95,1);function mv(n,t){tu.position.y=n*U1,dv.position.y=n*U1*.45,RE.rotation.z=3.02*(1-t)-.05*t,CE.rotation.z=-3.02*(1-t)-.42*t}mv(0,0);const PE=1.14,gv=1.12,Zh=F(.42,1.84,0),oi=new Qt;Mt.add(oi);const Ot=new Qt;Ot.scale.setScalar(PE);oi.add(Ot);const L0={value:0},_i=iv(Vn({side:Pe,roughness:.5,metalness:.3}),L0,"vLocal.y>.54?.12+exp(-pow((vLocal.y-1.6)/.42,2.)):.4","mix(vec3(.5,.035,.0),vec3(1.7,.62,.12),g)*pow(g,1.25)"),vp=Et([...mE(),...lv(1)],_i);Ot.add(vp);const rl=[],jh=[],Ra=[-1,1].map(n=>{const t=new Qt,e=new Qt,i=new Qt;return t.position.set(n*.17,gv,0),e.position.y=-Ac,i.position.y=-hp,i.add(Et(xE(),_i)),e.add(Et(_E(),_i),i),t.add(Et(gE(n),_i),e),Ot.add(t),rl.push(e),jh.push(i),t}),qs=wu({open:!0,color:"#75664f",dark:"#3a3128",trim:_.b1,eye:new In({color:"#0d0b09"})}),vn=qs.g,LE=qs.u;vn.position.set(0,2.07,.02);Ot.add(vn);const vv=3,js=new So("#5c97ff",vv,5,1.7);Mt.add(js);function IE(n){qs.lit(n),js.intensity=vv*n}const al=n=>{const t=Et(n,_i);return t.up0=F(0,1,0),t},kn=new Qt,as=new Qt;kn.add(Et(pp(),_i));as.add(Et(pp(),_i));const _v=al(bu()),xv=al(dp());Ot.add(_v,xv,kn);const cs={whole:new Qt,torn:new Qt,armed:new Qt},_p=al(bu()),xp=al(dp()),Mv=al(bu()),yv=Et(lv(-1),_i);cs.whole.add(yv,_p,xp,as);cs.torn.add(Et(yE(),_i));cs.armed.add(Et(ME(),_i),Mv,an);Ot.add(cs.whole,cs.torn,cs.armed);cs.whole.visible=cs.torn.visible=!1;const M={p:F(0,0,4),v:F(),yaw:Math.PI+Ve,hp:4,st:"sleep",t:0,combo:0,rush:!1,inv:0,cool:0,walk:0,heat:0,power:1,burst:0,hits:new Set,head:0,lean:0,down:1},O1=.8,ks={from:-2,to:2},qn=(n,t,e)=>{const i=n[0][0],s=n.at(-1)[0];return Io(L(Pn(n,e),t,null,0,.04),(o,r,a)=>r<i+.01||r>s-.01?O1:Math.abs(o)<.02&&a>0?O1*.7:0)},Ca=(n,t,e,i,s,o)=>{const r=(c,l,u,f)=>L(new un(i*c,8,3,0,Math.PI*2,0,Math.PI/2),f,p(t,e-l,0,0,.2,-n*u,F(1,.85,1.12)));return[r(1,0,.38,s),r(1.12,i*.42,.38*.7,o),L(new Qe(i*1.02,i*.07,4,12),_.b0,p(t,e,0,Math.PI/2,n*.38,0,F(1,1.12,1))),...[-.7,0,.7].map(c=>L(new tl(i*.09),_.b1,p(t+n*Math.cos(c)*i*.86,e+i*.22,Math.sin(c)*i*1.02)))]},Co=(n,t,e,i=9)=>L(new gu(new tp(n.map(s=>F(...s))),i,t,5),e),Eu=(n,t=.035)=>n.map(e=>L(new tl(t),_.b1,p(...e))),Jh=(n,t,e,i,s=.055)=>[...Array(i)].map((o,r)=>L(new Qe(s,s*.32,4,6),_.k0,p(n,t-r*s*1.75,e,0,r%2*1.57))),Sv=(n,t,e,i,s)=>{const o=[L(new tt(e*.9,e*.9,t,14),_.k0,p(n,0,0,0,0,Math.PI/2))];for(let r=0;r<i;r++){const a=r/i*Math.PI*2;o.push(L(P(t*1.04,e*.22,e*.3,.02),s,p(n,Math.cos(a)*e*.95,Math.sin(a)*e*.95,a)))}for(const r of[-1,1]){o.push(L(new tt(e*.68,e*.68,.05,12),_.k2,p(n+r*t*.5,0,0,0,0,Math.PI/2)),L(new Qe(e*.66,.03,4,14),_.b0,p(n+r*(t*.5+.03),0,0,0,Math.PI/2)));for(let a=0;a<5;a++){const c=a/5*Math.PI*2;o.push(L(P(.05,e*.5,.09,.015),_.k3,p(n+r*(t*.5+.03),Math.cos(c)*e*.36,Math.sin(c)*e*.36,c)))}}return o},eu=(n,t,e,i)=>{const s=(r,a,c,l,u,f,h)=>L(new tt(a,r,c,7),h,p(l,u,f)),o=Et([s(n*.82,n*.82,1,0,0,0,_.k0),s(n*1.25,n*1.1,.42,0,-.14,0,t),s(n*1.38,n*1.38,.06,0,-.34,0,_.b0),s(n*1.24,n*1.24,.06,0,.1,0,_.b0),s(n*.3,n*.3,.86,0,0,n*1.35,_.b1),s(n*.5,n*.5,.36,0,.18,n*1.35,_.k2),L(new un(n*e,7,5),_.k3,p(0,-.5,0))],i);return o.up0=F(0,1,0),o};function DE(n,t,e){const i=new Qt,s=(r,a,c)=>L(r,a,c);i.add(Et([s(new tt(.15*t,.12*t,.24*t,8),_.b0,p(0,0,-.03,Math.PI/2)),s(P(.36*t,.16*t,.18*t,.03),_.k2,p(0,0,.1*t)),s(new tt(.17*t,.17*t,.05*t,8),_.k0,p(0,0,-.13*t,Math.PI/2)),s(P(.07*t,.09*t,.26*t,.02),_.k3,p(0,-.12*t,.22*t,.3))],n));const o=[-1,1].map(r=>{const a=new Qt;return a.position.set(r*.13*t,0,.1*t),a.add(Et([s(new tt(.075*t,.075*t,.2*t,7),_.b0,p(0,0,0)),s(P(.09*t,.16*t,.32*t,.025),e,p(r*.07*t,0,.14*t,0,r*.42)),s(P(.075*t,.13*t,.32*t,.025),_.k3,p(r*.07*t,0,.38*t,0,-r*.4)),s(new Jc(.055*t,.15*t,4),"#8d8272",p(r*-.02*t,0,.57*t,Math.PI/2,0,r*.5))],n)),i.add(a),a});return{cl:i,jaws:o}}const Jo=Math.PI/2,Qh="#7d432a",wf="#675543",wv="#241f1a",UE={wheel:()=>Sv(0,1,.46,13,_.k3),body:()=>[...[-1,1].flatMap(n=>[L(P(.1,.78,.3,.03),_.k2,p(n*.62,.74,-.02,.05)),L(new tt(.13,.13,.12,8),_.b0,p(n*.66,.46,0,0,0,Jo))]),...[-.95,-.45,.05,.55].map(n=>L(P(1.16,.06,.32,.02),Qh,p(0,.46+Math.cos(n)*.62,Math.sin(n)*.62,n))),qn([[.98,.42,.36,.42],[1.5,.62,.48,.52],[1.98,.76,.42,.56]],wv),qn([[1.02,.47,.44,.4],[1.3,.58,.56,.46]],_.k2,ks),qn([[1.62,.72,.68,.5],[2.04,.84,.5,.56]],wf,ks),qn([[1.95,.8,.46,.62],[2.08,.62,.36,.5]],_.k3),L(P(1.02,.12,.88,.04),_.b0,p(0,.98,0)),L(P(.62,.05,.1,.02),_.b0,p(0,1.33,.55)),L(P(.7,.05,.1,.02),_.b0,p(0,1.62,.6)),...[-.24,.24].map(n=>L(P(.05,.3,.1,.015),_.k3,p(n,1.47,.55,0,n>0?.5:-.5))),...Ca(-1,-.84,1.86,.36,wf,_.k2),...Ca(1,.84,1.86,.36,wf,_.k2),L(new tt(.29,.29,1.12,10),Qh,p(0,1.72,-.66,0,0,Jo)),...[-.4,0,.4].map(n=>L(new tt(.315,.315,.07,10),_.k0,p(n,1.72,-.66,0,0,Jo))),...[-.58,.58].map(n=>L(new tt(.2,.2,.08,8),_.b0,p(n,1.72,-.66,0,0,Jo))),L(gn(.12,.95,8),_.k1,p(.4,2.36,-.66,-.12)),L(gn(.085,.6,7),_.k1,p(.12,2.2,-.68,-.12)),L(new Jc(.2,.14,8),_.k3,p(.4,2.92,-.73,-.12)),Co([[-.5,1.6,-.7],[-.86,1.4,-.5],[-.72,1.2,0],[-.45,1.1,.25]],.05,_.k0),Co([[.5,1.6,-.7],[.84,1.45,-.45],[.66,1.15,-.05],[.42,1.05,.2]],.04,_.b0),...Eu([[-.5,1.75,.42],[.5,1.75,.42],[-.34,1.1,.37],[.34,1.1,.37],[-.2,1.9,.52],[.2,1.9,.52]]),...Jh(-.48,.92,.36,4),L(new Qe(.09,.028,4,7,4.2),_.k3,p(-.48,.52,.36,0,0,2.6))]},NE={wheel:()=>[-1,1].flatMap(n=>Sv(n*.52,.42,.52,11,_.k2)),body:()=>[...[-1,1].flatMap(n=>[...[-.85,-.3,.25,.8].map(t=>L(P(.56,.08,.38,.02),Qh,p(n*.54,.46+Math.cos(t)*.68,Math.sin(t)*.68,t))),L(P(.1,.6,.5,.03),_.k1,p(n*.24,.78,0)),L(new tt(.17,.17,.1,8),_.b0,p(n*.78,.46,0,0,0,Jo)),L(gn(.17,1.9,9),_.k1,p(n*.72,2.95,-.86,-.1,0,-n*.13)),L(new tt(.27,.19,.24,9),_.k3,p(n*.84,3.9,-.96,-.1,0,-n*.13)),L(new tt(.21,.21,.1,9),_.b0,p(n*.7,2.75,-.84,-.1,0,-n*.13)),...Ca(n,n*.98,1.98,.54,_.r1,_.r0),L(P(.14,.62,.62,.05),_.r0,p(n*.46,2.32,.36,.1,n*.25,n*.12)),L(P(.17,.08,.66,.03),_.b0,p(n*.43,2.63,.38,.1,n*.25,n*.12)),Co([[n*.5,1.4,-.7],[n*.98,1.2,-.4],[n*.86,1.1,.2],[n*.5,1.2,.5]],.075,_.k0)]),qn([[.92,.52,.5,.6],[1.35,.78,.72,.82],[1.95,.88,.7,.98],[2.4,.66,.3,.9]],wv),qn([[.98,.58,.6,.5],[1.25,.76,.8,.6]],_.r0,ks),qn([[1.72,.9,.9,.7],[2.14,.84,.66,.7]],_.r1,ks),L(P(1.3,.16,1.16,.05),_.b0,p(0,.96,-.02)),L(P(.92,.07,.14,.02),_.b0,p(0,1.3,.75)),L(P(1.02,.07,.14,.02),_.b0,p(0,1.7,.8)),...[-.36,.36].map(n=>L(P(.07,.42,.14,.02),_.k3,p(n,1.5,.7,0,n>0?.5:-.5))),...Eu([[-.62,1.85,.52],[.62,1.85,.52],[-.3,1.95,.72],[.3,1.95,.72],[-.44,1.1,.5],[.44,1.1,.5]],.05),...FE(),...Jh(-.62,.92,.5,5,.07),...Jh(.56,.92,.52,3,.07)]};function FE(){const n=[L(P(1.24,.12,.84,.03),_.k3,p(0,1.62,-1.08))];for(const e of[2.2,2.78]){for(const i of[-.68,-1.5])n.push(L(P(1.3,.08,.06,.02),e>2.5?_.b0:_.k3,p(0,e,i)));for(const i of[-.63,.63])n.push(L(P(.06,.08,.86,.02),e>2.5?_.b0:_.k3,p(i,e,-1.09)))}for(let e=0;e<5;e++)if(n.push(L(new ve(.05,1.2,.05),_.k2,p(-.6+e*.3,2.2,-1.5))),e<3)for(const i of[-.63,.63])n.push(L(new ve(.05,1.2,.05),_.k2,p(i,2.2,-.7-e*.38)));const t=["#8d7b62","#7c6a53","#6b5a45"];return[[-.32,2.35,-1.15,.5,.6,.5],[.3,2.5,-1.05,-.7,2.4,.4],[.02,2.75,-1.22,.9,-.5,-.5]].forEach(([e,i,s,o,r,a],c)=>n.push(...Su(t[c],_.k1,p(e,i,s,o,r,a,1.05)))),[[.1,2.1,-1.1,1.2,.3],[-.35,2.7,-1.2,.5,-.6],[.42,2.8,-1.3,-.4,.5],[.2,3,-.95,.2,-.9]].forEach(([e,i,s,o,r],a)=>n.push(L(new tt(.06,.08,1,6),t[a%3],p(e,i,s,o,0,r)),L(P(.2,.15,.2,.03),_.b0,p(e,i,s,o,0,r).multiply(p(0,.5,0))))),n}const OE=n=>n?[...[0,1,2].map(t=>[.62-t*.05,.05,0,1.6-t*.1,.8,0]),...[-.72,.72].map(t=>[.3,.09,t*1.14,3.98,-.98,-Jo]),[.9,.07,0,2.43,-.3,-1.2]]:[...[0,1].map(t=>[.4,.05,0,1.53-t*.1,.59,0]),...[-.2,.2].flatMap(t=>[0,1].map(e=>[.24,.055,t,2-e*.035,-.6-e*.12,-Jo+.2-e*.5]))],zE=[{color:"#6f5d49",dark:"#3b3128",size:1.55,at:[0,2.62,.12]},{color:_.r2,dark:"#2a1a13",size:1.45,at:[0,2.42,.5]}],xn=[];function qo(n,t,e={}){const i=e.big?1.45:1,s=e.big?NE:UE,o=Vn({side:Pe,dust:.2,edge:"#ff6a24"}),r=new In({color:"#ff9a35",side:Pe}),a=new Qt,c=new Qt,l=new Qt;a.add(c,l),l.position.y=.46,l.add(Et(s.wheel(),o)),c.add(Et(s.body(),o));for(const[w,y,U,R,D,O]of OE(e.big)){const A=new me(new _n(w,y),r);A.position.set(U,R,D),A.rotation.x=O,c.add(A)}const u=new Qt,{color:f,dark:h,size:d,at:v}=zE[e.big?1:0],x=wu({color:f,dark:h,m:o,eye:r});u.position.set(...v),x.g.scale.setScalar(d),x.g.position.y=-.3*d,u.add(x.g),c.add(u);const g=[-1,1].map(w=>{const y=eu(e.big?.15:.1,e.big?_.r0:_.k2,1.6,o),U=eu(e.big?.17:.095,e.big?_.r1:_.k3,1.45,o),{cl:R,jaws:D}=DE(o,e.big?1.35:1.05,e.big?_.r1:_.k2);return c.add(y,U,R),{s:w,a:y,f:U,cl:R,jaws:D,h:F(w*.95,1.1,.5)}});a.scale.setScalar(i),a.position.set(n,0,t),Mt.add(a);const m=new me(new el(.1,1,28,1,-.6,1.2),new In({color:"#ffa23c",transparent:!0,opacity:0,depthWrite:!1,blending:ri}));m.rotation.x=-Math.PI/2,m.position.y=.06,Mt.add(m);const S={g:a,b:c,h:u,rg:l,arms:g,m:o,mg:r,mark:m,k:i,big:!!e.big,p:F(n,0,t),home:F(n,0,t),v:F(),yaw:q(0,6),hp:e.hp??(e.big?8:3),max:e.hp??(e.big?8:3),st:e.sleep?"sleep":"idle",t:0,flash:0,drop:e.drop,grp:e.grp||0,rise:e.sleep?0:1,alive:!0,grip:null,tint:new Lt("#ff9430")};return xn.push(S),S}let de,ss,Ql=!1,zi,bv,Qa,tc;const Ev=[],Tv=.4;function cl(){if(de)return;try{de=new(window.AudioContext||window.webkitAudioContext)}catch{return}ss=de.createGain(),ss.gain.value=.55,ss.connect(de.destination);const n=de.createBuffer(1,de.sampleRate*3,de.sampleRate),t=n.getChannelData(0);let e=0;for(let o=0;o<t.length;o++)e=e*.985+(Math.random()*2-1)*.015,t[o]=e*7;cl.n=n,zi=de.createGain(),zi.gain.value=0,zi.connect(ss);const i=de.createBufferSource();i.buffer=n,i.loop=!0;const s=de.createBiquadFilter();s.type="lowpass",s.frequency.value=320,i.connect(s).connect(zi),i.start(),bv=s;for(const o of[41,61.7,82.6]){const r=de.createOscillator(),a=de.createGain();r.type="triangle",r.frequency.value=o,a.gain.value=.1,r.connect(a).connect(zi),r.start(),Ev.push(r)}zi.gain.linearRampToValueAtTime(Tv,de.currentTime+4)}function Zt(n,t,e=.2,i="sine",s=n,o=0){if(!de)return;const r=de.currentTime+o,a=de.createOscillator(),c=de.createGain();a.type=i,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(Math.max(20,s),r+t),c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(e,r+.006),c.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(c).connect(ss),a.start(r),a.stop(r+t+.05)}function Ce(n,t,e,i=1){if(!de)return;const s=de.currentTime,o=de.createBufferSource(),r=de.createBiquadFilter(),a=de.createGain();o.buffer=cl.n,r.type="bandpass",r.frequency.value=e,r.Q.value=i,a.gain.setValueAtTime(t,s),a.gain.exponentialRampToValueAtTime(1e-4,s+n),o.connect(r).connect(a).connect(ss),o.start(s,Math.random()*2),o.stop(s+n)}function td(n,t){if(!de)return;const e=de.currentTime,i=zi.gain.value;zi.gain.cancelScheduledValues(e),zi.gain.setValueAtTime(i,e),zi.gain.linearRampToValueAtTime(Tv*n,e+t)}function kE(n){if(!de)return;const t=de.currentTime,e=(i,s)=>{const o=i.value;i.cancelScheduledValues(t),i.setValueAtTime(o,t),i.linearRampToValueAtTime(s,t+n)};e(zi.gain,0),e(bv.frequency,50);for(const i of Ev)e(i.detune,-1400);[0,.16,.38,.68].forEach((i,s)=>Zt(78-s*9,.3,.3-s*.05,"triangle",34,i*n))}function Av(n,t){if(!de)return;const e=de.currentTime,i=de.createBufferSource(),s=de.createBiquadFilter(),o=de.createGain();i.buffer=cl.n,i.loop=!0,s.type="bandpass",s.frequency.setValueAtTime(1500,e),s.frequency.linearRampToValueAtTime(3200,e+n),o.gain.setValueAtTime(t,e),o.gain.setValueAtTime(t,e+n),o.gain.linearRampToValueAtTime(0,e+n+.05),i.connect(s).connect(o).connect(ss),i.start(e),i.stop(e+n+.1)}function Mp(n,t){if(!de)return;if(!Qa){if(n<=0)return;const i=de.createBufferSource();i.buffer=cl.n,i.loop=!0,tc=de.createBiquadFilter(),tc.type="bandpass",tc.Q.value=.9,Qa=de.createGain(),Qa.gain.value=0,i.connect(tc).connect(Qa).connect(ss),i.start()}const e=.5+.3*Math.sin(t*.9)+.2*Math.sin(t*2.3);Qa.gain.setTargetAtTime(n*(.6+.5*e),de.currentTime,.2),tc.frequency.setTargetAtTime(220+n*260+e*160,de.currentTime,.3)}const fn=(n=1)=>{for(const[t,e]of[[1,.16],[2.76,.1],[5.4,.06],[8.9,.03]])Zt(210*t*n*(.96+Math.random()*.08),.35/Math.sqrt(t),e,"triangle");Ce(.12,2,1800)},$s=(n=1)=>{Zt(105,.16+.1*n,.42*n,"sine",34),Zt(58,.1,.16*n,"triangle",30),Ce(.09,3*n,170,.6)},Rv=(n=1)=>{Ce(.32,3.2*n,520,.5),Ce(.2,1.6*n,2100,.8),Zt(130,.24,.16*n,"sawtooth",45)},BE=()=>{Ce(.85,3,2600,.6),Ce(.6,2.4,900,.6),Zt(880,.5,.05,"triangle",420)},HE=n=>{Zt(180,.7,.12,"sine",700+n*160),Zt(362,.7,.05,"triangle",1400+n*320),Zt(98+n*14,.7,.3,"sine",60,.62)},VE=n=>[1,1.5,2].slice(0,n).forEach((t,e)=>Zt(880*t,.4,.05,"sine",870*t,e*.02)),GE=(n=0)=>[523,659,784,988,1175].forEach((t,e)=>Zt(t*(1+n*.122),1.8,.1,"sine",t*(1+n*.122),e*.09));let bf=0,t0=0;const WE=(n,t=1)=>{if(bf-=n,bf>0)return;const e=[[220,277,330,415],[185,277,330,440],[147,220,277,370],[165,247,330,415]][Math.floor(t0/8)%4];t0%8==0&&e.forEach(i=>{Zt(i/2,5.4,.07*t,"triangle"),Zt(i,5.4,.035*t)}),Zt(e[[0,2,3,1,2,3,1,2][t0%8]]*2,2.4,.075*t),t0++,bf=.62};ye("mute").onclick=()=>{Ql=!Ql,ss&&(ss.gain.value=Ql?0:.55),ye("mute").textContent=Ql?"소리 켜기":"소리 끄기",ye("mute").blur()};const XE={move:'<span class="wasd"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span>',attack:'<kbd class="mouse"></kbd><kbd>J</kbd>',mash:'<kbd class="mouse mash"></kbd><kbd class="mash">J</kbd>',dash:'<kbd class="space"></kbd>'},qE={move:"stick",attack:"bA",mash:"bA",dash:"bD"},z1={};function la(n,t=5){if(!z1[n]){if(z1[n]=!0,document.body.classList.contains("touch")){const e=ye(qE[n]);e.classList.add("hint"),Lo(t,()=>e.classList.remove("hint"));return}ye("guide").innerHTML=XE[n],ye("guide").classList.remove("off"),I.guideT=t}}function ll(){I.guideT=0,ye("guide").classList.add("off")}const ul=()=>{[...ye("hp").children].forEach((n,t)=>n.classList.toggle("x",t>=M.hp)),[...ye("sh").children].forEach((n,t)=>n.classList.toggle("on",t<I.got))};function $E(n){I.guideT>0&&(I.guideT-=n)<=0&&ll()}const YE=new nl({color:"#2f6fe8",emissive:"#1a55ff",emissiveIntensity:1.15,flatShading:!0,roughness:.25}),KE=(()=>{const n=new ai;for(let e=0;e<8;e++){const i=e%2?.15:.46,s=e*Math.PI/4;e?n.lineTo(Math.sin(s)*i,Math.cos(s)*i):n.moveTo(0,i)}const t=new ci(n,{depth:.04,bevelEnabled:!0,bevelSize:.05,bevelThickness:.07,bevelSegments:1});return t.translate(0,0,-.02),t})(),Qo=[],ZE=new De({transparent:!0,depthWrite:!1,blending:ri,uniforms:{t:en.t},vertexShader:"varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t;void main(){float r=length(u)*2.;float a=smoothstep(1.,0.,r);float w=smoothstep(.05,0.,abs(r-fract(t*.35)))*(1.-r);gl_FragColor=vec4(vec3(.12,.32,.95)*(a*a*.5+w*.6),1.);}"});function Cv(n,t,e=1.15){const i=new Qt,s=new me(KE,YE);s.position.y=e,i.add(s);const o=new me(new _n(4.6,4.6),ZE);o.rotation.x=-Math.PI/2,o.position.y=.07,o.renderOrder=4,i.add(o);const r=new So("#4b8cff",9,8,1.6);r.position.y=1.2,i.add(r),i.position.set(n,0,t),Mt.add(i);const a={g:i,m:s,p:F(n,0,t),t:0};return Qo.push(a),a}function jE(n){for(const t of Qo)t.t+=n,t.m.rotation.y+=n*1.6,t.m.position.y=1.2+Math.sin(I.time*2)*.12+Math.max(0,.6-t.t)*3,I.mode==="play"&&t.t>.4&&M.p.distanceTo(t.p)<1.5&&M.st!=="dead"&&(t.dead=!0,Mt.remove(t.g),I.got=Math.min(3,I.got+1),M.hp=Math.min(4,M.hp+1),ul(),GE(I.got),Un(M.p.clone().setY(2.6),30,"#5b9bff",5),I.cp=M.p.clone());for(let t=Qo.length-1;t>=0;t--)Qo[t].dead&&Qo.splice(t,1)}const JE=.5,e0=.95,Vc=(n,t)=>n?n.clone().multiply(t):t;function yp(n,t,e,i=_.k3){for(const s of[-.26,.26])n(P(.08,e,.08,.01),i,Vc(t,p(s,e/2,0)));for(let s=.3;s<e;s+=JE)n(new ve(.5,.05,.05),i,Vc(t,p(0,s,0)))}function Pa(n,t,e,i=_.k3){e.forEach(([s,o,r],a)=>{n(new tt(.04,.05,e0,5),i,Vc(t,p(s,o+e0/2,r)));const c=e[a+1];if(c)for(const[l,u]of[[e0,.05],[e0*.5,.03]])n(At([s,o+l,r],[c[0],c[1]+l,c[2]],u,5),i,t)})}const QE=(n,t,e,i=0,s=Math.PI*2)=>[...Array(e+1)].map((o,r)=>{const a=i+(s-i)*r/e;return[Math.sin(a)*n,t,Math.cos(a)*n]}),Pv=(n=.07)=>new tt(n*.75,n,n*1.2,6,1);function cr(n,t,e,i,s,o=.07,r=_.b0){for(let a=0;a<s;a++){const c=s>1?a/(s-1):0;n(Pv(o),r,Vc(t,p(e[0]+(i[0]-e[0])*c,e[1]+(i[1]-e[1])*c,e[2],Math.PI/2)))}}function Sp(n,t,e,i,s,o=.08,r=_.b0){for(let a=0;a<s;a++)n(Pv(o),r,Vc(t,p(0,i,0,0,a*6.283/s).multiply(p(0,0,e,Math.PI/2))))}const Lv=(n,t,e)=>{const i=new ai;i.moveTo(0,0),i.lineTo(n,0),i.lineTo(0,t);const s=new ci(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},k1=4.6,Rn=8.6,Jr="#5c2a1e",hc="#4b4138",Ds="#241d19";function wp(n,t=0){const e=[];return n((i,s,o,r=t)=>e.push(L(i,s,o,r))),Et(e)}const tT=()=>wp(n=>{for(const t of[-1,1]){const e=t*k1;n(P(1.7,.5,2.3,.08),Ds,p(e,.2,0)),n(P(1.35,.5,2,.08),hc,p(e,.62,0));for(const i of[-.62,.62])n(P(.92,Rn,.42,.06),hc,p(e,Rn/2,i),2);n(P(.6,Rn,.9,.04),Ds,p(e+t*.1,Rn/2,0),2),n(P(.16,7.4,.5,.03),_.b0,p(e-t*.5,4.4,0));for(const i of[1.6,3.2,6.4])n(P(1.08,.26,1.84,.04),Jr,p(e,i,0)),cr(n,null,[e-.36,i,.94],[e+.36,i,.94],3,.06);for(const i of[-.7,.7])n(Lv(1.5,1.5,.16),Jr,p(e-t*.45,Rn-.5,i,Math.PI,t>0?Math.PI:0));n(gn(.17,6,8),_.b0,p(e+t*.72,4.6,.35)),n(P(.5,.9,.5,.05),Ds,p(e+t*.72,2,.35))}n(P(10.9,1.05,1.5,.08),Jr,p(0,Rn,0));for(const t of[-.55,.55])n(P(11.2,.18,2.1,.04),hc,p(0,Rn+t,0));for(let t=-4;t<=4;t++)n(P(.16,.95,1.9,.03),Jr,p(t*1.22,Rn,0));cr(n,null,[-4.9,Rn+.55,1.05],[4.9,Rn+.55,1.05],9,.06);for(const t of[-1.9,1.9])n(new tt(.72,.78,1.5,12),hc,p(t,Rn+1.35,0)),n(new tt(.86,.86,.2,12),_.b0,p(t,Rn+.75,0)),n(new tt(.5,.86,.35,12),Ds,p(t,Rn+2.2,0));n(At([-1.9,Rn+1.7,.2],[1.9,Rn+1.7,.2],.16,8),_.b0),yp(n,p(k1+.05,.9,.98),Rn-.7,_.k3),Pa(n,p(0,Rn+.64,0),[[3.1,0,.9],[5.4,0,.9],[5.4,0,-.9],[3.1,0,-.9]])}),eT=()=>wp(n=>{n(P(7.6,.95,2.3,.1),hc,p(0,.75,0)),n(P(7.75,.34,2.7,.06),"#8b6a35",p(0,.17,0)),n(P(7.2,.2,1.9,.05),Jr,p(0,1.28,0));for(let t=-4;t<=4;t++)n(P(.18,.72,2.5,.04),Jr,p(t*.86,.74,0));cr(n,null,[-3.4,.19,1.36],[3.4,.19,1.36],9,.07,Ds);for(const t of[-1,1])n(P(.5,.8,.9,.05),Ds,p(t*3.85,.75,0)),n(gn(.4,4.2,12),"#8f7040",p(t*1.9,3.2,0)),n(new tt(.62,.78,.4,12),Ds,p(t*1.9,1.5,0))}),nT=()=>{const n=wp(t=>{t(P(7.9,.06,2.9,.02),Ds,p(0,.03,0)),t(P(7.2,.06,2.4,.02),"#6e4d28",p(0,.06,0));for(let e=-3;e<=3;e++)t(P(.34,.03,2.2,.01),Ds,p(e,.095,0,0,.5))});return n.castShadow=!1,n},iT=1.35,ua=[],sT=Vn({side:Pe});function oT(n,t,e=1,i=F()){for(let o=0;o<t;o++){const r=Et([L($e([()=>P(q(.2,.5),q(.12,.35),q(.2,.5),.03),()=>gn(q(.07,.14),q(.4,.8),6),()=>P(q(.3,.7),.05,q(.3,.5),.015)])(),$e([_.k2,_.k3,_.r1,_.b0]))]);r.position.copy(n).add(Ke(.5)),r.position.y+=1,Mt.add(r),ua.push({m:r,v:Ke(5*e).add(F(0,5,0)).addScaledVector(i,11),w:Ke(9),t:0,r:.12})}const s=Et(Su("#3a322a",_.k0),sT);s.geometry.translate(0,-.3,0),s.position.copy(n).add(F(0,2.5*e,0)),s.scale.setScalar(e*iT),Mt.add(s),ua.push({m:s,v:Ke(3).add(F(0,6,0)).addScaledVector(i,9),w:Ke(6),t:0,r:.3,keep:!0})}function rT(n,t,e){for(let i=0;i<t;i++){const s=Et([L($e([()=>P(q(.12,.26),.05,q(.1,.2),.015),()=>gn(q(.04,.07),q(.2,.35),6),()=>P(.13,.13,.13,.03)])(),$e([_.b1,_.k3,_.r1]))]);s.position.copy(n).add(Ke(.3)),Mt.add(s);const o=Ke(3).addScaledVector(e,q(3,8));o.y=q(3,7),ua.push({m:s,v:o,w:Ke(14),t:4,r:.07})}}function aT(n){for(let t=ua.length-1;t>=0;t--){const e=ua[t];e.t+=n,e.v.y-=22*n,e.m.position.addScaledVector(e.v,n);const i=Math.exp(-(e.m.position.y<=e.r+.02?5:0)*n);e.m.rotation.x+=e.w.x*n,e.m.rotation.y+=e.w.y*n,e.m.rotation.z+=e.w.z*n,e.m.position.y<e.r&&(e.m.position.y=e.r,e.v.y*=-.35,e.v.x*=.7,e.v.z*=.7,e.w.multiplyScalar(.6)),e.v.x*=i,e.v.z*=i,e.w.multiplyScalar(i),e.t>7&&!e.keep&&(e.m.position.y-=n*.5+.02,e.r=-9,e.t>8.5&&(Mt.remove(e.m),e.m.geometry.dispose(),ua.splice(t,1)))}}const bp=420,cT=.05,Ep=new Ge;Ep.setAttribute("position",new te([-.5,0,0,.2,-.5,0,.5,0,0,.2,.5,0],3));Ep.setIndex([0,1,2,0,2,3]);const Rs=new Wi(Ep,new In({transparent:!0,depthWrite:!1,side:Pe,blending:ri,fog:!1}),bp);Rs.frustumCulled=!1;Rs.renderOrder=9;Mt.add(Rs);const Es=[],B1=new ue,n0=F(),Ef=F(),i0=F(),Iv=new Lt;for(let n=0;n<bp;n++)Rs.setColorAt(n,Iv.set("#000"));function fl(n){Es.length>=bp&&Es.shift(),Es.push({g:0,dr:3,w:.07,l:.2,b:1.6,c:"#ffe0b0",...n,t:0})}function lr(n,t,e,{sp:i=20,spread:s=.45,c:o="#ffe0b0",...r}={}){for(let a=0;a<e;a++){const c=t.clone().add(F((Math.random()-.5)*2,Math.random()*1.1-.15,(Math.random()-.5)*2).multiplyScalar(s)).normalize().multiplyScalar(i*(.35+Math.random()*.85));fl({p:n.clone(),v:c,l:.1+Math.random()*.2,g:26,c:Array.isArray(o)?o[Math.random()*o.length|0]:o,...r})}}function lT(n){for(let t=Es.length-1;t>=0;t--)(Es[t].t+=n)>Es[t].l&&Es.splice(t,1);Es.forEach((t,e)=>{t.v.y-=t.g*n,t.v.multiplyScalar(Math.exp(-t.dr*n)),t.p.addScaledVector(t.v,n),t.g&&t.p.y<.05&&(t.p.y=.05,t.v.y*=-.4);const i=1-t.t/t.l,s=t.v.length()||.001;n0.copy(t.v).divideScalar(s),i0.copy(le.position).sub(t.p).normalize(),Ef.crossVectors(i0,n0).normalize(),i0.crossVectors(n0,Ef),B1.makeBasis(n0.multiplyScalar(t.len??.08+s*cT),Ef.multiplyScalar(t.w*i),i0).setPosition(t.p),Rs.setMatrixAt(e,B1),Rs.setColorAt(e,Iv.set(t.c).multiplyScalar(t.b*Math.min(1,i*2)))}),Rs.count=Es.length,Rs.instanceMatrix.needsUpdate=!0,Rs.instanceColor.needsUpdate=!0}const Dv=14,Tu={in:[1,.62,.2],out:[.85,.1,.01]},Tp={in:[.4,.68,1.1],out:[.02,.09,.8]},uT=new el(.2,1,72,1),Uv=[...Array(Dv)].map(()=>{const n={k:{value:0},w:{value:.3},sd:{value:0},cut:{value:-2},a:{value:F()},b:{value:F()}},t=new me(uT,new De({transparent:!0,depthWrite:!1,side:Pe,blending:ri,uniforms:n,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float k,w,sd,cut;uniform vec3 a,b;float h(float x){return fract(sin(x*127.1+sd)*43758.5);}
       void main(){float r=length(p),an=atan(p.x,p.y);if(p.y/r<cut)discard;
        float s=an*7.,i=floor(s),f=fract(s),jag=mix(h(i),h(i+1.),f);
        float th=w*pow(1.-k,1.4)*(.45+jag),d=(.98-r)/max(th,.001);
        if(d>1.||r>.98||h(floor(an*13.)+9.)<k*k*.9)discard;
        gl_FragColor=vec4(mix(a,b,smoothstep(.1,.75,d)),1.);}`}));return t.visible=!1,t.renderOrder=9,Mt.add(t),{o:t,u:n,t:1,l:1,r:1}});let fT=0;const hT=F(0,0,1),dT=F(0,1,0);function Gc(n,t,{r:e=2,l:i=.22,w:s=.35,c:o=Tu,flat:r=!1,cut:a=-2}={}){const c=Uv[fT++%Dv];c.o.position.copy(n),r?c.o.quaternion.setFromEuler(new Ln(-Math.PI/2,0,Math.atan2(-t.x,-t.z),"XYZ")):c.o.quaternion.setFromUnitVectors(hT,t.lengthSq()?t:dT),c.u.sd.value=Math.random()*50,c.u.w.value=s,c.u.cut.value=a,c.u.a.value.fromArray(o.in),c.u.b.value.fromArray(o.out),c.t=0,c.l=i,c.r=e}function pT(n){for(const t of Uv){if(t.t+=n,t.o.visible=t.t<t.l,!t.o.visible)continue;const e=t.t/t.l;t.u.k.value=e,t.o.scale.setScalar(t.r*(.25+.75*(1-(1-e)**3)))}}const Nv=["#fff0c8","#ffb347","#ff6a1a","#e0300c"],Fv=["#dbe8ff","#6fa4ff","#2f66ff"];function Ov(n,t,e,i,s=!0){lr(n,t,i?34:16,{sp:i?34:24,spread:i?.6:.5,c:Nv,w:i?.13:.1}),e&&lr(n,t,e*(i?8:4),{sp:28+e*3,spread:.35,c:Fv,w:.1});const o=e>1?Tp:Tu;s?(mT(n,t,e,i),Gc(n,t,{r:1.3+e*.15,l:.16,w:.24,c:o})):gT(n,t,e),i&&vT(n,t)}function mT(n,t,e,i){const s=Math.random()<.5?1:-1;for(const[o,r,a]of[[1,1,e?"#dce8ff":"#fff0d6"],[.7,1.9,e?"#1f58ff":"#ff5a14"]])fl({p:n.clone().addScaledVector(t,(1-o)*.6),v:F(t.z,.35*s,-t.x).normalize().multiplyScalar(.01),len:((i?5.2:3.6)+e*.4)*o,w:(i?.2:.14)*r,l:i?.15:.11,c:a,b:1.5,dr:0})}function gT(n,t,e){for(let i=0;i<3;i++)Gc(n.clone().addScaledVector(t,i*1.3-.2),t,{r:(2.3-i*.55)*(1+e*.08),l:.2+i*.05,w:.36,c:e>i?Tp:Tu})}function vT(n,t){Gc(n.clone().setY(.12),t,{r:4.4,l:.3,w:.2,flat:!0,cut:.1});for(let e=0;e<12;e++){const i=e*.524;Sn(n.clone().setY(.15),1,.1,{v:F(Math.cos(i)*8,.4,Math.sin(i)*8).addScaledVector(t,4),l:.4+Math.random()*.25,s0:.3,s1:1.5,a:.34,dr:5})}}function _T(n,t,e,i=1){lr(n,F(0,1,0).addScaledVector(t,.7),40,{sp:24*i,spread:1,c:Nv,w:.15,l:.45}),e&&lr(n,F(0,1,0),e*10,{sp:20,spread:1,c:Fv,w:.12,l:.4}),Gc(n,F(0,1,0),{r:3.6*i,l:.3,w:.2,c:e?Tp:Tu}),Gc(n,t,{r:2.6*i,l:.24,w:.34});for(let s=0;s<16;s++){const o=s<8;Le.emit({p:n.clone().add(Ke(.4)),v:Ke(4.5*i).add(F(0,o?3:5,0)).addScaledVector(t,3),l:o?.28+Math.random()*.2:.7+Math.random()*.6,s0:.5*i,s1:(o?1.5:2.3)*i,a:o?.95:.55,c:o?"#ff6a12":"#1d1612",dr:3.2})}}function xT(n,t){ar||I.kick.copy(n).setY(0).multiplyScalar(t)}function MT(n){pT(n),I.kick.multiplyScalar(Math.exp(-11*n))}const yT=.4,ST=4.5,wT=1;function bT(n){n.fly=yT,n.flyHit=new Set([n])}function ET(n,t){if(n.fly>0&&(n.fly-=t,Math.random()<.6&&Sn(n.p.clone().setY(.15),1,.8,{a:.3}),!(n.v.length()<ST)))for(const e of xn){if(!e.alive||e.rise<.8||n.flyHit.has(e))continue;const i=e.p.clone().sub(n.p).setY(0);i.length()>1.15*(n.k+e.k)||(n.flyHit.add(e),kv(e,wT,i.lengthSq()?i.normalize():F(0,0,1)),n.v.multiplyScalar(.55),I.shake=Math.max(I.shake,.4),$s(1))}}const TT=5,AT=.28,RT=.55,CT=.4,PT=.35;function LT(n){let t=!1;for(const e of xn)!e.alive||e.p.distanceTo(M.p)>TT||!(e.st==="lunge"&&!e.did)&&!(e.st==="wind"&&n(e)<AT)||(t=!0,e.did=!0,e.miss=!0);t&&(I.focus=RT,M.heat=Math.min(.95,M.heat+PT),Zt(1250,.5,.09,"sine",420),Ce(.45,1.5,3200,.8),lr(M.p.clone().setY(1.6),F(0,.3,0),14,{sp:14,spread:1,c:"#cfe0ff",g:0,l:.25}))}function IT(n){xn.some(t=>t.alive&&t.rise>0&&t.p.distanceTo(n)<16)||(I.focus=Math.max(I.focus,CT))}const DT=24;function UT(n,t,e){const i=Math.abs(t.x*Math.sin(n.yaw)+t.z*Math.cos(n.yaw));n.sq={t:0,n:e,front:i}}function NT(n,t){const e=n.sq;if(!e)return;e.t+=t;const i=e.n*Math.exp(-7*e.t)*Math.cos(DT*e.t),s=e.front;n.g.scale.set(n.k*(1+i*(s-(1-s))),n.k*(1+i*.35),n.k*(1-i*(s-(1-s)))),e.t>.8&&(n.sq=null,n.g.scale.setScalar(n.k))}const La=[{dmg:1,reach:3.4,push:1,slash:.8,light:0,drip:0},{dmg:1.2,reach:3.7,push:1.15,slash:.95,light:1.5,drip:2},{dmg:1.4,reach:4.1,push:1.3,slash:1.1,light:3,drip:5},{dmg:1.7,reach:4.6,push:1.5,slash:1.3,light:5,drip:10}],FT=.75,OT=.3,H1=10,Rc=F(),Pr=F(),ed=new So("#4b8cff",0,9,1.6);Mt.add(ed);let Lr=0,nu=0,ec=1,I0=0,Tf=0,Qr=[];function zT(){for(let n=0;n<H1;n++){const t=n/H1*Math.PI*2;Qr.push({from:M.p.clone().add(F(Math.cos(t)*2.6,.3+n%3*.9,Math.sin(t)*2.6)),a:t,t:-(n%6)*.05})}HE(I.got)}function kT(n){for(const t of Qr){t.t+=n;const e=Se(t.t/(FT-.25),0,1);if(t.t<0)continue;const i=e*e,s=Math.sin(e*Math.PI)*.8;Pr.copy(t.from).lerp(Rc,i),Pr.x+=Math.cos(t.a+e*7)*s,Pr.z+=Math.sin(t.a+e*7)*s,t.last&&fl({p:Pr.clone(),v:Pr.clone().sub(t.last).multiplyScalar(8),l:.16,w:.09,c:"#9dc0ff",dr:0}),t.last=Pr.clone(),e>=1&&(t.done=!0)}Qr.length&&Qr.every(t=>t.done)&&(Qr=[],nu=I.got,I0=2.2,lr(Rc,F(0,.4,0),12+nu*4,{sp:12,spread:1,c:"#c5daff"}))}function BT(n){tu.updateWorldMatrix(!0,!1),Rc.copy(bE).applyMatrix4(tu.matrixWorld),I.got>nu&&!Qr.length&&zT(),kT(n),Lr=we(Lr,nu,9,n),I0*=Math.exp(-4*n),ec=we(ec,I.mode==="sky"?OT:1,1.2,n);const t=La[Math.floor(Lr)],e=La[Math.ceil(Lr)],i=s=>Y(t[s],e[s],Lr%1);for(fv.value=Lr*ec+I0*.5,ed.position.copy(Rc),ed.intensity=i("light")*ec*(1+I0),Tf+=i("drip")*n*ec;Tf>1;Tf--)fl({p:Rc.clone().add(F((Math.random()-.5)*.4,0,(Math.random()-.5)*.4)),v:F((Math.random()-.5)*2.5,.5+Math.random(),(Math.random()-.5)*2.5),l:.35+Math.random()*.25,w:.05,c:"#a9c8ff",g:14,dr:.5})}const HT=.07,VT=.15,GT=11,WT=4.5,XT=1.9,qT=.4,$T=1,zv=(n,t=9,e=1)=>{if(M.inv>0||M.st==="dodge"||M.st==="dead"||I.mode!=="play")return;M.hp=Math.max(0,M.hp-e),ul(),M.inv=1.1,M.st="hurt",M.t=0;const i=M.p.clone().sub(n).setY(0).normalize();M.v.copy(i.multiplyScalar(t)),I.shake=.55,I.slow=.09,fn(.6),Un(M.p.clone().setY(1.4),14),Sn(M.p.clone().setY(1),5),M.hp<=0&&(M.st="dead",M.t=0,Zt(160,1.2,.25,"sawtooth",40))},kv=(n,t,e,i=!1)=>{const s=La[I.got],o=I.got;n.hp-=t;const r=n.hp<=0,a=r||i;n.flash=1,n.v.addScaledVector(e,(n.big?WT:GT)*s.push*(i?XT:1)),I.slow=a?VT:HT,I.shake=Math.max(I.shake,a?.65:.26),xT(e,a?$T:qT);const c=n.p.clone().setY(1.6*n.k);UT(n,e,i?.5:.34),rT(c,i?5:2,e),Ov(c.clone().addScaledVector(e,-.7*n.k),e,o,a,!i),i&&bT(n),fn(n.big?.7:1),$s(a?1.3:.8),VE(o),(n.st!=="wind"||!n.big)&&(n.st="stun",n.t=0),r&&(n.alive=!1,Mt.remove(n.g,n.mark),_T(c,e,o,n.k),oT(n.p,n.big?16:9,n.k,e),Zt(90,.5,.4,"sine",35),Ce(.7,3,500,.5),IT(n.p),n.drop&&Lo(.65,()=>Cv(n.p.x,n.p.z)))},Us=F(-1.2,0,-12.6),nd=4,V1=.2,id=.42,G1=.1,YT=.6,W1=1.1,KT=1,ZT=2,iu=1.4,Wc=1.15,xi=F(Math.sin(Ve),0,Math.cos(Ve)),Bs=F(Math.cos(Ve),0,-Math.sin(Ve)),jT=Us.clone().addScaledVector(xi,-1.75),pe={p:Us,y:nd,st:"open",t:0,onHit:null};let D0,fa,dc;function JT(){const n=new Qt;n.position.copy(Us),n.rotation.y=Ve,Mt.add(n);const t=Et([L(P(1.7,6.3,.8,.08),_.k2,p(0,3,-1.75),1.6),L(P(2,.9,2.7,.1),_.r0,p(0,6,-.7)),...[1.3,2.9,4.5].map(s=>L(P(1.8,.16,.9,.03),_.b0,p(0,s,-1.75))),L(gn(.13,4.6,7),_.k1,p(1.02,2.8,-1.7))]),e=Et([L(P(3.1,.14,2.5,.03),"#7d5a2a",p(0,.05,0)),...[-1.2,-.6,0,.6,1.2].map(s=>L(P(.24,.03,2.3,.01),_.k0,p(s,.13,0,0,.4)))]);e.castShadow=!1,n.add(e),D0=Et([L(P(iu*2,.75,Wc*2,.1),_.k3,p(0,.42,0)),L(P(iu*2+.1,.2,Wc*2+.1,.04),_.b1,p(0,.1,0))]),fa=Et([L(new tt(.3,.3,1,10),_.b0,p(0,.5,0))]),dc=new me(new un(.17,10,8),new In),dc.position.set(0,6.05,.72),n.add(t,D0,fa,dc);const i=si(t);si(fa,i),si(dc,i),si(D0),Bv()}function Bv(){D0.position.y=pe.y+(pe.st==="warn"?Math.sin(I.time*60)*.05:0),fa.position.y=pe.y+.7,fa.scale.y=Math.max(.1,5.6-fa.position.y);const n=pe.st==="warn"?4:pe.st==="open"?.5:1.8;dc.material.color.set("#ff9430").multiplyScalar(n)}const Hv=n=>{const t=n.clone().sub(Us);return Math.abs(t.dot(Bs))<iu&&Math.abs(t.dot(xi))<Wc};function Vv(){pe.st==="open"&&(pe.st="warn",pe.t=0,Zt(90,id,.25,"sawtooth",150),Ce(id,1.6,700))}const Gv=n=>zv(n,13,M.st==="held"?ZT:KT);function QT(){var t;const n=_t(24,8,M.p.distanceTo(Us));I.shake=Math.max(I.shake,.6*n),Zt(58,.6,.6*n,"sine",28),fn(.42),Un(Us.clone().addScaledVector(xi,Wc).setY(.4),18);for(let e=0;e<16;e++){const i=e%2?1:-1;Le.emit({p:Us.clone().addScaledVector(Bs,i*iu).addScaledVector(xi,q(-1,1)).setY(.25),v:Bs.clone().multiplyScalar(i*q(2,5)).setY(q(.3,1.3)),l:.9,s0:.35,s1:1.6,a:.4,c:"#b09c7f",dr:2.6})}Hv(M.p)&&Gv(Us.clone().addScaledVector(xi,-1)),(t=pe.onHit)==null||t.call(pe)}const tA=(n,t,e)=>{const i=n.x-t.x,s=n.z-t.z,o=Math.hypot(i,s);o<e&&o>0&&(n.x+=i/o*(e-o),n.z+=s/o*(e-o))};function eA(n){pe.t+=n;const t=i=>{pe.st=i,pe.t=0};pe.st==="warn"&&pe.t>id?t("fall"):pe.st==="fall"?(pe.y=Y(nd,V1,Math.min(1,pe.t/G1)**2),pe.t>=G1&&(t("shut"),QT())):pe.st==="shut"&&pe.t>YT?t("rise"):pe.st==="rise"&&(pe.y=Y(V1,nd,_t(0,W1,pe.t)),pe.t>=W1&&t("open")),Bv();for(const i of[M.p,...xn.filter(s=>s.alive).map(s=>s.p)])tA(i,jT,1.4);(pe.st==="shut"||pe.st==="rise"&&pe.y<3.7)&&Hv(M.p)&&M.p.addScaledVector(xi,Wc-M.p.clone().sub(Us).dot(xi))}const Au=[-31.5,-37].map((n,t)=>{const e=tT(),i=eT(),s=nT();return e.position.set(-3,0,n),i.position.set(-3,4,n),s.position.set(-3,0,n),Mt.add(e,i,s),si(e),si(i),{h:i,z:n,ph:t*1.7,y:4,prev:4,s:0}});function nA(n){if(eA(n),!I.halt)for(const t of Au){const e=(I.time+t.ph)%3.5;let i;if(e<1.7?i=4:e<2.2?i=4-.12+Math.sin(I.time*60)*.05:e<2.32?i=Y(3.9,.1,((e-2.2)/.12)**2):e<2.75?i=.1:i=Y(.1,4,_t(0,.75,e-2.75)),t.y>.4&&i<=.4){const s=_t(20,6,Math.abs(M.p.z-t.z));if(I.shake=Math.max(I.shake,.34*s),s>.1){Zt(62,.5,.5*s,"sine",30),fn(.45);for(let o=0;o<14;o++)Le.emit({p:F(-3+q(-3.5,3.5),.2,t.z+(o%2?1.4:-1.4)),v:F(q(-1,1),q(.3,1.4),(o%2?1:-1)*q(2,5)),l:.9,s0:.4,s1:1.9,a:.42,c:"#b09c7f",dr:2.6})}Math.abs(M.p.z-t.z)<1.55&&Gv(F(M.p.x,0,t.z+(M.p.z>t.z?-.1:.1)))}i<2.6&&i>=t.y&&Math.abs(M.p.z-t.z)<1.7&&Math.abs(M.p.x+3)<4.2&&I.mode==="play"&&(M.p.z=t.z+(M.p.z>t.z?1.7:-1.7)),t.y=i,t.h.position.y=i}}const Af=4.75,Gn=5,vo="#6b3825",Cc="#4a4138",$o="#241e1a";function iA(){const n=[],t=(e,i,s)=>n.push(L(e,i,s,1.4));t(P(7.7,4.1,.22,.03),$o,p(0,2.05,0));for(let e=-4;e<=4;e++)t(P(.62,4,.34,.07),e%2?Cc:"#544a3f",p(e*.84,2.05,.06));for(const e of[.45,3.65])t(P(7.8,.42,.62,.06),vo,p(0,e,0)),cr(t,null,[-3.6,e,.33],[3.6,e,.33],10,.075);for(const e of[-1,1])t(At([e*3.5,.7,.3],[e*.85,1.75,.3],.15),vo);for(const e of[-1,1])t(At([e*3.5,3.4,.3],[e*.85,2.35,.3],.15),vo);t(P(1.9,1.5,.62,.14),Cc,p(0,2.05,.05)),t(P(1.35,.95,.72,.1),$o,p(0,2.05,.05));for(const e of[-.36,0,.36])t(P(.2,.62,.8,.04),_.b0,p(e,2.05,.05));return Et(n)}function sA(n){const t=Cn("tall",n.elements[14],n);for(const e of[-1,1]){const i=e*Af;t(P(2.1,.6,2.3,.1),$o,p(i,.2,0)),t(P(1.6,Gn+.2,1.7,.1),Cc,p(i,Gn/2+.2,0),2);for(const[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])t(P(.3,Gn+.3,.3,.05),vo,p(i+s*.74,Gn/2+.2,o*.8),2);t(P(1,1.5,.1,.03),$o,p(i,2.1,.86));for(let s=0;s<4;s++)t(P(1,.1,.14,.02),_.k3,p(i,1.6+s*.33,.92,.5));t(P(2.2,.3,2.2,.06),vo,p(i,Gn+.4,0)),t(new tt(.55,.55,.34,12),_.b0,p(i,Gn+1.05,0,Math.PI/2)),t(new tt(.66,.66,.08,12),$o,p(i,Gn+1.05,.2,Math.PI/2)),t(new tt(.66,.66,.08,12),$o,p(i,Gn+1.05,-.2,Math.PI/2));for(const s of[-.36,.36])t(P(.24,.9,.12,.03),Cc,p(i,Gn+.95,s));t(At([i+e*.55,Gn+1,0],[i+e*.55,1.6,0],.05,5),$o),t(P(.7,1.2,.9,.08),vo,p(i+e*1.15,1.4,0)),t(Lv(1.2,1.2,.3),vo,p(i-e*.8,Gn,0,Math.PI,e>0?Math.PI:0))}t(P(Af*2-1.2,.5,.8,.06),Cc,p(0,Gn+.25,0)),t(P(Af*2-1.2,.14,1.05,.03),vo,p(0,Gn+.55,0)),cr(t,null,[-3.4,Gn+.25,.42],[3.4,Gn+.25,.42],8,.07)}function oA(n,t,e){sA(p(n,0,t,0,e));const i=iA();return i.position.set(n,0,t),i.rotation.y=e,Mt.add(i),si(i),i}const rA=oA(1.55,-64.6,-.14);function aA(n){I.got>=3&&I.gateY>-5&&(I.gateY===0&&(I.shake=.4,Ce(1.6,2.5,200)),I.gateY-=n*2.6,rA.position.y=I.gateY,Math.random()<.5&&Sn(F(1.5+q(-3,3),.2,-64),1,1.4))}const Wv={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class hr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cA=new Yd(-1,1,1,-1,0,1);class lA extends Ge{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const uA=new lA;class Ru{constructor(t){this._mesh=new me(uA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Xv extends hr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Nc.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ru(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class X1 extends hr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class fA extends hr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class hA{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new at);this._width=i.width,this._height=i.height,e=new Ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rs}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xv(Wv),this.copyPass.material.blending=Os,this.clock=new _5}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}X1!==void 0&&(r instanceof X1?i=!0:r instanceof fA&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class dA extends hr{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Lt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const pA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ia extends hr{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new Lt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ai(o,r,{type:rs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new Ai(o,r,{type:rs});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Ai(o,r,{type:rs});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=pA;this.highPassUniforms=Nc.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new at(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Wv;this.copyUniforms=Nc.clone(u.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ri,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Lt,this.oldClearAlpha=1,this.basic=new In,this.fsQuad=new Ru(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new at(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ia.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ia.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new De({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ia.BlurDirectionX=new at(1,0);Ia.BlurDirectionY=new at(0,1);const mA={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class gA extends hr{constructor(){super();const t=mA;this.uniforms=Nc.clone(t.uniforms),this.material=new d5({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ru(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ee.getTransfer(this._outputColorSpace)===ze&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===a2?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===c2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===l2?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Od?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===u2?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===f2&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Rf=8,q1=1.15,vA=1.25,_A=.5,Vo={tDiffuse:{value:null},tDepth:{value:null},px:{value:new at},nf:{value:new at},focal:{value:1},far:{value:100}},xA=new De({uniforms:Vo,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse,tDepth;uniform vec2 px,nf;uniform float focal,far;
  // 1/깊이
  float inv(vec2 p){float d=texture2D(tDepth,p).x;return 1./nf.x-d*(1./nf.x-1./nf.y);}
  void main(){
    vec4 c=texture2D(tDiffuse,u);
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
    // 구석 그늘
    float ao=0.,n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float r0=${q1.toFixed(2)}*focal*i; // 화면 높이를 1로 볼 때의 반지름
    for(int k=0;k<${Rf};k++){
      float t=(float(k)+.35+.65*n)/${Rf}.,g=(float(k)+n)*2.39996;
      vec2 o=vec2(cos(g),sin(g))*t*r0*vec2(px.x/px.y,1.);
      float a=(inv(u+o)-i)*zz,b=(inv(u-o)-i)*zz,w=${q1.toFixed(2)}*t;
      float h=(a+b)*.5/w;
      ao+=clamp(h,0.,1.)*smoothstep(3.6,1.4,max(abs(a),abs(b)));
    }
    ao=min(ao/${Rf}.*${vA.toFixed(2)},.78);
    float near=1.-smoothstep(far*.45,far,z);
    // 그늘은 검정이 아니라 어두운 자줏빛으로 간다
    c.rgb*=mix(vec3(1.),vec3(.30,.22,.25),ao*near);
    float l=dot(c.rgb,vec3(.3,.59,.11));
    c.rgb*=1.+near*(e>0.?e*${_A.toFixed(2)}*smoothstep(1.6,.15,l):e*.38);
    gl_FragColor=c;
  }`});class MA extends hr{constructor(t,e){super(),this.scene=t,this.camera=e,this.quad=new Ru(xA)}render(t,e,i){const{camera:s,scene:o}=this;Vo.tDiffuse.value=i.texture,Vo.tDepth.value=i.depthTexture,Vo.px.value.set(1/i.width,1/i.height),Vo.nf.value.set(s.near,s.far),Vo.focal.value=s.projectionMatrix.elements[5]*.5,Vo.far.value=o.fog.far,t.setRenderTarget(this.renderToScreen?null:e),this.quad.render(t)}}const yA=new Ai(4,4,{type:rs,samples:4,depthTexture:new Zd(4,4,Ro)}),Ys=new hA(Xi,yA);Ys.addPass(new dA(Mt,le));Ys.addPass(new MA(Mt,le));const SA=new Ia(new at(4,4),.42,.75,.86);Ys.addPass(SA);Ys.addPass(new gA);const Hs=new Xv({uniforms:{tDiffuse:{value:null},t:{value:0},r:{value:new at(1,1)},vg:{value:1},hurt:{value:0},mul:{value:new k(1,1,1)},low:{value:new k},sat:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,vg,hurt,sat;uniform vec3 mul,low;uniform vec2 r;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12*sat)*mul;c=mix(c,c*c*(3.-2.*c),.3);
  // 그늘은 차분한 자줏빛, 밝은 곳은 따뜻하게 나눈다
  c+=(vec3(.030,.012,.026)+low)*(1.-smoothstep(0.,.45,l));c*=mix(vec3(1.),vec3(1.05,1.,.9),smoothstep(.35,.9,l));
  vec2 q=(u-.5)*vec2(min(r.x/r.y,1.6),1.);c*=1.-smoothstep(.36,1.05,length(q))*.62*vg;c=mix(c,vec3(.45,.13,.04),hurt*smoothstep(.3,1.,length(q)));
  float g=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.028;gl_FragColor=vec4(c,1.);}`});Ys.addPass(Hs);let tr=Math.min(devicePixelRatio||1,1.75);function Ap(){const n=innerWidth,t=innerHeight;Xi.setPixelRatio(tr),Xi.setSize(n,t,!1),Ys.setPixelRatio(tr),Ys.setSize(n,t),le.aspect=n/t,le.updateProjectionMatrix();for(const e of[Le.m.uniforms.H,ol.m.uniforms.H,Kn.H])e.value=t*tr;Hs.uniforms.r.value.set(n,t)}addEventListener("resize",Ap);Ap();function wA(){var n;return tr<=.7?!1:(tr=Math.max(.7,tr*.8),Ap(),tr<1&&Je.shadow.mapSize.x>1024&&(Je.shadow.mapSize.set(1024,1024),(n=Je.shadow.map)==null||n.dispose(),Je.shadow.map=null),!0)}const Ts=F(-.6,0,-74.4),Ir=[Ts.x-.7,Ts.z+4.6],bA=()=>[{from:0,to:1.3,p:F(Tn.x+4.1,3.4,Tn.z+5.5),f:F(Tn.x-.3,1.7,Tn.z),fov:[40,56]},{from:oe.hush,to:oe.stacks[0],p:F(Ir[0],.75,Ir[1]),f:F(Ts.x+.9,5,Ts.z-6),fov:[58,74]},{from:oe.wind,to:oe.star,p:F(Ir[0],.65,Ir[1]),f:F(Ts.x+.6,5.4,Ts.z-6),fov:[46,62]},{from:oe.open,to:oe.end-1,p:F(Ir[0],.45,Ir[1]),f:F(Ts.x+.6,5.3,Ts.z-6),fov:[52,66]}];let qv,$v,Yv,Kv;function EA(n){qv=bA(),$v=le.position.clone(),Yv=n.clone(),Kv=le.fov}function TA(n){le.position.copy($v),n.copy(Yv),le.fov=Kv;for(const t of qv){const e=_t(t.from,t.to,I.cin);if(!e)break;le.position.lerp(t.p,e),n.lerp(t.f,e),le.fov=Y(le.fov,t.fov[le.aspect<1?1:0],e)}}const ha={p:F(0,5,10),f:F(),fov:35},ni=F(0,0,600),Gi=F(0,0,1e3),s0=46,$1=.2,Ss=M.p.clone(),ws=F(),pc=(n,t,e)=>F(Math.sin(e)*Math.cos(t)*n,Math.sin(t)*n,Math.cos(e)*Math.cos(t)*n);function Zv(n){const t=Se(1.35/le.aspect,1,1.75);if(I.mode==="title"||I.mode==="wake"){const e=I.mode==="wake"?_t(0,2.6,I.wakeT):0,i=Math.sin(I.time*.16)*.12*(ar?0:1),s=pc(12*Y(1,t,.8),.2,Ve-.35+i),o=pc(s0*t,vf,Ve),r=M.p.clone().add(F(le.aspect>1?-1.9:0,le.aspect>1?1.7:.3,0)),a=M.p.clone().add(F(is[0]*1.2,.9,is[1]*1.2));ws.copy(r).lerp(a,e);const c=Y(s.length(),o.length(),e),l=Y(.2,vf,e),u=Y(Ve-.35+i,Ve,e);le.position.copy(ws).add(pc(c,l,u)),le.fov=Y(30,26,e),Ss.copy(M.p)}else I.mode==="play"?(Ss.x=we(Ss.x,M.p.x+M.v.x*$1,5,n),Ss.z=we(Ss.z,M.p.z+M.v.z*$1,5,n),ws.set(Ss.x+is[0]*1.2,.9,Ss.z+is[1]*1.2),le.position.copy(ws).add(pc(s0*t,vf,Ve)),Mt.fog.near=vu+s0*(t-1),Mt.fog.far=_u+s0*(t-1),le.fov=26):I.mode==="open"?(le.position.copy(ha.p),ws.copy(ha.f),le.fov=ha.fov):TA(ws);le.lookAt(ws),le.position.add(I.kick),I.shake>.002&&!ar&&(le.position.x+=Math.sin(I.time*71)*I.shake*.45,le.position.y+=Math.sin(I.time*83+1)*I.shake*.45),I.shake*=Math.exp(-6.5*n),le.updateProjectionMatrix(),yu.position.copy(le.position)}const oe={lock:2,hush:2.6,stacks:[5.8,7.3,8.8],wind:10.4,star:15,open:18.2,end:29},AA=3,Xc=8.8,nc=[[oe.wind,0],[oe.star,ca],[oe.open,ca+1],[oe.open+Xc,ca+6]],RA=n=>{let t=0;for(let e=1;e<nc.length;e++)t+=(nc[e][1]-nc[e-1][1])*_t(nc[e-1][0],nc[e][0],n);return t},CA=n=>_t(oe.wind,oe.wind+1.5,n)*(1-.65*_t(oe.star-1,oe.star,n)+.65*_t(oe.open-.5,oe.open+1.5,n))*(1-.8*_t(oe.open+Xc-2,oe.open+Xc+1,n));function jv(){I.mode="sky",I.cin=0,M.st="walkto",M.v.set(0,0,0),ye("hud").classList.add("off"),ye("pad").style.display="none",ll(),Av(oe.lock,1.6),EA(ws)}function PA(n){if(M.st!=="walkto"||I.cin<oe.lock+.5)return;const t=Ts.clone().sub(M.p).setY(0),e=t.length();e>.15?(M.v.copy(t.multiplyScalar(2.4/e)),M.yaw=Pi(M.yaw,Math.atan2(M.v.x,M.v.z),6,n),M.p.addScaledVector(M.v,n)):(M.v.set(0,0,0),M.yaw=Pi(M.yaw,Math.PI,3,n))}function LA(n){const t=e=>I.cin>=e&&I.cin-n<e;t(oe.lock)&&(fn(.7),I.shake=.3),t(oe.hush)&&(kE(AA),I.halt=!0);for(const e of oe.stacks)t(e)&&Ce(1.6,.9,240,.6);t(oe.end)&&(ye("end").classList.remove("off"),ye("again").disabled=!1)}function IA(){const n=_t(oe.wind,oe.star,I.cin)*.45+_t(oe.open,oe.open+Xc,I.cin)*.55;en.dusk.value=n,en.glow.value=Y(.12,1,_t(oe.open-.5,oe.open+4,I.cin)),en.star.value=Y(1,.15,_t(oe.open+1,oe.open+Xc,I.cin)),Mt.fog.color.copy(Ea).lerp(M5,n),Mt.fog.near=Y(vu,14,n),Mt.fog.far=Y(_u,120,n),en.fog.value.copy(Ea).lerp(new Lt("#4a4138"),n),Je.color.set("#ffdcb4").lerp(new Lt("#7fa8ff"),n),Je.intensity=Y(3.5,1.7,n),Vi.color.set("#cfc0ab").lerp(new Lt("#4a78d8"),n),Vi.groundColor.set("#3d3128").lerp(new Lt("#0a1024"),n),Vi.intensity=Y(2.1,.8,n),xu.value.set("#ffcf96").lerp(new Lt("#7db0ff"),n),Mu.value=Y(.75,1.1,n),up.uniforms.k.value=1-_t(oe.wind,oe.star,I.cin),Kn.k.value=1-_t(oe.wind+1.5,oe.star,I.cin)*.9,Hs.uniforms.vg.value=Y(1,.6,n)}function DA(n){I.cin+=n,LA(n),PA(n),I.wind=CA(I.cin),Mp(I.wind,I.cin),en.flow.value=RA(I.cin),Kn.w.value+=I.wind*n*8,IA(),I.cin>oe.star&&WE(n,Y(.6,1,_t(oe.open,oe.open+5,I.cin)))}const UA=-69.5,NA=F(2.2,0,-67.5),Y1=1.5,FA=1,OA=.12,zA=.9,kA=[[2.4,-79],[-.5,-77.5],[7.4,-76.5],[-1.6,-73],[7.8,-72.5]],BA=[[.8,-78.6],[7.6,-75.5],[-2,-75],[6.5,-70]],HA=[3,-77],zn={st:"wait",first:[],second:[]},Cf=(n,t,e)=>{const i=qo(n,t,{sleep:!0,...e});return i.g.visible=!1,i};function VA(){zn.first=kA.map(([n,t])=>Cf(n,t,{hp:Y1})),zn.second=[...BA.map(([n,t])=>Cf(n,t,{hp:Y1})),Cf(...HA,{big:!0})]}function K1(n){n.forEach((t,e)=>{t.g.visible=!0,t.st="rise",t.t=-e*OA}),I.shake=Math.max(I.shake,.6),Zt(50,1,.5,"sawtooth",35),fn(.5)}const Pf=n=>n.filter(t=>t.alive).length;function GA(){zn.st="open",I.shake=Math.max(I.shake,.35),fn(.6),Ce(1.4,2.6,700)}function WA(){I.mode==="play"&&(zn.st==="wait"&&I.got>=3&&M.p.z<UA?(zn.st="first",I.cp=NA.clone(),K1(zn.first)):zn.st==="first"&&Pf(zn.first)<=FA?(zn.st="second",K1(zn.second)):zn.st==="second"&&!Pf(zn.first)&&!Pf(zn.second)&&(zn.st="clear",Lo(zA,GA)))}const qc=()=>zn.st==="open",Rp="#4fe3b0",Cp=(n=1.2)=>new In({color:new Lt(Rp).multiplyScalar(n)}),Lf="#3f8a72",Dr="#574c40",If="#241e1a",o0="#6b3825",$c=Vn({cut:!0,roughness:.5,emissive:Rp,emissiveIntensity:0});function XA(n){const t=[],e=(o,r,a)=>t.push(L(o,r,a,1.2)),i=Math.PI/2;e(new tt(1.75,1.85,.3,8),If,p(0,.1,-.1,0,.39)),e(new tt(1.35,1.45,.3,8),Dr,p(0,.35,-.1,0,.39)),e(gn(.46,1.5,12),Dr,p(0,1.1,0)),e(new un(.74,12,8),o0,p(0,1.95,0)),e(new tt(.6,.6,.18,12),Dr,p(0,1.95,.5,i)),Sp(e,p(0,1.95,.5,i),.6,0,8,.05),e(new tt(.17,.17,.8,8),_.b0,p(0,1.95,.6,i));for(const o of[-1,1])e(new tt(.62,.62,.2,12),Dr,p(o*.72,1.95,0,0,0,i)),e(gn(.44,1.7,12),o0,p(o*1.55,1.95,0,0,0,i)),e(new tt(.62,.62,.16,12),Dr,p(o*2.35,1.95,0,0,0,i)),e(new un(.46,10,7),o0,p(o*2.7,1.95,0)),e(At([o*2.7,1.95,0],[o*2.7,0,-.1],.42,12),Dr),e(At([o*2.7,1.95,0],[o*2.2,3.2,-4],.42,12),o0),e(At([o*1.4,2.3,0],[o*1.4,2.8,.1],.07,6),_.b0),e(new tt(.34,.34,.16,12),_.b0,p(o*1.4,3.02,.16,i-.4)),e(new tt(.27,.27,.04,12),_.s,p(o*1.4,3.05,.25,i-.4)),e(P(.04,.22,.03,.005),If,p(o*1.4+.05,3.09,.28,-.4,0,o*.7));e(P(5.8,.24,1.3,.05),If,p(0,.05,-.5)),Pa(e,p(0,.1,0),[[-3.4,0,.5],[-3.4,0,-1.2]]),Pa(e,p(0,.1,0),[[3.4,0,.5],[3.4,0,-1.2]]);const s=Et(t);s.position.copy(n),Mt.add(s),si(s)}function qA(){const n=[L(new Qe(.95,.12,8,24),Lf)];for(let t=0;t<5;t++)n.push(L(At([0,0,0],[Math.sin(t*1.257)*.95,Math.cos(t*1.257)*.95,0],.09,6,.06),Lf));return n.push(L(new tt(.24,.28,.34,10),Lf,p(0,0,0,Math.PI/2))),Et(n,$c)}const Tn=F(5,0,-79.6),ir=new Qt;XA(Tn);ir.add(qA());ir.position.set(Tn.x,1.95,Tn.z+.98);Mt.add(ir);const Jv=9,bi={hp:3,spin:0,done:!1,fl:0};function $A(){bi.hp--,bi.spin+=6,bi.fl=1,I.shake=.4,I.slow=.08,fn(1.3),Un(F(Tn.x,2,Tn.z+.9),20);for(let n=0;n<8;n++)Le.emit({p:F(Tn.x,2,Tn.z+.6),v:Ke(1.5).add(F(0,2,3)),l:1.3,s0:.3,s1:2.4,a:.6});bi.hp<=0&&(bi.done=!0,jv())}function YA(n){if(bi.spin*=Math.exp(-2*n),I.mode==="sky")return KA(n);ir.rotation.z-=bi.spin*n,$c.emissiveIntensity=we($c.emissiveIntensity,qc()&&!bi.done?.85+(ar?0:.35*Math.sin(I.time*4)):0,5,n),qc()&&(r0=we(r0,0,.8,n),Math.random()<n*Jv*(1+r0*5)&&Qv(1+r0*.8))}let r0=1;function Qv(n){Le.emit({p:F(Tn.x+.45,2.1,Tn.z+.3),v:F(1.6,2.6,1.4).multiplyScalar(.5+n*.7).add(Ke(.3)),l:.9,s0:.15,s1:1.5*n,a:.5,dr:1.2})}let Z1=0;function KA(n){$c.emissiveIntensity=we($c.emissiveIntensity,0,3,n);const t=oe.lock-I.cin;t>0?(ir.rotation.z-=n*(2.5+5*_t(0,oe.lock,t)),Math.random()<n*Jv*3&&Qv(1.2),Z1=ir.rotation.z):ir.rotation.z=Z1+(ar?0:.16*Math.exp(7*t)*Math.sin(-t*34))}const di={},Vs={x:0,y:0,on:!1},t_=.32,hl=()=>I.atk=t_,Pp=()=>I.dod=t_,bs={x:0,y:0,id:null};addEventListener("keydown",n=>{/^(Arrow|Space)/.test(n.code)&&n.target.tagName!=="BUTTON"&&n.preventDefault(),!n.repeat&&(di[n.code]=1,I.mode==="play"&&(["KeyJ","KeyZ","KeyX"].includes(n.code)&&(hl(),Vs.on=!1),["Space","ShiftLeft","KeyK"].includes(n.code)&&Pp()))});addEventListener("keyup",n=>di[n.code]=0);addEventListener("blur",()=>{for(const n in di)di[n]=0});ye("c").addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&(hl(),Vs.on=!0,Vs.x=n.clientX,Vs.y=n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());matchMedia("(pointer:coarse)").matches&&(document.body.classList.add("touch"),ye("keys").innerHTML="<dt>이동</dt><dd>왼쪽 원을 끌기</dd><dt>공격, 대시</dt><dd>오른쪽 버튼</dd>");{const n=ye("stick"),t=n.firstChild,e=s=>{const o=n.getBoundingClientRect();let r=(s.clientX-o.left-64)/50,a=(s.clientY-o.top-64)/50,c=Math.hypot(r,a);c>1&&(r/=c,a/=c),bs.x=r,bs.y=a,t.style.transform=`translate(${r*38}px,${a*38}px)`},i=()=>{bs.x=bs.y=0,bs.id=null,t.style.transform=""};n.onpointerdown=s=>{n.setPointerCapture(s.pointerId),bs.id=s.pointerId,e(s)},n.onpointermove=s=>bs.id===s.pointerId&&e(s),n.onpointerup=n.onpointercancel=i,ye("bA").onpointerdown=()=>{hl(),Vs.on=!1},ye("bD").onpointerdown=Pp}const ZA=520,jA=14,sd="#1b1612",JA="#352c24",QA=[[3,-17,7.2],[0,-53,9.6],[3,-74,6.4]],t4=[[0,-53,1.5],[3,-17,1.1],[3,-73.5,1.1],[-.6,1.2,.7]];function e4(){const n=fc-.07,t=n/2;for(const{x:e,z:i,c:s,k:o}of J2){const r=Cn("floor",i,p(e,0,i));if(o<.3){r(P(n,.05,n,.01),sd,p(0,-.09,0));for(const a of[-1,1])r(P(.16,.12,n,.02),_.k2,p(a*(t-.08),-.04,0)),r(P(n,.12,.16,.02),_.k2,p(0,-.04,a*(t-.08)));for(let a=-3;a<=3;a++)r(P(.1,.08,n-.2,.01),_.k3,p(a*.27,-.04,0))}else{const a=q(-.4,.4),c=$e([0,Math.PI/2]);for(const[l,u]of[[-t,a-.05],[a+.05,t]])r(P(u-l,.12,n,.03),s,p(0,-.08+q(-.03,.02),0,0,c).multiply(p((l+u)/2,0,0,q(-.03,.03),q(-.04,.04),q(-.03,.03))))}}}function n4(){for(let n=0,t=0;n<900&&t<jA;n++){const e=q(-11,13),i=q(-80,9),s=He(e,i);if(s>-.6||s<-4&&on()<.7)continue;t++;const o=q(.4,1.1)*(s<-4?.7:1),r=new ba(o,13),a=r.attributes.position;for(let c=1;c<a.count-1;c++)a.setXY(c,a.getX(c)*q(.6,1.1),a.getY(c)*q(.6,1.1));a.setXY(a.count-1,a.getX(1),a.getY(1)),ke("oil",i,L(r,JA,p(e,.045,i,-Math.PI/2,0,q(0,6))))}}function i4(){for(const[n,t,e]of t4){ke("floor",t,L(new tt(e,e,.05,20),sd,p(n,.02,t))),ke("floor",t,L(op(e+.18,e-.04,.1,10),_.k2,p(n,.03,t,Math.PI/2)));for(let i=-e+.2;i<e-.1;i+=.24){const s=2*Math.sqrt(e*e-i*i)-.08;ke("floor",t,L(P(.1,.07,s,.01),_.k3,p(n+i,.035,t)))}}for(const[n,t,e]of QA){const i=Math.round(e*6.283/1.5);for(let s=0;s<i;s++){const o=s/i*6.283,r=n+Math.cos(o)*e,a=t+Math.sin(o)*e;if(He(r,a)<-1.6||on()<.3)continue;const c=p(r,.012,a,0,-o);ke("floor",a,L(P(.5,.05,1.36,.01),sd,c));for(let l=-2;l<=2;l++)ke("floor",a,L(P(.52,.06,.09,.01),_.k2,c.clone().multiply(p(0,.012,l*.27))))}}}function s4(){const n=[2.3,11],t=[4.6,-9.5],e=Math.hypot(t[0]-n[0],t[1]-n[1]),i=Math.atan2(t[0]-n[0],t[1]-n[1]),s=(o,r,a)=>p(n[0]+(t[0]-n[0])*o/e,a,n[1]+(t[1]-n[1])*o/e,0,i).multiply(p(r,0,0));for(let o=.4;o<e;o+=.95){const r=s(o,q(-.05,.05),.02);on()<.9&&ke("floor",r.elements[14],L(P(2,.07,.3,.02),$e(["#33291f","#3b2d22"]),r.multiply(p(0,0,0,0,q(-.05,.05)))))}for(const o of[-.66,.66])for(let r=1.2;r<e;r+=2.4){const a=r>e-3?.12:0,c=s(r,o,.09+a).multiply(p(0,0,0,-a,a*o));ke("floor",c.elements[14],L(P(.1,.11,2.36,.02),_.k3,c))}}function o4(){for(let n=0;n<ZA;n++){const t=q(-13,15),e=q(-84,13),i=He(t,e);if(i<-1.5||i>.9||on()>(i+1.6)/1.8)continue;const s=on(),o=q(.7,1.3),r=p(t,.06,e,q(-.25,.25),q(0,6.3),q(-.25,.25),o);let a;s<.4?a=P(q(.15,.5),.05,q(.15,.4),.01):s<.6?a=new tt(.09,.09,.09,6):s<.75?a=op(.2,.12,.08,5).rotateX(Math.PI/2):s<.9?a=gn(.07,q(.4,.9),5).rotateX(Math.PI/2):a=At([-.4,0,0],[.4,.06,0],.035),ke("floor",e,L(a,$e([_.k1,_.k2,_.k3,_.r1,_.r2,_.b0]),r))}}function r4(){e4(),n4(),i4(),s4(),o4()}const Df=1.9,j1=.3,a4=.13,c4=.5,Uf=[5,-79.6,2.2];function l4(){const n=[];let[t,e]=fs(14,4,j1);const i=t,s=e;for(let o=0;o<400;o++){const a=He(t+.05,e)-He(t-.05,e),c=He(t,e+.05)-He(t,e-.05),l=Math.hypot(a,c)||1,[u,f]=fs(t+c/l*Df,e-a/l*Df,j1);if(n.push({x:(t+u)/2,z:(e+f)/2,yaw:Math.atan2(u-t,f-e),l:Math.hypot(u-t,f-e),n:[a/l,c/l]}),[t,e]=[u,f],o>5&&Math.hypot(t-i,e-s)<Df*.8)break}return n}function u4(){for(const{x:n,z:t,yaw:e,l:i,n:s}of l4()){const o=Hc(n,t),r=sl(n,t),a="#"+rp(o.tile[0],j2(.1)*1.08);if(Math.hypot(n-Uf[0],t-Uf[1])<Uf[2])continue;const c=on()<.14;if(on()>a4){const l=Cn("floor",t,p(n,0,t,0,e+(c?q(-.12,.12):0),c?q(-.14,.14):0));l(P(.52,.42,i-.06,.07),a,p(0,.03,0)),l(P(.3,.05,.1,.02),"#1c1714",p(0,.245,i*.28))}if(r>.75&&Bc(n*.11+7,t*.11)>c4&&Ie(n+s[0],t+s[1])<2){const u=Cn("tall",t,p(n+s[0]*.55,0,t+s[1]*.55,0,e)),f=$e(o.big);u(P(.2,1.25,i+.04,.03),f,p(0,1.25/2,0),.9),u(P(.36,.14,i+.06,.03),"#51463a",p(0,1.25,0)),u(P(.4,1.25+.25,.26,.05),"#3c332a",p(0,1.25/2,i/2),.9),u(P(.1,1.25*.5,i*.62,.03),f,p(-.12,1.25*.5,0),.6),u(P(.1,1.25*.5,i*.62,.03),f,p(.12,1.25*.5,0),.6)}}}const f4=420,J1=18,h4=.9,d4=9,os=["#87765e","#77664f","#665540","#6f4a34"],p4=[[-7,5,1],[7,-6,.7],[-6,-24,1.1],[11,-13,.8],[-8,-43,1],[6,-45,.7],[-7,-62,1.1],[11,-52,.8],[-5,-77,1],[11,-77,.8]],Nf=(n,t)=>{const e=new ai;e.absarc(0,0,.7,n,t),e.absarc(0,0,.48,t,n,!0);const i=new ci(e,{depth:.2,curveSegments:10,bevelEnabled:!1});return i.translate(0,0,-.1),i},Ur=(n,t)=>(e,i,s)=>L(e,s??t,i?n.clone().multiply(i):n,0,.05),gi={ring:(n,t)=>{const e=Ur(n,t);return[e(Nf(0,6.28)),e(new ve(.24,.16,.2),p(0,-.72,0),_.b0)]},broken:(n,t)=>{const e=q(0,6);return[Ur(n,t)(Nf(e,e+q(3,5)))]},lid:(n,t)=>{const e=Ur(n,t);return[e(Nf(0,6.28)),e(new tt(.5,.5,.06,12),p(0,0,0,Math.PI/2),_.k0),...[-.27,0,.27].map(i=>e(new ve(2*Math.sqrt(.23-i*i),.12,.18),p(0,i,0)))]},torso:(n,t)=>{const e=Ur(n,t);return[e(rn([[.12,.7],[.34,.56],[.34,.1],[.26,-.2],[.44,-.62]],7)),e(P(.62,.12,.54,.02),p(0,-.2,0),_.b0),e(new tt(.07,.08,.3,5),p(0,.8,0),_.k0)]},arm:(n,t)=>{const e=Ur(n,t);return[e(new tt(.08,.1,.85,5),p(0,.4,0)),e(new tt(.06,.08,.8,5),p(.24,-.3,0,0,0,.7),_.k1),e(P(.24,.18,.22,.02),p(.52,-.6,0,0,0,.7),_.b0),e(P(.08,.42,.12,.02),p(.56,-.88,0,0,0,.15)),e(P(.08,.42,.12,.02),p(.78,-.72,0,0,0,1.2))]},leg:(n,t)=>{const e=Ur(n,t);return[e(new tt(.07,.09,1.1,5),p(0,.2,0)),e(new un(.13,5,4),p(0,.75,0),_.b0),e(P(.22,.14,.46,.02),p(0,-.38,.1))]}},e_=["broken","lid","torso","torso","arm","arm","leg"];function m4(n){const t=$e(os),e=(...s)=>n.clone().multiply(Li(...s)),i=[...gi.torso(e(0,.75,0,0,.35,0),t),...gi[on()<.35?"lid":"broken"](e(q(-.15,.15),2.2,-.35,q(-.5,.5),q(.1,.5),q(-.7,.7)),t)];for(const s of[-1,1])on()<.8&&i.push(...gi.leg(e(s*.24,.28,.7,s*.25,-1.45,0),t)),on()<.65&&i.push(...gi.arm(e(s*.52,.75,.05,s>0?0:Math.PI,0,.1,.9),t));return i}function g4(){for(let n=0;n<J1;n++){const[t,e]=fs(n%2?14:-14,9-n/J1*92,q(.9,2.3)),i=Math.max(0,Ie(t,e));He(t,e)<.6||ke("tall",e,...m4(Li(t,i+.12,e,Ve+q(-.8,.8),q(-.1,.3),q(-.2,.2),q(1,1.15))))}}function n_(n,t,e,i,s=1){const r=n==="ring"||n==="broken"||n==="lid"?Li(t,e,i,Ve+q(-.9,.9),q(.35,1.25),q(-.6,.6),s):Li(t,e,i,q(0,6.3),q(-1.4,1.4),q(-1.4,1.4),s);ke("tall",i,...gi[n](r,$e(os)))}function v4(){for(let n=0;n<f4;n++){const t=q(-19,21),e=q(-90,14),i=He(t,e);i<h4||i>d4||on()>Y(.42,.16,sl(t,e))||n_($e(e_),t,Ie(t,e)+q(.35,.85),e,q(.95,1.25))}}function _4(){for(const[n,t,e]of p4){const[i,s]=fs(n,t,1.9*e+.5);for(let o=0;o<15*e;o++){const r=q(0,6.3),a=Math.sqrt(on())*1.7*e,c=(1-a/(1.7*e))*1.7*e*(.5+.5*sl(i,s)),l=i+Math.cos(r)*a,u=s+Math.sin(r)*a;n_($e(e_),l,Math.max(0,Ie(l,u))+.3+c*q(.6,1),u,q(1,1.2))}}}const Vr={x:-9.5,z:-19.5,h:13,tip:[-8.6,12,-31.5]};function Ff(n,t,e,i,s,o){const r=[t,e].map(x=>[x[0],x[1],x[2]]),a=[0,1,2].map(x=>r[1][x]-r[0][x]),c=Math.hypot(...a),l=Math.abs(a[1])<c*.5,u=l?[-a[2]/Math.hypot(a[0],a[2]),0,a[0]/Math.hypot(a[0],a[2])]:[1,0,0],f=l?[0,1,0]:[0,0,1],h=(x,g,m)=>[0,1,2].map(S=>r[0][S]+a[S]*x+(u[S]*g+f[S]*m)*i),d=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],v=Math.round(c/s);for(let x=0;x<4;x++){ke("tall",n,L(At(h(0,...d[x]),h(1,...d[x]),.12),o));for(let g=0;g<v;g++){const m=d[(x+1)%4],S=g%2?[d[x],m]:[m,d[x]];ke("tall",n,L(At(h(g/v,...S[0]),h((g+1)/v,...S[1]),.055),_.k1))}}}function x4(){const{x:n,z:t,h:e,tip:i}=Vr,s=Ie(n,t)-.5,o=[n,e-1,t],r=[i[0]-n,i[2]-t],a=Math.hypot(...r),c=[n-r[0]/a*6,e-.8,t-r[1]/a*6],l=Math.atan2(r[0],r[1]);ke("tall",t,L(P(4,1.4,4,.12),_.k2,p(n,s+.4,t,0,l),s+2));const u=Cn("tall",t,p(n,s,t,0,l));u(P(4.4,.3,4.4,.06),_.k1,p(0,.1,0)),u(P(2.6,.3,2.6,.06),_.r0,p(0,1.2,0)),Sp(u,null,1.65,1.15,8,.12),yp(u,p(0,1.2,.95),e-s-2.6),Ff(t,[n,s,t],o,1.7,1.7,_.r1),Ff(t,o,i,1.2,1.5,_.r1),Ff(t,o,c,1.2,1.5,_.r0);const f=Cn("tall",t,p(n,e-1,t,0,l));f(P(2.6,2.1,2.8,.12),_.k3,p(.2,1.4,0)),f(P(2.8,.25,3.2,.05),_.r0,p(.2,2.6,0)),f(P(2,.9,.1,.02),"#15110d",p(.2,1.6,1.42));for(const d of[-.5,.5])f(P(.1,.9,.16,.02),_.r0,p(.2+d,1.6,1.46));f(P(3.4,.16,4,.04),_.k1,p(.2,.32,.2)),Pa(f,p(.2,.4,.2),[[1.6,0,-1.9],[1.6,0,1.9],[-1.6,0,1.9],[-1.6,0,-1.9]]),f(P(2.2,2,1.8,.1),_.k1,p(0,-.5,-5.6));for(const d of[-.7,0,.7])f(P(.2,2.1,1.95,.04),_.k2,p(d,-.5,-5.6));f(P(2.4,.2,2,.04),_.r0,p(0,.5,-5.6));const h=[n,e+4.2,t];ke("tall",t,L(At(o,h,.16),_.k2));for(const d of[.55,.95])ke("tall",t,L(At(h,[n+r[0]*d,e-.6,t+r[1]*d],.045),_.k0));ke("tall",t,L(At(h,c,.045),_.k0))}const Cu={from:[17,6,-41.5],to:[2.4,3,-35.2],w:1.9},od={x:-13.2,z:-61,yaw:1.05};let U0;const i_=new In({color:"#ff8a2e"});function M4(){const[n,t]=fs(9,1,2.1),e=Cn("tall",t,Li(n,Math.max(0,Ie(n,t))+.95,t,.5,0,1.15));e(P(2.2,.14,3.2,.03),_.k2,p(0,-.6,0));for(const i of[-1,1]){e(P(.14,1.3,3.2,.03),_.r1,p(i*1.1,0,0,0,0,-i*.14)),e(P(2.2,1.3,.14,.03),_.r0,p(0,0,i*1.55));for(const s of[-1,1])e(new tt(.42,.42,.16,10),_.k0,p(i*.75,-.9,s,0,0,Math.PI/2))}for(let i=0;i<9;i++){const s=n-.8-on()*1.4,o=t+q(-1.4,1.8);ke("tall",o,...gi[$e(["ring","broken","lid","torso"])](Li(s,Math.max(0,Ie(s,o))+q(.2,.7),o,q(-.6,1),q(.6,1.4)),$e(os)))}}function y4(){const{from:n,to:t,w:e}=Cu,i=t[0]-n[0],s=t[2]-n[2],o=Math.hypot(i,s),r=[-s/o,i/o],a=(x,g,m=0)=>[n[0]+i*x+r[0]*g,n[1]+(t[1]-n[1])*x+m,n[2]+s*x+r[1]*g],c=(n[2]+t[2])/2,l=Math.atan2(i,s),u=Math.atan2(t[1]-n[1],o),f=Math.hypot(o,t[1]-n[1]),h=a(.5,0);ke("tall",c,L(P(e-.2,.14,f,.03),"#211b15",Li(...h,l,u)));for(const x of[-1,1]){ke("tall",c,L(P(.2,.46,f+.4,.04),_.r1,Li(...a(.5,x*e/2,.04),l,u)));for(let g=.06;g<1;g+=.29){const m=a(g,x*e/2,-.1),S=a(g,x*e*.75);if(S[1]=Ie(S[0],S[2])-.3,ke("tall",c,L(At(S,m,.13),_.k2)),x>0){const w=a(g,-e*.75*x/1);w[1]=S[1]+.8,ke("tall",c,L(At(w,m,.06),_.k1))}}}for(let x=.02;x<1;x+=.09)ke("tall",c,L(At(a(x,-e/2,-.16),a(x,e/2,-.16),.13,6),_.k3));Pa((x,g,m)=>ke("tall",c,L(x,g,m)),null,[.08,.28,.48,.68,.88].map(x=>a(x,e/2+.05,.22)),_.k3);const d=Cn("tall",c,p(...a(.72,e/2+.75,-.3),0,l));d(P(.9,.8,1.5,.08),_.r0,p(0,0,0));for(let x=-2;x<=2;x++)d(P(.96,.7,.08,.02),_.k1,p(0,0,x*.26));d(new tt(.3,.3,.5,10),_.b0,p(0,0,.95,Math.PI/2));const v=Cn("tall",c,p(t[0]-.5,0,t[2]+.1,0,l));for(const x of[-1,1])v(P(.14,2.5,1.9,.03),_.k3,p(x*1.05,1.15,0,0,0,-x*.12),1.6),v(P(2.1,2.3,.14,.03),_.k2,p(0,1.05,x*.9),1.6);v(P(2.5,.18,.18,.03),_.b0,p(0,2.2,1))}function S4(){const{x:n,z:t,yaw:e}=od,i=Ie(n,t)-.4,s=p(n,i,t,0,e),o=Cn("tall",t,s);o(rn([[3.7,0],[3.7,.8],[3.1,1.1],[3.4,3.2],[2.9,5.6],[1.6,7.6],[1.35,10.5],[1.7,10.7],[1.7,11.5],[1.2,11.5],[1.1,9.5]],12),_.r1,null,i+3);for(const[c,l]of[[3.5,2.4],[3.25,4.4],[2.05,7]])o(rn([[c-.2,-.16],[c+.12,-.16],[c+.12,.16],[c-.2,.16]],12),_.k1,p(0,l,0));for(const[c,l]of[[3.62,2.4],[3.37,4.4]])Sp(o,null,c,l,24,.09);o(new tt(4.1,4.1,.16,16),_.k2,p(0,5,0)),o(new tt(4.2,4.2,.1,16),_.k1,p(0,4.88,0));for(let c=0;c<8;c++){const l=.39+c*.785;o(At([Math.sin(l)*3.2,3.9,Math.cos(l)*3.2],[Math.sin(l)*4,4.85,Math.cos(l)*4],.1),_.k1)}Pa(o,null,QE(4,5.06,14,.62,6.1)),yp(o,p(Math.sin(.4)*4.12,.6,Math.cos(.4)*4.12,0,.4),5.2);for(const c of[-.9,.95,2.4]){const l=p(0,6.5,0,0,c);o(new tt(.42,.5,1.2,10),_.k2,l.clone().multiply(p(0,0,2.6,.9))),o(new tt(.56,.56,.16,10),_.b0,l.clone().multiply(p(0,.36,3.05,.9)))}o(P(2.5,.4,1,.06),_.k1,p(0,3,3.1));for(const c of[-1,1])o(P(.42,2.7,1,.06),_.k1,p(c*1.15,1.7,3.1));cr(o,null,[-1.05,3,3.62],[1.05,3,3.62],5,.09);for(const c of[-1,1])cr(o,null,[c*1.15,.8,3.62],[c*1.15,2.6,3.62],4,.08);o(P(3,.24,1.3,.05),_.r0,p(0,3.3,3.15,.15)),o(P(2.2,.5,2.4,.06),_.k2,p(0,.4,3.7,.1));for(const c of[-.5,0,.5])o(P(.13,2.4,.13,.02),_.k0,p(c,1.8,3.62));U0=new me(new _n(1.95,2),i_),U0.position.set(0,1.8,3.43);const r=new Qt;r.applyMatrix4(s),r.add(U0),Mt.add(r);for(let c=0;c<9;c++)o(P(q(.7,1.4),.22,q(.6,1.2),.06),c%3?_.k0:"#8a3f16",p(q(-.8,.8),.45-c*.03,4.6+c*.2,.05,q(0,3),.05));const a=(c,l,u,f)=>ke("tall",t,L(At(c,l,u,9),f));a([n,i+8.6,t],[n+1.5,i+9.4,t-4],.62,_.b0),a([n+1.5,i+9.4,t-4],[n+3.8,i+7.4,t-8],.62,_.r0);for(const[c,l]of[[-2.9,.4],[2.9,.2],[-2.2,-2]])o(gn(.26,6,7),_.k3,p(c,3,l))}function w4(){const t=[Ls(()=>{}),Ls(()=>{})],e=(o,r)=>J5(t[o<4?0:1],-67.3,r),i=[[-.95,.42,_.k3],[0,.56,_.r1],[.98,.34,_.b0]],s=(o,r)=>{const a=Ie(o,-67.3)-.4;for(const c of[-1,1])e(o,L(At([o-.7,a,-67.3+c*1.9],[o,r,-67.3+c],.17),_.k2)),e(o,L(At([o+.7,a,-67.3+c*1.9],[o,r,-67.3+c],.17),_.k2));e(o,L(At([o,(a+r)/2,-67.3-1.5],[o,r-.4,-67.3+1.2],.08),_.k1)),e(o,L(P(.5,.35,3.4,.05),_.r0,p(o,r,-67.3)))};s(-18,6.4),s(-10.2,6.4),s(19,6.4);for(const[o,r,a]of i){const c=q(-7.6,-6),l=6.55+r;e(-30,L(At([-30,l,-67.3+o],[c,l-.15,-67.3+o],r,9),a)),e(c,L(At([c,l-.15,-67.3+o],[c+.7,l-1.5,-67.3+o+q(-.3,.3)],r,9,r*.8),a));for(let f=-28;f<c-1;f+=3.4)e(f,L(At([f,l,-67.3+o],[f+.3,l,-67.3+o],r*1.2,9),_.k1));const u=[q(9.6,11.5),0,-67.3+o*1.5+q(-.5,.5)];u[1]=Math.max(0,Ie(u[0],u[2]))+r*.7,e(34,L(At([34,l,-67.3+o],[18.4,l,-67.3+o],r,9),a)),e(18.4,L(At([18.4,l,-67.3+o],u,r,9),a));for(const f of[.3,.62,.93]){const h=v=>18.4+(u[0]-18.4)*v,d=v=>[h(v),l+(u[1]-l)*v,-67.3+o+(u[2]- -67.3-o)*v];e(18,L(At(d(f),d(f+.03),r*1.2,9),_.k1))}}}function b4(){Ls(M4),Ls(x4),Cu.thing=Ls(y4),od.thing=Ls(S4),si(U0,od.thing),w4()}const E4=[[-9,-4,3],[13,-20,2.6],[-9,-40,2.6],[12,-58,2.6],[12,-78,2.4]],T4=1.3,A4=[[-7,2],[8,-12],[-6,-29],[3,-44],[-9,-57],[10,-50],[-3,-70],[11,-71]],s_=3.4,R4=26,C4=[[-6,-9.5,1.7,4.6],[8,-45,1.7,5],[-6,-80,1.6,5]],rd=6,P4=.045,L4=new Lt("#d8480e"),o_=[],r_=[],a_=[];let mo,Nr=1,ad=0,Q1=0;const I4=(n,t,e,i)=>{const s=Et(n,kc);return s.position.set(t,e,i),Mt.add(s),si(s),s};function D4(){const n=[L(new tt(.26,.26,.4,8),_.b0,p(0,0,0,Math.PI/2))];for(let e=0;e<4;e++)n.push(L(P(.8,1.05,.07,.02),_.b0,p(0,0,0,0,0,e*1.5708).multiply(p(0,.72,0,0,.5))));const t=Et(n,kc).geometry;for(const[e,i,s]of E4){const[o,r]=fs(e,i,s),a=Li(o,Ie(o,r)+1.5,r,Ve+q(-.4,.4),.6),c=Ls(()=>{const f=Cn("tall",r,a);for(const h of[-1,1])f(P(.3,3.3,1,.05),_.k3,p(h*1.5,0,0)),f(P(2.8,.3,1,.05),_.k3,p(0,h*1.5,0));f(new ve(2.8,2.8,.1),"#15110d",p(0,0,-.44)),f(P(2.9,.07,.07,.01),_.k1,p(0,.5,.42)),f(P(2.9,.07,.07,.01),_.k1,p(0,-.5,.42)),f(P(2.4,1.6,.8,.08),_.k2,p(0,-1.5,-.5))}),l=new me(t,kc);l.receiveShadow=!0;const u=new Qt;u.applyMatrix4(a),u.add(l),Mt.add(u),si(u,c),o_.push(l)}}function tg(n,t,e,i,s=[]){const o=[];for(let a=0;a*.3<i;a++)o.push(L(new Qe(.15,.045,3,6),_.k1,p(0,-a*.3-.15,0,0,a%2*1.57,0,F(.75,1.25,1))));o.push(L(new Qe(.28,.08,4,8,4.4),_.b0,p(0,-i-.3,0,0,0,-2.4)));const r=I4([...o,...s],n,t,e);r_.push({m:r,ph:n*1.7,w:1.9/Math.sqrt(i)})}function U4(){const[n,t,e]=Vr.tip,i=.9,s=Vr.x+(n-Vr.x)*i,o=Vr.z+(e-Vr.z)*i;tg(s,t-.4,o,5.4,[...gi.torso(p(0,-7,0,.2,.4,.25,1.3),os[0]),...gi.arm(p(.55,-7.4,0,0,.4,.2,1.2),os[1]),...gi.broken(Li(-.1,-5.6,.1,.5,.3,0,1.2),os[0])]);for(const[r,a,c,l]of C4){const[u,f]=fs(r,a,c),h=Math.max(0,Ie(u,f));Ls(()=>{for(let d=0;d<3;d++){const v=d*2.094+.4;ke("tall",f,L(At([u+Math.cos(v)*1.3,h-.4,f+Math.sin(v)*1.3],[u,h+l,f],.1),_.k3))}}),tg(u,h+l-.1,f,l*.5,gi[$e(["ring","lid"])](Li(0,-l*.5-1.1,0,Ve,.2),$e(os)))}}function N4(){for(const[n,t]of A4){const[e,i]=fs(n,t,.7),[s,o]=fs(n,t,2.6),r=Math.max(0,Ie(e,i));Ls(()=>{ke("tall",i,L(At([s,r+.5,o],[e,r+.5,i],.24,7),_.k3)),ke("tall",i,L(At([e,r+.4,i],[e,r+1.2,i],.24,7),_.k3)),ke("tall",i,L(At([e,r+1.1,i],[e,r+1.3,i],.34,7),_.b0))}),a_.push({p:F(e,r+1.35,i),t:q(0,s_)})}}function F4(){const n=p(0,0,0),t=Et([...gi.torso(p(0,.42,-.3,1.45,0,0),os[0]),...gi.lid(p(0,.2,.95,-Math.PI/2+.25,0,0),os[1]),...gi.arm(n.clone().multiply(p(.55,.3,-.2,1.4,0,.3)),os[2])]).geometry;mo=new Wi(t,kc,rd),mo.castShadow=mo.receiveShadow=!0,mo.frustumCulled=!1,Mt.add(mo),si(mo,Cu.thing)}function c_(){const{from:n,to:t}=Cu,e=Math.atan2(t[0]-n[0],t[2]-n[2]),i=Math.atan2(t[1]-n[1],Math.hypot(t[0]-n[0],t[2]-n[2]));for(let s=0;s<rd;s++){const o=(ad+s/rd)%1,r=Math.max(0,o-.95)/.05;mo.setMatrixAt(s,Li(n[0]+(t[0]-n[0])*o-r*.4,n[1]+(t[1]-n[1])*o+.08-r*r*2.6,n[2]+(t[2]-n[2])*o,e+Math.sin(s*7)*.35,i-r*.8))}mo.instanceMatrix.needsUpdate=!0}function O4(){D4(),U4(),N4(),F4(),c_()}function z4(n){Nr=we(Nr,I.halt?0:1,.9,n),Q1+=n*T4*Nr,o_.forEach((e,i)=>e.rotation.z=-Q1*(1+i*.13)-i);const t=ar?.015:.05+(I.wind||0)*.2;for(const e of r_)e.m.rotation.z=Math.sin(I.time*e.w+e.ph)*t+(I.wind||0)*.12,e.m.rotation.x=Math.sin(I.time*e.w*.8+e.ph*2)*t*.6;Nr>.01&&(ad=(ad+n*P4*Nr)%1,c_()),i_.color.copy(L4).multiplyScalar((1.15+.3*Math.sin(I.time*1.7)+.12*Math.sin(I.time*7.3))*(.12+.88*Nr));for(const e of a_)e.t-=n,!(e.t>0)&&(e.t=.16,!I.halt&&I.mode!=="open"&&e.p.distanceTo(M.p)<R4&&Le.emit({p:e.p.clone(),v:F(.5,2.4,.2),l:1.5,s0:.25,s1:1.5,a:.3,dr:.8}),(e.n=(e.n||0)+1)%6===0&&(e.t=s_))}const eg=24,k4="#35463f",B4=1.15,H4=5,mi=[[0,5],[0,-2],[3,-16],[-3,-28],[-3,-41],[0,-53],[1.6,-64.6],[3,-74],[5,-78.4]],V4=[[-5,-4.5],[7.5,-9],[-4,-20],[2.5,-27],[-8,-42],[4.5,-44],[6.5,-62],[-3,-68],[9.5,-69],[9,-79]],G4=[-2.4,-9.6,-13,-21.2,-24.8,-43.4,-46.6,-60,-62.4,-67,-69.6],W4=[-28.7,-34.25,-39.8],ng=5.2,ig=1.5,X4=1.25,Pc=mi.map(()=>0);for(let n=1;n<mi.length;n++)Pc[n]=Pc[n-1]+Math.hypot(mi[n][0]-mi[n-1][0],mi[n][1]-mi[n-1][1]);function ts(n,t){let e=1e9,i=0;for(let s=1;s<mi.length;s++){const[o,r]=mi[s-1],a=mi[s][0]-o,c=mi[s][1]-r,l=Math.min(1,Math.max(0,((n-o)*a+(t-r)*c)/(a*a+c*c))),u=Math.hypot(n-o-a*l,t-r-c*l);u<e&&([e,i]=[u,Pc[s-1]+(Pc[s]-Pc[s-1])*l])}return i}const q4=n=>{const t=mi.findIndex((o,r)=>r&&o[1]<=n),[e,i]=[mi[t-1],mi[t]],s=(n-e[1])/(i[1]-e[1]);return{x:e[0]+(i[0]-e[0])*s,yaw:Math.atan2(i[0]-e[0],i[1]-e[1])}},N0=Vn({roughness:.7,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-4});{const n=N0.onBeforeCompile;N0.onBeforeCompile=t=>{n(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float lit;varying float vLit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLit=lit;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vLit;uniform vec3 uGuide;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=uGuide*vLit;`),t.uniforms.uGuide={value:new Lt(Rp)}},N0.customProgramCacheKey=()=>"guide"}const l_=[];function a0(n,t){const e=Ba(n),i=new Y0(new Float32Array(t.length),1);e.setAttribute("lit",i);const s=new Wi(e,N0,t.length);t.forEach((o,r)=>s.setMatrixAt(r,o.m)),s.receiveShadow=!0,s.frustumCulled=!1,Mt.add(s),l_.push({list:t,lit:i})}const ro=(n,t)=>L(n,k4,t,0,.03);function $4(){const n=[],t=[],e=[],i=[];for(const[o,r]of V4){const[a,c]=fs(o,r,.62),l=p(a,0,c,0,Ve),u=Cn("tall",c,l);u(P(.42,.3,.42,.05),_.k1,p(0,.12,0)),u(At([0,0,0],[0,2.5,0],.07,6),_.k2),u(At([-.1,2.35,0],[.62,2.45,0],.045,5),_.k2),u(P(.38,.07,.38,.02),_.k1,p(.5,2.28,0)),u(P(.34,.06,.34,.02),_.k1,p(.5,1.82,0)),n.push({m:l,t:ts(a,c),kind:"way"})}a0([ro(P(.24,.4,.24,.04),p(.5,2.05,0)),ro(P(.2,.12,.2,.02),p(0,1.72,0)),ro(P(.24,.62,.04,.01),p(-.13,1.36,.09,.1,0,-.2)),ro(P(.18,.42,.04,.01),p(.07,1.48,.11,.16,0,.14))],n);for(const o of G4){const{x:r,yaw:a}=q4(o);t.push({m:p(r,.05,o,0,a),t:ts(r,o),kind:"arrow"})}a0([-1,1].map(o=>ro(P(.46,.02,1.7,.005),p(o*.48,0,0,0,-o*.8))),t);for(const o of W4)e.push({m:p(-3,.05,o),t:ts(-3,o),kind:"pad"});a0([-1,1].flatMap(o=>[-1,1].flatMap(r=>[ro(P(1.1,.02,.17,.005),p(o*(ng/2-.55),0,r*ig/2)),ro(P(.17,.02,.5,.005),p(o*ng/2-o*.08,0,r*(ig/2-.25)))])),e),Au.forEach((o,r)=>{for(const a of[-1,1])i.push({m:p(-3+a*4.6,5.3,o.z+.98),t:ts(-3,o.z),kind:"press",i:r})});const s=p(1.55,0,-64.6,0,-.14);for(let o=0;o<3;o++)i.push({m:s.clone().multiply(p((o-1)*1.5,5.32,.62)),kind:"gate",i:o});i.push({m:p(Tn.x-1.5,2.62,Tn.z+.35),kind:"valve"}),a0([ro(P(.42,.42,.24,.09))],i)}function Y4(){var n;return qc()?ts(5,-78.4):I.got>=3?ts(3,-74):Qo.length?Math.min(...Qo.map(t=>ts(t.p.x,t.p.z))):(n=xn[0])!=null&&n.alive?ts(xn[0].p.x,xn[0].p.z):ts(0,-53)}const K4=n=>(I.time+Au[n].ph)%3.5;function Z4(n,t,e){if(I.mode!=="play"&&I.mode!=="wake")return 0;const i=ar?.8:.8+.2*Math.sin(I.time*3.2-(n.t??0)*.55);if(n.kind==="way"||n.kind==="arrow"){const o=n.t-t;return e<t-2?n.kind==="way"&&o<1&&n.t>e-1?i:0:o>-1.5&&n.t<e+1?i*_t(eg,eg*.6,o):0}const s=e>n.t-1&&Math.abs(n.t-t)<14;return n.kind==="pad"?s&&n.t>t-1.6?.75:0:n.kind==="press"?s&&K4(n.i)<X4&&!I.halt?1.3:0:n.kind==="gate"?I.got>n.i&&M.p.z>-67?1.2:0:qc()?i*1.3:0}function j4(n){const t=ts(M.p.x,M.p.z),e=Y4();for(const{list:i,lit:s}of l_)i.forEach((o,r)=>s.array[r]=we(s.array[r],Z4(o,t,e)*B4,H4,n)),s.needsUpdate=!0}const J4=.9,cd=[{z:-9,mul:[1.05,.97,.9],low:[.012,0,-.004],sat:1.04},{z:-26,mul:[.95,1.02,1],low:[-.012,.002,.006],sat:.8},{z:-44,mul:[1.02,.9,.86],low:[.022,-.004,-.004],sat:1.06},{z:-64,mul:[1,.96,.95],low:[.03,.006,-.012],sat:.96},{z:-999,mul:[1,1,1],low:[0,0,0],sat:1}],Q4=cd[cd.length-1],Ms={mul:[1,1,1],low:[0,0,0],sat:1};let sg=!0;function tR(n){const t=I.mode==="open"||I.mode==="sky",e=t?Q4:cd.find(s=>M.p.z>s.z),i=(s,o)=>sg?o:we(s,o,t?3:J4,n);for(let s=0;s<3;s++)Ms.mul[s]=i(Ms.mul[s],e.mul[s]),Ms.low[s]=i(Ms.low[s],e.low[s]);Ms.sat=i(Ms.sat,e.sat),sg=!1,Hs.uniforms.mul.value.fromArray(Ms.mul),Hs.uniforms.low.value.fromArray(Ms.low),Hs.uniforms.sat.value=Ms.sat}const ao={x0:-34,x1:40,z0:-111,z1:33},c0={x0:-78,x1:74,z0:-170,z1:66},co=4,eR=620,Lp=[{r:175,n:46,h:[16,44],dark:.66},{r:235,n:54,h:[32,78],dark:.82}],nR=150,u_=Lp.map(()=>new In({fog:!1})),iR=new In({color:"#c98534",fog:!1});function sR(){const n=[],t=(s,o)=>Ie(s,o)-(s>ao.x0&&s<ao.x1&&o>ao.z0&&o<ao.z1?1.2:.05);for(let s=c0.x0;s<c0.x1;s+=co)for(let o=c0.z0;o<c0.z1;o+=co){if(s>ao.x0&&s+co<ao.x1&&o>ao.z0&&o+co<ao.z1)continue;const r=(a,c)=>[s+a*co,t(s+a*co,o+c*co),o+c*co];n.push(...r(0,0),...r(0,1),...r(1,0),...r(1,0),...r(0,1),...r(1,1))}const e=new Ge;e.setAttribute("position",new te(n,3)),e.setAttribute("uv",new te(new Float32Array(n.length/3*2),2));const i=Et([L(e,"#372e27")]);i.castShadow=!1,Mt.add(i)}function oR(){var t;const n={};for(let e=0,i=0;e<9e3&&i<eR;e++){const s=q(-56,44),o=q(-128,32);if(He(s,o)<11||s>-21&&s<23&&o>-97&&o<19&&He(s,o)<12)continue;i++;const r=on(),a=q(1.6,3),c=r<.4?P(q(.7,1.7),q(.4,1.2),q(.6,1.5),.07):r<.6?P(q(1,2.4),.1,q(.8,1.7),.03):r<.78?gn(q(.2,.42),q(1.4,3.4),6):r<.9?Z2(q(1.6,3.6)):aa(.55,1.2),l=p(s,Ie(s,o)+q(0,.5)*a,o,q(-.7,.7),q(0,6.3),q(-.7,.7),a);(n[t=`${s<-20?"l":"r"}${Math.floor(o/40)}`]??(n[t]=[])).push(L(c,$e(["#2e2722","#3a312a","#443a31","#4a3024"]),l))}for(const e in n){const i=Et(n[e],Ha);i.castShadow=!1,Mt.add(i)}}function rR(){const n=[];Lp.forEach(({r:i,n:s,h:o,dark:r},a)=>{const c=[];for(let u=0;u<s;u++){const f=-Math.PI*(u/(s-1))+q(-.02,.02),h=Math.cos(f)*i,d=-60+Math.sin(f)*i,v=on(),x=q(...o)*(v<.3?1.25:1),g=q(8,17),m=p(h,x/2-6,d,0,-f+Math.PI/2);if(v<.3)c.push(L(new tt(g*.13,g*.2,x,7),"#fff",m,0,0)),c.push(L(new tt(g*.17,g*.17,2,7),"#fff",p(h,x-7,d),0,0));else if(c.push(L(new ve(g,x,8),"#fff",m,0,0)),v<.6?c.push(L(new ve(g*.5,x*.3,6),"#fff",p(h,x-5,d,0,-f+Math.PI/2),0,0)):v<.8&&c.push(L(new tt(0,g*.6,x*.2,4),"#fff",p(h,x*1.1-6,d,0,.8-f),0,0)),a===0)for(let S=0;S<6;S++)n.push([h,d,f,q(-g*.38,g*.38),q(x*.35,x*.9)-6])}const l=Et(c,u_[a]);l.castShadow=l.receiveShadow=!1,l.renderOrder=-9+(1-a),l.userData.dark=r,Mt.add(l)});const t=new Wi(new _n(.7,1),iR,Math.min(nR,n.length)),e=new cn;for(let i=0;i<t.count;i++){const[s,o,r,a,c]=n[Math.floor(i*n.length/t.count)];e.position.set(s-Math.sin(r)*a-Math.cos(r)*4.3,c,o+Math.cos(r)*a-Math.sin(r)*4.3),e.rotation.y=-r-Math.PI/2,e.updateMatrix(),t.setMatrixAt(i,e.matrix)}t.frustumCulled=!1,Mt.add(t)}function aR(){sR(),oR(),rR()}function cR(){Lp.forEach((n,t)=>u_[t].color.copy(Mt.fog.color).multiplyScalar(n.dark))}const lR=-360495207;function uR(){x5(lR),r4(),u4(),g4(),v4(),_4(),b4(),O4(),$4(),Q5(),aR()}function fR(n){z4(n),j4(n),tR(n),cR()}const hR=2,f_=[3,4,6],dR=6,pR=n=>{const t=oe.stacks[f_.indexOf(n)];return 1-_t(t,t+hR,I.cin)};function mR(n){for(const t of f_){const e=lp[t],i=pR(t);i<.04||Math.random()>n*dR*(.5+i*.5)||Le.emit({p:F(e[0],Ie(e[0],e[1])+e[3],e[1]),v:F(.7,1.6+2.4*i,.2).add(Ke(.35*i)),l:12,s0:.4+2*i,s1:1+8*i,a:.4+.45*i,c:"#33291f",dr:.1})}}function gR(n){if(I.mode==="sky")return mR(n);for(const t of lp)if(Math.random()<n*2.2&&Math.abs(t[1]-le.position.z)<60){const e=Ie(t[0],t[1])+t[3];Le.emit({p:F(t[0],e,t[1]),v:F(1.2,2.2,.3).add(Ke(.4)),l:5,s0:2,s1:7,a:.32,c:"#75644f",dr:.1})}if(Math.random()<n*2.6){const t=M.p.x+q(-12,12),e=M.p.z+q(-12,8);He(t,e)>-1&&Le.emit({p:F(t,.5,e),v:F(.7,.25,.2),l:6,s0:2,s1:5.5,a:.17,c:"#a8947a",dr:.05})}Math.random()<n*2&&Le.emit({p:F(-8.6,2.2,-7),v:F(.6,2.6,.2),l:2,s0:.3,s1:1.8,a:.3})}const h_=.15,vR=.13,_R=.6,xR=.3,MR=.2,yR=.35,SR=.6,wR=.5,bR=.1;let d_=0,Da=!1;const Ip=n=>{M.heat=Math.min(1,M.heat+n),Da=M.heat>=1,d_=0},ER=()=>Ip(vR),TR=()=>{Ip(h_),M.power=1+yR*M.heat},AR=()=>{Ip(h_),M.burst=M.heat,M.power=1+SR*M.heat,M.heat*=MR,Da=!1};function p_(){M.st="idle",Da&&(Da=!1,M.st="vent",M.t=0,M.combo=0,M.heat=bR,BE())}function RR(n){M.st==="dead"&&(M.heat=0,Da=!1),(d_+=n)>_R&&(M.heat=Se(M.heat-xR*n,0,1)),M.heat<1&&(Da=!1)}const CR=7,PR=26,LR=.12,IR=95,DR=[F(-.2,2.2,-.46),F(.2,2.02,-.46)],Dp=new Qt;Dp.add(Et([L(new tt(.19,.19,.62,9),_.k2,p(0,1.55,-.42,0,0,Math.PI/2)),L(new tt(.215,.215,.07,9),_.b1,p(-.2,1.55,-.42,0,0,Math.PI/2)),L(new tt(.215,.215,.07,9),_.b1,p(.2,1.55,-.42,0,0,Math.PI/2)),L(gn(.06,.6,7),_.k1,p(-.2,1.92,-.46)),L(gn(.06,.42,7),_.k1,p(.2,1.83,-.46)),L(P(.3,.12,.1,.02),_.k0,p(0,1.55,-.62))],_i));Ot.add(Dp);const m_=new In({color:"#000"});for(const n of[1.525,1.575]){const t=new me(new ve(.24,.025,.02),m_);t.position.set(0,n,-.675),Dp.add(t)}let Of=0;const UR=n=>Ot.localToWorld(DR[n].clone()),da=n=>F(-Math.sin(M.yaw)*n,0,-Math.cos(M.yaw)*n),ld=(n,t,e)=>Le.emit({p:UR(n).add(Ke(.05)),v:t,c:"#cf9f66",dr:2,...e});function NR(n,t){an.updateWorldMatrix(!0,!1);const e=EE.clone().applyMatrix4(an.matrixWorld);for(let i=0;i<n;i++){const s=i%2?1:-1,o=F(Math.cos(M.yaw)*s,.35,-Math.sin(M.yaw)*s).multiplyScalar(t*(.4+Math.random()*.8));Le.emit({p:e.clone(),v:o.add(da(t*.35)),l:.3+Math.random()*.3,s0:.16,s1:1.1,a:.6,c:"#e0c7a2",dr:5})}}let Fr=2;function FR(){if(!wo())return;const n=dl[M.combo-1],t=M.t-n.wind;t<0?Fr=0:(Fr===0&&t>.03||Fr===1&&t>n.swing+.05)&&(NR(Fr?8:14,Fr?6:11),Fr++)}function OR(){Ot.updateWorldMatrix(!0,!1);const n=6+Math.round(M.burst*16);for(let t=0;t<n;t++)ld(t%2,da(3+Math.random()*6*M.burst+1).add(Ke(1.2)),{l:.45+Math.random()*.45,s0:.25,s1:1.1+M.burst,a:.55});for(let t=0;t<n;t++)ol.emit({p:M.p.clone().add(da(-1.6)).setY(1.3).add(Ke(.2)),v:da(-6-Math.random()*9).add(Ke(2)),l:.2+Math.random()*.25,s0:.3,s1:.05,a:2.4,c:"#ff9a3c",dr:3})}function zR(n){FR();const t=M.st==="vent";L0.value=we(L0.value,M.heat,t?3.5:CR,n);const e=L0.value;m_.color.setRGB(.05+3*e,.012+1.35*e*e,.003+.4*e*e*e),Ot.updateWorldMatrix(!0,!1);const i=t?IR*Math.max(0,1-M.t/.65):e>LR&&I.mode==="play"?PR*e*e+2:0;for(Of+=i*n;Of>1;Of--){const s=Math.random()<.5?0:1;t?ld(s,da(1.5+Math.random()*2).add(F((s?1:-1)*Math.cos(M.yaw)*3.5,5+Math.random()*4,(s?-1:1)*Math.sin(M.yaw)*3.5)).add(Ke(.8)),{l:.6+Math.random()*.6,s0:.25,s1:2,a:.6}):ld(s,da(.6+e).add(F(0,1.4+e*3,0)).add(Ke(.3)),{l:.5+e*.6,s0:.12+e*.1,s1:.5+e*.9,a:.3+e*.3})}}const dl=[{wind:.07,swing:.09,link:.21,end:.36},{wind:.07,swing:.09,link:.21,end:.36},{wind:.13,swing:.08,link:9,end:.42}],kR=.4,BR=[1,1,2],og=6.5,HR=1.7,VR=1.25,GR=1.1,WR=1.6,rg=24,XR=.02,ag=new K2,qR=new po(F(0,1,0),0);let ud=0,Gr=5,su=!1;const wo=()=>M.st==="atk"&&(M.combo===3||M.rush),g_=()=>La[I.got].reach*(M.combo===3?1.2:1),$R=()=>M.st==="atk"&&M.combo<3&&M.t>dl[M.combo-1].link,cg=(n,t)=>{let e=null,i=n;for(const s of xn)if(s.alive&&s.rise>.8){const o=s.p.distanceTo(M.p);o<i&&(!t||Math.cos(Math.atan2(s.p.x-M.p.x,s.p.z-M.p.z)-M.yaw)>.7)&&(i=o,e=s)}return e&&{e,d:i}};function YR(n){I.atk=0,M.rush=M.st==="dodge",M.combo=M.st==="atk"||ud>0?M.combo%3+1:1,M.st="atk",M.t=0,M.hits.clear(),su=!1,ud=M.combo===3?0:kR;let t;if(Vs.on){ag.setFromCamera(new at(Vs.x/innerWidth*2-1,1-Vs.y/innerHeight*2),le);const e=F();ag.ray.intersectPlane(qR,e)&&(M.yaw=Math.atan2(e.x-M.p.x,e.z-M.p.z)),t=cg(og,!0)}else n!==null&&(M.yaw=n),t=cg(og),t&&(M.yaw=Math.atan2(t.e.p.x-M.p.x,t.e.p.z-M.p.z));Gr=t?Se((t.d-HR*t.e.k)*9,1,22):7,M.rush&&(Gr=Math.max(Gr,t?Math.min(rg,t.d*9):rg)),M.combo===3?(Gr=Math.max(Gr,11),AR()):TR()}function KR(){su=!0,M.v.set(Math.sin(M.yaw),0,Math.cos(M.yaw)).multiplyScalar(Gr),Ce(.2,1.8,wo()?700:1300),wo()&&(Rv(M.combo===3?.6+M.burst*.4:.4),OR())}function ZR(){const n=g_(),t=M.combo===3,e=Math.sin(M.yaw),i=Math.cos(M.yaw);for(const s of xn)if(s.alive&&s.rise>.8&&!M.hits.has(s)){const o=s.p.clone().sub(M.p).setY(0),r=o.length(),a=o.x*e+o.z*i,c=Math.abs(o.x*i-o.z*e),l=r<1.4&&a>-.3,u=s.big?.5:0;r<n+u&&(l||(t?a>0&&c<VR+u:a/r>.1))&&(M.hits.add(s),kv(s,BR[M.combo-1]*La[I.got].dmg*M.power*(M.rush?WR:1),r>0?o.normalize():F(e,0,i),t||M.rush))}!bi.done&&qc()&&!M.hits.has(bi)&&M.p.distanceTo(Tn)<n+GR&&(M.hits.add(bi),Ov(F(Tn.x,2,Tn.z+.9),F(e,0,i),I.got,t,!wo()),$A())}function jR(n){if(M.st!=="atk"){M.st!=="dodge"&&(ud-=n);return}const t=dl[M.combo-1];M.v.multiplyScalar(Math.exp(-(su?9:16)*n)),!su&&M.t>=t.wind&&KR(),M.t>t.wind+XR&&M.t<t.wind+t.swing+.05&&ZR(),M.st==="atk"&&M.t>t.end&&p_()}const pl=40,JR=3.2,v_=new _n(1,1).rotateX(-Math.PI/2),Lc=new Y0(new Float32Array(pl*2).fill(1),2);v_.setAttribute("age",Lc);const Ua=new Wi(v_,new De({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec2 age;varying vec2 p,v;void main(){p=uv-.5;v=age;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p,v;float h(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5);}
     float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){float q=n(p*7.+v.y*40.);float a=smoothstep(1.,.25,length(p)*2.+(q-.5)*.8);
      float hot=smoothstep(.1,0.,v.x)*smoothstep(.55,1.15,a*.8+q*.45);
      gl_FragColor=vec4(mix(vec3(.012,.009,.007),vec3(.34,.06,.008),hot),a*.85*smoothstep(1.,.45,v.x));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`}),pl);Ua.frustumCulled=!1;Ua.renderOrder=3;Mt.add(Ua);const _o=new cn;_o.scale.setScalar(0);_o.updateMatrix();for(let n=0;n<pl;n++)Ua.setMatrixAt(n,_o.matrix);let l0=0;function __(n,t,e){_o.position.set(n.x,.045,n.z),_o.rotation.y=t,_o.scale.set(e,1,e*1.5),_o.updateMatrix(),Ua.setMatrixAt(l0,_o.matrix),Ua.instanceMatrix.needsUpdate=!0,Lc.setXY(l0,0,Math.random()),l0=(l0+1)%pl}function QR(n){for(let t=0;t<pl;t++)Lc.setX(t,Math.min(1,Lc.getX(t)+n/JR));Lc.needsUpdate=!0}const tC=3,eC=.9,x_=1.35,M_=.35,lg=3.6,nC=9,ug=12,iC=2.7,sC=.9,xo=.4,y_=.12,oC=1,xe={e:null,t:0,n:0,atk:0,kick:0,press:null,thr:-1};function rC(n){let t=n.distanceTo(pe.p)<ug?{small:!0}:null,e=t?n.distanceTo(pe.p):ug;for(const i of Au){const s=Math.hypot(n.x-Se(n.x,-5,-1),n.z-i.z);s<e&&(e=s,t={b:i,side:n.z>i.z?1:-1})}return t}function aC(n){const{small:t,b:e,side:i}=xe.press;if(t){const s=n.p.clone().sub(pe.p).setY(0).normalize();return pe.p.clone().addScaledVector(s,.35).addScaledVector(xi,.25)}return F(Se(n.p.x,-5,-1),0,e.z+i*(e.y>3?.7:iC))}function cC(n){xe.e||I.mode!=="play"||M.inv>0||M.st==="dodge"||M.st==="dead"||(Object.assign(xe,{e:n,t:0,n:0,atk:I.atk,kick:0,thr:-1,press:rC(n.p)}),n.st="hold",n.t=0,n.glow=3,n.v.set(0,0,0),M.st="held",M.t=0,M.inv=0,M.v.set(0,0,0),I.shake=Math.max(I.shake,.35),I.slow=.08,fn(.8),Zt(130,.3,.2,"square",70),Un(M.p.clone().setY(1.7),10),la("mash",4))}function fd(n){const t=xe.e;xe.e=null,M.p.y=0,Ot.rotation.z=0,M.st==="held"&&(M.st="idle",M.t=0),t.alive&&t.st==="hold"&&(t.st=n,t.t=0),ll()}function lC(n){const t=M.p.clone().sub(n.p).setY(0).normalize();fd("stagger"),M.inv=eC,M.v.copy(t).multiplyScalar(9),n.v.copy(t).multiplyScalar(-6),I.shake=Math.max(I.shake,.4),I.slow=.08,fn(1.3),Ce(.5,2.4,900),Un(M.p.clone().setY(1.6),24),Sn(n.p.clone().setY(2),6,2.4)}function uC(n,t){const e=aC(n),i=e.clone().sub(n.p).setY(0),s=i.length(),o=x_*n.k;n.yaw=Pi(n.yaw,Math.atan2(i.x,i.z),5,t);const r=Se((s-o)*5,-lg,lg);n.p.x+=Math.sin(n.yaw)*r*t,n.p.z+=Math.cos(n.yaw)*r*t,n.rg.rotation.x+=r*t*2.1,xe.press.small&&M.p.distanceTo(e)<.7&&Vv()}function fC(n){return xe.thr+=n,xe.thr<xo?Y(M_,2.2,_t(0,xo,xe.thr)):Y(2.2,0,Math.min(1,(xe.thr-xo)/y_))}function hC(n){const t=xe.e;if(!t)return;if(M.st!=="held"||!t.alive||t.st!=="hold"||I.mode!=="play")return fd("rest");if(xe.t+=n,I.atk>xe.atk&&I.atk>0&&(xe.n++,xe.kick=1,I.atk=0,I.shake=Math.max(I.shake,.12),fn(1+xe.n*.12),Un(M.p.clone().setY(M.p.y+1.5),6)),xe.atk=I.atk,xe.n>=tC&&xe.thr<xo)return lC(t);xe.kick=we(xe.kick,0,9,n);let e=M_;xe.thr>=0?e=fC(n):xe.press&&xe.t<nC?uC(t,n):xe.t>sC&&(xe.thr=0,Ce(xo,1.8,600),Zt(180,xo,.12,"sawtooth",420));const i=x_*t.k,s=Math.sin(I.time*34)*(.03+xe.kick*.13);j0(t.p,.8*t.k),M.p.set(t.p.x+Math.sin(t.yaw)*i,we(M.p.y,e,xe.thr>=xo?60:14,n),t.p.z+Math.cos(t.yaw)*i),M.v.set(0,0,0),M.yaw=Pi(M.yaw,t.yaw+Math.PI,10,n),Ot.rotation.z=s,Ra.forEach((o,r)=>o.rotation.x=Math.sin(I.time*13+r*Math.PI)*(.3+xe.kick*.6)),t.b.rotation.z=s*.8,t.glow=3+xe.kick*2,t.grip={x:.4+xe.kick*.16,y:(M.p.y+1.35)/t.k,z:1.3,jaw:.1+xe.kick*.3,lean:.12},xe.thr>xo+y_&&(fd("rest"),M.p.y=0,zv(t.p,12,oC),Sn(M.p.clone().setY(.2),12,3),I.shake=Math.max(I.shake,.6),Zt(70,.4,.4,"sine",32))}const S_=n=>n.big?.72:.52,dC=n=>S_(n)-n.t,fg=1.3,pC=["act","hold"];function mC(n,t){if(!n.alive)return;n.t+=t,n.flash=Math.max(0,n.flash-t*14);const e=M.p.clone().sub(n.p).setY(0),i=e.length()||.01,s=n.big?3.6:2.7;if(n.st==="sleep"){n.g.position.set(n.p.x,-3.6*n.k,n.p.z),n.rise=0;return}n.st==="rise"&&(n.rise=Se(n.t/1.1,0,1),Math.random()<.5&&Sn(n.p.clone().setY(.2),1,1.6),n.rise>=1&&(n.st="chase",n.t=0));const o=d=>n.yaw=Pi(n.yaw,Math.atan2(e.x,e.z),d,t);let r=.8,a=0;const c=M.st!=="dead"&&I.mode==="play";if(n.st==="idle")n.yaw+=Math.sin(n.t*.6)*.4*t,c&&i<9&&(n.st="chase",n.t=0,Zt(300,.25,.12,"square",480));else if(n.st==="chase")o(5),a=n.big?4:5,r=1.3,c||(a=0),xe.e&&i<4.5&&(a=0),c&&!xe.e&&i<s*.86&&n.t>.3&&(n.st="wind",n.miss=!1,n.t=0,Zt(220,.5,.1,"sawtooth",620));else if(n.st==="wind"){const d=S_(n);n.t<d*.75&&o(5),r=1.4+n.t/d*5,n.t>d&&(n.st="lunge",n.t=0,n.did=!!n.miss,n.v.set(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(n.big?16:14),Ce(.25,2.4,500))}else n.st==="lunge"?(r=5,!n.did&&n.t<.26&&i<s*.8&&(e.x*Math.sin(n.yaw)+e.z*Math.cos(n.yaw))/i>.35&&(n.did=!0,cC(n)),n.st==="lunge"&&n.t>.3&&(n.st=n.miss?"stagger":"rest",n.miss=!1,n.t=0,n.big&&(I.shake=Math.max(I.shake,.3),Sn(n.p.clone().setY(.2),6,3)))):n.st==="rest"?(r=.4,n.t>(n.big?1:.95)&&(n.st="chase",n.t=0)):n.st==="stun"?(r=.2,n.t>(n.big?.22:.42)&&(n.st="chase",n.t=.1)):n.st==="stagger"?(r=.25+.6*(Math.sin(n.t*40)>0),n.t>fg&&(n.st="chase",n.t=0)):(n.st==="act"||n.st==="hold")&&(r=n.glow);pC.includes(n.st)||(n.grip=null),n.v.multiplyScalar(Math.exp(-6*t)),n.p.addScaledVector(n.v,t),a&&(n.p.x+=Math.sin(n.yaw)*a*t,n.p.z+=Math.cos(n.yaw)*a*t,n.rg.rotation.x+=a*t*2.1),n.rg.rotation.x+=Math.hypot(n.v.x,n.v.z)*t*1.5;for(const d of xn)if(d!==n&&d.alive&&d.rise>.5){const v=n.p.clone().sub(d.p),x=v.length(),g=1.25*(n.k+d.k)*.5*1.4;x<g&&x>0&&n.p.addScaledVector(v.divideScalar(x),(g-x)*.5)}j0(n.p,.8*n.k),n.g.position.set(n.p.x+(n.st==="stun"?Math.sin(I.time*70)*.05:0),-3.6*n.k*(1-_t(0,1,n.rise)),n.p.z),n.g.rotation.y=n.yaw,NT(n,t),ET(n,t);const l=n.st==="wind"?_t(0,.5,n.t):0,u=n.st==="lunge"?1:n.st==="rest"?1-_t(0,.5,n.t):0,f=n.grip,h=n.st==="stagger"?1-_t(.5,fg,n.t):0;n.b.rotation.x=we(n.b.rotation.x,-l*.34+u*.5+(n.st==="stun"?-.35:0)+(a?.08:0)+(f?f.lean:0)-h*.4,16,t),n.b.rotation.z=we(n.b.rotation.z,Math.sin(n.t*9)*.32*h,20,t),n.b.position.y=Math.sin(I.time*9+n.home.x)*.018,n.h.rotation.y=Math.sin(I.time*1.4+n.home.z)*(f?0:.18)+Math.sin(n.t*13)*.5*h;for(const d of n.arms){const v=f?F(d.s*f.x,f.y,f.z):F(d.s*Y(Y(.98,1.55,l),.62,u),Y(Y(1.05,2.1,l),1.3,u),Y(Y(.62,.25,l),1.65,u)),x=f?f.jaw:Math.max(l,n.st==="lunge"?1:0)*.75+h*.5;d.jaws.forEach((S,w)=>S.rotation.y=we(S.rotation.y,(w?1:-1)*x,18,t)),d.h.lerp(v,1-Math.exp(-(u?30:10)*t));const g=F(d.s*.78,1.85,0),m=g.clone().lerp(d.h,.5).add(F(d.s*.3,.12,-.12));qi(d.a,g,m),qi(d.f,m,d.h),d.cl.position.copy(d.h),d.cl.rotation.set(u||f?0:.3-l,-d.s*.25,0)}n.mg.color.copy(n.tint).multiplyScalar(r),n.m.emissive.setRGB(1,.72,.42).multiplyScalar(n.flash*.5),n.mark.material.opacity=l*.4,l&&(n.mark.position.set(n.p.x,.07,n.p.z),n.mark.rotation.z=n.yaw-Math.PI/2,n.mark.scale.setScalar(s+1.1)),n.hp<n.max*.6&&Math.random()<t*9&&Le.emit({p:n.p.clone().add(F(0,2.4*n.k,0)),v:F(.4,1.6,0),l:1.3,s0:.2,s1:1.1,a:.5,c:"#4a4037"})}const gC=38,F0=.3,vC=.4,_C=.08,xC=.7,hd={k:{value:0},t:{value:0}},MC=new tt(.02,.085,1,8,4,!0).rotateX(-Math.PI/2).translate(0,0,-.5),yC=new De({transparent:!0,depthWrite:!1,side:Pe,blending:ri,uniforms:hd,vertexShader:"uniform float t;varying float d;void main(){d=-position.z;vec3 q=position;q.xy=vec2(q.x,q.y)*(1.+.2*sin(t*120.+d*14.));gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:"uniform float k;varying float d;void main(){vec3 c=mix(vec3(1.5,1.25,.95),vec3(1.,.36,.07),smoothstep(0.,.45,d));gl_FragColor=vec4(c*k*smoothstep(1.,.3,d),1.);}"}),SC=[-1,1].map(n=>{const t=new me(MC,yC);return t.position.set(n*.2,.32,-.15),t.renderOrder=8,t.visible=!1,oi.add(t),t}),dd=F(),wC=()=>M.cool<=0,bC=()=>M.st==="dodge"&&M.t>_C;function EC(n){I.dod=0,M.st="dodge",M.t=0,M.cool=vC,n!==null&&(M.yaw=n),M.v.set(Math.sin(M.yaw),0,Math.cos(M.yaw)).multiplyScalar(gC),ER(),Rv(.8);const t=M.p.clone().setY(.2),e=F(-Math.sin(M.yaw),.12,-Math.cos(M.yaw));lr(t,e,16,{sp:22,spread:.4,c:"#ffb066"});for(let i=0;i<7;i++)Sn(t,1,.8,{v:e.clone().multiplyScalar(3+Math.random()*6),c:"#8a7458",s1:1.3,a:.38});LT(dC),__(M.p,M.yaw,1.5),dd.copy(M.p)}function TC(n){const t=M.st==="dodge",e=t?_t(0,.04,M.t)*(1-_t(F0*.6,F0,M.t)):0;hd.t.value=I.time,hd.k.value=e;for(const i of SC)i.visible=e>.01,i.scale.set(1,1,.4+1.7*e);if(t){if(M.v.multiplyScalar(Math.exp(-4.6*n)),M.p.distanceTo(dd)>xC&&(__(M.p,M.yaw,.7+.5*e),dd.copy(M.p)),n>.004){const i=Math.sin(M.yaw),s=Math.cos(M.yaw);for(const o of[-.2,.2])fl({p:F(M.p.x+s*o-i*.7,.2+Math.random()*.25,M.p.z-i*o-s*.7),v:F(-i*7+(Math.random()-.5)*4,Math.random()*2,-s*7+(Math.random()-.5)*4),l:.12+Math.random()*.16,w:.06,c:"#ff9a4a",g:12});Sn(M.p.clone().setY(.2),1,.5,{c:"#5e5042",s0:.25,s1:1,a:.26,l:.45})}M.t>F0&&p_()}}const AC=.95,pd={c:{value:new Lt},k:{value:0}},w_=new tt(AC,.12,1,28,1,!0);w_.translate(0,.5,0);const Cs=new me(w_,new De({transparent:!0,depthWrite:!1,side:Pe,blending:ri,uniforms:pd,vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c*k*(.5-.32*y)*smoothstep(1.,.86,y),1.);}"}));Cs.frustumCulled=!1;Cs.renderOrder=8;Cs.visible=!1;Mt.add(Cs);const RC=F(0,1,0);function CC(n,t,e,i){if(Cs.visible=i>.01,!Cs.visible)return;const s=t.clone().sub(n),o=s.length()||.01;Cs.position.copy(n),Cs.quaternion.setFromUnitVectors(RC,s.divideScalar(o)),Cs.scale.set(1,o+.5,1),pd.c.value.set(e),pd.k.value=i}const Pu="#4c93ff",PC=()=>[qn([[-.5,.36,.3,.32],[-.18,.25,.2,.22],[.3,.37,.3,.28],[.56,.42,.2,.28]],"#33291f"),qn([[.02,.33,.34,.2],[.5,.44,.3,.26]],_.r1,ks),qn([[-.56,.42,.38,.3],[-.26,.29,.27,.2]],_.k3,ks),L(P(.62,.09,.48,.03),_.b0,p(0,-.2,0)),L(new tt(.07,.09,.34,7),_.k0,p(0,.7,0)),...Ca(1,.46,.44,.2,_.k3,_.r0),...Eu([[-.3,.42,.22],[.3,.42,.22],[0,.1,.35]],.028),Co([[-.36,.42,.05],[-.62,.3,.12],[-.6,-.1,.1],[-.72,-.35,.16]],.035,_.k0),Co([[-.36,.4,-.04],[-.52,.15,0],[-.46,-.2,.05]],.025,_.b1),L(new tt(.09,.07,.48,7),_.k2,p(.2,-.74,0,.1)),L(new un(.1,7,5),_.b0,p(.2,-1,0)),L(new tt(.06,.08,.42,7),_.k1,p(.2,-1.2,0,.12)),L(P(.19,.13,.38,.03),_.k0,p(.2,-1.42,.05)),L(new tt(.09,.07,.4,7),_.k2,p(-.2,-.7,0,-.2)),L(new tt(.03,.03,.2,5),_.b1,p(-.2,-.95,.06,-.3)),L(new tt(.07,.08,.5,7),_.k2,p(.56,.15,0,0,0,.18)),L(new un(.09,7,5),_.b0,p(.61,-.12,0)),L(new tt(.06,.05,.44,7),_.k1,p(.62,-.34,.04,.15)),L(P(.13,.17,.11,.03),_.b0,p(.62,-.6,.08))],LC=1.75;function IC(){const n=new Qt,t=new Qt,e=new Qt;n.add(t,e),t.add(Et(PC()));const i=wu({open:!0,color:"#6d5946",dark:"#4a3a2c"});return i.lid.visible=!1,i.g.scale.setScalar(LC),e.add(i.g),i.g.add(Et([L(P(.13,.15,.02,.008),_.r1,p(.13,.46,.2,-.75,.55,.3)),L(P(.05,.22,.03,.008),_.k0,p(-.16,.45,.17,-.7,-.6,.5))])),e.position.y=.95,Mt.add(n),{g:n,light:s=>i.lit(s*1.5*(.85+.15*Math.sin(I.time*9)*Math.sin(I.time*23))),crush:s=>{t.scale.set(Y(1,1.5,s),1,Y(1,.16,s)),e.rotation.set(-2.26*s,0,.3*s),e.position.set(.1*s,Y(.95,2.15,s),.2*s)},eye:F(0,1.45,.4)}}function DC(n,t){const e=[];[[0,.12,0,.1,0],[.5,.3,.35,-.12,.9],[-.25,.48,.1,.16,2.1],[.25,.68,-.1,-.2,3.6]].forEach(([s,o,r,a,c],l)=>{e.push(L(P(1.35,.13,.95,.04),[_.r1,_.k3,_.r0,_.k2][l],p(s,o,r,a,c,0))),e.push(...Su([_.k3,_.k2,"#6d5946",_.r1][l],_.k1,p(s+Math.cos(c)*.7,o+.05,r+.5,-.5+a,c,.4-a*3,1.25)))});const i=Et(e);i.position.copy(n),i.rotation.y=t,Mt.add(i),si(i)}const UC=.9,NC=.88,FC=9,OC=7.5,u0=.45,zC=.95,md=1.65,gd=2.1,kC=.16,b_=2.1,zf=1.25,hg=1.85,dg=2.75,BC=3.3,E_=50,HC=18,VC=3.5,GC=5,pg=1.6,vd="#ffd7a0",_d="#ff5a1c",WC=new Lt("#ff9430"),T_=2.75,XC=.55,qC=1.35,$C=F(0,0,4),pt={st:"wait",t:0,hit:-1,e:null,junk:null,look:-1,lit:!1,alarm:-1,beam:0},sr=new So(Pu,0,7,1.6),ou=n=>Math.atan2(n.x,n.z);function YC(n){JT(),DC(pe.p.clone().addScaledVector(Bs,-2.3).addScaledVector(xi,.9),Ve+.3),pt.e=n,pt.junk=IC(),Mt.add(sr),n.st="act",n.hp+=E_,n.p.copy(pe.p).addScaledVector(Bs,T_).addScaledVector(xi,.1),n.yaw=ou(Bs),n.tint.set(vd),n.glow=.9,A_(0)}const mg=n=>{const t=n.clone().project(le);return Math.abs(t.x)<UC&&Math.abs(t.y)<NC};function KC(){return I.mode!=="play"?!1:M.p.distanceTo($C)>FC&&mg(pe.p.clone().setY(2))&&mg(pt.e.p.clone().setY(2.5))||M.p.distanceTo(pt.e.p)<OC}function A_(n){const{e:t,junk:e}=pt,i=_t(u0,u0+.5,n),s=_t(zC,md,n),o=_t(md,gd,n),r=ou(Bs),a=r-Math.PI*s;t.yaw=a,t.p.copy(pe.p).addScaledVector(Bs,T_-XC*o).addScaledVector(xi,.1);const c=Y(Y(.55,2.05,i),.42,o);t.grip={x:Y(.75,.42,_t(.05,u0,n)),y:c+.15,z:Y(1.3,1.55,o),jaw:.7*(1-_t(.1,u0,n)),lean:Y(.35,.05,i)+o*.3};const l=qC+.55*o;e.g.position.set(t.p.x+Math.sin(a)*l,c,t.p.z+Math.cos(a)*l),e.g.rotation.set(Y(Y(-1.15,.1,i),1.42,o),Ve,Math.sin(n*7)*.09*i*(1-o),"YXZ")}const mc=n=>{pt.junk.light(n),sr.color.set(Pu),sr.intensity=9*n,sr.position.copy(pt.junk.g.localToWorld(pt.junk.eye.clone())).add(F(xi.x*.5,.7,xi.z*.5))};function ZC(){pt.e.hp>pt.e.max&&(pt.e.hp=Math.max(1,pt.e.hp-E_)),pt.hit=0,Un(pt.junk.g.localToWorld(pt.junk.eye.clone()),14,Pu,4),Zt(740,b_,.1,"sine",70)}function jC(n){const{e:t}=pt,e=pt.hit,i=M.p.clone().sub(t.p).setY(0),s=i.length()<GC,o=s?zf+.35:hg;if(t.grip={x:.95,y:1.05,z:.6,jaw:.25,lean:e<zf?.12:0},e>zf&&(pt.look<0&&(pt.look=e,Zt(110,.5,.12,"sawtooth",180)),t.yaw=Pi(t.yaw,ou(i),s?9:6,n)),e>o&&!pt.lit&&Math.abs(il(t.yaw-ou(i)))<.35&&(pt.lit=!0,pt.alarm=e+(s?.45:dg-hg),Zt(1400,.05,.12,"square",900),Ce(.15,1,2400),Un(xd(),10,Pu,2.5)),pt.lit){const r=_t(pt.alarm-.06,pt.alarm+.06,e);e>pt.alarm&&e-n<=pt.alarm&&(t.tint.set(_d),I.shake=Math.max(I.shake,.12),Zt(300,.25,.14,"square",480),Zt(300,.25,.14,"square",480,.3)),t.glow=Y(3,5,r),r>0&&(t.grip={x:1.45,y:2,z:.5,jaw:.75,lean:-.15}),e>pt.alarm+(BC-dg)&&(t.st="chase",t.t=0)}}const xd=()=>M.p.clone().setY(2.95);function JC(n){const t=pt.lit&&pt.e.p.distanceTo(M.p)<HC&&pt.e.alive&&["act","chase"].includes(pt.e.st)&&I.mode==="play";pt.beam=Math.max(0,Math.min(1,pt.beam+(t&&pt.e.st==="act"?n*7:-n*1.6))),t||(pt.beam=0);const e=pt.hit>pt.alarm,i=pt.e.p.clone().add(F(Math.sin(pt.e.yaw)*.35,2.75,Math.cos(pt.e.yaw)*.35));CC(i,xd(),e?_d:vd,pt.beam*(e?1.1:.6)),pt.lit&&(sr.color.set(e?_d:vd),sr.intensity=pt.beam*16,sr.position.copy(xd()).add(F(-is[0],.4,-is[1])))}function QC(n){const t=pe.p.clone().sub(M.p).setY(0),e=t.length();pt.e.st!=="act"||pt.lit||e<1||e>16||Ss.addScaledVector(t.divideScalar(e),Math.min(VC,e*.5)*4.5*n*(pt.st==="work"?_t(0,.6,pt.t):1))}function tP(n){const t=pt.junk.g;pt.t+=n,t.position.y=Math.max(.35,t.position.y-pt.t*14*n),t.rotation.x=Y(t.rotation.x,1.45,1-Math.exp(-7*n)),mc(1-_t(.2,pg,pt.t)),pt.t>pg+.1&&(pt.st="done")}function eP(n){const t=pt.e;if(t.st!=="act"&&t.tint.lerp(WC,1-Math.exp(-1.2*n)),pt.st==="done"&&!pt.beam)return;pt.hit<0&&pt.st!=="drop"&&t.st==="stun"&&(t.st="act",t.v.set(0,0,0));const e=t.alive&&t.st==="act";if(pt.st==="wait")t.t=0,mc(1),e?KC()&&(pt.st="work",pt.t=0,pe.onHit=()=>pt.st==="fed"&&ZC(),fn(.7),Ce(.6,1.6,700),Zt(120,md,.13,"sawtooth",240),Sn(pt.junk.g.position.clone(),6,2)):pt.st="drop";else if(pt.st==="work")pt.t+=n,e?(A_(Math.min(pt.t,gd)),pt.t>=gd&&(pt.st="fed",Vv())):(pt.st="drop",pt.t=0),mc(1);else if(pt.st==="fed")if(pt.hit<0)e&&(t.p.addScaledVector(Bs,n*1.2),t.grip={x:.8,y:.9,z:1,jaw:.6,lean:.1}),mc(1);else{pt.hit+=n,pt.junk.crush(_t(0,kC,pt.hit)),e&&jC(n);const i=1-_t(.35,b_,pt.hit);pt.lit?pt.junk.light(i):mc(i*(pt.hit<1&&Math.sin(pt.hit*47)>.55?.35:1)),!e&&i<=0&&(pt.st="done")}else pt.st==="drop"&&tP(n);(pt.st==="work"||pt.st==="fed")&&QC(n),JC(n)}function nP(){Cv(0,-5.2);const n=qo(4,-18,{drop:!0,grp:1});qo(-5,-54,{grp:2,sleep:!0}),qo(5,-56,{grp:2,sleep:!0}),qo(0,-60,{grp:2,sleep:!0}),qo(0,-57,{grp:3,sleep:!0,big:!0,drop:!0}),YC(n),VA()}function iP(){if(I.wave===0&&M.p.z<-47&&I.mode==="play"){I.wave=1,I.cp=F(-2,0,-45);for(const n of xn)n.grp===2&&(n.st="rise",n.t=-Math.abs(n.home.x)*.08)}I.wave===1&&!xn.some(n=>n.grp===2&&n.alive)&&(I.wave=2,Lo(.9,()=>{for(const n of xn)n.grp===3&&(n.st="rise",n.t=0,I.shake=.6,Zt(50,1,.5,"sawtooth",35))}))}function sP(){I.mode==="play"&&(I.got===0&&I.time>1&&la("move"),M.p.z<-9.5&&la("attack"),M.p.z<-24&&la("dash"))}function oP(){M.hp=4,M.st="idle",M.inv=1,M.v.set(0,0,0),M.p.copy(I.cp).setY(0),ul();for(const n of xn)n.alive&&n.st!=="sleep"&&(n.p.copy(n.home),n.hp=n.max,n.st="chase",n.t=0,n.v.set(0,0,0));Ss.copy(M.p),ye("black").classList.add("off")}const Md=9.4;function rP(n){var f;M.t+=n,M.inv-=n,M.cool-=n,M.st!=="vent"&&(I.atk-=n,I.dod-=n);let t=(di.KeyD||di.ArrowRight?1:0)-(di.KeyA||di.ArrowLeft?1:0)+bs.x,e=(di.KeyS||di.ArrowDown?1:0)-(di.KeyW||di.ArrowUp?1:0)+bs.y,i=Math.hypot(t,e);i>1&&(t/=i,e/=i,i=1);const{area:s}=I,o=(s==null?void 0:s.yaw)??Ve,r=s?s.bound:j0;I.mode!=="play"&&!s&&(t=e=i=0);const a=t*Math.cos(o)+e*Math.sin(o),c=-t*Math.sin(o)+e*Math.cos(o),l=M.st==="idle",u=i>.1?Math.atan2(a,c):null;if(I.mode==="play"&&(I.dod>0&&wC()&&(l||M.st==="atk")?EC(u):I.atk>0&&(l||$R()||bC())&&YR(u)),s&&(I.atk>0||I.dod>0)&&(I.atk>0&&((f=s.act)==null||f.call(s)),I.atk=I.dod=0),RR(n),TC(n),jR(n),M.st==="idle"?(M.v.x=we(M.v.x,a*Md,18,n),M.v.z=we(M.v.z,c*Md,18,n),u!==null&&(M.yaw=Pi(M.yaw,u,20,n))):M.st==="dodge"||M.st==="atk"||(M.st==="vent"?(M.v.multiplyScalar(Math.exp(-10*n)),M.t>wR&&(M.st="idle")):M.st==="hurt"?(M.v.multiplyScalar(Math.exp(-6*n)),M.t>.32&&(M.st="idle")):M.st==="dead"?(M.v.multiplyScalar(Math.exp(-5*n)),M.t>1.1&&M.t-n<=1.1&&ye("black").classList.remove("off"),M.t>1.8&&oP()):M.v.multiplyScalar(Math.exp(-8*n))),M.st!=="walkto"&&(M.p.addScaledVector(M.v,n),r(M.p,.5)),M.st!=="dodge"){for(const h of xn)if(h.alive&&h.rise>.5){const d=M.p.clone().sub(h.p).setY(0),v=d.length(),x=1.05*h.k+.1;v<x&&v>0&&(M.p.addScaledVector(d.divideScalar(v),x-v),j0(M.p,.5))}}}const aP=55,cP=13,lP=60,uP=.32,O0=[1.85,.12],kf=[1.75,-2.75],fP=[{from:[.55,-1.75],to:[1.95,.75],rest:[1.8,.4]},{from:[.7,1.5],to:[1.75,-.95],rest:[1.75,-.4]}],hP=new Dn,dP=F(),pP=new Ln,gg=Zh.clone().setX(-Zh.x),f0=[...O0];let Bf=0,ic=0,Hf=0;const Jn=(n,t,e,i,s,o,r,a)=>{n.position.lerp(dP.set(t,e,i),a),n.quaternion.slerp(hP.setFromEuler(pP.set(s,o,r,"YXZ")),a)},vg=(n,t,e,i,s)=>{const o=e.clone().lerp(i,.5).add(F(s*.12,-.08,-.16));qi(n,e,o),qi(t,o,i)};function Lu(){vg(_v,xv,Zh,kn.position,1),vg(_p,xp,gg,as.position,-1),qi(Mv,gg,an.position)}function mP(n,{run:t,dr:e,vt:i,act:s,thrust:o,wind:r,hit:a,rec:c,lean:l}){const u=-Math.cos(M.walk),f=1-Math.exp(-(s?45:14)*n),h=1-Math.exp(-(a||o&&M.rush?400:s?70:e?120:13)*n),d=Math.sin(I.time*2)*.015;if(M.down>.4?Jn(kn,.5,1.12,.42,1,0,0,f):o?Jn(kn,.6,Y(1.35,1.5,a),Y(.45,-.5,a),1.2,0,0,f):s?Jn(kn,.72,1.5,Y(.1,-.35,a),.6,0,-.6,f):i?Jn(kn,.42,1.02,.5,1.2,0,0,f):e?Jn(kn,.62,1.35,-.5,.6,0,0,f):Jn(kn,.54-.08*t,1.08+.3*t+d,.08-u*.5*t,.3+t,0,-.1,f),M.down>.4?Jn(as,-.5,1.12,.42,1,0,0,f):Jn(as,-.54+.08*t,1.08+.3*t+d,.08+u*.5*t,.3+t,0,.1,f),o)Jn(an,Y(-.5,-.16,a),1.42,Y(-.75*r,.5,a),1.54-l,-Ot.rotation.y,0,h);else if(s){const{from:x,to:g,rest:m}=fP[M.combo-1];f0.forEach((y,U)=>{f0[U]=a?Y(Y(x[U],g[U],a),m[U],c):we(y,x[U],lP,n)});const[S,w]=f0;Jn(an,Math.sin(w)*.5-.16,Y(1.42,1.72,r*(1-a)),Math.cos(w)*.5,S-l*Math.cos(w),w,0,h)}else i?Jn(an,-.62,1.4,.3,2.05,0,0,h):M.down>.4?Jn(an,-.68,1.3,.1,1.72,.25,0,h):e?Jn(an,-.6,1.5,-.25,2.3,-2.95,0,h):Jn(an,-.66,1.4+d,Y(.12,-.2,t)+u*.12*t,Y(O0[0],kf[0],t)+d*2,Y(O0[1],kf[1],t)+u*.1*t,0,h);(!s||o)&&O0.forEach((x,g)=>f0[g]=s?[1.54,0][g]:Y(x,kf[g],t));const v=s?_t(s.wind+s.swing+.07,s.end,M.t):1;Hf=o?a?Math.min(1,a*1.12)*(1-v):-.12*r:we(Hf,0,16,n),s&&!o?ic=uP:ic=o?0:ic-n,Bf=we(Bf,ic>0?1:0,ic>0?aP:cP,n),mv(Hf,Se(Bf,0,1)),Lu()}const Va=Ot.scale.x,Or=Ac*Va,Bo=hp*Va,_g=vE*Va,gP=.25*Va,vP=.14*Va,ta=gv*Va,Wr=1.25,xg=[2.6,1.25],Mg=[.16,.5],_P=.45,xP=[[-1.4,.25],[-1.55,.7]],R_=[-1,1].map(n=>({x:n*.24,y:0,z:0,p:0})),ea={y:ta,z:0},Up=n=>Y(xg[0],xg[1],n);function MP(n,t){const e=(n/(Math.PI*2)%1+1)%1,i=Wr*Up(t)/(Math.PI*2),s=Wr*(.5-.08*t);if(e<i){const r=e/i;return{z:s-Wr*r,y:0,p:r<.2?-.3*(1-r/.2):.75*_t(.55,1,r)}}const o=(e-i)/(1-i);return{z:s-Wr+Wr*_t(.05,.95,o),y:Y(Mg[0],Mg[1],t)*Math.sin(Math.PI*o**.75),p:Y(.75+.35*t,-.3,_t(.1,.95,o))}}function yP(n){const{run:t,act:e,thrust:i,wind:s,hit:o,sd:r,dr:a,vt:c,rec:l}=n,u=(d,v,x=0,g=0)=>({x:d,y:x,z:v,p:g});if(i)return{f:[u(-.26,Y(-.3,-.62,o),0,.6*o),u(.24,Y(.12,.72,o),.16*s*(1-o))],y:Y(Y(ta,1.03,s),Y(.93,1.06,l),o),z:Y(-.2*s,Y(.17,.08,l),o),rate:45};if(e){const d=u(0,Y(.1,.5,o),.12*s*(1-o)),v=u(0,Y(-.18,-.42,o),0,.45*o),x=r>0?[d,v]:[v,d];return x[0].x=-.29,x[1].x=.29,{f:x,y:Y(Y(ta,1.14,s),Y(1.05,1.15,l),o),z:Y(-.1*s,Y(.12,.05,l),o),rate:45}}if(a)return{f:[u(-.2,-.85,.3,1),u(.2,-.6,.42,1.1)],y:.98,z:.1,rate:40};if(c)return{f:[u(-.38,.16),u(.38,-.12)],y:1,z:-.06,rate:20};if(M.st==="hurt")return{f:[u(-.28,-.42,0,.35),u(.28,.2,0,-.3)],y:1.12,z:-.16,rate:30};if(M.st==="held")return{f:[u(-.2,.05,0,.6),u(.2,-.1,0,.7)],y:ta,z:0,rate:16};const f=_t(0,.2,t),h=Wr*Up(t)/2;return{f:[0,1].map(d=>{const v=d?1:-1,x=MP(M.walk+d*Math.PI,t);return u(v*Y(.24,.15,f),Y(d?-.1:.08,x.z,f),x.y*f,x.p*f)}),y:Y(ta-.045,1.13-.07*Math.cos(2*M.walk-h)*t,f)+n.breathe,z:0,rate:t>.05?60:15,walking:f>.5}}const sc=new Dn,yg=new Dn,h0=new Dn,Sg=new Dn,SP=new Ln,Vf=F(1,0,0),Gf=F(0,1,0),wP=F(0,0,1),Wf=F(),lo=F();function Np(){const n=Math.min(1,M.down);Ot.position.copy(Wf.set(0,-ta,0).applyQuaternion(Ot.quaternion)),Ot.position.y=(Ot.position.y+ea.y)*(1-n)-M.down*1.05,Ot.position.z=(Ot.position.z+ea.z)*(1-n),Ot.position.x*=1-n,Ot.updateMatrix(),yg.copy(Ot.quaternion).invert(),R_.forEach((t,e)=>{const i=e?1:-1,s=i*.16;Wf.copy(Ra[e].position).applyMatrix4(Ot.matrix);const o=t.p>0?gP:-vP,r=Math.cos(t.p),a=Math.sin(t.p);lo.set(t.x,t.y+_g*r+o*a,t.z+o-o*r+_g*a).sub(Wf),lo.applyAxisAngle(Gf,-s);const c=Se(lo.length(),Math.abs(Or-Bo)+.02,(Or+Bo)*.999),l=Math.acos(Se((c*c-Or*Or-Bo*Bo)/(2*Or*Bo),-1,1)),u=Math.atan2(lo.x,-lo.y),f=Math.atan2(-lo.z,Math.hypot(lo.x,lo.y))-Math.atan2(Bo*Math.sin(l),Or+Bo*Math.cos(l));h0.setFromAxisAngle(Gf,s).multiply(sc.setFromAxisAngle(wP,u)).multiply(sc.setFromAxisAngle(Vf,f));const[h,d]=xP[e];Ra[e].quaternion.copy(yg).multiply(h0).slerp(Sg.setFromEuler(SP.set(h,0,i*.05)),n),rl[e].rotation.set(Y(l,d,n),0,0),h0.multiply(sc.setFromAxisAngle(Vf,l)).invert(),jh[e].quaternion.copy(h0.multiply(sc.setFromAxisAngle(Gf,s)).multiply(Sg.setFromAxisAngle(Vf,t.p))),jh[e].quaternion.slerp(sc.identity(),n)})}function bP(n,t){const e=yP(t),i=1-Math.exp(-e.rate*n);e.f.forEach((s,o)=>{const r=R_[o],a=Math.hypot(s.x-r.x,s.z-r.z);r.x+=(s.x-r.x)*i,r.z+=(s.z-r.z)*i,r.p+=(s.p-r.p)*i;const c=e.walking?s.y:Math.max(s.y,Math.min(.15,a*_P));r.y=Math.max(0,we(r.y,c,Math.max(e.rate,30),n))}),ea.y=we(ea.y,e.y,Math.max(e.rate,18),n),ea.z=we(ea.z,e.z,Math.max(e.rate,18),n),Np()}const wg=.55,EP=F();function TP(n,t){const e=il(Ve-M.yaw),i=I.mode==="play"||I.mode==="wake",s=i&&Math.abs(e)<2.2?Se(e,-wg,wg):0,o=i?Math.max(0,Math.cos(e)):0;M.head=Pi(M.head,I.mode==="sky"?.7:s,I.mode==="sky"?2:10,n),vn.rotation.y=M.head-Ot.rotation.y*.8,vn.rotation.x=we(vn.rotation.x,M.down*.55-o*.3-(I.mode==="sky"?.6:0)-Ot.rotation.x*.6,9,n),vn.rotation.z=Math.sin(I.time*1.3)*.03+M.down*.2,qs.openTo(1+Math.sin(M.walk*2)*.05*t-.25*Math.min(1,M.down)),IE(1-.75*Math.min(1,M.down)),LE.off.value.set(Math.sin(M.p.x*.09)*.2+Math.sin(M.head)*.08,Math.sin(M.p.z*.09)*.2),Ot.updateWorldMatrix(!0,!1),js.position.copy(EP.set(0,2.3,.75).applyMatrix4(Ot.matrixWorld))}function C_(n){const t=Math.hypot(M.v.x,M.v.z),e=M.st==="idle"||M.st==="walkto"?Se(t/Md,0,1):0,i=M.walk;M.walk+=t*n*Up(e),e>.3&&Math.floor(i/Math.PI)!==Math.floor(M.walk/Math.PI)&&(Ce(.07,.9,420,2),Zt(150,.06,.05,"triangle",90),e>.8&&Sn(M.p.clone().setY(.1),1,.5,{a:.2,s1:.9})),oi.position.copy(M.p),oi.rotation.y=M.yaw,M.down=we(M.down,M.st==="sleep"?1:M.st==="dead"?1.25:0,M.st==="sleep"?20:3.2,n);const s=M.st==="atk"?dl[M.combo-1]:null,o=wo(),r={run:e,act:s,thrust:o,dr:M.st==="dodge"?Math.sin(Math.sqrt(Se(M.t/F0,0,1))*Math.PI):0,vt:M.st==="vent"?1:0,wind:s?1-(1-Se(M.t/s.wind,0,1))**2:0,hit:s?1-(1-Se((M.t-s.wind)/s.swing,0,1))**3:0,rec:s?_t(s.wind+s.swing+.05,s.end+.04,M.t):0,sd:M.combo%2?-1:1,lean:0,breathe:Math.sin(I.time*2)*.012},{dr:a,vt:c,wind:l,hit:u,sd:f,rec:h}=r;r.lean=s?(o?Y(-.2*l,.5,u):Y(-.16*l,.4,u))*(1-.5*h):0,Ot.rotation.x=we(Ot.rotation.x,e*.34+a*.95+c*.5-M.down*.1+(M.st==="hurt"?-.45:0)+r.lean,s?40:a?26:14,n),s&&!u?Ot.rotation.y=we(Ot.rotation.y,o?-.85:f,o?30:60,n):o?Ot.rotation.y=Y(-.85,.55,u)*(1-.45*h):s?Ot.rotation.y=Y(1,-.5,u)*f*(1-.4*h):Ot.rotation.y=we(Ot.rotation.y,-Math.cos(M.walk)*.2*e,14,n),Ot.rotation.z=c*Math.sin(I.time*75)*.025*(1-M.t),vp.rotation.x=Math.sin(M.walk*2)*.02*e,bP(n,r),TP(n,e),mP(n,r),oi.visible=!(M.inv>0&&M.st!=="hurt"&&M.st!=="dead"&&Math.sin(I.time*40)>.3)}const AP=.24,Xr={k:{value:0},a:{value:0},dir:{value:1},lv:{value:0}},P_=(n,t)=>{const e=new me(n,new De({transparent:!0,depthWrite:!1,side:Pe,blending:ri,uniforms:Xr,vertexShader:"varying vec3 p;varying vec2 w;void main(){p=position;w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;varying vec2 w;uniform float k,a,dir,lv;"+t}));return e.visible=!1,e.renderOrder=9,e.position.y=1.45,oi.add(e),e},L_=`float h(float x){return fract(sin(x*127.1)*43758.5);}
 vec3 ramp(float d){float q=clamp(lv/3.,0.,1.);
  vec3 deep=mix(vec3(.95,.07,.01),vec3(.03,.06,.95),smoothstep(0.,.4,q)),
   mid=mix(vec3(1.1,.34,.02),vec3(.05,.34,1.15),smoothstep(.2,.8,q)),
   core=mix(vec3(1.1,.95,.66),vec3(.72,.92,1.15),q);
  return d<.3?deep*(.5+d*1.6):d<.72?mix(deep,mid,(d-.3)/.2>1.?1.:(d-.3)/.2):mix(mid,core,smoothstep(.72,.84,d));}`,Xf=P_(new el(.3,1.08,96,6).rotateX(-Math.PI/2),`${L_}
   void main(){float r=length(p.xz),an=atan(p.x,p.z)*dir,b=(mix(-2.1,1.75,k)-an)/2.9;
   if(b<0.||b>1.)discard;
   if(r>1.){float e=1.045-abs(b-.25)*.05;if(abs(r-e)>.011*a||b>.62||h(floor(an*9.))<b*.9)discard;gl_FragColor=vec4(ramp(.55),1.);return;}
   float th=.6*a*smoothstep(0.,.1,b)*pow(1.-b,1.15),d=(r-(.985-th))/max(th,.001);
   if(d<0.||r>.985)discard;
   float line=floor(r*34.),cut=h(line);
   if(d<.8&&b>.18+cut*.75+.25*d)discard;
   if(d<.45&&h(line+7.)<.3)discard;
   gl_FragColor=vec4(ramp(d)*(1.-.35*b),1.);}`),RP=.7,bg=new _n(2,1,1,1).rotateX(Math.PI/2).translate(0,0,.5),yd=P_(Ba([bg,bg.clone().rotateZ(Math.PI/2)]),`const float TIP=${RP};${L_}
   void main(){float v=p.z,x=(w.x-.5)*2.,s=abs(x);if(v>k||v<TIP*.38)discard;
   float wd=a*(v<TIP?.3+.26*smoothstep(TIP*.3,TIP,v):.56*pow(max((1.-v)/(1.-TIP),0.),1.3)),d=1.-s/max(wd,.001);
   if(d<0.||(v<TIP&&d>.62-.3*(v/TIP)))discard;
   float line=floor(x*20.);
   if(v<TIP*(.4+.5*h(line))||(d<.4&&h(line+3.)<.3))discard;
   gl_FragColor=vec4(ramp(v<TIP?d*1.1:.3+d*.62)*.75,1.);}`);yd.material.depthTest=!1;function CP(){const n=M.st==="atk",t=n&&dl[M.combo-1],e=n?M.t-t.wind:-1;if(Xf.visible=e>0&&!wo(),yd.visible=e>0&&wo(),e<=0)return;Xr.k.value=1-(1-Se(e/t.swing,0,1))**(wo()?4:2),Xr.a.value=(1-_t(t.swing,t.swing+.13,e))*La[I.got].slash,Xr.dir.value=M.combo%2?1:-1,Xr.lv.value=I.got,Xf.rotation.z=AP*-Xr.dir.value;const i=g_();Xf.scale.setScalar(i+.2);const s=(.95+I.got*.16)*(1+M.burst*.3);yd.scale.set(s,s,i+.7)}const Fp="#6e3020",z0="#3d2418",I_={from:-2,to:2},PP=F(0,1.16,0),LP=.95,IP=.35,D_=Vn({side:Pe,roughness:.95,metalness:0}),DP=Et([L(Pn([[1,.19,.17,.17],[1.2,.27,.24,.22],[1.6,.32,.27,.24],[1.86,.29,.2,.21],[2,.15,.11,.13]]),Xs),L(new tt(.15,.2,.12,8),Ri,p(0,2.03,0)),L(new tt(.095,.095,.2,8),_.k2,p(.35,1.86,0,0,0,Math.PI/2)),L(new un(.115,8,6),Xs,p(.43,1.86,0))],_i),U_=Et([L(new un(.115,8,6),Xs,p(-.43,1.86,0))],_i),UP=Et([Io(L(Pn([[1.12,.29,.29,.1],[1.4,.31,.31,.1],[1.72,.24,.29,.1]],I_),Fp,null,0,.03),(n,t)=>t>1.71?.4:0),...[-1,1].map(n=>L(P(.055,.42,.025,.008),z0,p(n*.17,1.86,.17,-.62,0,n*.1))),L(new Qe(.29,.032,5,12),z0,p(0,1.17,0,Math.PI/2,0,0,F(1,.86,1))),L(P(.2,.15,.03,.012),z0,p(0,1.5,.3))],D_),Iu=new Qt;Iu.position.copy(PP);Iu.add(Et([L(Pn([[-.64,.35,.33,.06],[-.3,.33,.32,.08],[0,.29,.28,.1]],I_),Fp,null,0,.03),L(P(.2,.2,.03,.012),z0,p(.13,-.24,.25,0,.6))],D_));const N_=new Qt;N_.add(UP,Iu);const ml=new Qt;ml.add(DP,U_,N_);ml.visible=!1;Ot.add(ml);const d0=F();let qf=0;function NP(){if(!ml.visible)return;let n=0;Ra.forEach((t,e)=>{rl[e].getWorldPosition(d0),Ot.worldToLocal(d0).sub(t.position),n=Math.max(n,Math.atan2(d0.z,-d0.y))}),qf+=(Math.min(1.5,n*LP)-qf)*IP,Iu.rotation.x=-qf}const FP=5,OP=.2,zP=.12,kP=4,Eg=F(),zr=F(),Ki=F();function F_({pins:n,rows:t,seg:e,flare:i=0,push:s,drag:o=.95,wind:r=1,material:a}){const c=n.length,l=[];for(let U=0;U<t;U++)for(let R=0;R<c;R++)l.push({p:F(0,0,0),q:F(),r:U,c:R});const u=(U,R)=>l[U*c+R],f=[];for(let U=1;U<t;U++)for(let R=0;R<c;R++)f.push([u(U-1,R),u(U,R),e(U,R),U===1?0:.5]),R&&f.push([u(U,R-1),u(U,R),n[R].distanceTo(n[R-1])*(1+i*U/t),.5]);const h=new Ge;h.setAttribute("position",new mn(new Float32Array(l.length*3),3));const d=[];for(let U=0;U+1<t;U++)for(let R=0;R+1<c;R++){const D=U*c+R;d.push(D,D+c,D+1,D+1,D+c,D+c+1)}h.setIndex(d);const v=new me(h,a);v.frustumCulled=!1,v.castShadow=v.receiveShadow=!0,Mt.add(v);const x=()=>n.forEach((U,R)=>u(0,R).p.copy(U).applyMatrix4(Ot.matrixWorld));function g(){for(const U of l)if(U.r){const R=u(U.r-1,U.c);U.p.copy(R.p).addScaledVector(Ki,.05),U.p.y-=e(U.r,U.c),U.p.y<.08&&(U.p.y=.08,U.p.addScaledVector(Ki,e(U.r,U.c))),U.q.copy(U.p)}}let m=!0,S=!0;function w(U){U&&!S&&(m=!0),S=U,v.visible=U&&oi.visible}function y(U){if(!S)return;Ot.updateWorldMatrix(!0,!1),Ki.set(-Math.sin(M.yaw),0,-Math.cos(M.yaw)),Eg.copy(n[0]).applyMatrix4(Ot.matrixWorld);const R=m||Eg.distanceTo(u(0,0).p)>kP;m=!1,x(),R&&g();const D=Math.min(U,.033),O=D*D*2,A=1+Math.sin(I.time*1.7)*.7,b=Math.hypot(M.v.x,M.v.z);for(const $ of l){if(!$.r)continue;zr.copy($.p).sub($.q).multiplyScalar(D?o:0),$.q.copy($.p);const j=Math.sin(I.time*6-$.r*.9+$.c*.7)*(1.4+b*.5);$.p.add(zr),$.p.x+=((1.6*A+j*.5)*r+Ki.x*(2+b*.5)-Ki.z*j)*O,$.p.z+=(.7*r+Ki.z*(2+b*.5)+Ki.x*j)*O,$.p.y+=(-9+b*.35+j*.5)*O}let z=-1/0,G=-1/0;for(let $=0;$<c;$++){const{p:j}=u(0,$);z=Math.max(z,j.y+OP),G=Math.max(G,zP-j.dot(Ki))}for(let $=0;$<FP;$++){for(const[j,Q,ot,J]of f){zr.copy(Q.p).sub(j.p);const vt=zr.length()||.001,Tt=(ot-vt)/vt;Q.p.addScaledVector(zr,Tt*(1-J)),J&&j.p.addScaledVector(zr,-Tt*J)}for(const j of l){if(!j.r)continue;j.p.y=Math.max(.08,Math.min(z,j.p.y));const Q=-j.p.dot(Ki)-G;Q>0&&j.p.addScaledVector(Ki,Q);const ot=j.p.x-M.p.x,J=j.p.z-M.p.z,vt=Math.hypot(ot,J);vt<s[1]&&vt>0&&j.p.y<s[0]+Ot.position.y&&(j.p.x=M.p.x+ot/vt*s[1],j.p.z=M.p.z+J/vt*s[1])}x()}const{array:W}=h.attributes.position;l.forEach(($,j)=>$.p.toArray(W,j*3)),h.attributes.position.needsUpdate=!0,v.visible=oi.visible}return{up:y,show:w,pins:n}}const O_="#d9c08e",z_=n=>new nl({color:n,roughness:.95,side:Pe,flatShading:!0});Ot.add(Et([L(new Qe(.19,.075,5,9),O_,p(0,2.05,0,Math.PI/2+.14,0,0),0,.03),L(new Qe(.16,.055,5,8),"#b99f70",p(.01,2.13,0,Math.PI/2-.1,.12,0),0,.03)],Vn({side:Pe,roughness:.95,metalness:0})));const k_=F_({pins:[F(-.22,2.14,-.14),F(-.1,2,-.25)],rows:12,seg:()=>.24,flare:1.1,push:[2.2,.48],drag:.955,material:z_(O_)}),BP=[.8,1.05,.86,1.12,.84,1.06,.72],gl=F_({pins:[F(-.1,2,-.23),F(.06,2.04,-.26),F(.24,2.05,-.27),F(.4,2.05,-.23),F(.55,2.02,-.14),F(.63,1.98,0),F(.6,1.95,.15)],rows:8,seg:(n,t)=>.25*(n>5?BP[t]**3:1),flare:.9,push:[2.2,.56],drag:.95,wind:.7,material:z_(Fp)});function HP(n){k_.up(n),gl.up(n),NP()}const VP={whole:"whole",torn:"torn",fitted:"armed",armed:"armed"};function $i(n){for(const e in cs)cs[e].visible=e===VP[n];const t=n==="armed";vp.visible=t,yv.visible=t,ml.visible=!t,U_.visible=n==="whole",gl.show(t),k_.show(t)}const Bn={a:{x:-17,z:3,w:6.5,d:6,y:12},b:{x:-17,z:-14,w:6.5,d:5,y:13.2},c:{x:-17,z:-32,w:6.5,d:5,y:17},d:{x:17,z:-33,w:6.5,d:6,y:17}},Hn=1.15,vl=[{kind:"plank",gate:0,pts:[[-14.6,12,-1.6],[-14.6,12,-3],[-14.6,13.2,-9],[-14.6,13.2,-10.4]]},{kind:"stair",pts:[[-12.6,13.2,-17.4],[-12.6,13.2,-19],[-12.6,17,-27],[-12.6,17,-28.4]]},{kind:"pipe",gate:1,pts:[[-12,17,-32.5],[-10.5,17,-32.5],[10.5,17,-32.5],[12,17,-32.5]]},{kind:"stair",pts:[[12.6,17,-37.4],[12.6,17,-41.5],[13.4,17,-41.5],[21.6,21.5,-41.5],[23.6,21.5,-41.5]]},{kind:"stair",pts:[[23.6,21.5,-41.5],[23.6,21.5,-45],[21.6,21.5,-45],[12,26,-45],[9.6,26,-45]]},{kind:"stair",pts:[[9.6,26,-45],[9.6,26,-46.2],[9.6,30,-53],[9.6,30,-54.4],[13.4,30,-53.6],[13.4,30,-52.2],[9.6,30,-53]]}],An={x:17,y:30,z:-51,deck:5.2},ls=[{x:-20,y:12,z:.6,r:1.15,h:1.9,n:5},{x:-20.4,y:17,z:-33.4,r:1.3,h:2,n:6},{x:An.x,y:An.y,z:An.z,r:1.9,h:1,n:8}],B_=[{x:-21.6,z:-15.4,r:1.7},{x:-21.6,z:7.2,r:.9},{x:21.4,z:-29,r:1.2}],p0={x:-13.2,z:5.6},Na=[!1,!1,!1],GP=(n,t,e)=>{const i=Math.abs(n-e.x)-e.w,s=Math.abs(t-e.z)-e.d;return Math.hypot(Math.max(i,0),Math.max(s,0))+Math.min(Math.max(i,s),0)},oc={d:0,y:0};function Op(n,t){oc.d=1e9;const e=(i,s)=>i<oc.d&&(oc.d=i,oc.y=s);for(const i in Bn)e(GP(n,t,Bn[i]),Bn[i].y);e(Math.hypot(n-An.x,t-An.z)-An.deck,An.y);for(const i of vl)if(!(i.gate!=null&&!Na[i.gate]))for(let s=1;s<i.pts.length;s++){const[o,r,a]=i.pts[s-1],[c,l,u]=i.pts[s],f=c-o,h=u-a,d=Se(((n-o)*f+(t-a)*h)/(f*f+h*h),0,1);e(Math.hypot(n-o-f*d,t-a-h*d)-Hn,Y(r,l,d))}return oc}function kr(n,t){let e=Op(n,t).d;for(const i of ls)e=Math.max(e,i.r*1.25-Math.hypot(n-i.x,t-i.z));for(const i of B_)e=Math.max(e,i.r-Math.hypot(n-i.x,t-i.z));return e}const Tg=.14,As={x:0,y:0,z:0};function WP(n,t=.5){let e=n.x-ni.x,i=n.z-ni.z;for(let s=0;s<4;s++){const o=kr(e,i)+t;if(o<=0)break;const r=.04,a=kr(e+r,i)-kr(e-r,i),c=kr(e,i+r)-kr(e,i-r),l=Math.hypot(a,c)||1;e-=a/l*o,i-=c/l*o}kr(e,i)+t>.12&&({x:e,z:i}=As),As.x=e,As.z=i,As.y+=Se(Op(e,i).y-As.y,-Tg,Tg),n.set(e+ni.x,As.y+ni.y,i+ni.z)}function XP(n){Na.fill(!1),As.x=p0.x,As.y=Bn.a.y,As.z=p0.z,n.set(p0.x+ni.x,Bn.a.y,p0.z+ni.z)}let $f=7;const Me=(n=0,t=1)=>($f=$f*16807%2147483647,n+(t-n)*$f/2147483647),Zn=n=>n[Math.floor(Me(0,n.length))],H_=["#4a3226","#57402f","#3f352c","#5b4a3a","#503a2c"],_l=["#332c27","#3b322b","#453529"],Ti="#241e19",ge=(n,t,e)=>new ve(n,t,e),ln=(n,t,e,i=8)=>new tt(n,t,e,i),xl=()=>({parts:[],win:[]}),ht=(n,t,e,i,s=0)=>n.parts.push(L(t,e,i,s));function Ag(n,t,e,i,s,o,r){const a=Math.cos(i),c=-Math.sin(i),l=Math.max(1,Math.floor((s-1.2)/2.1));for(let u=o;u<r-1.5;u+=2.7)for(let f=0;f<l;f++){const h=(f-(l-1)/2)*2.1;Me()<.12||n.win.push({m:p(t+a*h,u,e+c*h,0,i),lit:Me()<.5?Me(.55,1):0})}}function Rg(n,t,e,i,s,o,r,a){for(let c=0;c<a;c++){const l=Me(-s/2+.5,s/2-.5);ht(n,ge(Me(.4,.7),.2,.1),r,p(t+Math.cos(i)*l,Math.round(Me(1,o-1)/.25)*.25,e-Math.sin(i)*l,0,i))}}function V_(n,{x:t,z:e,w:i,d:s,h:o,near:r=!1}){const a=Zn(H_),c=Zn(_l);ht(n,ge(i,o,s),a,p(t,o/2,e),7),ht(n,ge(i+.4,1.1,s+.4),Ti,p(t,.55,e));for(let h=3.6;h<o-1;h+=2.7)ht(n,ge(i+.22,.2,s+.22),c,p(t,h,e),0);for(const h of[-1,1])for(const d of[-1,1])ht(n,ge(.7,o,.7),c,p(t+h*i/2,o/2,e+d*s/2),6);ht(n,ge(i+.7,.28,s+.7),c,p(t,o-.35,e)),ht(n,ge(i+1,.22,s+1),Ti,p(t,o-.1,e));const l=t<0?1:-1;if(Ag(n,t,e+s/2,0,i,5,o),Ag(n,t+l*i/2,e,l*Math.PI/2,s,5,o),!r)return;Rg(n,t,e+s/2,0,i,o,c,26),Rg(n,t+l*i/2,e,l*Math.PI/2,s,o,c,26);for(let h=-i/2+.7;h<i/2;h+=1.1)ht(n,ge(.22,.45,.4),Ti,p(t+h,o-.65,e+s/2+.2));for(let h=-s/2+.7;h<s/2;h+=1.1)ht(n,ge(.4,.45,.22),Ti,p(t+l*(i/2+.2),o-.65,e+h));const u=t+l*(i/2+.28),f=e+Me(-s,s)*.3;ht(n,ln(.16,.16,o-1,7),_.r1,p(u,o/2,f));for(let h=2;h<o;h+=2.4)ht(n,ln(.23,.23,.22,7),_.b0,p(u,h,f))}function qP(n,{x:t,z:e,w:i,d:s,h:o,ridge:r="z"},a=.42){const c=r==="z"?i:s,l=(r==="z"?s:i)+1,u=c*a,f=Zn(_l),h=p(t,o,e,0,r==="z"?0:Math.PI/2),d=new ai;d.moveTo(-c/2,0),d.lineTo(c/2,0),d.lineTo(0,u-.15);const v=new ci(d,{depth:l-1,bevelEnabled:!1});v.translate(0,0,-(l-1)/2),ht(n,v,Zn(H_),h);const x=Math.atan2(u,c/2),g=Math.hypot(u,c/2)+.5,m=Math.ceil(g/1.1);for(const S of[-1,1])for(let w=0;w<m;w++){const y=(w+.5)/m*g-.5,U=p(S*(c/2-Math.cos(x)*y),Math.sin(x)*y+.12,0,0,0,-S*(x-.07));ht(n,ge(g/m+.25,.13,l),w%2?f:Ti,h.clone().multiply(U))}return ht(n,ge(.4,.24,l+.15),_.k3,h.clone().multiply(p(0,u+.1,0))),u}function $P(n,{x:t,z:e,w:i,d:s,h:o}){const r=Math.max(2,Math.round(s/3)),a=s/r;for(let c=0;c<r;c++){const l=new ai;l.moveTo(-a/2,0),l.lineTo(a/2,0),l.lineTo(a/2,1.9);const u=new ci(l,{depth:i,bevelEnabled:!1});u.translate(0,0,-i/2);const f=e-s/2+a*(c+.5);ht(n,u,Zn(_l),p(t,o,f,0,-Math.PI/2));for(let h=-i/2+1;h<i/2;h+=1.5)n.win.push({m:p(t+h,o+1,f+a/2,0,0),lit:.8})}}function G_(n,t,e,i,s=1){const o=p(t,e,i,0,0,0,s);for(const r of[-1,1])for(const a of[-1,1])ht(n,At([r*1.1,0,a*1.1],[r*.85,2,a*.85],.1),_.k1,o);ht(n,ge(2.6,.16,2.6),_.k1,o.clone().multiply(p(0,2,0))),ht(n,ln(1.3,1.4,2.5,12),_.r1,o.clone().multiply(p(0,3.3,0)));for(const r of[2.4,3.3,4.2])ht(n,ln(1.43,1.43,.12,12),_.k0,o.clone().multiply(p(0,r,0)));ht(n,ln(.1,1.6,.9,12),_.k2,o.clone().multiply(p(0,5,0)))}function Sd(n,t,e,i,s=1){const o=p(t,e,i,0,0,0,s);ht(n,ln(.3,.34,1,8),_.k3,o.clone().multiply(p(0,.5,0))),ht(n,ln(.12,.62,.35,8),_.r0,o.clone().multiply(p(0,1.25,0))),ht(n,ln(.42,.42,.1,8),_.b0,o.clone().multiply(p(0,.85,0)))}function zp(n,t,e,i=1.2){let s=t;for(let o=1;o<=6;o++){const r=o/6,a=[Y(t[0],e[0],r),Y(t[1],e[1],r)-i*4*r*(1-r),Y(t[2],e[2],r)];ht(n,At(s,a,.035,3),_.k0),s=a}}function YP(n,t,e,i,s=3.4){ht(n,ln(.07,.1,s,5),_.k1,p(t,e+s/2,i)),ht(n,ge(1.3,.1,.1),_.k1,p(t,e+s-.3,i));for(const o of[-.5,.5])ht(n,ln(.06,.08,.2,5),_.s,p(t+o,e+s-.15,i))}function Cg(n,t,e,i,s,o=!1){ht(n,rn([[i*1.35,0],[i*1.3,1.6],[i*1.05,2],[i*.8,s-1.6],[i*1.05,s-1.2],[i*1.05,s-.7],[i*.92,s-.6],[i*1,s],[i*.66,s],[i*.6,s-2.5]],o?16:12),_.k2,p(t,0,e));const r=u=>Y(i*1.05,i*.8,u/s),a=o?1.6:4;for(let u=3;u<s-2;u+=a){const f=Math.round((u-3)/a)%3===0;ht(n,ln(r(u)+.08,r(u)+.08,f?.34:.14,o?16:12),f?_.r0:_.k1,p(t,u,e))}const c=t+i*.35,l=u=>e+Math.sqrt(Math.max(0,r(u)**2-(i*.35)**2))+.22;for(const u of[-.25,.25])ht(n,At([c+u,2,l(2)],[c+u,s-1,l(s-1)],.04),_.b0);for(let u=2.5;u<s-1;u+=o?.5:1.2)ht(n,ge(.5,.05,.05),_.b0,p(c,u,l(u)))}const fo=9.6,Pg=[26,-66],W_=[[-31,-23,1.6,27],[32,-31,1.6,25],[-13,-64,1.8,30],[32,-68,1.9,33],[3,-86,2.1,30],[-36,-78,2,28],[48,-92,2.1,34],[20,-106,2,31]],KP=[...Object.values(Bn).map(n=>[n.x,n.z,n.w+.6,n.d+.6]),[-14,-23,4.5,4.5],[16.5,-48,9.5,11]],ZP=(n,t,e,i)=>!KP.some(s=>Math.abs(n-s[0])<s[2]+e/2&&Math.abs(t-s[1])<s[3]+i/2);function jP(n,t,e){const{x:i,z:s,w:o,d:r,h:a}=t;for(const[c,l,u,f]of[[i,s+r/2,o,.3],[i,s-r/2,o,.3],[i-o/2,s,.3,r],[i+o/2,s,.3,r]])ht(n,ge(u+.3,.7,f+.3),Zn(_l),p(c,a+.3,l));o>6&&Me()<.5&&G_(n,i-o*.2,a,s-r*.15,Me(.7,1));for(let c=0;c<e;c++)Sd(n,i+Me(-o,o)*.38,a,s+Me(-r,r)*.38,Me(.8,1.4));if(Me()<.6){const c=[i-o*.35,a+.45,s+r*.3],l=[i+o*.35,a+.45,s+r*.3];ht(n,At(c,l,.16,7),_.r1),ht(n,At(l,[l[0],l[1],s-r*.3],.16,7),_.r1),ht(n,new un(.26,7,5),_.b0,p(...l))}}function JP(n,t){V_(n,t);const e=Me();if(e<.4){const i=qP(n,t,Me(.3,.45)),s=t.x+t.w*.25;ht(n,ge(.9,i+1.4,.9),_.r0,p(s,t.h+i*.5+.4,t.z-t.d*.2)),ht(n,ge(1.15,.2,1.15),Ti,p(s,t.h+i+1,t.z-t.d*.2));for(const o of[-.22,.22])ht(n,ln(.14,.18,.5,7),_.r1,p(s+o,t.h+i+1.3,t.z-t.d*.2))}else e<.65?$P(n,t):jP(n,t,3)}function QP(n){for(let t=-fo+1;t<fo;t+=1.9)for(let e=22;e>-76;e-=1.9)ht(n,ge(1.82,.12,1.82),Zn([_.g0,_.g1,"#534a40"]),p(t,-.06+Me(-.02,.02),e));ht(n,ge(280,.1,280),_.k1,p(0,-.2,-70));for(const t of[-1,1])for(let e=20;e>-76;e-=3.4)ht(n,ge(1.1,.3,3.3),_.k3,p(t*(fo-.4),.1,e));for(const[t,e,i]of[[12.4,-19,.5],[10.2,-20.4,.28],[11,-47,.55],[14,-62,.4]]){ht(n,At([-fo-1,t,e],[fo+1,t,e],i,10),_.r1);for(let s=-8;s<=8;s+=4)ht(n,ln(i*1.25,i*1.25,.3,10),_.b0,p(s,t,e,0,0,Math.PI/2))}for(let t=4;t>-70;t-=13)zp(n,[-fo,9.6,t],[fo,9,t-3],.7)}const t6=[{p:[-9.1,7.5,-21.6],r:2,ry:Math.PI/2,v:.8},{p:[9.1,8.6,-12],r:2.4,ry:Math.PI/2,v:-.6},{p:[9.1,6.4,-7],r:1.4,ry:Math.PI/2,v:1.05},{p:[-9.1,7,12],r:1.6,ry:Math.PI/2,v:.9},{p:[27.6,19,-56],r:2.2,ry:0,v:.7},{p:[5.4,19.5,-66],r:2.6,ry:0,v:-.5}];function e6(n,t){return t6.map(({p:e,r:i,ry:s,v:o})=>{const r=[L(new Qe(i,i*.09,6,26),_.b0),L(ln(i*.16,i*.16,.5,9),_.r0,p(0,0,0,Math.PI/2))];for(let l=0;l<6;l++)r.push(L(ge(i*.1,i*1.95,i*.08),_.k3,p(0,0,0,0,0,l*Math.PI/6)));const a=Et(r);a.position.set(...e),a.rotation.set(0,s,0,"YXZ"),t.add(a);const c=s?[e[0]+Math.sign(e[0])*1.4,e[1],e[2]]:[e[0],e[1],e[2]-1.4];return ht(n,At(e,c,.16,7),_.k1),{m:a,v:o}})}const ru=[F(-60,24,-70),F(60,27,-58)],wd=7;function n6(n,t){zp(n,ru[0].toArray(),ru[1].toArray(),0);const e=new Wi(rn([[0,-1.9],[.5,-1.9],[.7,-1],[.62,-1],[.05,-.95],[.05,0],[0,0]],7).toNonIndexed(),Ha,wd),i=e.geometry.attributes.position.count,s=new Lt(_.k1);return e.geometry.setAttribute("color",new mn(new Float32Array(i*3).map((o,r)=>[s.r,s.g,s.b][r%3]),3)),e.frustumCulled=!1,t.add(e),e}function i6(n,t){const e=Et([L(ge(1.2,.16,.26),Ti,p(0,.82,.08),0,0),L(ge(1.3,.14,.4),_.k3,p(0,-.8,.12),0,0),...[-.5,0,.5].map(c=>L(ge(c?.12:.06,1.6,.16),Ti,p(c,0,.06),0,0)),L(ge(1,.06,.12),Ti,p(0,.15,.06),0,0)]).geometry,i=n.win.filter(({m:{elements:c}})=>Math.abs(c[12])<Pg[0]&&c[14]>Pg[1]),s=new Wi(e,Ha,i.length),o=new In({color:"#fff"}),r=new Wi(new _n(.95,1.55),o,n.win.length),a=new Lt;return i.forEach(({m:c},l)=>s.setMatrixAt(l,c)),n.win.forEach(({m:c,lit:l},u)=>{r.setMatrixAt(u,c.clone().multiply(p(0,0,.03))),r.setColorAt(u,a.setScalar(l||.045))}),s.frustumCulled=r.frustumCulled=!1,t.add(s,r),o}let pa;function kp(){if(pa)return pa;const n=new Qt,t=xl();n.position.copy(ni),QP(t);for(const o of[-1,1])for(let r=0;r<6;r++)for(let a=22;a>-118;){const c=Me(6.5,10),l=r?Me(7.5,11):11,u=o*(fo+5.6+r*12.6+(r?Me(0,1.5):0)),f=r?Me(7,13)+r*.9:Me(8,11)+(a<-56?5:0);if(ZP(u,a-c/2,l,c))JP(t,{x:u,z:a-c/2,w:l,d:c,h:f,near:!r&&a>-30});else{a-=1;continue}a-=c+Me(.4,1.8)}for(const o of W_)Cg(t,...o);Cg(t,An.x,An.z,3,An.y-.3,!0);for(const o of Object.values(Bn))V_(t,{x:o.x,z:o.z,w:o.w*2,d:o.d*2,h:o.y,near:!0});const e=[[-23,12,8.4],[-23,13.2,-10],[-23,17,-27.6],[23,17,-27.8]];e.forEach(([o,r,a],c)=>{YP(t,o,r,a),c&&c<3&&zp(t,[e[c-1][0],e[c-1][1]+3.2,e[c-1][2]],[o,r+3.2,a],.8)});const i=e6(t,n),s=n6(t,n);return n.add(Et(t.parts)),Mt.add(n),pa={g:n,glass:i6(t,n),spin:i,cans:s}}const s6=new ue;function o6(n){for(const t of pa.spin)t.m.rotation.z=n*t.v;for(let t=0;t<wd;t++){const e=ru[0].clone().lerp(ru[1],(n*.025+t/wd)%1);pa.cans.setMatrixAt(t,s6.copy(p(e.x,e.y,e.z,0,0,Math.sin(n*1.3+t)*.06)))}pa.cans.instanceMatrix.needsUpdate=!0}const bd=.75,r6=1.25,X_=[-4.6,-2.8,-1,1,2.8,4.6],Lg=5,Ed=16,a6=16,c6=7.4,Yc=12,l6=()=>Ba([L(rn([[.2,2],[.42,1.9],[.44,1.5],[.36,1.2],[.46,.8]],8),_.k3,null,0,0),L(P(.96,.14,.5,.04),_.r0,p(0,1.86,0),0,0),L(new tt(.08,.1,.3,6),_.k0,p(0,2.1,0),0,0),...Su(_.k2,_.k0,p(0,2.18,.08,.3,0,0,1.45))]),u6=()=>Ba([L(new tt(.075,.06,.84,6),_.k1,p(0,-.42,0),0,0),L(P(.2,.13,.4,.03),_.k0,p(0,-.83,.08),0,0)]),f6=()=>Ba([L(new tt(.07,.08,1.1,6),_.k1,p(0,-.5,0),0,0),L(new tt(.035,.035,.8,5),_.b0,p(0,-1.05,.3,Math.PI/2),0,0),L(P(.3,.52,.3,.04),_.k0,p(0,-1.05,.72),0,0)]),Yf=(n,t)=>{const e=new Wi(n,Ha,t);return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e};let ei;function h6(n){if(ei)return ei;const t=X_.length*Ed,e=Yc*2;ei={body:Yf(l6(),t+e),legs:Yf(u6(),(t+e)*2),arms:Yf(f6(),e),n:t,w:e};const i=[];for(let s=0;s<e;s++){const[o,r,a]=Bp(s);i.push(L(P(.8,.95,1.1,.06),_.k1,p(o+a*1.25,.47,r))),i.push(L(P(.62,.16,.8,.03),"#a5522a",p(o+a*1.25,1.03,r)))}return n.g.add(ei.body,ei.legs,ei.arms,Et(i)),ei}const Bp=n=>{const t=n<Yc?-1:1;return[t*c6,5-n%Yc*3.6,t]},k0=new ue,q_=new ue,m0=F();function Ig(n,t,e,i,s,o){k0.copy(p(t,e,i,0,s)),ei.body.setMatrixAt(n,k0);for(const r of[0,1])ei.legs.setMatrixAt(n*2+r,q_.copy(k0).multiply(p(r?.2:-.2,.92,0,(r?1:-1)*o)))}function d6(n){const t=Math.floor(n/bd),e=n/bd-t,i=t+_t(0,.7,e),s=Math.cos(i*Math.PI)*.46,o=Math.sin(_t(0,.7,e)*Math.PI)*.07,r=Lg*Ed;let a=0;X_.forEach((l,u)=>{const f=u<3?-1:1;for(let h=0;h<Ed;h++){const d=((f*i*r6+h*Lg)%r+r)%r;Ig(a++,l,o,a6-r+d,f<0?Math.PI:0,s)}});const c=e<.78?Y(-.75,-2.5,_t(.08,.6,e)):Y(-2.5,-.75,((e-.78)/.22)**2);for(let l=0;l<ei.w;l++){const[u,f,h]=Bp(l);Ig(a++,u,0,f,h*Math.PI/2,0),m0.set(.52,1.8,.1),ei.arms.setMatrixAt(l,q_.copy(k0).multiply(p(m0.x,m0.y,m0.z,c)))}for(const l of[ei.body,ei.legs,ei.arms])l.instanceMatrix.needsUpdate=!0}function p6(){for(const n of[1,2,3,4,Yc+2,Yc+4]){const[t,e,i]=Bp(n);Un(F(t+i*1.2,1.2,e).add(ni),5,"#ffb65a",3.5)}}const uo={day:new Lt("#7d6a52"),night:new Lt("#3b3027"),sunD:new Lt("#ffdcb4"),sunN:new Lt("#e0a068"),star:new Lt("#7fa8ff"),rim:new Lt("#ffcf96")},$_=1.9,ii={stage:null,beat:-1,far:0,t:0};let Go=null;const Hi=(n,t,e)=>F(n,t,e).add(ni),or=(n,t)=>le.aspect<1?t:n;function Y_(n){for(const[t,e,,i]of W_)Math.random()<n*3.4&&Le.emit({p:Hi(t,i,e),v:F(.9,3.4,.2),l:9,s0:2.4,s1:11,a:.6,c:"#2b231b",dr:.08})}function Hp(){if(ii.stage=kp(),h6(ii.stage),ii.stage.g.visible=!0,ii.beat=-1,ii.far=le.far,le.far=450,js.visible=!1,Le.L.length=0,Go)Le.L.push(...Go.smoke);else for(let t=0;t<90;t++)Y_(.1),Le.up(.1);const n=(Go==null?void 0:Go.flow)??0;return Go=null,n}function Vp(n=!1){Go=n?{smoke:[...Le.L],flow:en.flow.value}:null,ii.stage.g.visible=!1,le.far=ii.far,js.visible=!0,Le.L.length=ol.L.length=0,Mp(0,I.time),td(1,1),Mt.fog.color.copy(Ea),Mt.fog.near=vu,Mt.fog.far=_u,en.fog.value.copy(Ea),en.flow.value=en.slit.value=0,en.glow.value=.12,en.star.value=1,Je.color.set("#ffdcb4"),Je.intensity=3.5,Vi.color.set("#cfc0ab"),Vi.intensity=2.1,xu.value.set("#ffcf96"),Mu.value=.75,Kn.k.value=1}function Gp(n,t=0,e=0){Mt.fog.color.copy(uo.night).lerp(uo.day,n),Mt.fog.near=Y(14,26,e),Mt.fog.far=Y(92,112,e),en.fog.value.copy(Mt.fog.color).multiplyScalar(Y(1.5,1,n)),Je.color.copy(uo.sunN).lerp(uo.sunD,n).lerp(uo.star,t),Je.intensity=Y(Y(1.5,2.3,e),3,n)+t*.6,Vi.color.set("#cfc0ab").lerp(uo.star,t*.6),Vi.intensity=Y(Y(1.5,2.5,e),1.9,n),xu.value.copy(uo.rim).lerp(uo.star,t),Mu.value=Y(.5,.75,n)+t*.5,Kn.k.value=0,ii.stage.glass.color.set("#ffa94d").multiplyScalar(Y(1.7,.35,n))}function Wp(n){en.slit.value=$_,en.glow.value=.85,en.star.value=.6,en.flow.value=n}function Xp(n,t=!1){const e=Math.floor(ii.t/bd);e!==ii.beat&&(ii.beat=e,t&&p6(),n&&(Zt(74,.22,.42*n,"sine",36),Ce(.07,1.6*n,420,1.2),Zt(e%2?560:620,.16,.05*n,"triangle")))}function qp(n){ii.t+=n,Y_(n),o6(ii.t),d6(ii.t)}const ho={line:4.6,rise:7,end:9.6},Dg=2.7;function m6(n,t){if(n<ho.line){const e=n/ho.line;t.p.copy(Hi(0,Y(7.6,8.4,e),15)),t.f.copy(Hi(0,Y(7.6,8.6,e),-14)),t.fov=or(46,62)}else{const e=(n-ho.line)/(ho.end-ho.line),i=_t(ho.rise,ho.end,n);t.p.copy(Hi(-5.7,2.9+i*1.2,Y(8.4,6,e))),t.f.copy(Hi(-7.2-i*2,4.4+i*9.5,-12)),t.fov=or(42,58)}}const g6={dur:ho.end,begin(){Hp(),$i("whole")},update(n,t,e){Gp(n>Dg*2.5?0:_t(.2,.8,.5+.5*Math.cos(n/Dg*Math.PI*2))),Wp(.01+n*.03),qp(t),Xp(1,!0),m6(n,e),M.st="walkto",M.v.set(0,0,0),M.p.copy(Hi(0,-60,-30))},end:()=>Vp()},$p=["#5d4630","#6b5238","#4f3c2a"],v6=1.35,_6=[1,1,2,2,2,2],Ga=(n,t)=>[t[0]-n[0],t[1]-n[1],t[2]-n[2]],Kc=(n,t,e)=>n.map((i,s)=>Y(i,t[s],e)),Du=(n,t)=>{const e=Ga(n,t),i=Math.hypot(e[0],e[2]);return[-e[2]/i,0,e[0]/i]},Ns=(n,t,e,i=0)=>[n[0]+t[0]*e,n[1]+i,n[2]+t[2]*e];function Td(n,t,e,i,s=.1){const o=Du(e,i),r=Math.max(1,Math.round(Math.hypot(...Ga(e,i))/1.5));for(const a of[-1,1])for(let c=0;c<r;c++){const l=Kc(e,i,(c+Me(.06,.14))/r),u=Kc(e,i,(c+Me(.78,.94))/r);n.add(new me(At(Ns(l,o,a*(Hn-.07),s),Ns(u,o,a*(Hn-.07),s),.075,4),t))}}function Ic(n,t,e,i,s=.95){const o=Du(t,e),r=Math.hypot(...Ga(t,e)),a=Math.max(1,Math.round(r/1.8)),c=(l,u)=>Ns(Kc(t,e,l),o,i*(Hn+.08),u);ht(n,At(c(0,s),c(1,s),.05,5),_.b0),ht(n,At(c(0,s*.5),c(1,s*.5),.03,4),_.r0);for(let l=0;l<=a;l++)ht(n,At(c(l/a,-.2),c(l/a,s),.045,5),_.r1)}function x6(n,t,e){const i=Du(t,e),s=Ga(t,e),o=Math.hypot(s[0],s[2]),r=Math.atan2(s[0],s[2]),a=Math.round(o/.42);for(const c of[-1,1])ht(n,At(Ns(t,i,c*Hn,-.22),Ns(e,i,c*Hn,-.22),.16,4),_.k3),Ic(n,t,e,c,c*i[2]>.5||c*i[0]>.5?.6:1);for(let c=0;c<a;c++){const l=Kc(t,e,(c+.5)/a);ht(n,ge(Hn*2,.1,.36),Zn([_.g1,_.k3,"#665848"]),p(l[0],l[1]-.07,l[2],0,r)),ht(n,ge(Hn*2,.09,.05),_.b0,p(l[0]-s[0]/o*.18,l[1]-.05,l[2]-s[2]/o*.18,0,r))}}function M6(n,t,e){const i=Du(t,e),s=Math.max(2,Math.round(Math.hypot(...Ga(t,e))/.3));for(let o=0;o<=s;o++){const r=Kc(t,e,o/s);ht(n,At(Ns(r,i,-Hn,-.05),Ns(r,i,Hn,-.05),.07,4),o%3?_.k3:_.g1)}for(const o of[-1,0,1])ht(n,At(Ns(t,i,o*Hn,-.14),Ns(e,i,o*Hn,-.14),.1,4),_.k1)}function g0(n,t,e,i,s=1.3,o=1.3){const r=[[-s,-o],[s,-o],[s,o],[-s,o]];r.forEach(([a,c],l)=>{const[u,f]=r[(l+1)%4];ht(n,At([t+a,0,i+c],[t+a,e-.1,i+c],.13,4),_.k3);for(let h=e-.4,d=0;h>2;h-=3,d++)ht(n,At([t+a,h,i+c],[t+u,h,i+f],.07,4),_.r0),d<5&&ht(n,At([t+a,h,i+c],[t+u,h-3,i+f],.045,4),_.r1)})}function y6(n,t,e){const i=t[1]-.95,s=t[2];ht(n,At([t[0]-1,i,s],[e[0]+1,i,s],.85,16),_.r1);for(let o=t[0];o<=e[0];o+=3.5){ht(n,ln(1.02,1.02,.3,16),_.b0,p(o,i,s,0,0,Math.PI/2));for(let r=0;r<8;r++){const a=r/8*Math.PI*2;ht(n,ge(.42,.12,.12),_.k1,p(o,i+Math.cos(a)*.94,s+Math.sin(a)*.94))}}for(let o=t[0]-.9;o<e[0]+1;o+=.44)ht(n,ge(.38,.1,Hn*2+Me(-.1,.12)),Zn($p),p(o,t[1]-.06,s+Me(-.04,.04),0,Me(-.03,.03)));for(const o of[-1,1]){Ic(n,t,e,o,o>0?.55:1);for(const r of[-1,1])ht(n,At([(e[0]-.4)*r,t[1]+(o>0?.5:3.6),s+o*1.3],[r*3,t[1]+.3,s+o*1.25],.04,4),_.k0)}for(const o of[-1,1])ht(n,At([(e[0]-.4)*o,t[1]-1,s-1.3],[(e[0]-.4)*o,t[1]+3.8,s-1.3],.13,6),_.k3)}function S6(n){const{x:t,y:e,z:i,deck:s}=An;for(let o=0;o<40;o++){const r=o/40*Math.PI*2;ht(n,ge(.7,.12,3.1),Zn($p),p(t+Math.sin(r)*(s-1.6),e-.07-o%2*.02,i+Math.cos(r)*(s-1.6),0,r));const a=[t+Math.sin(r)*s,i+Math.cos(r)*s],c=(o+1)/40*Math.PI*2,l=[t+Math.sin(c)*s,i+Math.cos(c)*s];ht(n,At([a[0],e-.14,a[1]],[l[0],e-.14,l[1]],.16,4),_.k3),o%5===0&&ht(n,At([a[0],e-.2,a[1]],[t+Math.sin(r)*2.4,e-3.6,i+Math.cos(r)*2.4],.13,5),_.r0);const u=h=>h[0]<t-3.4&&Math.abs(h[1]-i+1.4)<3.2;if(u(a)||u(l))continue;const f=Math.cos(r)>.3?.55:1;ht(n,At([a[0],e+f,a[1]],[l[0],e+f,l[1]],.05,5),_.b0),o%2&&ht(n,At([a[0],e-.1,a[1]],[a[0],e+f,a[1]],.05,5),_.r1)}}function w6(n,t,[,e,i]){const s=xl(),o=Math.hypot(...Ga(e,i))+.5,r=new Qt;for(const a of[-.78,0,.78])ht(s,ge(.74,.12,o),Zn($p),p(a,-.06,-o/2+.2+Me(-.1,.1)));for(let a=.6;a<o;a+=1.4)ht(s,ge(Hn*2,.1,.24),_.r0,p(0,-.16,-a));for(const a of[-1,1])ht(s,ln(.14,.14,.4,8),_.b0,p(a*(Hn+.1),0,0,0,0,Math.PI/2));return r.add(Et(s.parts)),Td(r,t,[0,0,-.1],[0,0,-o+.4],.04),r.position.set(...e),n.add(r),{o:r,down:Math.atan2(i[1]-e[1],e[2]-i[2]),t:0}}function b6(n,[,t]){const e=xl();for(let s=-1;s<=1;s+=.33)ht(e,At([0,0,s],[0,1.5,s],.05,5),_.r1);for(const s of[.1,.8,1.5])ht(e,At([0,s,-1.15],[0,s,1.15],.07,4),_.b0);ht(e,ln(.36,.36,.1,12),_.b1,p(0,.8,0,0,0,Math.PI/2));const i=Et(e.parts);return i.position.set(...t),n.add(i),{o:i,y:t[1],t:0}}function E6(n,t){const e=[1,2].map(()=>Cp(.3)),i={marks:e,plank:null,gate:null};return vl.forEach((s,o)=>{const r=e[_6[o]-1];if(s.kind==="plank")i.plank=w6(t,r,s.pts);else if(s.kind==="pipe")y6(n,s.pts[1],s.pts[2]),Td(t,r,s.pts[0],s.pts[3]),i.gate=b6(t,s.pts);else for(let a=1;a<s.pts.length;a++){const c=s.pts[a-1],l=s.pts[a],u=Math.abs(c[1]-l[1])>.1,f=Object.values(Bn).some(h=>Math.abs(l[0]-h.x)<=h.w&&Math.abs(l[2]-h.z)<=h.d&&l[1]===h.y);u?x6(n,c,l):!f&&l[0]!==13.4&&l[1]!==Bn.b.y&&M6(n,c,l),(u||a===1&&o===3)&&Td(t,r,c,l,u?.06:.04)}}),g0(n,23.6,21.5,-43.2,1.2,2.6),g0(n,12.7,16.8,-41.5,1.1,1.1),g0(n,9.6,26,-45.4,1.1,1.1),g0(n,9.6,30,-53.8,1.1,1),Ic(n,[23.7,21.5,-40.4],[23.7,21.5,-46.1],1),Ic(n,[9.5,26,-46.1],[9.5,26,-43.9],1),Ic(n,[9.5,30,-52.4],[9.5,30,-55.4],1),ht(n,ge(2.4,.16,2.4),Ti,p(12.6,16.86,-41.4)),S6(n),i}function T6(n,t,e){const i=n.plank,s=i.t;i.t=t[0]?i.t+e:0;const o=Math.min(1,i.t/.6)**2,r=i.t>.6?Math.abs(Math.sin((i.t-.6)*13))*.13*Math.exp(-(i.t-.6)*5):0;return i.o.rotation.x=Y(v6,i.down,o)+r,n.gate.t=t[1]?n.gate.t+e:0,n.gate.o.position.y=n.gate.y-1.75*Math.min(1,n.gate.t/.5)**2,s<.6&&i.t>=.6}const A6=["#5b5044","#534a40","#64574a","#4d4339"],Ug=20,R6=(n,t)=>vl.some(({pts:e})=>e.some((i,s)=>{if(!s)return!1;const o=e[s-1],r=i[0]-o[0],a=i[2]-o[2],c=Se(((n-o[0])*r+(t-o[2])*a)/(r*r+a*a),0,1);return Math.hypot(n-o[0]-r*c,t-o[2]-a*c)<Hn+.35}));function C6(n,t){const{x:e,z:i,w:s,d:o,y:r}=t,a=Math.round(s*2/1.6),c=Math.round(o*2/2.1);for(let u=0;u<a;u++)for(let f=0;f<c;f++)ht(n,ge(s*2/a-.05,.1,o*2/c+.1),Me()<.06?_.r1:Zn(A6),p(e-s+(u+.5)*s*2/a,r-.05+Me(-.015,.015),i-o+(f+.5)*o*2/c,.025));const l=(u,f,h,d,v)=>{const x=Math.round(Math.hypot(h-u,d-f)),g=S=>[u+(h-u)*S/x,f+(d-f)*S/x],m=Math.atan2(h-u,d-f);for(let S=0;S<x;S++){const[w,y]=g(S+.5);if(R6(w,y)||(ht(n,ge(.5,.42,.97),Zn(_l),p(w,r+.2,y,0,m)),ht(n,ge(.66,.1,1),_.k3,p(w,r+.44,y,0,m)),!v))continue;const[U,R]=g(S),[D,O]=g(S+1);ht(n,At([U,r+1.15,R],[D,r+1.15,O],.055,5),_.b0),ht(n,At([U,r+.8,R],[D,r+.8,O],.035,4),_.r0),S%2===0&&ht(n,At([U,r+.3,R],[U,r+1.15,R],.055,5),_.r1)}};l(e-s,i-o,e+s,i-o,!0),l(e-s,i-o,e-s,i+o,!0),l(e+s,i-o,e+s,i+o,e>0),l(e-s,i+o,e+s,i+o,!1)}function P6(n){const[t,e,i]=B_;G_(n,t.x,Bn.b.y,t.z,1.05),Sd(n,e.x,Bn.a.y,e.z,1.5),Sd(n,i.x,Bn.d.y,i.z,1.9),ht(n,ln(1.15,1.2,.3,14),Ti,p(i.x,Bn.d.y+.1,i.z));for(const s of Object.values(Bn)){const o=s.z-s.d+.42,r=s.y+.62;ht(n,At([s.x-s.w+.4,r,o-.75],[s.x+s.w-.4,r,o-.75],.17,8),_.r1);for(let a=s.x-s.w+1;a<s.x+s.w;a+=2.6)ht(n,ln(.25,.25,.22,8),_.b0,p(a,r,o-.75,0,0,Math.PI/2))}}function L6(n,{x:t,y:e,z:i,r:s,h:o}){for(let a=0;a*.26<o-.3;a++){const c=Math.round(s*Math.PI*2/.62);for(let l=0;l<c;l++){const u=(l+a%2/2)/c*Math.PI*2;ht(n,ge(.56,.26-.04,.3),Zn(["#a4583a","#93492f","#b0684a","#8a4a33"]),p(t+Math.sin(u)*(s-.12),e+(a+.5)*.26,i+Math.cos(u)*(s-.12),0,u))}}ht(n,rn([[s+.16,0],[s+.1,.24],[s-.06,.26]],24),Ti,p(t,e,i)),o>1.5&&ht(n,ln(s+.08,s+.08,.16,24),_.k3,p(t,e+o*.5,i)),ht(n,rn([[s-.02,o-.32],[s+.15,o-.26],[s+.15,o],[s*.72,o],[s*.7,o-.9],[0,o-.9]],24),_.b1,p(t,e,i)),ht(n,ln(s*.71,s*.71,.04,20),"#080604",p(t,e+o-.12,i))}function I6(n,{x:t,y:e,z:i,r:s,h:o,n:r}){const a=[];for(let c=0;c<r;c++){const l=xl();for(let f=0;f<Ug;f++){const h=(f+c/r+Me(-.2,.2))/Ug*Math.PI*2,d=f%3===0,v=d?s*.92:s+.06,x=Me(.75,1.15);ht(l,new mu(.34,0),Zn(["#0f0c0a","#16120e","#1b1612"]),p(Math.sin(h)*v,d?o:Me(.15,o-.1),Math.cos(h)*v,0,h,0,d?F(x*1.3,x*.45,x*1.2):F(x*1.3,x*1.1,x*.45)))}const u=Et(l.parts);u.position.set(t,e,i),n.add(u),a.push({o:u,t:-1})}return a}function D6(n,{x:t,y:e,z:i,r:s,h:o}){const r=Cp(.3);for(let a=0;a<9;a++){const c=new me(new Qe(s+.3,.07,6,6,Me(.45,.6)).rotateX(Math.PI/2),r);c.position.set(t,e+o-.1,i),c.rotation.y=a/9*Math.PI*2,n.add(c)}return r}let Fs;function K_(n){if(Fs)return Fs;const t=new Qt,e=xl();for(const r of Object.values(Bn))C6(e,r);P6(e),ls.forEach(r=>L6(e,r));const i=E6(e,t),s=ls.map(r=>I6(t,r)),o=ls.map(r=>D6(t,r));return t.add(Et(e.parts)),n.g.add(t),Fs={g:t,ways:i,dirt:s,rings:o}}const U6=()=>Fs.dirt.flat().forEach(n=>(n.t=-1,n.o.visible=!0,n.o.scale.setScalar(1),n.o.position.y=n.y??(n.y=n.o.position.y))),N6=(n,t)=>Fs.dirt[n][t].t=0,Ng=.16,Fg=.045,F6=.28;function Z_(n,t,e,i){const s=.95+.45*Math.sin(n*4);Fs.rings.forEach((o,r)=>Og(o,r===e?s*1.15:e<0||r<e?Fg:Ng)),Fs.ways.marks.forEach((o,r)=>Og(o,r+1===e?s:e<0||r+1<e?Fg:Ng));for(const o of Fs.dirt.flat()){if(o.t<0||!o.o.visible)continue;o.t+=t;const r=Se(o.t/F6,0,1);o.o.scale.set(1+r*.22,1-r*.55,1+r*.22),o.o.position.y=o.y-r*r*.5,r===1&&(o.o.visible=!1)}return T6(Fs.ways,i,t)}const O6=Cp(1).color,Og=(n,t)=>n.color.copy(O6).multiplyScalar(t),qr=.3,ma=1.5,Yp=90,z6=.34,k6=.13,zg=.12,B6=.42,j_=1.24,H6=.2,V6=.13,se={o:null,t:9,side:1,tilt:1.3,lean:0,bits:null,list:[],next:0};function G6(){if(se.o)return;const n=[L(At([0,-.7,0],[0,ma,0],.045,6),"#7a5a38",null,0,0),L(new tt(.1,.1,.3,8),_.b1,p(0,ma,0),0,0)];for(let t=0;t<5;t++)for(let e=0;e<12;e++){const i=(e+t/2)/12*Math.PI*2,s=.52-Math.abs(t-2)*.07,o=ma+(t-2)*.11;n.push(L(At([0,o,0],[Math.sin(i)*s,o+(t-2)*.04,Math.cos(i)*s],.028,3),e%2?"#93836b":_.s,null,0,0))}se.o=Et(n),Ot.add(se.o),se.bits=new Wi(new ip(.13),new nl({color:"#17120e",roughness:.95}),Yp),se.bits.frustumCulled=!1,Ot.parent.parent.add(se.bits)}function J_(n){G6(),se.o.visible=se.bits.visible=!0,!n&&(se.list.length=0,se.t=9)}function Q_(){Ot.rotation.x-=se.lean,se.lean=0,se.o.visible=se.bits.visible=!1}function kg(n=.1){se.t=0,se.side*=-1,se.tilt=Math.acos(Se((n+B6)/Ot.scale.y-j_,-ma,ma)/ma)}function W6(n,t){for(let e=0;e<t;e++)se.list[se.next++%Yp]={p:n.clone().add(Ke(.7)),v:Ke(3).add(F(0,3.6,0)),r:Ke(3),t:0}}const rc=F(),v0=F(),gc=new Dn,Kf=new Dn,vc=new Ln,Bg=new ue,X6=F();function q6(n,t,e){const i=Se(Math.hypot(M.v.x,M.v.z)/9.4,0,1),s=Math.max(t,1-_t(qr+zg,qr+zg+.3,se.t)),o=-Math.cos(Math.min(se.t,qr)/qr*Math.PI*2)*(1-t),r=Math.sin(se.t*4.2)*t,a=o*z6+r*.1;rc.set(Y(.66,.2+se.side*k6*(1-t),s),Y(1.2,j_,s),Y(.18,.42+a,s)),vc.set(Y(-.5*i-.12,se.tilt,s),0,Y(-.25,0,s),"YXZ"),rc.lerp(v0.set(.58,.98,.16),e),vc.x=Y(vc.x,2.75,e),se.lean=s*(1-t)*(H6+V6*o),Ot.rotation.x+=se.lean,Np(),Kf.copy(Ot.quaternion).invert(),v0.copy(rc).multiply(Ot.scale).sub(Ot.position).applyQuaternion(Kf).divide(Ot.scale),rc.lerp(v0,s*(1-e)),gc.setFromEuler(vc),gc.slerp(Kf.multiply(gc),s*(1-e));const c=1-Math.exp(-(se.t<qr?45:14)*n);se.o.position.lerp(rc,c),se.o.quaternion.slerp(gc,c),kn.position.copy(se.o.position),kn.quaternion.copy(se.o.quaternion),as.position.lerp(v0.set(0,.5,0).applyQuaternion(se.o.quaternion).add(se.o.position),s),as.quaternion.slerp(se.o.quaternion,s),Lu()}function tx(n,t=0,e=0){se.t+=n,Ot.rotation.x-=se.lean,se.lean=0,Lo(0,()=>se.o.visible&&q6(n,t,e));for(let i=0;i<Yp;i++){const s=se.list[i];if(!s||s.t>1.6){se.bits.setMatrixAt(i,Bg.makeScale(0,0,0));continue}s.t+=n,s.v.y-=17*n,s.p.addScaledVector(s.v,n);const o=Op(s.p.x-ni.x,s.p.z-ni.z);o.d<0&&s.p.y<o.y+.06&&s.p.y>o.y-1&&(s.p.y=o.y+.06,s.v.multiplyScalar(.55).setY(Math.abs(s.v.y)*.25));const r=1-Se((s.t-1.1)/.5,0,1);se.bits.setMatrixAt(i,Bg.compose(s.p,gc.setFromEuler(vc.set(s.r.x*s.t,s.r.y*s.t,s.r.z)),X6.setScalar(r)))}se.bits.instanceMatrix.needsUpdate=!0}const er=(n,t,e)=>Hi(An.x+n,An.y+t,An.z+e),ex=()=>er(-2.62,0,.7),Uu=()=>({cam:er(.2,3.4,11.5),look:er(-.6,3.1,0),fov:or(48,62)}),nx=.3,$6=.72,Kp=2.7,Y6=1.25,Zf=1.7,B0=2.8,kt={t:0,goal:0,n:0,cool:0,step:0,close:1,peek:9,out:-1,from:null,cam:F(),hint:!1,on:!1},Zc=F(),K6=n=>Hi(ls[n].x,ls[n].y,ls[n].z);function au(){const n=ls[kt.goal];return n?Math.hypot(M.p.x-ni.x-n.x,M.p.z-ni.z-n.z)-n.r:99}function Z6(){if(kt.cool>0||kt.out>=0)return;kt.cool=qr;const n=ls[kt.goal];if(au()>Kp)return kg(),Ce(.12,.7,900,1);const t=K6(kt.goal);M.yaw=Math.atan2(t.x-M.p.x,t.z-M.p.z),kt.step=Math.max(0,au()-Y6),M.v.set(0,0,0),kg(n.h),N6(kt.goal,kt.n),kt.n++;const e=t.clone().add(F(Math.sin(M.yaw+Math.PI)*n.r,n.h,Math.cos(M.yaw+Math.PI)*n.r));Sn(e,9,2.8,{c:"#15110d",a:.95,s0:1,s1:2.6,l:.8}),Sn(e,7,3.4,{c:"#8a7660",a:.75,s0:.7,s1:2.2,l:.7}),W6(e,14),Un(e,3,"#ffb65a",4),I.shake=Math.max(I.shake,.14);const i=kt.n/n.n;Ce(.16,3.4,700+i*900,.8),Ce(.07,2.2,2600,1.2),Zt(150+i*130,.12,.2,"triangle",90+i*90),kt.n>=n.n&&j6(t,n)}function j6(n,t){Na[kt.goal]=!0,kt.n=0,kt.goal++,kt.peek=0,ll();const e=n.setY(n.y+t.h);for(let i=0;i<26;i++)Le.emit({p:e.clone().add(F((Math.random()-.5)*t.r,0,(Math.random()-.5)*t.r)),v:F((Math.random()-.5)*2.4,7+Math.random()*8,(Math.random()-.5)*2.4),l:1.4+Math.random(),s0:.8,s1:4,a:.55,c:i%3?"#8d7d68":"#1a1511",dr:1.6});Un(e,16,"#ffb65a",7),I.shake=.4,$s(.8),Av(.9,.5),[330,494,659].forEach((i,s)=>Zt(i,.9,.07,"triangle",i,s*.07)),kt.goal===2&&fn(.7),kt.goal===ls.length&&(kt.out=0,kt.from=M.p.clone())}function J6(n){kt.out+=n,M.st="walkto";const t=Hi(An.x,An.y,An.z),e=kt.from.clone().sub(t),i=ex(),s=i.clone().sub(t),o=Math.atan2(e.x,e.z),r=il(Math.atan2(s.x,s.z)-o),a=_t(.45,.6+Math.min(1.5,.4+Math.abs(r)*.45),kt.out),c=Y(Math.hypot(e.x,e.z),Math.hypot(s.x,s.z),a);Zc.copy(M.p),M.p.set(t.x+Math.sin(o+r*a)*c,t.y,t.z+Math.cos(o+r*a)*c),n&&M.v.copy(M.p).sub(Zc).divideScalar(n).setY(0);const{cam:l}=Uu();M.v.length()>.8&&kt.out<2?M.yaw=Pi(M.yaw,Math.atan2(M.v.x,M.v.z),14,n):M.yaw=Pi(M.yaw,Math.PI/2+Math.atan2(l.x-i.x,l.z-i.z),9,n)}function Q6(n,t){var c;const e=_t(Bn.c.y,An.y,M.p.y),i=_t(.15,.6,kt.peek)*(1-_t(Zf-.5,Zf,kt.peek)),s=kt.goal&&((c=vl[kt.goal===1?0:2])==null?void 0:c.pts[2]);kt.close=we(kt.close,kt.t<.8||au()<Kp+.6&&kt.peek>Zf?1:0,2.6,n);const o=F(M.p.x+M.v.x*.22,M.p.y+1.4,M.p.z+M.v.z*.22-2.2);if(s&&i&&kt.goal<3&&o.lerp(Hi(s[0]*(kt.goal===2?.1:1),s[1],s[2]),i*.55),n?kt.cam.set(we(kt.cam.x,o.x,4.5,n),we(kt.cam.y,o.y,4.5,n),we(kt.cam.z,o.z,4.5,n)):kt.cam.copy(o),t.f.copy(kt.cam),t.p.copy(kt.cam).add(pc(Y(or(23,34),or(15.5,24),kt.close)+i*6,Y(.68,.5,e),nx)),t.fov=or(36,46),kt.out<0)return;const r=_t(.7,B0,kt.out),a=Uu();t.p.lerp(a.cam,r),t.f.lerp(a.look,r),t.fov=Y(t.fov,a.fov,r)}function tL(n){if(kt.step<.02||kt.out>=0)return;const t=kt.step*(1-Math.exp(-14*n));kt.step-=t,M.p.x+=Math.sin(M.yaw)*t,M.p.z+=Math.cos(M.yaw)*t}const eL={yaw:nx,act:Z6,bound:(n,t)=>WP(n.lerpVectors(Zc,n,$6),t)};addEventListener("keydown",n=>{kt.on&&!n.repeat&&["KeyJ","KeyZ","KeyX"].includes(n.code)&&hl()});const nL={play:!0,dur:1/0,begin(){Hp(),$i("whole"),K_(kp()),U6(),J_(),XP(M.p),Object.assign(kt,{t:0,goal:0,n:0,cool:0,step:0,close:1,peek:9,out:-1,hint:!1,on:!0}),M.yaw=-2.4,M.v.set(0,0,0),M.st="idle",M.down=0,I.atk=I.dod=0,I.area=eL,Zc.copy(M.p)},update(n,t,e){kt.t=n,kt.cool-=t,kt.peek+=t,Gp(0,0,1),Wp(.3+Math.min(.7,n*.008)),qp(t),Xp(.4),Z_(n,t,kt.goal,Na)&&($s(.7),I.shake=Math.max(I.shake,.25),Sn(Hi(...vl[0].pts[2]),10,2,{s1:2.2})),n>.6&&la("move",6),!kt.hint&&au()<Kp+.6&&kt.out<0&&(kt.hint=!0,la("attack",6)),tL(t),kt.out>=0&&J6(t),tx(t,Se(_t(1.9,B0,kt.out),0,1)),Q6(t,e),Zc.copy(M.p)},done:()=>kt.out>B0,end(){kt.on=!1,I.area=null,I.atk=I.dod=0,ll(),Q_(),vn.rotation.x=0,Vp(kt.out>B0)}},bn={rift:1.4,shut:6.2,end:10.2},iL=.5,sL=1.3,oL=2.05,rL=.95,_0=.35,aL=[2.6,5.6],ix={flow:0};function cL(n){const t=ca+rL,[e,i]=aL;return n<e?Y(ix.flow,t-_0,1-(1-n/e)**2.2):n<i?t+Y(-_0,_0,(n-e)/(i-e)):Y(t+_0,ca+$_+2.6,_t(i,bn.shut+2,n))}function lL(n,t){Mp(.55*_t(0,bn.rift,n)*(1-.7*_t(bn.shut,bn.shut+2,n)),I.time);const e=i=>n>=i&&n-t<i;e(bn.rift-.2)&&td(0,.9),e(bn.shut+.6)&&td(1,3),[220,330,415,554,659].forEach((i,s)=>{e(bn.rift+.7+s*.62)&&Zt(i,4.2-s*.4,.075,s?"sine":"triangle")})}function uL(n,t){M.st="walkto",M.v.set(0,0,0),M.p.copy(ex());const e=bn.rift+iL,i=_t(e+.3,e+sL,n),{cam:s}=Uu();n<e+.4?M.yaw=Pi(M.yaw,Math.PI/2+Math.atan2(s.x-M.p.x,s.z-M.p.z),9,t):M.yaw=Pi(M.yaw,oL,3,t),vn.rotation.x=Y(.24,-.62,i);const o=_t(e-.15,e+.5,n);tx(t,1-o,o)}function fL(n,t){const e=Uu(),i=_t(0,bn.rift+1.6,n),s=_t(bn.shut,bn.end+1,n);t.p.copy(e.cam).lerp(er(.2,1.7,10.4),i).lerp(er(1.6,3.4,19),s),t.f.copy(e.look).lerp(er(-.4,5.2,0),i).lerp(er(0,5.6,0),s),t.fov=Y(e.fov,or(56,70),i)}const hL={dur:bn.end,cut:!0,begin(){ix.flow=Hp(),$i("whole"),K_(kp()),Na.fill(!0),J_(!0)},update(n,t,e){Gp(0,_t(bn.rift,bn.rift+1.6,n)*(1-_t(bn.shut-1,bn.shut+.6,n)),1),Wp(cL(n)),qp(t),Xp(n<bn.rift?.4:n<bn.shut+1.2?0:.28),lL(n,t),Z_(n,t,-1,Na),uL(n,t),fL(n,e)},end(){Q_(),vn.rotation.x=0,Vp()}},sx=.9,dL=1.6,ox=2.3,rx=4.3,x0=4.9,Ad=5.4,Nu=6.9,na=7.7,pL=9.9,Gs=10.5,jc=11.1,mL=11.6,Ci=12.3,Hg=12.85,Vg=13.6,ac=13.7,Zp=15,jf=15.2,H0=16.3,_c=17.7,ax=20.4,jp=.09,Te={now:0,prev:-1},gL=n=>{Te.prev=n===0?-1:Te.now,Te.now=n},Ei=n=>Te.prev<n&&Te.now>=n,tn=(n,t)=>_t(n,n+t,Te.now),M0=[{at:0,a:[1.4,3.4,13.5,0,5,-6,44],b:[1,2.8,9.5,0,3.9,-6,44]},{at:sx-.3,a:[.7,2,6.2,.1,2.6,0,40],b:[.6,1.7,5.6,.1,2.9,0,40]},{at:ox+.75,a:[1.9,.9,3.7,-.4,5.2,-1.6,56],b:[1.9,.9,3.7,-.4,6.4,-2.2,56]},{at:rx-.2,a:[-1.9,2.7,3.7,1.2,2.55,0,38],b:[-2,2.7,3.9,1.2,2.5,0,38]},{at:Ad-.15,a:[.6,7.4,11,0,1.6,-2.4,46],b:[.4,6.6,9.4,0,1.8,-2,46]},{at:na-.1,a:[1.7,1.1,4.8,.9,2.3,-4,46],b:[1.7,.9,4.3,.9,2.7,-4,46]},{at:Gs-.45,a:[-8.6,1.7,-.4,5,2.5,-.8,40],b:[-8,1.6,-.3,5,2.5,-.7,40]},{at:Ci+jp,a:[1.1,.42,6.4,.3,1,-3,42],b:[1.1,.42,6.1,.3,.9,-3,42]},{at:Zp,a:[2.6,.7,4.8,0,15,-5,52],b:[2.6,.7,4.8,0,12,-4,52]},{at:H0,a:[3.6,5,-1.6,-.2,.4,.5,40],b:[4,6.2,-1.9,-.2,.4,.5,40]},{at:_c-.35,a:[1.5,2.5,.2,0,.6,1.35,34],b:[.95,2.05,.45,0,.62,1.4,32]}];function vL(n){var u;let t=M0.length-1;for(;M0[t].at>Te.now;)t--;const{at:e,a:i,b:s}=M0[t],o=((u=M0[t+1])==null?void 0:u.at)??ax,r=_t(e,o,Te.now),a=i.map((f,h)=>Y(f,s[h],r)),c=e>=Zp?F(0,0,4):Gi;n.p.set(a[0],a[1],a[2]).add(c),n.f.set(a[3],a[4],a[5]).add(c);const l=Math.max(1,1.3/le.aspect);n.fov=Math.min(95,2*q0.radToDeg(Math.atan(Math.tan(q0.degToRad(a[6]/2))*l)))}const _L=34,xL=.4,Jp=js.intensity,ur=F(0,0,4);function cx(n=0){M.st="sleep",M.down=1,M.v.set(0,0,0),M.yaw=Math.PI+Ve,M.p.copy(ur).setY(_L*(1-(1-n)**2)+xL),oi.rotation.x=1.42+2.4*n,oi.rotation.z=1.9*n+.12}const lx=()=>{Ra.forEach((n,t)=>n.rotation.x=t?-.5:.1),rl.forEach((n,t)=>n.rotation.x=t?.9:.15),vn.rotation.x=0};function ML(){cx(1-Se((Te.now-jf)/(H0-jf),0,1)),Ei(jf)&&Ce(1.1,1.8,500,.6),Ei(H0)&&($s(1.6),fn(.5),I.shake=.9,Sn(ur.clone().setY(.3),16,3.4),Un(ur.clone().setY(.6),16)),Ei(H0+.35)&&fn(1.1);const n=Te.now-_c,t=Te.now<_c?1:n<.12||n>.3&&n<.4?.35:Y(.8,0,_t(.4,2.1,n));Ei(_c)&&Zt(330,.12,.05,"triangle",180),Ei(_c+.4)&&Zt(262,1.9,.08,"sine",58),Lo(0,()=>{I.mode==="open"&&(lx(),qs.lit(t),qs.openTo(1),js.intensity=Jp*t)})}function ux(){oi.rotation.set(0,0,0),M.p.copy(ur),M.v.set(0,0,0),M.yaw=Math.PI+Ve,M.st="sleep",M.walk=0,js.intensity=Jp,C_(9)}const Rd="#14110e",Ks="#5e3420",Zi=5.4,Yo=3.5,ia=5,Ye=(n,t=0)=>{const e=Math.sin(n*91.7+t*47.3)*43758.5453;return e-Math.floor(e)},Gg=(n,t,e)=>{const i=new ai;return i.moveTo(-n/2,0),i.lineTo(n/2,0),i.lineTo(n/2,t*.18),i.lineTo(-n/2,t),new ci(i,{depth:e,bevelEnabled:!1}).translate(0,0,-e/2)},Cd=(n,t)=>{const e=new ai;return e.moveTo(-n/2,-t/2),e.lineTo(n/2,-t/2),e.lineTo(n/2,t/2-n/2),e.absarc(0,t/2-n/2,n/2,0,Math.PI),e},Wg=(n,t,e)=>{const i=Cd(n+e*2,t+e*2);return i.holes.push(Cd(n,t)),new ci(i,{depth:.2,curveSegments:7,bevelEnabled:!1})};function yL(n){const{put:t,lit:e}=n,i=(a,c,l,u,f,h)=>{const d=h?new np(Cd(l,u),7):new _n(l,u);f?e(d,p(a,c,.03)):t(d,Rd,p(a,c,.03))};return{win:(a,c,l,u,f,h)=>{const d=Ye(f,7)<.2,v=Ye(f,3)<.5?_.k3:_.k2;if(i(a,c,l,u,d,h),h)t(Wg(l,u,.15),v,p(a,c,0));else{for(const x of[-1,1])t(P(.15,u+.3,.2,.03),v,p(a+x*(l/2+.06),c,.1));t(P(l+.5,.2,.34,.04),v,p(a,c+u/2+.12,.13)),t(P(l+.25,.1,.46,.03),_.k0,p(a,c+u/2+.27,.16))}t(P(l+.55,.14,.44,.03),_.k3,p(a,c-u/2-.1,.18));for(const x of[-1,1])t(P(.12,.26,.26,.03),_.k1,p(a+x*l*.4,c-u/2-.28,.1));t(new ve(.05,u,.06),_.k0,p(a,c,.07));for(const x of[-.18,.16])t(new ve(l,.045,.06),_.k0,p(a,c+x*u,.07));if(!h&&Ye(f,5)<.4)for(const x of[-1,1]){const g=.25+Ye(f,8+x)*.8,m=p(a+x*(l/2+.12),c,.2,0,-x*g,Ye(f,11)<.3&&x>0?.09:0);for(let S=0;S<6;S++)t(P(l/2,u/6-.03,.05,.01),Ks,m.clone().multiply(p(x*l/4,(S-2.5)*(u/6),0)))}},shutter:(a,c)=>{t(new _n(a,3.6),Rd,p(0,1.8,.03)),c&&e(new _n(a-.3,c),p(0,c/2+.05,.05));for(let l=c+.15;l<3.6;l+=.3)t(P(a,.27,.12,.05),l%.6<.3?_.k2:"#4b4036",p(0,l,.12));t(new tt(.34,.34,a+.3,8),_.k3,p(0,3.85,.22,0,0,Math.PI/2));for(const l of[-1,1])t(P(.24,4.1,.34,.04),_.k1,p(l*(a/2+.1),2.05,.16))},door:a=>{i(a,1.75,1.2,2.5,!1,!0),t(Wg(1.2,2.5,.2),_.k3,p(a,1.75,0));for(const c of[-.42,-.14,.14,.42])t(P(.25,2.2,.08,.02),Ks,p(a+c,1.6,.08));for(const c of[.95,2.1])t(P(1.15,.13,.06,.02),_.k0,p(a,c,.14));t(new un(.07,6,5),_.b1,p(a+.38,1.55,.2));for(let c=0;c<3;c++)t(P(1.9-c*.2,.17,1-c*.3,.03),_.g1,p(a,.08+c*.15,.5-c*.15))}}}function SL(n){const{put:t,lit:e}=n;return{awning:(r,a,c,l)=>{const f=c/7;for(let h=0;h<7;h++){const d=r-c/2+f*(h+.5),v=h%2?"#6e5c45":Ks;t(P(f*.98,.06,1.5,.02),v,p(d,a,.72,.42)),t(P(f*.92,.3+Ye(l,h)*.12,.04,.01),v,p(d,a-.46,1.4))}for(const h of[-1,1])t(new ve(.05,.05,1.35),_.k0,p(r+h*c*.46,a-.38,.68)),t(new ve(.05,.05,1.1),_.k0,p(r+h*c*.46,a-.78,.5,-.8))},sign:(r,a,c)=>{t(new ve(.07,.07,1.5),_.k0,p(r,a+.75,.75)),t(new ve(.05,.05,1.3),_.k0,p(r,a+1.1,.55,.6));for(const u of[.55,1.25])t(new ve(.03,.3,.03),_.k0,p(r,a+.6,u));const l=p(r,a,.9,0,Math.PI/2);if(c){t(op(.44,.27,.12,12),_.b0,l);for(let u=0;u<8;u++){const f=u*Math.PI/4;t(P(.17,.17,.12,.02),_.b0,l.clone().multiply(p(Math.cos(f)*.5,Math.sin(f)*.5,0,0,0,f)))}}else{for(const u of[-1,1])t(P(1,.1,.12,.02),_.b0,l.clone().multiply(p(0,u*.45,0))),t(P(.1,1,.12,.02),_.b0,l.clone().multiply(p(u*.45,0,0)));t(P(.82,.82,.05,.01),Ks,l)}},lamp:(r,a)=>{t(new ve(.06,.06,.7),_.k0,p(r,a,.35)),t(new tt(.07,.3,.24,8),_.k3,p(r,a-.1,.7)),e(new un(.1,7,5),p(r,a-.24,.7))}}}function wL(n){const{put:t}=n;return{down:(r,a,c,l)=>{t(new tt(c,c,a,7),l,p(r,a/2,.36));for(let u=1.4;u<a;u+=2.3)t(new tt(c*1.35,c*1.35,.18,7),_.k3,p(r,u,.36)),t(P(c*3.4,.09,.3,.02),_.k0,p(r,u+.5,.18))},across:(r,a,c,l,u=.4)=>{t(gn(c,a,7),l,p(0,r,u,0,0,Math.PI/2));for(const f of[-1,1])t(P(.1,c*3,.5,.02),_.k0,p(f*a*.32,r-c*.4,.2))},valve:(r,a)=>{t(new Qe(.26,.045,5,12),Ks,p(r,a,.78));for(const c of[0,1.05,2.1])t(new ve(.5,.04,.04),Ks,p(r,a,.78,0,0,c));t(new tt(.06,.06,.4,6),_.b0,p(r,a,.6,Math.PI/2))},stairs:(r,a)=>{for(let c=0;c<a;c++){const l=Zi+.35+c*Yo,u=c%2?-1:1;t(P(r,.1,1.15,.02),_.k0,p(0,l,.72));for(let d=0;d<=6;d++)t(new ve(.045,.95,.045),_.k0,p((d/6-.5)*r,l+.5,1.26));for(const d of[.55,.98])t(new ve(r,.05,.05),_.k1,p(0,l+d,1.26));for(const d of[-1,1])t(new ve(.07,.07,1.4),_.k0,p(d*r*.42,l-.5,.55,-.85));if(c===a-1)continue;const f=Math.hypot(r*.75,Yo),h=Math.atan2(Yo,r*.75)*u;for(const d of[.55,1.15])t(P(f,.14,.05,.01),_.k1,p(0,l+Yo/2,d,0,0,h));for(let d=1;d<9;d++)t(new ve(.26,.04,.6),_.k2,p((d/9-.5)*r*.75*u,l+d/9*Yo,.85))}}}}function bL(n,t,e,i){n(P(t+.1,.35,.5,.05),_.k3,p(0,e-.5,.15));for(let r=-t/2+.35;r<t/2;r+=.62)n(P(.24,.42,.52,.04),_.k1,p(r,e-.12,.28));n(P(t+.3,.24,ia+1,.05),_.k2,p(0,e+.2,-2.1)),n(P(t+.5,.14,ia+1.3,.04),_.k0,p(0,e+.38,-2.05));const s=i%4;if(s===0)for(const r of[-1,0,1])n(Gg(t/3,1.9,ia-.4),_.r0,p(r*t/3,e+.4,-2.5));else if(s===1){n(new tt(1.35,1.35,2.3,11),Ks,p(.4,e+2.5,-1.9)),n(new Jc(1.55,.8,11),_.k1,p(.4,e+4.05,-1.9));for(const r of[1.7,2.5,3.3])n(new tt(1.4,1.4,.09,11),_.k0,p(.4,e+r,-1.9));for(const[r,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])n(new ve(.13,1.1,.13),_.k0,p(.4+r*.85,e+.85,-1.9+a*.85))}else if(s===2)n(Gg(ia,2.6,t),_.k1,p(0,e+.4,-2.5,0,-Math.PI/2)),n(P(1.1,1.3,.9,.05),_.k2,p(-.9,e+1.5,-.9)),n(new _n(.7,.8),Rd,p(-.9,e+1.5,-.43));else for(let r=-t/2+.5;r<t/2;r+=1.1)Ye(i,r)>.2&&n(P(.7,.5+Ye(i,r+1)*.4,.3,.05),_.k3,p(r,e+.75,.2));const o=(Ye(i,21)-.5)*t*.6;n(P(.9,3.4,.8,.06),_.r0,p(o,e+1.9,-3.4)),n(P(1.1,.24,1,.04),_.k0,p(o,e+3.6,-3.4));for(const r of[-.22,.22])n(rn([[.13,0],[.17,.7],[.12,.7]],7),Ks,p(o+r,e+3.7,-3.4))}function Jf(n,t,{x:e,z:i,ry:s,w:o,floors:r,i:a}){const c=p(e,0,i,0,s),l=(G,W,$,j=0)=>n.push(L(G,W,c.clone().multiply($),j)),u=(G,W)=>t.push(L(G,"#ffffff",c.clone().multiply(W),0,.3)),f={put:l,lit:u},{win:h,shutter:d,door:v}=yL(f),{awning:x,sign:g,lamp:m}=SL(f),{down:S,across:w,valve:y,stairs:U}=wL(f),R=Zi+r*Yo+.8,D=[_.k2,"#4a3a2d","#3a332b","#523829"][a*7%4];l(P(o,R,ia,.08),D,p(0,R/2-.1,-ia/2),3.5);for(let G=0;G<26;G++)l(P(.55,.2,.1,.03),G%3?D:_.k3,p((Ye(a,G)-.5)*(o-.6),.8+Ye(G,a)*(R-2),.02));const O=(Ye(a,40)-.5)*o*.5,A=Zi+1+Ye(a,41)*(R-Zi-3);l(P(1.5,1.1,.08,.02),Ks,p(O,A,.03,0,0,.05)),l(P(o,.7,.4,.06),_.k1,p(0,.3,.05),.9);for(const G of[-1,1])l(P(.55,R-.6,.36,.06),_.k3,p(G*(o/2-.27),R/2-.3,.08),4),l(P(.75,.3,.5,.05),_.k1,p(G*(o/2-.27),Zi-.75,.12));l(P(o+.15,.4,.55,.06),_.k3,p(0,Zi-.35,.15)),l(P(o+.3,.12,.75,.03),_.k0,p(0,Zi-.1,.2));const b=a%3;if(b===0)d(o*.62,Ye(a,30)<.6?.7:0);else if(b===1)v(-o*.24),h(o*.17,2.3,1.7,2,a+60);else for(const G of[-1,1])h(G*o*.2,2.2,1.5,2.6,a+70+G,!0);b&&x(b===1?o*.17:0,4.05,b===1?2.6:o*.72,a),g(o*(a%2?.36:-.36),3.55+(b?2.6:1.9),a%2),m(b===1?-o*.24:o*.34,3.9);const z=o>5.5?3:2;for(let G=0;G<r;G++)for(let W=0;W<z;W++)Ye(a,G*9+W)>.12&&h(((W+.5)/z-.5)*(o-1.1),Zi+1.75+G*Yo,1,1.75,a*31+G*7+W,G===r-1);return a%3===1||a%5===0?U(o*.72,Math.min(3,r)):(w(Zi+.35,o,.2,_.r1),y(o*.1,Zi+.35)),S(-o/2+.75,R,.13,_.b0),a%2&&S(o/2-.7,R-2,.2,_.r1),bL(l,o,R,a),R}const Xg=.62,Qf=.95,ga=13,va=-34;function EL(n,t){const e=[];for(let o=ga,r=0;o>va;o-=Xg,r++)for(let a=-t-3;a<t;a+=Qf)e.push([a+r%2*Qf*.5,o]);const i=new Wi(L(P(Qf-.06,.2,Xg-.06,.05),"#ffffff",null,0,0),Vn({roughness:.42,metalness:.25}),e.length),s=new Lt;e.forEach(([o,r],a)=>{i.setMatrixAt(a,p(o,-.125+Ye(a)*.03,r,(Ye(a,1)-.5)*.03,0,(Ye(a,2)-.5)*.03)),i.setColorAt(a,s.set([_.k1,_.k2,"#39322b",_.g0][Math.floor(Ye(a,3)*4)]))}),i.receiveShadow=!0,i.frustumCulled=!1,n.add(i)}function TL(n){const t=[L(P(70,.3,90,.02),_.k0,p(0,-.4,-15))];for(const e of[-2.7,-1.5])t.push(L(P(.13,.1,ga-va,.03),_.k3,p(e,.01,(ga+va)/2)));for(let e=ga;e>va;e-=1.9)t.push(L(P(1.7,.06,.26,.02),_.k0,p(-2.1,-.005,e)));for(const e of[7.5,-3.6,-12,-21]){t.push(L(P(1.3,.05,.9,.02),_.k3,p(2.9,0,e)));for(let i=-4;i<=4;i++)t.push(L(new ve(.07,.05,.7),"#0d0b09",p(2.9+i*.13,.015,e)))}n.add(Et(t))}function AL(n,t,e){const i=new _n(t*2,ga-va).rotateX(-Math.PI/2).translate(0,.022,(ga+va)/2),s=new me(i,new De({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 w;varying vec3 e;const vec3 O=vec3(${Gi.toArray().map(o=>o.toFixed(1))});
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
      }`}));s.renderOrder=1,n.add(s)}function RL(n,t,e){EL(n,t),TL(n),AL(n,t,e)}function CL(n,t){const e={t:{value:0},k:{value:1}};return{m:new me(new _n(n,t),new De({uniforms:e,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float t,k;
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
      }`})),u:e}}const Pd="#5e3420";function PL(n,t){const e=t+.9,i=(s,o,r,a)=>n.push(L(s,o,r,a));i(P(4,9.5,13,.1),_.k1,p(t+4.2,10,0)),i(P(4.6,1.1,13,.1),_.k2,p(t+2.7,5.6,0));for(const s of[-1,1]){i(P(4,5.4,2.6,.1),_.k2,p(t+2.6,2.6,s*5.1),2),i(new tt(.62,.72,5.2,9),_.k3,p(t+.7,2.6,s*4.2),2);for(const o of[1.1,3,4.8])i(new tt(.8,.8,.24,9),_.b0,p(t+.7,o,s*4.2));i(aa(.8,2.9),Pd,p(t-.1,1.45,s*6)),i(new Qe(1,.17,6,10,Math.PI/2),_.b0,p(t-.1,3,s*5,0,s*-Math.PI/2))}for(let s=0;s<11;s++){const o=s/10*Math.PI;i(P(.8,.95,1.05,.06),s%2?_.k3:_.r0,p(e-.2,3.6+Math.sin(o)*1.75,Math.cos(o)*3.5,0,0,0))}for(let s=-3;s<=3;s+=1)i(new tt(.1,.1,5.2,6),_.k0,p(t+.62,2.5,s));for(const s of[1.2,3])i(new ve(.12,.16,7.2),_.k0,p(t+.6,s,0));for(const[s,o,r]of[[6.7,.34,_.r1],[7.7,.22,_.b0],[8.4,.22,_.b0]])i(gn(o,13,9),r,p(t+1.7,s,0,Math.PI/2));for(const s of[-3,0,3])i(new tt(.5,.5,.2,14),_.b1,p(t+1.3,7.2,s,0,0,Math.PI/2)),i(new tt(.4,.4,.22,14),_.s,p(t+1.27,7.2,s,0,0,Math.PI/2)),i(new ve(.04,.34,.05),_.k0,p(t+1.14,7.28,s+.05,.5)),i(P(.6,3.4,.8,.06),_.k3,p(t+2.2,11,s))}function qg(n,t,e,i,s=.035){const r=a=>{const c=a/9;return[t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c-i*4*c*(1-c),t[2]+(e[2]-t[2])*c]};for(let a=0;a<9;a++)n.push(L(At(r(a),r(a+1),s,4),"#120f0c"));return r}function LL(n,t,e){const i=e+.1;for(const[s,o,r,a,c]of[[9.2,8.4,8,4.5,1.5],[8.7,9.8,9,6,1.1],[8.2,9,-7,-9,1.7],[10.4,9.6,-8,-11,1.2],[9.5,8.8,-16,-15,1.4],[8.6,9.4,-24,-22,1.4]])qg(n,[-i,s,r],[i,o,a],c);for(const[s,o]of[[8.6,6.5],[8.4,-8],[8.6,-17],[8.6,-26]]){const r=qg(n,[-i,s,o],[i,s,o],1.4),[a,c]=r(4.5);n.push(L(new ve(.04,.5,.04),_.k0,p(a,c-.25,o)),L(new tt(.1,.5,.34,9),_.k3,p(a,c-.6,o)),L(new tt(.52,.52,.06,9),_.b0,p(a,c-.78,o))),t.push(L(new un(.17,8,6),"#ffffff",p(a,c-.86,o)))}}function $g(n,t,e,i,s){const o=(c,l,u)=>n.push(L(c,l,u)),r=t*2+2,a=8;for(const[c,l,u,f]of[[.35,0,.42,_.r1],[.2,.75,.22,_.b0],[.95,.5,.16,_.k3]])o(gn(u,r,9),f,p(0,e+c,i+l,0,0,Math.PI/2));for(const c of[-.5,1.1]){for(const l of[-.2,1.4])o(P(r,.14,.14,.02),_.k0,p(0,e+l,i+c));for(let l=0;l<=a;l++){const u=-r/2+l/a*r;o(new ve(.09,1.6,.09),_.k0,p(u,e+.6,i+c)),l<a&&o(At([u,e-.2+l%2*1.6,i+c],[u+r/a,e+1.4-l%2*1.6,i+c],.05),_.k0)}}for(const c of s){for(let l=0;l<7;l++)o(new Qe(.09,.028,4,7),_.k0,p(c,e-.35-l*.16,i,0,l%2*1.57));o(new Qe(.2,.05,5,9,4.3),_.k3,p(c,e-1.6,i,0,0,2.4))}}function IL(n,t){const e=(s,o,r,a=.7)=>n.push(L(s,o,r,a));for(const[s,o,r]of[[-t+.6,11.2,0],[t-.7,9.6,1],[-t+.7,-7.4,1],[t-.7,-11.8,0],[-t+.7,-16.6,0],[t-.6,-17.5,1],[-t+.7,-23,1]])if(r)e(aa(.45,1.25),Pd,p(s,.62,o)),e(aa(.45,1.25),_.k3,p(s-Math.sign(s)*.7,.62,o+.75)),e(aa(.42,1.2),_.k2,p(s,.42,o+1.9,0,.3,Math.PI/2));else{e(P(1.1,.9,1.2,.06),_.k2,p(s,.45,o,0,.15)),e(P(.8,.7,.8,.05),Pd,p(s,1.25,o-.1,0,-.3));for(const a of[-.45,.45])e(P(1.16,.94,.1,.02),_.b0,p(s,.46,o+a,0,.15))}const i=p(-2.1,0,-19);for(const[s,o,r]of[[P(1.7,1,2.4,.08),_.k3,p(0,1,0)],[P(1.9,.14,2.6,.04),_.k0,p(0,1.52,0)],[new mu(.75,0),_.k1,p(0,1.5,.3)],...[-.75,.75].flatMap(a=>[-.6,.6].map(c=>[new tt(.3,.3,.14,10),_.k0,p(c,.32,a,0,0,Math.PI/2)]))])e(s,o,i.clone().multiply(r))}function DL(n,t,e){const s=(r,a,c,l)=>n.push(L(r,a,c,l));for(const r of[-1,0,1]){const a=new ai;a.moveTo(-2.4,0),a.lineTo(2.4,0),a.lineTo(2.4,11),a.lineTo(-2.4,11);const c=new Z0;c.moveTo(-1.6,0),c.lineTo(-1.6,6),c.absarc(0,6,1.6,Math.PI,0,!0),c.lineTo(1.6,0),a.holes.push(c),s(new ci(a,{depth:2,curveSegments:8,bevelEnabled:!1}),_.k1,p(r*4.8,0,-31)),s(P(.7,11,.5,.06),_.k3,p(r*4.8+2.4,5.5,-31+2.1))}s(P(e*2+3,.5,3,.06),_.k3,p(0,11.2,-30));for(let r=-e;r<=e;r+=.9)s(new ve(.1,1,.1),_.k0,p(r,12,-31+2.3));s(new ve(e*2+2,.12,.12),_.k0,p(0,12.5,-31+2.3));const o=p(0,15,-31+1.4);s(new Qe(3.2,.3,6,22),_.k3,o),s(new Qe(1.1,.25,6,14),_.b0,o);for(let r=0;r<8;r++){const a=r*Math.PI/4;s(P(6.3,.2,.2,.03),_.k2,p(0,15,-31+1.4,0,0,a/2+.2)),s(P(.6,.6,.6,.05),_.k2,p(Math.cos(a)*3.55,15+Math.sin(a)*3.55,-31+1.4,0,0,a))}for(const r of[-1,1])s(At([r*3.6,11.4,-31+1.4],[0,15,-31+1.4],.22,6),_.k0);for(const r of[-2.4,2.4])t.push(L(new un(.2,8,6),"#ffffff",p(r,7.6,-31+2.6)))}function UL(n){const t=[[-13,-26,1.6,30],[13,-34,1.9,33],[-3.5,-50,2.4,34],[17,-14,1.4,27],[6,-58,2,30],[-20,-46,2,36]].map(([e,i,s,o])=>{const r=[[s*1.35,0],[s*1.3,2],[s,2.4],[s*.72,o],[s*.95,o+.2],[s*1.02,o+1],[s*.62,o+1]];n.push(L(rn(r,12),_.k2,p(e,0,i)));for(let a=1;a<6;a++){const c=s*(1-.047*a)*1.07;n.push(L(new tt(c,c,.3,12),a%2?_.r0:_.k0,p(e,o*a/6,i)))}for(let a=2.5;a<o;a+=.55)n.push(L(new ve(.42,.05,.05),_.k0,p(e,a,i+s*1.02)));return F(e,o+1.2,i)});for(let e=0;e<22;e++){const i=e%2?1:-1,s=8-e*3,o=17+Ye(e,50)*9,r=i*(13.5+Ye(e,51)*4),a=e>16;i<0&&s>-9||(n.push(L(P(5.5,o,6.4,.1),_.k1,p(a?i*(3+Ye(e,52)*6):r,o/2-(a?5:0),a?-42-e:s))),n.push(L(new tt(.1,3.6,2.6,4),_.k2,p(a?i*(3+Ye(e,52)*6):r,o+1.3-(a?5:0),a?-42-e:s,0,Math.PI/4))))}return t}const ti=6.2,NL=-36,th=6.6,FL=F(ti+1.1,2.4,0),OL=F(0,6,-9),zL=F(-10,5,0),kL=[[ti-.6,5.9,-8.4,-1],[-ti+.6,5.9,9,1],[2.9,.1,-3.6,0],[2.9,.1,7.5,0],[-ti+.5,4.2,-14,1],[2.9,.1,-12,0]];function BL(n,t){let e=0;for(const i of[-1,1])for(let s=14;s>NL;){e++;const o=5+Ye(e,2)*1.6,r=2+Math.floor(Ye(e,4)*3),a=s-o/2;if(s-=o+.05,Math.abs(a)<th+o/2-.9){a<0&&(s=Math.min(s,-th));continue}Jf(n,t,{x:i*(ti+Ye(e,1)*.45),z:a,ry:-i*Math.PI/2,w:o,floors:r,i:e})}for(const i of[-5.6,0,5.6])Jf(n,t,{x:-14,z:i,ry:Math.PI/2,w:5.6,floors:3,i:40+Math.round(i)});for(const[i,s]of[[-1,52],[1,55]])Jf(n,t,{x:-9.7,z:i*th,ry:i<0?0:Math.PI,w:6.4,floors:3,i:s})}function HL(){const n=new Qt,t=[],e=[],i={t:{value:0},fire:{value:1},fog:{value:new Lt}};n.position.copy(Gi),BL(t,e),PL(t,ti),LL(t,e,ti),$g(t,ti,9.6,10,[-3.4,3.8]),$g(t,ti,10.4,-13,[-2.2,1.6,4]),IL(t,ti),DL(t,e,ti);const s=UL(t);n.add(Et(t));const o=Et(e,new In({color:"#ff9b3d",vertexColors:!0}));o.castShadow=!1,o.material.color.multiplyScalar(.95),n.add(o),RL(n,ti,i);const r=CL(7.4,5.2);r.m.position.copy(FL),r.m.rotation.y=-Math.PI/2;const a=new So("#ff9a48",60,17,1.6),c=new So("#ffb469",70,20,1.7),l=new So("#e08a45",40,14,1.6);return a.position.set(ti-.4,2.8,0),c.position.copy(OL),l.position.copy(zL),n.add(r.m,a,c,l),Mt.add(n),{g:n,fire:r,fireL:a,lampL:c,laneL:l,waterU:i,smokeUp:u=>VL(u,s)}}function VL(n,t){for(const e of t)Math.random()<n*2.4&&Le.emit({p:e.clone().add(Gi),v:F(1.4,2.6,.4),l:6,s0:2.4,s1:11,a:.55,c:"#3a3027",dr:.1});Math.random()<n*5&&Le.emit({p:F(Math.random()*26-15,17+Math.random()*4,Math.random()*-30+3).add(Gi),v:F(1.3,.1,.3),l:6,s0:5,s1:11,a:.4,c:"#4b3e31",dr:.02});for(const[e,i,s,o]of kL)Math.random()<n*7&&Le.emit({p:F(e,i,s).add(Gi),v:o?F(o*1.3,-1.7,.1):F(.25,1.1,.1),l:1.5,s0:.16,s1:1.5,a:.2,c:"#8c7860",dr:.9})}const Ld=1.05,GL=(n,t,e)=>F(n,t,e).add(Gi);function WL(n,t){const e=t/Ld%1;n.work(e<.62?_t(.1,.62,e):1-Se((e-.62)/.12,0,1)**2)}function XL(n,t){const e=Ot.localToWorld(F(0,1.5,0)).sub(Gi);if(n.workers.forEach((i,s)=>{const o=tn(i.when,.28),r=tn(ac-.35+s*.05,.3),a=o*(1-r),c=Te.now<x0?Te.now:Te.now>ac?Te.now-ac:x0;WL(i,c);const l=M.p.clone().sub(Gi).sub(i.g.position),u=Math.atan2(l.x,l.z);i.g.rotation.y=i.home,i.head.rotation.y=il(u-i.home)*a,i.look(a);const f=i.head.localToWorld(F(0,.32,.5)).sub(Gi),h=s>5?1-tn(na-.3,.2):1;i.ray.aim(f,e,a*h*(n.shade?.1:.42)),Ei(i.when)&&(Zt(170-s*5,.09,.16,"square",120),Ce(.1,1.6,1900)),Ei(i.when+.2)&&Zt(1250,.04,.07,"square",900)}),Te.now<x0||Te.now>ac+.5){const i=(Te.now<x0?Te.now:Te.now-ac)/Ld-.74;if(Math.floor(i)!==Math.floor(i-t/Ld)&&i>0){fn(.55),Zt(75,.14,.22,"sine",40);for(const s of n.workers.slice(0,4))Un(s.g.localToWorld(F(.4,1.1,1.2)),4)}}}function qL(n){const t=n.friend,e=tn(ox,.5)*(1-tn(rx,.5)),i=tn(Nu-.2,.7);t.g.position.set(1.75+i*2.1,0,.1+i*1.6),t.g.rotation.y=-Math.PI/2-i*.35,t.head.rotation.x=-e*.8+i*.45,t.b.rotation.x=-e*.1+i*.08,t.look(.12)}function $L(n){const[t,e]=n.guards,i=Se((Te.now-na)/(pL-na),0,1),s=tn(Ci+.5,2.2);for(const v of n.guards)v.g.visible=Te.now>=na-.1;const o=Y(-19,-2.3,i)-s*9,r=v=>tn(v-.32,.26)*(1-tn(v,.12)),a=r(Gs),c=r(jc),l=tn(mL-.15,.2),u=tn(Ci-.3,.3)*(1-s),f=1-l,h=(v,x)=>[Y(1.1,.5,Math.max(x,v*.4)),Y(1.15,2.9,v)*f+x*2.05,Y(.7,1.1,x)],d=3.2;t.pose(-.75-u*.2,o-u*.7,.1,h(a,l),.45*f,a*-.2+l*.16,d),e.pose(1.5,o-.5-u*.2,-.3,h(c,l*.6),.45*f,c*-.2+l*.1,d);for(let v=0;v<5;v++)Ei(na+.15+v*.52)&&($s(.5+v*.14),I.shake=Math.max(I.shake,.06+v*.03),Sn(GL(0,.2,o),3,1.6))}const YL=F(-.54,1.08,.1),KL=F(-.24,2.3,.6),ZL=F(-.62,3.02,.52),jL=F(.5,1.08,.06),JL=F(.36,1.72,.55),Id=(n,t,e)=>F(n,t,e).add(Gi);function QL(n){for(const[e,i]of[[Gs,1],[jc,1.3],[Ci,.8]])Ei(e)&&($s(i),fn(.6),I.shake=.5,Un(M.p.clone().setY(1.8),14));Ei(Ci)&&(Zt(520,.5,.16,"sawtooth",90),Ce(.45,2.6,2600));const t=[Gs,jc,Ci].some(e=>Te.now>=e&&Te.now<e+jp);Xi.toneMappingExposure=t?0:n}function tI(){const n=tn(Nu+.2,.8),t=tn(Gs,.1),e=tn(jc,.12),i=tn(Ci+.5,2.2);M.st="walkto",M.v.set(0,0,0),M.p.copy(Id(-.9+n*.7,0,t*.35+e*.25-i*9)),M.yaw=Y(Math.PI/2,Math.PI*.9,n),M.down=t*.25+e*.4}function eI(){const n=tn(dL,.4),t=tn(Gs,.1)*(1-tn(Gs+.12,.4)),e=tn(jc,.12);vn.rotation.x=-.72*n*(1-tn(Nu,.5))+t*.5+e*.35,vn.rotation.z=t*.35-e*.3,Ot.rotation.x=-t*.4-e*.12,Np(),qs.lit(1),kn.position.copy(jL).lerp(JL,tn(Gs,.12)*(1-tn(Ci+.3,.6))),as.position.copy(YL).lerp(KL,tn(sx,.4)).lerp(ZL,n),as.position.y+=Math.sin(Te.now*2.2)*.03-t*.25,Lu(),as.quaternion.copy(xp.quaternion),_p.updateMatrixWorld()}function nI(n){const{arm:t}=n;n.fallen||(n.fallen=!0,$i("torn"),t.visible=!0);const e=Se((Te.now-Ci)/(Hg-Ci),0,1),i=Se((Te.now-Vg)/.45,0,1)**2;t.position.set(Y(-.6,.35,e),Y(2.6,.07,e*e),Y(0,2.7,e)),t.rotation.set(Y(5,.1,e),0,Y(.4,.2,e)+i*1.3),Ei(Hg)&&(fn(1.25),Un(Id(.35,.2,2.7),10),Sn(Id(.35,.1,2.7),4,1.2)),Ei(Vg+.42)&&fn(.9)}const Qp=new Lt("#ff9430");function Yg(n,t,e=0){const i=new Qt,s=new Qt,o=new Qt,r=Vn({side:Pe});i.add(s),s.add(Et(iI(n,t,e),r)),o.position.set(0,2.02,.04),s.add(o);const a=wu({color:["#55493c","#4a4036","#5e4a38"][e%3],dark:"#2c251f",trim:t,m:r});a.g.scale.setScalar(1.12),o.add(a.g);const c=[-1,1].map(f=>{const h=eu(.075,n,1.5,r),d=eu(.062,_.k2,1.5,r),v=Et([L(P(.16,.16,.18,.03),t),L(P(.06,.12,.08,.02),_.k0,p(.08,0,.06))]);return s.add(h,d,v),{s:f,a:h,f:d,fist:v}}),l=(f,h,d,v)=>{const{s:x,a:g,f:m,fist:S}=c[f],w=F(x*.46,1.78,0),y=F(x*h,d,v),U=w.clone().lerp(y,.5).add(F(x*.16,-.12,-.14));qi(g,w,U),qi(m,U,y),S.position.copy(y)},u=f=>a.eye.color.copy(Qp).multiplyScalar(Y(.3,3.4,f));return l(0,.62,1.05,.15),l(1,.62,1.05,.15),u(0),{g:i,b:s,head:o,arms:c,hand:l,look:u}}function iI(n,t,e){const i=e%2?[L(new tt(.2,.2,.62,8),_.r0,p(0,1.5,-.4)),...[1.3,1.68].map(s=>L(new tt(.22,.22,.05,8),t,p(0,s,-.4))),L(new tt(.05,.05,.5,6),_.k0,p(.12,1.98,-.42))]:[L(P(.52,.48,.24,.05),_.k1,p(0,1.52,-.38)),...[-.16,.16].map(s=>L(P(.06,.56,.28,.02),t,p(s,1.52,-.38)))];return[qn([[1.02,.28,.24,.24],[1.3,.34,.3,.26],[1.8,.42,.28,.28],[1.98,.22,.16,.18]],"#2a231d"),qn([[1.42,.4,.37,.3],[1.86,.44,.28,.3]],n,ks),qn([[1.2,.35,.33,.26],[1.44,.38,.35,.28]],_.k3,ks),qn([[.5,.42,.4,.3],[1.14,.32,.3,.26]],["#5a3d28","#4c3826","#63452e"][e%3],ks),qn([[.62,.4,.3,.36],[1.14,.31,.26,.28]],n,{from:2,to:6}),L(P(.72,.1,.6,.03),t,p(0,1.16,0)),L(P(.16,.16,.08,.02),_.b1,p(0,1.16,.32)),...Ca(-1,-.48,1.8,.2,n,_.k2),...Ca(1,.48,1.8,.2,n,_.k2),...Eu([[-.28,1.72,.2],[.28,1.72,.2],[-.22,1.3,.24],[.22,1.3,.24]],.024),Co([[.1,1.95,-.3],[.4,2.02,-.2],[.42,1.7,.1],[.26,1.5,.28]],.03,_.k0),...i,...[-.18,.18].flatMap(s=>[L(new tt(.07,.06,.9,7),_.k1,p(s,.62,0)),L(new un(.09,6,5),_.k3,p(s,.5,.02)),L(new tt(.09,.1,.24,7),_.k2,p(s,.24,0)),L(P(.2,.13,.4,.03),_.k0,p(s,.07,.07))])]}function sI(n){const t=new Qt;t.add(Et([L(new tt(.035,.035,.9,6),_.b0,p(0,0,.35,Math.PI/2)),L(P(.5,.26,.26,.04),_.k3,p(0,0,.8))])),n.b.add(t);const e=Et([L(P(1.3,.9,.7,.06),_.k1,p(0,.45,0),.8),L(P(1.5,.18,.85,.04),_.b0,p(0,.95,0))]);return e.position.z=1.25,n.g.add(e),i=>{const s=Y(1.3,2.75,i),o=Y(.72,.3,i);n.hand(1,.4,s,o),n.hand(0,.3,1.25,.6),t.position.set(.4,s,o),t.rotation.x=Y(.12,-1.1,i),n.b.rotation.x=Y(.2,-.06,i)}}function Kg(){const n=qo(0,0,{big:!0});return xn.pop(),Mt.remove(n.mark),n.pose=(t,e,i,s,o,r,a)=>{n.rg.rotation.x+=Math.hypot(t-n.p.x,e-n.p.z)*2,n.p.set(t,0,e),n.g.position.copy(n.p),n.g.rotation.y=i,n.b.rotation.x=r;for(const c of n.arms){c.h.set(c.s*s[0],s[1],s[2]);const l=F(c.s*.78,1.85,0),u=l.clone().lerp(c.h,.5).add(F(c.s*.3,.12,-.12));qi(c.a,l,u),qi(c.f,u,c.h),c.cl.position.copy(c.h),c.jaws.forEach((f,h)=>f.rotation.y=(h?1:-1)*o)}n.mg.color.copy(Qp).multiplyScalar(a)},n}function oI(){const n=new Qt,t=Vn({side:Pe}),e=Et(bu(),t),i=Et(dp(),t),s=Et(pp(),t),o=F(.1,.62,0),r=F(0,1.24,0);return e.up0=i.up0=F(0,1,0),qi(e,F(),o),qi(i,o,r),s.position.copy(r),n.add(e,i,s),n.scale.copy(Ot.scale),n.add(Et([Co([[0,.05,0],[.08,-.1,.04],[.02,-.26,.1]],.025,_.b1),Co([[0,.05,0],[-.07,-.08,-.03],[-.13,-.2,0]],.02,_.k0)])),n}function rI(){const n=new tt(.5,.09,1,20,1,!0);n.translate(0,.5,0);const t={k:{value:0},c:{value:Qp}},e=new me(n,new De({transparent:!0,depthWrite:!1,side:Pe,blending:ri,uniforms:t,vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform float k;uniform vec3 c;void main(){gl_FragColor=vec4(c*k*(.42-.26*y)*smoothstep(1.,.9,y),1.);}"}));e.frustumCulled=!1,e.renderOrder=8;const i=F(0,1,0);let s=!0;return{m:e,aim:(o,r,a)=>{e.visible=s||a>.01,s=!1;const c=r.clone().sub(o),l=c.length()||.01;e.position.copy(o),e.quaternion.setFromUnitVectors(i,c.divideScalar(l)),e.scale.set(1,l,1),t.k.value=a}}}const $r={fog:"#4d3f31",near:13,far:62,sun:1.5,hemi:1.15},aI=70,cI=40,lI={sun:.25,hemi:.35};let dn=null,Si=null;function uI(){const n=HL(),{g:t}=n,e=Yg(Zg[0],Zg[1],2),i=[];for(let r=0;r<8;r++){const a=r%2?1:-1,c=[-5.4,-5.4,-9.6,-9.6,-14,-14,6.3,6.3][r],l=Yg(["#40372e","#54402f","#4a4036"][r%3],"#7a5b2c",r);l.g.position.set(a*(ti-1.9),0,c),l.home=a*Math.PI/2,l.work=sI(l),l.when=Ad+(Nu-Ad)*Math.sqrt([0,2,1,4,5,6,3,7][r]/7)*.9,l.ray=rI(),t.add(l.g,l.ray.m),i.push(l)}const s=[Kg(),Kg()],o=oI();return t.add(e.g,o,...s.map(r=>r.g)),{stage:n,g:t,friend:e,workers:i,guards:s,arm:o,fallen:!1,shade:!1}}const Zg=["#5b4e40","#a67c3a"];function fI(){dn??(dn=uI()),Si={fog:Mt.fog.color.clone(),near:Mt.fog.near,far:Mt.fog.far,sky:en.fog.value.clone(),sun:Je.intensity,hemi:Vi.intensity,ash:Kn.k.value,exposure:Xi.toneMappingExposure},dn.g.visible=!0,dn.fallen=!1,dn.arm.visible=!1,$i("whole"),Le.L.length=0,Kn.k.value=0,Mt.fog.color.set($r.fog),Mt.fog.near=$r.near,Mt.fog.far=$r.far,en.fog.value.set($r.fog),dn.stage.waterU.fog.value.set($r.fog);for(let n=0;n<240;n++)dn.stage.smokeUp(1/30),Le.up(1/30)}function fx(){dn.g.visible=!1,Mt.fog.color.copy(Si.fog),Mt.fog.near=Si.near,Mt.fog.far=Si.far,en.fog.value.copy(Si.sky),Kn.k.value=Si.ash,Je.intensity=Si.sun,Vi.intensity=Si.hemi,Xi.toneMappingExposure=Si.exposure}function hI(){Si&&(fx(),Si=null,$i("armed"),Le.L.length=0,I.shake=0,ux())}function dI(n){const{stage:t}=dn;dn.shade=Te.now>Gs-.45&&Te.now<Ci+jp;const e=dn.shade?lI:$r;Je.intensity=e.sun,Vi.intensity=e.hemi;const i=1+.06*Math.sin(Te.now*17)+.05*Math.sin(Te.now*29);t.fire.u.k.value=(dn.shade?.72:.6)*i,t.fire.u.t.value=Te.now,t.fireL.intensity=55*i,t.lampL.intensity=dn.shade?0:aI,t.laneL.intensity=dn.shade?5:cI,t.waterU.t.value=Te.now,t.waterU.fire.value=(dn.shade?1.25:.9)*i,t.smokeUp(n),tI(),Lo(0,()=>{I.mode!=="open"||!dn.g.visible||(eI(),Mt.updateMatrixWorld(),XL(dn,n))}),qL(dn),$L(dn),QL(Si.exposure),Te.now>=Ci&&nI(dn)}function pI(n,t,e){gL(n),n<Zp?dI(t):(dn.g.visible&&(fx(),Le.L.length=0,Kn.k.value=0),ML()),vL(e)}const mI={dur:ax,begin:fI,update:pI,end:hI};function gI(){const n={t:{value:0},open:{value:0},part:{value:0},asp:{value:1},mid:{value:new at},half:{value:new at(.1,.02)},roll:{value:0}},t=new me(new _n(2,2),new De({uniforms:n,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 p;uniform float t,open,part,asp,roll;uniform vec2 mid,half_;${fp}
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
      }`.replaceAll("half_","halfS")}));n.halfS=n.half,t.frustumCulled=!1,t.renderOrder=50,t.visible=!1,Mt.add(t);const e=[0,1,2,3].map(()=>new k),i=[0,1,2,3].map(()=>new k);return t.onBeforeRender=()=>{const s=le.aspect;e.forEach((l,u)=>i[u].copy(l).project(le));const[o,r,a,c]=i;n.asp.value=s,n.mid.value.set((o.x+r.x)/4+a.x/2,(o.y+r.y)/4+a.y/2),n.roll.value=Math.atan2(r.y-o.y,(r.x-o.x)*s),n.half.value.set(Math.hypot((r.x-o.x)*s,r.y-o.y)/2,Math.hypot((c.x-a.x)*s,c.y-a.y))},{m:t,u:n,eye:e}}const hx=.7,bo=1.3,dx=3,tm=5.7,cu=7.7,V0=8.7,Eo=10,sa=11.2,G0=12.05,jg=12.3,px=14,mx=F(0,.28,.4),vI=[F(-.2,.28,.24),F(.2,.28,.24),mx,F(0,.35,.385)],_I=.55,xI=.22,MI=F(.12,.3,.16),yI=F(.08,1.45,.42),SI=F(.75,1.75,.75),wI=F(.62,2.12,.12),W0=gl.pins.map(n=>n.clone()),bI=new ue().makeRotationFromEuler(new Ln(1.5,.7,.5)),Jg=new ue,EI=new Dn,Qg=new Dn,lu=F(),t2=F(),TI=F(1,1,1),AI=F(0,1,0),RI=F(-1.15,.16,.75);let To=null,us=0,em=-1,gx=1;const ji=n=>em<n&&us>=n,pn=(n,t)=>_t(n,n+t,us);function CI(){const n=an.clone();return Mt.add(n),{sky:gI(),prop:n}}function PI(){To??(To=CI()),em=-1,gx=Kn.k.value,Kn.k.value=0,Le.L.length=0,$i("torn"),To.prop.visible=!0,To.sky.m.visible=!1}function LI(){To.sky.m.visible=To.prop.visible=!1,Kn.k.value=gx,Le.L.length=0,I.shake=0,gl.pins.forEach((n,t)=>n.copy(W0[t])),$i("armed"),ux()}const II=()=>.12*pn(hx,.5)+.88*pn(bo+.4,1.2)+.25*pn(Eo,.1);function DI(){const n=pn(cu,1.1);cx(),M.p.y*=1-n,oi.rotation.x*=1-n,oi.rotation.z*=1-n,Lo(0,()=>{if(I.mode!=="open")return;const t=[...Ra,...rl],e=t.map(r=>r.rotation.x),i=pn(jg+.3,1.2)*xI,s=II();lx(),t.forEach((r,a)=>r.rotation.x=Y(r.rotation.x,e[a],n)*(1-i)),Ot.position.y+=i*1.05;const o=pn(cu+.6,.5)*(1-pn(Eo+.1,.5));vn.rotation.x=Y(0,_I,n)-pn(jg,.8)*.7,vn.rotation.y+=o*-.6,qs.lit(s),qs.openTo(1),js.intensity=Jp*Math.min(s,1),UI(),Mt.updateMatrixWorld(),FI()})}function UI(){const{prop:n}=To,t=pn(V0-.6,.55),e=pn(V0+.2,Eo-V0-.2)**1.5;if(Ot.updateWorldMatrix(!0,!1),us<Eo){Jg.compose(ur,EI.setFromAxisAngle(AI,M.yaw),TI),bI.clone().setPosition(RI).premultiply(Jg).decompose(n.position,n.quaternion,n.scale),Ot.matrixWorld.clone().multiply(an.matrix.compose(an.position,an.quaternion,an.scale)).decompose(lu,Qg,t2),n.position.lerp(lu,e),n.position.y+=Math.sin(e*Math.PI)*.35,n.quaternion.slerp(Qg,e),n.scale.copy(t2),n.updateMatrixWorld();const i=Ot.worldToLocal(n.localToWorld(MI.clone()));kn.position.lerp(i,t)}else kn.position.lerp(an.position.clone().add(F(.16,.1,.25)),1-pn(Eo+.35,.4));NI(),Lu()}function NI(){const n=pn(sa-.4,.3)*(1-pn(G0+.1,.4));if(n>0){const e=pn(sa,.4),i=pn(sa+.35,G0-sa-.35);lu.copy(yI).lerp(SI,e).lerp(wI,i),kn.position.lerp(lu,n)}const t=pn(G0-.25,.3);gl.pins.forEach((e,i)=>{e.copy(W0[i]).sub(W0[3]).multiplyScalar(.35).add(kn.position).lerp(W0[i],t)})}function FI(){const{m:n,u:t,eye:e}=To.sky,i=Se((us-bo-.5)/(dx-bo-.5),0,1)-pn(tm,1.15);n.visible=i>.001||us<.05,n.visible&&(vI.forEach((s,o)=>vn.localToWorld(e[o].copy(s))),t.t.value=us,t.open.value=Se(i,0,1),t.part.value=pn(bo+.5,3))}function OI(){if(ji(hx)&&Zt(1318,1.6,.05,"sine"),ji(bo)&&Ce(2.2,.5,700,.5),[220,330,415,554,659,880].forEach((t,e)=>{ji(bo+.9+e*.42)&&Zt(t,3.6-e*.3,.07,e?"sine":"triangle")}),ji(cu)&&Ce(.5,1,500,1),ji(V0)&&fn(.6),ji(sa)&&(Ce(.28,2.4,1500,1.5),Ce(.12,2,3200),$s(.35)),ji(G0)&&Ce(.35,1.3,420,1),!ji(Eo))return;const n=Ot.localToWorld(an.position.clone());fn(1.3),$s(1),Zt(110,.9,.3,"sawtooth",220),Ce(.8,2.6,2200),Un(n,18),Sn(n,8,2.4),I.shake=.35}const y0=[{at:tm+1.1,a:[-3.3,1,-.6,.7,1.7,1.5,50],b:[-3.7,.9,-1,.7,2.1,1.5,50]},{at:cu+.45,a:[-1.6,1.6,-3.7,.45,.9,-.1,38],b:[-1.35,1.5,-3.4,.35,1.1,0,38]},{at:Eo+.25,a:[-1.7,.95,-3.3,.1,1.15,0,44],b:[-1.2,.6,-2.7,.1,1.5,0,44]}],zI=F(.04,-.12,2.1),kI=F(0,.2,.95),e2=F(),n2=F();function BI(n){var c;let t=y0.length-1;for(;t>=0&&y0[t].at>us;)t--;if(t<0){vn.updateWorldMatrix(!0,!1);const l=vn.localToWorld(mx.clone()),u=pn(bo,dx-bo)**1.6*(1-pn(tm,1.1));n2.copy(zI).applyMatrix4(vn.matrixWorld),e2.copy(kI).applyMatrix4(vn.matrixWorld),n.p.copy(n2).lerp(e2,u),n.f.copy(l),n.fov=32;return}const{at:e,a:i,b:s}=y0[t],o=_t(e,((c=y0[t+1])==null?void 0:c.at)??px,us),r=i.map((l,u)=>Y(l,s[u],o));n.p.set(r[0],r[1],r[2]).add(ur),n.f.set(r[3],r[4],r[5]).add(ur);const a=Math.max(1,1.3/le.aspect);n.fov=Math.min(95,2*q0.radToDeg(Math.atan(Math.tan(q0.degToRad(r[6]/2))*a)))}function HI(n,t,e){em=n===0?-1:us,us=n,ji(Eo)&&($i("fitted"),To.prop.visible=!1),ji(sa)&&$i("armed"),DI(),OI(),BI(e)}const VI={dur:px,begin:PI,update:HI,end:LI},Qi=[g6,nL,hL,mI,VI],i2=.45,We={i:-1,t:0,asked:!1,out:-1},nm=n=>ye("black").classList.toggle("off",!n);function Dd(){var n;(n=Qi[We.i])==null||n.end(),I.area=null;do We.i++;while(We.i<Qi.length&&!Qi[We.i].dur);if(We.t=0,We.out=-1,We.asked=!1,ye("skip").classList.add("off"),We.i>=Qi.length)return vx();Qi[We.i].begin(),Qi[We.i].update(0,0,ha),nm(!1)}function vx(){We.i=-1,I.area=null,$i("armed"),ye("skip").classList.add("off"),M.p.copy(F(0,0,4)),M.v.set(0,0,0),M.yaw=Math.PI+Ve,M.st="sleep",M.down=1,I.mode="wake",I.wakeT=0,nm(!1)}function GI(){I.mode="open",We.asked=!1,Dd()}function WI(n){var e,i,s;if(I.mode!=="open")return;const t=Qi[We.i];if(We.t+=n,t.update(Math.min(We.t,t.dur),n,ha),(e=t.done)!=null&&e.call(t)&&((i=Qi[We.i+1])!=null&&i.cut))return Dd();(We.out>=0||(s=t.done)!=null&&s.call(t))&&(We.out=Math.max(0,We.out)+n),(We.t>t.dur-i2||We.out>=0)&&nm(!0),(We.t>=t.dur||We.out>i2)&&Dd()}function _x(n){if(!(I.mode!=="open"||Qi[We.i].play&&!n)){if(!We.asked)return We.asked=!0,ye("skip").classList.remove("off");Qi[We.i].end(),vx()}}addEventListener("keydown",n=>!n.repeat&&_x(n.code==="Escape"));ye("c").addEventListener("pointerdown",()=>_x(!1));const XI=.28;function xx(n){let t=n;I.slow>0&&(I.slow-=n,t=n*.06),I.focus>0&&I.slow<=0&&(I.focus-=n,t=n*XI),I.time+=t,en.t.value=I.time,Kn.t.value=I.time,Kn.c.value.copy(ws),up.uniforms.t.value=I.time,Hs.uniforms.t.value=I.time%10,Hs.uniforms.hurt.value=we(Hs.uniforms.hurt.value,M.st==="hurt"||M.hp===1&&I.mode==="play"?.5:0,6,n),I.mode==="wake"&&(I.wakeT+=n,I.wakeT>.9&&M.st==="sleep"&&(M.st="idle"),I.wakeT>2.6&&(I.mode="play",ye("hud").classList.remove("off"))),WI(n),I.mode==="sky"&&DA(n),rP(t),C_(t),CP(),zR(t),BT(t),QR(t),HP(t);for(const e of xn)mC(e,t);R5(t),jE(t),eP(t),hC(t),nA(t),iP(),WA(),aA(t),sP(),YA(t),gR(t),fR(t),aT(t),Le.up(t),ol.up(t),Zv(n),$5(M.p,n),lT(t),MT(n),aE(I.mode==="open"?ha.f:M.p),$E(n)}let Ud=0,cc=0,s2=0;function Mx(n){if(requestAnimationFrame(Mx),window.GAME.hold)return;const t=(n-Ud)/1e3;Ud=n;const e=Se(t,.001,.04);xx(e),Ys.render(e),t<.2&&++s2>60&&(cc=t>.026?cc+1:Math.max(0,cc-1),cc>50&&wA()&&(cc=0,s2=0))}nP();uR();ul();Zv(.016);window.GAME={P:M,EN:xn,step:xx,get time(){return I.time},render:()=>Ys.render(.016),get mode(){return I.mode},set:n=>{n.got!=null&&(I.got=n.got,ul()),n.cine&&jv()},hold:!1,K:di,hit:()=>{hl(),Vs.on=!1},roll:Pp,info:Xi.info,get s(){return{got:I.got,wave:I.wave,cin:I.cin,gateY:I.gateY,vh:bi.hp,fin:zn.st}}};const qI=new URLSearchParams(location.search).has("skip");ye("start").onclick=()=>{cl(),de==null||de.resume(),ye("title").classList.add("off"),qI?I.mode="wake":GI(),ye("start").blur(),ye("start").disabled=!0,ye("c").focus()};ye("again").onclick=()=>location.reload();var o2;(o2=document.fonts)==null||o2.ready.catch(()=>{});ye("start").disabled=!1;ye("start").textContent="눈뜨기";requestAnimationFrame(n=>{Ud=n,Mx(n)});
