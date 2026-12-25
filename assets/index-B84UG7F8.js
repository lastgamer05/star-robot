(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rd="170",U_=0,Lp=1,N_=2,ad=1,F_=2,xs=3,So=0,Gn=1,Pe=2,Ns=0,Jo=1,si=2,Ip=3,Dp=4,O_=5,Bo=100,k_=101,z_=102,B_=103,H_=104,V_=200,G_=201,W_=202,X_=203,Af=204,Rf=205,q_=206,$_=207,Y_=208,K_=209,Z_=210,j_=211,J_=212,Q_=213,tx=214,Cf=0,Pf=1,Lf=2,ca=3,If=4,Df=5,Uf=6,Nf=7,wg=0,ex=1,nx=2,mo=0,bg=1,Eg=2,Tg=3,cd=4,ix=5,Ag=6,Rg=7,Cg=300,la=301,ua=302,Ff=303,Of=304,V0=306,kf=1e3,Xo=1001,zf=1002,mi=1003,sx=1004,cl=1005,ji=1006,pu=1007,qo=1008,Vs=1009,Pg=1010,Lg=1011,yc=1012,ld=1013,wo=1014,Ji=1015,ns=1016,ud=1017,fd=1018,fa=1020,Ig=35902,Dg=1021,Ug=1022,ki=1023,Ng=1024,Fg=1025,Zr=1026,ha=1027,G0=1028,hd=1029,Og=1030,dd=1031,pd=1033,s0=33776,o0=33777,r0=33778,a0=33779,Bf=35840,Hf=35841,Vf=35842,Gf=35843,Wf=36196,Xf=37492,qf=37496,$f=37808,Yf=37809,Kf=37810,Zf=37811,jf=37812,Jf=37813,Qf=37814,th=37815,eh=37816,nh=37817,ih=37818,sh=37819,oh=37820,rh=37821,c0=36492,ah=36494,ch=36495,kg=36283,lh=36284,uh=36285,fh=36286,ox=3200,rx=3201,zg=0,ax=1,uo="",yi="srgb",Aa="srgb-linear",W0="linear",Oe="srgb",fr=7680,Up=519,cx=512,lx=513,ux=514,Bg=515,fx=516,hx=517,dx=518,px=519,Np=35044,Fp="300 es",Rs=2e3,b0=2001;class Ra{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Op=1234567;const cc=Math.PI/180,Sc=180/Math.PI;function ar(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function wn(n,t,e){return Math.max(t,Math.min(e,n))}function md(n,t){return(n%t+t)%t}function mx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function gx(n,t,e){return n!==t?(e-n)/(t-n):0}function lc(n,t,e){return(1-e)*n+e*t}function vx(n,t,e,i){return lc(n,t,1-Math.exp(-e*i))}function _x(n,t=1){return t-Math.abs(md(n,t*2)-t)}function xx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Mx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function yx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Sx(n,t){return n+Math.random()*(t-n)}function wx(n){return n*(.5-Math.random())}function bx(n){n!==void 0&&(Op=n);let t=Op+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ex(n){return n*cc}function Tx(n){return n*Sc}function Ax(n){return(n&n-1)===0&&n!==0}function Rx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Px(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+i)/2),u=r((t+i)/2),f=o((t-i)/2),h=r((t-i)/2),d=o((i-t)/2),v=r((i-t)/2);switch(s){case"XYX":n.set(a*u,c*f,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*v,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*v,a*l);break;case"ZYZ":n.set(c*v,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const E0={DEG2RAD:cc,RAD2DEG:Sc,generateUUID:ar,clamp:wn,euclideanModulo:md,mapLinear:mx,inverseLerp:gx,lerp:lc,damp:vx,pingpong:_x,smoothstep:xx,smootherstep:Mx,randInt:yx,randFloat:Sx,randFloatSpread:wx,seededRandom:bx,degToRad:Ex,radToDeg:Tx,isPowerOfTwo:Ax,ceilPowerOfTwo:Rx,floorPowerOfTwo:Cx,setQuaternionFromProperEuler:Px,normalize:zn,denormalize:kr};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(wn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,i,s,o,r,a,c,l){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l)}set(t,e,i,s,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],v=i[8],x=s[0],g=s[3],m=s[6],w=s[1],S=s[4],y=s[7],z=s[2],P=s[5],D=s[8];return o[0]=r*x+a*w+c*z,o[3]=r*g+a*S+c*P,o[6]=r*m+a*y+c*D,o[1]=l*x+u*w+f*z,o[4]=l*g+u*S+f*P,o[7]=l*m+u*y+f*D,o[2]=h*x+d*w+v*z,o[5]=h*g+d*S+v*P,o[8]=h*m+d*y+v*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-i*o*u+i*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*r-a*l,h=a*c-u*o,d=l*o-r*c,v=e*f+i*h+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=f*x,t[1]=(s*l-u*i)*x,t[2]=(a*i-s*r)*x,t[3]=h*x,t[4]=(u*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(r*e-i*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mu.makeScale(t,e)),this}rotate(t){return this.premultiply(mu.makeRotation(-t)),this}translate(t,e){return this.premultiply(mu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mu=new re;function Hg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function T0(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lx(){const n=T0("canvas");return n.style.display="block",n}const kp={};function Ja(n){n in kp||(kp[n]=!0,console.warn(n))}function Ix(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Dx(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ux(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const we={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Oe&&(n.r=Fs(n.r),n.g=Fs(n.g),n.b=Fs(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Oe&&(n.r=jr(n.r),n.g=jr(n.g),n.b=jr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===uo?W0:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const zp=[.64,.33,.3,.6,.15,.06],Bp=[.2126,.7152,.0722],Hp=[.3127,.329],Vp=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[Aa]:{primaries:zp,whitePoint:Hp,transfer:W0,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:Bp,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:zp,whitePoint:Hp,transfer:Oe,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:Bp,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}});let hr;class Nx{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hr===void 0&&(hr=T0("canvas")),hr.width=t.width,hr.height=t.height;const i=hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=hr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=T0("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Fs(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fs(e[i]/255)*255):e[i]=Fs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fx=0;class Vg{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(gu(s[r].image)):o.push(gu(s[r]))}else o=gu(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ox=0;class Wn extends Ra{constructor(t=Wn.DEFAULT_IMAGE,e=Wn.DEFAULT_MAPPING,i=Xo,s=Xo,o=ji,r=qo,a=ki,c=Vs,l=Wn.DEFAULT_ANISOTROPY,u=uo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=ar(),this.name="",this.source=new Vg(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kf:t.x=t.x-Math.floor(t.x);break;case Xo:t.x=t.x<0?0:1;break;case zf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kf:t.y=t.y-Math.floor(t.y);break;case Xo:t.y=t.y<0?0:1;break;case zf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Cg;Wn.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,i=0,s=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],v=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(v+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,y=(d+1)/2,z=(m+1)/2,P=(u+h)/4,D=(f+x)/4,F=(v+g)/4;return S>y&&S>z?S<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(S),s=P/i,o=D/i):y>z?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=P/s,o=F/s):z<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(z),i=D/o,s=F/o),this.set(i,s,o,e),this}let w=Math.sqrt((g-v)*(g-v)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-v)/w,this.y=(f-x)/w,this.z=(h-u)/w,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kx extends Ra{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ji,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Wn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Vg(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends kx{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Gg extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=Xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zx extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=Xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ci{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3];const h=o[r+0],d=o[r+1],v=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=v,t[e+3]=x;return}if(f!==x||c!==h||l!==d||u!==v){let g=1-a;const m=c*h+l*d+u*v+f*x,w=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const z=Math.sqrt(S),P=Math.atan2(z,m*w);g=Math.sin(g*P)/z,a=Math.sin(a*P)/z}const y=a*w;if(c=c*g+h*y,l=l*g+d*y,u=u*g+v*y,f=f*g+x*y,g===1-a){const z=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=z,l*=z,u*=z,f*=z}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=o[r],h=o[r+1],d=o[r+2],v=o[r+3];return t[e]=a*v+u*f+c*d-l*h,t[e+1]=c*v+u*h+l*f-a*d,t[e+2]=l*v+u*d+a*h-c*f,t[e+3]=u*v-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(o/2),h=c(i/2),d=c(s/2),v=c(o/2);switch(r){case"XYZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"YZX":this._x=h*u*f+l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f-h*d*v;break;case"XZY":this._x=h*u*f-l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f+h*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-i*l,this._z=o*u+r*l+i*c-s*a,this._w=r*u-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=r*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=o*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,i=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wp.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*i),u=2*(a*e-o*s),f=2*(o*i-r*e);return this.x=e+c*l+r*f-a*u,this.y=i+c*u+a*l-o*f,this.z=s+c*f+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vu.copy(this).projectOnVector(t),this.sub(vu)}reflect(t){return this.sub(vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(wn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vu=new k,Wp=new Ci;class Eo{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ii):Ii.fromBufferAttribute(o,r),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ll.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ll.copy(i.boundingBox)),ll.applyMatrix4(t.matrixWorld),this.union(ll)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fa),ul.subVectors(this.max,Fa),dr.subVectors(t.a,Fa),pr.subVectors(t.b,Fa),mr.subVectors(t.c,Fa),Zs.subVectors(pr,dr),js.subVectors(mr,pr),Co.subVectors(dr,mr);let e=[0,-Zs.z,Zs.y,0,-js.z,js.y,0,-Co.z,Co.y,Zs.z,0,-Zs.x,js.z,0,-js.x,Co.z,0,-Co.x,-Zs.y,Zs.x,0,-js.y,js.x,0,-Co.y,Co.x,0];return!_u(e,dr,pr,mr,ul)||(e=[1,0,0,0,1,0,0,0,1],!_u(e,dr,pr,mr,ul))?!1:(fl.crossVectors(Zs,js),e=[fl.x,fl.y,fl.z],_u(e,dr,pr,mr,ul))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ds=[new k,new k,new k,new k,new k,new k,new k,new k],Ii=new k,ll=new Eo,dr=new k,pr=new k,mr=new k,Zs=new k,js=new k,Co=new k,Fa=new k,ul=new k,fl=new k,Po=new k;function _u(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Po.fromArray(n,o);const a=s.x*Math.abs(Po.x)+s.y*Math.abs(Po.y)+s.z*Math.abs(Po.z),c=t.dot(Po),l=e.dot(Po),u=i.dot(Po);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Bx=new Eo,Oa=new k,xu=new k;class qs{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Bx.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oa.subVectors(t,this.center);const e=Oa.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Oa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oa.copy(t.center).add(xu)),this.expandByPoint(Oa.copy(t.center).sub(xu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ps=new k,Mu=new k,hl=new k,Js=new k,yu=new k,dl=new k,Su=new k;let gd=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mu.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),Js.copy(this.origin).sub(Mu);const o=t.distanceTo(e)*.5,r=-this.direction.dot(hl),a=Js.dot(this.direction),c=-Js.dot(hl),l=Js.lengthSq(),u=Math.abs(1-r*r);let f,h,d,v;if(u>0)if(f=r*c-a,h=r*a-c,v=o*u,f>=0)if(h>=-v)if(h<=v){const x=1/u;f*=x,h*=x,d=f*(f+r*h+2*a)+h*(r*f+h+2*c)+l}else h=o,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;else h=-o,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-v?(f=Math.max(0,-(-r*o+a)),h=f>0?-o:Math.min(Math.max(-o,-c),o),d=-f*f+h*(h+2*c)+l):h<=v?(f=0,h=Math.min(Math.max(-o,-c),o),d=h*(h+2*c)+l):(f=Math.max(0,-(r*o+a)),h=f>0?o:Math.min(Math.max(-o,-c),o),d=-f*f+h*(h+2*c)+l);else h=r>0?-o:o,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mu).addScaledVector(hl,h),d}intersectSphere(t,e){ps.subVectors(t.center,this.origin);const i=ps.dot(this.direction),s=ps.dot(ps)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(o=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(o=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,i,s,o){yu.subVectors(e,t),dl.subVectors(i,t),Su.crossVectors(yu,dl);let r=this.direction.dot(Su),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Js.subVectors(this.origin,t);const c=a*this.direction.dot(dl.crossVectors(Js,dl));if(c<0)return null;const l=a*this.direction.dot(yu.cross(Js));if(l<0||c+l>r)return null;const u=-a*Js.dot(Su);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class le{constructor(t,e,i,s,o,r,a,c,l,u,f,h,d,v,x,g){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l,u,f,h,d,v,x,g)}set(t,e,i,s,o,r,a,c,l,u,f,h,d,v,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=v,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),o=1/gr.setFromMatrixColumn(t,1).length(),r=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const h=r*u,d=r*f,v=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+v*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=v+d*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*u,d=c*f,v=l*u,x=l*f;e[0]=h+x*a,e[4]=v*a-d,e[8]=r*l,e[1]=r*f,e[5]=r*u,e[9]=-a,e[2]=d*a-v,e[6]=x+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*u,d=c*f,v=l*u,x=l*f;e[0]=h-x*a,e[4]=-r*f,e[8]=v+d*a,e[1]=d+v*a,e[5]=r*u,e[9]=x-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*u,d=r*f,v=a*u,x=a*f;e[0]=c*u,e[4]=v*l-d,e[8]=h*l+x,e[1]=c*f,e[5]=x*l+h,e[9]=d*l-v,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,d=r*l,v=a*c,x=a*l;e[0]=c*u,e[4]=x-h*f,e[8]=v*f+d,e[1]=f,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+v,e[10]=h-x*f}else if(t.order==="XZY"){const h=r*c,d=r*l,v=a*c,x=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+x,e[5]=r*u,e[9]=d*f-v,e[2]=v*f-d,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hx,t,Vx)}lookAt(t,e,i){const s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Qs.crossVectors(i,ci),Qs.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Qs.crossVectors(i,ci)),Qs.normalize(),pl.crossVectors(ci,Qs),s[0]=Qs.x,s[4]=pl.x,s[8]=ci.x,s[1]=Qs.y,s[5]=pl.y,s[9]=ci.y,s[2]=Qs.z,s[6]=pl.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],v=i[2],x=i[6],g=i[10],m=i[14],w=i[3],S=i[7],y=i[11],z=i[15],P=s[0],D=s[4],F=s[8],A=s[12],b=s[1],U=s[5],G=s[9],W=s[13],K=s[2],et=s[6],Z=s[10],ct=s[14],j=s[3],yt=s[7],Pt=s[11],Ot=s[15];return o[0]=r*P+a*b+c*K+l*j,o[4]=r*D+a*U+c*et+l*yt,o[8]=r*F+a*G+c*Z+l*Pt,o[12]=r*A+a*W+c*ct+l*Ot,o[1]=u*P+f*b+h*K+d*j,o[5]=u*D+f*U+h*et+d*yt,o[9]=u*F+f*G+h*Z+d*Pt,o[13]=u*A+f*W+h*ct+d*Ot,o[2]=v*P+x*b+g*K+m*j,o[6]=v*D+x*U+g*et+m*yt,o[10]=v*F+x*G+g*Z+m*Pt,o[14]=v*A+x*W+g*ct+m*Ot,o[3]=w*P+S*b+y*K+z*j,o[7]=w*D+S*U+y*et+z*yt,o[11]=w*F+S*G+y*Z+z*Pt,o[15]=w*A+S*W+y*ct+z*Ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],v=t[3],x=t[7],g=t[11],m=t[15];return v*(+o*c*f-s*l*f-o*a*h+i*l*h+s*a*d-i*c*d)+x*(+e*c*d-e*l*h+o*r*h-s*r*d+s*l*u-o*c*u)+g*(+e*l*f-e*a*d-o*r*f+i*r*d+o*a*u-i*l*u)+m*(-s*a*u-e*c*f+e*a*h+s*r*f-i*r*h+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],v=t[12],x=t[13],g=t[14],m=t[15],w=f*g*l-x*h*l+x*c*d-a*g*d-f*c*m+a*h*m,S=v*h*l-u*g*l-v*c*d+r*g*d+u*c*m-r*h*m,y=u*x*l-v*f*l+v*a*d-r*x*d-u*a*m+r*f*m,z=v*f*c-u*x*c-v*a*h+r*x*h+u*a*g-r*f*g,P=e*w+i*S+s*y+o*z;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/P;return t[0]=w*D,t[1]=(x*h*o-f*g*o-x*s*d+i*g*d+f*s*m-i*h*m)*D,t[2]=(a*g*o-x*c*o+x*s*l-i*g*l-a*s*m+i*c*m)*D,t[3]=(f*c*o-a*h*o-f*s*l+i*h*l+a*s*d-i*c*d)*D,t[4]=S*D,t[5]=(u*g*o-v*h*o+v*s*d-e*g*d-u*s*m+e*h*m)*D,t[6]=(v*c*o-r*g*o-v*s*l+e*g*l+r*s*m-e*c*m)*D,t[7]=(r*h*o-u*c*o+u*s*l-e*h*l-r*s*d+e*c*d)*D,t[8]=y*D,t[9]=(v*f*o-u*x*o-v*i*d+e*x*d+u*i*m-e*f*m)*D,t[10]=(r*x*o-v*a*o+v*i*l-e*x*l-r*i*m+e*a*m)*D,t[11]=(u*a*o-r*f*o-u*i*l+e*f*l+r*i*d-e*a*d)*D,t[12]=z*D,t[13]=(u*x*s-v*f*s+v*i*h-e*x*h-u*i*g+e*f*g)*D,t[14]=(v*a*s-r*x*s-v*i*c+e*x*c+r*i*g-e*a*g)*D,t[15]=(r*f*s-u*a*s+u*i*c-e*f*c-r*i*h+e*a*h)*D,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,f=a+a,h=o*l,d=o*u,v=o*f,x=r*u,g=r*f,m=a*f,w=c*l,S=c*u,y=c*f,z=i.x,P=i.y,D=i.z;return s[0]=(1-(x+m))*z,s[1]=(d+y)*z,s[2]=(v-S)*z,s[3]=0,s[4]=(d-y)*P,s[5]=(1-(h+m))*P,s[6]=(g+w)*P,s[7]=0,s[8]=(v+S)*D,s[9]=(g-w)*D,s[10]=(1-(h+x))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=gr.set(s[0],s[1],s[2]).length();const r=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Di.copy(this);const l=1/o,u=1/r,f=1/a;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,e.setFromRotationMatrix(Di),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=Rs){const c=this.elements,l=2*o/(e-t),u=2*o/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s);let d,v;if(a===Rs)d=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===b0)d=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Rs){const c=this.elements,l=1/(e-t),u=1/(i-s),f=1/(r-o),h=(e+t)*l,d=(i+s)*u;let v,x;if(a===Rs)v=(r+o)*f,x=-2*f;else if(a===b0)v=o*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const gr=new k,Di=new le,Hx=new k(0,0,0),Vx=new k(1,1,1),Qs=new k,pl=new k,ci=new k,Xp=new le,qp=new Ci;class On{constructor(t=0,e=0,i=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-wn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(wn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-wn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qp.setFromEuler(this),this.setFromQuaternion(qp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class vd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gx=0;const $p=new k,vr=new Ci,ms=new le,ml=new k,ka=new k,Wx=new k,Xx=new Ci,Yp=new k(1,0,0),Kp=new k(0,1,0),Zp=new k(0,0,1),jp={type:"added"},qx={type:"removed"},_r={type:"childadded",child:null},wu={type:"childremoved",child:null};class cn extends Ra{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new k,e=new On,i=new Ci,s=new k(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new re}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(Yp,t)}rotateY(t){return this.rotateOnAxis(Kp,t)}rotateZ(t){return this.rotateOnAxis(Zp,t)}translateOnAxis(t,e){return $p.copy(t).applyQuaternion(this.quaternion),this.position.add($p.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yp,t)}translateY(t){return this.translateOnAxis(Kp,t)}translateZ(t){return this.translateOnAxis(Zp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ml.copy(t):ml.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(ka,ml,this.up):ms.lookAt(ml,ka,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(ms),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jp),_r.child=t,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qx),wu.child=t,this.dispatchEvent(wu),wu.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jp),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,Wx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Xx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),d=r(t.animations),v=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new k(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ui=new k,gs=new k,bu=new k,vs=new k,xr=new k,Mr=new k,Jp=new k,Eu=new k,Tu=new k,Au=new k,Ru=new Be,Cu=new Be,Pu=new Be;class Oi{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Ui.subVectors(s,e),gs.subVectors(i,e),bu.subVectors(t,e);const r=Ui.dot(Ui),a=Ui.dot(gs),c=Ui.dot(bu),l=gs.dot(gs),u=gs.dot(bu),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,v=(r*u-a*c)*h;return o.set(1-d-v,v,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,i,s,o,r,a,c){return this.getBarycoord(t,e,i,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,vs.x),c.addScaledVector(r,vs.y),c.addScaledVector(a,vs.z),c)}static getInterpolatedAttribute(t,e,i,s,o,r){return Ru.setScalar(0),Cu.setScalar(0),Pu.setScalar(0),Ru.fromBufferAttribute(t,e),Cu.fromBufferAttribute(t,i),Pu.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ru,o.x),r.addScaledVector(Cu,o.y),r.addScaledVector(Pu,o.z),r}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),gs.subVectors(t,e),Ui.cross(gs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Ui.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Oi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;xr.subVectors(s,i),Mr.subVectors(o,i),Eu.subVectors(t,i);const c=xr.dot(Eu),l=Mr.dot(Eu);if(c<=0&&l<=0)return e.copy(i);Tu.subVectors(t,s);const u=xr.dot(Tu),f=Mr.dot(Tu);if(u>=0&&f<=u)return e.copy(s);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(i).addScaledVector(xr,r);Au.subVectors(t,o);const d=xr.dot(Au),v=Mr.dot(Au);if(v>=0&&d<=v)return e.copy(o);const x=d*l-c*v;if(x<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(i).addScaledVector(Mr,a);const g=u*v-d*f;if(g<=0&&f-u>=0&&d-v>=0)return Jp.subVectors(o,s),a=(f-u)/(f-u+(d-v)),e.copy(s).addScaledVector(Jp,a);const m=1/(g+x+h);return r=x*m,a=h*m,e.copy(i).addScaledVector(xr,r).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},to={h:0,s:0,l:0},gl={h:0,s:0,l:0};function Lu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ct{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=md(t,1),e=wn(e,0,1),i=wn(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Lu(r,o,t+1/3),this.g=Lu(r,o,t),this.b=Lu(r,o,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=yi){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yi){const i=Wg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yi){return we.fromWorkingColorSpace(Dn.copy(this),t),Math.round(wn(Dn.r*255,0,255))*65536+Math.round(wn(Dn.g*255,0,255))*256+Math.round(wn(Dn.b*255,0,255))}getHexString(t=yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(Dn.copy(this),e);const i=Dn.r,s=Dn.g,o=Dn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=u<=.5?f/(r+a):f/(2-r-a),r){case i:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-i)/f+2;break;case o:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=yi){we.fromWorkingColorSpace(Dn.copy(this),t);const e=Dn.r,i=Dn.g,s=Dn.b;return t!==yi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(to),this.setHSL(to.h+t,to.s+e,to.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(to),t.getHSL(gl);const i=lc(to.h,gl.h,e),s=lc(to.s,gl.s,e),o=lc(to.l,gl.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new Ct;Ct.NAMES=Wg;let $x=0;class Ca extends Ra{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=ar(),this.name="",this.blending=Jo,this.side=So,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Rf,this.blendEquation=Bo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jo&&(i.blending=this.blending),this.side!==So&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Af&&(i.blendSrc=this.blendSrc),this.blendDst!==Rf&&(i.blendDst=this.blendDst),this.blendEquation!==Bo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ca&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Up&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cn extends Ca{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=wg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fn=new k,vl=new rt;class dn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Np,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vl.fromBufferAttribute(this,e),vl.applyMatrix3(t),this.setXY(e,vl.x,vl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=kr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=zn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kr(e,this.array)),e}setX(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kr(e,this.array)),e}setY(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kr(e,this.array)),e}setW(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array),s=zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array),s=zn(s,this.array),o=zn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Np&&(t.usage=this.usage),t}}class Xg extends dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class qg extends dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Qt extends dn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Yx=0;const xi=new le,Iu=new cn,yr=new k,li=new Eo,za=new Eo,yn=new k;class Ge extends Ra{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hg(t)?qg:Xg)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new re().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Iu.lookAt(t),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Eo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];li.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];za.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(li.min,za.min),li.expandByPoint(yn),yn.addVectors(li.max,za.max),li.expandByPoint(yn)):(li.expandByPoint(za.min),li.expandByPoint(za.max))}li.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)yn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)yn.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(t,l),yn.add(yr)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<i.count;F++)a[F]=new k,c[F]=new k;const l=new k,u=new k,f=new k,h=new rt,d=new rt,v=new rt,x=new k,g=new k;function m(F,A,b){l.fromBufferAttribute(i,F),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,b),h.fromBufferAttribute(o,F),d.fromBufferAttribute(o,A),v.fromBufferAttribute(o,b),u.sub(l),f.sub(l),d.sub(h),v.sub(h);const U=1/(d.x*v.y-v.x*d.y);isFinite(U)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(U),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(U),a[F].add(x),a[A].add(x),a[b].add(x),c[F].add(g),c[A].add(g),c[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,A=w.length;F<A;++F){const b=w[F],U=b.start,G=b.count;for(let W=U,K=U+G;W<K;W+=3)m(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const S=new k,y=new k,z=new k,P=new k;function D(F){z.fromBufferAttribute(s,F),P.copy(z);const A=a[F];S.copy(A),S.sub(z.multiplyScalar(z.dot(A))).normalize(),y.crossVectors(P,A);const U=y.dot(c[F])<0?-1:1;r.setXYZW(F,S.x,S.y,S.z,U)}for(let F=0,A=w.length;F<A;++F){const b=w[F],U=b.start,G=b.count;for(let W=U,K=U+G;W<K;W+=3)D(t.getX(W+0)),D(t.getX(W+1)),D(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new k,o=new k,r=new k,a=new k,c=new k,l=new k,u=new k,f=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){const v=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,v=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let m=0;m<u;m++)h[v++]=l[d++]}return new dn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],f=o[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qp=new le,Lo=new gd,_l=new qs,tm=new k,xl=new k,Ml=new k,yl=new k,Du=new k,Sl=new k,em=new k,wl=new k;class me extends cn{constructor(t=new Ge,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Sl.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],f=o[c];u!==0&&(Du.fromBufferAttribute(f,t),r?Sl.addScaledVector(Du,u):Sl.addScaledVector(Du.sub(e),u))}e.add(Sl)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(o),Lo.copy(t.ray).recast(t.near),!(_l.containsPoint(Lo.origin)===!1&&(Lo.intersectSphere(_l,tm)===null||Lo.origin.distanceToSquared(tm)>(t.far-t.near)**2))&&(Qp.copy(o).invert(),Lo.copy(t.ray).applyMatrix4(Qp),!(i.boundingBox!==null&&Lo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Lo)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,h=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,x=h.length;v<x;v++){const g=h[v],m=r[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,z=S;y<z;y+=3){const P=a.getX(y),D=a.getX(y+1),F=a.getX(y+2);s=bl(this,m,t,i,l,u,f,P,D,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=v,m=x;g<m;g+=3){const w=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=bl(this,r,t,i,l,u,f,w,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,x=h.length;v<x;v++){const g=h[v],m=r[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,z=S;y<z;y+=3){const P=y,D=y+1,F=y+2;s=bl(this,m,t,i,l,u,f,P,D,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=v,m=x;g<m;g+=3){const w=g,S=g+1,y=g+2;s=bl(this,r,t,i,l,u,f,w,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Kx(n,t,e,i,s,o,r,a){let c;if(t.side===Gn?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,t.side===So,a),c===null)return null;wl.copy(a),wl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(wl);return l<e.near||l>e.far?null:{distance:l,point:wl.clone(),object:n}}function bl(n,t,e,i,s,o,r,a,c,l){n.getVertexPosition(a,xl),n.getVertexPosition(c,Ml),n.getVertexPosition(l,yl);const u=Kx(n,t,e,i,xl,Ml,yl,em);if(u){const f=new k;Oi.getBarycoord(em,xl,Ml,yl,f),s&&(u.uv=Oi.getInterpolatedAttribute(s,a,c,l,f,new rt)),o&&(u.uv1=Oi.getInterpolatedAttribute(o,a,c,l,f,new rt)),r&&(u.normal=Oi.getInterpolatedAttribute(r,a,c,l,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new k,materialIndex:0};Oi.getNormal(xl,Ml,yl,h.normal),u.face=h,u.barycoord=f}return u}class ve extends Ge{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],f=[];let h=0,d=0;v("z","y","x",-1,-1,i,e,t,r,o,0),v("z","y","x",1,-1,i,e,-t,r,o,1),v("x","z","y",1,1,t,i,e,s,r,2),v("x","z","y",1,-1,t,i,-e,s,r,3),v("x","y","z",1,-1,t,e,i,s,o,4),v("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function v(x,g,m,w,S,y,z,P,D,F,A){const b=y/D,U=z/F,G=y/2,W=z/2,K=P/2,et=D+1,Z=F+1;let ct=0,j=0;const yt=new k;for(let Pt=0;Pt<Z;Pt++){const Ot=Pt*U-W;for(let ne=0;ne<et;ne++){const De=ne*b-G;yt[x]=De*w,yt[g]=Ot*S,yt[m]=K,l.push(yt.x,yt.y,yt.z),yt[x]=0,yt[g]=0,yt[m]=P>0?1:-1,u.push(yt.x,yt.y,yt.z),f.push(ne/D),f.push(1-Pt/F),ct+=1}}for(let Pt=0;Pt<F;Pt++)for(let Ot=0;Ot<D;Ot++){const ne=h+Ot+et*Pt,De=h+Ot+et*(Pt+1),st=h+(Ot+1)+et*(Pt+1),mt=h+(Ot+1)+et*Pt;c.push(ne,De,mt),c.push(De,st,mt),j+=6}a.addGroup(d,j,A),d+=j,h+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function da(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Bn(n){const t={};for(let e=0;e<n.length;e++){const i=da(n[e]);for(const s in i)t[s]=i[s]}return t}function Zx(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $g(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const wc={clone:da,merge:Bn};var jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends Ca{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jx,this.fragmentShader=Jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=da(t.uniforms),this.uniformsGroups=Zx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Yg extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Rs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const eo=new k,nm=new rt,im=new rt;class hi extends Yg{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){eo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(eo.x,eo.y).multiplyScalar(-t/eo.z),eo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(eo.x,eo.y).multiplyScalar(-t/eo.z)}getViewSize(t,e){return this.getViewBounds(t,nm,im),e.subVectors(im,nm)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Sr=-90,wr=1;class Qx extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hi(Sr,wr,t,e);s.layers=this.layers,this.add(s);const o=new hi(Sr,wr,t,e);o.layers=this.layers,this.add(o);const r=new hi(Sr,wr,t,e);r.layers=this.layers,this.add(r);const a=new hi(Sr,wr,t,e);a.layers=this.layers,this.add(a);const c=new hi(Sr,wr,t,e);c.layers=this.layers,this.add(c);const l=new hi(Sr,wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Rs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===b0)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Kg extends Wn{constructor(t,e,i,s,o,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:la,super(t,e,i,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tM extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kg(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ji}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),o=new Le({name:"CubemapFromEquirect",uniforms:da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:Ns});o.uniforms.tEquirect.value=e;const r=new me(s,o),a=e.minFilter;return e.minFilter===qo&&(e.minFilter=ji),new Qx(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}const Uu=new k,eM=new k,nM=new re;class co{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Uu.subVectors(i,e).cross(eM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Uu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||nM.getNormalMatrix(t),s=this.coplanarPoint(Uu).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Io=new qs,El=new k;class _d{constructor(t=new co,e=new co,i=new co,s=new co,o=new co,r=new co){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Rs){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],h=s[7],d=s[8],v=s[9],x=s[10],g=s[11],m=s[12],w=s[13],S=s[14],y=s[15];if(i[0].setComponents(c-o,h-l,g-d,y-m).normalize(),i[1].setComponents(c+o,h+l,g+d,y+m).normalize(),i[2].setComponents(c+r,h+u,g+v,y+w).normalize(),i[3].setComponents(c-r,h-u,g-v,y-w).normalize(),i[4].setComponents(c-a,h-f,g-x,y-S).normalize(),e===Rs)i[5].setComponents(c+a,h+f,g+x,y+S).normalize();else if(e===b0)i[5].setComponents(a,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Io.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Io.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Io)}intersectsSprite(t){return Io.center.set(0,0,0),Io.radius=.7071067811865476,Io.applyMatrix4(t.matrixWorld),this.intersectsSphere(Io)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(El.x=s.normal.x>0?t.max.x:t.min.x,El.y=s.normal.y>0?t.max.y:t.min.y,El.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zg(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function iM(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((d,v)=>d.start-v.start);let h=0;for(let d=1;d<f.length;d++){const v=f[h],x=f[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,v=f.length;d<v;d++){const x=f[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class gn extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,h=e/c,d=[],v=[],x=[],g=[];for(let m=0;m<u;m++){const w=m*h-r;for(let S=0;S<l;S++){const y=S*f-o;v.push(y,-w,0),x.push(0,0,1),g.push(S/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let w=0;w<a;w++){const S=w+l*m,y=w+l*(m+1),z=w+1+l*(m+1),P=w+1+l*m;d.push(S,y,P),d.push(y,z,P)}this.setIndex(d),this.setAttribute("position",new Qt(v,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.widthSegments,t.heightSegments)}}var sM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oM=`#ifdef USE_ALPHAHASH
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
#endif`,rM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uM=`#ifdef USE_AOMAP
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
#endif`,fM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hM=`#ifdef USE_BATCHING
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
#endif`,dM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vM=`#ifdef USE_IRIDESCENCE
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
#endif`,_M=`#ifdef USE_BUMPMAP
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
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,EM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,TM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,AM=`#define PI 3.141592653589793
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
} // validated`,RM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,CM=`vec3 transformedNormal = objectNormal;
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
#endif`,PM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,IM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UM="gl_FragColor = linearToOutputTexel( gl_FragColor );",NM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FM=`#ifdef USE_ENVMAP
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
#endif`,OM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kM=`#ifdef USE_ENVMAP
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
#endif`,zM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,BM=`#ifdef USE_ENVMAP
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
#endif`,HM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,GM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XM=`#ifdef USE_GRADIENTMAP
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
}`,qM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$M=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,KM=`uniform bool receiveShadow;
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
#endif`,ZM=`#ifdef USE_ENVMAP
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
#endif`,jM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ey=`PhysicalMaterial material;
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
#endif`,ny=`struct PhysicalMaterial {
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
}`,iy=`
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ry=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ay=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,my=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,Ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,$y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s3=`uniform sampler2D t2D;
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
}`,o3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l3=`#include <common>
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
}`,u3=`#if DEPTH_PACKING == 3200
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
}`,f3=`#define DISTANCE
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
}`,h3=`#define DISTANCE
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
}`,d3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m3=`uniform float scale;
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
}`,g3=`uniform vec3 diffuse;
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
}`,v3=`#include <common>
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
}`,_3=`uniform vec3 diffuse;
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
}`,x3=`#define LAMBERT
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
}`,M3=`#define LAMBERT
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
}`,y3=`#define MATCAP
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
}`,S3=`#define MATCAP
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
}`,w3=`#define NORMAL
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
}`,b3=`#define NORMAL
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
}`,E3=`#define PHONG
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
}`,T3=`#define PHONG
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
}`,A3=`#define STANDARD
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
}`,R3=`#define STANDARD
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
}`,C3=`#define TOON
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
}`,P3=`#define TOON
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
}`,L3=`uniform float size;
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
}`,I3=`uniform vec3 diffuse;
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
}`,D3=`#include <common>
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
}`,U3=`uniform vec3 color;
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
}`,N3=`uniform float rotation;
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
}`,F3=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:sM,alphahash_pars_fragment:oM,alphamap_fragment:rM,alphamap_pars_fragment:aM,alphatest_fragment:cM,alphatest_pars_fragment:lM,aomap_fragment:uM,aomap_pars_fragment:fM,batching_pars_vertex:hM,batching_vertex:dM,begin_vertex:pM,beginnormal_vertex:mM,bsdfs:gM,iridescence_fragment:vM,bumpmap_pars_fragment:_M,clipping_planes_fragment:xM,clipping_planes_pars_fragment:MM,clipping_planes_pars_vertex:yM,clipping_planes_vertex:SM,color_fragment:wM,color_pars_fragment:bM,color_pars_vertex:EM,color_vertex:TM,common:AM,cube_uv_reflection_fragment:RM,defaultnormal_vertex:CM,displacementmap_pars_vertex:PM,displacementmap_vertex:LM,emissivemap_fragment:IM,emissivemap_pars_fragment:DM,colorspace_fragment:UM,colorspace_pars_fragment:NM,envmap_fragment:FM,envmap_common_pars_fragment:OM,envmap_pars_fragment:kM,envmap_pars_vertex:zM,envmap_physical_pars_fragment:ZM,envmap_vertex:BM,fog_vertex:HM,fog_pars_vertex:VM,fog_fragment:GM,fog_pars_fragment:WM,gradientmap_pars_fragment:XM,lightmap_pars_fragment:qM,lights_lambert_fragment:$M,lights_lambert_pars_fragment:YM,lights_pars_begin:KM,lights_toon_fragment:jM,lights_toon_pars_fragment:JM,lights_phong_fragment:QM,lights_phong_pars_fragment:ty,lights_physical_fragment:ey,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:sy,lights_fragment_end:oy,logdepthbuf_fragment:ry,logdepthbuf_pars_fragment:ay,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:ly,map_fragment:uy,map_pars_fragment:fy,map_particle_fragment:hy,map_particle_pars_fragment:dy,metalnessmap_fragment:py,metalnessmap_pars_fragment:my,morphinstance_vertex:gy,morphcolor_vertex:vy,morphnormal_vertex:_y,morphtarget_pars_vertex:xy,morphtarget_vertex:My,normal_fragment_begin:yy,normal_fragment_maps:Sy,normal_pars_fragment:wy,normal_pars_vertex:by,normal_vertex:Ey,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:Ay,clearcoat_normal_fragment_maps:Ry,clearcoat_pars_fragment:Cy,iridescence_pars_fragment:Py,opaque_fragment:Ly,packing:Iy,premultiplied_alpha_fragment:Dy,project_vertex:Uy,dithering_fragment:Ny,dithering_pars_fragment:Fy,roughnessmap_fragment:Oy,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:zy,shadowmap_pars_vertex:By,shadowmap_vertex:Hy,shadowmask_pars_fragment:Vy,skinbase_vertex:Gy,skinning_pars_vertex:Wy,skinning_vertex:Xy,skinnormal_vertex:qy,specularmap_fragment:$y,specularmap_pars_fragment:Yy,tonemapping_fragment:Ky,tonemapping_pars_fragment:Zy,transmission_fragment:jy,transmission_pars_fragment:Jy,uv_pars_fragment:Qy,uv_pars_vertex:t3,uv_vertex:e3,worldpos_vertex:n3,background_vert:i3,background_frag:s3,backgroundCube_vert:o3,backgroundCube_frag:r3,cube_vert:a3,cube_frag:c3,depth_vert:l3,depth_frag:u3,distanceRGBA_vert:f3,distanceRGBA_frag:h3,equirect_vert:d3,equirect_frag:p3,linedashed_vert:m3,linedashed_frag:g3,meshbasic_vert:v3,meshbasic_frag:_3,meshlambert_vert:x3,meshlambert_frag:M3,meshmatcap_vert:y3,meshmatcap_frag:S3,meshnormal_vert:w3,meshnormal_frag:b3,meshphong_vert:E3,meshphong_frag:T3,meshphysical_vert:A3,meshphysical_frag:R3,meshtoon_vert:C3,meshtoon_frag:P3,points_vert:L3,points_frag:I3,shadow_vert:D3,shadow_frag:U3,sprite_vert:N3,sprite_frag:F3},St={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Yi={basic:{uniforms:Bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ct(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Bn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Bn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Ct(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Bn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Bn([St.points,St.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Bn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Bn([St.common,St.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Bn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Bn([St.sprite,St.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Bn([St.common,St.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Bn([St.lights,St.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Yi.physical={uniforms:Bn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Tl={r:0,b:0,g:0},Do=new On,O3=new le;function k3(n,t,e,i,s,o,r){const a=new Ct(0);let c=o===!0?0:1,l,u,f=null,h=0,d=null;function v(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function x(w){let S=!1;const y=v(w);y===null?m(a,c):y&&y.isColor&&(m(y,1),S=!0);const z=n.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,S){const y=v(S);y&&(y.isCubeTexture||y.mapping===V0)?(u===void 0&&(u=new me(new ve(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:da(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(z,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Do.copy(S.backgroundRotation),Do.x*=-1,Do.y*=-1,Do.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Do.y*=-1,Do.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(O3.makeRotationFromEuler(Do)),u.material.toneMapped=we.getTransfer(y.colorSpace)!==Oe,(f!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new gn(2,2),new Le({name:"BackgroundMaterial",uniforms:da(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:So,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=we.getTransfer(y.colorSpace)!==Oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,S){w.getRGB(Tl,$g(n)),i.buffers.color.setClear(Tl.r,Tl.g,Tl.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:x,addToRenderList:g}}function z3(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let o=s,r=!1;function a(b,U,G,W,K){let et=!1;const Z=f(W,G,U);o!==Z&&(o=Z,l(o.object)),et=d(b,W,G,K),et&&v(b,W,G,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(et||r)&&(r=!1,y(b,U,G,W),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,U,G){const W=G.wireframe===!0;let K=i[b.id];K===void 0&&(K={},i[b.id]=K);let et=K[U.id];et===void 0&&(et={},K[U.id]=et);let Z=et[W];return Z===void 0&&(Z=h(c()),et[W]=Z),Z}function h(b){const U=[],G=[],W=[];for(let K=0;K<e;K++)U[K]=0,G[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:W,object:b,attributes:{},index:null}}function d(b,U,G,W){const K=o.attributes,et=U.attributes;let Z=0;const ct=G.getAttributes();for(const j in ct)if(ct[j].location>=0){const Pt=K[j];let Ot=et[j];if(Ot===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Ot=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Ot=b.instanceColor)),Pt===void 0||Pt.attribute!==Ot||Ot&&Pt.data!==Ot.data)return!0;Z++}return o.attributesNum!==Z||o.index!==W}function v(b,U,G,W){const K={},et=U.attributes;let Z=0;const ct=G.getAttributes();for(const j in ct)if(ct[j].location>=0){let Pt=et[j];Pt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Pt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Pt=b.instanceColor));const Ot={};Ot.attribute=Pt,Pt&&Pt.data&&(Ot.data=Pt.data),K[j]=Ot,Z++}o.attributes=K,o.attributesNum=Z,o.index=W}function x(){const b=o.newAttributes;for(let U=0,G=b.length;U<G;U++)b[U]=0}function g(b){m(b,0)}function m(b,U){const G=o.newAttributes,W=o.enabledAttributes,K=o.attributeDivisors;G[b]=1,W[b]===0&&(n.enableVertexAttribArray(b),W[b]=1),K[b]!==U&&(n.vertexAttribDivisor(b,U),K[b]=U)}function w(){const b=o.newAttributes,U=o.enabledAttributes;for(let G=0,W=U.length;G<W;G++)U[G]!==b[G]&&(n.disableVertexAttribArray(G),U[G]=0)}function S(b,U,G,W,K,et,Z){Z===!0?n.vertexAttribIPointer(b,U,G,K,et):n.vertexAttribPointer(b,U,G,W,K,et)}function y(b,U,G,W){x();const K=W.attributes,et=G.getAttributes(),Z=U.defaultAttributeValues;for(const ct in et){const j=et[ct];if(j.location>=0){let yt=K[ct];if(yt===void 0&&(ct==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),ct==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),yt!==void 0){const Pt=yt.normalized,Ot=yt.itemSize,ne=t.get(yt);if(ne===void 0)continue;const De=ne.buffer,st=ne.type,mt=ne.bytesPerElement,zt=st===n.INT||st===n.UNSIGNED_INT||yt.gpuType===ld;if(yt.isInterleavedBufferAttribute){const vt=yt.data,qt=vt.stride,te=yt.offset;if(vt.isInstancedInterleavedBuffer){for(let Zt=0;Zt<j.locationSize;Zt++)m(j.location+Zt,vt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Zt=0;Zt<j.locationSize;Zt++)g(j.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,De);for(let Zt=0;Zt<j.locationSize;Zt++)S(j.location+Zt,Ot/j.locationSize,st,Pt,qt*mt,(te+Ot/j.locationSize*Zt)*mt,zt)}else{if(yt.isInstancedBufferAttribute){for(let vt=0;vt<j.locationSize;vt++)m(j.location+vt,yt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let vt=0;vt<j.locationSize;vt++)g(j.location+vt);n.bindBuffer(n.ARRAY_BUFFER,De);for(let vt=0;vt<j.locationSize;vt++)S(j.location+vt,Ot/j.locationSize,st,Pt,Ot*mt,Ot/j.locationSize*vt*mt,zt)}}else if(Z!==void 0){const Pt=Z[ct];if(Pt!==void 0)switch(Pt.length){case 2:n.vertexAttrib2fv(j.location,Pt);break;case 3:n.vertexAttrib3fv(j.location,Pt);break;case 4:n.vertexAttrib4fv(j.location,Pt);break;default:n.vertexAttrib1fv(j.location,Pt)}}}}w()}function z(){F();for(const b in i){const U=i[b];for(const G in U){const W=U[G];for(const K in W)u(W[K].object),delete W[K];delete U[G]}delete i[b]}}function P(b){if(i[b.id]===void 0)return;const U=i[b.id];for(const G in U){const W=U[G];for(const K in W)u(W[K].object),delete W[K];delete U[G]}delete i[b.id]}function D(b){for(const U in i){const G=i[U];if(G[b.id]===void 0)continue;const W=G[b.id];for(const K in W)u(W[K].object),delete W[K];delete G[b.id]}}function F(){A(),r=!0,o!==s&&(o=s,l(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:A,dispose:z,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function B3(n,t,e){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let v=0;v<f;v++)d+=u[v];e.update(d,i,1)}function c(l,u,f,h){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)r(l[v],u[v],h[v]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,f);let v=0;for(let x=0;x<f;x++)v+=u[x]*h[x];e.update(v,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function H3(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(D){return!(D!==ki&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const F=D===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Vs&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Ji&&!F)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),z=v>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:z,maxSamples:P}}function V3(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new co,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const v=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||v===null||v.length===0||o&&!g)o?u(null):l();else{const w=o?0:i,S=w*4;let y=m.clippingState||null;c.value=y,y=u(v,h,S,d);for(let z=0;z!==S;++z)y[z]=e[z];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,v){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=c.value,v!==!0||g===null){const m=d+x*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=d;S!==x;++S,y+=4)r.copy(f[S]).applyMatrix4(w,a),r.normal.toArray(g,y),g[y+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function G3(n){let t=new WeakMap;function e(r,a){return a===Ff?r.mapping=la:a===Of&&(r.mapping=ua),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ff||a===Of)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new tM(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class xd extends Yg{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Vr=4,sm=[.125,.215,.35,.446,.526,.582],Ho=20,Nu=new xd,om=new Ct;let Fu=null,Ou=0,ku=0,zu=!1;const No=(1+Math.sqrt(5))/2,br=1/No,rm=[new k(-No,br,0),new k(No,br,0),new k(-br,0,No),new k(br,0,No),new k(0,No,-br),new k(0,No,br),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class am{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Fu=this._renderer.getRenderTarget(),Ou=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fu,Ou,ku),this._renderer.xr.enabled=zu,t.scissorTest=!1,Al(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===la||t.mapping===ua?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fu=this._renderer.getRenderTarget(),Ou=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ji,minFilter:ji,generateMipmaps:!1,type:ns,format:ki,colorSpace:Aa,depthBuffer:!1},s=cm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cm(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W3(o)),this._blurMaterial=X3(o,t,e)}return s}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Nu)}_sceneToCubeUV(t,e,i,s){const a=new hi(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(om),u.toneMapping=mo,u.autoClear=!1;const d=new Cn({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),v=new me(new ve,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(om),x=!0);for(let m=0;m<6;m++){const w=m%3;w===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):w===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const S=this._cubeSize;Al(s,w*S,m>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(v,a),u.render(t,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===la||t.mapping===ua;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lm());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new me(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Al(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,Nu)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=rm[(s-o-1)%rm.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new me(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[i]-1,v=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Ho-1),x=o/v,g=isFinite(o)?1+Math.floor(u*x):Ho;g>Ho&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ho}`);const m=[];let w=0;for(let D=0;D<Ho;++D){const F=D/x,A=Math.exp(-F*F/2);m.push(A),D===0?w+=A:D<g&&(w+=2*A)}for(let D=0;D<m.length;D++)m[D]=m[D]/w;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=v,h.mipInt.value=S-i;const y=this._sizeLods[s],z=3*y*(s>S-Vr?s-S+Vr:0),P=4*(this._cubeSize-y);Al(e,z,P,3*y,2*y),c.setRenderTarget(e),c.render(f,Nu)}}function W3(n){const t=[],e=[],i=[];let s=n;const o=n-Vr+1+sm.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>n-Vr?c=sm[r-n+Vr-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,v=6,x=3,g=2,m=1,w=new Float32Array(x*v*d),S=new Float32Array(g*v*d),y=new Float32Array(m*v*d);for(let P=0;P<d;P++){const D=P%3*2/3-1,F=P>2?0:-1,A=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];w.set(A,x*v*P),S.set(h,g*v*P);const b=[P,P,P,P,P,P];y.set(b,m*v*P)}const z=new Ge;z.setAttribute("position",new dn(w,x)),z.setAttribute("uv",new dn(S,g)),z.setAttribute("faceIndex",new dn(y,m)),t.push(z),s>Vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function cm(n,t,e){const i=new Ei(n,t,e);return i.texture.mapping=V0,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Al(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function X3(n,t,e){const i=new Float32Array(Ho),s=new k(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Ho,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Md(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function lm(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Md(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function um(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function Md(){return`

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
	`}function q3(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ff||c===Of,u=c===la||c===ua;if(l||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new am(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new am(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function $3(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ja("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Y3(n,t,e,i){const s={},o=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const v in h.attributes)t.remove(h.attributes[v]);for(const v in h.morphAttributes){const x=h.morphAttributes[v];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}h.removeEventListener("dispose",r),delete s[h.id];const d=o.get(h);d&&(t.remove(d),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const v in h)t.update(h[v],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const v in d){const x=d[v];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function l(f){const h=[],d=f.index,v=f.attributes.position;let x=0;if(d!==null){const w=d.array;x=d.version;for(let S=0,y=w.length;S<y;S+=3){const z=w[S+0],P=w[S+1],D=w[S+2];h.push(z,P,P,D,D,z)}}else if(v!==void 0){const w=v.array;x=v.version;for(let S=0,y=w.length/3-1;S<y;S+=3){const z=S+0,P=S+1,D=S+2;h.push(z,P,P,D,D,z)}}else return;const g=new(Hg(h)?qg:Xg)(h,1);g.version=x;const m=o.get(f);m&&t.remove(m),o.set(f,g)}function u(f){const h=o.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function K3(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function c(h,d){n.drawElements(i,d,o,h*r),e.update(d,i,1)}function l(h,d,v){v!==0&&(n.drawElementsInstanced(i,d,o,h*r,v),e.update(d,i,v))}function u(h,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,v);let g=0;for(let m=0;m<v;m++)g+=d[m];e.update(g,i,1)}function f(h,d,v,x){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)l(h[m]/r,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,o,h,0,x,0,v);let m=0;for(let w=0;w<v;w++)m+=d[w]*x[w];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Z3(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function j3(n,t,e){const i=new WeakMap,s=new Be;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let b=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;h!==void 0&&h.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let z=a.attributes.position.count*y,P=1;z>t.maxTextureSize&&(P=Math.ceil(z/t.maxTextureSize),z=t.maxTextureSize);const D=new Float32Array(z*P*4*f),F=new Gg(D,z,P,f);F.type=Ji,F.needsUpdate=!0;const A=y*4;for(let U=0;U<f;U++){const G=m[U],W=w[U],K=S[U],et=z*P*4*U;for(let Z=0;Z<G.count;Z++){const ct=Z*A;v===!0&&(s.fromBufferAttribute(G,Z),D[et+ct+0]=s.x,D[et+ct+1]=s.y,D[et+ct+2]=s.z,D[et+ct+3]=0),x===!0&&(s.fromBufferAttribute(W,Z),D[et+ct+4]=s.x,D[et+ct+5]=s.y,D[et+ct+6]=s.z,D[et+ct+7]=0),g===!0&&(s.fromBufferAttribute(K,Z),D[et+ct+8]=s.x,D[et+ct+9]=s.y,D[et+ct+10]=s.z,D[et+ct+11]=K.itemSize===4?s.w:1)}}h={count:f,texture:F,size:new rt(z,P)},i.set(a,h),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let v=0;for(let g=0;g<l.length;g++)v+=l[g];const x=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function J3(n,t,e,i){let s=new WeakMap;function o(c){const l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class yd extends Wn{constructor(t,e,i,s,o,r,a,c,l,u=Zr){if(u!==Zr&&u!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Zr&&(i=wo),i===void 0&&u===ha&&(i=fa),super(null,s,o,r,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mi,this.minFilter=c!==void 0?c:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const jg=new Wn,fm=new yd(1,1),Jg=new Gg,Qg=new zx,t2=new Kg,hm=[],dm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function Pa(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=hm[s];if(o===void 0&&(o=new Float32Array(s),hm[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function _n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function X0(n,t){let e=dm[t];e===void 0&&(e=new Int32Array(t),dm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Q3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function tS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function eS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function nS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function iS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;gm.set(i),n.uniformMatrix2fv(this.addr,!1,gm),xn(e,i)}}function sS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;mm.set(i),n.uniformMatrix3fv(this.addr,!1,mm),xn(e,i)}}function oS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;pm.set(i),n.uniformMatrix4fv(this.addr,!1,pm),xn(e,i)}}function rS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function aS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function cS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function lS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function uS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function hS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function dS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function pS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(fm.compareFunction=Bg,o=fm):o=jg,e.setTexture2D(t||o,s)}function mS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qg,s)}function gS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||t2,s)}function vS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jg,s)}function _S(n){switch(n){case 5126:return Q3;case 35664:return tS;case 35665:return eS;case 35666:return nS;case 35674:return iS;case 35675:return sS;case 35676:return oS;case 5124:case 35670:return rS;case 35667:case 35671:return aS;case 35668:case 35672:return cS;case 35669:case 35673:return lS;case 5125:return uS;case 36294:return fS;case 36295:return hS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return vS}}function xS(n,t){n.uniform1fv(this.addr,t)}function MS(n,t){const e=Pa(t,this.size,2);n.uniform2fv(this.addr,e)}function yS(n,t){const e=Pa(t,this.size,3);n.uniform3fv(this.addr,e)}function SS(n,t){const e=Pa(t,this.size,4);n.uniform4fv(this.addr,e)}function wS(n,t){const e=Pa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bS(n,t){const e=Pa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ES(n,t){const e=Pa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function TS(n,t){n.uniform1iv(this.addr,t)}function AS(n,t){n.uniform2iv(this.addr,t)}function RS(n,t){n.uniform3iv(this.addr,t)}function CS(n,t){n.uniform4iv(this.addr,t)}function PS(n,t){n.uniform1uiv(this.addr,t)}function LS(n,t){n.uniform2uiv(this.addr,t)}function IS(n,t){n.uniform3uiv(this.addr,t)}function DS(n,t){n.uniform4uiv(this.addr,t)}function US(n,t,e){const i=this.cache,s=t.length,o=X0(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||jg,o[r])}function NS(n,t,e){const i=this.cache,s=t.length,o=X0(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Qg,o[r])}function FS(n,t,e){const i=this.cache,s=t.length,o=X0(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||t2,o[r])}function OS(n,t,e){const i=this.cache,s=t.length,o=X0(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Jg,o[r])}function kS(n){switch(n){case 5126:return xS;case 35664:return MS;case 35665:return yS;case 35666:return SS;case 35674:return wS;case 35675:return bS;case 35676:return ES;case 5124:case 35670:return TS;case 35667:case 35671:return AS;case 35668:case 35672:return RS;case 35669:case 35673:return CS;case 5125:return PS;case 36294:return LS;case 36295:return IS;case 36296:return DS;case 35678:case 36198:case 36298:case 36306:case 35682:return US;case 35679:case 36299:case 36307:return NS;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return OS}}class zS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_S(e.type)}}class BS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kS(e.type)}}class HS{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Bu=/(\w+)(\])?(\[|\.)?/g;function vm(n,t){n.seq.push(t),n.map[t.id]=t}function VS(n,t,e){const i=n.name,s=i.length;for(Bu.lastIndex=0;;){const o=Bu.exec(i),r=Bu.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){vm(e,l===void 0?new zS(a,n,t):new BS(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new HS(a),vm(e,f)),e=f}}}class l0{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);VS(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function _m(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const GS=37297;let WS=0;function XS(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const xm=new re;function qS(n){we._getMatrix(xm,we.workingColorSpace,n);const t=`mat3( ${xm.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case W0:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mm(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+XS(n.getShaderSource(t),r)}else return s}function $S(n,t){const e=qS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function YS(n,t){let e;switch(t){case bg:e="Linear";break;case Eg:e="Reinhard";break;case Tg:e="Cineon";break;case cd:e="ACESFilmic";break;case Ag:e="AgX";break;case Rg:e="Neutral";break;case ix:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rl=new k;function KS(){we.getLuminanceCoefficients(Rl);const n=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function jS(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function JS(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Qa(n){return n!==""}function ym(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const QS=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(n){return n.replace(QS,ew)}const tw=new Map;function ew(n,t){let e=fe[t];if(e===void 0){const i=tw.get(t);if(i!==void 0)e=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hh(e)}const nw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(n){return n.replace(nw,iw)}function iw(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function bm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function sw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ad?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===F_?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xs&&(t="SHADOWMAP_TYPE_VSM"),t}function ow(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case la:case ua:t="ENVMAP_TYPE_CUBE";break;case V0:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rw(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ua:t="ENVMAP_MODE_REFRACTION";break}return t}function aw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wg:t="ENVMAP_BLENDING_MULTIPLY";break;case ex:t="ENVMAP_BLENDING_MIX";break;case nx:t="ENVMAP_BLENDING_ADD";break}return t}function cw(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function lw(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=sw(e),l=ow(e),u=rw(e),f=aw(e),h=cw(e),d=ZS(e),v=jS(o),x=s.createProgram();let g,m,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qa).join(`
`),m.length>0&&(m+=`
`)):(g=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),m=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mo?"#define TONE_MAPPING":"",e.toneMapping!==mo?fe.tonemapping_pars_fragment:"",e.toneMapping!==mo?YS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,$S("linearToOutputTexel",e.outputColorSpace),KS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qa).join(`
`)),r=hh(r),r=ym(r,e),r=Sm(r,e),a=hh(a),a=ym(a,e),a=Sm(a,e),r=wm(r),a=wm(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Fp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=w+g+r,y=w+m+a,z=_m(s,s.VERTEX_SHADER,S),P=_m(s,s.FRAGMENT_SHADER,y);s.attachShader(x,z),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(U){if(n.debug.checkShaderErrors){const G=s.getProgramInfoLog(x).trim(),W=s.getShaderInfoLog(z).trim(),K=s.getShaderInfoLog(P).trim();let et=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,z,P);else{const ct=Mm(s,z,"vertex"),j=Mm(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+G+`
`+ct+`
`+j)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||K==="")&&(Z=!1);Z&&(U.diagnostics={runnable:et,programLog:G,vertexShader:{log:W,prefix:g},fragmentShader:{log:K,prefix:m}})}s.deleteShader(z),s.deleteShader(P),F=new l0(s,x),A=JS(s,x)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let A;this.getAttributes=function(){return A===void 0&&D(this),A};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,GS)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=WS++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=z,this.fragmentShader=P,this}let uw=0;class fw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new hw(t),e.set(t,i)),i}}class hw{constructor(t){this.id=uw++,this.code=t,this.usedTimes=0}}function dw(n,t,e,i,s,o,r){const a=new vd,c=new fw,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,b,U,G,W){const K=G.fog,et=W.geometry,Z=A.isMeshStandardMaterial?G.environment:null,ct=(A.isMeshStandardMaterial?e:t).get(A.envMap||Z),j=ct&&ct.mapping===V0?ct.image.height:null,yt=v[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));const Pt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ot=Pt!==void 0?Pt.length:0;let ne=0;et.morphAttributes.position!==void 0&&(ne=1),et.morphAttributes.normal!==void 0&&(ne=2),et.morphAttributes.color!==void 0&&(ne=3);let De,st,mt,zt;if(yt){const Fe=Yi[yt];De=Fe.vertexShader,st=Fe.fragmentShader}else De=A.vertexShader,st=A.fragmentShader,c.update(A),mt=c.getVertexShaderID(A),zt=c.getFragmentShaderID(A);const vt=n.getRenderTarget(),qt=n.state.buffers.depth.getReversed(),te=W.isInstancedMesh===!0,Zt=W.isBatchedMesh===!0,Te=!!A.map,at=!!A.matcap,dt=!!ct,N=!!A.aoMap,Wt=!!A.lightMap,ut=!!A.bumpMap,Ut=!!A.normalMap,xt=!!A.displacementMap,$t=!!A.emissiveMap,It=!!A.metalnessMap,R=!!A.roughnessMap,E=A.anisotropy>0,X=A.clearcoat>0,nt=A.dispersion>0,lt=A.iridescence>0,it=A.sheen>0,Bt=A.transmission>0,wt=E&&!!A.anisotropyMap,Dt=X&&!!A.clearcoatMap,_e=X&&!!A.clearcoatNormalMap,ft=X&&!!A.clearcoatRoughnessMap,Nt=lt&&!!A.iridescenceMap,Yt=lt&&!!A.iridescenceThicknessMap,jt=it&&!!A.sheenColorMap,Ft=it&&!!A.sheenRoughnessMap,Se=!!A.specularMap,ue=!!A.specularColorMap,Xe=!!A.specularIntensityMap,B=Bt&&!!A.transmissionMap,bt=Bt&&!!A.thicknessMap,J=!!A.gradientMap,ot=!!A.alphaMap,Rt=A.alphaTest>0,Tt=!!A.alphaHash,se=!!A.extensions;let sn=mo;A.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(sn=n.toneMapping);const Ln={shaderID:yt,shaderType:A.type,shaderName:A.name,vertexShader:De,fragmentShader:st,defines:A.defines,customVertexShaderID:mt,customFragmentShaderID:zt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:Zt,batchingColor:Zt&&W._colorsTexture!==null,instancing:te,instancingColor:te&&W.instanceColor!==null,instancingMorph:te&&W.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Aa,alphaToCoverage:!!A.alphaToCoverage,map:Te,matcap:at,envMap:dt,envMapMode:dt&&ct.mapping,envMapCubeUVHeight:j,aoMap:N,lightMap:Wt,bumpMap:ut,normalMap:Ut,displacementMap:h&&xt,emissiveMap:$t,normalMapObjectSpace:Ut&&A.normalMapType===ax,normalMapTangentSpace:Ut&&A.normalMapType===zg,metalnessMap:It,roughnessMap:R,anisotropy:E,anisotropyMap:wt,clearcoat:X,clearcoatMap:Dt,clearcoatNormalMap:_e,clearcoatRoughnessMap:ft,dispersion:nt,iridescence:lt,iridescenceMap:Nt,iridescenceThicknessMap:Yt,sheen:it,sheenColorMap:jt,sheenRoughnessMap:Ft,specularMap:Se,specularColorMap:ue,specularIntensityMap:Xe,transmission:Bt,transmissionMap:B,thicknessMap:bt,gradientMap:J,opaque:A.transparent===!1&&A.blending===Jo&&A.alphaToCoverage===!1,alphaMap:ot,alphaTest:Rt,alphaHash:Tt,combine:A.combine,mapUv:Te&&x(A.map.channel),aoMapUv:N&&x(A.aoMap.channel),lightMapUv:Wt&&x(A.lightMap.channel),bumpMapUv:ut&&x(A.bumpMap.channel),normalMapUv:Ut&&x(A.normalMap.channel),displacementMapUv:xt&&x(A.displacementMap.channel),emissiveMapUv:$t&&x(A.emissiveMap.channel),metalnessMapUv:It&&x(A.metalnessMap.channel),roughnessMapUv:R&&x(A.roughnessMap.channel),anisotropyMapUv:wt&&x(A.anisotropyMap.channel),clearcoatMapUv:Dt&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(A.sheenRoughnessMap.channel),specularMapUv:Se&&x(A.specularMap.channel),specularColorMapUv:ue&&x(A.specularColorMap.channel),specularIntensityMapUv:Xe&&x(A.specularIntensityMap.channel),transmissionMapUv:B&&x(A.transmissionMap.channel),thicknessMapUv:bt&&x(A.thicknessMap.channel),alphaMapUv:ot&&x(A.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Ut||E),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!et.attributes.uv&&(Te||ot),fog:!!K,useFog:A.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:qt,skinning:W.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:sn,decodeVideoTexture:Te&&A.map.isVideoTexture===!0&&we.getTransfer(A.map.colorSpace)===Oe,decodeVideoTextureEmissive:$t&&A.emissiveMap.isVideoTexture===!0&&we.getTransfer(A.emissiveMap.colorSpace)===Oe,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Pe,flipSided:A.side===Gn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:se&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&A.extensions.multiDraw===!0||Zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ln.vertexUv1s=l.has(1),Ln.vertexUv2s=l.has(2),Ln.vertexUv3s=l.has(3),l.clear(),Ln}function m(A){const b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(const U in A.defines)b.push(U),b.push(A.defines[U]);return A.isRawShaderMaterial===!1&&(w(b,A),S(b,A),b.push(n.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function w(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function S(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){const b=v[A.type];let U;if(b){const G=Yi[b];U=wc.clone(G.uniforms)}else U=A.uniforms;return U}function z(A,b){let U;for(let G=0,W=u.length;G<W;G++){const K=u[G];if(K.cacheKey===b){U=K,++U.usedTimes;break}}return U===void 0&&(U=new lw(n,b,A,o),u.push(U)),U}function P(A){if(--A.usedTimes===0){const b=u.indexOf(A);u[b]=u[u.length-1],u.pop(),A.destroy()}}function D(A){c.remove(A)}function F(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:z,releaseProgram:P,releaseShaderCache:D,programs:u,dispose:F}}function pw(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function mw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Em(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tm(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(f,h,d,v,x,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:h,material:d,groupOrder:v,renderOrder:f.renderOrder,z:x,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=d,m.groupOrder=v,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,h,d,v,x,g){const m=r(f,h,d,v,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(f,h,d,v,x,g){const m=r(f,h,d,v,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,h){e.length>1&&e.sort(f||mw),i.length>1&&i.sort(h||Em),s.length>1&&s.sort(h||Em)}function u(){for(let f=t,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function gw(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Tm,n.set(i,[r])):s>=o.length?(r=new Tm,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function vw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Ct};break;case"SpotLight":e={position:new k,direction:new k,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function _w(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let xw=0;function Mw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function yw(n){const t=new vw,e=_w(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);const s=new k,o=new le,r=new le;function a(l){let u=0,f=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,v=0,x=0,g=0,m=0,w=0,S=0,y=0,z=0,P=0,D=0;l.sort(Mw);for(let A=0,b=l.length;A<b;A++){const U=l[A],G=U.color,W=U.intensity,K=U.distance,et=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=G.r*W,f+=G.g*W,h+=G.b*W;else if(U.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(U.sh.coefficients[Z],W);D++}else if(U.isDirectionalLight){const Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ct=U.shadow,j=e.get(U);j.shadowIntensity=ct.intensity,j.shadowBias=ct.bias,j.shadowNormalBias=ct.normalBias,j.shadowRadius=ct.radius,j.shadowMapSize=ct.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=et,i.directionalShadowMatrix[d]=U.shadow.matrix,w++}i.directional[d]=Z,d++}else if(U.isSpotLight){const Z=t.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(G).multiplyScalar(W),Z.distance=K,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,i.spot[x]=Z;const ct=U.shadow;if(U.map&&(i.spotLightMap[z]=U.map,z++,ct.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[x]=ct.matrix,U.castShadow){const j=e.get(U);j.shadowIntensity=ct.intensity,j.shadowBias=ct.bias,j.shadowNormalBias=ct.normalBias,j.shadowRadius=ct.radius,j.shadowMapSize=ct.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=et,y++}x++}else if(U.isRectAreaLight){const Z=t.get(U);Z.color.copy(G).multiplyScalar(W),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=Z,g++}else if(U.isPointLight){const Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){const ct=U.shadow,j=e.get(U);j.shadowIntensity=ct.intensity,j.shadowBias=ct.bias,j.shadowNormalBias=ct.normalBias,j.shadowRadius=ct.radius,j.shadowMapSize=ct.mapSize,j.shadowCameraNear=ct.camera.near,j.shadowCameraFar=ct.camera.far,i.pointShadow[v]=j,i.pointShadowMap[v]=et,i.pointShadowMatrix[v]=U.shadow.matrix,S++}i.point[v]=Z,v++}else if(U.isHemisphereLight){const Z=t.get(U);Z.skyColor.copy(U.color).multiplyScalar(W),Z.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[m]=Z,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const F=i.hash;(F.directionalLength!==d||F.pointLength!==v||F.spotLength!==x||F.rectAreaLength!==g||F.hemiLength!==m||F.numDirectionalShadows!==w||F.numPointShadows!==S||F.numSpotShadows!==y||F.numSpotMaps!==z||F.numLightProbes!==D)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+z-P,i.spotLightMap.length=z,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=D,F.directionalLength=d,F.pointLength=v,F.spotLength=x,F.rectAreaLength=g,F.hemiLength=m,F.numDirectionalShadows=w,F.numPointShadows=S,F.numSpotShadows=y,F.numSpotMaps=z,F.numLightProbes=D,i.version=xw++)}function c(l,u){let f=0,h=0,d=0,v=0,x=0;const g=u.matrixWorldInverse;for(let m=0,w=l.length;m<w;m++){const S=l[m];if(S.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(S.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),r.identity(),o.copy(S.matrixWorld),o.premultiply(g),r.extractRotation(o),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),v++}else if(S.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Am(n){const t=new yw(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function o(u){e.push(u)}function r(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Sw(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Am(n),t.set(s,[a])):o>=r.length?(a=new Am(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class ww extends Ca{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ox,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bw extends Ca{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tw=`uniform sampler2D shadow_pass;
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
}`;function Aw(n,t,e){let i=new _d;const s=new rt,o=new rt,r=new Be,a=new ww({depthPacking:rx}),c=new bw,l={},u=e.maxTextureSize,f={[So]:Gn,[Gn]:So,[Pe]:Pe},h=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Ew,fragmentShader:Tw}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const v=new Ge;v.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new me(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ad;let m=this.type;this.render=function(P,D,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;const A=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Ns),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const W=m!==xs&&this.type===xs,K=m===xs&&this.type!==xs;for(let et=0,Z=P.length;et<Z;et++){const ct=P[et],j=ct.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const yt=j.getFrameExtents();if(s.multiply(yt),o.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/yt.x),s.x=o.x*yt.x,j.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/yt.y),s.y=o.y*yt.y,j.mapSize.y=o.y)),j.map===null||W===!0||K===!0){const Ot=this.type!==xs?{minFilter:mi,magFilter:mi}:{};j.map!==null&&j.map.dispose(),j.map=new Ei(s.x,s.y,Ot),j.map.texture.name=ct.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();const Pt=j.getViewportCount();for(let Ot=0;Ot<Pt;Ot++){const ne=j.getViewport(Ot);r.set(o.x*ne.x,o.y*ne.y,o.x*ne.z,o.y*ne.w),G.viewport(r),j.updateMatrices(ct,Ot),i=j.getFrustum(),y(D,F,j.camera,ct,this.type)}j.isPointLightShadow!==!0&&this.type===xs&&w(j,F),j.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(A,b,U)};function w(P,D){const F=t.update(x);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ei(s.x,s.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(D,null,F,h,x,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(D,null,F,d,x,null)}function S(P,D,F,A){let b=null;const U=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(U!==void 0)b=U;else if(b=F.isPointLight===!0?c:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const G=b.uuid,W=D.uuid;let K=l[G];K===void 0&&(K={},l[G]=K);let et=K[W];et===void 0&&(et=b.clone(),K[W]=et,D.addEventListener("dispose",z)),b=et}if(b.visible=D.visible,b.wireframe=D.wireframe,A===xs?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:f[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const G=n.properties.get(b);G.light=F}return b}function y(P,D,F,A,b){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===xs)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);const W=t.update(P),K=P.material;if(Array.isArray(K)){const et=W.groups;for(let Z=0,ct=et.length;Z<ct;Z++){const j=et[Z],yt=K[j.materialIndex];if(yt&&yt.visible){const Pt=S(P,yt,A,b);P.onBeforeShadow(n,P,D,F,W,Pt,j),n.renderBufferDirect(F,null,W,Pt,P,j),P.onAfterShadow(n,P,D,F,W,Pt,j)}}}else if(K.visible){const et=S(P,K,A,b);P.onBeforeShadow(n,P,D,F,W,et,null),n.renderBufferDirect(F,null,W,et,P,null),P.onAfterShadow(n,P,D,F,W,et,null)}}const G=P.children;for(let W=0,K=G.length;W<K;W++)y(G[W],D,F,A,b)}function z(P){P.target.removeEventListener("dispose",z);for(const F in l){const A=l[F],b=P.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}const Rw={[Cf]:Pf,[Lf]:Uf,[If]:Nf,[ca]:Df,[Pf]:Cf,[Uf]:Lf,[Nf]:If,[Df]:ca};function Cw(n,t){function e(){let B=!1;const bt=new Be;let J=null;const ot=new Be(0,0,0,0);return{setMask:function(Rt){J!==Rt&&!B&&(n.colorMask(Rt,Rt,Rt,Rt),J=Rt)},setLocked:function(Rt){B=Rt},setClear:function(Rt,Tt,se,sn,Ln){Ln===!0&&(Rt*=sn,Tt*=sn,se*=sn),bt.set(Rt,Tt,se,sn),ot.equals(bt)===!1&&(n.clearColor(Rt,Tt,se,sn),ot.copy(bt))},reset:function(){B=!1,J=null,ot.set(-1,0,0,0)}}}function i(){let B=!1,bt=!1,J=null,ot=null,Rt=null;return{setReversed:function(Tt){if(bt!==Tt){const se=t.get("EXT_clip_control");bt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const sn=Rt;Rt=null,this.setClear(sn)}bt=Tt},getReversed:function(){return bt},setTest:function(Tt){Tt?vt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(Tt){J!==Tt&&!B&&(n.depthMask(Tt),J=Tt)},setFunc:function(Tt){if(bt&&(Tt=Rw[Tt]),ot!==Tt){switch(Tt){case Cf:n.depthFunc(n.NEVER);break;case Pf:n.depthFunc(n.ALWAYS);break;case Lf:n.depthFunc(n.LESS);break;case ca:n.depthFunc(n.LEQUAL);break;case If:n.depthFunc(n.EQUAL);break;case Df:n.depthFunc(n.GEQUAL);break;case Uf:n.depthFunc(n.GREATER);break;case Nf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=Tt}},setLocked:function(Tt){B=Tt},setClear:function(Tt){Rt!==Tt&&(bt&&(Tt=1-Tt),n.clearDepth(Tt),Rt=Tt)},reset:function(){B=!1,J=null,ot=null,Rt=null,bt=!1}}}function s(){let B=!1,bt=null,J=null,ot=null,Rt=null,Tt=null,se=null,sn=null,Ln=null;return{setTest:function(Fe){B||(Fe?vt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(Fe){bt!==Fe&&!B&&(n.stencilMask(Fe),bt=Fe)},setFunc:function(Fe,Pi,fs){(J!==Fe||ot!==Pi||Rt!==fs)&&(n.stencilFunc(Fe,Pi,fs),J=Fe,ot=Pi,Rt=fs)},setOp:function(Fe,Pi,fs){(Tt!==Fe||se!==Pi||sn!==fs)&&(n.stencilOp(Fe,Pi,fs),Tt=Fe,se=Pi,sn=fs)},setLocked:function(Fe){B=Fe},setClear:function(Fe){Ln!==Fe&&(n.clearStencil(Fe),Ln=Fe)},reset:function(){B=!1,bt=null,J=null,ot=null,Rt=null,Tt=null,se=null,sn=null,Ln=null}}}const o=new e,r=new i,a=new s,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],v=null,x=!1,g=null,m=null,w=null,S=null,y=null,z=null,P=null,D=new Ct(0,0,0),F=0,A=!1,b=null,U=null,G=null,W=null,K=null;const et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,ct=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=ct>=1):j.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=ct>=2);let yt=null,Pt={};const Ot=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),De=new Be().fromArray(Ot),st=new Be().fromArray(ne);function mt(B,bt,J,ot){const Rt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(B,Tt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<J;se++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(bt+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Tt}const zt={};zt[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),vt(n.DEPTH_TEST),r.setFunc(ca),ut(!1),Ut(Lp),vt(n.CULL_FACE),N(Ns);function vt(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function qt(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function te(B,bt){return f[B]!==bt?(n.bindFramebuffer(B,bt),f[B]=bt,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=bt),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function Zt(B,bt){let J=d,ot=!1;if(B){J=h.get(bt),J===void 0&&(J=[],h.set(bt,J));const Rt=B.textures;if(J.length!==Rt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,se=Rt.length;Tt<se;Tt++)J[Tt]=n.COLOR_ATTACHMENT0+Tt;J.length=Rt.length,ot=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ot=!0);ot&&n.drawBuffers(J)}function Te(B){return v!==B?(n.useProgram(B),v=B,!0):!1}const at={[Bo]:n.FUNC_ADD,[k_]:n.FUNC_SUBTRACT,[z_]:n.FUNC_REVERSE_SUBTRACT};at[B_]=n.MIN,at[H_]=n.MAX;const dt={[V_]:n.ZERO,[G_]:n.ONE,[W_]:n.SRC_COLOR,[Af]:n.SRC_ALPHA,[Z_]:n.SRC_ALPHA_SATURATE,[Y_]:n.DST_COLOR,[q_]:n.DST_ALPHA,[X_]:n.ONE_MINUS_SRC_COLOR,[Rf]:n.ONE_MINUS_SRC_ALPHA,[K_]:n.ONE_MINUS_DST_COLOR,[$_]:n.ONE_MINUS_DST_ALPHA,[j_]:n.CONSTANT_COLOR,[J_]:n.ONE_MINUS_CONSTANT_COLOR,[Q_]:n.CONSTANT_ALPHA,[tx]:n.ONE_MINUS_CONSTANT_ALPHA};function N(B,bt,J,ot,Rt,Tt,se,sn,Ln,Fe){if(B===Ns){x===!0&&(qt(n.BLEND),x=!1);return}if(x===!1&&(vt(n.BLEND),x=!0),B!==O_){if(B!==g||Fe!==A){if((m!==Bo||y!==Bo)&&(n.blendEquation(n.FUNC_ADD),m=Bo,y=Bo),Fe)switch(B){case Jo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case si:n.blendFunc(n.ONE,n.ONE);break;case Ip:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Jo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case si:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ip:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,S=null,z=null,P=null,D.set(0,0,0),F=0,g=B,A=Fe}return}Rt=Rt||bt,Tt=Tt||J,se=se||ot,(bt!==m||Rt!==y)&&(n.blendEquationSeparate(at[bt],at[Rt]),m=bt,y=Rt),(J!==w||ot!==S||Tt!==z||se!==P)&&(n.blendFuncSeparate(dt[J],dt[ot],dt[Tt],dt[se]),w=J,S=ot,z=Tt,P=se),(sn.equals(D)===!1||Ln!==F)&&(n.blendColor(sn.r,sn.g,sn.b,Ln),D.copy(sn),F=Ln),g=B,A=!1}function Wt(B,bt){B.side===Pe?qt(n.CULL_FACE):vt(n.CULL_FACE);let J=B.side===Gn;bt&&(J=!J),ut(J),B.blending===Jo&&B.transparent===!1?N(Ns):N(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const ot=B.stencilWrite;a.setTest(ot),ot&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),$t(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function Ut(B){B!==U_?(vt(n.CULL_FACE),B!==U&&(B===Lp?n.cullFace(n.BACK):B===N_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),U=B}function xt(B){B!==G&&(Z&&n.lineWidth(B),G=B)}function $t(B,bt,J){B?(vt(n.POLYGON_OFFSET_FILL),(W!==bt||K!==J)&&(n.polygonOffset(bt,J),W=bt,K=J)):qt(n.POLYGON_OFFSET_FILL)}function It(B){B?vt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function R(B){B===void 0&&(B=n.TEXTURE0+et-1),yt!==B&&(n.activeTexture(B),yt=B)}function E(B,bt,J){J===void 0&&(yt===null?J=n.TEXTURE0+et-1:J=yt);let ot=Pt[J];ot===void 0&&(ot={type:void 0,texture:void 0},Pt[J]=ot),(ot.type!==B||ot.texture!==bt)&&(yt!==J&&(n.activeTexture(J),yt=J),n.bindTexture(B,bt||zt[B]),ot.type=B,ot.texture=bt)}function X(){const B=Pt[yt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Yt(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function jt(B){De.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),De.copy(B))}function Ft(B){st.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),st.copy(B))}function Se(B,bt){let J=l.get(bt);J===void 0&&(J=new WeakMap,l.set(bt,J));let ot=J.get(B);ot===void 0&&(ot=n.getUniformBlockIndex(bt,B.name),J.set(B,ot))}function ue(B,bt){const ot=l.get(bt).get(B);c.get(bt)!==ot&&(n.uniformBlockBinding(bt,ot,B.__bindingPointIndex),c.set(bt,ot))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},yt=null,Pt={},f={},h=new WeakMap,d=[],v=null,x=!1,g=null,m=null,w=null,S=null,y=null,z=null,P=null,D=new Ct(0,0,0),F=0,A=!1,b=null,U=null,G=null,W=null,K=null,De.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:vt,disable:qt,bindFramebuffer:te,drawBuffers:Zt,useProgram:Te,setBlending:N,setMaterial:Wt,setFlipSided:ut,setCullFace:Ut,setLineWidth:xt,setPolygonOffset:$t,setScissorTest:It,activeTexture:R,bindTexture:E,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:lt,texImage2D:Nt,texImage3D:Yt,updateUBOMapping:Se,uniformBlockBinding:ue,texStorage2D:_e,texStorage3D:ft,texSubImage2D:it,texSubImage3D:Bt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Dt,scissor:jt,viewport:Ft,reset:Xe}}function Rm(n,t,e,i){const s=Pw(i);switch(e){case Dg:return n*t;case Ng:return n*t;case Fg:return n*t*2;case G0:return n*t/s.components*s.byteLength;case hd:return n*t/s.components*s.byteLength;case Og:return n*t*2/s.components*s.byteLength;case dd:return n*t*2/s.components*s.byteLength;case Ug:return n*t*3/s.components*s.byteLength;case ki:return n*t*4/s.components*s.byteLength;case pd:return n*t*4/s.components*s.byteLength;case s0:case o0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case r0:case a0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hf:case Gf:return Math.max(n,16)*Math.max(t,8)/4;case Bf:case Vf:return Math.max(n,8)*Math.max(t,8)/2;case Wf:case Xf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $f:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case th:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ih:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case oh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case c0:case ah:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kg:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case uh:case fh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pw(n){switch(n){case Vs:case Pg:return{byteLength:1,components:1};case yc:case Lg:case ns:return{byteLength:2,components:1};case ud:case fd:return{byteLength:2,components:4};case wo:case ld:case Ji:return{byteLength:4,components:1};case Ig:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Lw(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,E){return d?new OffscreenCanvas(R,E):T0("canvas")}function x(R,E,X){let nt=1;const lt=It(R);if((lt.width>X||lt.height>X)&&(nt=X/Math.max(lt.width,lt.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const it=Math.floor(nt*lt.width),Bt=Math.floor(nt*lt.height);f===void 0&&(f=v(it,Bt));const wt=E?v(it,Bt):f;return wt.width=it,wt.height=Bt,wt.getContext("2d").drawImage(R,0,0,it,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+Bt+")."),wt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,E,X,nt,lt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let it=E;if(E===n.RED&&(X===n.FLOAT&&(it=n.R32F),X===n.HALF_FLOAT&&(it=n.R16F),X===n.UNSIGNED_BYTE&&(it=n.R8)),E===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.R8UI),X===n.UNSIGNED_SHORT&&(it=n.R16UI),X===n.UNSIGNED_INT&&(it=n.R32UI),X===n.BYTE&&(it=n.R8I),X===n.SHORT&&(it=n.R16I),X===n.INT&&(it=n.R32I)),E===n.RG&&(X===n.FLOAT&&(it=n.RG32F),X===n.HALF_FLOAT&&(it=n.RG16F),X===n.UNSIGNED_BYTE&&(it=n.RG8)),E===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RG8UI),X===n.UNSIGNED_SHORT&&(it=n.RG16UI),X===n.UNSIGNED_INT&&(it=n.RG32UI),X===n.BYTE&&(it=n.RG8I),X===n.SHORT&&(it=n.RG16I),X===n.INT&&(it=n.RG32I)),E===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGB8UI),X===n.UNSIGNED_SHORT&&(it=n.RGB16UI),X===n.UNSIGNED_INT&&(it=n.RGB32UI),X===n.BYTE&&(it=n.RGB8I),X===n.SHORT&&(it=n.RGB16I),X===n.INT&&(it=n.RGB32I)),E===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),X===n.UNSIGNED_INT&&(it=n.RGBA32UI),X===n.BYTE&&(it=n.RGBA8I),X===n.SHORT&&(it=n.RGBA16I),X===n.INT&&(it=n.RGBA32I)),E===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),E===n.RGBA){const Bt=lt?W0:we.getTransfer(nt);X===n.FLOAT&&(it=n.RGBA32F),X===n.HALF_FLOAT&&(it=n.RGBA16F),X===n.UNSIGNED_BYTE&&(it=Bt===Oe?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(R,E){let X;return R?E===null||E===wo||E===fa?X=n.DEPTH24_STENCIL8:E===Ji?X=n.DEPTH32F_STENCIL8:E===yc&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===wo||E===fa?X=n.DEPTH_COMPONENT24:E===Ji?X=n.DEPTH_COMPONENT32F:E===yc&&(X=n.DEPTH_COMPONENT16),X}function z(R,E){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==mi&&R.minFilter!==ji?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function P(R){const E=R.target;E.removeEventListener("dispose",P),F(E),E.isVideoTexture&&u.delete(E)}function D(R){const E=R.target;E.removeEventListener("dispose",D),b(E)}function F(R){const E=i.get(R);if(E.__webglInit===void 0)return;const X=R.source,nt=h.get(X);if(nt){const lt=nt[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&A(R),Object.keys(nt).length===0&&h.delete(X)}i.remove(R)}function A(R){const E=i.get(R);n.deleteTexture(E.__webglTexture);const X=R.source,nt=h.get(X);delete nt[E.__cacheKey],r.memory.textures--}function b(R){const E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let lt=0;lt<E.__webglFramebuffer[nt].length;lt++)n.deleteFramebuffer(E.__webglFramebuffer[nt][lt]);else n.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[nt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const X=R.textures;for(let nt=0,lt=X.length;nt<lt;nt++){const it=i.get(X[nt]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),r.memory.textures--),i.remove(X[nt])}i.remove(R)}let U=0;function G(){U=0}function W(){const R=U;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function K(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function et(R,E){const X=i.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){const nt=R.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(X,R,E);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+E)}function Z(R,E){const X=i.get(R);if(R.version>0&&X.__version!==R.version){st(X,R,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+E)}function ct(R,E){const X=i.get(R);if(R.version>0&&X.__version!==R.version){st(X,R,E);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+E)}function j(R,E){const X=i.get(R);if(R.version>0&&X.__version!==R.version){mt(X,R,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+E)}const yt={[kf]:n.REPEAT,[Xo]:n.CLAMP_TO_EDGE,[zf]:n.MIRRORED_REPEAT},Pt={[mi]:n.NEAREST,[sx]:n.NEAREST_MIPMAP_NEAREST,[cl]:n.NEAREST_MIPMAP_LINEAR,[ji]:n.LINEAR,[pu]:n.LINEAR_MIPMAP_NEAREST,[qo]:n.LINEAR_MIPMAP_LINEAR},Ot={[cx]:n.NEVER,[px]:n.ALWAYS,[lx]:n.LESS,[Bg]:n.LEQUAL,[ux]:n.EQUAL,[dx]:n.GEQUAL,[fx]:n.GREATER,[hx]:n.NOTEQUAL};function ne(R,E){if(E.type===Ji&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ji||E.magFilter===pu||E.magFilter===cl||E.magFilter===qo||E.minFilter===ji||E.minFilter===pu||E.minFilter===cl||E.minFilter===qo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,yt[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,yt[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,yt[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Pt[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Pt[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===mi||E.minFilter!==cl&&E.minFilter!==qo||E.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function De(R,E){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",P));const nt=E.source;let lt=h.get(nt);lt===void 0&&(lt={},h.set(nt,lt));const it=K(E);if(it!==R.__cacheKey){lt[it]===void 0&&(lt[it]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,X=!0),lt[it].usedTimes++;const Bt=lt[R.__cacheKey];Bt!==void 0&&(lt[R.__cacheKey].usedTimes--,Bt.usedTimes===0&&A(E)),R.__cacheKey=it,R.__webglTexture=lt[it].texture}return X}function st(R,E,X){let nt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=n.TEXTURE_3D);const lt=De(R,E),it=E.source;e.bindTexture(nt,R.__webglTexture,n.TEXTURE0+X);const Bt=i.get(it);if(it.version!==Bt.__version||lt===!0){e.activeTexture(n.TEXTURE0+X);const wt=we.getPrimaries(we.workingColorSpace),Dt=E.colorSpace===uo?null:we.getPrimaries(E.colorSpace),_e=E.colorSpace===uo||wt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ft=x(E.image,!1,s.maxTextureSize);ft=$t(E,ft);const Nt=o.convert(E.format,E.colorSpace),Yt=o.convert(E.type);let jt=S(E.internalFormat,Nt,Yt,E.colorSpace,E.isVideoTexture);ne(nt,E);let Ft;const Se=E.mipmaps,ue=E.isVideoTexture!==!0,Xe=Bt.__version===void 0||lt===!0,B=it.dataReady,bt=z(E,ft);if(E.isDepthTexture)jt=y(E.format===ha,E.type),Xe&&(ue?e.texStorage2D(n.TEXTURE_2D,1,jt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,jt,ft.width,ft.height,0,Nt,Yt,null));else if(E.isDataTexture)if(Se.length>0){ue&&Xe&&e.texStorage2D(n.TEXTURE_2D,bt,jt,Se[0].width,Se[0].height);for(let J=0,ot=Se.length;J<ot;J++)Ft=Se[J],ue?B&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Ft.width,Ft.height,Nt,Yt,Ft.data):e.texImage2D(n.TEXTURE_2D,J,jt,Ft.width,Ft.height,0,Nt,Yt,Ft.data);E.generateMipmaps=!1}else ue?(Xe&&e.texStorage2D(n.TEXTURE_2D,bt,jt,ft.width,ft.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft.width,ft.height,Nt,Yt,ft.data)):e.texImage2D(n.TEXTURE_2D,0,jt,ft.width,ft.height,0,Nt,Yt,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ue&&Xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,jt,Se[0].width,Se[0].height,ft.depth);for(let J=0,ot=Se.length;J<ot;J++)if(Ft=Se[J],E.format!==ki)if(Nt!==null)if(ue){if(B)if(E.layerUpdates.size>0){const Rt=Rm(Ft.width,Ft.height,E.format,E.type);for(const Tt of E.layerUpdates){const se=Ft.data.subarray(Tt*Rt/Ft.data.BYTES_PER_ELEMENT,(Tt+1)*Rt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Tt,Ft.width,Ft.height,1,Nt,se)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ft.width,Ft.height,ft.depth,Nt,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,jt,Ft.width,Ft.height,ft.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ft.width,Ft.height,ft.depth,Nt,Yt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,jt,Ft.width,Ft.height,ft.depth,0,Nt,Yt,Ft.data)}else{ue&&Xe&&e.texStorage2D(n.TEXTURE_2D,bt,jt,Se[0].width,Se[0].height);for(let J=0,ot=Se.length;J<ot;J++)Ft=Se[J],E.format!==ki?Nt!==null?ue?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Ft.width,Ft.height,Nt,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,J,jt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?B&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Ft.width,Ft.height,Nt,Yt,Ft.data):e.texImage2D(n.TEXTURE_2D,J,jt,Ft.width,Ft.height,0,Nt,Yt,Ft.data)}else if(E.isDataArrayTexture)if(ue){if(Xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,jt,ft.width,ft.height,ft.depth),B)if(E.layerUpdates.size>0){const J=Rm(ft.width,ft.height,E.format,E.type);for(const ot of E.layerUpdates){const Rt=ft.data.subarray(ot*J/ft.data.BYTES_PER_ELEMENT,(ot+1)*J/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ft.width,ft.height,1,Nt,Yt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Nt,Yt,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,jt,ft.width,ft.height,ft.depth,0,Nt,Yt,ft.data);else if(E.isData3DTexture)ue?(Xe&&e.texStorage3D(n.TEXTURE_3D,bt,jt,ft.width,ft.height,ft.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Nt,Yt,ft.data)):e.texImage3D(n.TEXTURE_3D,0,jt,ft.width,ft.height,ft.depth,0,Nt,Yt,ft.data);else if(E.isFramebufferTexture){if(Xe)if(ue)e.texStorage2D(n.TEXTURE_2D,bt,jt,ft.width,ft.height);else{let J=ft.width,ot=ft.height;for(let Rt=0;Rt<bt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,jt,J,ot,0,Nt,Yt,null),J>>=1,ot>>=1}}else if(Se.length>0){if(ue&&Xe){const J=It(Se[0]);e.texStorage2D(n.TEXTURE_2D,bt,jt,J.width,J.height)}for(let J=0,ot=Se.length;J<ot;J++)Ft=Se[J],ue?B&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Nt,Yt,Ft):e.texImage2D(n.TEXTURE_2D,J,jt,Nt,Yt,Ft);E.generateMipmaps=!1}else if(ue){if(Xe){const J=It(ft);e.texStorage2D(n.TEXTURE_2D,bt,jt,J.width,J.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Yt,ft)}else e.texImage2D(n.TEXTURE_2D,0,jt,Nt,Yt,ft);g(E)&&m(nt),Bt.__version=it.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function mt(R,E,X){if(E.image.length!==6)return;const nt=De(R,E),lt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);const it=i.get(lt);if(lt.version!==it.__version||nt===!0){e.activeTexture(n.TEXTURE0+X);const Bt=we.getPrimaries(we.workingColorSpace),wt=E.colorSpace===uo?null:we.getPrimaries(E.colorSpace),Dt=E.colorSpace===uo||Bt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const _e=E.isCompressedTexture||E.image[0].isCompressedTexture,ft=E.image[0]&&E.image[0].isDataTexture,Nt=[];for(let ot=0;ot<6;ot++)!_e&&!ft?Nt[ot]=x(E.image[ot],!0,s.maxCubemapSize):Nt[ot]=ft?E.image[ot].image:E.image[ot],Nt[ot]=$t(E,Nt[ot]);const Yt=Nt[0],jt=o.convert(E.format,E.colorSpace),Ft=o.convert(E.type),Se=S(E.internalFormat,jt,Ft,E.colorSpace),ue=E.isVideoTexture!==!0,Xe=it.__version===void 0||nt===!0,B=lt.dataReady;let bt=z(E,Yt);ne(n.TEXTURE_CUBE_MAP,E);let J;if(_e){ue&&Xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Se,Yt.width,Yt.height);for(let ot=0;ot<6;ot++){J=Nt[ot].mipmaps;for(let Rt=0;Rt<J.length;Rt++){const Tt=J[Rt];E.format!==ki?jt!==null?ue?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,0,0,Tt.width,Tt.height,jt,Tt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,Se,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,0,0,Tt.width,Tt.height,jt,Ft,Tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,Se,Tt.width,Tt.height,0,jt,Ft,Tt.data)}}}else{if(J=E.mipmaps,ue&&Xe){J.length>0&&bt++;const ot=It(Nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Se,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ft){ue?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Nt[ot].width,Nt[ot].height,jt,Ft,Nt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Se,Nt[ot].width,Nt[ot].height,0,jt,Ft,Nt[ot].data);for(let Rt=0;Rt<J.length;Rt++){const se=J[Rt].image[ot].image;ue?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,0,0,se.width,se.height,jt,Ft,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,Se,se.width,se.height,0,jt,Ft,se.data)}}else{ue?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,jt,Ft,Nt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Se,jt,Ft,Nt[ot]);for(let Rt=0;Rt<J.length;Rt++){const Tt=J[Rt];ue?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,0,0,jt,Ft,Tt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,Se,jt,Ft,Tt.image[ot])}}}g(E)&&m(n.TEXTURE_CUBE_MAP),it.__version=lt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function zt(R,E,X,nt,lt,it){const Bt=o.convert(X.format,X.colorSpace),wt=o.convert(X.type),Dt=S(X.internalFormat,Bt,wt,X.colorSpace),_e=i.get(E),ft=i.get(X);if(ft.__renderTarget=E,!_e.__hasExternalTextures){const Nt=Math.max(1,E.width>>it),Yt=Math.max(1,E.height>>it);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Dt,Nt,Yt,E.depth,0,Bt,wt,null):e.texImage2D(lt,it,Dt,Nt,Yt,0,Bt,wt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Ut(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,lt,ft.__webglTexture,0,ut(E)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,lt,ft.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(R,E,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){const nt=E.depthTexture,lt=nt&&nt.isDepthTexture?nt.type:null,it=y(E.stencilBuffer,lt),Bt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=ut(E);Ut(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,it,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,it,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,it,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,R)}else{const nt=E.textures;for(let lt=0;lt<nt.length;lt++){const it=nt[lt],Bt=o.convert(it.format,it.colorSpace),wt=o.convert(it.type),Dt=S(it.internalFormat,Bt,wt,it.colorSpace),_e=ut(E);X&&Ut(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,Dt,E.width,E.height):Ut(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,Dt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=i.get(E.depthTexture);nt.__renderTarget=E,(!nt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),et(E.depthTexture,0);const lt=nt.__webglTexture,it=ut(E);if(E.depthTexture.format===Zr)Ut(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(E.depthTexture.format===ha)Ut(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function te(R){const E=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const nt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){const lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",lt)};nt.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=nt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");qt(E.__webglFramebuffer,R)}else if(X){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=n.createRenderbuffer(),vt(E.__webglDepthbuffer[nt],R,!1);else{const lt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),vt(E.__webglDepthbuffer,R,!1);else{const nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(R,E,X){const nt=i.get(R);E!==void 0&&zt(nt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&te(R)}function Te(R){const E=R.texture,X=i.get(R),nt=i.get(E);R.addEventListener("dispose",D);const lt=R.textures,it=R.isWebGLCubeRenderTarget===!0,Bt=lt.length>1;if(Bt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=E.version,r.memory.textures++),it){X.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[wt]=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)X.__webglFramebuffer[wt][Dt]=n.createFramebuffer()}else X.__webglFramebuffer[wt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let wt=0;wt<E.mipmaps.length;wt++)X.__webglFramebuffer[wt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let wt=0,Dt=lt.length;wt<Dt;wt++){const _e=i.get(lt[wt]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&Ut(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let wt=0;wt<lt.length;wt++){const Dt=lt[wt];X.__webglColorRenderbuffer[wt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[wt]);const _e=o.convert(Dt.format,Dt.colorSpace),ft=o.convert(Dt.type),Nt=S(Dt.internalFormat,_e,ft,Dt.colorSpace,R.isXRRenderTarget===!0),Yt=ut(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Nt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,X.__webglColorRenderbuffer[wt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E);for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)zt(X.__webglFramebuffer[wt][Dt],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt);else zt(X.__webglFramebuffer[wt],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let wt=0,Dt=lt.length;wt<Dt;wt++){const _e=lt[wt],ft=i.get(_e);e.bindTexture(n.TEXTURE_2D,ft.__webglTexture),ne(n.TEXTURE_2D,_e),zt(X.__webglFramebuffer,R,_e,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,0),g(_e)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let wt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(wt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,nt.__webglTexture),ne(wt,E),E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)zt(X.__webglFramebuffer[Dt],R,E,n.COLOR_ATTACHMENT0,wt,Dt);else zt(X.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,wt,0);g(E)&&m(wt),e.unbindTexture()}R.depthBuffer&&te(R)}function at(R){const E=R.textures;for(let X=0,nt=E.length;X<nt;X++){const lt=E[X];if(g(lt)){const it=w(R),Bt=i.get(lt).__webglTexture;e.bindTexture(it,Bt),m(it),e.unbindTexture()}}}const dt=[],N=[];function Wt(R){if(R.samples>0){if(Ut(R)===!1){const E=R.textures,X=R.width,nt=R.height;let lt=n.COLOR_BUFFER_BIT;const it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(R),wt=E.length>1;if(wt)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),wt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);const _e=i.get(E[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,X,nt,0,0,X,nt,lt,n.NEAREST),c===!0&&(dt.length=0,N.length=0,dt.push(n.COLOR_ATTACHMENT0+Dt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(dt.push(it),N.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),wt)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);const _e=i.get(E[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,_e,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ut(R){return Math.min(s.maxSamples,R.samples)}function Ut(R){const E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xt(R){const E=r.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function $t(R,E){const X=R.colorSpace,nt=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Aa&&X!==uo&&(we.getTransfer(X)===Oe?(nt!==ki||lt!==Vs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function It(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.setTexture2D=et,this.setTexture2DArray=Z,this.setTexture3D=ct,this.setTextureCube=j,this.rebindTextures=Zt,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Ut}function Iw(n,t){function e(i,s=uo){let o;const r=we.getTransfer(s);if(i===Vs)return n.UNSIGNED_BYTE;if(i===ud)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ig)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pg)return n.BYTE;if(i===Lg)return n.SHORT;if(i===yc)return n.UNSIGNED_SHORT;if(i===ld)return n.INT;if(i===wo)return n.UNSIGNED_INT;if(i===Ji)return n.FLOAT;if(i===ns)return n.HALF_FLOAT;if(i===Dg)return n.ALPHA;if(i===Ug)return n.RGB;if(i===ki)return n.RGBA;if(i===Ng)return n.LUMINANCE;if(i===Fg)return n.LUMINANCE_ALPHA;if(i===Zr)return n.DEPTH_COMPONENT;if(i===ha)return n.DEPTH_STENCIL;if(i===G0)return n.RED;if(i===hd)return n.RED_INTEGER;if(i===Og)return n.RG;if(i===dd)return n.RG_INTEGER;if(i===pd)return n.RGBA_INTEGER;if(i===s0||i===o0||i===r0||i===a0)if(r===Oe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===s0)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===o0)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===r0)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===a0)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===s0)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===o0)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===r0)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===a0)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bf||i===Hf||i===Vf||i===Gf)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Bf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wf||i===Xf||i===qf)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Wf||i===Xf)return r===Oe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===qf)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$f||i===Yf||i===Kf||i===Zf||i===jf||i===Jf||i===Qf||i===th||i===eh||i===nh||i===ih||i===sh||i===oh||i===rh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===$f)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yf)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kf)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zf)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jf)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jf)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qf)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===th)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eh)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nh)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ih)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sh)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oh)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===c0||i===ah||i===ch)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===c0)return r===Oe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ch)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kg||i===lh||i===uh||i===fh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===c0)return o.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Dw extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ce extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Uw={type:"move"};class Hu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;l.inputState.pinching&&h>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uw)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Nw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fw=`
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

}`;class Ow{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Wn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Le({vertexShader:Nw,fragmentShader:Fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kw extends Ra{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,v=null;const x=new Ow,g=e.getContextAttributes();let m=null,w=null;const S=[],y=[],z=new rt;let P=null;const D=new hi;D.viewport=new Be;const F=new hi;F.viewport=new Be;const A=[D,F],b=new Dw;let U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let mt=S[st];return mt===void 0&&(mt=new Hu,S[st]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(st){let mt=S[st];return mt===void 0&&(mt=new Hu,S[st]=mt),mt.getGripSpace()},this.getHand=function(st){let mt=S[st];return mt===void 0&&(mt=new Hu,S[st]=mt),mt.getHandSpace()};function W(st){const mt=y.indexOf(st.inputSource);if(mt===-1)return;const zt=S[mt];zt!==void 0&&(zt.update(st.inputSource,st.frame,l||r),zt.dispatchEvent({type:st.type,data:st.inputSource}))}function K(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",et);for(let st=0;st<S.length;st++){const mt=y[st];mt!==null&&(y[st]=null,S[st].disconnect(mt))}U=null,G=null,x.reset(),t.setRenderTarget(m),d=null,h=null,f=null,s=null,w=null,De.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){o=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",K),s.addEventListener("inputsourceschange",et),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){const mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ei(d.framebufferWidth,d.framebufferHeight,{format:ki,type:Vs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let mt=null,zt=null,vt=null;g.depth&&(vt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=g.stencil?ha:Zr,zt=g.stencil?fa:wo);const qt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:o};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(qt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new Ei(h.textureWidth,h.textureHeight,{format:ki,type:Vs,depthTexture:new yd(h.textureWidth,h.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(st){for(let mt=0;mt<st.removed.length;mt++){const zt=st.removed[mt],vt=y.indexOf(zt);vt>=0&&(y[vt]=null,S[vt].disconnect(zt))}for(let mt=0;mt<st.added.length;mt++){const zt=st.added[mt];let vt=y.indexOf(zt);if(vt===-1){for(let te=0;te<S.length;te++)if(te>=y.length){y.push(zt),vt=te;break}else if(y[te]===null){y[te]=zt,vt=te;break}if(vt===-1)break}const qt=S[vt];qt&&qt.connect(zt)}}const Z=new k,ct=new k;function j(st,mt,zt){Z.setFromMatrixPosition(mt.matrixWorld),ct.setFromMatrixPosition(zt.matrixWorld);const vt=Z.distanceTo(ct),qt=mt.projectionMatrix.elements,te=zt.projectionMatrix.elements,Zt=qt[14]/(qt[10]-1),Te=qt[14]/(qt[10]+1),at=(qt[9]+1)/qt[5],dt=(qt[9]-1)/qt[5],N=(qt[8]-1)/qt[0],Wt=(te[8]+1)/te[0],ut=Zt*N,Ut=Zt*Wt,xt=vt/(-N+Wt),$t=xt*-N;if(mt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX($t),st.translateZ(xt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),qt[10]===-1)st.projectionMatrix.copy(mt.projectionMatrix),st.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const It=Zt+xt,R=Te+xt,E=ut-$t,X=Ut+(vt-$t),nt=at*Te/R*It,lt=dt*Te/R*It;st.projectionMatrix.makePerspective(E,X,nt,lt,It,R),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function yt(st,mt){mt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(mt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let mt=st.near,zt=st.far;x.texture!==null&&(x.depthNear>0&&(mt=x.depthNear),x.depthFar>0&&(zt=x.depthFar)),b.near=F.near=D.near=mt,b.far=F.far=D.far=zt,(U!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,G=b.far),D.layers.mask=st.layers.mask|2,F.layers.mask=st.layers.mask|4,b.layers.mask=D.layers.mask|F.layers.mask;const vt=st.parent,qt=b.cameras;yt(b,vt);for(let te=0;te<qt.length;te++)yt(qt[te],vt);qt.length===2?j(b,D,F):b.projectionMatrix.copy(D.projectionMatrix),Pt(st,b,vt)};function Pt(st,mt,zt){zt===null?st.matrix.copy(mt.matrixWorld):(st.matrix.copy(zt.matrixWorld),st.matrix.invert(),st.matrix.multiply(mt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(mt.projectionMatrix),st.projectionMatrixInverse.copy(mt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Sc*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(st){c=st,h!==null&&(h.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Ot=null;function ne(st,mt){if(u=mt.getViewerPose(l||r),v=mt,u!==null){const zt=u.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let vt=!1;zt.length!==b.cameras.length&&(b.cameras.length=0,vt=!0);for(let te=0;te<zt.length;te++){const Zt=zt[te];let Te=null;if(d!==null)Te=d.getViewport(Zt);else{const dt=f.getViewSubImage(h,Zt);Te=dt.viewport,te===0&&(t.setRenderTargetTextures(w,dt.colorTexture,h.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(w))}let at=A[te];at===void 0&&(at=new hi,at.layers.enable(te),at.viewport=new Be,A[te]=at),at.matrix.fromArray(Zt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Zt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Te.x,Te.y,Te.width,Te.height),te===0&&(b.matrix.copy(at.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),vt===!0&&b.cameras.push(at)}const qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")){const te=f.getDepthInformation(zt[0]);te&&te.isValid&&te.texture&&x.init(t,te,s.renderState)}}for(let zt=0;zt<S.length;zt++){const vt=y[zt],qt=S[zt];vt!==null&&qt!==void 0&&qt.update(vt,mt,l||r)}Ot&&Ot(st,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),v=null}const De=new Zg;De.setAnimationLoop(ne),this.setAnimationLoop=function(st){Ot=st},this.dispose=function(){}}}const Uo=new On,zw=new le;function Bw(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,$g(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,w,S,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),f(g,m)):m.isMeshPhongMaterial?(o(g,m),u(g,m)):m.isMeshStandardMaterial?(o(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(o(g,m),v(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),x(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,w,S):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const w=t.get(m),S=w.envMap,y=w.envMapRotation;S&&(g.envMap.value=S,Uo.copy(y),Uo.x*=-1,Uo.y*=-1,Uo.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Uo.y*=-1,Uo.z*=-1),g.envMapRotation.value.setFromMatrix4(zw.makeRotationFromEuler(Uo)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,w,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,w){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const w=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hw(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){const y=S.program;i.uniformBlockBinding(w,y)}function l(w,S){let y=s[w.id];y===void 0&&(v(w),y=u(w),s[w.id]=y,w.addEventListener("dispose",g));const z=S.program;i.updateUBOMapping(w,z);const P=t.render.frame;o[w.id]!==P&&(h(w),o[w.id]=P)}function u(w){const S=f();w.__bindingPointIndex=S;const y=n.createBuffer(),z=w.__size,P=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,z,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function f(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const S=s[w.id],y=w.uniforms,z=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let P=0,D=y.length;P<D;P++){const F=Array.isArray(y[P])?y[P]:[y[P]];for(let A=0,b=F.length;A<b;A++){const U=F[A];if(d(U,P,A,z)===!0){const G=U.__offset,W=Array.isArray(U.value)?U.value:[U.value];let K=0;for(let et=0;et<W.length;et++){const Z=W[et],ct=x(Z);typeof Z=="number"||typeof Z=="boolean"?(U.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,G+K,U.__data)):Z.isMatrix3?(U.__data[0]=Z.elements[0],U.__data[1]=Z.elements[1],U.__data[2]=Z.elements[2],U.__data[3]=0,U.__data[4]=Z.elements[3],U.__data[5]=Z.elements[4],U.__data[6]=Z.elements[5],U.__data[7]=0,U.__data[8]=Z.elements[6],U.__data[9]=Z.elements[7],U.__data[10]=Z.elements[8],U.__data[11]=0):(Z.toArray(U.__data,K),K+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,S,y,z){const P=w.value,D=S+"_"+y;if(z[D]===void 0)return typeof P=="number"||typeof P=="boolean"?z[D]=P:z[D]=P.clone(),!0;{const F=z[D];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return z[D]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function v(w){const S=w.uniforms;let y=0;const z=16;for(let D=0,F=S.length;D<F;D++){const A=Array.isArray(S[D])?S[D]:[S[D]];for(let b=0,U=A.length;b<U;b++){const G=A[b],W=Array.isArray(G.value)?G.value:[G.value];for(let K=0,et=W.length;K<et;K++){const Z=W[K],ct=x(Z),j=y%z,yt=j%ct.boundary,Pt=j+yt;y+=yt,Pt!==0&&z-Pt<ct.storage&&(y+=z-Pt),G.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=ct.storage}}}const P=y%z;return P>0&&(y+=z-P),w.__size=y,w.__cache={},this}function x(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){const S=w.target;S.removeEventListener("dispose",g);const y=r.indexOf(S.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function m(){for(const w in s)n.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class Vw{constructor(t={}){const{canvas:e=Lx(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const v=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yi,this.toneMapping=mo,this.toneMappingExposure=1;const y=this;let z=!1,P=0,D=0,F=null,A=-1,b=null;const U=new Be,G=new Be;let W=null;const K=new Ct(0);let et=0,Z=e.width,ct=e.height,j=1,yt=null,Pt=null;const Ot=new Be(0,0,Z,ct),ne=new Be(0,0,Z,ct);let De=!1;const st=new _d;let mt=!1,zt=!1;const vt=new le,qt=new le,te=new k,Zt=new Be,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function dt(){return F===null?j:1}let N=i;function Wt(T,H){return e.getContext(T,H)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rd}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),N===null){const H="webgl2";if(N=Wt(H,T),N===null)throw Wt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ut,Ut,xt,$t,It,R,E,X,nt,lt,it,Bt,wt,Dt,_e,ft,Nt,Yt,jt,Ft,Se,ue,Xe,B;function bt(){ut=new $3(N),ut.init(),ue=new Iw(N,ut),Ut=new H3(N,ut,t,ue),xt=new Cw(N,ut),Ut.reverseDepthBuffer&&h&&xt.buffers.depth.setReversed(!0),$t=new Z3(N),It=new pw,R=new Lw(N,ut,xt,It,Ut,ue,$t),E=new G3(y),X=new q3(y),nt=new iM(N),Xe=new z3(N,nt),lt=new Y3(N,nt,$t,Xe),it=new J3(N,lt,nt,$t),jt=new j3(N,Ut,R),ft=new V3(It),Bt=new dw(y,E,X,ut,Ut,Xe,ft),wt=new Bw(y,It),Dt=new gw,_e=new Sw(ut),Yt=new k3(y,E,X,xt,it,d,c),Nt=new Aw(y,it,Ut),B=new Hw(N,$t,Ut,xt),Ft=new B3(N,ut,$t),Se=new K3(N,ut,$t),$t.programs=Bt.programs,y.capabilities=Ut,y.extensions=ut,y.properties=It,y.renderLists=Dt,y.shadowMap=Nt,y.state=xt,y.info=$t}bt();const J=new kw(y,N);this.xr=J,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T!==void 0&&(j=T,this.setSize(Z,ct,!1))},this.getSize=function(T){return T.set(Z,ct)},this.setSize=function(T,H,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,ct=H,e.width=Math.floor(T*j),e.height=Math.floor(H*j),$===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Z*j,ct*j).floor()},this.setDrawingBufferSize=function(T,H,$){Z=T,ct=H,j=$,e.width=Math.floor(T*$),e.height=Math.floor(H*$),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(Ot)},this.setViewport=function(T,H,$,Y){T.isVector4?Ot.set(T.x,T.y,T.z,T.w):Ot.set(T,H,$,Y),xt.viewport(U.copy(Ot).multiplyScalar(j).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,H,$,Y){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,H,$,Y),xt.scissor(G.copy(ne).multiplyScalar(j).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){xt.setScissorTest(De=T)},this.setOpaqueSort=function(T){yt=T},this.setTransparentSort=function(T){Pt=T},this.getClearColor=function(T){return T.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(T=!0,H=!0,$=!0){let Y=0;if(T){let V=!1;if(F!==null){const gt=F.texture.format;V=gt===pd||gt===dd||gt===hd}if(V){const gt=F.texture.type,At=gt===Vs||gt===wo||gt===yc||gt===fa||gt===ud||gt===fd,Ht=Yt.getClearColor(),Vt=Yt.getClearAlpha(),ee=Ht.r,oe=Ht.g,Gt=Ht.b;At?(v[0]=ee,v[1]=oe,v[2]=Gt,v[3]=Vt,N.clearBufferuiv(N.COLOR,0,v)):(x[0]=ee,x[1]=oe,x[2]=Gt,x[3]=Vt,N.clearBufferiv(N.COLOR,0,x))}else Y|=N.COLOR_BUFFER_BIT}H&&(Y|=N.DEPTH_BUFFER_BIT),$&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Dt.dispose(),_e.dispose(),It.dispose(),E.dispose(),X.dispose(),it.dispose(),Xe.dispose(),B.dispose(),Bt.dispose(),J.dispose(),J.removeEventListener("sessionstart",wp),J.removeEventListener("sessionend",bp),Ro.stop()};function ot(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const T=$t.autoReset,H=Nt.enabled,$=Nt.autoUpdate,Y=Nt.needsUpdate,V=Nt.type;bt(),$t.autoReset=T,Nt.enabled=H,Nt.autoUpdate=$,Nt.needsUpdate=Y,Nt.type=V}function Tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){const H=T.target;H.removeEventListener("dispose",se),sn(H)}function sn(T){Ln(T),It.remove(T)}function Ln(T){const H=It.get(T).programs;H!==void 0&&(H.forEach(function($){Bt.releaseProgram($)}),T.isShaderMaterial&&Bt.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,$,Y,V,gt){H===null&&(H=Te);const At=V.isMesh&&V.matrixWorld.determinant()<0,Ht=L_(T,H,$,Y,V);xt.setMaterial(Y,At);let Vt=$.index,ee=1;if(Y.wireframe===!0){if(Vt=lt.getWireframeAttribute($),Vt===void 0)return;ee=2}const oe=$.drawRange,Gt=$.attributes.position;let Ae=oe.start*ee,qe=(oe.start+oe.count)*ee;gt!==null&&(Ae=Math.max(Ae,gt.start*ee),qe=Math.min(qe,(gt.start+gt.count)*ee)),Vt!==null?(Ae=Math.max(Ae,0),qe=Math.min(qe,Vt.count)):Gt!=null&&(Ae=Math.max(Ae,0),qe=Math.min(qe,Gt.count));const Ze=qe-Ae;if(Ze<0||Ze===1/0)return;Xe.setup(V,Y,Ht,$,Vt);let Yn,Ue=Ft;if(Vt!==null&&(Yn=nt.get(Vt),Ue=Se,Ue.setIndex(Yn)),V.isMesh)Y.wireframe===!0?(xt.setLineWidth(Y.wireframeLinewidth*dt()),Ue.setMode(N.LINES)):Ue.setMode(N.TRIANGLES);else if(V.isLine){let Xt=Y.linewidth;Xt===void 0&&(Xt=1),xt.setLineWidth(Xt*dt()),V.isLineSegments?Ue.setMode(N.LINES):V.isLineLoop?Ue.setMode(N.LINE_LOOP):Ue.setMode(N.LINE_STRIP)}else V.isPoints?Ue.setMode(N.POINTS):V.isSprite&&Ue.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ue.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Ue.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Xt=V._multiDrawStarts,hs=V._multiDrawCounts,Ne=V._multiDrawCount,Li=Vt?nt.get(Vt).bytesPerElement:1,ur=It.get(Y).currentProgram.getUniforms();for(let ai=0;ai<Ne;ai++)ur.setValue(N,"_gl_DrawID",ai),Ue.render(Xt[ai]/Li,hs[ai])}else if(V.isInstancedMesh)Ue.renderInstances(Ae,Ze,V.count);else if($.isInstancedBufferGeometry){const Xt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,hs=Math.min($.instanceCount,Xt);Ue.renderInstances(Ae,Ze,hs)}else Ue.render(Ae,Ze)};function Fe(T,H,$){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=Gn,T.needsUpdate=!0,al(T,H,$),T.side=So,T.needsUpdate=!0,al(T,H,$),T.side=Pe):al(T,H,$)}this.compile=function(T,H,$=null){$===null&&($=T),m=_e.get($),m.init(H),S.push(m),$.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),T!==$&&T.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const Y=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const gt=V.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){const Ht=gt[At];Fe(Ht,$,V),Y.add(Ht)}else Fe(gt,$,V),Y.add(gt)}),S.pop(),m=null,Y},this.compileAsync=function(T,H,$=null){const Y=this.compile(T,H,$);return new Promise(V=>{function gt(){if(Y.forEach(function(At){It.get(At).currentProgram.isReady()&&Y.delete(At)}),Y.size===0){V(T);return}setTimeout(gt,10)}ut.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Pi=null;function fs(T){Pi&&Pi(T)}function wp(){Ro.stop()}function bp(){Ro.start()}const Ro=new Zg;Ro.setAnimationLoop(fs),typeof self<"u"&&Ro.setContext(self),this.setAnimationLoop=function(T){Pi=T,J.setAnimationLoop(T),T===null?Ro.stop():Ro.start()},J.addEventListener("sessionstart",wp),J.addEventListener("sessionend",bp),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,H,F),m=_e.get(T,S.length),m.init(H),S.push(m),qt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),st.setFromProjectionMatrix(qt),zt=this.localClippingEnabled,mt=ft.init(this.clippingPlanes,zt),g=Dt.get(T,w.length),g.init(),w.push(g),J.enabled===!0&&J.isPresenting===!0){const gt=y.xr.getDepthSensingMesh();gt!==null&&du(gt,H,-1/0,y.sortObjects)}du(T,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(yt,Pt),at=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,at&&Yt.addToRenderList(g,T),this.info.render.frame++,mt===!0&&ft.beginShadows();const $=m.state.shadowsArray;Nt.render($,T,H),mt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){const gt=H.cameras;if(V.length>0)for(let At=0,Ht=gt.length;At<Ht;At++){const Vt=gt[At];Tp(Y,V,T,Vt)}at&&Yt.render(T);for(let At=0,Ht=gt.length;At<Ht;At++){const Vt=gt[At];Ep(g,T,Vt,Vt.viewport)}}else V.length>0&&Tp(Y,V,T,H),at&&Yt.render(T),Ep(g,T,H);F!==null&&(R.updateMultisampleRenderTarget(F),R.updateRenderTargetMipmap(F)),T.isScene===!0&&T.onAfterRender(y,T,H),Xe.resetDefaultState(),A=-1,b=null,S.pop(),S.length>0?(m=S[S.length-1],mt===!0&&ft.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function du(T,H,$,Y){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||st.intersectsSprite(T)){Y&&Zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qt);const At=it.update(T),Ht=T.material;Ht.visible&&g.push(T,At,Ht,$,Zt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||st.intersectsObject(T))){const At=it.update(T),Ht=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Zt.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Zt.copy(At.boundingSphere.center)),Zt.applyMatrix4(T.matrixWorld).applyMatrix4(qt)),Array.isArray(Ht)){const Vt=At.groups;for(let ee=0,oe=Vt.length;ee<oe;ee++){const Gt=Vt[ee],Ae=Ht[Gt.materialIndex];Ae&&Ae.visible&&g.push(T,At,Ae,$,Zt.z,Gt)}}else Ht.visible&&g.push(T,At,Ht,$,Zt.z,null)}}const gt=T.children;for(let At=0,Ht=gt.length;At<Ht;At++)du(gt[At],H,$,Y)}function Ep(T,H,$,Y){const V=T.opaque,gt=T.transmissive,At=T.transparent;m.setupLightsView($),mt===!0&&ft.setGlobalState(y.clippingPlanes,$),Y&&xt.viewport(U.copy(Y)),V.length>0&&rl(V,H,$),gt.length>0&&rl(gt,H,$),At.length>0&&rl(At,H,$),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Tp(T,H,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Ei(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?ns:Vs,minFilter:qo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const gt=m.state.transmissionRenderTarget[Y.id],At=Y.viewport||U;gt.setSize(At.z,At.w);const Ht=y.getRenderTarget();y.setRenderTarget(gt),y.getClearColor(K),et=y.getClearAlpha(),et<1&&y.setClearColor(16777215,.5),y.clear(),at&&Yt.render($);const Vt=y.toneMapping;y.toneMapping=mo;const ee=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),mt===!0&&ft.setGlobalState(y.clippingPlanes,Y),rl(T,$,Y),R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Gt=0,Ae=H.length;Gt<Ae;Gt++){const qe=H[Gt],Ze=qe.object,Yn=qe.geometry,Ue=qe.material,Xt=qe.group;if(Ue.side===Pe&&Ze.layers.test(Y.layers)){const hs=Ue.side;Ue.side=Gn,Ue.needsUpdate=!0,Ap(Ze,$,Y,Yn,Ue,Xt),Ue.side=hs,Ue.needsUpdate=!0,oe=!0}}oe===!0&&(R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt))}y.setRenderTarget(Ht),y.setClearColor(K,et),ee!==void 0&&(Y.viewport=ee),y.toneMapping=Vt}function rl(T,H,$){const Y=H.isScene===!0?H.overrideMaterial:null;for(let V=0,gt=T.length;V<gt;V++){const At=T[V],Ht=At.object,Vt=At.geometry,ee=Y===null?At.material:Y,oe=At.group;Ht.layers.test($.layers)&&Ap(Ht,H,$,Vt,ee,oe)}}function Ap(T,H,$,Y,V,gt){T.onBeforeRender(y,H,$,Y,V,gt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(y,H,$,Y,T,gt),V.transparent===!0&&V.side===Pe&&V.forceSinglePass===!1?(V.side=Gn,V.needsUpdate=!0,y.renderBufferDirect($,H,Y,V,T,gt),V.side=So,V.needsUpdate=!0,y.renderBufferDirect($,H,Y,V,T,gt),V.side=Pe):y.renderBufferDirect($,H,Y,V,T,gt),T.onAfterRender(y,H,$,Y,V,gt)}function al(T,H,$){H.isScene!==!0&&(H=Te);const Y=It.get(T),V=m.state.lights,gt=m.state.shadowsArray,At=V.state.version,Ht=Bt.getParameters(T,V.state,gt,H,$),Vt=Bt.getProgramCacheKey(Ht);let ee=Y.programs;Y.environment=T.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(T.isMeshStandardMaterial?X:E).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,ee===void 0&&(T.addEventListener("dispose",se),ee=new Map,Y.programs=ee);let oe=ee.get(Vt);if(oe!==void 0){if(Y.currentProgram===oe&&Y.lightsStateVersion===At)return Cp(T,Ht),oe}else Ht.uniforms=Bt.getUniforms(T),T.onBeforeCompile(Ht,y),oe=Bt.acquireProgram(Ht,Vt),ee.set(Vt,oe),Y.uniforms=Ht.uniforms;const Gt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=ft.uniform),Cp(T,Ht),Y.needsLights=D_(T),Y.lightsStateVersion=At,Y.needsLights&&(Gt.ambientLightColor.value=V.state.ambient,Gt.lightProbe.value=V.state.probe,Gt.directionalLights.value=V.state.directional,Gt.directionalLightShadows.value=V.state.directionalShadow,Gt.spotLights.value=V.state.spot,Gt.spotLightShadows.value=V.state.spotShadow,Gt.rectAreaLights.value=V.state.rectArea,Gt.ltc_1.value=V.state.rectAreaLTC1,Gt.ltc_2.value=V.state.rectAreaLTC2,Gt.pointLights.value=V.state.point,Gt.pointLightShadows.value=V.state.pointShadow,Gt.hemisphereLights.value=V.state.hemi,Gt.directionalShadowMap.value=V.state.directionalShadowMap,Gt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Gt.spotShadowMap.value=V.state.spotShadowMap,Gt.spotLightMatrix.value=V.state.spotLightMatrix,Gt.spotLightMap.value=V.state.spotLightMap,Gt.pointShadowMap.value=V.state.pointShadowMap,Gt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=oe,Y.uniformsList=null,oe}function Rp(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=l0.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Cp(T,H){const $=It.get(T);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function L_(T,H,$,Y,V){H.isScene!==!0&&(H=Te),R.resetTextureUnits();const gt=H.fog,At=Y.isMeshStandardMaterial?H.environment:null,Ht=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Aa,Vt=(Y.isMeshStandardMaterial?X:E).get(Y.envMap||At),ee=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,oe=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Gt=!!$.morphAttributes.position,Ae=!!$.morphAttributes.normal,qe=!!$.morphAttributes.color;let Ze=mo;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ze=y.toneMapping);const Yn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ue=Yn!==void 0?Yn.length:0,Xt=It.get(Y),hs=m.state.lights;if(mt===!0&&(zt===!0||T!==b)){const _i=T===b&&Y.id===A;ft.setState(Y,T,_i)}let Ne=!1;Y.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==hs.state.version||Xt.outputColorSpace!==Ht||V.isBatchedMesh&&Xt.batching===!1||!V.isBatchedMesh&&Xt.batching===!0||V.isBatchedMesh&&Xt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Xt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Xt.instancing===!1||!V.isInstancedMesh&&Xt.instancing===!0||V.isSkinnedMesh&&Xt.skinning===!1||!V.isSkinnedMesh&&Xt.skinning===!0||V.isInstancedMesh&&Xt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Xt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Xt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Xt.instancingMorph===!1&&V.morphTexture!==null||Xt.envMap!==Vt||Y.fog===!0&&Xt.fog!==gt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ft.numPlanes||Xt.numIntersection!==ft.numIntersection)||Xt.vertexAlphas!==ee||Xt.vertexTangents!==oe||Xt.morphTargets!==Gt||Xt.morphNormals!==Ae||Xt.morphColors!==qe||Xt.toneMapping!==Ze||Xt.morphTargetsCount!==Ue)&&(Ne=!0):(Ne=!0,Xt.__version=Y.version);let Li=Xt.currentProgram;Ne===!0&&(Li=al(Y,H,V));let ur=!1,ai=!1,Ua=!1;const je=Li.getUniforms(),qi=Xt.uniforms;if(xt.useProgram(Li.program)&&(ur=!0,ai=!0,Ua=!0),Y.id!==A&&(A=Y.id,ai=!0),ur||b!==T){xt.buffers.depth.getReversed()?(vt.copy(T.projectionMatrix),Dx(vt),Ux(vt),je.setValue(N,"projectionMatrix",vt)):je.setValue(N,"projectionMatrix",T.projectionMatrix),je.setValue(N,"viewMatrix",T.matrixWorldInverse);const Ys=je.map.cameraPosition;Ys!==void 0&&Ys.setValue(N,te.setFromMatrixPosition(T.matrixWorld)),Ut.logarithmicDepthBuffer&&je.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&je.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,ai=!0,Ua=!0)}if(V.isSkinnedMesh){je.setOptional(N,V,"bindMatrix"),je.setOptional(N,V,"bindMatrixInverse");const _i=V.skeleton;_i&&(_i.boneTexture===null&&_i.computeBoneTexture(),je.setValue(N,"boneTexture",_i.boneTexture,R))}V.isBatchedMesh&&(je.setOptional(N,V,"batchingTexture"),je.setValue(N,"batchingTexture",V._matricesTexture,R),je.setOptional(N,V,"batchingIdTexture"),je.setValue(N,"batchingIdTexture",V._indirectTexture,R),je.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&je.setValue(N,"batchingColorTexture",V._colorsTexture,R));const Na=$.morphAttributes;if((Na.position!==void 0||Na.normal!==void 0||Na.color!==void 0)&&jt.update(V,$,Li),(ai||Xt.receiveShadow!==V.receiveShadow)&&(Xt.receiveShadow=V.receiveShadow,je.setValue(N,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(qi.envMap.value=Vt,qi.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(qi.envMapIntensity.value=H.environmentIntensity),ai&&(je.setValue(N,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&I_(qi,Ua),gt&&Y.fog===!0&&wt.refreshFogUniforms(qi,gt),wt.refreshMaterialUniforms(qi,Y,j,ct,m.state.transmissionRenderTarget[T.id]),l0.upload(N,Rp(Xt),qi,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(l0.upload(N,Rp(Xt),qi,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&je.setValue(N,"center",V.center),je.setValue(N,"modelViewMatrix",V.modelViewMatrix),je.setValue(N,"normalMatrix",V.normalMatrix),je.setValue(N,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const _i=Y.uniformsGroups;for(let Ys=0,Ks=_i.length;Ys<Ks;Ys++){const Pp=_i[Ys];B.update(Pp,Li),B.bind(Pp,Li)}}return Li}function I_(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function D_(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,H,$){It.get(T.texture).__webglTexture=H,It.get(T.depthTexture).__webglTexture=$;const Y=It.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=$===void 0,Y.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){const $=It.get(T);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,$=0){F=T,P=H,D=$;let Y=!0,V=null,gt=!1,At=!1;if(T){const Vt=It.get(T);if(Vt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(Vt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Vt.__hasExternalTextures)R.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Gt=T.depthTexture;if(Vt.__boundDepthTexture!==Gt){if(Gt!==null&&It.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const ee=T.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(At=!0);const oe=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(oe[H])?V=oe[H][$]:V=oe[H],gt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?V=It.get(T).__webglMultisampledFramebuffer:Array.isArray(oe)?V=oe[$]:V=oe,U.copy(T.viewport),G.copy(T.scissor),W=T.scissorTest}else U.copy(Ot).multiplyScalar(j).floor(),G.copy(ne).multiplyScalar(j).floor(),W=De;if(xt.bindFramebuffer(N.FRAMEBUFFER,V)&&Y&&xt.drawBuffers(T,V),xt.viewport(U),xt.scissor(G),xt.setScissorTest(W),gt){const Vt=It.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Vt.__webglTexture,$)}else if(At){const Vt=It.get(T.texture),ee=H||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,$||0,ee)}A=-1},this.readRenderTargetPixels=function(T,H,$,Y,V,gt,At){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Ht=Ht[At]),Ht){xt.bindFramebuffer(N.FRAMEBUFFER,Ht);try{const Vt=T.texture,ee=Vt.format,oe=Vt.type;if(!Ut.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Y&&$>=0&&$<=T.height-V&&N.readPixels(H,$,Y,V,ue.convert(ee),ue.convert(oe),gt)}finally{const Vt=F!==null?It.get(F).__webglFramebuffer:null;xt.bindFramebuffer(N.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(T,H,$,Y,V,gt,At){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Ht=Ht[At]),Ht){const Vt=T.texture,ee=Vt.format,oe=Vt.type;if(!Ut.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-Y&&$>=0&&$<=T.height-V){xt.bindFramebuffer(N.FRAMEBUFFER,Ht);const Gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.bufferData(N.PIXEL_PACK_BUFFER,gt.byteLength,N.STREAM_READ),N.readPixels(H,$,Y,V,ue.convert(ee),ue.convert(oe),0);const Ae=F!==null?It.get(F).__webglFramebuffer:null;xt.bindFramebuffer(N.FRAMEBUFFER,Ae);const qe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ix(N,qe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,gt),N.deleteBuffer(Gt),N.deleteSync(qe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,$=0){T.isTexture!==!0&&(Ja("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-$),V=Math.floor(T.image.width*Y),gt=Math.floor(T.image.height*Y),At=H!==null?H.x:0,Ht=H!==null?H.y:0;R.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,At,Ht,V,gt),xt.unbindTexture()},this.copyTextureToTexture=function(T,H,$=null,Y=null,V=0){T.isTexture!==!0&&(Ja("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],H=arguments[2],V=arguments[3]||0,$=null);let gt,At,Ht,Vt,ee,oe,Gt,Ae,qe;const Ze=T.isCompressedTexture?T.mipmaps[V]:T.image;$!==null?(gt=$.max.x-$.min.x,At=$.max.y-$.min.y,Ht=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,ee=$.min.y,oe=$.isBox3?$.min.z:0):(gt=Ze.width,At=Ze.height,Ht=Ze.depth||1,Vt=0,ee=0,oe=0),Y!==null?(Gt=Y.x,Ae=Y.y,qe=Y.z):(Gt=0,Ae=0,qe=0);const Yn=ue.convert(H.format),Ue=ue.convert(H.type);let Xt;H.isData3DTexture?(R.setTexture3D(H,0),Xt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(R.setTexture2DArray(H,0),Xt=N.TEXTURE_2D_ARRAY):(R.setTexture2D(H,0),Xt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const hs=N.getParameter(N.UNPACK_ROW_LENGTH),Ne=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Li=N.getParameter(N.UNPACK_SKIP_PIXELS),ur=N.getParameter(N.UNPACK_SKIP_ROWS),ai=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ze.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ze.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Vt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,oe);const Ua=T.isDataArrayTexture||T.isData3DTexture,je=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const qi=It.get(T),Na=It.get(H),_i=It.get(qi.__renderTarget),Ys=It.get(Na.__renderTarget);xt.bindFramebuffer(N.READ_FRAMEBUFFER,_i.__webglFramebuffer),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ys.__webglFramebuffer);for(let Ks=0;Ks<Ht;Ks++)Ua&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(T).__webglTexture,V,oe+Ks),T.isDepthTexture?(je&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(H).__webglTexture,V,qe+Ks),N.blitFramebuffer(Vt,ee,gt,At,Gt,Ae,gt,At,N.DEPTH_BUFFER_BIT,N.NEAREST)):je?N.copyTexSubImage3D(Xt,V,Gt,Ae,qe+Ks,Vt,ee,gt,At):N.copyTexSubImage2D(Xt,V,Gt,Ae,qe+Ks,Vt,ee,gt,At);xt.bindFramebuffer(N.READ_FRAMEBUFFER,null),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else je?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Xt,V,Gt,Ae,qe,gt,At,Ht,Yn,Ue,Ze.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Xt,V,Gt,Ae,qe,gt,At,Ht,Yn,Ze.data):N.texSubImage3D(Xt,V,Gt,Ae,qe,gt,At,Ht,Yn,Ue,Ze):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,V,Gt,Ae,gt,At,Yn,Ue,Ze.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,V,Gt,Ae,Ze.width,Ze.height,Yn,Ze.data):N.texSubImage2D(N.TEXTURE_2D,V,Gt,Ae,gt,At,Yn,Ue,Ze);N.pixelStorei(N.UNPACK_ROW_LENGTH,hs),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ne),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Li),N.pixelStorei(N.UNPACK_SKIP_ROWS,ur),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ai),V===0&&H.generateMipmaps&&N.generateMipmap(Xt),xt.unbindTexture()},this.copyTextureToTexture3D=function(T,H,$=null,Y=null,V=0){return T.isTexture!==!0&&(Ja("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],H=arguments[3],V=arguments[4]||0),Ja('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,$,Y,V)},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){P=0,D=0,F=null,xt.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}class Sd{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=i}clone(){return new Sd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gw extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class e2 extends Wn{constructor(t=null,e=1,i=1,s,o,r,a,c,l=mi,u=mi,f,h){super(null,r,a,c,l,u,s,o,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class A0 extends dn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Er=new le,Cm=new le,Cl=[],Pm=new Eo,Ww=new le,Ba=new me,Ha=new qs;class Gi extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new A0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ww)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Eo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),Pm.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Pm)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),Ha.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),t.ray.intersectsSphere(Ha)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Er),Cm.multiplyMatrices(i,Er),Ba.matrixWorld=Cm,Ba.raycast(t,Cl);for(let r=0,a=Cl.length;r<a;r++){const c=Cl[r];c.instanceId=o,c.object=this,e.push(c)}Cl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new A0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new e2(new Float32Array(s*this.count),s,this.count,G0,Ji));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xw extends Ca{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lm=new le,dh=new gd,Pl=new qs,Ll=new k;class n2 extends cn{constructor(t=new Ge,e=new Xw){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=o,t.ray.intersectsSphere(Pl)===!1)return;Lm.copy(s).invert(),dh.copy(t.ray).applyMatrix4(Lm);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const h=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let v=h,x=d;v<x;v++){const g=l.getX(v);Ll.fromBufferAttribute(f,g),Im(Ll,g,c,s,t,e,this)}}else{const h=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let v=h,x=d;v<x;v++)Ll.fromBufferAttribute(f,v),Im(Ll,v,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Im(n,t,e,i,s,o,r){const a=dh.distanceSqToPoint(n);if(a<e){const c=new k;dh.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ls{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);const u=i[s],h=i[s+1]-u,d=(r-u)/h;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new rt:new k);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new k,s=[],o=[],r=[],a=new k,c=new le;for(let d=0;d<=t;d++){const v=d/t;s[d]=this.getTangentAt(v,new k)}o[0]=new k,r[0]=new k;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(wn(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,v))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(wn(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let v=1;v<=t;v++)o[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),r[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wd extends ls{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class qw extends wd{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function bd(){let n=0,t=0,e=0,i=0;function s(o,r,a,c){n=o,t=a,e=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,f){let h=(r-o)/l-(a-o)/(l+u)+(a-r)/u,d=(a-r)/u-(c-r)/(u+f)+(c-a)/f;h*=u,d*=u,s(r,a,h,d)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Il=new k,Vu=new bd,Gu=new bd,Wu=new bd;class Ed extends ls{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(Il.subVectors(s[0],s[1]).add(s[0]),l=Il);const f=s[a%o],h=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(Il.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Il),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),Vu.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,v,x,g),Gu.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,v,x,g),Wu.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,v,x,g)}else this.curveType==="catmullrom"&&(Vu.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Gu.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Wu.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return i.set(Vu.calc(c),Gu.calc(c),Wu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dm(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+r)*c+(-3*e+3*i-2*o-r)*a+o*n+e}function $w(n,t){const e=1-n;return e*e*t}function Yw(n,t){return 2*(1-n)*n*t}function Kw(n,t){return n*n*t}function uc(n,t,e,i){return $w(n,t)+Yw(n,e)+Kw(n,i)}function Zw(n,t){const e=1-n;return e*e*e*t}function jw(n,t){const e=1-n;return 3*e*e*n*t}function Jw(n,t){return 3*(1-n)*n*n*t}function Qw(n,t){return n*n*n*t}function fc(n,t,e,i,s){return Zw(n,t)+jw(n,e)+Jw(n,i)+Qw(n,s)}class i2 extends ls{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(fc(t,s.x,o.x,r.x,a.x),fc(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tb extends ls{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(fc(t,s.x,o.x,r.x,a.x),fc(t,s.y,o.y,r.y,a.y),fc(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class s2 extends ls{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eb extends ls{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class o2 extends ls{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(uc(t,s.x,o.x,r.x),uc(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class r2 extends ls{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(uc(t,s.x,o.x,r.x),uc(t,s.y,o.y,r.y),uc(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a2 extends ls{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(Dm(a,c.x,l.x,u.x,f.x),Dm(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var R0=Object.freeze({__proto__:null,ArcCurve:qw,CatmullRomCurve3:Ed,CubicBezierCurve:i2,CubicBezierCurve3:tb,EllipseCurve:wd,LineCurve:s2,LineCurve3:eb,QuadraticBezierCurve:o2,QuadraticBezierCurve3:r2,SplineCurve:a2});class nb extends ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new R0[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new R0[s.type]().fromJSON(s))}return this}}class C0 extends nb{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new s2(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new o2(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new i2(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new a2(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,o,r,a,c),this}absellipse(t,e,i,s,o,r,a,c){const l=new wd(t,e,i,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Td extends Ge{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=wn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],u=1/e,f=new k,h=new rt,d=new k,v=new k,x=new k;let g=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(v)}for(let w=0;w<=e;w++){const S=i+w*u*s,y=Math.sin(S),z=Math.cos(S);for(let P=0;P<=t.length-1;P++){f.x=t[P].x*y,f.y=t[P].y,f.z=t[P].x*z,r.push(f.x,f.y,f.z),h.x=w/e,h.y=P/(t.length-1),a.push(h.x,h.y);const D=c[3*P+0]*y,F=c[3*P+1],A=c[3*P+0]*z;l.push(D,F,A)}}for(let w=0;w<e;w++)for(let S=0;S<t.length-1;S++){const y=S+w*t.length,z=y,P=y+t.length,D=y+t.length+1,F=y+1;o.push(z,P,F),o.push(D,F,P)}this.setIndex(o),this.setAttribute("position",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Td(t.points,t.segments,t.phiStart,t.phiLength)}}class pa extends Ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new k,u=new rt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=i+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[h]/t+1)/2,u.y=(r[h+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Q extends Ge{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],f=[],h=[],d=[];let v=0;const x=[],g=i/2;let m=0;w(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function w(){const y=new k,z=new k;let P=0;const D=(e-t)/i;for(let F=0;F<=o;F++){const A=[],b=F/o,U=b*(e-t)+t;for(let G=0;G<=s;G++){const W=G/s,K=W*c+a,et=Math.sin(K),Z=Math.cos(K);z.x=U*et,z.y=-b*i+g,z.z=U*Z,f.push(z.x,z.y,z.z),y.set(et,D,Z).normalize(),h.push(y.x,y.y,y.z),d.push(W,1-b),A.push(v++)}x.push(A)}for(let F=0;F<s;F++)for(let A=0;A<o;A++){const b=x[A][F],U=x[A+1][F],G=x[A+1][F+1],W=x[A][F+1];(t>0||A!==0)&&(u.push(b,U,W),P+=3),(e>0||A!==o-1)&&(u.push(U,G,W),P+=3)}l.addGroup(m,P,0),m+=P}function S(y){const z=v,P=new rt,D=new k;let F=0;const A=y===!0?t:e,b=y===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,g*b,0),h.push(0,b,0),d.push(.5,.5),v++;const U=v;for(let G=0;G<=s;G++){const K=G/s*c+a,et=Math.cos(K),Z=Math.sin(K);D.x=A*Z,D.y=g*b,D.z=A*et,f.push(D.x,D.y,D.z),h.push(0,b,0),P.x=et*.5+.5,P.y=Z*.5*b+.5,d.push(P.x,P.y),v++}for(let G=0;G<s;G++){const W=z+G,K=U+G;y===!0?u.push(K,K+1,W):u.push(K+1,K,W),F+=3}l.addGroup(m,F,y===!0?1:2),m+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Q(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hc extends Q{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Hc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vc extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),l(i),u(),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(o.slice(),3)),this.setAttribute("uv",new Qt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const S=new k,y=new k,z=new k;for(let P=0;P<e.length;P+=3)d(e[P+0],S),d(e[P+1],y),d(e[P+2],z),c(S,y,z,w)}function c(w,S,y,z){const P=z+1,D=[];for(let F=0;F<=P;F++){D[F]=[];const A=w.clone().lerp(y,F/P),b=S.clone().lerp(y,F/P),U=P-F;for(let G=0;G<=U;G++)G===0&&F===P?D[F][G]=A:D[F][G]=A.clone().lerp(b,G/U)}for(let F=0;F<P;F++)for(let A=0;A<2*(P-F)-1;A++){const b=Math.floor(A/2);A%2===0?(h(D[F][b+1]),h(D[F+1][b]),h(D[F][b])):(h(D[F][b+1]),h(D[F+1][b+1]),h(D[F+1][b]))}}function l(w){const S=new k;for(let y=0;y<o.length;y+=3)S.x=o[y+0],S.y=o[y+1],S.z=o[y+2],S.normalize().multiplyScalar(w),o[y+0]=S.x,o[y+1]=S.y,o[y+2]=S.z}function u(){const w=new k;for(let S=0;S<o.length;S+=3){w.x=o[S+0],w.y=o[S+1],w.z=o[S+2];const y=g(w)/2/Math.PI+.5,z=m(w)/Math.PI+.5;r.push(y,1-z)}v(),f()}function f(){for(let w=0;w<r.length;w+=6){const S=r[w+0],y=r[w+2],z=r[w+4],P=Math.max(S,y,z),D=Math.min(S,y,z);P>.9&&D<.1&&(S<.2&&(r[w+0]+=1),y<.2&&(r[w+2]+=1),z<.2&&(r[w+4]+=1))}}function h(w){o.push(w.x,w.y,w.z)}function d(w,S){const y=w*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function v(){const w=new k,S=new k,y=new k,z=new k,P=new rt,D=new rt,F=new rt;for(let A=0,b=0;A<o.length;A+=9,b+=6){w.set(o[A+0],o[A+1],o[A+2]),S.set(o[A+3],o[A+4],o[A+5]),y.set(o[A+6],o[A+7],o[A+8]),P.set(r[b+0],r[b+1]),D.set(r[b+2],r[b+3]),F.set(r[b+4],r[b+5]),z.copy(w).add(S).add(y).divideScalar(3);const U=g(z);x(P,b+0,w,U),x(D,b+2,S,U),x(F,b+4,y,U)}}function x(w,S,y,z){z<0&&w.x===1&&(r[S]=w.x-1),y.x===0&&y.z===0&&(r[S]=z/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.vertices,t.indices,t.radius,t.details)}}class oi extends C0{constructor(t){super(t),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new C0().fromJSON(s))}return this}}const ib={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=c2(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,u,f,h,d;if(i&&(o=cb(n,t,o,e)),n.length>80*e){a=l=n[0],c=u=n[1];for(let v=e;v<s;v+=e)f=n[v],h=n[v+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return bc(o,r,e,a,c,d,0),r}};function c2(n,t,e,i,s){let o,r;if(s===xb(n,t,e,i)>0)for(o=t;o<e;o+=i)r=Um(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=Um(o,n[o],n[o+1],r);return r&&q0(r,r.next)&&(Tc(r),r=r.next),r}function nr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(q0(e,e.next)||en(e.prev,e,e.next)===0)){if(Tc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function bc(n,t,e,i,s,o,r){if(!n)return;!r&&o&&db(n,i,s,o);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,o?ob(n,i,s,o):sb(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Tc(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=rb(nr(n),t,e),bc(n,t,e,i,s,o,2)):r===2&&ab(n,t,e,i,s,o):bc(nr(n),t,e,i,s,o,1);break}}}function sb(n){const t=n.prev,e=n,i=n.next;if(en(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,c=e.y,l=i.y,u=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,h=s>o?s>r?s:r:o>r?o:r,d=a>c?a>l?a:l:c>l?c:l;let v=i.next;for(;v!==t;){if(v.x>=u&&v.x<=h&&v.y>=f&&v.y<=d&&Gr(s,a,o,c,r,l,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ob(n,t,e,i){const s=n.prev,o=n,r=n.next;if(en(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,u=s.y,f=o.y,h=r.y,d=a<c?a<l?a:l:c<l?c:l,v=u<f?u<h?u:h:f<h?f:h,x=a>c?a>l?a:l:c>l?c:l,g=u>f?u>h?u:h:f>h?f:h,m=ph(d,v,t,e,i),w=ph(x,g,t,e,i);let S=n.prevZ,y=n.nextZ;for(;S&&S.z>=m&&y&&y.z<=w;){if(S.x>=d&&S.x<=x&&S.y>=v&&S.y<=g&&S!==s&&S!==r&&Gr(a,u,c,f,l,h,S.x,S.y)&&en(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=x&&y.y>=v&&y.y<=g&&y!==s&&y!==r&&Gr(a,u,c,f,l,h,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=x&&S.y>=v&&S.y<=g&&S!==s&&S!==r&&Gr(a,u,c,f,l,h,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=w;){if(y.x>=d&&y.x<=x&&y.y>=v&&y.y<=g&&y!==s&&y!==r&&Gr(a,u,c,f,l,h,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rb(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!q0(s,o)&&l2(s,i,i.next,o)&&Ec(s,o)&&Ec(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),Tc(i),Tc(i.next),i=n=o),i=i.next}while(i!==n);return nr(i)}function ab(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&gb(r,a)){let c=u2(r,a);r=nr(r,r.next),c=nr(c,c.next),bc(r,t,e,i,s,o,0),bc(c,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function cb(n,t,e,i){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*i,c=o<r-1?t[o+1]*i:n.length,l=c2(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(mb(l));for(s.sort(lb),o=0;o<s.length;o++)e=ub(s[o],e);return e}function lb(n,t){return n.x-t.x}function ub(n,t){const e=fb(n,t);if(!e)return t;const i=u2(e,n);return nr(i,i.next),nr(e,e.next)}function fb(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=o&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,f;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Gr(r<l?o:i,r,c,l,r<l?i:o,r,e.x,e.y)&&(f=Math.abs(r-e.y)/(o-e.x),Ec(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&hb(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function hb(n,t){return en(n.prev,n,t.prev)<0&&en(t.next,n,n.next)<0}function db(n,t,e,i){let s=n;do s.z===0&&(s.z=ph(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,pb(s)}function pb(n){let t,e,i,s,o,r,a,c,l=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,l*=2}while(r>1);return n}function ph(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function mb(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gr(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function gb(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!vb(n,t)&&(Ec(n,t)&&Ec(t,n)&&_b(n,t)&&(en(n.prev,n,t.prev)||en(n,t.prev,t))||q0(n,t)&&en(n.prev,n,n.next)>0&&en(t.prev,t,t.next)>0)}function en(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function q0(n,t){return n.x===t.x&&n.y===t.y}function l2(n,t,e,i){const s=Ul(en(n,t,e)),o=Ul(en(n,t,i)),r=Ul(en(e,i,n)),a=Ul(en(e,i,t));return!!(s!==o&&r!==a||s===0&&Dl(n,e,t)||o===0&&Dl(n,i,t)||r===0&&Dl(e,n,i)||a===0&&Dl(e,t,i))}function Dl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ul(n){return n>0?1:n<0?-1:0}function vb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&l2(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ec(n,t){return en(n.prev,n,n.next)<0?en(n,t,n.next)>=0&&en(n,n.prev,t)>=0:en(n,t,n.prev)<0||en(n,n.next,t)<0}function _b(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function u2(n,t){const e=new mh(n.i,n.x,n.y),i=new mh(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Um(n,t,e,i){const s=new mh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xb(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class go{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return go.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Nm(t),Fm(i,t);let r=t.length;e.forEach(Nm);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Fm(i,e[c]);const a=ib.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Nm(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Fm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ri extends Ge{constructor(t=new oi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Mb;let S,y=!1,z,P,D,F;m&&(S=m.getSpacedPoints(u),y=!0,h=!1,z=m.computeFrenetFrames(u,!1),P=new k,D=new k,F=new k),h||(g=0,d=0,v=0,x=0);const A=a.extractPoints(l);let b=A.shape;const U=A.holes;if(!go.isClockWise(b)){b=b.reverse();for(let at=0,dt=U.length;at<dt;at++){const N=U[at];go.isClockWise(N)&&(U[at]=N.reverse())}}const W=go.triangulateShape(b,U),K=b;for(let at=0,dt=U.length;at<dt;at++){const N=U[at];b=b.concat(N)}function et(at,dt,N){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(dt,N)}const Z=b.length,ct=W.length;function j(at,dt,N){let Wt,ut,Ut;const xt=at.x-dt.x,$t=at.y-dt.y,It=N.x-at.x,R=N.y-at.y,E=xt*xt+$t*$t,X=xt*R-$t*It;if(Math.abs(X)>Number.EPSILON){const nt=Math.sqrt(E),lt=Math.sqrt(It*It+R*R),it=dt.x-$t/nt,Bt=dt.y+xt/nt,wt=N.x-R/lt,Dt=N.y+It/lt,_e=((wt-it)*R-(Dt-Bt)*It)/(xt*R-$t*It);Wt=it+xt*_e-at.x,ut=Bt+$t*_e-at.y;const ft=Wt*Wt+ut*ut;if(ft<=2)return new rt(Wt,ut);Ut=Math.sqrt(ft/2)}else{let nt=!1;xt>Number.EPSILON?It>Number.EPSILON&&(nt=!0):xt<-Number.EPSILON?It<-Number.EPSILON&&(nt=!0):Math.sign($t)===Math.sign(R)&&(nt=!0),nt?(Wt=-$t,ut=xt,Ut=Math.sqrt(E)):(Wt=xt,ut=$t,Ut=Math.sqrt(E/2))}return new rt(Wt/Ut,ut/Ut)}const yt=[];for(let at=0,dt=K.length,N=dt-1,Wt=at+1;at<dt;at++,N++,Wt++)N===dt&&(N=0),Wt===dt&&(Wt=0),yt[at]=j(K[at],K[N],K[Wt]);const Pt=[];let Ot,ne=yt.concat();for(let at=0,dt=U.length;at<dt;at++){const N=U[at];Ot=[];for(let Wt=0,ut=N.length,Ut=ut-1,xt=Wt+1;Wt<ut;Wt++,Ut++,xt++)Ut===ut&&(Ut=0),xt===ut&&(xt=0),Ot[Wt]=j(N[Wt],N[Ut],N[xt]);Pt.push(Ot),ne=ne.concat(Ot)}for(let at=0;at<g;at++){const dt=at/g,N=d*Math.cos(dt*Math.PI/2),Wt=v*Math.sin(dt*Math.PI/2)+x;for(let ut=0,Ut=K.length;ut<Ut;ut++){const xt=et(K[ut],yt[ut],Wt);vt(xt.x,xt.y,-N)}for(let ut=0,Ut=U.length;ut<Ut;ut++){const xt=U[ut];Ot=Pt[ut];for(let $t=0,It=xt.length;$t<It;$t++){const R=et(xt[$t],Ot[$t],Wt);vt(R.x,R.y,-N)}}}const De=v+x;for(let at=0;at<Z;at++){const dt=h?et(b[at],ne[at],De):b[at];y?(D.copy(z.normals[0]).multiplyScalar(dt.x),P.copy(z.binormals[0]).multiplyScalar(dt.y),F.copy(S[0]).add(D).add(P),vt(F.x,F.y,F.z)):vt(dt.x,dt.y,0)}for(let at=1;at<=u;at++)for(let dt=0;dt<Z;dt++){const N=h?et(b[dt],ne[dt],De):b[dt];y?(D.copy(z.normals[at]).multiplyScalar(N.x),P.copy(z.binormals[at]).multiplyScalar(N.y),F.copy(S[at]).add(D).add(P),vt(F.x,F.y,F.z)):vt(N.x,N.y,f/u*at)}for(let at=g-1;at>=0;at--){const dt=at/g,N=d*Math.cos(dt*Math.PI/2),Wt=v*Math.sin(dt*Math.PI/2)+x;for(let ut=0,Ut=K.length;ut<Ut;ut++){const xt=et(K[ut],yt[ut],Wt);vt(xt.x,xt.y,f+N)}for(let ut=0,Ut=U.length;ut<Ut;ut++){const xt=U[ut];Ot=Pt[ut];for(let $t=0,It=xt.length;$t<It;$t++){const R=et(xt[$t],Ot[$t],Wt);y?vt(R.x,R.y+S[u-1].y,S[u-1].x+N):vt(R.x,R.y,f+N)}}}st(),mt();function st(){const at=s.length/3;if(h){let dt=0,N=Z*dt;for(let Wt=0;Wt<ct;Wt++){const ut=W[Wt];qt(ut[2]+N,ut[1]+N,ut[0]+N)}dt=u+g*2,N=Z*dt;for(let Wt=0;Wt<ct;Wt++){const ut=W[Wt];qt(ut[0]+N,ut[1]+N,ut[2]+N)}}else{for(let dt=0;dt<ct;dt++){const N=W[dt];qt(N[2],N[1],N[0])}for(let dt=0;dt<ct;dt++){const N=W[dt];qt(N[0]+Z*u,N[1]+Z*u,N[2]+Z*u)}}i.addGroup(at,s.length/3-at,0)}function mt(){const at=s.length/3;let dt=0;zt(K,dt),dt+=K.length;for(let N=0,Wt=U.length;N<Wt;N++){const ut=U[N];zt(ut,dt),dt+=ut.length}i.addGroup(at,s.length/3-at,1)}function zt(at,dt){let N=at.length;for(;--N>=0;){const Wt=N;let ut=N-1;ut<0&&(ut=at.length-1);for(let Ut=0,xt=u+g*2;Ut<xt;Ut++){const $t=Z*Ut,It=Z*(Ut+1),R=dt+Wt+$t,E=dt+ut+$t,X=dt+ut+It,nt=dt+Wt+It;te(R,E,X,nt)}}}function vt(at,dt,N){c.push(at),c.push(dt),c.push(N)}function qt(at,dt,N){Zt(at),Zt(dt),Zt(N);const Wt=s.length/3,ut=w.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);Te(ut[0]),Te(ut[1]),Te(ut[2])}function te(at,dt,N,Wt){Zt(at),Zt(dt),Zt(Wt),Zt(dt),Zt(N),Zt(Wt);const ut=s.length/3,Ut=w.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);Te(Ut[0]),Te(Ut[1]),Te(Ut[3]),Te(Ut[1]),Te(Ut[2]),Te(Ut[3])}function Zt(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function Te(at){o.push(at.x),o.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yb(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new R0[s.type]().fromJSON(s)),new ri(i,t.options)}}const Mb={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new rt(o,r),new rt(a,c),new rt(l,u)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],v=t[s*3+2],x=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new rt(r,1-c),new rt(l,1-f),new rt(h,1-v),new rt(x,1-m)]:[new rt(a,1-c),new rt(u,1-f),new rt(d,1-v),new rt(g,1-m)]}};function yb(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $0 extends Vc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $0(t.radius,t.detail)}}class Gc extends Vc{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gc(t.radius,t.detail)}}class Wc extends Ge{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let f=t;const h=(e-t)/s,d=new k,v=new rt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const m=o+g/i*r;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,u.push(v.x,v.y)}f+=h}for(let x=0;x<s;x++){const g=x*(i+1);for(let m=0;m<i;m++){const w=m+g,S=w,y=w+i+1,z=w+i+2,P=w+1;a.push(S,y,P),a.push(y,z,P)}}this.setIndex(a),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ad extends Ge{constructor(t=new oi([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(r,2));function l(u){const f=s.length/3,h=u.extractPoints(e);let d=h.shape;const v=h.holes;go.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=v.length;g<m;g++){const w=v[g];go.isClockWise(w)===!0&&(v[g]=w.reverse())}const x=go.triangulateShape(d,v);for(let g=0,m=v.length;g<m;g++){const w=v[g];d=d.concat(w)}for(let g=0,m=d.length;g<m;g++){const w=d[g];s.push(w.x,w.y,0),o.push(0,0,1),r.push(w.x,w.y)}for(let g=0,m=x.length;g<m;g++){const w=x[g],S=w[0]+f,y=w[1]+f,z=w[2]+f;i.push(S,y,z),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Sb(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new Ad(i,t.curveSegments)}}function Sb(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Tn extends Ge{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const u=[],f=new k,h=new k,d=[],v=[],x=[],g=[];for(let m=0;m<=i;m++){const w=[],S=m/i;let y=0;m===0&&r===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let z=0;z<=e;z++){const P=z/e;f.x=-t*Math.cos(s+P*o)*Math.sin(r+S*a),f.y=t*Math.cos(r+S*a),f.z=t*Math.sin(s+P*o)*Math.sin(r+S*a),v.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(P+y,1-S),w.push(l++)}u.push(w)}for(let m=0;m<i;m++)for(let w=0;w<e;w++){const S=u[m][w+1],y=u[m][w],z=u[m+1][w],P=u[m+1][w+1];(m!==0||r>0)&&d.push(S,y,P),(m!==i-1||c<Math.PI)&&d.push(y,z,P)}this.setIndex(d),this.setAttribute("position",new Qt(v,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rd extends Vc{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rd(t.radius,t.detail)}}class nn extends Ge{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new k,f=new k,h=new k;for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){const x=v/s*o,g=d/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(v/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){const x=(s+1)*d+v-1,g=(s+1)*(d-1)+v-1,m=(s+1)*(d-1)+v,w=(s+1)*d+v;r.push(x,g,w),r.push(g,m,w)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Y0 extends Ge{constructor(t=new r2(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new k,c=new k,l=new rt;let u=new k;const f=[],h=[],d=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function x(){for(let S=0;S<e;S++)g(S);g(o===!1?e:0),w(),m()}function g(S){u=t.getPointAt(S/e,u);const y=r.normals[S],z=r.binormals[S];for(let P=0;P<=s;P++){const D=P/s*Math.PI*2,F=Math.sin(D),A=-Math.cos(D);c.x=A*y.x+F*z.x,c.y=A*y.y+F*z.y,c.z=A*y.z+F*z.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){const z=(s+1)*(S-1)+(y-1),P=(s+1)*S+(y-1),D=(s+1)*S+y,F=(s+1)*(S-1)+y;v.push(z,P,F),v.push(P,D,F)}}function w(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)l.x=S/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Y0(new R0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class wb extends Le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Xc extends Ca{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zg,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cd extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class bb extends Cd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xu=new le,Om=new k,km=new k;class f2{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _d,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Om.setFromMatrixPosition(t.matrixWorld),e.position.copy(Om),km.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(km),e.updateMatrixWorld(),Xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zm=new le,Va=new k,qu=new k;class Eb extends f2{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,o=t.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Va.setFromMatrixPosition(t.matrixWorld),i.position.copy(Va),qu.copy(i.position),qu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(qu),i.updateMatrixWorld(),s.makeTranslation(-Va.x,-Va.y,-Va.z),zm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zm)}}class vo extends Cd{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Eb}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Tb extends f2{constructor(){super(new xd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ab extends Cd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Tb}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Rb{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Bm();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Bm(){return performance.now()}const Hm=new le;class h2{constructor(t,e,i=0,s=1/0){this.ray=new gd(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new vd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hm),this}intersectObject(t,e=!0,i=[]){return gh(t,this,i,e),i.sort(Vm),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)gh(t[s],this,i,e);return i.sort(Vm),i}}function Vm(n,t){return n.distance-t.distance}function gh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)gh(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rd);const ye=n=>document.getElementById(n),O=(n=0,t=0,e=0)=>new k(n,t,e),Ee=(n,t,e)=>Math.min(e,Math.max(t,n)),tt=(n,t,e)=>n+(t-n)*e,Mt=(n,t,e)=>(e=Ee((e-n)/(t-n),0,1),e*e*(3-2*e)),Ie=(n,t,e,i)=>tt(n,t,1-Math.exp(-e*i)),qc=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ai=(n,t,e,i)=>n+qc(t-n)*(1-Math.exp(-e*i));let Ga=11;const on=()=>{Ga=Ga+1831565813|0;let n=Math.imul(Ga^Ga>>>15,1|Ga);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},q=(n,t)=>n+(t-n)*on(),$e=n=>n[on()*n.length|0],ir=matchMedia("(prefers-reduced-motion:reduce)").matches,Ke=n=>O((Math.random()-.5)*2*n,(Math.random()-.5)*2*n,(Math.random()-.5)*2*n),ma=new Ct("#86735b"),Cb=new Ct("#0d2150"),K0=47,Z0=105,Wi=new Vw({canvas:ye("c"),antialias:!1,powerPreference:"high-performance"});Wi.shadowMap.enabled=!0;Wi.shadowMap.type=ad;Wi.toneMapping=cd;Wi.toneMappingExposure=1.12;const _t=new Gw;_t.fog=new Sd(ma.clone(),K0,Z0);_t.background=null;const ae=new hi(26,1,.5,600);function La(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,c=new Ge;let l=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+u);u+=n[h].attributes.position.count}c.setIndex(f)}for(const u in o){const f=Gm(o[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in r){const f=r[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let x=0;x<r[u].length;++x)d.push(r[u][x][h]);const v=Gm(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}function Gm(n){let t,e,i,s=-1,o=0;for(let l=0;l<n.length;++l){const u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*e}const r=new t(o),a=new dn(r,e,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let h=0,d=u.count;h<d;h++)for(let v=0;v<e;v++){const x=u.getComponent(h,v);a.setComponent(h+f,v,x)}}else r.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const Pb=`
float paintHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float paintNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(paintHash(i),paintHash(i+vec3(1,0,0)),f.x),mix(paintHash(i+vec3(0,1,0)),paintHash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(paintHash(i+vec3(0,0,1)),paintHash(i+vec3(1,0,1)),f.x),mix(paintHash(i+vec3(0,1,1)),paintHash(i+vec3(1,1,1)),f.x),f.y),f.z);}`,Wm="varying vec3 vPaint;varying float vHigh;",Lb=`vPaint=position;
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vHigh=(modelMatrix*w).y;}`,Ib="vec3(.30,.235,.165)",Db="vec3(1.13,.93,.76)",Ub="vec3(.50,.45,.46)",Nb=`{
  float up=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
  float side=1.-smoothstep(.5,.8,abs(up));
  // 붓 자국: 옆면은 위아래로, 윗면은 비스듬히 길게 끈다
  vec3 st=mix(vec3(vPaint.x*.7+vPaint.z*.5,vPaint.y,vPaint.z*4.2-vPaint.x*2.6),vec3(vPaint.x*4.6,vPaint.y*.8,vPaint.z*4.6),side);
  float big=smoothstep(.2,.8,paintNoise(vPaint*.33+3.7)),brush=paintNoise(st+big*1.5);
  float patchy=big*.62+smoothstep(.25,.75,brush)*.38;
  vec3 c=diffuseColor.rgb;
  c*=mix(.84,1.13,patchy);
  c=mix(c,c*${Db},smoothstep(.55,.95,brush)*mix(.25,.9,big));
  c=mix(c,${Ib},smoothstep(.55,.95,up)*mix(.12,.34,big)*uDust);
  float low=(1.-smoothstep(.2,.8,up))*smoothstep(1.5,-.1,vHigh+brush*.5);
  c=mix(c,c*${Ub},low);
  c*=mix(.8,1.,smoothstep(-.7,.2,up)); // 아래를 보는 면은 더 어둡다
  diffuseColor.rgb=c;
  roughnessFactor=clamp(roughnessFactor+(patchy-.5)*.22,.08,1.);
}`;function Fb(n,t=1){n.uniforms.uDust={value:t},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Wm}`).replace("#include <project_vertex>",`#include <project_vertex>
${Lb}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${Wm}uniform float uDust;${Pb}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Nb}`)}const j0={value:new Ct("#ffcf96")},J0={value:.75};function $n({each:n=null,dust:t=1,edge:e=null,edgeS:i=1.5,...s}={}){const o=new Xc({flatShading:!0,vertexColors:!0,roughness:.62,metalness:.22,...s});return o.onBeforeCompile=r=>{n==null||n.patch(r),Fb(r,t),r.uniforms.uRim=e?{value:new Ct(e)}:j0,r.uniforms.uRimS=e?{value:i}:J0,r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim;uniform float uRimS;`).replace("#include <opaque_fragment>",`float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
      float up=smoothstep(-.1,.9,dot(normal,(viewMatrix*vec4(-.45,.75,-.48,0.)).xyz));
      outgoingLight+=uRim*fr*uRimS*(.25+up);
      #include <opaque_fragment>`)},o.customProgramCacheKey=()=>`iron${(n==null?void 0:n.key)??""}`,o}const Ia=$n(),Ac=$n({side:Pe}),C=(n,t,e,i=.05)=>{i=Math.min(i,n/3,t/3,e/3);const s=new oi,o=n/2-i,r=t/2-i;s.moveTo(-o,-r),s.lineTo(o,-r),s.lineTo(o,r),s.lineTo(-o,r);const a=new ri(s,{depth:e-2*i,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1});return a.translate(0,0,-e/2+i),a},rn=(n,t=10)=>new Td(n.map(e=>new rt(e[0],e[1])),t),pn=(n,t,e=9)=>rn([[n*.78,-t/2],[n*1.18,-t/2],[n*1.18,-t/2+.12],[n,-t/2+.14],[n,t/2-.14],[n*1.18,t/2-.12],[n*1.18,t/2],[n*.78,t/2],[n*.78,-t/2]],e),Jr=(n,t)=>rn([[0,-t/2],[n,-t/2],[n,-t*.2],[n*1.06,-t*.17],[n,-t*.14],[n,t*.14],[n*1.06,t*.17],[n,t*.2],[n,t/2],[n*.9,t/2],[n*.9,t/2-.06],[0,t/2-.06]],11),d2=n=>{const t=new oi;[[-.3,-.35],[.3,-.35],[.3,-.24],[.07,-.24],[.07,.24],[.3,.24],[.3,.35],[-.3,.35],[-.3,.24],[-.07,.24],[-.07,-.24],[-.3,-.24]].forEach((i,s)=>s?t.lineTo(...i):t.moveTo(...i));const e=new ri(t,{depth:n,bevelEnabled:!1});return e.translate(0,0,-n/2),e},Pd=(n,t,e,i=28)=>{const s=new oi;s.absarc(0,0,n,0,Math.PI*2);const o=new C0;o.absarc(0,0,t,0,Math.PI*2,!0),s.holes.push(o);const r=.035,a=new ri(s,{depth:e-2*r,curveSegments:i,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:1});return a.translate(0,0,-e/2+r),a},p=(n,t,e,i=0,s=0,o=0,r=1)=>new le().compose(O(n,t,e),new Ci().setFromEuler(new On(i,s,o)),typeof r=="number"?O(r,r,r):r),Nl=new Ct;function I(n,t,e,i=0,s=.09){n=n.index?n.toNonIndexed():n.clone(),e&&n.applyMatrix4(e),n.deleteAttribute("uv"),n.computeVertexNormals();const o=n.attributes.position,r=new Float32Array(o.count*3);Nl.set(t);const a=1+q(-s,s);for(let c=0;c<o.count;c+=3){const l=a*(1+q(-.05,.05));for(let u=0;u<3;u++){const f=o.getY(c+u),h=l*(i?tt(.34,1,Mt(-.2,i,f)):1);r.set([Nl.r*h,Nl.g*h,Nl.b*h],(c+u)*3)}}return n.setAttribute("color",new dn(r,3)),n}const Lt=(n,t=Ia)=>{const e=new me(n.length>1?La(n):n[0],t);return e.castShadow=e.receiveShadow=!0,e},_={k0:"#1d1915",k1:"#2c2620",k2:"#40372e",k3:"#5b4e40",r0:"#542d1c",r1:"#74432b",r2:"#8a5536",b0:"#7a5b2c",b1:"#a67c3a",s:"#c9bda6",g0:"#4c443b",g1:"#5a5045"},Xi=(n,t,e)=>{const i=e.clone().sub(t),s=i.length()||.01;n.position.copy(t).addScaledVector(i,.5),n.quaternion.setFromUnitVectors(n.up0,i.divideScalar(s)),n.scale.set(1,s,1)},L={mode:"title",time:0,slow:0,focus:0,shake:0,kick:O(),got:0,cp:O(0,0,4),wave:0,cin:0,wind:0,halt:!1,gateY:0,guideT:0,atk:0,dod:0,wakeT:0,area:null},u0=[],To=(n,t)=>u0.push({t:n,f:t});function Ob(n){for(let t=u0.length-1;t>=0;t--)(u0[t].t-=n)<=0&&u0.splice(t,1)[0].f()}const kb=[[0,5,6,0,-2,6.5],[0,-2,4.2,3,-16,4.2],[3,-17,8,3,-17,8],[3,-17,4,-3,-28,3.6],[-3,-28,3.5,-3,-41,3.5],[-3,-41,4,0,-53,4],[0,-53,10.5,0,-53,10.5],[0,-53,3.6,3,-74,3.6],[3,-74,7.2,3,-74,7.2]],He=(n,t)=>{let e=1e9;for(const[i,s,o,r,a,c]of kb){const l=r-i,u=a-s,f=l*l+u*u,h=f?Ee(((n-i)*l+(t-s)*u)/f,0,1):0;e=Math.min(e,Math.hypot(n-i-l*h,t-s-u*h)-tt(o,c,h))}return e},Ni=(n,t)=>{const e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Rc=(n,t)=>{const e=Math.floor(n),i=Math.floor(t),s=Mt(0,1,n-e),o=Mt(0,1,t-i);return tt(tt(Ni(e,i),Ni(e+1,i),s),tt(Ni(e,i+1),Ni(e+1,i+1),s),o)},Ve=.42,$u=.84,Qi=[-Math.sin(Ve),-Math.cos(Ve)],$c=(n,t)=>{let e=9;for(let i=1;i<11;i+=1.4)e=Math.min(e,He(n+Qi[0]*i,t+Qi[1]*i));return Mt(-1,6,e)},Ce=(n,t)=>{const e=He(n,t);if(e<0)return-.08;const i=tt(.16,1,$c(n,t));return-.08+Mt(0,7,e)*(3+3.4*Rc(n*.16,t*.16))*i+Mt(.3,2,e)*.35*Rc(n*.9,t*.9)},P0=(n,t)=>{for(let e=0;e<3;e++){const i=He(n.x,n.z)+t;if(i<=0)break;const s=.05,o=He(n.x+s,n.z)-He(n.x-s,n.z),r=He(n.x,n.z+s)-He(n.x,n.z-s),a=Math.hypot(o,r)||1;n.x-=o/a*i,n.z-=r/a*i}L.gateY>-3&&n.z<-63.7&&n.z>-68&&(n.z=-63.7)},zb=[{z:-8,big:["#5a3526","#4d3a2e","#44332a"],rust:"#7d4327",dirt:"#3f2f26",tile:["#6f5a48","#685442"]},{z:-25,big:["#4b4a40","#403f37","#56503f"],rust:"#70422a",dirt:"#37322a",tile:["#6b6353","#645b4b"]},{z:-43,big:["#50302a","#3b2b28","#472d27"],rust:"#7a3524",dirt:"#332622",tile:["#665044","#5e4a3f"]},{z:-65,big:["#35302e","#2c2726","#423630"],rust:"#6e3d26",dirt:"#2d2624",tile:["#6c5b4b","#645344"]},{z:-999,big:["#62584a","#554c40","#6c6150"],rust:"#74482f",dirt:"#433a30",tile:["#7a6c59","#726451"]}],Bb=7,Cc=(n,t)=>zb.find(e=>t+(Rc(n*.12+40,t*.12)-.5)*Bb>e.z),p2=n=>1.06-.34*Mt(-2.6,.4,n);function Ld(n,t){return[1,3,5].map(e=>Math.min(255,Math.round(parseInt(n.slice(e,e+2),16)*t)).toString(16).padStart(2,"0")).join("")}const tc=2.3,Hb=.02,Vb=.2;function Gb(n){const t=n.attributes.position,e=n.attributes.color,i=new Ct;for(let s=0;s<t.count;s+=3){const o=t.getX(s),r=t.getZ(s);i.set(Cc(o,r).dirt).multiplyScalar(.9+.2*Ni(o,r));for(let a=0;a<3;a++)e.setXYZ(s+a,i.r,i.g,i.b)}}const m2=[];{const n=[],r=[],a=(d,v)=>{const x=-36+d*1.06+(Ni(d,v)-.5)*.5,g=-114+v*1.06+(Ni(v,d)-.5)*.5;return[x,Ce(x,g),g]};for(let d=0;d<74;d++)for(let v=0;v<142;v++){const x=a(d,v),g=a(d+1,v),m=a(d,v+1),w=a(d+1,v+1);r.push(...x,...m,...g,...g,...m,...w)}const c=new Ge;c.setAttribute("position",new Qt(r,3)),c.setAttribute("uv",new Qt(new Float32Array(r.length/3*2),2));const l=I(c,"#fff",null,0,0);Gb(l);const u=Lt([l]);u.castShadow=!1,_t.add(u);let f=0;for(let d=-84;d<13;d+=tc,f++)for(let v=-16+f%2*tc*.5;v<18;v+=tc){const x=He(v,d);if(x>.6)continue;const g=tc-.07,m=Mt(-2.5,.5,x),w=Cc(v,d),S=Ni(Math.round(v*9)+.5,Math.round(d*9)+.5),y=tt(Hb,Vb,Mt(-4,-.5,x)),z="#"+Ld(Ni(d,v)<.06?"#6b4f3a":w.tile[S*97%1<.6?0:1],p2(x));if(S<y){m2.push({x:v,z:d,c:z,k:S/y});continue}const P=p(v,-.05-m*.02,d,q(-.01,.01)*(1+m*3),q(-.012,.012)*(1+m*4),q(-.01,.01)*(1+m*3));if(Ni(v,d)<.3)for(const D of[-1,1])n.push(I(C(g/2-.03,.12,g,.035),z,P.clone().multiply(p(D*g/4,0,0)),0,.05));else n.push(I(C(g,.12,g,.035),z,P,0,.05));if(Ni(d+3,v)<.22)for(const D of[-1,1])for(const F of[-1,1])n.push(I(new Q(.05,.07,.05,6,1),_.k2,p(v+D*g*.42,.03,d+F*g*.42)))}const h=Lt(n);h.castShadow=!1,_t.add(h)}const Wb=.26,Xb=13,qb=6,$b=.18,g2=[[0,.8],[0,1.6],[0,2.5],[-.5,1.5],[.5,1.5]],Yb=3.2,Wr=64,hc=new e2(new Uint8Array(Wr*Wr),Wr,Wr,G0);hc.needsUpdate=!0;const Kb={value:hc};function Zb(n){n.uniforms.uGone=Kb,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float oid;uniform sampler2D uGone;`).replace("#include <project_vertex>",`#include <project_vertex>
      int id=int(oid+.5);if(texelFetch(uGone,ivec2(id%${Wr},id/${Wr}),0).r>.5)gl_Position=vec4(2.,2.,2.,1.);`)}const jb=new Cn({colorWrite:!1,transparent:!0,side:Pe,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});function Jb(n){const t=n.clone();return t.onBeforeCompile=n.onBeforeCompile,t.customProgramCacheKey=n.customProgramCacheKey,t.transparent=!0,t.forceSinglePass=!0,t}const L0=[],Id=()=>{const n={id:L0.length,parts:[],extra:[],a:1,hold:0,ball:new qs};return L0.push(n),n};function v2(n,t,e=!0){const i={o:t,solid:t.material,order:t.renderOrder,ghost:null,depth:null};(e?n.parts:n.extra).push(i)}function ni(n,t){const e=t??Id();return n.traverse(i=>i.isMesh&&v2(e,i,!t)),e}function Qb(n,t,e,i,s){const o=new Ge;for(const l in t.attributes)o.setAttribute(l,t.attributes[l]);o.setDrawRange(e,i);const r=new Eo,a=O();for(let l=e;l<e+i;l++)r.expandByPoint(a.fromBufferAttribute(t.attributes.position,l));o.boundingBox=r,o.boundingSphere=r.getBoundingSphere(new qs);const c=new me(o,s);c.receiveShadow=!0,c.userData.lone=!0,v2(n,c)}function vh(n,t){const e=t<.995,{o:i}=n;i.userData.lone&&(e&&!i.parent&&_t.add(i),!e&&i.parent&&_t.remove(i)),e&&!n.ghost&&(n.ghost=Jb(n.solid),i.isInstancedMesh||(n.depth=new me(i.geometry,jb),n.depth.renderOrder=20,i.add(n.depth))),n.depth&&(n.depth.visible=e),i.material=e?n.ghost:n.solid,i.renderOrder=e?21:n.order,e&&(n.ghost.opacity=t,n.ghost.color.copy(n.solid.color),n.solid.emissive&&n.ghost.emissive.copy(n.solid.emissive))}const Yu=new h2,dc=O(),_h=O(),xh=O(),Xm=O(),qm=O(),Fl=new qs,Ku=[],Mh=g2.map(()=>({d:O(),far:0}));function t5(n){const{o:t}=n;t.geometry.boundingSphere||t.geometry.computeBoundingSphere(),Fl.copy(t.geometry.boundingSphere),t.userData.lone||Fl.applyMatrix4(t.matrixWorld);const e=Math.max(0,Math.min(_h.length(),qm.copy(Fl.center).sub(dc).dot(xh)));if(qm.addScaledVector(xh,-e).length()>Fl.radius+Yb)return!1;for(const i of Mh)if(Yu.set(dc,i.d),Yu.far=i.far,Ku.length=0,t.raycast(Yu,Ku),Ku.length)return!0;return!1}let f0=0;function e5(){const n=e=>e.o.userData.lone,t=L0.flatMap(e=>e.parts);for(const e of[t.find(n),t.find(i=>!n(i))])if(e){vh(e,f0?1:.98);for(const i of[e.o,e.depth])i&&(i.frustumCulled=!!f0)}f0++}function n5(n,t){f0<2&&e5();const e=L.mode==="play"||L.mode==="wake";e&&(dc.copy(ae.position),Xm.setFromMatrixColumn(ae.matrixWorld,0),_h.copy(n).setY(n.y+1.5).sub(dc),xh.copy(_h).normalize(),g2.forEach(([s,o],r)=>{const{d:a}=Mh[r];a.copy(n).addScaledVector(Xm,s),a.y+=o,a.sub(dc),Mh[r].far=a.length()-.5,a.normalize()}));let i=!1;for(const s of L0){e&&s.parts.some(t5)?s.hold=$b:s.hold-=t;const o=e&&s.hold>0?Wb:1;if(s.a===o)continue;s.a=Ie(s.a,o,o<1?Xb:qb,t),Math.abs(s.a-o)<.006&&(s.a=o);for(const a of s.parts)vh(a,s.a);for(const a of s.extra)vh(a,s.a);const r=s.a<.995?255:0;hc.image.data[s.id]!==r&&(hc.image.data[s.id]=r,i=!0)}i&&(hc.needsUpdate=!0)}const i5=26,s5=$n({roughness:.55,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-4}),o5=$n({side:Pe,each:{key:"tall",patch:Zb}}),r5={tall:o5,floor:Ia,oil:s5},$o={};let yh=null;function Dd(n,t,e,i){var o;e&&(t=e.z??(e.z=t));const s=$o[o=`${n} ${Math.floor(t/i5)}`]??($o[o]=new Map);s.has(e)||s.set(e,[]),s.get(e).push(...i)}const _2=n=>n==="tall"?yh??Id():null,ke=(n,t,...e)=>Dd(n,t,_2(n),e),a5=(n,t,...e)=>Dd("tall",t,n,e);function Cs(n){const t=yh=Id();return n(),yh=null,t}function c5(){for(const n in $o){const t=n.split(" ")[0],e=Lt([...$o[n].values()].flat(),r5[t]);if(e.castShadow=t==="tall",t==="tall"){const i=new Float32Array(e.geometry.attributes.position.count);e.geometry.setAttribute("oid",new dn(i,1));let s=0;for(const[o,r]of $o[n]){const a=r.reduce((c,l)=>c+l.attributes.position.count,0);i.fill(o.id,s,s+a),Qb(o,e.geometry,s,a,Ac),s+=a}}_t.add(e),delete $o[n]}}const Ri=(n,t,e,i=0,s=0,o=0,r=1)=>new le().compose(O(n,t,e),new Ci().setFromEuler(new On(-s,i,o,"YXZ")),O(r,r,r)),l5=O(0,1,0),Et=(n,t,e,i=4,s=e)=>{const o=O(t[0]-n[0],t[1]-n[1],t[2]-n[2]),r=o.length(),a=new Q(s,e,r,i);return a.applyQuaternion(new Ci().setFromUnitVectors(l5,o.divideScalar(r))),a.translate((n[0]+t[0])/2,(n[1]+t[1])/2,(n[2]+t[2])/2),a},Rn=(n,t,e,i=_2(n))=>(s,o,r,a=0)=>Dd(n,t,i,[I(s,o,r?e.clone().multiply(r):e,a)]);function as(n,t,e){for(let s=0;s<30;s++){const o=He(n,t)-e,r=(He(n+.05,t)-He(n-.05,t))/(2*.05),a=(He(n,t+.05)-He(n,t-.05))/(2*.05);if(Math.abs(o)<.02)break;n-=r*o*.8,t-=a*o*.8}return[n,t]}const Xr="#15110f",Zn=Math.PI/2,Ol=()=>new Q(.045,.06,.06,5,1),h0=(n,t,e=12)=>new Q(n,n,t,e,1,!0),ui=(n,t,e=12)=>new Q(n,n,t,e),$m={box(n,t,e){const i=q(2.6,3.4),s=q(1.3,1.8),o=q(1.5,1.9);n(C(i-.12,s-.1,o-.12,.03),t,p(0,s/2,0));for(const a of[.07,s-.07])for(const c of[-1,1])n(C(i,.16,.16,.03),e,p(0,a,c*(o-.14)/2));for(const a of[-1,1]){for(const c of[-1,1])n(C(.17,s,.17,.03),e,p(a*(i-.15)/2,s/2,c*(o-.15)/2));n(C(.14,.15,o,.03),e,p(a*(i-.12)/2,s-.07,0))}const r=Math.round(i/.42);for(let a=1;a<r;a++)for(const c of[-1,1])n(C(.15,s-.3,.1,.03),t,p(-i/2+a*i/r,s/2,c*(o/2-.05)));for(const a of[-1,1])n(C(.07,s-.3,.06,.015),e,p(i/2-.02,s/2,a*.14))},tank(n,t,e){const i=q(.8,1.15),s=q(2.6,3.4),o=p(0,i*.82,0,0,0,Zn),r=(a,c,l)=>n(a,c,l?o.clone().multiply(l):o);r(rn([[i*.9,-s/2+.1],[i*.92,-s/2],[i,-s/2],[i,s/2],[i*.72,s/2+i*.26],[i*.3,s/2+i*.36],[0,s/2+i*.36]],14),t),r(new pa(i*.95,14),Xr,p(0,-s/2+.06,0,Zn));for(const a of[-s/2+.12,0,s/2-.05])r(ui(i*1.05,.16,14),e,p(0,a,0));r(ui(i*.34,.16,8),e,p(0,s/2+i*.34,0)),r(h0(i*.22,.6,8),t,p(0,s*.2,-i-.2,Zn)),r(ui(i*.32,.1,8),e,p(0,s*.2,-i-.45,Zn));for(let a=0;a<7;a++)for(const c of[-s/2+.12,0])r(Ol(),_.b0,p(Math.cos(a*.9)*i*1.06,c,Math.sin(a*.9)*i*1.06,Zn,0,Zn-a*.9))},duct(n,t,e){const i=q(.42,.62),s=q(3,4.2),o=p(0,i,0,0,0,Zn),r=(a,c,l)=>n(a,c,l?o.clone().multiply(l):o);r(h0(i,s),t);for(const a of[-1,1]){r(rn([[i*.86,-.08],[i*1.28,-.08],[i*1.28,.08],[i*.86,.08]],12),e,p(0,a*s/2,0)),r(new pa(i*.95,12),Xr,p(0,a*(s/2-.05),0,-a*Zn));for(let c=0;c<6;c++)r(Ol(),_.b0,p(Math.cos(c*1.047)*i*1.12,a*(s/2+.1),Math.sin(c*1.047)*i*1.12))}r(ui(i*1.07,.1),e,p(0,s*.12,0))},slab(n,t,e){const i=q(2.6,3.6),s=q(1.7,2.3);n(C(i,.1,s,.03),t,p(0,.1,0));for(const o of[-1,1]){n(C(i,.14,.14,.03),e,p(0,.2,o*(s/2-.1))),n(C(.14,.14,s-.2,.03),e,p(o*(i/2-.1),.2,0));for(const r of[-.3,.3])n(Ol(),_.b0,p(r*i,.29,o*(s/2-.1)))}for(const o of[-.17,.17])n(C(.12,.12,s-.3,.03),t,p(o*i,.19,0))},truss(n,t,e){const i=q(4,5.6),s=.85,o=Math.round(i/.9);for(const r of[.1,s])n(C(i,.18,.26,.03),t,p(0,r,0));for(let r=0;r<o;r++){const a=-i/2+.15+r*(i-.3)/o,c=a+(i-.3)/o;n(Et([a,r%2?.1:s,0],[c,r%2?s:.1,0],.075),t),n(C(.3,.24,.32,.03),e,p(a,r%2?.12:s-.02,0))}},engine(n,t,e){n(C(2.3,.2,1.5,.04),e,p(0,.1,0)),n(C(1.9,1.05,1.15,.08),t,p(0,.7,0)),n(C(1.2,.62,.08,.02),Xr,p(-.2,.7,.58));for(let i=0;i<4;i++)n(C(1.24,.08,.14,.02),e,p(-.2,.48+i*.15,.6,.5));for(const i of[-.5,.25])n(ui(.34,.5,10),t,p(i,1.4,0)),n(ui(.42,.12,10),e,p(i,1.3,0)),n(ui(.24,.2,8),_.b0,p(i,1.72,0));n(h0(.2,1.1,8),e,p(.82,1.5,-.2)),n(ui(.28,.1,8),e,p(.82,2.05,-.2));for(const i of[-1,1])for(const s of[-.6,.6])n(Ol(),_.b0,p(i,.24,s))},spool(n,t,e){const i=q(.85,1.1),s=1,o=p(0,i,0,Zn,0,0),r=(a,c,l)=>n(a,c,o.clone().multiply(l));for(const a of[-1,1])r(ui(i,.12,14),t,p(0,a*s/2,0)),r(ui(i*.78,.06,14),e,p(0,a*(s/2+.07),0)),r(ui(i*.24,.12,8),_.b0,p(0,a*(s/2+.12),0));for(let a=0;a<4;a++)r(ui(i*(a%2?.66:.71),s/4,12),Xr,p(0,-s/2+(a+.5)*(s/4),0))}},Ym={plate(n,t){const e=q(1.1,1.8),i=q(.2,.8);n(C(e,.08,.8,.02),t,p(0,.06,-.35)),n(C(e,.08,.7,.02),t,p(0,.06+Math.sin(i)*.33,.05+Math.cos(i)*.33,-i))},crate(n,t,e){const i=q(.7,1.1),s=q(.6,.9);n(C(i,s,.8,.05),t,p(0,s/2,0)),n(C(i+.1,.1,.9,.03),e,p(0,s-.1,0)),n(C(i*.6,s*.4,.05,.01),Xr,p(0,s*.42,.41))},pipe(n,t,e){const i=q(.16,.26),s=q(1.6,2.6);n(h0(i,s,8),t,p(0,i,0,0,0,Zn));for(const o of[-1,1])n(ui(i*1.4,.1,8),e,p(o*(s/2-.05),i,0,0,0,Zn)),n(new pa(i*.8,8),Xr,p(o*(s/2+.01),i,0,0,o*Zn))},beam:(n,t)=>n(d2(q(1.8,3)),t,p(0,.35,0,0,Zn)),drum:(n,t)=>n(Jr(.48,1.15),t,on()<.5?p(0,.57,0):p(0,.48,0,Zn))},Km=1.45,u5=3.4,f5=1.9,Zm=11.5,h5=.32,Zu=[-22,24],ju=[-98,20],Ud=[[-14,-24,1.5,19],[-17,-36,1.8,24],[-9,-70,1.6,21],[13.5,-88,1.9,13],[-9.5,-101,1.7,16],[22,-101,1.7,17],[4,-113,1.7,9],[-19,-90,2,30],[-15,3,1.5,18]],jm=[[-10,-8,1.9,5,1.1,"#74402a"],[-13,-50,2.3,6,.3,"#4f443a"],[10,-30,1.6,4.5,.8,"#6b4c2a"],[13,-66,2,5,2.2,"#5a3123"],[-8,-84,2.2,6,1.3,"#5d5344"]],kl=(n,t,e,i,s,o)=>{const a=(Ce(n+.8,t)-Ce(n-.8,t))/1.6,c=(Ce(n,t+.8)-Ce(n,t-.8))/(2*.8);return p(n,Ce(n,t)-e,t,-Math.atan(c)+q(-1,1)*s,0,Math.atan(a)+q(-1,1)*s,o).multiply(p(0,0,0,0,i))},Ju=()=>Ve+$e([0,0,Math.PI/2])+q(-.4,.4);{const n=(i,s,o,r,a,c,l,u)=>{const f=Rn("tall",r,a);i[s]((h,d,v)=>f(h,d,v,u),c,l)},t=(i,s,o)=>{const r=on(),a=r<.5?C(q(.3,.7),q(.2,.45),q(.3,.6),.04):C(q(.5,1),.07,q(.4,.8),.02);Rn("tall",s,kl(i,s,-.08,q(0,6),.35,1))(a,o,null,Ce(i,s)+.7)};for(let i=Zu[0];i<Zu[1];i+=Km)for(let s=ju[0];s<ju[1];s+=Km){const o=i+q(-.5,.5),r=s+q(-.5,.5),a=He(o,r);if(a<1.2||a>Zm+1||on()<.12)continue;const c=Cc(o,r),l=C(q(1.1,2.3),q(.1,.24),q(.9,1.7),.04);Rn("tall",r,kl(o,r,-.03,Ju(),.13,1))(l,"#"+Ld($e(c.big),q(.42,.62)))}const e=[];for(let i=0;i<5e3;i++){const s=q(...Zu),o=q(...ju),r=He(s,o);if(r<f5||r>Zm||e.some(x=>Math.hypot(x[0]-s,x[1]-o)<u5)||jm.some(x=>Math.hypot(x[0]-s,x[1]-o)<x[3]*.62)||Rc(s*.17,o*.17+9)<h5&&r>3)continue;e.push([s,o]);const a=$c(s,o),c=Cc(s,o),l=$e(c.big),u=a<.4,f=Ce(s,o),h=$e(u?["slab","duct","truss","slab"]:Object.keys($m)),d=tt(.72,1.3,a)*q(.85,1.15)*(r<3?.8:1);n($m,h,s,o,kl(s,o,.3*d,Ju(),.16,d),l,$e([_.k1,_.k2,c.rust]),f+1.5);const v=2+(on()*3|0);for(let x=0;x<v+3;x++){const g=q(0,6.3),m=q(1.5,2.3),w=s+Math.cos(g)*m,S=o+Math.sin(g)*m;He(w,S)<1.1||(x<v?n(Ym,$e(Object.keys(Ym)),w,S,kl(w,S,.12,Ju(),.3,tt(.75,1.15,a)),on()<.22?c.rust:$e(c.big),_.k1,Ce(w,S)+1):t(w,S,$e(c.big)))}}for(const[i,s,o,r,a,c]of jm){const l=Rn("tall",s,p(i,Ce(i,s)+o*.6,s,0,a-Math.PI/2+0).multiply(p(0,0,0,0,0,Math.PI/2))),u=Ce(i,s)+o;l(rn([[0,-r/2-o*.45],[o*.6,-r/2-o*.32],[o,-r/2],[o,r/2],[o*.6,r/2+o*.32],[0,r/2+o*.45]],18),c,null,u);const f=(h,d,v,x)=>l(rn([[o*.98,-v],[o*d,-v],[o*d,v],[o*.98,v]],18),x,p(0,h,0),u);for(const h of[-.46,0,.46])f(h*r,1.06,.13,_.k2);for(const h of[-.23,.23])f(h*r,1.02,.05,_.k1);for(let h=0;h<18;h++)for(const d of[-.46,.46])l(new Q(.05,.08,.08,5,1),_.b0,p(0,d*r,0,0,(h+.5)*.349).multiply(p(0,0,o*1.07,Math.PI/2)));for(const h of[-1,1])l(new Q(o*.42,o*.46,.16,12),_.k2,p(0,h*(r/2+o*.38),0)),l(C(o*.7,.08,.12,.02),_.b0,p(0,h*(r/2+o*.38+.1),0));l(new Q(o*.26,o*.32,1,10),_.k2,p(o*1.15,r*.22,0,0,0,-Math.PI/2)),l(new Q(o*.38,o*.38,.14,10),_.k1,p(o*1.15+.5,r*.22,0,0,0,-Math.PI/2))}for(const[i,s,o,r]of Ud){const a=Ce(i,s)-1,c=Rn("tall",s,p(i,a,s));c(rn([[o*1.25,0],[o*1.25,1.6],[o,1.9],[o*.74,r],[o*.95,r+.1],[o*.95,r+1],[o*.6,r+1],[o*.55,r-2]],14),_.k2,null,a+7);for(let u=1;u<6;u++){const f=tt(o,o*.74,u/6)*1.06;c(new Q(f,f,.3,14),u%2?"#5a3123":_.k1,p(0,r*u/6,0))}const l=p(0,0,0,0,Ve+.5);for(const u of[-.24,.24])c(C(.07,r*.8,.07,.01),_.k3,l.clone().multiply(p(u,r*.5,o+.12)));for(let u=r*.12;u<r*.88;u+=.55)c(C(.46,.05,.05,.01),_.k3,l.clone().multiply(p(0,u,o+.12)))}}const Bi=new bb("#cfc0ab","#3d3128",2.1);_t.add(Bi);const Je=new Ab("#ffdcb4",3.5);Je.castShadow=!0;Je.shadow.mapSize.set(2048,2048);Object.assign(Je.shadow.camera,{left:-38,right:27,top:27,bottom:-27,near:1,far:80});Je.shadow.bias=-6e-4;Je.shadow.normalBias=.035;Je.shadow.radius=3;_t.add(Je,Je.target);const d5=new Xc({color:0,emissive:"#ffb04e",emissiveIntensity:2.4,roughness:1}),p5=[[-5.6,-.5],[-3.6,-13],[9.8,-21],[-7,-34],[-9.2,-49],[9.6,-56],[-4,-69.4],[9.6,-73]].map(([n,t])=>{const e=Ce(n,t)-.2,i=Lt([I(C(.5,.3,.5),_.k1,p(0,.1,0)),I(new Q(.06,.1,4,6),_.k1,p(0,2,0)),I(C(1,.09,.09,.02),_.k1,p(.45,3.95,0)),I(new Q(.06,.36,.32,8),_.b0,p(.9,3.75,0))]),s=new me(new Tn(.15,10,8),d5);return s.position.set(.9,3.55,0),i.add(s),i.position.set(n,e,t),i.rotation.y=Math.atan2(t-(t-0),-n)*0+(n>0?Math.PI:0),_t.add(i),ni(i),O(n+(n>0?-.9:.9),e+3.4,t)}),m5=[0,1].map(()=>{const n=new vo("#ffab5e",30,13,1.8);return _t.add(n),n}),Nd=new Le({transparent:!0,depthWrite:!1,blending:si,side:Pe,uniforms:{t:{value:0},k:{value:1}},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec2 u;varying vec3 w;uniform float t,k;void main(){float e=smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x);float s=.7+.3*sin(u.x*17.+w.z+t*.3)*sin(u.x*7.-t*.2);gl_FragColor=vec4(vec3(1.,.74,.44)*e*s*smoothstep(0.,.35,u.y)*smoothstep(1.,.6,u.y)*.13*k,1.);}"});for(const[n,t,e]of[[-3,-5,3],[1,-14,4],[6,-19,2.4],[-4,-33,2.6],[-5,-50,4],[3,-55,5],[5,-72,3.4]]){const i=new me(new gn(e,17),Nd);i.position.set(n-3,6.6,t-2.5),i.rotation.set(-.42,Ve,.5,"YXZ"),i.renderOrder=5,_t.add(i)}function g5(n){const t=[...p5].sort((e,i)=>e.distanceToSquared(n)-i.distanceToSquared(n));m5.forEach((e,i)=>{e.position.copy(t[i]);const s=t[i].distanceTo(n);e.intensity=22*Mt(20,10,s)*(.93+.07*Math.sin(L.time*13+i*4))*(L.mode==="sky"?1-Mt(4,9,L.cin)*.45:1)}),Je.target.position.copy(n).add(O(Qi[0]*3,0,Qi[1]*3)),Je.position.copy(Je.target.position).add(O(-17,25,-15))}const Fd=`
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
  return c;}`,Qr=4.4,v5=new k(-.12,.62,-1).normalize(),tn={t:{value:0},flow:{value:0},slit:{value:0},dusk:{value:0},glow:{value:.12},star:{value:1},fog:{value:ma.clone()}},_5=n=>`vec3(${n.toArray().map(t=>t.toFixed(5))})`,Q0=new me(new Tn(380,48,32),new Le({side:Gn,depthWrite:!1,uniforms:tn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float t,flow,slit,dusk,glow,star;uniform vec3 fog;${Fd}
 const vec3 SD=${_5(v5)};const float GAP=${Qr.toFixed(2)};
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
 }`}));Q0.renderOrder=-10;Q0.frustumCulled=!1;_t.add(Q0);const x5=O(9,.5,1.2);function x2(n,t){const e=new Ge,i=new Float32Array(n*3),s=new Float32Array(n*4),o=new Float32Array(n*3);e.setAttribute("position",new dn(i,3)),e.setAttribute("dat",new dn(s,4)),e.setAttribute("col",new dn(o,3));const r=new Le({transparent:!0,depthWrite:!1,blending:t?si:Jo,uniforms:{H:{value:900}},vertexShader:"attribute vec4 dat;attribute vec3 col;uniform float H;varying vec4 v;varying vec3 c;void main(){v=dat;c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=dat.x*H*projectionMatrix[1][1]*.5/-p.z;}",fragmentShader:t?"varying vec4 v;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c*a*a*v.y,1.);}":`varying vec4 v;varying vec3 c;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float q=n(p*5.+v.z*30.)*.6+n(p*11.+v.z*50.)*.4;float a=smoothstep(1.,.15,r+(q-.5)*.9);if(a*v.y<.003)discard;vec3 k=c*mix(.72,1.18,clamp(.5-p.x*.5-p.y*.9+(q-.5)*.5,0.,1.));gl_FragColor=vec4(k,a*v.y);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     }`}),a=new n2(e,r);a.frustumCulled=!1,a.renderOrder=t?8:6,_t.add(a);const c=[];return{m:r,emit(l){c.length>=n&&c.shift(),c.push({p:O(),v:O(),l:1,s0:.3,s1:1,a:.5,c:_.s,g:0,dr:1,sd:Math.random(),...l,t:0,cc:new Ct(l.c??_.s)})},up(l){for(let u=c.length-1;u>=0;u--){const f=c[u];if(f.t+=l,f.t>f.l){c.splice(u,1);continue}f.v.y-=f.g*l,f.v.multiplyScalar(Math.exp(-f.dr*l)),f.p.addScaledVector(f.v,l),!t&&L.wind&&f.p.addScaledVector(x5,L.wind*l*(.8+f.sd*.4)),t&&f.p.y<.04&&f.g&&(f.p.y=.04,f.v.y*=-.4)}for(let u=0;u<n;u++){const f=c[u];if(!f){s[u*4+1]=0,s[u*4]=0;continue}const h=f.t/f.l;i.set([f.p.x,f.p.y,f.p.z],u*3),s.set([tt(f.s0,f.s1,Math.sqrt(h)),f.a*Math.min(1,h*8)*(1-h)*(t?1:1-h*.3),f.sd,0],u*4),o.set([f.cc.r,f.cc.g,f.cc.b],u*3)}for(const u in e.attributes)e.attributes[u].needsUpdate=!0},L:c}}const Re=x2(340,!1),Yc=x2(260,!0),Mn=(n,t,e=1.5,i={})=>{for(let s=0;s<t;s++)Re.emit({p:n.clone().add(Ke(.2)),v:Ke(e).add(O(0,e*.5,0)),l:.6+Math.random()*.7,s0:.3,s1:1.7,a:.42,c:"#bba98d",dr:2.4,...i})},Pn=(n,t,e="#ffb65a",i=7)=>{for(let s=0;s<t;s++)Yc.emit({p:n.clone(),v:Ke(i).add(O(0,3,0)),l:.35+Math.random()*.5,s0:.2,s1:.05,a:3,c:e,g:16,dr:1.2})},Xn={t:{value:0},c:{value:O()},H:{value:900},k:{value:1},w:{value:0}};{const t=new Ge,e=new Float32Array(420*3);for(let s=0;s<420*3;s++)e[s]=Math.random()*30;t.setAttribute("position",new dn(e,3));const i=new n2(t,new Le({transparent:!0,depthWrite:!1,blending:si,uniforms:Xn,vertexShader:"uniform float t,H,w;uniform vec3 c;varying float a;void main(){vec3 q=position+vec3(sin(t*.4+position.y)*.8+t*.5+w*(.7+.6*fract(position.y*3.)),-t*.32,cos(t*.3+position.x)*.8);q=mod(q-c,30.)-15.+c;vec4 p=viewMatrix*vec4(q,1.);a=.35+.65*fract(position.x*7.);gl_Position=projectionMatrix*p;gl_PointSize=(.05+.06*fract(position.z*5.))*H*projectionMatrix[1][1]*.5/max(-p.z,9.);}",fragmentShader:"varying float a;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.8,.55)*a*k*.5*smoothstep(1.,.2,length(gl_PointCoord-.5)*2.),1.);}"}));i.frustumCulled=!1,i.renderOrder=7,_t.add(i)}function M2(n,t,e,i){const s=n.onBeforeCompile;return n.onBeforeCompile=(o,r)=>{s.call(n,o,r),o.uniforms.uGlow=t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;uniform float uGlow;`).replace("#include <opaque_fragment>",`{float g=uGlow*(${e});outgoingLight+=${i};}
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>s.toString()+e+i,n}const M5=[[0,1],[.66,.52],[1,.02],[.74,-.74],[0,-1],[-.74,-.74],[-1,.02],[-.66,.52]],Tr=([n,t,e,i,s=0],o)=>{const[r,a]=M5[(o+8)%8];return[s+r*t,n,a*(a>0?e:i)]};function ii(n,{from:t=0,to:e=8,cap:i=!0}={}){const s=[],o=(a,c,l)=>s.push(...a,...c,...l);for(let a=0;a+1<n.length;a++)for(let c=t;c<e;c++){const l=Tr(n[a],c),u=Tr(n[a],c+1),f=Tr(n[a+1],c+1),h=Tr(n[a+1],c);o(l,u,f),o(l,f,h)}if(i&&e-t===8)for(const[a,c]of[[n[0],!1],[n.at(-1),!0]]){const l=[a[4]??0,a[0],(a[2]+a[3])*.4];for(let u=0;u<8;u++){const f=Tr(a,u),h=Tr(a,u+1);c?o(l,f,h):o(l,h,f)}}const r=new Ge;return r.setAttribute("position",new Qt(s,3)),r.setAttribute("uv",new Qt(new Float32Array(s.length/3*2),2)),r}function cr(n,t,e=1.9){const i=n.attributes.position,s=n.attributes.color;for(let o=0;o<i.count;o++){const r=1+(e-1)*t(i.getX(o),i.getY(o),i.getZ(o));s.setXYZ(o,s.getX(o)*r,s.getY(o)*r*.97,s.getZ(o)*r*.92)}return n}const y2=[0,.35,-.02],Jm=(n,t,e)=>Math.abs(n)<.02&&e>0?1:0,S2=(n,t,e,i)=>{const s=(r,a,c)=>I(r,a,c?i.clone().multiply(c):i,0,.03),o=(r,a,c)=>cr(I(r,a,null,0,.03),c).applyMatrix4(i);return[o(ii([[0,.12,.14,.12],[.09,.19,.31,.18],[.2,.225,.415,.225]]),t,(r,a,c)=>Jm(r,a,c)*.7),s(ii([[.2,.228,.3,.228],[.36,.232,.3,.24]],{from:2,to:6}),n),s(ii([[.2,.19,.3,.2],[.36,.19,.3,.2]]),"#0d0b09"),o(ii([[.345,.25,.385,.25],[.385,.252,.375,.262],[.47,.215,.27,.25],[.565,.13,.1,.2],[.61,.035,-.02,.12]]),n,(r,a,c)=>Math.max(Jm(r,a,c)*.8,a<.39&&c>.1?.55:0)),s(C(.045,.07,.34,.015),e,p(0,.575,-.05,.33)),...[-1,1].flatMap(r=>[s(new Q(.062,.062,.05,8),e,p(r*.245,.35,-.02,0,0,Math.PI/2)),s(new Q(.026,.026,.04,6),_.k0,p(r*.275,.35,-.02,0,0,Math.PI/2)),s(new Q(.03,.036,.3,6),_.k0,p(r*.09,.2,-.24,.12))]),s(new Q(.075,.1,.16,7),_.k0,p(0,-.04,-.02))]},I0=n=>.435-(n-.18)*.22,w2=(n,t,e)=>{const i=e.clone().multiply(p(-0,-.35,.02)),s=(o,r,a,c)=>I(ii([[o,.243,I0(o)+a,.2],[r,.256,I0(r)+a,.2]],{from:-2,to:2}),c,i,0,.03);return[s(.18,.375,.012,n),s(.18,.205,.026,t),s(.36,.385,.026,t)]},y5=()=>[.25,.305].map(n=>ii([[n,.249,I0(n)+.018,.2],[n+.022,.25,I0(n+.022)+.018,.2]],{from:-1,to:1}).translate(-0,-.35,.02));function tu(n,t,e=new le){return[...S2(n,t,_.b0,e),...w2(_.k3,_.b0,e.clone().multiply(p(...y2)))]}const S5=()=>{const n={t:tn.t,lit:{value:1},off:{value:new rt}},t=new Le({side:Pe,uniforms:n,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float t,lit;uniform vec2 off;${Fd}
     void main(){vec2 u=vec2(p.x*3.4,(p.y-.275)*3.4);vec3 d=normalize(vec3(u*.62+off,-1.));
      vec3 c=galaxy(d,t,1.)*1.1+vec3(.015,.09,.42);float e=1.-smoothstep(.14,.215,abs(p.x));
      gl_FragColor=vec4(c*(.45+.75*e)*lit+vec3(.012,.01,.008),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`});return{o:new me(ii([[.195,.222,.4,.2],[.35,.236,.365,.2]],{from:-2,to:2}),t),u:n}};function eu({open:n=!1,broken:t=!1,color:e="#3f372f",dark:i="#28221c",trim:s=_.b0,m:o=$n({side:Pe}),eye:r}={}){const a=new ce,c=new ce,{o:l,u}=S5();r??(r=new Cn({color:new Ct("#ff9430").multiplyScalar(1.6),side:Pe})),a.add(Lt(S2(e,i,s,new le),o),l,c),c.position.set(...y2),c.add(Lt(w2(_.k3,s,new le),o));for(const d of y5())c.add(new me(d,r));const f=d=>{c.rotation.x=-1.32*d,l.visible=d>.01};f(n?1:0);const h=new cn;return h.position.set(0,.275,.39),a.add(h),a.userData.eye=h,t&&(c.rotation.set(-.5,.12,-.62),c.position.x-=.03,c.position.y+=.02,l.visible=!0,u.lit.value=.35,r.color.set("#0d0b09")),{g:a,lid:c,eye:r,m:o,u,spot:h,openTo:f,lit:d=>u.lit.value=d}}const ga="#74664f",Hi="#29221c",va="#483d31",Qm={from:-2,to:2},b2=n=>(t,e,i)=>Math.abs(t)<.02&&i>0?n:0,w5=(n,t,e=.7)=>(i,s,o)=>Math.max(s<n+.01||s>t-.01?e:0,b2(.6)(i,s,o)),_a=(n,t,e,i)=>cr(I(ii(n,e),t,null,0,.03),w5(n[0][0],n.at(-1)[0],i)),pc=(n,t)=>n.applyMatrix4(t),mc=(n,t,e,i=.02)=>I(new Gc(i),_.b1,p(n,t,e)),E2=(n,t,e)=>I(new Y0(new Ed(n.map(i=>O(...i))),8,t,5),e),b5=()=>[I(ii([[1,.15,.13,.13],[1.16,.21,.17,.17]]),Hi),I(ii([[1.12,.16,.13,.13],[1.4,.18,.15,.15]]),Hi),...[1.2,1.28,1.36].map((n,t)=>_a([[n-.045,.185+t*.012,.19+t*.015,.1],[n+.035,.2+t*.012,.2+t*.015,.1]],va,Qm,.5)),I(ii([[1.36,.19,.17,.16],[1.52,.3,.27,.21],[1.74,.37,.31,.25],[1.92,.3,.18,.22],[2,.15,.11,.13]]),va),_a([[1.44,.27,.27,.1],[1.6,.345,.36,.1],[1.76,.36,.35,.1],[1.88,.29,.23,.1]],ga,Qm),...[-1,1].flatMap(n=>[mc(n*.27,1.8,.17),mc(n*.27,1.6,.19),E2([[n*.12,1.42,.2],[n*.27,1.32,.12],[n*.25,1.4,-.14]],.024,_.b0)]),I(rn([[.13,1.96],[.23,2],[.25,2.1],[.2,2.1],[.13,2.02]],8),Hi),I(new nn(.205,.034,5,10),_.r1,p(0,1.13,0,Math.PI/2,0,0,O(1,.86,1))),I(C(.15,.13,.05,.02),_.b1,p(0,1.13,.19)),...[[.17,.13,.55],[-.17,.13,-.55],[.2,-.08,1.9],[-.2,-.08,-1.9]].flatMap(([n,t,e])=>{const i=p(n,1.1,t,0,e).multiply(p(0,0,.02,-.3));return[pc(I(C(.2,.24,.03,.012),ga,p(0,-.12,0),0,.03),i),pc(I(C(.15,.1,.03,.012),_.r1,p(0,-.28,0),0,.03),i),pc(mc(0,-.05,.02),i)]})],T2=n=>{const t=p(n*.4,1.9,0,0,0,n*-.32),e=(i,s,o,r)=>pc(cr(I(rn([[i,-r],[i*.96,0],[i*.68,i*.55],[.02,i*.78]],7),o,p(n*.05,s,0),0,.03),(a,c)=>c<s-r+.01?.8:0),t);return[e(.2,-.11,va,.06),e(.215,0,ga,.05),pc(mc(n*.05,.17,0,.035),t)]},d0=.54,E5=n=>[I(new Q(.075,.05,d0,6),Hi,p(0,-d0/2,0)),_a([[-.45,.075,.085,.06],[-.28,.1,.115,.08],[-.08,.105,.12,.09]],va,{},.5),I(new Q(.068,.068,.17,7),_.b0,p(0,-d0,0,0,0,Math.PI/2)),I(new Q(.02,.02,.34,5),_.b1,p(n*.1,-.3,-.05,.1))],T5=()=>[I(new Q(.05,.04,.5,6),Hi,p(0,-.25,0)),_a([[-.46,.075,.085,.075],[-.28,.105,.115,.11],[-.1,.1,.14,.08],[.07,.06,.15,.02]],ga,{},.6),I(new nn(.1,.018,4,8),_.b1,p(0,-.36,0,Math.PI/2)),cr(I(ii([[-.58,.1,.25,.13],[-.52,.105,.26,.13],[-.44,.08,.1,.09]]),Hi),b2(.8)),I(new Q(.045,.065,.12,7),_.b0,p(0,-.43,-.14,.7))],nu=()=>[I(new Q(.05,.055,1,6),Hi),_a([[-.3,.078,.078,.078],[.3,.07,.07,.07]],va,{},.5),I(new Q(.066,.066,.16,7),_.b0,p(0,.48,0))],Od=()=>[I(new Q(.042,.05,1,6),Hi),_a([[-.42,.1,.1,.1],[.1,.092,.092,.092],[.42,.066,.066,.066]],ga,{},.6),I(new Q(.076,.076,.07,7),_.b1,p(0,.38,0))],kd=()=>[I(C(.13,.13,.15,.03),Hi),cr(I(C(.14,.06,.13,.02),ga,p(0,.06,.01),0,.03),()=>.25),I(C(.05,.1,.06,.015),Hi,p(.07,-.02,.05))],A5=()=>[I(new Q(.17,.2,.2,9),_.k2,p(-.42,1.86,0,0,0,Math.PI/2)),I(new nn(.19,.035,5,10),_.b1,p(-.5,1.86,0,0,Math.PI/2)),...[0,1,2,3,4].map(n=>{const t=n*1.257;return mc(-.54,1.86+Math.cos(t)*.19,Math.sin(t)*.19,.032)}),I(C(.34,.06,.3,.02),_.r1,p(-.36,2.03,-.02,0,.1,.3),0,.03),I(C(.1,.34,.03,.01),_.r0,p(-.2,1.72,.32,-.2,-.45,.5),0,.03)],R5=()=>[I(rn([[.09,.1],[.17,.02],[.15,-.12],[.1,-.1]],6),va,p(-.42,1.86,0,0,.3,-1.1)),...[[-.62,1.52,.05,_.b1],[-.54,1.42,-.06,_.r1],[-.68,1.62,-.03,Hi]].map(([n,t,e,i])=>E2([[-.44,1.86,0],[(n-.5)/2,1.8,e],[n,t,e*2]],.016,i))],C5=1.2,t1=1.45,e1="#8d8272",P5="#a3957d",L5=O(0,1.5,0),I5=O(0,.68,0),A2=[-.06,.13,.32],R2={value:0},zd=n=>M2($n({side:Pe,roughness:.55,metalness:.25}),R2,`(${n})*(1.5+.18*uGlow)/max(uGlow,.01)`,"mix(vec3(.01,.2,.7),vec3(.05,.32,.98),smoothstep(1.5,2.1,g))*g*.42"),Bd=zd(A2.map((n,t)=>`step(${(n-.055).toFixed(3)},vLocal.y)*step(vLocal.y,${(n+.055).toFixed(3)})*step(.206,length(vLocal.xz))*step(length(vLocal.xz),.275)*smoothstep(${t}.,${t+1}.,uGlow)`).join("+")),D5=zd("smoothstep(1.2,1.5,vLocal.y)*.9*smoothstep(1.,2.,uGlow)"),U5=zd("1.25*smoothstep(2.,3.,uGlow)+.18*smoothstep(1.,2.,uGlow)*step(uGlow,2.6)"),an=new ce;an.scale.setScalar(C5);const Ps=(n,t,e,i,s,o=9)=>I(new Q(t,n,i-e,o),s,p(0,(e+i)/2,0)),C2=(n,t)=>cr(n,t,1.8);an.add(Lt([Ps(.17,.19,-.34,-.2,_.k1),Ps(.2,.2,-.2,.5,_.k0),...A2.map(n=>I(new nn(.222,.05,6,14),"#575047",p(0,n,0,Math.PI/2))),...[-.17,.035,.225,.42].map(n=>Ps(.225,.225,n-.03,n+.03,_.b0)),I(rn([[.19,.44],[.25,.52],[.25,.6],[.18,.7],[.13,.7],[.13,.5]],9),_.b1),C2(I(ii([[-.4,.07,.03,.05],[-.24,.11,.05,.1],[.3,.12,.05,.11],[.5,.07,.04,.06]]),_.r1,p(0,0,-.2),0,.03),(n,t,e)=>e<-.28?.5:0),I(C(.14,.07,.03,.01),_.b1,p(0,.2,-.32)),I(C(.14,.07,.03,.01),_.b1,p(0,-.1,-.315)),...[-1,1].map(n=>I(new Q(.035,.035,.66,6),_.b0,p(n*.17,.12,.17))),I(pn(.05,.3,7),_.k3,p(.12,-.32,-.2,-.9)),I(pn(.05,.24,7),_.k3,p(-.12,-.3,-.2,-.9)),...[-1,1].map(n=>I(new Q(.1,.1,.2,8),_.k3,p(n*.27,.46,0,Math.PI/2))),...[-1,1].map(n=>I(new Q(.05,.05,.25,6),_.b1,p(n*.27,.46,0,Math.PI/2)))],Bd));const P2=Lt([Ps(.115,.115,-.3,.74,_.k3),Ps(.135,.135,.68,.76,_.b1)],Bd),D0=Lt([Ps(.07,.07,-.78,.86,e1,7),Ps(.11,.11,-.84,-.74,_.b1),Ps(.12,.17,.78,.88,_.b0),Ps(.17,.17,.88,.94,_.b1),C2(I(rn([[.1,.9],[.19,.98],[.15,1.2],[0,1.56]],4),e1,p(0,0,0,0,0,0,O(1,1,.72)),0,.03),(n,t,e)=>Math.abs(n*e)<.002?.6:0),...[-1,1].map(n=>I(C(.07,.2,.05,.015),_.r1,p(n*.17,.95,0,0,0,n*.5)))],D5);an.add(P2,D0);const n1=(n,t,e,i)=>{const s=new ri(new oi(n.map(o=>new rt(...o))),{depth:t,bevelEnabled:!1}).translate(0,0,-t/2);return I(s,e,i,0,.02)};function L2(n,t){const e=new ce,i=.13+n*.05,s=(a,c)=>[a*i*t,c*n],o=[s(-.5,0),s(-1,.2),s(-1.15,.5),s(-.9,.8),s(.3,1),s(.35,.72),s(.6,.3),s(.55,0)],r=[s(-.4,-.04),s(-.62,.2),s(-.7,.5),s(-.4,.76),s(.1,.72),s(.45,.3),s(.45,-.04)];return e.add(Lt([n1(o,.022,P5)],U5)),e.add(Lt([n1(r,.07,_.k3),...[.22,.42,.6].map(a=>I(new Q(.03,.03,.09,6),_.b1,p(-.12*i*t,a*n,0,Math.PI/2))),I(C(.05,n*.42,.09,.012),_.r1,p(i*.2*t,n*.3,0,0,0,t*.05))],Bd)),e.position.set(t*.27,.46,0),an.add(e),e}const N5=L2(1.75,-1),F5=L2(.95,1);function I2(n,t){D0.position.y=n*t1,P2.position.y=n*t1*.45,N5.rotation.z=3.02*(1-t)-.05*t,F5.rotation.z=-3.02*(1-t)-.42*t}I2(0,0);const O5=1.14,k5=1.12,Sh=O(.42,1.84,0),gi=new ce;_t.add(gi);const Jt=new ce;Jt.scale.setScalar(O5);gi.add(Jt);const p0={value:0},cs=M2($n({side:Pe,roughness:.5,metalness:.3}),p0,"vLocal.y>.54?.12+exp(-pow((vLocal.y-1.6)/.42,2.)):.4","mix(vec3(.5,.035,.0),vec3(1.7,.62,.12),g)*pow(g,1.25)"),D2=Lt([...b5(),...T2(1)],cs);Jt.add(D2);const Pc=[],xa=[-1,1].map(n=>{const t=new ce,e=new ce;return t.position.set(n*.17,k5,0),e.position.y=-d0,e.add(Lt(T5(),cs)),t.add(Lt(E5(n),cs),e),Jt.add(t),Pc.push(e),t}),Gs=eu({open:!0,color:"#75664f",dark:"#3a3128",trim:_.b1,eye:new Cn({color:"#0d0b09"})}),mn=Gs.g,z5=Gs.u;mn.position.set(0,2.07,.02);Jt.add(mn);const U2=3,$s=new vo("#5c97ff",U2,5,1.7);_t.add($s);function B5(n){Gs.lit(n),$s.intensity=U2*n}const Kc=n=>{const t=Lt(n,cs);return t.up0=O(0,1,0),t},Qn=new ce,is=new ce;Qn.add(Lt(kd(),cs));is.add(Lt(kd(),cs));const N2=Kc(nu()),F2=Kc(Od());Jt.add(N2,F2,Qn);const ss={whole:new ce,torn:new ce,armed:new ce},Hd=Kc(nu()),Vd=Kc(Od()),O2=Kc(nu());ss.whole.add(Lt(T2(-1),cs),Hd,Vd,is);ss.torn.add(Lt(R5(),cs));ss.armed.add(Lt(A5(),cs),O2,an);Jt.add(ss.whole,ss.torn,ss.armed);ss.whole.visible=ss.torn.visible=!1;const M={p:O(0,0,4),v:O(),yaw:Math.PI+Ve,hp:4,st:"sleep",t:0,combo:0,rush:!1,inv:0,cool:0,walk:0,heat:0,power:1,burst:0,hits:new Set,head:0,lean:0,down:1},i1=.8,Os={from:-2,to:2},Hn=(n,t,e)=>{const i=n[0][0],s=n.at(-1)[0];return cr(I(ii(n,e),t,null,0,.04),(o,r,a)=>r<i+.01||r>s-.01?i1:Math.abs(o)<.02&&a>0?i1*.7:0)},Ma=(n,t,e,i,s,o)=>{const r=(c,l,u,f)=>I(new Tn(i*c,8,3,0,Math.PI*2,0,Math.PI/2),f,p(t,e-l,0,0,.2,-n*u,O(1,.85,1.12)));return[r(1,0,.38,s),r(1.12,i*.42,.38*.7,o),I(new nn(i*1.02,i*.07,4,12),_.b0,p(t,e,0,Math.PI/2,n*.38,0,O(1,1.12,1))),...[-.7,0,.7].map(c=>I(new Gc(i*.09),_.b1,p(t+n*Math.cos(c)*i*.86,e+i*.22,Math.sin(c)*i*1.02)))]},bo=(n,t,e,i=9)=>I(new Y0(new Ed(n.map(s=>O(...s))),i,t,5),e),iu=(n,t=.035)=>n.map(e=>I(new Gc(t),_.b1,p(...e))),wh=(n,t,e,i,s=.055)=>[...Array(i)].map((o,r)=>I(new nn(s,s*.32,4,6),_.k0,p(n,t-r*s*1.75,e,0,r%2*1.57))),k2=(n,t,e,i,s)=>{const o=[I(new Q(e*.9,e*.9,t,14),_.k0,p(n,0,0,0,0,Math.PI/2))];for(let r=0;r<i;r++){const a=r/i*Math.PI*2;o.push(I(C(t*1.04,e*.22,e*.3,.02),s,p(n,Math.cos(a)*e*.95,Math.sin(a)*e*.95,a)))}for(const r of[-1,1]){o.push(I(new Q(e*.68,e*.68,.05,12),_.k2,p(n+r*t*.5,0,0,0,0,Math.PI/2)),I(new nn(e*.66,.03,4,14),_.b0,p(n+r*(t*.5+.03),0,0,0,Math.PI/2)));for(let a=0;a<5;a++){const c=a/5*Math.PI*2;o.push(I(C(.05,e*.5,.09,.015),_.k3,p(n+r*(t*.5+.03),Math.cos(c)*e*.36,Math.sin(c)*e*.36,c)))}}return o},U0=(n,t,e,i)=>{const s=(r,a,c,l,u,f,h)=>I(new Q(a,r,c,7),h,p(l,u,f)),o=Lt([s(n*.82,n*.82,1,0,0,0,_.k0),s(n*1.25,n*1.1,.42,0,-.14,0,t),s(n*1.38,n*1.38,.06,0,-.34,0,_.b0),s(n*1.24,n*1.24,.06,0,.1,0,_.b0),s(n*.3,n*.3,.86,0,0,n*1.35,_.b1),s(n*.5,n*.5,.36,0,.18,n*1.35,_.k2),I(new Tn(n*e,7,5),_.k3,p(0,-.5,0))],i);return o.up0=O(0,1,0),o};function H5(n,t,e){const i=new ce,s=(r,a,c)=>I(r,a,c);i.add(Lt([s(new Q(.15*t,.12*t,.24*t,8),_.b0,p(0,0,-.03,Math.PI/2)),s(C(.36*t,.16*t,.18*t,.03),_.k2,p(0,0,.1*t)),s(new Q(.17*t,.17*t,.05*t,8),_.k0,p(0,0,-.13*t,Math.PI/2)),s(C(.07*t,.09*t,.26*t,.02),_.k3,p(0,-.12*t,.22*t,.3))],n));const o=[-1,1].map(r=>{const a=new ce;return a.position.set(r*.13*t,0,.1*t),a.add(Lt([s(new Q(.075*t,.075*t,.2*t,7),_.b0,p(0,0,0)),s(C(.09*t,.16*t,.32*t,.025),e,p(r*.07*t,0,.14*t,0,r*.42)),s(C(.075*t,.13*t,.32*t,.025),_.k3,p(r*.07*t,0,.38*t,0,-r*.4)),s(new Hc(.055*t,.15*t,4),"#8d8272",p(r*-.02*t,0,.57*t,Math.PI/2,0,r*.5))],n)),i.add(a),a});return{cl:i,jaws:o}}const Yo=Math.PI/2,bh="#7d432a",Qu="#675543",z2="#241f1a",V5={wheel:()=>k2(0,1,.46,13,_.k3),body:()=>[...[-1,1].flatMap(n=>[I(C(.1,.78,.3,.03),_.k2,p(n*.62,.74,-.02,.05)),I(new Q(.13,.13,.12,8),_.b0,p(n*.66,.46,0,0,0,Yo))]),...[-.95,-.45,.05,.55].map(n=>I(C(1.16,.06,.32,.02),bh,p(0,.46+Math.cos(n)*.62,Math.sin(n)*.62,n))),Hn([[.98,.42,.36,.42],[1.5,.62,.48,.52],[1.98,.76,.42,.56]],z2),Hn([[1.02,.47,.44,.4],[1.3,.58,.56,.46]],_.k2,Os),Hn([[1.62,.72,.68,.5],[2.04,.84,.5,.56]],Qu,Os),Hn([[1.95,.8,.46,.62],[2.08,.62,.36,.5]],_.k3),I(C(1.02,.12,.88,.04),_.b0,p(0,.98,0)),I(C(.62,.05,.1,.02),_.b0,p(0,1.33,.55)),I(C(.7,.05,.1,.02),_.b0,p(0,1.62,.6)),...[-.24,.24].map(n=>I(C(.05,.3,.1,.015),_.k3,p(n,1.47,.55,0,n>0?.5:-.5))),...Ma(-1,-.84,1.86,.36,Qu,_.k2),...Ma(1,.84,1.86,.36,Qu,_.k2),I(new Q(.29,.29,1.12,10),bh,p(0,1.72,-.66,0,0,Yo)),...[-.4,0,.4].map(n=>I(new Q(.315,.315,.07,10),_.k0,p(n,1.72,-.66,0,0,Yo))),...[-.58,.58].map(n=>I(new Q(.2,.2,.08,8),_.b0,p(n,1.72,-.66,0,0,Yo))),I(pn(.12,.95,8),_.k1,p(.4,2.36,-.66,-.12)),I(pn(.085,.6,7),_.k1,p(.12,2.2,-.68,-.12)),I(new Hc(.2,.14,8),_.k3,p(.4,2.92,-.73,-.12)),bo([[-.5,1.6,-.7],[-.86,1.4,-.5],[-.72,1.2,0],[-.45,1.1,.25]],.05,_.k0),bo([[.5,1.6,-.7],[.84,1.45,-.45],[.66,1.15,-.05],[.42,1.05,.2]],.04,_.b0),...iu([[-.5,1.75,.42],[.5,1.75,.42],[-.34,1.1,.37],[.34,1.1,.37],[-.2,1.9,.52],[.2,1.9,.52]]),...wh(-.48,.92,.36,4),I(new nn(.09,.028,4,7,4.2),_.k3,p(-.48,.52,.36,0,0,2.6))]},G5={wheel:()=>[-1,1].flatMap(n=>k2(n*.52,.42,.52,11,_.k2)),body:()=>[...[-1,1].flatMap(n=>[...[-.85,-.3,.25,.8].map(t=>I(C(.56,.08,.38,.02),bh,p(n*.54,.46+Math.cos(t)*.68,Math.sin(t)*.68,t))),I(C(.1,.6,.5,.03),_.k1,p(n*.24,.78,0)),I(new Q(.17,.17,.1,8),_.b0,p(n*.78,.46,0,0,0,Yo)),I(pn(.17,1.9,9),_.k1,p(n*.72,2.95,-.86,-.1,0,-n*.13)),I(new Q(.27,.19,.24,9),_.k3,p(n*.84,3.9,-.96,-.1,0,-n*.13)),I(new Q(.21,.21,.1,9),_.b0,p(n*.7,2.75,-.84,-.1,0,-n*.13)),...Ma(n,n*.98,1.98,.54,_.r1,_.r0),I(C(.14,.62,.62,.05),_.r0,p(n*.46,2.32,.36,.1,n*.25,n*.12)),I(C(.17,.08,.66,.03),_.b0,p(n*.43,2.63,.38,.1,n*.25,n*.12)),bo([[n*.5,1.4,-.7],[n*.98,1.2,-.4],[n*.86,1.1,.2],[n*.5,1.2,.5]],.075,_.k0)]),Hn([[.92,.52,.5,.6],[1.35,.78,.72,.82],[1.95,.88,.7,.98],[2.4,.66,.3,.9]],z2),Hn([[.98,.58,.6,.5],[1.25,.76,.8,.6]],_.r0,Os),Hn([[1.72,.9,.9,.7],[2.14,.84,.66,.7]],_.r1,Os),I(C(1.3,.16,1.16,.05),_.b0,p(0,.96,-.02)),I(C(.92,.07,.14,.02),_.b0,p(0,1.3,.75)),I(C(1.02,.07,.14,.02),_.b0,p(0,1.7,.8)),...[-.36,.36].map(n=>I(C(.07,.42,.14,.02),_.k3,p(n,1.5,.7,0,n>0?.5:-.5))),...iu([[-.62,1.85,.52],[.62,1.85,.52],[-.3,1.95,.72],[.3,1.95,.72],[-.44,1.1,.5],[.44,1.1,.5]],.05),...W5(),...wh(-.62,.92,.5,5,.07),...wh(.56,.92,.52,3,.07)]};function W5(){const n=[I(C(1.24,.12,.84,.03),_.k3,p(0,1.62,-1.08))];for(const e of[2.2,2.78]){for(const i of[-.68,-1.5])n.push(I(C(1.3,.08,.06,.02),e>2.5?_.b0:_.k3,p(0,e,i)));for(const i of[-.63,.63])n.push(I(C(.06,.08,.86,.02),e>2.5?_.b0:_.k3,p(i,e,-1.09)))}for(let e=0;e<5;e++)if(n.push(I(new ve(.05,1.2,.05),_.k2,p(-.6+e*.3,2.2,-1.5))),e<3)for(const i of[-.63,.63])n.push(I(new ve(.05,1.2,.05),_.k2,p(i,2.2,-.7-e*.38)));const t=["#8d7b62","#7c6a53","#6b5a45"];return[[-.32,2.35,-1.15,.5,.6,.5],[.3,2.5,-1.05,-.7,2.4,.4],[.02,2.75,-1.22,.9,-.5,-.5]].forEach(([e,i,s,o,r,a],c)=>n.push(...tu(t[c],_.k1,p(e,i,s,o,r,a,1.05)))),[[.1,2.1,-1.1,1.2,.3],[-.35,2.7,-1.2,.5,-.6],[.42,2.8,-1.3,-.4,.5],[.2,3,-.95,.2,-.9]].forEach(([e,i,s,o,r],a)=>n.push(I(new Q(.06,.08,1,6),t[a%3],p(e,i,s,o,0,r)),I(C(.2,.15,.2,.03),_.b0,p(e,i,s,o,0,r).multiply(p(0,.5,0))))),n}const X5=n=>n?[...[0,1,2].map(t=>[.62-t*.05,.05,0,1.6-t*.1,.8,0]),...[-.72,.72].map(t=>[.3,.09,t*1.14,3.98,-.98,-Yo]),[.9,.07,0,2.43,-.3,-1.2]]:[...[0,1].map(t=>[.4,.05,0,1.53-t*.1,.59,0]),...[-.2,.2].flatMap(t=>[0,1].map(e=>[.24,.055,t,2-e*.035,-.6-e*.12,-Yo+.2-e*.5]))],q5=[{color:"#6f5d49",dark:"#3b3128",size:1.55,at:[0,2.62,.12]},{color:_.r2,dark:"#2a1a13",size:1.45,at:[0,2.42,.5]}],vn=[];function Vo(n,t,e={}){const i=e.big?1.45:1,s=e.big?G5:V5,o=$n({side:Pe,dust:.2,edge:"#ff6a24"}),r=new Cn({color:"#ff9a35",side:Pe}),a=new ce,c=new ce,l=new ce;a.add(c,l),l.position.y=.46,l.add(Lt(s.wheel(),o)),c.add(Lt(s.body(),o));for(const[S,y,z,P,D,F]of X5(e.big)){const A=new me(new gn(S,y),r);A.position.set(z,P,D),A.rotation.x=F,c.add(A)}const u=new ce,{color:f,dark:h,size:d,at:v}=q5[e.big?1:0],x=eu({color:f,dark:h,m:o,eye:r});u.position.set(...v),x.g.scale.setScalar(d),x.g.position.y=-.3*d,u.add(x.g),c.add(u);const g=[-1,1].map(S=>{const y=U0(e.big?.15:.1,e.big?_.r0:_.k2,1.6,o),z=U0(e.big?.17:.095,e.big?_.r1:_.k3,1.45,o),{cl:P,jaws:D}=H5(o,e.big?1.35:1.05,e.big?_.r1:_.k2);return c.add(y,z,P),{s:S,a:y,f:z,cl:P,jaws:D,h:O(S*.95,1.1,.5)}});a.scale.setScalar(i),a.position.set(n,0,t),_t.add(a);const m=new me(new Wc(.1,1,28,1,-.6,1.2),new Cn({color:"#ffa23c",transparent:!0,opacity:0,depthWrite:!1,blending:si}));m.rotation.x=-Math.PI/2,m.position.y=.06,_t.add(m);const w={g:a,b:c,h:u,rg:l,arms:g,m:o,mg:r,mark:m,k:i,big:!!e.big,p:O(n,0,t),home:O(n,0,t),v:O(),yaw:q(0,6),hp:e.hp??(e.big?8:3),max:e.hp??(e.big?8:3),st:e.sleep?"sleep":"idle",t:0,flash:0,drop:e.drop,grp:e.grp||0,rise:e.sleep?0:1,alive:!0,grip:null,tint:new Ct("#ff9430")};return vn.push(w),w}let de,ts,zl=!1,Fi,B2,Wa,Xa;const H2=[],V2=.4;function Zc(){if(de)return;try{de=new(window.AudioContext||window.webkitAudioContext)}catch{return}ts=de.createGain(),ts.gain.value=.55,ts.connect(de.destination);const n=de.createBuffer(1,de.sampleRate*3,de.sampleRate),t=n.getChannelData(0);let e=0;for(let o=0;o<t.length;o++)e=e*.985+(Math.random()*2-1)*.015,t[o]=e*7;Zc.n=n,Fi=de.createGain(),Fi.gain.value=0,Fi.connect(ts);const i=de.createBufferSource();i.buffer=n,i.loop=!0;const s=de.createBiquadFilter();s.type="lowpass",s.frequency.value=320,i.connect(s).connect(Fi),i.start(),B2=s;for(const o of[41,61.7,82.6]){const r=de.createOscillator(),a=de.createGain();r.type="triangle",r.frequency.value=o,a.gain.value=.1,r.connect(a).connect(Fi),r.start(),H2.push(r)}Fi.gain.linearRampToValueAtTime(V2,de.currentTime+4)}function Kt(n,t,e=.2,i="sine",s=n,o=0){if(!de)return;const r=de.currentTime+o,a=de.createOscillator(),c=de.createGain();a.type=i,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(Math.max(20,s),r+t),c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(e,r+.006),c.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(c).connect(ts),a.start(r),a.stop(r+t+.05)}function ze(n,t,e,i=1){if(!de)return;const s=de.currentTime,o=de.createBufferSource(),r=de.createBiquadFilter(),a=de.createGain();o.buffer=Zc.n,r.type="bandpass",r.frequency.value=e,r.Q.value=i,a.gain.setValueAtTime(t,s),a.gain.exponentialRampToValueAtTime(1e-4,s+n),o.connect(r).connect(a).connect(ts),o.start(s,Math.random()*2),o.stop(s+n)}function Eh(n,t){if(!de)return;const e=de.currentTime,i=Fi.gain.value;Fi.gain.cancelScheduledValues(e),Fi.gain.setValueAtTime(i,e),Fi.gain.linearRampToValueAtTime(V2*n,e+t)}function $5(n){if(!de)return;const t=de.currentTime,e=(i,s)=>{const o=i.value;i.cancelScheduledValues(t),i.setValueAtTime(o,t),i.linearRampToValueAtTime(s,t+n)};e(Fi.gain,0),e(B2.frequency,50);for(const i of H2)e(i.detune,-1400);[0,.16,.38,.68].forEach((i,s)=>Kt(78-s*9,.3,.3-s*.05,"triangle",34,i*n))}function G2(n,t){if(!de)return;const e=de.currentTime,i=de.createBufferSource(),s=de.createBiquadFilter(),o=de.createGain();i.buffer=Zc.n,i.loop=!0,s.type="bandpass",s.frequency.setValueAtTime(1500,e),s.frequency.linearRampToValueAtTime(3200,e+n),o.gain.setValueAtTime(t,e),o.gain.setValueAtTime(t,e+n),o.gain.linearRampToValueAtTime(0,e+n+.05),i.connect(s).connect(o).connect(ts),i.start(e),i.stop(e+n+.1)}function Gd(n,t){if(!de)return;if(!Wa){if(n<=0)return;const i=de.createBufferSource();i.buffer=Zc.n,i.loop=!0,Xa=de.createBiquadFilter(),Xa.type="bandpass",Xa.Q.value=.9,Wa=de.createGain(),Wa.gain.value=0,i.connect(Xa).connect(Wa).connect(ts),i.start()}const e=.5+.3*Math.sin(t*.9)+.2*Math.sin(t*2.3);Wa.gain.setTargetAtTime(n*(.6+.5*e),de.currentTime,.2),Xa.frequency.setTargetAtTime(220+n*260+e*160,de.currentTime,.3)}const un=(n=1)=>{for(const[t,e]of[[1,.16],[2.76,.1],[5.4,.06],[8.9,.03]])Kt(210*t*n*(.96+Math.random()*.08),.35/Math.sqrt(t),e,"triangle");ze(.12,2,1800)},Ao=(n=1)=>{Kt(105,.16+.1*n,.42*n,"sine",34),Kt(58,.1,.16*n,"triangle",30),ze(.09,3*n,170,.6)},W2=(n=1)=>{ze(.32,3.2*n,520,.5),ze(.2,1.6*n,2100,.8),Kt(130,.24,.16*n,"sawtooth",45)},Y5=()=>{ze(.85,3,2600,.6),ze(.6,2.4,900,.6),Kt(880,.5,.05,"triangle",420)},K5=n=>{Kt(180,.7,.12,"sine",700+n*160),Kt(362,.7,.05,"triangle",1400+n*320),Kt(98+n*14,.7,.3,"sine",60,.62)},Z5=n=>[1,1.5,2].slice(0,n).forEach((t,e)=>Kt(880*t,.4,.05,"sine",870*t,e*.02)),j5=(n=0)=>[523,659,784,988,1175].forEach((t,e)=>Kt(t*(1+n*.122),1.8,.1,"sine",t*(1+n*.122),e*.09));let tf=0,Bl=0;const J5=(n,t=1)=>{if(tf-=n,tf>0)return;const e=[[220,277,330,415],[185,277,330,440],[147,220,277,370],[165,247,330,415]][Math.floor(Bl/8)%4];Bl%8==0&&e.forEach(i=>{Kt(i/2,5.4,.07*t,"triangle"),Kt(i,5.4,.035*t)}),Kt(e[[0,2,3,1,2,3,1,2][Bl%8]]*2,2.4,.075*t),Bl++,tf=.62};ye("mute").onclick=()=>{zl=!zl,ts&&(ts.gain.value=zl?0:.55),ye("mute").textContent=zl?"소리 켜기":"소리 끄기",ye("mute").blur()};const Q5={move:'<span class="wasd"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span>',attack:'<kbd class="mouse"></kbd><kbd>J</kbd>',mash:'<kbd class="mouse mash"></kbd><kbd class="mash">J</kbd>',dash:'<kbd class="space"></kbd>'},tE={move:"stick",attack:"bA",mash:"bA",dash:"bD"},s1={};function ta(n,t=5){if(!s1[n]){if(s1[n]=!0,document.body.classList.contains("touch")){const e=ye(tE[n]);e.classList.add("hint"),To(t,()=>e.classList.remove("hint"));return}ye("guide").innerHTML=Q5[n],ye("guide").classList.remove("off"),L.guideT=t}}function jc(){L.guideT=0,ye("guide").classList.add("off")}const Jc=()=>{[...ye("hp").children].forEach((n,t)=>n.classList.toggle("x",t>=M.hp)),[...ye("sh").children].forEach((n,t)=>n.classList.toggle("on",t<L.got))};function eE(n){L.guideT>0&&(L.guideT-=n)<=0&&jc()}const nE=new Xc({color:"#2f6fe8",emissive:"#1a55ff",emissiveIntensity:1.15,flatShading:!0,roughness:.25}),iE=(()=>{const n=new oi;for(let e=0;e<8;e++){const i=e%2?.15:.46,s=e*Math.PI/4;e?n.lineTo(Math.sin(s)*i,Math.cos(s)*i):n.moveTo(0,i)}const t=new ri(n,{depth:.04,bevelEnabled:!0,bevelSize:.05,bevelThickness:.07,bevelSegments:1});return t.translate(0,0,-.02),t})(),Ko=[],sE=new Le({transparent:!0,depthWrite:!1,blending:si,uniforms:{t:tn.t},vertexShader:"varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t;void main(){float r=length(u)*2.;float a=smoothstep(1.,0.,r);float w=smoothstep(.05,0.,abs(r-fract(t*.35)))*(1.-r);gl_FragColor=vec4(vec3(.12,.32,.95)*(a*a*.5+w*.6),1.);}"});function X2(n,t,e=1.15){const i=new ce,s=new me(iE,nE);s.position.y=e,i.add(s);const o=new me(new gn(4.6,4.6),sE);o.rotation.x=-Math.PI/2,o.position.y=.07,o.renderOrder=4,i.add(o);const r=new vo("#4b8cff",9,8,1.6);r.position.y=1.2,i.add(r),i.position.set(n,0,t),_t.add(i);const a={g:i,m:s,p:O(n,0,t),t:0};return Ko.push(a),a}function oE(n){for(const t of Ko)t.t+=n,t.m.rotation.y+=n*1.6,t.m.position.y=1.2+Math.sin(L.time*2)*.12+Math.max(0,.6-t.t)*3,L.mode==="play"&&t.t>.4&&M.p.distanceTo(t.p)<1.5&&M.st!=="dead"&&(t.dead=!0,_t.remove(t.g),L.got=Math.min(3,L.got+1),M.hp=Math.min(4,M.hp+1),Jc(),j5(L.got),Pn(M.p.clone().setY(2.6),30,"#5b9bff",5),L.cp=M.p.clone());for(let t=Ko.length-1;t>=0;t--)Ko[t].dead&&Ko.splice(t,1)}const rE=.5,Hl=.95,Lc=(n,t)=>n?n.clone().multiply(t):t;function Wd(n,t,e,i=_.k3){for(const s of[-.26,.26])n(C(.08,e,.08,.01),i,Lc(t,p(s,e/2,0)));for(let s=.3;s<e;s+=rE)n(new ve(.5,.05,.05),i,Lc(t,p(0,s,0)))}function ya(n,t,e,i=_.k3){e.forEach(([s,o,r],a)=>{n(new Q(.04,.05,Hl,5),i,Lc(t,p(s,o+Hl/2,r)));const c=e[a+1];if(c)for(const[l,u]of[[Hl,.05],[Hl*.5,.03]])n(Et([s,o+l,r],[c[0],c[1]+l,c[2]],u,5),i,t)})}const aE=(n,t,e,i=0,s=Math.PI*2)=>[...Array(e+1)].map((o,r)=>{const a=i+(s-i)*r/e;return[Math.sin(a)*n,t,Math.cos(a)*n]}),q2=(n=.07)=>new Q(n*.75,n,n*1.2,6,1);function sr(n,t,e,i,s,o=.07,r=_.b0){for(let a=0;a<s;a++){const c=s>1?a/(s-1):0;n(q2(o),r,Lc(t,p(e[0]+(i[0]-e[0])*c,e[1]+(i[1]-e[1])*c,e[2],Math.PI/2)))}}function Xd(n,t,e,i,s,o=.08,r=_.b0){for(let a=0;a<s;a++)n(q2(o),r,Lc(t,p(0,i,0,0,a*6.283/s).multiply(p(0,0,e,Math.PI/2))))}const $2=(n,t,e)=>{const i=new oi;i.moveTo(0,0),i.lineTo(n,0),i.lineTo(0,t);const s=new ri(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},o1=4.6,An=8.6,qr="#5c2a1e",ec="#4b4138",Ls="#241d19";function qd(n,t=0){const e=[];return n((i,s,o,r=t)=>e.push(I(i,s,o,r))),Lt(e)}const cE=()=>qd(n=>{for(const t of[-1,1]){const e=t*o1;n(C(1.7,.5,2.3,.08),Ls,p(e,.2,0)),n(C(1.35,.5,2,.08),ec,p(e,.62,0));for(const i of[-.62,.62])n(C(.92,An,.42,.06),ec,p(e,An/2,i),2);n(C(.6,An,.9,.04),Ls,p(e+t*.1,An/2,0),2),n(C(.16,7.4,.5,.03),_.b0,p(e-t*.5,4.4,0));for(const i of[1.6,3.2,6.4])n(C(1.08,.26,1.84,.04),qr,p(e,i,0)),sr(n,null,[e-.36,i,.94],[e+.36,i,.94],3,.06);for(const i of[-.7,.7])n($2(1.5,1.5,.16),qr,p(e-t*.45,An-.5,i,Math.PI,t>0?Math.PI:0));n(pn(.17,6,8),_.b0,p(e+t*.72,4.6,.35)),n(C(.5,.9,.5,.05),Ls,p(e+t*.72,2,.35))}n(C(10.9,1.05,1.5,.08),qr,p(0,An,0));for(const t of[-.55,.55])n(C(11.2,.18,2.1,.04),ec,p(0,An+t,0));for(let t=-4;t<=4;t++)n(C(.16,.95,1.9,.03),qr,p(t*1.22,An,0));sr(n,null,[-4.9,An+.55,1.05],[4.9,An+.55,1.05],9,.06);for(const t of[-1.9,1.9])n(new Q(.72,.78,1.5,12),ec,p(t,An+1.35,0)),n(new Q(.86,.86,.2,12),_.b0,p(t,An+.75,0)),n(new Q(.5,.86,.35,12),Ls,p(t,An+2.2,0));n(Et([-1.9,An+1.7,.2],[1.9,An+1.7,.2],.16,8),_.b0),Wd(n,p(o1+.05,.9,.98),An-.7,_.k3),ya(n,p(0,An+.64,0),[[3.1,0,.9],[5.4,0,.9],[5.4,0,-.9],[3.1,0,-.9]])}),lE=()=>qd(n=>{n(C(7.6,.95,2.3,.1),ec,p(0,.75,0)),n(C(7.75,.34,2.7,.06),"#8b6a35",p(0,.17,0)),n(C(7.2,.2,1.9,.05),qr,p(0,1.28,0));for(let t=-4;t<=4;t++)n(C(.18,.72,2.5,.04),qr,p(t*.86,.74,0));sr(n,null,[-3.4,.19,1.36],[3.4,.19,1.36],9,.07,Ls);for(const t of[-1,1])n(C(.5,.8,.9,.05),Ls,p(t*3.85,.75,0)),n(pn(.4,4.2,12),"#8f7040",p(t*1.9,3.2,0)),n(new Q(.62,.78,.4,12),Ls,p(t*1.9,1.5,0))}),uE=()=>{const n=qd(t=>{t(C(7.9,.06,2.9,.02),Ls,p(0,.03,0)),t(C(7.2,.06,2.4,.02),"#6e4d28",p(0,.06,0));for(let e=-3;e<=3;e++)t(C(.34,.03,2.2,.01),Ls,p(e,.095,0,0,.5))});return n.castShadow=!1,n},fE=1.35,ea=[],hE=$n({side:Pe});function dE(n,t,e=1,i=O()){for(let o=0;o<t;o++){const r=Lt([I($e([()=>C(q(.2,.5),q(.12,.35),q(.2,.5),.03),()=>pn(q(.07,.14),q(.4,.8),6),()=>C(q(.3,.7),.05,q(.3,.5),.015)])(),$e([_.k2,_.k3,_.r1,_.b0]))]);r.position.copy(n).add(Ke(.5)),r.position.y+=1,_t.add(r),ea.push({m:r,v:Ke(5*e).add(O(0,5,0)).addScaledVector(i,11),w:Ke(9),t:0,r:.12})}const s=Lt(tu("#3a322a",_.k0),hE);s.geometry.translate(0,-.3,0),s.position.copy(n).add(O(0,2.5*e,0)),s.scale.setScalar(e*fE),_t.add(s),ea.push({m:s,v:Ke(3).add(O(0,6,0)).addScaledVector(i,9),w:Ke(6),t:0,r:.3,keep:!0})}function pE(n,t,e){for(let i=0;i<t;i++){const s=Lt([I($e([()=>C(q(.12,.26),.05,q(.1,.2),.015),()=>pn(q(.04,.07),q(.2,.35),6),()=>C(.13,.13,.13,.03)])(),$e([_.b1,_.k3,_.r1]))]);s.position.copy(n).add(Ke(.3)),_t.add(s);const o=Ke(3).addScaledVector(e,q(3,8));o.y=q(3,7),ea.push({m:s,v:o,w:Ke(14),t:4,r:.07})}}function mE(n){for(let t=ea.length-1;t>=0;t--){const e=ea[t];e.t+=n,e.v.y-=22*n,e.m.position.addScaledVector(e.v,n);const i=Math.exp(-(e.m.position.y<=e.r+.02?5:0)*n);e.m.rotation.x+=e.w.x*n,e.m.rotation.y+=e.w.y*n,e.m.rotation.z+=e.w.z*n,e.m.position.y<e.r&&(e.m.position.y=e.r,e.v.y*=-.35,e.v.x*=.7,e.v.z*=.7,e.w.multiplyScalar(.6)),e.v.x*=i,e.v.z*=i,e.w.multiplyScalar(i),e.t>7&&!e.keep&&(e.m.position.y-=n*.5+.02,e.r=-9,e.t>8.5&&(_t.remove(e.m),e.m.geometry.dispose(),ea.splice(t,1)))}}const $d=420,gE=.05,Yd=new Ge;Yd.setAttribute("position",new Qt([-.5,0,0,.2,-.5,0,.5,0,0,.2,.5,0],3));Yd.setIndex([0,1,2,0,2,3]);const Ts=new Gi(Yd,new Cn({transparent:!0,depthWrite:!1,side:Pe,blending:si,fog:!1}),$d);Ts.frustumCulled=!1;Ts.renderOrder=9;_t.add(Ts);const ws=[],r1=new le,Vl=O(),ef=O(),Gl=O(),Y2=new Ct;for(let n=0;n<$d;n++)Ts.setColorAt(n,Y2.set("#000"));function Qc(n){ws.length>=$d&&ws.shift(),ws.push({g:0,dr:3,w:.07,l:.2,b:1.6,c:"#ffe0b0",...n,t:0})}function or(n,t,e,{sp:i=20,spread:s=.45,c:o="#ffe0b0",...r}={}){for(let a=0;a<e;a++){const c=t.clone().add(O((Math.random()-.5)*2,Math.random()*1.1-.15,(Math.random()-.5)*2).multiplyScalar(s)).normalize().multiplyScalar(i*(.35+Math.random()*.85));Qc({p:n.clone(),v:c,l:.1+Math.random()*.2,g:26,c:Array.isArray(o)?o[Math.random()*o.length|0]:o,...r})}}function vE(n){for(let t=ws.length-1;t>=0;t--)(ws[t].t+=n)>ws[t].l&&ws.splice(t,1);ws.forEach((t,e)=>{t.v.y-=t.g*n,t.v.multiplyScalar(Math.exp(-t.dr*n)),t.p.addScaledVector(t.v,n),t.g&&t.p.y<.05&&(t.p.y=.05,t.v.y*=-.4);const i=1-t.t/t.l,s=t.v.length()||.001;Vl.copy(t.v).divideScalar(s),Gl.copy(ae.position).sub(t.p).normalize(),ef.crossVectors(Gl,Vl).normalize(),Gl.crossVectors(Vl,ef),r1.makeBasis(Vl.multiplyScalar(t.len??.08+s*gE),ef.multiplyScalar(t.w*i),Gl).setPosition(t.p),Ts.setMatrixAt(e,r1),Ts.setColorAt(e,Y2.set(t.c).multiplyScalar(t.b*Math.min(1,i*2)))}),Ts.count=ws.length,Ts.instanceMatrix.needsUpdate=!0,Ts.instanceColor.needsUpdate=!0}const K2=14,su={in:[1,.62,.2],out:[.85,.1,.01]},Kd={in:[.4,.68,1.1],out:[.02,.09,.8]},_E=new Wc(.2,1,72,1),Z2=[...Array(K2)].map(()=>{const n={k:{value:0},w:{value:.3},sd:{value:0},cut:{value:-2},a:{value:O()},b:{value:O()}},t=new me(_E,new Le({transparent:!0,depthWrite:!1,side:Pe,blending:si,uniforms:n,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float k,w,sd,cut;uniform vec3 a,b;float h(float x){return fract(sin(x*127.1+sd)*43758.5);}
       void main(){float r=length(p),an=atan(p.x,p.y);if(p.y/r<cut)discard;
        float s=an*7.,i=floor(s),f=fract(s),jag=mix(h(i),h(i+1.),f);
        float th=w*pow(1.-k,1.4)*(.45+jag),d=(.98-r)/max(th,.001);
        if(d>1.||r>.98||h(floor(an*13.)+9.)<k*k*.9)discard;
        gl_FragColor=vec4(mix(a,b,smoothstep(.1,.75,d)),1.);}`}));return t.visible=!1,t.renderOrder=9,_t.add(t),{o:t,u:n,t:1,l:1,r:1}});let xE=0;const ME=O(0,0,1),yE=O(0,1,0);function Ic(n,t,{r:e=2,l:i=.22,w:s=.35,c:o=su,flat:r=!1,cut:a=-2}={}){const c=Z2[xE++%K2];c.o.position.copy(n),r?c.o.quaternion.setFromEuler(new On(-Math.PI/2,0,Math.atan2(-t.x,-t.z),"XYZ")):c.o.quaternion.setFromUnitVectors(ME,t.lengthSq()?t:yE),c.u.sd.value=Math.random()*50,c.u.w.value=s,c.u.cut.value=a,c.u.a.value.fromArray(o.in),c.u.b.value.fromArray(o.out),c.t=0,c.l=i,c.r=e}function SE(n){for(const t of Z2){if(t.t+=n,t.o.visible=t.t<t.l,!t.o.visible)continue;const e=t.t/t.l;t.u.k.value=e,t.o.scale.setScalar(t.r*(.25+.75*(1-(1-e)**3)))}}const j2=["#fff0c8","#ffb347","#ff6a1a","#e0300c"],J2=["#dbe8ff","#6fa4ff","#2f66ff"];function Q2(n,t,e,i,s=!0){or(n,t,i?34:16,{sp:i?34:24,spread:i?.6:.5,c:j2,w:i?.13:.1}),e&&or(n,t,e*(i?8:4),{sp:28+e*3,spread:.35,c:J2,w:.1});const o=e>1?Kd:su;s?(wE(n,t,e,i),Ic(n,t,{r:1.3+e*.15,l:.16,w:.24,c:o})):bE(n,t,e),i&&EE(n,t)}function wE(n,t,e,i){const s=Math.random()<.5?1:-1;for(const[o,r,a]of[[1,1,e?"#dce8ff":"#fff0d6"],[.7,1.9,e?"#1f58ff":"#ff5a14"]])Qc({p:n.clone().addScaledVector(t,(1-o)*.6),v:O(t.z,.35*s,-t.x).normalize().multiplyScalar(.01),len:((i?5.2:3.6)+e*.4)*o,w:(i?.2:.14)*r,l:i?.15:.11,c:a,b:1.5,dr:0})}function bE(n,t,e){for(let i=0;i<3;i++)Ic(n.clone().addScaledVector(t,i*1.3-.2),t,{r:(2.3-i*.55)*(1+e*.08),l:.2+i*.05,w:.36,c:e>i?Kd:su})}function EE(n,t){Ic(n.clone().setY(.12),t,{r:4.4,l:.3,w:.2,flat:!0,cut:.1});for(let e=0;e<12;e++){const i=e*.524;Mn(n.clone().setY(.15),1,.1,{v:O(Math.cos(i)*8,.4,Math.sin(i)*8).addScaledVector(t,4),l:.4+Math.random()*.25,s0:.3,s1:1.5,a:.34,dr:5})}}function TE(n,t,e,i=1){or(n,O(0,1,0).addScaledVector(t,.7),40,{sp:24*i,spread:1,c:j2,w:.15,l:.45}),e&&or(n,O(0,1,0),e*10,{sp:20,spread:1,c:J2,w:.12,l:.4}),Ic(n,O(0,1,0),{r:3.6*i,l:.3,w:.2,c:e?Kd:su}),Ic(n,t,{r:2.6*i,l:.24,w:.34});for(let s=0;s<16;s++){const o=s<8;Re.emit({p:n.clone().add(Ke(.4)),v:Ke(4.5*i).add(O(0,o?3:5,0)).addScaledVector(t,3),l:o?.28+Math.random()*.2:.7+Math.random()*.6,s0:.5*i,s1:(o?1.5:2.3)*i,a:o?.95:.55,c:o?"#ff6a12":"#1d1612",dr:3.2})}}function AE(n,t){ir||L.kick.copy(n).setY(0).multiplyScalar(t)}function RE(n){SE(n),L.kick.multiplyScalar(Math.exp(-11*n))}const CE=.4,PE=4.5,LE=1;function IE(n){n.fly=CE,n.flyHit=new Set([n])}function DE(n,t){if(n.fly>0&&(n.fly-=t,Math.random()<.6&&Mn(n.p.clone().setY(.15),1,.8,{a:.3}),!(n.v.length()<PE)))for(const e of vn){if(!e.alive||e.rise<.8||n.flyHit.has(e))continue;const i=e.p.clone().sub(n.p).setY(0);i.length()>1.15*(n.k+e.k)||(n.flyHit.add(e),ev(e,LE,i.lengthSq()?i.normalize():O(0,0,1)),n.v.multiplyScalar(.55),L.shake=Math.max(L.shake,.4),Ao(1))}}const UE=5,NE=.28,FE=.55,OE=.4,kE=.35;function zE(n){let t=!1;for(const e of vn)!e.alive||e.p.distanceTo(M.p)>UE||!(e.st==="lunge"&&!e.did)&&!(e.st==="wind"&&n(e)<NE)||(t=!0,e.did=!0,e.miss=!0);t&&(L.focus=FE,M.heat=Math.min(.95,M.heat+kE),Kt(1250,.5,.09,"sine",420),ze(.45,1.5,3200,.8),or(M.p.clone().setY(1.6),O(0,.3,0),14,{sp:14,spread:1,c:"#cfe0ff",g:0,l:.25}))}function BE(n){vn.some(t=>t.alive&&t.rise>0&&t.p.distanceTo(n)<16)||(L.focus=Math.max(L.focus,OE))}const HE=24;function VE(n,t,e){const i=Math.abs(t.x*Math.sin(n.yaw)+t.z*Math.cos(n.yaw));n.sq={t:0,n:e,front:i}}function GE(n,t){const e=n.sq;if(!e)return;e.t+=t;const i=e.n*Math.exp(-7*e.t)*Math.cos(HE*e.t),s=e.front;n.g.scale.set(n.k*(1+i*(s-(1-s))),n.k*(1+i*.35),n.k*(1-i*(s-(1-s)))),e.t>.8&&(n.sq=null,n.g.scale.setScalar(n.k))}const Sa=[{dmg:1,reach:3.4,push:1,slash:.8,light:0,drip:0},{dmg:1.2,reach:3.7,push:1.15,slash:.95,light:1.5,drip:2},{dmg:1.4,reach:4.1,push:1.3,slash:1.1,light:3,drip:5},{dmg:1.7,reach:4.6,push:1.5,slash:1.3,light:5,drip:10}],WE=.75,XE=.3,a1=10,gc=O(),Ar=O(),Th=new vo("#4b8cff",0,9,1.6);_t.add(Th);let Rr=0,N0=0,qa=1,m0=0,nf=0,$r=[];function qE(){for(let n=0;n<a1;n++){const t=n/a1*Math.PI*2;$r.push({from:M.p.clone().add(O(Math.cos(t)*2.6,.3+n%3*.9,Math.sin(t)*2.6)),a:t,t:-(n%6)*.05})}K5(L.got)}function $E(n){for(const t of $r){t.t+=n;const e=Ee(t.t/(WE-.25),0,1);if(t.t<0)continue;const i=e*e,s=Math.sin(e*Math.PI)*.8;Ar.copy(t.from).lerp(gc,i),Ar.x+=Math.cos(t.a+e*7)*s,Ar.z+=Math.sin(t.a+e*7)*s,t.last&&Qc({p:Ar.clone(),v:Ar.clone().sub(t.last).multiplyScalar(8),l:.16,w:.09,c:"#9dc0ff",dr:0}),t.last=Ar.clone(),e>=1&&(t.done=!0)}$r.length&&$r.every(t=>t.done)&&($r=[],N0=L.got,m0=2.2,or(gc,O(0,.4,0),12+N0*4,{sp:12,spread:1,c:"#c5daff"}))}function YE(n){D0.updateWorldMatrix(!0,!1),gc.copy(L5).applyMatrix4(D0.matrixWorld),L.got>N0&&!$r.length&&qE(),$E(n),Rr=Ie(Rr,N0,9,n),m0*=Math.exp(-4*n),qa=Ie(qa,L.mode==="sky"?XE:1,1.2,n);const t=Sa[Math.floor(Rr)],e=Sa[Math.ceil(Rr)],i=s=>tt(t[s],e[s],Rr%1);for(R2.value=Rr*qa+m0*.5,Th.position.copy(gc),Th.intensity=i("light")*qa*(1+m0),nf+=i("drip")*n*qa;nf>1;nf--)Qc({p:gc.clone().add(O((Math.random()-.5)*.4,0,(Math.random()-.5)*.4)),v:O((Math.random()-.5)*2.5,.5+Math.random(),(Math.random()-.5)*2.5),l:.35+Math.random()*.25,w:.05,c:"#a9c8ff",g:14,dr:.5})}const KE=.07,ZE=.15,jE=11,JE=4.5,QE=1.9,tT=.4,eT=1,tv=(n,t=9,e=1)=>{if(M.inv>0||M.st==="dodge"||M.st==="dead"||L.mode!=="play")return;M.hp=Math.max(0,M.hp-e),Jc(),M.inv=1.1,M.st="hurt",M.t=0;const i=M.p.clone().sub(n).setY(0).normalize();M.v.copy(i.multiplyScalar(t)),L.shake=.55,L.slow=.09,un(.6),Pn(M.p.clone().setY(1.4),14),Mn(M.p.clone().setY(1),5),M.hp<=0&&(M.st="dead",M.t=0,Kt(160,1.2,.25,"sawtooth",40))},ev=(n,t,e,i=!1)=>{const s=Sa[L.got],o=L.got;n.hp-=t;const r=n.hp<=0,a=r||i;n.flash=1,n.v.addScaledVector(e,(n.big?JE:jE)*s.push*(i?QE:1)),L.slow=a?ZE:KE,L.shake=Math.max(L.shake,a?.65:.26),AE(e,a?eT:tT);const c=n.p.clone().setY(1.6*n.k);VE(n,e,i?.5:.34),pE(c,i?5:2,e),Q2(c.clone().addScaledVector(e,-.7*n.k),e,o,a,!i),i&&IE(n),un(n.big?.7:1),Ao(a?1.3:.8),Z5(o),(n.st!=="wind"||!n.big)&&(n.st="stun",n.t=0),r&&(n.alive=!1,_t.remove(n.g,n.mark),TE(c,e,o,n.k),dE(n.p,n.big?16:9,n.k,e),Kt(90,.5,.4,"sine",35),ze(.7,3,500,.5),BE(n.p),n.drop&&To(.65,()=>X2(n.p.x,n.p.z)))},Is=O(-1.2,0,-12.6),Ah=4,c1=.2,Rh=.42,l1=.1,nT=.6,u1=1.1,iT=1,sT=2,F0=1.4,Dc=1.15,vi=O(Math.sin(Ve),0,Math.cos(Ve)),ks=O(Math.cos(Ve),0,-Math.sin(Ve)),oT=Is.clone().addScaledVector(vi,-1.75),pe={p:Is,y:Ah,st:"open",t:0,onHit:null};let g0,na,nc;function rT(){const n=new ce;n.position.copy(Is),n.rotation.y=Ve,_t.add(n);const t=Lt([I(C(1.7,6.3,.8,.08),_.k2,p(0,3,-1.75),1.6),I(C(2,.9,2.7,.1),_.r0,p(0,6,-.7)),...[1.3,2.9,4.5].map(s=>I(C(1.8,.16,.9,.03),_.b0,p(0,s,-1.75))),I(pn(.13,4.6,7),_.k1,p(1.02,2.8,-1.7))]),e=Lt([I(C(3.1,.14,2.5,.03),"#7d5a2a",p(0,.05,0)),...[-1.2,-.6,0,.6,1.2].map(s=>I(C(.24,.03,2.3,.01),_.k0,p(s,.13,0,0,.4)))]);e.castShadow=!1,n.add(e),g0=Lt([I(C(F0*2,.75,Dc*2,.1),_.k3,p(0,.42,0)),I(C(F0*2+.1,.2,Dc*2+.1,.04),_.b1,p(0,.1,0))]),na=Lt([I(new Q(.3,.3,1,10),_.b0,p(0,.5,0))]),nc=new me(new Tn(.17,10,8),new Cn),nc.position.set(0,6.05,.72),n.add(t,g0,na,nc);const i=ni(t);ni(na,i),ni(nc,i),ni(g0),nv()}function nv(){g0.position.y=pe.y+(pe.st==="warn"?Math.sin(L.time*60)*.05:0),na.position.y=pe.y+.7,na.scale.y=Math.max(.1,5.6-na.position.y);const n=pe.st==="warn"?4:pe.st==="open"?.5:1.8;nc.material.color.set("#ff9430").multiplyScalar(n)}const iv=n=>{const t=n.clone().sub(Is);return Math.abs(t.dot(ks))<F0&&Math.abs(t.dot(vi))<Dc};function sv(){pe.st==="open"&&(pe.st="warn",pe.t=0,Kt(90,Rh,.25,"sawtooth",150),ze(Rh,1.6,700))}const ov=n=>tv(n,13,M.st==="held"?sT:iT);function aT(){var t;const n=Mt(24,8,M.p.distanceTo(Is));L.shake=Math.max(L.shake,.6*n),Kt(58,.6,.6*n,"sine",28),un(.42),Pn(Is.clone().addScaledVector(vi,Dc).setY(.4),18);for(let e=0;e<16;e++){const i=e%2?1:-1;Re.emit({p:Is.clone().addScaledVector(ks,i*F0).addScaledVector(vi,q(-1,1)).setY(.25),v:ks.clone().multiplyScalar(i*q(2,5)).setY(q(.3,1.3)),l:.9,s0:.35,s1:1.6,a:.4,c:"#b09c7f",dr:2.6})}iv(M.p)&&ov(Is.clone().addScaledVector(vi,-1)),(t=pe.onHit)==null||t.call(pe)}const cT=(n,t,e)=>{const i=n.x-t.x,s=n.z-t.z,o=Math.hypot(i,s);o<e&&o>0&&(n.x+=i/o*(e-o),n.z+=s/o*(e-o))};function lT(n){pe.t+=n;const t=i=>{pe.st=i,pe.t=0};pe.st==="warn"&&pe.t>Rh?t("fall"):pe.st==="fall"?(pe.y=tt(Ah,c1,Math.min(1,pe.t/l1)**2),pe.t>=l1&&(t("shut"),aT())):pe.st==="shut"&&pe.t>nT?t("rise"):pe.st==="rise"&&(pe.y=tt(c1,Ah,Mt(0,u1,pe.t)),pe.t>=u1&&t("open")),nv();for(const i of[M.p,...vn.filter(s=>s.alive).map(s=>s.p)])cT(i,oT,1.4);(pe.st==="shut"||pe.st==="rise"&&pe.y<3.7)&&iv(M.p)&&M.p.addScaledVector(vi,Dc-M.p.clone().sub(Is).dot(vi))}const ou=[-31.5,-37].map((n,t)=>{const e=cE(),i=lE(),s=uE();return e.position.set(-3,0,n),i.position.set(-3,4,n),s.position.set(-3,0,n),_t.add(e,i,s),ni(e),ni(i),{h:i,z:n,ph:t*1.7,y:4,prev:4,s:0}});function uT(n){if(lT(n),!L.halt)for(const t of ou){const e=(L.time+t.ph)%3.5;let i;if(e<1.7?i=4:e<2.2?i=4-.12+Math.sin(L.time*60)*.05:e<2.32?i=tt(3.9,.1,((e-2.2)/.12)**2):e<2.75?i=.1:i=tt(.1,4,Mt(0,.75,e-2.75)),t.y>.4&&i<=.4){const s=Mt(20,6,Math.abs(M.p.z-t.z));if(L.shake=Math.max(L.shake,.34*s),s>.1){Kt(62,.5,.5*s,"sine",30),un(.45);for(let o=0;o<14;o++)Re.emit({p:O(-3+q(-3.5,3.5),.2,t.z+(o%2?1.4:-1.4)),v:O(q(-1,1),q(.3,1.4),(o%2?1:-1)*q(2,5)),l:.9,s0:.4,s1:1.9,a:.42,c:"#b09c7f",dr:2.6})}Math.abs(M.p.z-t.z)<1.55&&ov(O(M.p.x,0,t.z+(M.p.z>t.z?-.1:.1)))}i<2.6&&i>=t.y&&Math.abs(M.p.z-t.z)<1.7&&Math.abs(M.p.x+3)<4.2&&L.mode==="play"&&(M.p.z=t.z+(M.p.z>t.z?1.7:-1.7)),t.y=i,t.h.position.y=i}}const sf=4.75,kn=5,fo="#6b3825",vc="#4a4138",Go="#241e1a";function fT(){const n=[],t=(e,i,s)=>n.push(I(e,i,s,1.4));t(C(7.7,4.1,.22,.03),Go,p(0,2.05,0));for(let e=-4;e<=4;e++)t(C(.62,4,.34,.07),e%2?vc:"#544a3f",p(e*.84,2.05,.06));for(const e of[.45,3.65])t(C(7.8,.42,.62,.06),fo,p(0,e,0)),sr(t,null,[-3.6,e,.33],[3.6,e,.33],10,.075);for(const e of[-1,1])t(Et([e*3.5,.7,.3],[e*.85,1.75,.3],.15),fo);for(const e of[-1,1])t(Et([e*3.5,3.4,.3],[e*.85,2.35,.3],.15),fo);t(C(1.9,1.5,.62,.14),vc,p(0,2.05,.05)),t(C(1.35,.95,.72,.1),Go,p(0,2.05,.05));for(const e of[-.36,0,.36])t(C(.2,.62,.8,.04),_.b0,p(e,2.05,.05));return Lt(n)}function hT(n){const t=Rn("tall",n.elements[14],n);for(const e of[-1,1]){const i=e*sf;t(C(2.1,.6,2.3,.1),Go,p(i,.2,0)),t(C(1.6,kn+.2,1.7,.1),vc,p(i,kn/2+.2,0),2);for(const[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])t(C(.3,kn+.3,.3,.05),fo,p(i+s*.74,kn/2+.2,o*.8),2);t(C(1,1.5,.1,.03),Go,p(i,2.1,.86));for(let s=0;s<4;s++)t(C(1,.1,.14,.02),_.k3,p(i,1.6+s*.33,.92,.5));t(C(2.2,.3,2.2,.06),fo,p(i,kn+.4,0)),t(new Q(.55,.55,.34,12),_.b0,p(i,kn+1.05,0,Math.PI/2)),t(new Q(.66,.66,.08,12),Go,p(i,kn+1.05,.2,Math.PI/2)),t(new Q(.66,.66,.08,12),Go,p(i,kn+1.05,-.2,Math.PI/2));for(const s of[-.36,.36])t(C(.24,.9,.12,.03),vc,p(i,kn+.95,s));t(Et([i+e*.55,kn+1,0],[i+e*.55,1.6,0],.05,5),Go),t(C(.7,1.2,.9,.08),fo,p(i+e*1.15,1.4,0)),t($2(1.2,1.2,.3),fo,p(i-e*.8,kn,0,Math.PI,e>0?Math.PI:0))}t(C(sf*2-1.2,.5,.8,.06),vc,p(0,kn+.25,0)),t(C(sf*2-1.2,.14,1.05,.03),fo,p(0,kn+.55,0)),sr(t,null,[-3.4,kn+.25,.42],[3.4,kn+.25,.42],8,.07)}function dT(n,t,e){hT(p(n,0,t,0,e));const i=fT();return i.position.set(n,0,t),i.rotation.y=e,_t.add(i),ni(i),i}const pT=dT(1.55,-64.6,-.14);function mT(n){L.got>=3&&L.gateY>-5&&(L.gateY===0&&(L.shake=.4,ze(1.6,2.5,200)),L.gateY-=n*2.6,pT.position.y=L.gateY,Math.random()<.5&&Mn(O(1.5+q(-3,3),.2,-64),1,1.4))}const rv={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class lr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gT=new xd(-1,1,1,-1,0,1);class vT extends Ge{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}}const _T=new vT;class ru{constructor(t){this._mesh=new me(_T,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gT)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class av extends lr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=wc.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ru(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class f1 extends lr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class xT extends lr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class MT{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new Ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ns}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new av(rv),this.copyPass.material.blending=Ns,this.clock=new Rb}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}f1!==void 0&&(r instanceof f1?i=!0:r instanceof xT&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yT extends lr{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ct}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const ST={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class wa extends lr{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Ct(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ei(o,r,{type:ns}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new Ei(o,r,{type:ns});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Ei(o,r,{type:ns});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=ST;this.highPassUniforms=wc.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=rv;this.copyUniforms=wc.clone(u.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:si,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ct,this.oldClearAlpha=1,this.basic=new Cn,this.fsQuad=new ru(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new rt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=wa.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=wa.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}wa.BlurDirectionX=new rt(1,0);wa.BlurDirectionY=new rt(0,1);const wT={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class bT extends lr{constructor(){super();const t=wT;this.uniforms=wc.clone(t.uniforms),this.material=new wb({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ru(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},we.getTransfer(this._outputColorSpace)===Oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bg?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Eg?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tg?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ag?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rg&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const of=8,h1=1.15,ET=1.25,TT=.5,Fo={tDiffuse:{value:null},tDepth:{value:null},px:{value:new rt},nf:{value:new rt},focal:{value:1},far:{value:100}},AT=new Le({uniforms:Fo,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse,tDepth;uniform vec2 px,nf;uniform float focal,far;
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
    float r0=${h1.toFixed(2)}*focal*i; // 화면 높이를 1로 볼 때의 반지름
    for(int k=0;k<${of};k++){
      float t=(float(k)+.35+.65*n)/${of}.,g=(float(k)+n)*2.39996;
      vec2 o=vec2(cos(g),sin(g))*t*r0*vec2(px.x/px.y,1.);
      float a=(inv(u+o)-i)*zz,b=(inv(u-o)-i)*zz,w=${h1.toFixed(2)}*t;
      float h=(a+b)*.5/w;
      ao+=clamp(h,0.,1.)*smoothstep(3.6,1.4,max(abs(a),abs(b)));
    }
    ao=min(ao/${of}.*${ET.toFixed(2)},.78);
    float near=1.-smoothstep(far*.45,far,z);
    // 그늘은 검정이 아니라 어두운 자줏빛으로 간다
    c.rgb*=mix(vec3(1.),vec3(.30,.22,.25),ao*near);
    float l=dot(c.rgb,vec3(.3,.59,.11));
    c.rgb*=1.+near*(e>0.?e*${TT.toFixed(2)}*smoothstep(1.6,.15,l):e*.38);
    gl_FragColor=c;
  }`});class RT extends lr{constructor(t,e){super(),this.scene=t,this.camera=e,this.quad=new ru(AT)}render(t,e,i){const{camera:s,scene:o}=this;Fo.tDiffuse.value=i.texture,Fo.tDepth.value=i.depthTexture,Fo.px.value.set(1/i.width,1/i.height),Fo.nf.value.set(s.near,s.far),Fo.focal.value=s.projectionMatrix.elements[5]*.5,Fo.far.value=o.fog.far,t.setRenderTarget(this.renderToScreen?null:e),this.quad.render(t)}}const CT=new Ei(4,4,{type:ns,samples:4,depthTexture:new yd(4,4,wo)}),Ws=new MT(Wi,CT);Ws.addPass(new yT(_t,ae));Ws.addPass(new RT(_t,ae));const PT=new wa(new rt(4,4),.42,.75,.86);Ws.addPass(PT);Ws.addPass(new bT);const zs=new av({uniforms:{tDiffuse:{value:null},t:{value:0},r:{value:new rt(1,1)},vg:{value:1},hurt:{value:0},mul:{value:new k(1,1,1)},low:{value:new k},sat:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,vg,hurt,sat;uniform vec3 mul,low;uniform vec2 r;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12*sat)*mul;c=mix(c,c*c*(3.-2.*c),.3);
  // 그늘은 차분한 자줏빛, 밝은 곳은 따뜻하게 나눈다
  c+=(vec3(.030,.012,.026)+low)*(1.-smoothstep(0.,.45,l));c*=mix(vec3(1.),vec3(1.05,1.,.9),smoothstep(.35,.9,l));
  vec2 q=(u-.5)*vec2(min(r.x/r.y,1.6),1.);c*=1.-smoothstep(.36,1.05,length(q))*.62*vg;c=mix(c,vec3(.45,.13,.04),hurt*smoothstep(.3,1.,length(q)));
  float g=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.028;gl_FragColor=vec4(c,1.);}`});Ws.addPass(zs);let Zo=Math.min(devicePixelRatio||1,1.75);function Zd(){const n=innerWidth,t=innerHeight;Wi.setPixelRatio(Zo),Wi.setSize(n,t,!1),Ws.setPixelRatio(Zo),Ws.setSize(n,t),ae.aspect=n/t,ae.updateProjectionMatrix();for(const e of[Re.m.uniforms.H,Yc.m.uniforms.H,Xn.H])e.value=t*Zo;zs.uniforms.r.value.set(n,t)}addEventListener("resize",Zd);Zd();function LT(){var n;return Zo<=.7?!1:(Zo=Math.max(.7,Zo*.8),Zd(),Zo<1&&Je.shadow.mapSize.x>1024&&(Je.shadow.mapSize.set(1024,1024),(n=Je.shadow.map)==null||n.dispose(),Je.shadow.map=null),!0)}const bs=O(-.6,0,-74.4),Cr=[bs.x-.7,bs.z+4.6],IT=()=>[{from:0,to:1.3,p:O(bn.x+4.1,3.4,bn.z+5.5),f:O(bn.x-.3,1.7,bn.z),fov:[40,56]},{from:ie.hush,to:ie.stacks[0],p:O(Cr[0],.75,Cr[1]),f:O(bs.x+.9,5,bs.z-6),fov:[58,74]},{from:ie.wind,to:ie.star,p:O(Cr[0],.65,Cr[1]),f:O(bs.x+.6,5.4,bs.z-6),fov:[46,62]},{from:ie.open,to:ie.end-1,p:O(Cr[0],.45,Cr[1]),f:O(bs.x+.6,5.3,bs.z-6),fov:[52,66]}];let cv,lv,uv,fv;function DT(n){cv=IT(),lv=ae.position.clone(),uv=n.clone(),fv=ae.fov}function UT(n){ae.position.copy(lv),n.copy(uv),ae.fov=fv;for(const t of cv){const e=Mt(t.from,t.to,L.cin);if(!e)break;ae.position.lerp(t.p,e),n.lerp(t.f,e),ae.fov=tt(ae.fov,t.fov[ae.aspect<1?1:0],e)}}const ia={p:O(0,5,10),f:O(),fov:35},ti=O(0,0,600),Vi=O(0,0,1e3),Wl=46,d1=.2,Ms=M.p.clone(),ys=O(),ic=(n,t,e)=>O(Math.sin(e)*Math.cos(t)*n,Math.sin(t)*n,Math.cos(e)*Math.cos(t)*n);function hv(n){const t=Ee(1.35/ae.aspect,1,1.75);if(L.mode==="title"||L.mode==="wake"){const e=L.mode==="wake"?Mt(0,2.6,L.wakeT):0,i=Math.sin(L.time*.16)*.12*(ir?0:1),s=ic(12*tt(1,t,.8),.2,Ve-.35+i),o=ic(Wl*t,$u,Ve),r=M.p.clone().add(O(ae.aspect>1?-1.9:0,ae.aspect>1?1.7:.3,0)),a=M.p.clone().add(O(Qi[0]*1.2,.9,Qi[1]*1.2));ys.copy(r).lerp(a,e);const c=tt(s.length(),o.length(),e),l=tt(.2,$u,e),u=tt(Ve-.35+i,Ve,e);ae.position.copy(ys).add(ic(c,l,u)),ae.fov=tt(30,26,e),Ms.copy(M.p)}else L.mode==="play"?(Ms.x=Ie(Ms.x,M.p.x+M.v.x*d1,5,n),Ms.z=Ie(Ms.z,M.p.z+M.v.z*d1,5,n),ys.set(Ms.x+Qi[0]*1.2,.9,Ms.z+Qi[1]*1.2),ae.position.copy(ys).add(ic(Wl*t,$u,Ve)),_t.fog.near=K0+Wl*(t-1),_t.fog.far=Z0+Wl*(t-1),ae.fov=26):L.mode==="open"?(ae.position.copy(ia.p),ys.copy(ia.f),ae.fov=ia.fov):UT(ys);ae.lookAt(ys),ae.position.add(L.kick),L.shake>.002&&!ir&&(ae.position.x+=Math.sin(L.time*71)*L.shake*.45,ae.position.y+=Math.sin(L.time*83+1)*L.shake*.45),L.shake*=Math.exp(-6.5*n),ae.updateProjectionMatrix(),Q0.position.copy(ae.position)}const ie={lock:2,hush:2.6,stacks:[5.8,7.3,8.8],wind:10.4,star:15,open:18.2,end:29},NT=3,Uc=8.8,$a=[[ie.wind,0],[ie.star,Qr],[ie.open,Qr+1],[ie.open+Uc,Qr+6]],FT=n=>{let t=0;for(let e=1;e<$a.length;e++)t+=($a[e][1]-$a[e-1][1])*Mt($a[e-1][0],$a[e][0],n);return t},OT=n=>Mt(ie.wind,ie.wind+1.5,n)*(1-.65*Mt(ie.star-1,ie.star,n)+.65*Mt(ie.open-.5,ie.open+1.5,n))*(1-.8*Mt(ie.open+Uc-2,ie.open+Uc+1,n));function dv(){L.mode="sky",L.cin=0,M.st="walkto",M.v.set(0,0,0),ye("hud").classList.add("off"),ye("pad").style.display="none",jc(),G2(ie.lock,1.6),DT(ys)}function kT(n){if(M.st!=="walkto"||L.cin<ie.lock+.5)return;const t=bs.clone().sub(M.p).setY(0),e=t.length();e>.15?(M.v.copy(t.multiplyScalar(2.4/e)),M.yaw=Ai(M.yaw,Math.atan2(M.v.x,M.v.z),6,n),M.p.addScaledVector(M.v,n)):(M.v.set(0,0,0),M.yaw=Ai(M.yaw,Math.PI,3,n))}function zT(n){const t=e=>L.cin>=e&&L.cin-n<e;t(ie.lock)&&(un(.7),L.shake=.3),t(ie.hush)&&($5(NT),L.halt=!0);for(const e of ie.stacks)t(e)&&ze(1.6,.9,240,.6);t(ie.end)&&(ye("end").classList.remove("off"),ye("again").disabled=!1)}function BT(){const n=Mt(ie.wind,ie.star,L.cin)*.45+Mt(ie.open,ie.open+Uc,L.cin)*.55;tn.dusk.value=n,tn.glow.value=tt(.12,1,Mt(ie.open-.5,ie.open+4,L.cin)),tn.star.value=tt(1,.15,Mt(ie.open+1,ie.open+Uc,L.cin)),_t.fog.color.copy(ma).lerp(Cb,n),_t.fog.near=tt(K0,14,n),_t.fog.far=tt(Z0,120,n),tn.fog.value.copy(ma).lerp(new Ct("#4a4138"),n),Je.color.set("#ffdcb4").lerp(new Ct("#7fa8ff"),n),Je.intensity=tt(3.5,1.7,n),Bi.color.set("#cfc0ab").lerp(new Ct("#4a78d8"),n),Bi.groundColor.set("#3d3128").lerp(new Ct("#0a1024"),n),Bi.intensity=tt(2.1,.8,n),j0.value.set("#ffcf96").lerp(new Ct("#7db0ff"),n),J0.value=tt(.75,1.1,n),Nd.uniforms.k.value=1-Mt(ie.wind,ie.star,L.cin),Xn.k.value=1-Mt(ie.wind+1.5,ie.star,L.cin)*.9,zs.uniforms.vg.value=tt(1,.6,n)}function HT(n){L.cin+=n,zT(n),kT(n),L.wind=OT(L.cin),Gd(L.wind,L.cin),tn.flow.value=FT(L.cin),Xn.w.value+=L.wind*n*8,BT(),L.cin>ie.star&&J5(n,tt(.6,1,Mt(ie.open,ie.open+5,L.cin)))}const VT=-69.5,GT=O(2.2,0,-67.5),p1=1.5,WT=1,XT=.12,qT=.9,$T=[[2.4,-79],[-.5,-77.5],[7.4,-76.5],[-1.6,-73],[7.8,-72.5]],YT=[[.8,-78.6],[7.6,-75.5],[-2,-75],[6.5,-70]],KT=[3,-77],Un={st:"wait",first:[],second:[]},rf=(n,t,e)=>{const i=Vo(n,t,{sleep:!0,...e});return i.g.visible=!1,i};function ZT(){Un.first=$T.map(([n,t])=>rf(n,t,{hp:p1})),Un.second=[...YT.map(([n,t])=>rf(n,t,{hp:p1})),rf(...KT,{big:!0})]}function m1(n){n.forEach((t,e)=>{t.g.visible=!0,t.st="rise",t.t=-e*XT}),L.shake=Math.max(L.shake,.6),Kt(50,1,.5,"sawtooth",35),un(.5)}const af=n=>n.filter(t=>t.alive).length;function jT(){Un.st="open",L.shake=Math.max(L.shake,.35),un(.6),ze(1.4,2.6,700)}function JT(){L.mode==="play"&&(Un.st==="wait"&&L.got>=3&&M.p.z<VT?(Un.st="first",L.cp=GT.clone(),m1(Un.first)):Un.st==="first"&&af(Un.first)<=WT?(Un.st="second",m1(Un.second)):Un.st==="second"&&!af(Un.first)&&!af(Un.second)&&(Un.st="clear",To(qT,jT)))}const Nc=()=>Un.st==="open",jd="#4fe3b0",Jd=(n=1.2)=>new Cn({color:new Ct(jd).multiplyScalar(n)}),cf="#3f8a72",Pr="#574c40",lf="#241e1a",Xl="#6b3825",Fc=$n({cut:!0,roughness:.5,emissive:jd,emissiveIntensity:0});function QT(n){const t=[],e=(o,r,a)=>t.push(I(o,r,a,1.2)),i=Math.PI/2;e(new Q(1.75,1.85,.3,8),lf,p(0,.1,-.1,0,.39)),e(new Q(1.35,1.45,.3,8),Pr,p(0,.35,-.1,0,.39)),e(pn(.46,1.5,12),Pr,p(0,1.1,0)),e(new Tn(.74,12,8),Xl,p(0,1.95,0)),e(new Q(.6,.6,.18,12),Pr,p(0,1.95,.5,i)),Xd(e,p(0,1.95,.5,i),.6,0,8,.05),e(new Q(.17,.17,.8,8),_.b0,p(0,1.95,.6,i));for(const o of[-1,1])e(new Q(.62,.62,.2,12),Pr,p(o*.72,1.95,0,0,0,i)),e(pn(.44,1.7,12),Xl,p(o*1.55,1.95,0,0,0,i)),e(new Q(.62,.62,.16,12),Pr,p(o*2.35,1.95,0,0,0,i)),e(new Tn(.46,10,7),Xl,p(o*2.7,1.95,0)),e(Et([o*2.7,1.95,0],[o*2.7,0,-.1],.42,12),Pr),e(Et([o*2.7,1.95,0],[o*2.2,3.2,-4],.42,12),Xl),e(Et([o*1.4,2.3,0],[o*1.4,2.8,.1],.07,6),_.b0),e(new Q(.34,.34,.16,12),_.b0,p(o*1.4,3.02,.16,i-.4)),e(new Q(.27,.27,.04,12),_.s,p(o*1.4,3.05,.25,i-.4)),e(C(.04,.22,.03,.005),lf,p(o*1.4+.05,3.09,.28,-.4,0,o*.7));e(C(5.8,.24,1.3,.05),lf,p(0,.05,-.5)),ya(e,p(0,.1,0),[[-3.4,0,.5],[-3.4,0,-1.2]]),ya(e,p(0,.1,0),[[3.4,0,.5],[3.4,0,-1.2]]);const s=Lt(t);s.position.copy(n),_t.add(s),ni(s)}function tA(){const n=[I(new nn(.95,.12,8,24),cf)];for(let t=0;t<5;t++)n.push(I(Et([0,0,0],[Math.sin(t*1.257)*.95,Math.cos(t*1.257)*.95,0],.09,6,.06),cf));return n.push(I(new Q(.24,.28,.34,10),cf,p(0,0,0,Math.PI/2))),Lt(n,Fc)}const bn=O(5,0,-79.6),Qo=new ce;QT(bn);Qo.add(tA());Qo.position.set(bn.x,1.95,bn.z+.98);_t.add(Qo);const pv=9,Si={hp:3,spin:0,done:!1,fl:0};function eA(){Si.hp--,Si.spin+=6,Si.fl=1,L.shake=.4,L.slow=.08,un(1.3),Pn(O(bn.x,2,bn.z+.9),20);for(let n=0;n<8;n++)Re.emit({p:O(bn.x,2,bn.z+.6),v:Ke(1.5).add(O(0,2,3)),l:1.3,s0:.3,s1:2.4,a:.6});Si.hp<=0&&(Si.done=!0,dv())}function nA(n){if(Si.spin*=Math.exp(-2*n),L.mode==="sky")return iA(n);Qo.rotation.z-=Si.spin*n,Fc.emissiveIntensity=Ie(Fc.emissiveIntensity,Nc()&&!Si.done?.85+(ir?0:.35*Math.sin(L.time*4)):0,5,n),Nc()&&(ql=Ie(ql,0,.8,n),Math.random()<n*pv*(1+ql*5)&&mv(1+ql*.8))}let ql=1;function mv(n){Re.emit({p:O(bn.x+.45,2.1,bn.z+.3),v:O(1.6,2.6,1.4).multiplyScalar(.5+n*.7).add(Ke(.3)),l:.9,s0:.15,s1:1.5*n,a:.5,dr:1.2})}let g1=0;function iA(n){Fc.emissiveIntensity=Ie(Fc.emissiveIntensity,0,3,n);const t=ie.lock-L.cin;t>0?(Qo.rotation.z-=n*(2.5+5*Mt(0,ie.lock,t)),Math.random()<n*pv*3&&mv(1.2),g1=Qo.rotation.z):Qo.rotation.z=g1+(ir?0:.16*Math.exp(7*t)*Math.sin(-t*34))}const fi={},Bs={x:0,y:0,on:!1},gv=.32,tl=()=>L.atk=gv,Qd=()=>L.dod=gv,Ss={x:0,y:0,id:null};addEventListener("keydown",n=>{/^(Arrow|Space)/.test(n.code)&&n.target.tagName!=="BUTTON"&&n.preventDefault(),!n.repeat&&(fi[n.code]=1,L.mode==="play"&&(["KeyJ","KeyZ","KeyX"].includes(n.code)&&(tl(),Bs.on=!1),["Space","ShiftLeft","KeyK"].includes(n.code)&&Qd()))});addEventListener("keyup",n=>fi[n.code]=0);addEventListener("blur",()=>{for(const n in fi)fi[n]=0});ye("c").addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&(tl(),Bs.on=!0,Bs.x=n.clientX,Bs.y=n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());matchMedia("(pointer:coarse)").matches&&(document.body.classList.add("touch"),ye("keys").innerHTML="<dt>이동</dt><dd>왼쪽 원을 끌기</dd><dt>공격, 대시</dt><dd>오른쪽 버튼</dd>");{const n=ye("stick"),t=n.firstChild,e=s=>{const o=n.getBoundingClientRect();let r=(s.clientX-o.left-64)/50,a=(s.clientY-o.top-64)/50,c=Math.hypot(r,a);c>1&&(r/=c,a/=c),Ss.x=r,Ss.y=a,t.style.transform=`translate(${r*38}px,${a*38}px)`},i=()=>{Ss.x=Ss.y=0,Ss.id=null,t.style.transform=""};n.onpointerdown=s=>{n.setPointerCapture(s.pointerId),Ss.id=s.pointerId,e(s)},n.onpointermove=s=>Ss.id===s.pointerId&&e(s),n.onpointerup=n.onpointercancel=i,ye("bA").onpointerdown=()=>{tl(),Bs.on=!1},ye("bD").onpointerdown=Qd}const sA=520,oA=14,Ch="#1b1612",rA="#352c24",aA=[[3,-17,7.2],[0,-53,9.6],[3,-74,6.4]],cA=[[0,-53,1.5],[3,-17,1.1],[3,-73.5,1.1],[-.6,1.2,.7]];function lA(){const n=tc-.07,t=n/2;for(const{x:e,z:i,c:s,k:o}of m2){const r=Rn("floor",i,p(e,0,i));if(o<.3){r(C(n,.05,n,.01),Ch,p(0,-.09,0));for(const a of[-1,1])r(C(.16,.12,n,.02),_.k2,p(a*(t-.08),-.04,0)),r(C(n,.12,.16,.02),_.k2,p(0,-.04,a*(t-.08)));for(let a=-3;a<=3;a++)r(C(.1,.08,n-.2,.01),_.k3,p(a*.27,-.04,0))}else{const a=q(-.4,.4),c=$e([0,Math.PI/2]);for(const[l,u]of[[-t,a-.05],[a+.05,t]])r(C(u-l,.12,n,.03),s,p(0,-.08+q(-.03,.02),0,0,c).multiply(p((l+u)/2,0,0,q(-.03,.03),q(-.04,.04),q(-.03,.03))))}}}function uA(){for(let n=0,t=0;n<900&&t<oA;n++){const e=q(-11,13),i=q(-80,9),s=He(e,i);if(s>-.6||s<-4&&on()<.7)continue;t++;const o=q(.4,1.1)*(s<-4?.7:1),r=new pa(o,13),a=r.attributes.position;for(let c=1;c<a.count-1;c++)a.setXY(c,a.getX(c)*q(.6,1.1),a.getY(c)*q(.6,1.1));a.setXY(a.count-1,a.getX(1),a.getY(1)),ke("oil",i,I(r,rA,p(e,.045,i,-Math.PI/2,0,q(0,6))))}}function fA(){for(const[n,t,e]of cA){ke("floor",t,I(new Q(e,e,.05,20),Ch,p(n,.02,t))),ke("floor",t,I(Pd(e+.18,e-.04,.1,10),_.k2,p(n,.03,t,Math.PI/2)));for(let i=-e+.2;i<e-.1;i+=.24){const s=2*Math.sqrt(e*e-i*i)-.08;ke("floor",t,I(C(.1,.07,s,.01),_.k3,p(n+i,.035,t)))}}for(const[n,t,e]of aA){const i=Math.round(e*6.283/1.5);for(let s=0;s<i;s++){const o=s/i*6.283,r=n+Math.cos(o)*e,a=t+Math.sin(o)*e;if(He(r,a)<-1.6||on()<.3)continue;const c=p(r,.012,a,0,-o);ke("floor",a,I(C(.5,.05,1.36,.01),Ch,c));for(let l=-2;l<=2;l++)ke("floor",a,I(C(.52,.06,.09,.01),_.k2,c.clone().multiply(p(0,.012,l*.27))))}}}function hA(){const n=[2.3,11],t=[4.6,-9.5],e=Math.hypot(t[0]-n[0],t[1]-n[1]),i=Math.atan2(t[0]-n[0],t[1]-n[1]),s=(o,r,a)=>p(n[0]+(t[0]-n[0])*o/e,a,n[1]+(t[1]-n[1])*o/e,0,i).multiply(p(r,0,0));for(let o=.4;o<e;o+=.95){const r=s(o,q(-.05,.05),.02);on()<.9&&ke("floor",r.elements[14],I(C(2,.07,.3,.02),$e(["#33291f","#3b2d22"]),r.multiply(p(0,0,0,0,q(-.05,.05)))))}for(const o of[-.66,.66])for(let r=1.2;r<e;r+=2.4){const a=r>e-3?.12:0,c=s(r,o,.09+a).multiply(p(0,0,0,-a,a*o));ke("floor",c.elements[14],I(C(.1,.11,2.36,.02),_.k3,c))}}function dA(){for(let n=0;n<sA;n++){const t=q(-13,15),e=q(-84,13),i=He(t,e);if(i<-1.5||i>.9||on()>(i+1.6)/1.8)continue;const s=on(),o=q(.7,1.3),r=p(t,.06,e,q(-.25,.25),q(0,6.3),q(-.25,.25),o);let a;s<.4?a=C(q(.15,.5),.05,q(.15,.4),.01):s<.6?a=new Q(.09,.09,.09,6):s<.75?a=Pd(.2,.12,.08,5).rotateX(Math.PI/2):s<.9?a=pn(.07,q(.4,.9),5).rotateX(Math.PI/2):a=Et([-.4,0,0],[.4,.06,0],.035),ke("floor",e,I(a,$e([_.k1,_.k2,_.k3,_.r1,_.r2,_.b0]),r))}}function pA(){lA(),uA(),fA(),hA(),dA()}const uf=1.9,v1=.3,mA=.13,gA=.5,ff=[5,-79.6,2.2];function vA(){const n=[];let[t,e]=as(14,4,v1);const i=t,s=e;for(let o=0;o<400;o++){const a=He(t+.05,e)-He(t-.05,e),c=He(t,e+.05)-He(t,e-.05),l=Math.hypot(a,c)||1,[u,f]=as(t+c/l*uf,e-a/l*uf,v1);if(n.push({x:(t+u)/2,z:(e+f)/2,yaw:Math.atan2(u-t,f-e),l:Math.hypot(u-t,f-e),n:[a/l,c/l]}),[t,e]=[u,f],o>5&&Math.hypot(t-i,e-s)<uf*.8)break}return n}function _A(){for(const{x:n,z:t,yaw:e,l:i,n:s}of vA()){const o=Cc(n,t),r=$c(n,t),a="#"+Ld(o.tile[0],p2(.1)*1.08);if(Math.hypot(n-ff[0],t-ff[1])<ff[2])continue;const c=on()<.14;if(on()>mA){const l=Rn("floor",t,p(n,0,t,0,e+(c?q(-.12,.12):0),c?q(-.14,.14):0));l(C(.52,.42,i-.06,.07),a,p(0,.03,0)),l(C(.3,.05,.1,.02),"#1c1714",p(0,.245,i*.28))}if(r>.75&&Rc(n*.11+7,t*.11)>gA&&Ce(n+s[0],t+s[1])<2){const u=Rn("tall",t,p(n+s[0]*.55,0,t+s[1]*.55,0,e)),f=$e(o.big);u(C(.2,1.25,i+.04,.03),f,p(0,1.25/2,0),.9),u(C(.36,.14,i+.06,.03),"#51463a",p(0,1.25,0)),u(C(.4,1.25+.25,.26,.05),"#3c332a",p(0,1.25/2,i/2),.9),u(C(.1,1.25*.5,i*.62,.03),f,p(-.12,1.25*.5,0),.6),u(C(.1,1.25*.5,i*.62,.03),f,p(.12,1.25*.5,0),.6)}}}const xA=420,_1=18,MA=.9,yA=9,es=["#87765e","#77664f","#665540","#6f4a34"],SA=[[-7,5,1],[7,-6,.7],[-6,-24,1.1],[11,-13,.8],[-8,-43,1],[6,-45,.7],[-7,-62,1.1],[11,-52,.8],[-5,-77,1],[11,-77,.8]],hf=(n,t)=>{const e=new oi;e.absarc(0,0,.7,n,t),e.absarc(0,0,.48,t,n,!0);const i=new ri(e,{depth:.2,curveSegments:10,bevelEnabled:!1});return i.translate(0,0,-.1),i},Lr=(n,t)=>(e,i,s)=>I(e,s??t,i?n.clone().multiply(i):n,0,.05),pi={ring:(n,t)=>{const e=Lr(n,t);return[e(hf(0,6.28)),e(new ve(.24,.16,.2),p(0,-.72,0),_.b0)]},broken:(n,t)=>{const e=q(0,6);return[Lr(n,t)(hf(e,e+q(3,5)))]},lid:(n,t)=>{const e=Lr(n,t);return[e(hf(0,6.28)),e(new Q(.5,.5,.06,12),p(0,0,0,Math.PI/2),_.k0),...[-.27,0,.27].map(i=>e(new ve(2*Math.sqrt(.23-i*i),.12,.18),p(0,i,0)))]},torso:(n,t)=>{const e=Lr(n,t);return[e(rn([[.12,.7],[.34,.56],[.34,.1],[.26,-.2],[.44,-.62]],7)),e(C(.62,.12,.54,.02),p(0,-.2,0),_.b0),e(new Q(.07,.08,.3,5),p(0,.8,0),_.k0)]},arm:(n,t)=>{const e=Lr(n,t);return[e(new Q(.08,.1,.85,5),p(0,.4,0)),e(new Q(.06,.08,.8,5),p(.24,-.3,0,0,0,.7),_.k1),e(C(.24,.18,.22,.02),p(.52,-.6,0,0,0,.7),_.b0),e(C(.08,.42,.12,.02),p(.56,-.88,0,0,0,.15)),e(C(.08,.42,.12,.02),p(.78,-.72,0,0,0,1.2))]},leg:(n,t)=>{const e=Lr(n,t);return[e(new Q(.07,.09,1.1,5),p(0,.2,0)),e(new Tn(.13,5,4),p(0,.75,0),_.b0),e(C(.22,.14,.46,.02),p(0,-.38,.1))]}},vv=["broken","lid","torso","torso","arm","arm","leg"];function wA(n){const t=$e(es),e=(...s)=>n.clone().multiply(Ri(...s)),i=[...pi.torso(e(0,.75,0,0,.35,0),t),...pi[on()<.35?"lid":"broken"](e(q(-.15,.15),2.2,-.35,q(-.5,.5),q(.1,.5),q(-.7,.7)),t)];for(const s of[-1,1])on()<.8&&i.push(...pi.leg(e(s*.24,.28,.7,s*.25,-1.45,0),t)),on()<.65&&i.push(...pi.arm(e(s*.52,.75,.05,s>0?0:Math.PI,0,.1,.9),t));return i}function bA(){for(let n=0;n<_1;n++){const[t,e]=as(n%2?14:-14,9-n/_1*92,q(.9,2.3)),i=Math.max(0,Ce(t,e));He(t,e)<.6||ke("tall",e,...wA(Ri(t,i+.12,e,Ve+q(-.8,.8),q(-.1,.3),q(-.2,.2),q(1,1.15))))}}function _v(n,t,e,i,s=1){const r=n==="ring"||n==="broken"||n==="lid"?Ri(t,e,i,Ve+q(-.9,.9),q(.35,1.25),q(-.6,.6),s):Ri(t,e,i,q(0,6.3),q(-1.4,1.4),q(-1.4,1.4),s);ke("tall",i,...pi[n](r,$e(es)))}function EA(){for(let n=0;n<xA;n++){const t=q(-19,21),e=q(-90,14),i=He(t,e);i<MA||i>yA||on()>tt(.42,.16,$c(t,e))||_v($e(vv),t,Ce(t,e)+q(.35,.85),e,q(.95,1.25))}}function TA(){for(const[n,t,e]of SA){const[i,s]=as(n,t,1.9*e+.5);for(let o=0;o<15*e;o++){const r=q(0,6.3),a=Math.sqrt(on())*1.7*e,c=(1-a/(1.7*e))*1.7*e*(.5+.5*$c(i,s)),l=i+Math.cos(r)*a,u=s+Math.sin(r)*a;_v($e(vv),l,Math.max(0,Ce(l,u))+.3+c*q(.6,1),u,q(1,1.2))}}}const zr={x:-9.5,z:-19.5,h:13,tip:[-8.6,12,-31.5]};function df(n,t,e,i,s,o){const r=[t,e].map(x=>[x[0],x[1],x[2]]),a=[0,1,2].map(x=>r[1][x]-r[0][x]),c=Math.hypot(...a),l=Math.abs(a[1])<c*.5,u=l?[-a[2]/Math.hypot(a[0],a[2]),0,a[0]/Math.hypot(a[0],a[2])]:[1,0,0],f=l?[0,1,0]:[0,0,1],h=(x,g,m)=>[0,1,2].map(w=>r[0][w]+a[w]*x+(u[w]*g+f[w]*m)*i),d=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],v=Math.round(c/s);for(let x=0;x<4;x++){ke("tall",n,I(Et(h(0,...d[x]),h(1,...d[x]),.12),o));for(let g=0;g<v;g++){const m=d[(x+1)%4],w=g%2?[d[x],m]:[m,d[x]];ke("tall",n,I(Et(h(g/v,...w[0]),h((g+1)/v,...w[1]),.055),_.k1))}}}function AA(){const{x:n,z:t,h:e,tip:i}=zr,s=Ce(n,t)-.5,o=[n,e-1,t],r=[i[0]-n,i[2]-t],a=Math.hypot(...r),c=[n-r[0]/a*6,e-.8,t-r[1]/a*6],l=Math.atan2(r[0],r[1]);ke("tall",t,I(C(4,1.4,4,.12),_.k2,p(n,s+.4,t,0,l),s+2));const u=Rn("tall",t,p(n,s,t,0,l));u(C(4.4,.3,4.4,.06),_.k1,p(0,.1,0)),u(C(2.6,.3,2.6,.06),_.r0,p(0,1.2,0)),Xd(u,null,1.65,1.15,8,.12),Wd(u,p(0,1.2,.95),e-s-2.6),df(t,[n,s,t],o,1.7,1.7,_.r1),df(t,o,i,1.2,1.5,_.r1),df(t,o,c,1.2,1.5,_.r0);const f=Rn("tall",t,p(n,e-1,t,0,l));f(C(2.6,2.1,2.8,.12),_.k3,p(.2,1.4,0)),f(C(2.8,.25,3.2,.05),_.r0,p(.2,2.6,0)),f(C(2,.9,.1,.02),"#15110d",p(.2,1.6,1.42));for(const d of[-.5,.5])f(C(.1,.9,.16,.02),_.r0,p(.2+d,1.6,1.46));f(C(3.4,.16,4,.04),_.k1,p(.2,.32,.2)),ya(f,p(.2,.4,.2),[[1.6,0,-1.9],[1.6,0,1.9],[-1.6,0,1.9],[-1.6,0,-1.9]]),f(C(2.2,2,1.8,.1),_.k1,p(0,-.5,-5.6));for(const d of[-.7,0,.7])f(C(.2,2.1,1.95,.04),_.k2,p(d,-.5,-5.6));f(C(2.4,.2,2,.04),_.r0,p(0,.5,-5.6));const h=[n,e+4.2,t];ke("tall",t,I(Et(o,h,.16),_.k2));for(const d of[.55,.95])ke("tall",t,I(Et(h,[n+r[0]*d,e-.6,t+r[1]*d],.045),_.k0));ke("tall",t,I(Et(h,c,.045),_.k0))}const au={from:[17,6,-41.5],to:[2.4,3,-35.2],w:1.9},Ph={x:-13.2,z:-61,yaw:1.05};let v0;const xv=new Cn({color:"#ff8a2e"});function RA(){const[n,t]=as(9,1,2.1),e=Rn("tall",t,Ri(n,Math.max(0,Ce(n,t))+.95,t,.5,0,1.15));e(C(2.2,.14,3.2,.03),_.k2,p(0,-.6,0));for(const i of[-1,1]){e(C(.14,1.3,3.2,.03),_.r1,p(i*1.1,0,0,0,0,-i*.14)),e(C(2.2,1.3,.14,.03),_.r0,p(0,0,i*1.55));for(const s of[-1,1])e(new Q(.42,.42,.16,10),_.k0,p(i*.75,-.9,s,0,0,Math.PI/2))}for(let i=0;i<9;i++){const s=n-.8-on()*1.4,o=t+q(-1.4,1.8);ke("tall",o,...pi[$e(["ring","broken","lid","torso"])](Ri(s,Math.max(0,Ce(s,o))+q(.2,.7),o,q(-.6,1),q(.6,1.4)),$e(es)))}}function CA(){const{from:n,to:t,w:e}=au,i=t[0]-n[0],s=t[2]-n[2],o=Math.hypot(i,s),r=[-s/o,i/o],a=(x,g,m=0)=>[n[0]+i*x+r[0]*g,n[1]+(t[1]-n[1])*x+m,n[2]+s*x+r[1]*g],c=(n[2]+t[2])/2,l=Math.atan2(i,s),u=Math.atan2(t[1]-n[1],o),f=Math.hypot(o,t[1]-n[1]),h=a(.5,0);ke("tall",c,I(C(e-.2,.14,f,.03),"#211b15",Ri(...h,l,u)));for(const x of[-1,1]){ke("tall",c,I(C(.2,.46,f+.4,.04),_.r1,Ri(...a(.5,x*e/2,.04),l,u)));for(let g=.06;g<1;g+=.29){const m=a(g,x*e/2,-.1),w=a(g,x*e*.75);if(w[1]=Ce(w[0],w[2])-.3,ke("tall",c,I(Et(w,m,.13),_.k2)),x>0){const S=a(g,-e*.75*x/1);S[1]=w[1]+.8,ke("tall",c,I(Et(S,m,.06),_.k1))}}}for(let x=.02;x<1;x+=.09)ke("tall",c,I(Et(a(x,-e/2,-.16),a(x,e/2,-.16),.13,6),_.k3));ya((x,g,m)=>ke("tall",c,I(x,g,m)),null,[.08,.28,.48,.68,.88].map(x=>a(x,e/2+.05,.22)),_.k3);const d=Rn("tall",c,p(...a(.72,e/2+.75,-.3),0,l));d(C(.9,.8,1.5,.08),_.r0,p(0,0,0));for(let x=-2;x<=2;x++)d(C(.96,.7,.08,.02),_.k1,p(0,0,x*.26));d(new Q(.3,.3,.5,10),_.b0,p(0,0,.95,Math.PI/2));const v=Rn("tall",c,p(t[0]-.5,0,t[2]+.1,0,l));for(const x of[-1,1])v(C(.14,2.5,1.9,.03),_.k3,p(x*1.05,1.15,0,0,0,-x*.12),1.6),v(C(2.1,2.3,.14,.03),_.k2,p(0,1.05,x*.9),1.6);v(C(2.5,.18,.18,.03),_.b0,p(0,2.2,1))}function PA(){const{x:n,z:t,yaw:e}=Ph,i=Ce(n,t)-.4,s=p(n,i,t,0,e),o=Rn("tall",t,s);o(rn([[3.7,0],[3.7,.8],[3.1,1.1],[3.4,3.2],[2.9,5.6],[1.6,7.6],[1.35,10.5],[1.7,10.7],[1.7,11.5],[1.2,11.5],[1.1,9.5]],12),_.r1,null,i+3);for(const[c,l]of[[3.5,2.4],[3.25,4.4],[2.05,7]])o(rn([[c-.2,-.16],[c+.12,-.16],[c+.12,.16],[c-.2,.16]],12),_.k1,p(0,l,0));for(const[c,l]of[[3.62,2.4],[3.37,4.4]])Xd(o,null,c,l,24,.09);o(new Q(4.1,4.1,.16,16),_.k2,p(0,5,0)),o(new Q(4.2,4.2,.1,16),_.k1,p(0,4.88,0));for(let c=0;c<8;c++){const l=.39+c*.785;o(Et([Math.sin(l)*3.2,3.9,Math.cos(l)*3.2],[Math.sin(l)*4,4.85,Math.cos(l)*4],.1),_.k1)}ya(o,null,aE(4,5.06,14,.62,6.1)),Wd(o,p(Math.sin(.4)*4.12,.6,Math.cos(.4)*4.12,0,.4),5.2);for(const c of[-.9,.95,2.4]){const l=p(0,6.5,0,0,c);o(new Q(.42,.5,1.2,10),_.k2,l.clone().multiply(p(0,0,2.6,.9))),o(new Q(.56,.56,.16,10),_.b0,l.clone().multiply(p(0,.36,3.05,.9)))}o(C(2.5,.4,1,.06),_.k1,p(0,3,3.1));for(const c of[-1,1])o(C(.42,2.7,1,.06),_.k1,p(c*1.15,1.7,3.1));sr(o,null,[-1.05,3,3.62],[1.05,3,3.62],5,.09);for(const c of[-1,1])sr(o,null,[c*1.15,.8,3.62],[c*1.15,2.6,3.62],4,.08);o(C(3,.24,1.3,.05),_.r0,p(0,3.3,3.15,.15)),o(C(2.2,.5,2.4,.06),_.k2,p(0,.4,3.7,.1));for(const c of[-.5,0,.5])o(C(.13,2.4,.13,.02),_.k0,p(c,1.8,3.62));v0=new me(new gn(1.95,2),xv),v0.position.set(0,1.8,3.43);const r=new ce;r.applyMatrix4(s),r.add(v0),_t.add(r);for(let c=0;c<9;c++)o(C(q(.7,1.4),.22,q(.6,1.2),.06),c%3?_.k0:"#8a3f16",p(q(-.8,.8),.45-c*.03,4.6+c*.2,.05,q(0,3),.05));const a=(c,l,u,f)=>ke("tall",t,I(Et(c,l,u,9),f));a([n,i+8.6,t],[n+1.5,i+9.4,t-4],.62,_.b0),a([n+1.5,i+9.4,t-4],[n+3.8,i+7.4,t-8],.62,_.r0);for(const[c,l]of[[-2.9,.4],[2.9,.2],[-2.2,-2]])o(pn(.26,6,7),_.k3,p(c,3,l))}function LA(){const t=[Cs(()=>{}),Cs(()=>{})],e=(o,r)=>a5(t[o<4?0:1],-67.3,r),i=[[-.95,.42,_.k3],[0,.56,_.r1],[.98,.34,_.b0]],s=(o,r)=>{const a=Ce(o,-67.3)-.4;for(const c of[-1,1])e(o,I(Et([o-.7,a,-67.3+c*1.9],[o,r,-67.3+c],.17),_.k2)),e(o,I(Et([o+.7,a,-67.3+c*1.9],[o,r,-67.3+c],.17),_.k2));e(o,I(Et([o,(a+r)/2,-67.3-1.5],[o,r-.4,-67.3+1.2],.08),_.k1)),e(o,I(C(.5,.35,3.4,.05),_.r0,p(o,r,-67.3)))};s(-18,6.4),s(-10.2,6.4),s(19,6.4);for(const[o,r,a]of i){const c=q(-7.6,-6),l=6.55+r;e(-30,I(Et([-30,l,-67.3+o],[c,l-.15,-67.3+o],r,9),a)),e(c,I(Et([c,l-.15,-67.3+o],[c+.7,l-1.5,-67.3+o+q(-.3,.3)],r,9,r*.8),a));for(let f=-28;f<c-1;f+=3.4)e(f,I(Et([f,l,-67.3+o],[f+.3,l,-67.3+o],r*1.2,9),_.k1));const u=[q(9.6,11.5),0,-67.3+o*1.5+q(-.5,.5)];u[1]=Math.max(0,Ce(u[0],u[2]))+r*.7,e(34,I(Et([34,l,-67.3+o],[18.4,l,-67.3+o],r,9),a)),e(18.4,I(Et([18.4,l,-67.3+o],u,r,9),a));for(const f of[.3,.62,.93]){const h=v=>18.4+(u[0]-18.4)*v,d=v=>[h(v),l+(u[1]-l)*v,-67.3+o+(u[2]- -67.3-o)*v];e(18,I(Et(d(f),d(f+.03),r*1.2,9),_.k1))}}}function IA(){Cs(RA),Cs(AA),au.thing=Cs(CA),Ph.thing=Cs(PA),ni(v0,Ph.thing),LA()}const DA=[[-9,-4,3],[13,-20,2.6],[-9,-40,2.6],[12,-58,2.6],[12,-78,2.4]],UA=1.3,NA=[[-7,2],[8,-12],[-6,-29],[3,-44],[-9,-57],[10,-50],[-3,-70],[11,-71]],Mv=3.4,FA=26,OA=[[-6,-9.5,1.7,4.6],[8,-45,1.7,5],[-6,-80,1.6,5]],Lh=6,kA=.045,zA=new Ct("#d8480e"),yv=[],Sv=[],wv=[];let lo,Ir=1,Ih=0,x1=0;const BA=(n,t,e,i)=>{const s=Lt(n,Ac);return s.position.set(t,e,i),_t.add(s),ni(s),s};function HA(){const n=[I(new Q(.26,.26,.4,8),_.b0,p(0,0,0,Math.PI/2))];for(let e=0;e<4;e++)n.push(I(C(.8,1.05,.07,.02),_.b0,p(0,0,0,0,0,e*1.5708).multiply(p(0,.72,0,0,.5))));const t=Lt(n,Ac).geometry;for(const[e,i,s]of DA){const[o,r]=as(e,i,s),a=Ri(o,Ce(o,r)+1.5,r,Ve+q(-.4,.4),.6),c=Cs(()=>{const f=Rn("tall",r,a);for(const h of[-1,1])f(C(.3,3.3,1,.05),_.k3,p(h*1.5,0,0)),f(C(2.8,.3,1,.05),_.k3,p(0,h*1.5,0));f(new ve(2.8,2.8,.1),"#15110d",p(0,0,-.44)),f(C(2.9,.07,.07,.01),_.k1,p(0,.5,.42)),f(C(2.9,.07,.07,.01),_.k1,p(0,-.5,.42)),f(C(2.4,1.6,.8,.08),_.k2,p(0,-1.5,-.5))}),l=new me(t,Ac);l.receiveShadow=!0;const u=new ce;u.applyMatrix4(a),u.add(l),_t.add(u),ni(u,c),yv.push(l)}}function M1(n,t,e,i,s=[]){const o=[];for(let a=0;a*.3<i;a++)o.push(I(new nn(.15,.045,3,6),_.k1,p(0,-a*.3-.15,0,0,a%2*1.57,0,O(.75,1.25,1))));o.push(I(new nn(.28,.08,4,8,4.4),_.b0,p(0,-i-.3,0,0,0,-2.4)));const r=BA([...o,...s],n,t,e);Sv.push({m:r,ph:n*1.7,w:1.9/Math.sqrt(i)})}function VA(){const[n,t,e]=zr.tip,i=.9,s=zr.x+(n-zr.x)*i,o=zr.z+(e-zr.z)*i;M1(s,t-.4,o,5.4,[...pi.torso(p(0,-7,0,.2,.4,.25,1.3),es[0]),...pi.arm(p(.55,-7.4,0,0,.4,.2,1.2),es[1]),...pi.broken(Ri(-.1,-5.6,.1,.5,.3,0,1.2),es[0])]);for(const[r,a,c,l]of OA){const[u,f]=as(r,a,c),h=Math.max(0,Ce(u,f));Cs(()=>{for(let d=0;d<3;d++){const v=d*2.094+.4;ke("tall",f,I(Et([u+Math.cos(v)*1.3,h-.4,f+Math.sin(v)*1.3],[u,h+l,f],.1),_.k3))}}),M1(u,h+l-.1,f,l*.5,pi[$e(["ring","lid"])](Ri(0,-l*.5-1.1,0,Ve,.2),$e(es)))}}function GA(){for(const[n,t]of NA){const[e,i]=as(n,t,.7),[s,o]=as(n,t,2.6),r=Math.max(0,Ce(e,i));Cs(()=>{ke("tall",i,I(Et([s,r+.5,o],[e,r+.5,i],.24,7),_.k3)),ke("tall",i,I(Et([e,r+.4,i],[e,r+1.2,i],.24,7),_.k3)),ke("tall",i,I(Et([e,r+1.1,i],[e,r+1.3,i],.34,7),_.b0))}),wv.push({p:O(e,r+1.35,i),t:q(0,Mv)})}}function WA(){const n=p(0,0,0),t=Lt([...pi.torso(p(0,.42,-.3,1.45,0,0),es[0]),...pi.lid(p(0,.2,.95,-Math.PI/2+.25,0,0),es[1]),...pi.arm(n.clone().multiply(p(.55,.3,-.2,1.4,0,.3)),es[2])]).geometry;lo=new Gi(t,Ac,Lh),lo.castShadow=lo.receiveShadow=!0,lo.frustumCulled=!1,_t.add(lo),ni(lo,au.thing)}function bv(){const{from:n,to:t}=au,e=Math.atan2(t[0]-n[0],t[2]-n[2]),i=Math.atan2(t[1]-n[1],Math.hypot(t[0]-n[0],t[2]-n[2]));for(let s=0;s<Lh;s++){const o=(Ih+s/Lh)%1,r=Math.max(0,o-.95)/.05;lo.setMatrixAt(s,Ri(n[0]+(t[0]-n[0])*o-r*.4,n[1]+(t[1]-n[1])*o+.08-r*r*2.6,n[2]+(t[2]-n[2])*o,e+Math.sin(s*7)*.35,i-r*.8))}lo.instanceMatrix.needsUpdate=!0}function XA(){HA(),VA(),GA(),WA(),bv()}function qA(n){Ir=Ie(Ir,L.halt?0:1,.9,n),x1+=n*UA*Ir,yv.forEach((e,i)=>e.rotation.z=-x1*(1+i*.13)-i);const t=ir?.015:.05+(L.wind||0)*.2;for(const e of Sv)e.m.rotation.z=Math.sin(L.time*e.w+e.ph)*t+(L.wind||0)*.12,e.m.rotation.x=Math.sin(L.time*e.w*.8+e.ph*2)*t*.6;Ir>.01&&(Ih=(Ih+n*kA*Ir)%1,bv()),xv.color.copy(zA).multiplyScalar((1.15+.3*Math.sin(L.time*1.7)+.12*Math.sin(L.time*7.3))*(.12+.88*Ir));for(const e of wv)e.t-=n,!(e.t>0)&&(e.t=.16,!L.halt&&L.mode!=="open"&&e.p.distanceTo(M.p)<FA&&Re.emit({p:e.p.clone(),v:O(.5,2.4,.2),l:1.5,s0:.25,s1:1.5,a:.3,dr:.8}),(e.n=(e.n||0)+1)%6===0&&(e.t=Mv))}const y1=24,$A="#35463f",YA=1.15,KA=5,di=[[0,5],[0,-2],[3,-16],[-3,-28],[-3,-41],[0,-53],[1.6,-64.6],[3,-74],[5,-78.4]],ZA=[[-5,-4.5],[7.5,-9],[-4,-20],[2.5,-27],[-8,-42],[4.5,-44],[6.5,-62],[-3,-68],[9.5,-69],[9,-79]],jA=[-2.4,-9.6,-13,-21.2,-24.8,-43.4,-46.6,-60,-62.4,-67,-69.6],JA=[-28.7,-34.25,-39.8],S1=5.2,w1=1.5,QA=1.25,_c=di.map(()=>0);for(let n=1;n<di.length;n++)_c[n]=_c[n-1]+Math.hypot(di[n][0]-di[n-1][0],di[n][1]-di[n-1][1]);function Zi(n,t){let e=1e9,i=0;for(let s=1;s<di.length;s++){const[o,r]=di[s-1],a=di[s][0]-o,c=di[s][1]-r,l=Math.min(1,Math.max(0,((n-o)*a+(t-r)*c)/(a*a+c*c))),u=Math.hypot(n-o-a*l,t-r-c*l);u<e&&([e,i]=[u,_c[s-1]+(_c[s]-_c[s-1])*l])}return i}const t4=n=>{const t=di.findIndex((o,r)=>r&&o[1]<=n),[e,i]=[di[t-1],di[t]],s=(n-e[1])/(i[1]-e[1]);return{x:e[0]+(i[0]-e[0])*s,yaw:Math.atan2(i[0]-e[0],i[1]-e[1])}},_0=$n({roughness:.7,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-4});{const n=_0.onBeforeCompile;_0.onBeforeCompile=t=>{n(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float lit;varying float vLit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLit=lit;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vLit;uniform vec3 uGuide;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=uGuide*vLit;`),t.uniforms.uGuide={value:new Ct(jd)}},_0.customProgramCacheKey=()=>"guide"}const Ev=[];function $l(n,t){const e=La(n),i=new A0(new Float32Array(t.length),1);e.setAttribute("lit",i);const s=new Gi(e,_0,t.length);t.forEach((o,r)=>s.setMatrixAt(r,o.m)),s.receiveShadow=!0,s.frustumCulled=!1,_t.add(s),Ev.push({list:t,lit:i})}const no=(n,t)=>I(n,$A,t,0,.03);function e4(){const n=[],t=[],e=[],i=[];for(const[o,r]of ZA){const[a,c]=as(o,r,.62),l=p(a,0,c,0,Ve),u=Rn("tall",c,l);u(C(.42,.3,.42,.05),_.k1,p(0,.12,0)),u(Et([0,0,0],[0,2.5,0],.07,6),_.k2),u(Et([-.1,2.35,0],[.62,2.45,0],.045,5),_.k2),u(C(.38,.07,.38,.02),_.k1,p(.5,2.28,0)),u(C(.34,.06,.34,.02),_.k1,p(.5,1.82,0)),n.push({m:l,t:Zi(a,c),kind:"way"})}$l([no(C(.24,.4,.24,.04),p(.5,2.05,0)),no(C(.2,.12,.2,.02),p(0,1.72,0)),no(C(.24,.62,.04,.01),p(-.13,1.36,.09,.1,0,-.2)),no(C(.18,.42,.04,.01),p(.07,1.48,.11,.16,0,.14))],n);for(const o of jA){const{x:r,yaw:a}=t4(o);t.push({m:p(r,.05,o,0,a),t:Zi(r,o),kind:"arrow"})}$l([-1,1].map(o=>no(C(.46,.02,1.7,.005),p(o*.48,0,0,0,-o*.8))),t);for(const o of JA)e.push({m:p(-3,.05,o),t:Zi(-3,o),kind:"pad"});$l([-1,1].flatMap(o=>[-1,1].flatMap(r=>[no(C(1.1,.02,.17,.005),p(o*(S1/2-.55),0,r*w1/2)),no(C(.17,.02,.5,.005),p(o*S1/2-o*.08,0,r*(w1/2-.25)))])),e),ou.forEach((o,r)=>{for(const a of[-1,1])i.push({m:p(-3+a*4.6,5.3,o.z+.98),t:Zi(-3,o.z),kind:"press",i:r})});const s=p(1.55,0,-64.6,0,-.14);for(let o=0;o<3;o++)i.push({m:s.clone().multiply(p((o-1)*1.5,5.32,.62)),kind:"gate",i:o});i.push({m:p(bn.x-1.5,2.62,bn.z+.35),kind:"valve"}),$l([no(C(.42,.42,.24,.09))],i)}function n4(){var n;return Nc()?Zi(5,-78.4):L.got>=3?Zi(3,-74):Ko.length?Math.min(...Ko.map(t=>Zi(t.p.x,t.p.z))):(n=vn[0])!=null&&n.alive?Zi(vn[0].p.x,vn[0].p.z):Zi(0,-53)}const i4=n=>(L.time+ou[n].ph)%3.5;function s4(n,t,e){if(L.mode!=="play"&&L.mode!=="wake")return 0;const i=ir?.8:.8+.2*Math.sin(L.time*3.2-(n.t??0)*.55);if(n.kind==="way"||n.kind==="arrow"){const o=n.t-t;return e<t-2?n.kind==="way"&&o<1&&n.t>e-1?i:0:o>-1.5&&n.t<e+1?i*Mt(y1,y1*.6,o):0}const s=e>n.t-1&&Math.abs(n.t-t)<14;return n.kind==="pad"?s&&n.t>t-1.6?.75:0:n.kind==="press"?s&&i4(n.i)<QA&&!L.halt?1.3:0:n.kind==="gate"?L.got>n.i&&M.p.z>-67?1.2:0:Nc()?i*1.3:0}function o4(n){const t=Zi(M.p.x,M.p.z),e=n4();for(const{list:i,lit:s}of Ev)i.forEach((o,r)=>s.array[r]=Ie(s.array[r],s4(o,t,e)*YA,KA,n)),s.needsUpdate=!0}const r4=.9,Dh=[{z:-9,mul:[1.05,.97,.9],low:[.012,0,-.004],sat:1.04},{z:-26,mul:[.95,1.02,1],low:[-.012,.002,.006],sat:.8},{z:-44,mul:[1.02,.9,.86],low:[.022,-.004,-.004],sat:1.06},{z:-64,mul:[1,.96,.95],low:[.03,.006,-.012],sat:.96},{z:-999,mul:[1,1,1],low:[0,0,0],sat:1}],a4=Dh[Dh.length-1],_s={mul:[1,1,1],low:[0,0,0],sat:1};let b1=!0;function c4(n){const t=L.mode==="open"||L.mode==="sky",e=t?a4:Dh.find(s=>M.p.z>s.z),i=(s,o)=>b1?o:Ie(s,o,t?3:r4,n);for(let s=0;s<3;s++)_s.mul[s]=i(_s.mul[s],e.mul[s]),_s.low[s]=i(_s.low[s],e.low[s]);_s.sat=i(_s.sat,e.sat),b1=!1,zs.uniforms.mul.value.fromArray(_s.mul),zs.uniforms.low.value.fromArray(_s.low),zs.uniforms.sat.value=_s.sat}const io={x0:-34,x1:40,z0:-111,z1:33},Yl={x0:-78,x1:74,z0:-170,z1:66},so=4,l4=620,tp=[{r:175,n:46,h:[16,44],dark:.66},{r:235,n:54,h:[32,78],dark:.82}],u4=150,Tv=tp.map(()=>new Cn({fog:!1})),f4=new Cn({color:"#c98534",fog:!1});function h4(){const n=[],t=(s,o)=>Ce(s,o)-(s>io.x0&&s<io.x1&&o>io.z0&&o<io.z1?1.2:.05);for(let s=Yl.x0;s<Yl.x1;s+=so)for(let o=Yl.z0;o<Yl.z1;o+=so){if(s>io.x0&&s+so<io.x1&&o>io.z0&&o+so<io.z1)continue;const r=(a,c)=>[s+a*so,t(s+a*so,o+c*so),o+c*so];n.push(...r(0,0),...r(0,1),...r(1,0),...r(1,0),...r(0,1),...r(1,1))}const e=new Ge;e.setAttribute("position",new Qt(n,3)),e.setAttribute("uv",new Qt(new Float32Array(n.length/3*2),2));const i=Lt([I(e,"#372e27")]);i.castShadow=!1,_t.add(i)}function d4(){var t;const n={};for(let e=0,i=0;e<9e3&&i<l4;e++){const s=q(-56,44),o=q(-128,32);if(He(s,o)<11||s>-21&&s<23&&o>-97&&o<19&&He(s,o)<12)continue;i++;const r=on(),a=q(1.6,3),c=r<.4?C(q(.7,1.7),q(.4,1.2),q(.6,1.5),.07):r<.6?C(q(1,2.4),.1,q(.8,1.7),.03):r<.78?pn(q(.2,.42),q(1.4,3.4),6):r<.9?d2(q(1.6,3.6)):Jr(.55,1.2),l=p(s,Ce(s,o)+q(0,.5)*a,o,q(-.7,.7),q(0,6.3),q(-.7,.7),a);(n[t=`${s<-20?"l":"r"}${Math.floor(o/40)}`]??(n[t]=[])).push(I(c,$e(["#2e2722","#3a312a","#443a31","#4a3024"]),l))}for(const e in n){const i=Lt(n[e],Ia);i.castShadow=!1,_t.add(i)}}function p4(){const n=[];tp.forEach(({r:i,n:s,h:o,dark:r},a)=>{const c=[];for(let u=0;u<s;u++){const f=-Math.PI*(u/(s-1))+q(-.02,.02),h=Math.cos(f)*i,d=-60+Math.sin(f)*i,v=on(),x=q(...o)*(v<.3?1.25:1),g=q(8,17),m=p(h,x/2-6,d,0,-f+Math.PI/2);if(v<.3)c.push(I(new Q(g*.13,g*.2,x,7),"#fff",m,0,0)),c.push(I(new Q(g*.17,g*.17,2,7),"#fff",p(h,x-7,d),0,0));else if(c.push(I(new ve(g,x,8),"#fff",m,0,0)),v<.6?c.push(I(new ve(g*.5,x*.3,6),"#fff",p(h,x-5,d,0,-f+Math.PI/2),0,0)):v<.8&&c.push(I(new Q(0,g*.6,x*.2,4),"#fff",p(h,x*1.1-6,d,0,.8-f),0,0)),a===0)for(let w=0;w<6;w++)n.push([h,d,f,q(-g*.38,g*.38),q(x*.35,x*.9)-6])}const l=Lt(c,Tv[a]);l.castShadow=l.receiveShadow=!1,l.renderOrder=-9+(1-a),l.userData.dark=r,_t.add(l)});const t=new Gi(new gn(.7,1),f4,Math.min(u4,n.length)),e=new cn;for(let i=0;i<t.count;i++){const[s,o,r,a,c]=n[Math.floor(i*n.length/t.count)];e.position.set(s-Math.sin(r)*a-Math.cos(r)*4.3,c,o+Math.cos(r)*a-Math.sin(r)*4.3),e.rotation.y=-r-Math.PI/2,e.updateMatrix(),t.setMatrixAt(i,e.matrix)}t.frustumCulled=!1,_t.add(t)}function m4(){h4(),d4(),p4()}function g4(){tp.forEach((n,t)=>Tv[t].color.copy(_t.fog.color).multiplyScalar(n.dark))}function v4(){pA(),_A(),bA(),EA(),TA(),IA(),XA(),e4(),c5(),m4()}function _4(n){qA(n),o4(n),c4(n),g4()}const x4=2,Av=[3,4,6],M4=6,y4=n=>{const t=ie.stacks[Av.indexOf(n)];return 1-Mt(t,t+x4,L.cin)};function S4(n){for(const t of Av){const e=Ud[t],i=y4(t);i<.04||Math.random()>n*M4*(.5+i*.5)||Re.emit({p:O(e[0],Ce(e[0],e[1])+e[3],e[1]),v:O(.7,1.6+2.4*i,.2).add(Ke(.35*i)),l:12,s0:.4+2*i,s1:1+8*i,a:.4+.45*i,c:"#33291f",dr:.1})}}function w4(n){if(L.mode==="sky")return S4(n);for(const t of Ud)if(Math.random()<n*2.2&&Math.abs(t[1]-ae.position.z)<60){const e=Ce(t[0],t[1])+t[3];Re.emit({p:O(t[0],e,t[1]),v:O(1.2,2.2,.3).add(Ke(.4)),l:5,s0:2,s1:7,a:.32,c:"#75644f",dr:.1})}if(Math.random()<n*2.6){const t=M.p.x+q(-12,12),e=M.p.z+q(-12,8);He(t,e)>-1&&Re.emit({p:O(t,.5,e),v:O(.7,.25,.2),l:6,s0:2,s1:5.5,a:.17,c:"#a8947a",dr:.05})}Math.random()<n*2&&Re.emit({p:O(-8.6,2.2,-7),v:O(.6,2.6,.2),l:2,s0:.3,s1:1.8,a:.3})}const Rv=.15,b4=.13,E4=.6,T4=.3,A4=.2,R4=.35,C4=.6,P4=.5,L4=.1;let Cv=0,ba=!1;const ep=n=>{M.heat=Math.min(1,M.heat+n),ba=M.heat>=1,Cv=0},I4=()=>ep(b4),D4=()=>{ep(Rv),M.power=1+R4*M.heat},U4=()=>{ep(Rv),M.burst=M.heat,M.power=1+C4*M.heat,M.heat*=A4,ba=!1};function Pv(){M.st="idle",ba&&(ba=!1,M.st="vent",M.t=0,M.combo=0,M.heat=L4,Y5())}function N4(n){M.st==="dead"&&(M.heat=0,ba=!1),(Cv+=n)>E4&&(M.heat=Ee(M.heat-T4*n,0,1)),M.heat<1&&(ba=!1)}const F4=7,O4=26,k4=.12,z4=95,B4=[O(-.2,2.2,-.46),O(.2,2.02,-.46)],np=new ce;np.add(Lt([I(new Q(.19,.19,.62,9),_.k2,p(0,1.55,-.42,0,0,Math.PI/2)),I(new Q(.215,.215,.07,9),_.b1,p(-.2,1.55,-.42,0,0,Math.PI/2)),I(new Q(.215,.215,.07,9),_.b1,p(.2,1.55,-.42,0,0,Math.PI/2)),I(pn(.06,.6,7),_.k1,p(-.2,1.92,-.46)),I(pn(.06,.42,7),_.k1,p(.2,1.83,-.46)),I(C(.3,.12,.1,.02),_.k0,p(0,1.55,-.62))],cs));Jt.add(np);const Lv=new Cn({color:"#000"});for(const n of[1.525,1.575]){const t=new me(new ve(.24,.025,.02),Lv);t.position.set(0,n,-.675),np.add(t)}let pf=0;const H4=n=>Jt.localToWorld(B4[n].clone()),sa=n=>O(-Math.sin(M.yaw)*n,0,-Math.cos(M.yaw)*n),Uh=(n,t,e)=>Re.emit({p:H4(n).add(Ke(.05)),v:t,c:"#cf9f66",dr:2,...e});function V4(n,t){an.updateWorldMatrix(!0,!1);const e=I5.clone().applyMatrix4(an.matrixWorld);for(let i=0;i<n;i++){const s=i%2?1:-1,o=O(Math.cos(M.yaw)*s,.35,-Math.sin(M.yaw)*s).multiplyScalar(t*(.4+Math.random()*.8));Re.emit({p:e.clone(),v:o.add(sa(t*.35)),l:.3+Math.random()*.3,s0:.16,s1:1.1,a:.6,c:"#e0c7a2",dr:5})}}let Dr=2;function G4(){if(!_o())return;const n=el[M.combo-1],t=M.t-n.wind;t<0?Dr=0:(Dr===0&&t>.03||Dr===1&&t>n.swing+.05)&&(V4(Dr?8:14,Dr?6:11),Dr++)}function W4(){Jt.updateWorldMatrix(!0,!1);const n=6+Math.round(M.burst*16);for(let t=0;t<n;t++)Uh(t%2,sa(3+Math.random()*6*M.burst+1).add(Ke(1.2)),{l:.45+Math.random()*.45,s0:.25,s1:1.1+M.burst,a:.55});for(let t=0;t<n;t++)Yc.emit({p:M.p.clone().add(sa(-1.6)).setY(1.3).add(Ke(.2)),v:sa(-6-Math.random()*9).add(Ke(2)),l:.2+Math.random()*.25,s0:.3,s1:.05,a:2.4,c:"#ff9a3c",dr:3})}function X4(n){G4();const t=M.st==="vent";p0.value=Ie(p0.value,M.heat,t?3.5:F4,n);const e=p0.value;Lv.color.setRGB(.05+3*e,.012+1.35*e*e,.003+.4*e*e*e),Jt.updateWorldMatrix(!0,!1);const i=t?z4*Math.max(0,1-M.t/.65):e>k4&&L.mode==="play"?O4*e*e+2:0;for(pf+=i*n;pf>1;pf--){const s=Math.random()<.5?0:1;t?Uh(s,sa(1.5+Math.random()*2).add(O((s?1:-1)*Math.cos(M.yaw)*3.5,5+Math.random()*4,(s?-1:1)*Math.sin(M.yaw)*3.5)).add(Ke(.8)),{l:.6+Math.random()*.6,s0:.25,s1:2,a:.6}):Uh(s,sa(.6+e).add(O(0,1.4+e*3,0)).add(Ke(.3)),{l:.5+e*.6,s0:.12+e*.1,s1:.5+e*.9,a:.3+e*.3})}}const el=[{wind:.05,swing:.09,link:.19,end:.32},{wind:.05,swing:.09,link:.19,end:.32},{wind:.13,swing:.08,link:9,end:.42}],q4=.4,$4=[1,1,2],E1=6.5,Y4=1.7,K4=1.25,Z4=1.1,j4=1.6,T1=24,J4=.02,A1=new h2,Q4=new co(O(0,1,0),0);let Nh=0,Br=5,O0=!1;const _o=()=>M.st==="atk"&&(M.combo===3||M.rush),Iv=()=>Sa[L.got].reach*(M.combo===3?1.2:1),tR=()=>M.st==="atk"&&M.combo<3&&M.t>el[M.combo-1].link,R1=(n,t)=>{let e=null,i=n;for(const s of vn)if(s.alive&&s.rise>.8){const o=s.p.distanceTo(M.p);o<i&&(!t||Math.cos(Math.atan2(s.p.x-M.p.x,s.p.z-M.p.z)-M.yaw)>.7)&&(i=o,e=s)}return e&&{e,d:i}};function eR(n){L.atk=0,M.rush=M.st==="dodge",M.combo=M.st==="atk"||Nh>0?M.combo%3+1:1,M.st="atk",M.t=0,M.hits.clear(),O0=!1,Nh=M.combo===3?0:q4;let t;if(Bs.on){A1.setFromCamera(new rt(Bs.x/innerWidth*2-1,1-Bs.y/innerHeight*2),ae);const e=O();A1.ray.intersectPlane(Q4,e)&&(M.yaw=Math.atan2(e.x-M.p.x,e.z-M.p.z)),t=R1(E1,!0)}else n!==null&&(M.yaw=n),t=R1(E1),t&&(M.yaw=Math.atan2(t.e.p.x-M.p.x,t.e.p.z-M.p.z));Br=t?Ee((t.d-Y4*t.e.k)*9,1,22):7,M.rush&&(Br=Math.max(Br,t?Math.min(T1,t.d*9):T1)),M.combo===3?(Br=Math.max(Br,11),U4()):D4()}function nR(){O0=!0,M.v.set(Math.sin(M.yaw),0,Math.cos(M.yaw)).multiplyScalar(Br),ze(.2,1.8,_o()?700:1300),_o()&&(W2(M.combo===3?.6+M.burst*.4:.4),W4())}function iR(){const n=Iv(),t=M.combo===3,e=Math.sin(M.yaw),i=Math.cos(M.yaw);for(const s of vn)if(s.alive&&s.rise>.8&&!M.hits.has(s)){const o=s.p.clone().sub(M.p).setY(0),r=o.length(),a=o.x*e+o.z*i,c=Math.abs(o.x*i-o.z*e),l=r<1.4&&a>-.3,u=s.big?.5:0;r<n+u&&(l||(t?a>0&&c<K4+u:a/r>.1))&&(M.hits.add(s),ev(s,$4[M.combo-1]*Sa[L.got].dmg*M.power*(M.rush?j4:1),r>0?o.normalize():O(e,0,i),t||M.rush))}!Si.done&&Nc()&&!M.hits.has(Si)&&M.p.distanceTo(bn)<n+Z4&&(M.hits.add(Si),Q2(O(bn.x,2,bn.z+.9),O(e,0,i),L.got,t,!_o()),eA())}function sR(n){if(M.st!=="atk"){M.st!=="dodge"&&(Nh-=n);return}const t=el[M.combo-1];M.v.multiplyScalar(Math.exp(-(O0?9:16)*n)),!O0&&M.t>=t.wind&&nR(),M.t>t.wind+J4&&M.t<t.wind+t.swing+.05&&iR(),M.st==="atk"&&M.t>t.end&&Pv()}const nl=40,oR=3.2,Dv=new gn(1,1).rotateX(-Math.PI/2),xc=new A0(new Float32Array(nl*2).fill(1),2);Dv.setAttribute("age",xc);const Ea=new Gi(Dv,new Le({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec2 age;varying vec2 p,v;void main(){p=uv-.5;v=age;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p,v;float h(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5);}
     float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){float q=n(p*7.+v.y*40.);float a=smoothstep(1.,.25,length(p)*2.+(q-.5)*.8);
      float hot=smoothstep(.1,0.,v.x)*smoothstep(.55,1.15,a*.8+q*.45);
      gl_FragColor=vec4(mix(vec3(.012,.009,.007),vec3(.34,.06,.008),hot),a*.85*smoothstep(1.,.45,v.x));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`}),nl);Ea.frustumCulled=!1;Ea.renderOrder=3;_t.add(Ea);const ho=new cn;ho.scale.setScalar(0);ho.updateMatrix();for(let n=0;n<nl;n++)Ea.setMatrixAt(n,ho.matrix);let Kl=0;function Uv(n,t,e){ho.position.set(n.x,.045,n.z),ho.rotation.y=t,ho.scale.set(e,1,e*1.5),ho.updateMatrix(),Ea.setMatrixAt(Kl,ho.matrix),Ea.instanceMatrix.needsUpdate=!0,xc.setXY(Kl,0,Math.random()),Kl=(Kl+1)%nl}function rR(n){for(let t=0;t<nl;t++)xc.setX(t,Math.min(1,xc.getX(t)+n/oR));xc.needsUpdate=!0}const aR=3,cR=.9,Nv=1.35,Fv=.35,C1=3.6,lR=9,P1=12,uR=2.7,fR=.9,po=.4,Ov=.12,hR=1,xe={e:null,t:0,n:0,atk:0,kick:0,press:null,thr:-1};function dR(n){let t=n.distanceTo(pe.p)<P1?{small:!0}:null,e=t?n.distanceTo(pe.p):P1;for(const i of ou){const s=Math.hypot(n.x-Ee(n.x,-5,-1),n.z-i.z);s<e&&(e=s,t={b:i,side:n.z>i.z?1:-1})}return t}function pR(n){const{small:t,b:e,side:i}=xe.press;if(t){const s=n.p.clone().sub(pe.p).setY(0).normalize();return pe.p.clone().addScaledVector(s,.35).addScaledVector(vi,.25)}return O(Ee(n.p.x,-5,-1),0,e.z+i*(e.y>3?.7:uR))}function mR(n){xe.e||L.mode!=="play"||M.inv>0||M.st==="dodge"||M.st==="dead"||(Object.assign(xe,{e:n,t:0,n:0,atk:L.atk,kick:0,thr:-1,press:dR(n.p)}),n.st="hold",n.t=0,n.glow=3,n.v.set(0,0,0),M.st="held",M.t=0,M.inv=0,M.v.set(0,0,0),L.shake=Math.max(L.shake,.35),L.slow=.08,un(.8),Kt(130,.3,.2,"square",70),Pn(M.p.clone().setY(1.7),10),ta("mash",4))}function Fh(n){const t=xe.e;xe.e=null,M.p.y=0,Jt.rotation.z=0,M.st==="held"&&(M.st="idle",M.t=0),t.alive&&t.st==="hold"&&(t.st=n,t.t=0),jc()}function gR(n){const t=M.p.clone().sub(n.p).setY(0).normalize();Fh("stagger"),M.inv=cR,M.v.copy(t).multiplyScalar(9),n.v.copy(t).multiplyScalar(-6),L.shake=Math.max(L.shake,.4),L.slow=.08,un(1.3),ze(.5,2.4,900),Pn(M.p.clone().setY(1.6),24),Mn(n.p.clone().setY(2),6,2.4)}function vR(n,t){const e=pR(n),i=e.clone().sub(n.p).setY(0),s=i.length(),o=Nv*n.k;n.yaw=Ai(n.yaw,Math.atan2(i.x,i.z),5,t);const r=Ee((s-o)*5,-C1,C1);n.p.x+=Math.sin(n.yaw)*r*t,n.p.z+=Math.cos(n.yaw)*r*t,n.rg.rotation.x+=r*t*2.1,xe.press.small&&M.p.distanceTo(e)<.7&&sv()}function _R(n){return xe.thr+=n,xe.thr<po?tt(Fv,2.2,Mt(0,po,xe.thr)):tt(2.2,0,Math.min(1,(xe.thr-po)/Ov))}function xR(n){const t=xe.e;if(!t)return;if(M.st!=="held"||!t.alive||t.st!=="hold"||L.mode!=="play")return Fh("rest");if(xe.t+=n,L.atk>xe.atk&&L.atk>0&&(xe.n++,xe.kick=1,L.atk=0,L.shake=Math.max(L.shake,.12),un(1+xe.n*.12),Pn(M.p.clone().setY(M.p.y+1.5),6)),xe.atk=L.atk,xe.n>=aR&&xe.thr<po)return gR(t);xe.kick=Ie(xe.kick,0,9,n);let e=Fv;xe.thr>=0?e=_R(n):xe.press&&xe.t<lR?vR(t,n):xe.t>fR&&(xe.thr=0,ze(po,1.8,600),Kt(180,po,.12,"sawtooth",420));const i=Nv*t.k,s=Math.sin(L.time*34)*(.03+xe.kick*.13);P0(t.p,.8*t.k),M.p.set(t.p.x+Math.sin(t.yaw)*i,Ie(M.p.y,e,xe.thr>=po?60:14,n),t.p.z+Math.cos(t.yaw)*i),M.v.set(0,0,0),M.yaw=Ai(M.yaw,t.yaw+Math.PI,10,n),Jt.rotation.z=s,xa.forEach((o,r)=>o.rotation.x=Math.sin(L.time*13+r*Math.PI)*(.3+xe.kick*.6)),t.b.rotation.z=s*.8,t.glow=3+xe.kick*2,t.grip={x:.4+xe.kick*.16,y:(M.p.y+1.35)/t.k,z:1.3,jaw:.1+xe.kick*.3,lean:.12},xe.thr>po+Ov&&(Fh("rest"),M.p.y=0,tv(t.p,12,hR),Mn(M.p.clone().setY(.2),12,3),L.shake=Math.max(L.shake,.6),Kt(70,.4,.4,"sine",32))}const kv=n=>n.big?.72:.52,MR=n=>kv(n)-n.t,L1=1.3,yR=["act","hold"];function SR(n,t){if(!n.alive)return;n.t+=t,n.flash=Math.max(0,n.flash-t*14);const e=M.p.clone().sub(n.p).setY(0),i=e.length()||.01,s=n.big?3.6:2.7;if(n.st==="sleep"){n.g.position.set(n.p.x,-3.6*n.k,n.p.z),n.rise=0;return}n.st==="rise"&&(n.rise=Ee(n.t/1.1,0,1),Math.random()<.5&&Mn(n.p.clone().setY(.2),1,1.6),n.rise>=1&&(n.st="chase",n.t=0));const o=d=>n.yaw=Ai(n.yaw,Math.atan2(e.x,e.z),d,t);let r=.8,a=0;const c=M.st!=="dead"&&L.mode==="play";if(n.st==="idle")n.yaw+=Math.sin(n.t*.6)*.4*t,c&&i<9&&(n.st="chase",n.t=0,Kt(300,.25,.12,"square",480));else if(n.st==="chase")o(5),a=n.big?4:5,r=1.3,c||(a=0),xe.e&&i<4.5&&(a=0),c&&!xe.e&&i<s*.86&&n.t>.3&&(n.st="wind",n.miss=!1,n.t=0,Kt(220,.5,.1,"sawtooth",620));else if(n.st==="wind"){const d=kv(n);n.t<d*.75&&o(5),r=1.4+n.t/d*5,n.t>d&&(n.st="lunge",n.t=0,n.did=!!n.miss,n.v.set(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(n.big?16:14),ze(.25,2.4,500))}else n.st==="lunge"?(r=5,!n.did&&n.t<.26&&i<s*.8&&(e.x*Math.sin(n.yaw)+e.z*Math.cos(n.yaw))/i>.35&&(n.did=!0,mR(n)),n.st==="lunge"&&n.t>.3&&(n.st=n.miss?"stagger":"rest",n.miss=!1,n.t=0,n.big&&(L.shake=Math.max(L.shake,.3),Mn(n.p.clone().setY(.2),6,3)))):n.st==="rest"?(r=.4,n.t>(n.big?1:.95)&&(n.st="chase",n.t=0)):n.st==="stun"?(r=.2,n.t>(n.big?.22:.42)&&(n.st="chase",n.t=.1)):n.st==="stagger"?(r=.25+.6*(Math.sin(n.t*40)>0),n.t>L1&&(n.st="chase",n.t=0)):(n.st==="act"||n.st==="hold")&&(r=n.glow);yR.includes(n.st)||(n.grip=null),n.v.multiplyScalar(Math.exp(-6*t)),n.p.addScaledVector(n.v,t),a&&(n.p.x+=Math.sin(n.yaw)*a*t,n.p.z+=Math.cos(n.yaw)*a*t,n.rg.rotation.x+=a*t*2.1),n.rg.rotation.x+=Math.hypot(n.v.x,n.v.z)*t*1.5;for(const d of vn)if(d!==n&&d.alive&&d.rise>.5){const v=n.p.clone().sub(d.p),x=v.length(),g=1.25*(n.k+d.k)*.5*1.4;x<g&&x>0&&n.p.addScaledVector(v.divideScalar(x),(g-x)*.5)}P0(n.p,.8*n.k),n.g.position.set(n.p.x+(n.st==="stun"?Math.sin(L.time*70)*.05:0),-3.6*n.k*(1-Mt(0,1,n.rise)),n.p.z),n.g.rotation.y=n.yaw,GE(n,t),DE(n,t);const l=n.st==="wind"?Mt(0,.5,n.t):0,u=n.st==="lunge"?1:n.st==="rest"?1-Mt(0,.5,n.t):0,f=n.grip,h=n.st==="stagger"?1-Mt(.5,L1,n.t):0;n.b.rotation.x=Ie(n.b.rotation.x,-l*.34+u*.5+(n.st==="stun"?-.35:0)+(a?.08:0)+(f?f.lean:0)-h*.4,16,t),n.b.rotation.z=Ie(n.b.rotation.z,Math.sin(n.t*9)*.32*h,20,t),n.b.position.y=Math.sin(L.time*9+n.home.x)*.018,n.h.rotation.y=Math.sin(L.time*1.4+n.home.z)*(f?0:.18)+Math.sin(n.t*13)*.5*h;for(const d of n.arms){const v=f?O(d.s*f.x,f.y,f.z):O(d.s*tt(tt(.98,1.55,l),.62,u),tt(tt(1.05,2.1,l),1.3,u),tt(tt(.62,.25,l),1.65,u)),x=f?f.jaw:Math.max(l,n.st==="lunge"?1:0)*.75+h*.5;d.jaws.forEach((w,S)=>w.rotation.y=Ie(w.rotation.y,(S?1:-1)*x,18,t)),d.h.lerp(v,1-Math.exp(-(u?30:10)*t));const g=O(d.s*.78,1.85,0),m=g.clone().lerp(d.h,.5).add(O(d.s*.3,.12,-.12));Xi(d.a,g,m),Xi(d.f,m,d.h),d.cl.position.copy(d.h),d.cl.rotation.set(u||f?0:.3-l,-d.s*.25,0)}n.mg.color.copy(n.tint).multiplyScalar(r),n.m.emissive.setRGB(1,.72,.42).multiplyScalar(n.flash*.5),n.mark.material.opacity=l*.4,l&&(n.mark.position.set(n.p.x,.07,n.p.z),n.mark.rotation.z=n.yaw-Math.PI/2,n.mark.scale.setScalar(s+1.1)),n.hp<n.max*.6&&Math.random()<t*9&&Re.emit({p:n.p.clone().add(O(0,2.4*n.k,0)),v:O(.4,1.6,0),l:1.3,s0:.2,s1:1.1,a:.5,c:"#4a4037"})}const wR=38,x0=.3,bR=.4,ER=.08,TR=.7,Oh={k:{value:0},t:{value:0}},AR=new Q(.02,.085,1,8,4,!0).rotateX(-Math.PI/2).translate(0,0,-.5),RR=new Le({transparent:!0,depthWrite:!1,side:Pe,blending:si,uniforms:Oh,vertexShader:"uniform float t;varying float d;void main(){d=-position.z;vec3 q=position;q.xy=vec2(q.x,q.y)*(1.+.2*sin(t*120.+d*14.));gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:"uniform float k;varying float d;void main(){vec3 c=mix(vec3(1.5,1.25,.95),vec3(1.,.36,.07),smoothstep(0.,.45,d));gl_FragColor=vec4(c*k*smoothstep(1.,.3,d),1.);}"}),CR=[-1,1].map(n=>{const t=new me(AR,RR);return t.position.set(n*.2,.32,-.15),t.renderOrder=8,t.visible=!1,gi.add(t),t}),kh=O(),PR=()=>M.cool<=0,LR=()=>M.st==="dodge"&&M.t>ER;function IR(n){L.dod=0,M.st="dodge",M.t=0,M.cool=bR,n!==null&&(M.yaw=n),M.v.set(Math.sin(M.yaw),0,Math.cos(M.yaw)).multiplyScalar(wR),I4(),W2(.8);const t=M.p.clone().setY(.2),e=O(-Math.sin(M.yaw),.12,-Math.cos(M.yaw));or(t,e,16,{sp:22,spread:.4,c:"#ffb066"});for(let i=0;i<7;i++)Mn(t,1,.8,{v:e.clone().multiplyScalar(3+Math.random()*6),c:"#8a7458",s1:1.3,a:.38});zE(MR),Uv(M.p,M.yaw,1.5),kh.copy(M.p)}function DR(n){const t=M.st==="dodge",e=t?Mt(0,.04,M.t)*(1-Mt(x0*.6,x0,M.t)):0;Oh.t.value=L.time,Oh.k.value=e;for(const i of CR)i.visible=e>.01,i.scale.set(1,1,.4+1.7*e);if(t){if(M.v.multiplyScalar(Math.exp(-4.6*n)),M.p.distanceTo(kh)>TR&&(Uv(M.p,M.yaw,.7+.5*e),kh.copy(M.p)),n>.004){const i=Math.sin(M.yaw),s=Math.cos(M.yaw);for(const o of[-.2,.2])Qc({p:O(M.p.x+s*o-i*.7,.2+Math.random()*.25,M.p.z-i*o-s*.7),v:O(-i*7+(Math.random()-.5)*4,Math.random()*2,-s*7+(Math.random()-.5)*4),l:.12+Math.random()*.16,w:.06,c:"#ff9a4a",g:12});Mn(M.p.clone().setY(.2),1,.5,{c:"#5e5042",s0:.25,s1:1,a:.26,l:.45})}M.t>x0&&Pv()}}const UR=.95,zh={c:{value:new Ct},k:{value:0}},zv=new Q(UR,.12,1,28,1,!0);zv.translate(0,.5,0);const As=new me(zv,new Le({transparent:!0,depthWrite:!1,side:Pe,blending:si,uniforms:zh,vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c*k*(.5-.32*y)*smoothstep(1.,.86,y),1.);}"}));As.frustumCulled=!1;As.renderOrder=8;As.visible=!1;_t.add(As);const NR=O(0,1,0);function FR(n,t,e,i){if(As.visible=i>.01,!As.visible)return;const s=t.clone().sub(n),o=s.length()||.01;As.position.copy(n),As.quaternion.setFromUnitVectors(NR,s.divideScalar(o)),As.scale.set(1,o+.5,1),zh.c.value.set(e),zh.k.value=i}const cu="#4c93ff",OR=()=>[Hn([[-.5,.36,.3,.32],[-.18,.25,.2,.22],[.3,.37,.3,.28],[.56,.42,.2,.28]],"#33291f"),Hn([[.02,.33,.34,.2],[.5,.44,.3,.26]],_.r1,Os),Hn([[-.56,.42,.38,.3],[-.26,.29,.27,.2]],_.k3,Os),I(C(.62,.09,.48,.03),_.b0,p(0,-.2,0)),I(new Q(.07,.09,.34,7),_.k0,p(0,.7,0)),...Ma(1,.46,.44,.2,_.k3,_.r0),...iu([[-.3,.42,.22],[.3,.42,.22],[0,.1,.35]],.028),bo([[-.36,.42,.05],[-.62,.3,.12],[-.6,-.1,.1],[-.72,-.35,.16]],.035,_.k0),bo([[-.36,.4,-.04],[-.52,.15,0],[-.46,-.2,.05]],.025,_.b1),I(new Q(.09,.07,.48,7),_.k2,p(.2,-.74,0,.1)),I(new Tn(.1,7,5),_.b0,p(.2,-1,0)),I(new Q(.06,.08,.42,7),_.k1,p(.2,-1.2,0,.12)),I(C(.19,.13,.38,.03),_.k0,p(.2,-1.42,.05)),I(new Q(.09,.07,.4,7),_.k2,p(-.2,-.7,0,-.2)),I(new Q(.03,.03,.2,5),_.b1,p(-.2,-.95,.06,-.3)),I(new Q(.07,.08,.5,7),_.k2,p(.56,.15,0,0,0,.18)),I(new Tn(.09,7,5),_.b0,p(.61,-.12,0)),I(new Q(.06,.05,.44,7),_.k1,p(.62,-.34,.04,.15)),I(C(.13,.17,.11,.03),_.b0,p(.62,-.6,.08))],kR=1.75;function zR(){const n=new ce,t=new ce,e=new ce;n.add(t,e),t.add(Lt(OR()));const i=eu({open:!0,color:"#6d5946",dark:"#4a3a2c"});return i.lid.visible=!1,i.g.scale.setScalar(kR),e.add(i.g),i.g.add(Lt([I(C(.13,.15,.02,.008),_.r1,p(.13,.46,.2,-.75,.55,.3)),I(C(.05,.22,.03,.008),_.k0,p(-.16,.45,.17,-.7,-.6,.5))])),e.position.y=.95,_t.add(n),{g:n,light:s=>i.lit(s*1.5*(.85+.15*Math.sin(L.time*9)*Math.sin(L.time*23))),crush:s=>{t.scale.set(tt(1,1.5,s),1,tt(1,.16,s)),e.rotation.set(-2.26*s,0,.3*s),e.position.set(.1*s,tt(.95,2.15,s),.2*s)},eye:O(0,1.45,.4)}}function BR(n,t){const e=[];[[0,.12,0,.1,0],[.5,.3,.35,-.12,.9],[-.25,.48,.1,.16,2.1],[.25,.68,-.1,-.2,3.6]].forEach(([s,o,r,a,c],l)=>{e.push(I(C(1.35,.13,.95,.04),[_.r1,_.k3,_.r0,_.k2][l],p(s,o,r,a,c,0))),e.push(...tu([_.k3,_.k2,"#6d5946",_.r1][l],_.k1,p(s+Math.cos(c)*.7,o+.05,r+.5,-.5+a,c,.4-a*3,1.25)))});const i=Lt(e);i.position.copy(n),i.rotation.y=t,_t.add(i),ni(i)}const HR=.9,VR=.88,GR=9,WR=7.5,Zl=.45,XR=.95,Bh=1.65,Hh=2.1,qR=.16,Bv=2.1,mf=1.25,I1=1.85,D1=2.75,$R=3.3,Hv=50,YR=18,KR=3.5,ZR=5,U1=1.6,Vh="#ffd7a0",Gh="#ff5a1c",jR=new Ct("#ff9430"),Vv=2.75,JR=.55,QR=1.35,tC=O(0,0,4),pt={st:"wait",t:0,hit:-1,e:null,junk:null,look:-1,lit:!1,alarm:-1,beam:0},tr=new vo(cu,0,7,1.6),k0=n=>Math.atan2(n.x,n.z);function eC(n){rT(),BR(pe.p.clone().addScaledVector(ks,-2.3).addScaledVector(vi,.9),Ve+.3),pt.e=n,pt.junk=zR(),_t.add(tr),n.st="act",n.hp+=Hv,n.p.copy(pe.p).addScaledVector(ks,Vv).addScaledVector(vi,.1),n.yaw=k0(ks),n.tint.set(Vh),n.glow=.9,Gv(0)}const N1=n=>{const t=n.clone().project(ae);return Math.abs(t.x)<HR&&Math.abs(t.y)<VR};function nC(){return L.mode!=="play"?!1:M.p.distanceTo(tC)>GR&&N1(pe.p.clone().setY(2))&&N1(pt.e.p.clone().setY(2.5))||M.p.distanceTo(pt.e.p)<WR}function Gv(n){const{e:t,junk:e}=pt,i=Mt(Zl,Zl+.5,n),s=Mt(XR,Bh,n),o=Mt(Bh,Hh,n),r=k0(ks),a=r-Math.PI*s;t.yaw=a,t.p.copy(pe.p).addScaledVector(ks,Vv-JR*o).addScaledVector(vi,.1);const c=tt(tt(.55,2.05,i),.42,o);t.grip={x:tt(.75,.42,Mt(.05,Zl,n)),y:c+.15,z:tt(1.3,1.55,o),jaw:.7*(1-Mt(.1,Zl,n)),lean:tt(.35,.05,i)+o*.3};const l=QR+.55*o;e.g.position.set(t.p.x+Math.sin(a)*l,c,t.p.z+Math.cos(a)*l),e.g.rotation.set(tt(tt(-1.15,.1,i),1.42,o),Ve,Math.sin(n*7)*.09*i*(1-o),"YXZ")}const sc=n=>{pt.junk.light(n),tr.color.set(cu),tr.intensity=9*n,tr.position.copy(pt.junk.g.localToWorld(pt.junk.eye.clone())).add(O(vi.x*.5,.7,vi.z*.5))};function iC(){pt.e.hp>pt.e.max&&(pt.e.hp=Math.max(1,pt.e.hp-Hv)),pt.hit=0,Pn(pt.junk.g.localToWorld(pt.junk.eye.clone()),14,cu,4),Kt(740,Bv,.1,"sine",70)}function sC(n){const{e:t}=pt,e=pt.hit,i=M.p.clone().sub(t.p).setY(0),s=i.length()<ZR,o=s?mf+.35:I1;if(t.grip={x:.95,y:1.05,z:.6,jaw:.25,lean:e<mf?.12:0},e>mf&&(pt.look<0&&(pt.look=e,Kt(110,.5,.12,"sawtooth",180)),t.yaw=Ai(t.yaw,k0(i),s?9:6,n)),e>o&&!pt.lit&&Math.abs(qc(t.yaw-k0(i)))<.35&&(pt.lit=!0,pt.alarm=e+(s?.45:D1-I1),Kt(1400,.05,.12,"square",900),ze(.15,1,2400),Pn(Wh(),10,cu,2.5)),pt.lit){const r=Mt(pt.alarm-.06,pt.alarm+.06,e);e>pt.alarm&&e-n<=pt.alarm&&(t.tint.set(Gh),L.shake=Math.max(L.shake,.12),Kt(300,.25,.14,"square",480),Kt(300,.25,.14,"square",480,.3)),t.glow=tt(3,5,r),r>0&&(t.grip={x:1.45,y:2,z:.5,jaw:.75,lean:-.15}),e>pt.alarm+($R-D1)&&(t.st="chase",t.t=0)}}const Wh=()=>M.p.clone().setY(2.95);function oC(n){const t=pt.lit&&pt.e.p.distanceTo(M.p)<YR&&pt.e.alive&&["act","chase"].includes(pt.e.st)&&L.mode==="play";pt.beam=Math.max(0,Math.min(1,pt.beam+(t&&pt.e.st==="act"?n*7:-n*1.6))),t||(pt.beam=0);const e=pt.hit>pt.alarm,i=pt.e.p.clone().add(O(Math.sin(pt.e.yaw)*.35,2.75,Math.cos(pt.e.yaw)*.35));FR(i,Wh(),e?Gh:Vh,pt.beam*(e?1.1:.6)),pt.lit&&(tr.color.set(e?Gh:Vh),tr.intensity=pt.beam*16,tr.position.copy(Wh()).add(O(-Qi[0],.4,-Qi[1])))}function rC(n){const t=pe.p.clone().sub(M.p).setY(0),e=t.length();pt.e.st!=="act"||pt.lit||e<1||e>16||Ms.addScaledVector(t.divideScalar(e),Math.min(KR,e*.5)*4.5*n*(pt.st==="work"?Mt(0,.6,pt.t):1))}function aC(n){const t=pt.junk.g;pt.t+=n,t.position.y=Math.max(.35,t.position.y-pt.t*14*n),t.rotation.x=tt(t.rotation.x,1.45,1-Math.exp(-7*n)),sc(1-Mt(.2,U1,pt.t)),pt.t>U1+.1&&(pt.st="done")}function cC(n){const t=pt.e;if(t.st!=="act"&&t.tint.lerp(jR,1-Math.exp(-1.2*n)),pt.st==="done"&&!pt.beam)return;pt.hit<0&&pt.st!=="drop"&&t.st==="stun"&&(t.st="act",t.v.set(0,0,0));const e=t.alive&&t.st==="act";if(pt.st==="wait")t.t=0,sc(1),e?nC()&&(pt.st="work",pt.t=0,pe.onHit=()=>pt.st==="fed"&&iC(),un(.7),ze(.6,1.6,700),Kt(120,Bh,.13,"sawtooth",240),Mn(pt.junk.g.position.clone(),6,2)):pt.st="drop";else if(pt.st==="work")pt.t+=n,e?(Gv(Math.min(pt.t,Hh)),pt.t>=Hh&&(pt.st="fed",sv())):(pt.st="drop",pt.t=0),sc(1);else if(pt.st==="fed")if(pt.hit<0)e&&(t.p.addScaledVector(ks,n*1.2),t.grip={x:.8,y:.9,z:1,jaw:.6,lean:.1}),sc(1);else{pt.hit+=n,pt.junk.crush(Mt(0,qR,pt.hit)),e&&sC(n);const i=1-Mt(.35,Bv,pt.hit);pt.lit?pt.junk.light(i):sc(i*(pt.hit<1&&Math.sin(pt.hit*47)>.55?.35:1)),!e&&i<=0&&(pt.st="done")}else pt.st==="drop"&&aC(n);(pt.st==="work"||pt.st==="fed")&&rC(n),oC(n)}function lC(){X2(0,-5.2);const n=Vo(4,-18,{drop:!0,grp:1});Vo(-5,-54,{grp:2,sleep:!0}),Vo(5,-56,{grp:2,sleep:!0}),Vo(0,-60,{grp:2,sleep:!0}),Vo(0,-57,{grp:3,sleep:!0,big:!0,drop:!0}),eC(n),ZT()}function uC(){if(L.wave===0&&M.p.z<-47&&L.mode==="play"){L.wave=1,L.cp=O(-2,0,-45);for(const n of vn)n.grp===2&&(n.st="rise",n.t=-Math.abs(n.home.x)*.08)}L.wave===1&&!vn.some(n=>n.grp===2&&n.alive)&&(L.wave=2,To(.9,()=>{for(const n of vn)n.grp===3&&(n.st="rise",n.t=0,L.shake=.6,Kt(50,1,.5,"sawtooth",35))}))}function fC(){L.mode==="play"&&(L.got===0&&L.time>1&&ta("move"),M.p.z<-9.5&&ta("attack"),M.p.z<-24&&ta("dash"))}function hC(){M.hp=4,M.st="idle",M.inv=1,M.v.set(0,0,0),M.p.copy(L.cp).setY(0),Jc();for(const n of vn)n.alive&&n.st!=="sleep"&&(n.p.copy(n.home),n.hp=n.max,n.st="chase",n.t=0,n.v.set(0,0,0));Ms.copy(M.p),ye("black").classList.add("off")}const Xh=9.4;function dC(n){var f;M.t+=n,M.inv-=n,M.cool-=n,M.st!=="vent"&&(L.atk-=n,L.dod-=n);let t=(fi.KeyD||fi.ArrowRight?1:0)-(fi.KeyA||fi.ArrowLeft?1:0)+Ss.x,e=(fi.KeyS||fi.ArrowDown?1:0)-(fi.KeyW||fi.ArrowUp?1:0)+Ss.y,i=Math.hypot(t,e);i>1&&(t/=i,e/=i,i=1);const{area:s}=L,o=(s==null?void 0:s.yaw)??Ve,r=s?s.bound:P0;L.mode!=="play"&&!s&&(t=e=i=0);const a=t*Math.cos(o)+e*Math.sin(o),c=-t*Math.sin(o)+e*Math.cos(o),l=M.st==="idle",u=i>.1?Math.atan2(a,c):null;if(L.mode==="play"&&(L.dod>0&&PR()&&(l||M.st==="atk")?IR(u):L.atk>0&&(l||tR()||LR())&&eR(u)),s&&(L.atk>0||L.dod>0)&&(L.atk>0&&((f=s.act)==null||f.call(s)),L.atk=L.dod=0),N4(n),DR(n),sR(n),M.st==="idle"?(M.v.x=Ie(M.v.x,a*Xh,18,n),M.v.z=Ie(M.v.z,c*Xh,18,n),u!==null&&(M.yaw=Ai(M.yaw,u,20,n))):M.st==="dodge"||M.st==="atk"||(M.st==="vent"?(M.v.multiplyScalar(Math.exp(-10*n)),M.t>P4&&(M.st="idle")):M.st==="hurt"?(M.v.multiplyScalar(Math.exp(-6*n)),M.t>.32&&(M.st="idle")):M.st==="dead"?(M.v.multiplyScalar(Math.exp(-5*n)),M.t>1.1&&M.t-n<=1.1&&ye("black").classList.remove("off"),M.t>1.8&&hC()):M.v.multiplyScalar(Math.exp(-8*n))),M.st!=="walkto"&&(M.p.addScaledVector(M.v,n),r(M.p,.5)),M.st!=="dodge"){for(const h of vn)if(h.alive&&h.rise>.5){const d=M.p.clone().sub(h.p).setY(0),v=d.length(),x=1.05*h.k+.1;v<x&&v>0&&(M.p.addScaledVector(d.divideScalar(v),x-v),P0(M.p,.5))}}}const pC=55,mC=13,gC=.32,vC=new Ci,_C=O(),xC=new On,F1=Sh.clone().setX(-Sh.x);let gf=0,Ya=0,vf=0;const Kn=(n,t,e,i,s,o,r,a)=>{n.position.lerp(_C.set(t,e,i),a),n.quaternion.slerp(vC.setFromEuler(xC.set(s,o,r,"YXZ")),a)},O1=(n,t,e,i,s)=>{const o=e.clone().lerp(i,.5).add(O(s*.12,-.08,-.16));Xi(n,e,o),Xi(t,o,i)};function lu(){O1(N2,F2,Sh,Qn.position,1),O1(Hd,Vd,F1,is.position,-1),Xi(O2,F1,an.position)}function MC(n,{run:t,dr:e,vt:i,act:s,thrust:o,wind:r,hit:a,sd:c,lean:l}){const u=Math.sin(M.walk),f=1-Math.exp(-(s?45:14)*n),h=1-Math.exp(-(a?400:s?70:13)*n),d=Math.sin(L.time*2)*.015;if(M.down>.4?Kn(Qn,.5,1.12,.42,1,0,0,f):o?Kn(Qn,.6,tt(1.35,1.5,a),tt(.45,-.5,a),1.2,0,0,f):s?Kn(Qn,.72,1.5,tt(.1,-.35,a),.6,0,-.6,f):i?Kn(Qn,.42,1.02,.5,1.2,0,0,f):e?Kn(Qn,.62,1.35,-.5,.6,0,0,f):Kn(Qn,.54-.08*t,1.08+.3*t+d,.08-u*.5*t,.3+t,0,-.1,f),M.down>.4?Kn(is,-.5,1.12,.42,1,0,0,f):Kn(is,-.54+.08*t,1.08+.3*t+d,.08+u*.5*t,.3+t,0,.1,f),o)Kn(an,tt(-.5,-.16,a),1.42,tt(-.75*r,.5,a),1.54-l,-Jt.rotation.y,0,h);else if(s){const x=tt(1.5*r,-1.25,a)*c;Kn(an,Math.sin(x)*.5-.14,1.36,Math.cos(x)*.5,1.54-l*.7,x,0,h)}else i?Kn(an,-.62,1.32,.3,2.75,0,0,h):M.down>.4?Kn(an,-.68,1.3,.1,1.72,.25,0,h):e?Kn(an,-.6,1.5,-.25,4.15,.12,0,h):Kn(an,-.66,1.42+d-.05*t,-.14+u*.16*t,2.42+t*1.35+u*.1*t,0,0,h);const v=s?Mt(s.wind+s.swing+.07,s.end,M.t):1;vf=o?a?Math.min(1,a*1.12)*(1-v):-.12*r:Ie(vf,0,16,n),s&&!o?Ya=gC:Ya=o?0:Ya-n,gf=Ie(gf,Ya>0?1:0,Ya>0?pC:mC,n),I2(vf,Ee(gf,0,1)),lu()}const yC=.95,k1=.55,SC=O();function Ur(n,t,e){[n,t].forEach(([i,s],o)=>{xa[o].rotation.x=tt(xa[o].rotation.x,i,e),Pc[o].rotation.x=tt(Pc[o].rotation.x,s,e)})}function wC(n,{run:t,dr:e,vt:i,act:s,thrust:o,hit:r,sd:a}){const c=1-Math.exp(-(s||e?45:20)*n);if(M.down>.1){const l=Math.min(1,M.down);Ur([-1.4*l,.25*l],[-1.55*l,.7*l],c)}else if(e)Ur([.25,.75],[1.05,.5],c);else if(o)Ur([.75*r,.25+.25*(1-r)],[-.95*r-.2,.85],c);else if(s)Ur(a>0?[-.6,.6]:[.5,.3],a>0?[.5,.3]:[-.6,.6],c);else if(i)Ur([-.55,.95],[.1,.6],c);else{const l=u=>{const f=M.walk+u*Math.PI;return[Math.sin(f)*yC*t-.12*t-.05,.1+t*(.35+.95*Math.max(0,Math.cos(f-.35))**1.5*1)]};Ur(l(0),l(1),t>.05?1:c)}xa.forEach((l,u)=>l.rotation.z=(u?1:-1)*(s||i?.16:.05))}function bC(n,t){const e=qc(Ve-M.yaw),i=L.mode==="play"||L.mode==="wake",s=i&&Math.abs(e)<2.2?Ee(e,-k1,k1):0,o=i?Math.max(0,Math.cos(e)):0;M.head=Ai(M.head,L.mode==="sky"?.7:s,L.mode==="sky"?2:10,n),mn.rotation.y=M.head-Jt.rotation.y*.8,mn.rotation.x=Ie(mn.rotation.x,M.down*.55-o*.3-(L.mode==="sky"?.6:0)-Jt.rotation.x*.6,9,n),mn.rotation.z=Math.sin(L.time*1.3)*.03+M.down*.2,Gs.openTo(1+Math.sin(M.walk*2)*.05*t-.25*Math.min(1,M.down)),B5(1-.75*Math.min(1,M.down)),z5.off.value.set(Math.sin(M.p.x*.09)*.2+Math.sin(M.head)*.08,Math.sin(M.p.z*.09)*.2),Jt.updateWorldMatrix(!0,!1),$s.position.copy(SC.set(0,2.3,.75).applyMatrix4(Jt.matrixWorld))}function Wv(n){const t=Math.hypot(M.v.x,M.v.z),e=M.st==="idle"||M.st==="walkto"?Ee(t/Xh,0,1):0,i=M.walk;M.walk+=t*n*1.25,e>.3&&Math.floor(i/Math.PI)!==Math.floor(M.walk/Math.PI)&&(ze(.07,.9,420,2),Kt(150,.06,.05,"triangle",90),e>.8&&Mn(M.p.clone().setY(.1),1,.5,{a:.2,s1:.9})),gi.position.copy(M.p),gi.rotation.y=M.yaw,M.down=Ie(M.down,M.st==="sleep"?1:M.st==="dead"?1.25:0,M.st==="sleep"?20:3.2,n);const s=M.st==="atk"?el[M.combo-1]:null,o=_o(),r={run:e,act:s,thrust:o,dr:M.st==="dodge"?Math.sin(Math.sqrt(Ee(M.t/x0,0,1))*Math.PI):0,vt:M.st==="vent"?1:0,wind:s?1-(1-Ee(M.t/s.wind,0,1))**2:0,hit:s?1-(1-Ee((M.t-s.wind)/s.swing,0,1))**3:0,sd:M.combo%2?-1:1,lean:0},{dr:a,vt:c,wind:l,hit:u,sd:f}=r;Jt.position.y=Math.abs(Math.sin(M.walk+.6))*.11*e-e*.12-a*.2-c*.2-(o?.14+.16*u:s?.13:0)-M.down*1.05+Math.sin(L.time*2)*.012,Jt.position.z=Ie(Jt.position.z,o?.25*u:0,30,n),r.lean=s?o?tt(-.14*l,.46,u):tt(-.05*l,.27,u):0,Jt.rotation.x=Ie(Jt.rotation.x,e*.34+a*.95+c*.5-M.down*.1+(M.st==="hurt"?-.45:0)+r.lean,s?40:a?26:14,n),o?Jt.rotation.y=tt(-.75*l,.5,u):s?Jt.rotation.y=tt(1*l,-.85,u)*f:Jt.rotation.y=Ie(Jt.rotation.y,Math.sin(M.walk)*.16*e,14,n),Jt.rotation.z=c*Math.sin(L.time*75)*.025*(1-M.t),D2.rotation.x=Math.sin(M.walk*2)*.02*e,wC(n,r),bC(n,e),MC(n,r),gi.visible=!(M.inv>0&&M.st!=="hurt"&&M.st!=="dead"&&Math.sin(L.time*40)>.3)}const oc={k:{value:0},a:{value:0},dir:{value:1},lv:{value:0}},Xv=(n,t)=>{const e=new me(n,new Le({transparent:!0,depthWrite:!1,side:Pe,blending:si,uniforms:oc,vertexShader:"varying vec3 p;varying vec2 w;void main(){p=position;w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;varying vec2 w;uniform float k,a,dir,lv;"+t}));return e.visible=!1,e.renderOrder=9,e.position.y=1.2,gi.add(e),e},qv=`float h(float x){return fract(sin(x*127.1)*43758.5);}
 vec3 ramp(float d){float q=clamp(lv/3.,0.,1.);
  vec3 deep=mix(vec3(.95,.07,.01),vec3(.03,.06,.95),smoothstep(0.,.4,q)),
   mid=mix(vec3(1.1,.34,.02),vec3(.05,.34,1.15),smoothstep(.2,.8,q)),
   core=mix(vec3(1.1,.95,.66),vec3(.72,.92,1.15),q);
  return d<.3?deep*(.5+d*1.6):d<.72?mix(deep,mid,(d-.3)/.2>1.?1.:(d-.3)/.2):mix(mid,core,smoothstep(.72,.84,d));}`,z1=Xv(new Wc(.3,1.08,96,6).rotateX(-Math.PI/2),`${qv}
   void main(){float r=length(p.xz),an=atan(p.x,p.z)*dir,b=(mix(-2.1,1.75,k)-an)/2.9;
   if(b<0.||b>1.)discard;
   if(r>1.){float e=1.045-abs(b-.25)*.05;if(abs(r-e)>.011*a||b>.62||h(floor(an*9.))<b*.9)discard;gl_FragColor=vec4(ramp(.55),1.);return;}
   float th=.6*a*smoothstep(0.,.1,b)*pow(1.-b,1.15),d=(r-(.985-th))/max(th,.001);
   if(d<0.||r>.985)discard;
   float line=floor(r*34.),cut=h(line);
   if(d<.8&&b>.18+cut*.75+.25*d)discard;
   if(d<.45&&h(line+7.)<.3)discard;
   gl_FragColor=vec4(ramp(d)*(1.-.35*b),1.);}`),EC=.7,B1=new gn(2,1,1,1).rotateX(Math.PI/2).translate(0,0,.5),qh=Xv(La([B1,B1.clone().rotateZ(Math.PI/2)]),`const float TIP=${EC};${qv}
   void main(){float v=p.z,x=(w.x-.5)*2.,s=abs(x);if(v>k||v<TIP*.38)discard;
   float wd=a*(v<TIP?.3+.26*smoothstep(TIP*.3,TIP,v):.56*pow(max((1.-v)/(1.-TIP),0.),1.3)),d=1.-s/max(wd,.001);
   if(d<0.||(v<TIP&&d>.62-.3*(v/TIP)))discard;
   float line=floor(x*20.);
   if(v<TIP*(.4+.5*h(line))||(d<.4&&h(line+3.)<.3))discard;
   gl_FragColor=vec4(ramp(v<TIP?d*1.1:.3+d*.62)*.75,1.);}`);qh.material.depthTest=!1;function TC(){const n=M.st==="atk",t=n&&el[M.combo-1],e=n?M.t-t.wind:-1;if(z1.visible=e>0&&!_o(),qh.visible=e>0&&_o(),e<=0)return;oc.k.value=1-(1-Ee(e/t.swing,0,1))**(_o()?4:2),oc.a.value=(1-Mt(t.swing,t.swing+.13,e))*Sa[L.got].slash,oc.dir.value=M.combo%2?1:-1,oc.lv.value=L.got;const i=Iv();z1.scale.setScalar(i+.2);const s=(.95+L.got*.16)*(1+M.burst*.3);qh.scale.set(s,s,i+.7)}const AC=5,RC=4,H1=O(),Nr=O(),Fr=O();function $v({pins:n,rows:t,seg:e,flare:i=0,push:s,drag:o=.95,wind:r=1,material:a}){const c=n.length,l=[];for(let S=0;S<t;S++)for(let y=0;y<c;y++)l.push({p:O(0,0,0),q:O(),r:S,c:y});const u=(S,y)=>l[S*c+y],f=[];for(let S=1;S<t;S++)for(let y=0;y<c;y++)f.push([u(S-1,y),u(S,y),e(S,y),S===1?0:.5]),y&&f.push([u(S,y-1),u(S,y),n[y].distanceTo(n[y-1])*(1+i*S/t),.5]);const h=new Ge;h.setAttribute("position",new dn(new Float32Array(l.length*3),3));const d=[];for(let S=0;S+1<t;S++)for(let y=0;y+1<c;y++){const z=S*c+y;d.push(z,z+c,z+1,z+1,z+c,z+c+1)}h.setIndex(d);const v=new me(h,a);v.frustumCulled=!1,v.castShadow=v.receiveShadow=!0,_t.add(v);const x=()=>n.forEach((S,y)=>u(0,y).p.copy(S).applyMatrix4(Jt.matrixWorld));function g(){for(const S of l)if(S.r){const y=u(S.r-1,S.c);S.p.copy(y.p).addScaledVector(Fr,.05),S.p.y-=e(S.r,S.c),S.q.copy(S.p)}}let m=!0;function w(S){Jt.updateWorldMatrix(!0,!1),Fr.set(-Math.sin(M.yaw),0,-Math.cos(M.yaw)),H1.copy(n[0]).applyMatrix4(Jt.matrixWorld);const y=m||H1.distanceTo(u(0,0).p)>RC;m=!1,x(),y&&g();const z=Math.min(S,.033),P=z*z*2,D=1+Math.sin(L.time*1.7)*.7,F=Math.hypot(M.v.x,M.v.z);for(const b of l){if(!b.r)continue;Nr.copy(b.p).sub(b.q).multiplyScalar(z?o:0),b.q.copy(b.p);const U=Math.sin(L.time*6-b.r*.9+b.c*.7)*(1.4+F*.5);b.p.add(Nr),b.p.x+=((1.6*D+U*.5)*r+Fr.x*(2+F*.5)-Fr.z*U)*P,b.p.z+=(.7*r+Fr.z*(2+F*.5)+Fr.x*U)*P,b.p.y+=(-9+F*.35+U*.5)*P}for(let b=0;b<AC;b++){for(const[U,G,W,K]of f){Nr.copy(G.p).sub(U.p);const et=Nr.length()||.001,Z=(W-et)/et;G.p.addScaledVector(Nr,Z*(1-K)),K&&U.p.addScaledVector(Nr,-Z*K)}for(const U of l){if(!U.r)continue;U.p.y<.08&&(U.p.y=.08);const G=U.p.x-M.p.x,W=U.p.z-M.p.z,K=Math.hypot(G,W);K<s[1]&&K>0&&U.p.y<s[0]+Jt.position.y&&(U.p.x=M.p.x+G/K*s[1],U.p.z=M.p.z+W/K*s[1])}x()}const{array:A}=h.attributes.position;l.forEach((b,U)=>b.p.toArray(A,U*3)),h.attributes.position.needsUpdate=!0,v.visible=gi.visible}return{up:w}}const Yv="#d9c08e",CC="#6e3020",Kv=n=>new Xc({color:n,roughness:.95,side:Pe,flatShading:!0});Jt.add(Lt([I(new nn(.19,.075,5,9),Yv,p(0,2.05,0,Math.PI/2+.14,0,0),0,.03),I(new nn(.16,.055,5,8),"#b99f70",p(.01,2.13,0,Math.PI/2-.1,.12,0),0,.03)],$n({side:Pe,roughness:.95,metalness:0})));const PC=$v({pins:[O(-.22,2.14,-.14),O(-.1,2,-.25)],rows:12,seg:()=>.24,flare:1.1,push:[2.2,.48],drag:.955,material:Kv(Yv)}),LC=[.8,1.05,.86,1.12,.84,1.06,.72],IC=$v({pins:[O(-.1,2,-.23),O(.06,2.04,-.26),O(.24,2.05,-.27),O(.4,2.05,-.23),O(.55,2.02,-.14),O(.63,1.98,0),O(.6,1.95,.15)],rows:8,seg:(n,t)=>.25*(n>5?LC[t]**3:1),flare:.9,push:[2.2,.56],drag:.95,wind:.7,material:Kv(CC)});function DC(n){PC.up(n),IC.up(n)}function us(n){for(const t in ss)ss[t].visible=t===n}const Nn={a:{x:-17,z:3,w:6.5,d:6,y:12},b:{x:-17,z:-14,w:6.5,d:5,y:13.2},c:{x:-17,z:-32,w:6.5,d:5,y:17},d:{x:17,z:-33,w:6.5,d:6,y:17}},Fn=1.15,il=[{kind:"plank",gate:0,pts:[[-14.6,12,-1.6],[-14.6,12,-3],[-14.6,13.2,-9],[-14.6,13.2,-10.4]]},{kind:"stair",pts:[[-12.6,13.2,-17.4],[-12.6,13.2,-19],[-12.6,17,-27],[-12.6,17,-28.4]]},{kind:"pipe",gate:1,pts:[[-12,17,-32.5],[-10.5,17,-32.5],[10.5,17,-32.5],[12,17,-32.5]]},{kind:"stair",pts:[[12.6,17,-37.4],[12.6,17,-41.5],[13.4,17,-41.5],[21.6,21.5,-41.5],[23.6,21.5,-41.5]]},{kind:"stair",pts:[[23.6,21.5,-41.5],[23.6,21.5,-45],[21.6,21.5,-45],[12,26,-45],[9.6,26,-45]]},{kind:"stair",pts:[[9.6,26,-45],[9.6,26,-46.2],[9.6,30,-53],[9.6,30,-54.4],[13.4,30,-53.6],[13.4,30,-52.2],[9.6,30,-53]]}],En={x:17,y:30,z:-51,deck:5.2},os=[{x:-20,y:12,z:.6,r:1.15,h:1.9,n:5},{x:-20.4,y:17,z:-33.4,r:1.3,h:2,n:6},{x:En.x,y:En.y,z:En.z,r:1.9,h:1,n:8}],Zv=[{x:-21.6,z:-15.4,r:1.7},{x:-21.6,z:7.2,r:.9},{x:21.4,z:-29,r:1.2}],jl={x:-13.2,z:5.6},Ta=[!1,!1,!1],UC=(n,t,e)=>{const i=Math.abs(n-e.x)-e.w,s=Math.abs(t-e.z)-e.d;return Math.hypot(Math.max(i,0),Math.max(s,0))+Math.min(Math.max(i,s),0)},Ka={d:0,y:0};function ip(n,t){Ka.d=1e9;const e=(i,s)=>i<Ka.d&&(Ka.d=i,Ka.y=s);for(const i in Nn)e(UC(n,t,Nn[i]),Nn[i].y);e(Math.hypot(n-En.x,t-En.z)-En.deck,En.y);for(const i of il)if(!(i.gate!=null&&!Ta[i.gate]))for(let s=1;s<i.pts.length;s++){const[o,r,a]=i.pts[s-1],[c,l,u]=i.pts[s],f=c-o,h=u-a,d=Ee(((n-o)*f+(t-a)*h)/(f*f+h*h),0,1);e(Math.hypot(n-o-f*d,t-a-h*d)-Fn,tt(r,l,d))}return Ka}function Or(n,t){let e=ip(n,t).d;for(const i of os)e=Math.max(e,i.r*1.25-Math.hypot(n-i.x,t-i.z));for(const i of Zv)e=Math.max(e,i.r-Math.hypot(n-i.x,t-i.z));return e}const V1=.14,Es={x:0,y:0,z:0};function NC(n,t=.5){let e=n.x-ti.x,i=n.z-ti.z;for(let s=0;s<4;s++){const o=Or(e,i)+t;if(o<=0)break;const r=.04,a=Or(e+r,i)-Or(e-r,i),c=Or(e,i+r)-Or(e,i-r),l=Math.hypot(a,c)||1;e-=a/l*o,i-=c/l*o}Or(e,i)+t>.12&&({x:e,z:i}=Es),Es.x=e,Es.z=i,Es.y+=Ee(ip(e,i).y-Es.y,-V1,V1),n.set(e+ti.x,Es.y+ti.y,i+ti.z)}function FC(n){Ta.fill(!1),Es.x=jl.x,Es.y=Nn.a.y,Es.z=jl.z,n.set(jl.x+ti.x,Nn.a.y,jl.z+ti.z)}let _f=7;const Me=(n=0,t=1)=>(_f=_f*16807%2147483647,n+(t-n)*_f/2147483647),qn=n=>n[Math.floor(Me(0,n.length))],jv=["#4a3226","#57402f","#3f352c","#5b4a3a","#503a2c"],sl=["#332c27","#3b322b","#453529"],bi="#241e19",ge=(n,t,e)=>new ve(n,t,e),ln=(n,t,e,i=8)=>new Q(n,t,e,i),ol=()=>({parts:[],win:[]}),ht=(n,t,e,i,s=0)=>n.parts.push(I(t,e,i,s));function G1(n,t,e,i,s,o,r){const a=Math.cos(i),c=-Math.sin(i),l=Math.max(1,Math.floor((s-1.2)/2.1));for(let u=o;u<r-1.5;u+=2.7)for(let f=0;f<l;f++){const h=(f-(l-1)/2)*2.1;Me()<.12||n.win.push({m:p(t+a*h,u,e+c*h,0,i),lit:Me()<.5?Me(.55,1):0})}}function W1(n,t,e,i,s,o,r,a){for(let c=0;c<a;c++){const l=Me(-s/2+.5,s/2-.5);ht(n,ge(Me(.4,.7),.2,.1),r,p(t+Math.cos(i)*l,Math.round(Me(1,o-1)/.25)*.25,e-Math.sin(i)*l,0,i))}}function Jv(n,{x:t,z:e,w:i,d:s,h:o,near:r=!1}){const a=qn(jv),c=qn(sl);ht(n,ge(i,o,s),a,p(t,o/2,e),7),ht(n,ge(i+.4,1.1,s+.4),bi,p(t,.55,e));for(let h=3.6;h<o-1;h+=2.7)ht(n,ge(i+.22,.2,s+.22),c,p(t,h,e),0);for(const h of[-1,1])for(const d of[-1,1])ht(n,ge(.7,o,.7),c,p(t+h*i/2,o/2,e+d*s/2),6);ht(n,ge(i+.7,.28,s+.7),c,p(t,o-.35,e)),ht(n,ge(i+1,.22,s+1),bi,p(t,o-.1,e));const l=t<0?1:-1;if(G1(n,t,e+s/2,0,i,5,o),G1(n,t+l*i/2,e,l*Math.PI/2,s,5,o),!r)return;W1(n,t,e+s/2,0,i,o,c,26),W1(n,t+l*i/2,e,l*Math.PI/2,s,o,c,26);for(let h=-i/2+.7;h<i/2;h+=1.1)ht(n,ge(.22,.45,.4),bi,p(t+h,o-.65,e+s/2+.2));for(let h=-s/2+.7;h<s/2;h+=1.1)ht(n,ge(.4,.45,.22),bi,p(t+l*(i/2+.2),o-.65,e+h));const u=t+l*(i/2+.28),f=e+Me(-s,s)*.3;ht(n,ln(.16,.16,o-1,7),_.r1,p(u,o/2,f));for(let h=2;h<o;h+=2.4)ht(n,ln(.23,.23,.22,7),_.b0,p(u,h,f))}function OC(n,{x:t,z:e,w:i,d:s,h:o,ridge:r="z"},a=.42){const c=r==="z"?i:s,l=(r==="z"?s:i)+1,u=c*a,f=qn(sl),h=p(t,o,e,0,r==="z"?0:Math.PI/2),d=new oi;d.moveTo(-c/2,0),d.lineTo(c/2,0),d.lineTo(0,u-.15);const v=new ri(d,{depth:l-1,bevelEnabled:!1});v.translate(0,0,-(l-1)/2),ht(n,v,qn(jv),h);const x=Math.atan2(u,c/2),g=Math.hypot(u,c/2)+.5,m=Math.ceil(g/1.1);for(const w of[-1,1])for(let S=0;S<m;S++){const y=(S+.5)/m*g-.5,z=p(w*(c/2-Math.cos(x)*y),Math.sin(x)*y+.12,0,0,0,-w*(x-.07));ht(n,ge(g/m+.25,.13,l),S%2?f:bi,h.clone().multiply(z))}return ht(n,ge(.4,.24,l+.15),_.k3,h.clone().multiply(p(0,u+.1,0))),u}function kC(n,{x:t,z:e,w:i,d:s,h:o}){const r=Math.max(2,Math.round(s/3)),a=s/r;for(let c=0;c<r;c++){const l=new oi;l.moveTo(-a/2,0),l.lineTo(a/2,0),l.lineTo(a/2,1.9);const u=new ri(l,{depth:i,bevelEnabled:!1});u.translate(0,0,-i/2);const f=e-s/2+a*(c+.5);ht(n,u,qn(sl),p(t,o,f,0,-Math.PI/2));for(let h=-i/2+1;h<i/2;h+=1.5)n.win.push({m:p(t+h,o+1,f+a/2,0,0),lit:.8})}}function Qv(n,t,e,i,s=1){const o=p(t,e,i,0,0,0,s);for(const r of[-1,1])for(const a of[-1,1])ht(n,Et([r*1.1,0,a*1.1],[r*.85,2,a*.85],.1),_.k1,o);ht(n,ge(2.6,.16,2.6),_.k1,o.clone().multiply(p(0,2,0))),ht(n,ln(1.3,1.4,2.5,12),_.r1,o.clone().multiply(p(0,3.3,0)));for(const r of[2.4,3.3,4.2])ht(n,ln(1.43,1.43,.12,12),_.k0,o.clone().multiply(p(0,r,0)));ht(n,ln(.1,1.6,.9,12),_.k2,o.clone().multiply(p(0,5,0)))}function $h(n,t,e,i,s=1){const o=p(t,e,i,0,0,0,s);ht(n,ln(.3,.34,1,8),_.k3,o.clone().multiply(p(0,.5,0))),ht(n,ln(.12,.62,.35,8),_.r0,o.clone().multiply(p(0,1.25,0))),ht(n,ln(.42,.42,.1,8),_.b0,o.clone().multiply(p(0,.85,0)))}function sp(n,t,e,i=1.2){let s=t;for(let o=1;o<=6;o++){const r=o/6,a=[tt(t[0],e[0],r),tt(t[1],e[1],r)-i*4*r*(1-r),tt(t[2],e[2],r)];ht(n,Et(s,a,.035,3),_.k0),s=a}}function zC(n,t,e,i,s=3.4){ht(n,ln(.07,.1,s,5),_.k1,p(t,e+s/2,i)),ht(n,ge(1.3,.1,.1),_.k1,p(t,e+s-.3,i));for(const o of[-.5,.5])ht(n,ln(.06,.08,.2,5),_.s,p(t+o,e+s-.15,i))}function X1(n,t,e,i,s,o=!1){ht(n,rn([[i*1.35,0],[i*1.3,1.6],[i*1.05,2],[i*.8,s-1.6],[i*1.05,s-1.2],[i*1.05,s-.7],[i*.92,s-.6],[i*1,s],[i*.66,s],[i*.6,s-2.5]],o?16:12),_.k2,p(t,0,e));const r=u=>tt(i*1.05,i*.8,u/s),a=o?1.6:4;for(let u=3;u<s-2;u+=a){const f=Math.round((u-3)/a)%3===0;ht(n,ln(r(u)+.08,r(u)+.08,f?.34:.14,o?16:12),f?_.r0:_.k1,p(t,u,e))}const c=t+i*.35,l=u=>e+Math.sqrt(Math.max(0,r(u)**2-(i*.35)**2))+.22;for(const u of[-.25,.25])ht(n,Et([c+u,2,l(2)],[c+u,s-1,l(s-1)],.04),_.b0);for(let u=2.5;u<s-1;u+=o?.5:1.2)ht(n,ge(.5,.05,.05),_.b0,p(c,u,l(u)))}const ro=9.6,q1=[26,-66],t_=[[-31,-23,1.6,27],[32,-31,1.6,25],[-13,-64,1.8,30],[32,-68,1.9,33],[3,-86,2.1,30],[-36,-78,2,28],[48,-92,2.1,34],[20,-106,2,31]],BC=[...Object.values(Nn).map(n=>[n.x,n.z,n.w+.6,n.d+.6]),[-14,-23,4.5,4.5],[16.5,-48,9.5,11]],HC=(n,t,e,i)=>!BC.some(s=>Math.abs(n-s[0])<s[2]+e/2&&Math.abs(t-s[1])<s[3]+i/2);function VC(n,t,e){const{x:i,z:s,w:o,d:r,h:a}=t;for(const[c,l,u,f]of[[i,s+r/2,o,.3],[i,s-r/2,o,.3],[i-o/2,s,.3,r],[i+o/2,s,.3,r]])ht(n,ge(u+.3,.7,f+.3),qn(sl),p(c,a+.3,l));o>6&&Me()<.5&&Qv(n,i-o*.2,a,s-r*.15,Me(.7,1));for(let c=0;c<e;c++)$h(n,i+Me(-o,o)*.38,a,s+Me(-r,r)*.38,Me(.8,1.4));if(Me()<.6){const c=[i-o*.35,a+.45,s+r*.3],l=[i+o*.35,a+.45,s+r*.3];ht(n,Et(c,l,.16,7),_.r1),ht(n,Et(l,[l[0],l[1],s-r*.3],.16,7),_.r1),ht(n,new Tn(.26,7,5),_.b0,p(...l))}}function GC(n,t){Jv(n,t);const e=Me();if(e<.4){const i=OC(n,t,Me(.3,.45)),s=t.x+t.w*.25;ht(n,ge(.9,i+1.4,.9),_.r0,p(s,t.h+i*.5+.4,t.z-t.d*.2)),ht(n,ge(1.15,.2,1.15),bi,p(s,t.h+i+1,t.z-t.d*.2));for(const o of[-.22,.22])ht(n,ln(.14,.18,.5,7),_.r1,p(s+o,t.h+i+1.3,t.z-t.d*.2))}else e<.65?kC(n,t):VC(n,t,3)}function WC(n){for(let t=-ro+1;t<ro;t+=1.9)for(let e=22;e>-76;e-=1.9)ht(n,ge(1.82,.12,1.82),qn([_.g0,_.g1,"#534a40"]),p(t,-.06+Me(-.02,.02),e));ht(n,ge(280,.1,280),_.k1,p(0,-.2,-70));for(const t of[-1,1])for(let e=20;e>-76;e-=3.4)ht(n,ge(1.1,.3,3.3),_.k3,p(t*(ro-.4),.1,e));for(const[t,e,i]of[[12.4,-19,.5],[10.2,-20.4,.28],[11,-47,.55],[14,-62,.4]]){ht(n,Et([-ro-1,t,e],[ro+1,t,e],i,10),_.r1);for(let s=-8;s<=8;s+=4)ht(n,ln(i*1.25,i*1.25,.3,10),_.b0,p(s,t,e,0,0,Math.PI/2))}for(let t=4;t>-70;t-=13)sp(n,[-ro,9.6,t],[ro,9,t-3],.7)}const XC=[{p:[-9.1,7.5,-21.6],r:2,ry:Math.PI/2,v:.8},{p:[9.1,8.6,-12],r:2.4,ry:Math.PI/2,v:-.6},{p:[9.1,6.4,-7],r:1.4,ry:Math.PI/2,v:1.05},{p:[-9.1,7,12],r:1.6,ry:Math.PI/2,v:.9},{p:[27.6,19,-56],r:2.2,ry:0,v:.7},{p:[5.4,19.5,-66],r:2.6,ry:0,v:-.5}];function qC(n,t){return XC.map(({p:e,r:i,ry:s,v:o})=>{const r=[I(new nn(i,i*.09,6,26),_.b0),I(ln(i*.16,i*.16,.5,9),_.r0,p(0,0,0,Math.PI/2))];for(let l=0;l<6;l++)r.push(I(ge(i*.1,i*1.95,i*.08),_.k3,p(0,0,0,0,0,l*Math.PI/6)));const a=Lt(r);a.position.set(...e),a.rotation.set(0,s,0,"YXZ"),t.add(a);const c=s?[e[0]+Math.sign(e[0])*1.4,e[1],e[2]]:[e[0],e[1],e[2]-1.4];return ht(n,Et(e,c,.16,7),_.k1),{m:a,v:o}})}const z0=[O(-60,24,-70),O(60,27,-58)],Yh=7;function $C(n,t){sp(n,z0[0].toArray(),z0[1].toArray(),0);const e=new Gi(rn([[0,-1.9],[.5,-1.9],[.7,-1],[.62,-1],[.05,-.95],[.05,0],[0,0]],7).toNonIndexed(),Ia,Yh),i=e.geometry.attributes.position.count,s=new Ct(_.k1);return e.geometry.setAttribute("color",new dn(new Float32Array(i*3).map((o,r)=>[s.r,s.g,s.b][r%3]),3)),e.frustumCulled=!1,t.add(e),e}function YC(n,t){const e=Lt([I(ge(1.2,.16,.26),bi,p(0,.82,.08),0,0),I(ge(1.3,.14,.4),_.k3,p(0,-.8,.12),0,0),...[-.5,0,.5].map(c=>I(ge(c?.12:.06,1.6,.16),bi,p(c,0,.06),0,0)),I(ge(1,.06,.12),bi,p(0,.15,.06),0,0)]).geometry,i=n.win.filter(({m:{elements:c}})=>Math.abs(c[12])<q1[0]&&c[14]>q1[1]),s=new Gi(e,Ia,i.length),o=new Cn({color:"#fff"}),r=new Gi(new gn(.95,1.55),o,n.win.length),a=new Ct;return i.forEach(({m:c},l)=>s.setMatrixAt(l,c)),n.win.forEach(({m:c,lit:l},u)=>{r.setMatrixAt(u,c.clone().multiply(p(0,0,.03))),r.setColorAt(u,a.setScalar(l||.045))}),s.frustumCulled=r.frustumCulled=!1,t.add(s,r),o}let oa;function op(){if(oa)return oa;const n=new ce,t=ol();n.position.copy(ti),WC(t);for(const o of[-1,1])for(let r=0;r<6;r++)for(let a=22;a>-118;){const c=Me(6.5,10),l=r?Me(7.5,11):11,u=o*(ro+5.6+r*12.6+(r?Me(0,1.5):0)),f=r?Me(7,13)+r*.9:Me(8,11)+(a<-56?5:0);if(HC(u,a-c/2,l,c))GC(t,{x:u,z:a-c/2,w:l,d:c,h:f,near:!r&&a>-30});else{a-=1;continue}a-=c+Me(.4,1.8)}for(const o of t_)X1(t,...o);X1(t,En.x,En.z,3,En.y-.3,!0);for(const o of Object.values(Nn))Jv(t,{x:o.x,z:o.z,w:o.w*2,d:o.d*2,h:o.y,near:!0});const e=[[-23,12,8.4],[-23,13.2,-10],[-23,17,-27.6],[23,17,-27.8]];e.forEach(([o,r,a],c)=>{zC(t,o,r,a),c&&c<3&&sp(t,[e[c-1][0],e[c-1][1]+3.2,e[c-1][2]],[o,r+3.2,a],.8)});const i=qC(t,n),s=$C(t,n);return n.add(Lt(t.parts)),_t.add(n),oa={g:n,glass:YC(t,n),spin:i,cans:s}}const KC=new le;function ZC(n){for(const t of oa.spin)t.m.rotation.z=n*t.v;for(let t=0;t<Yh;t++){const e=z0[0].clone().lerp(z0[1],(n*.025+t/Yh)%1);oa.cans.setMatrixAt(t,KC.copy(p(e.x,e.y,e.z,0,0,Math.sin(n*1.3+t)*.06)))}oa.cans.instanceMatrix.needsUpdate=!0}const Kh=.75,jC=1.25,e_=[-4.6,-2.8,-1,1,2.8,4.6],$1=5,Zh=16,JC=16,QC=7.4,Oc=12,tP=()=>La([I(rn([[.2,2],[.42,1.9],[.44,1.5],[.36,1.2],[.46,.8]],8),_.k3,null,0,0),I(C(.96,.14,.5,.04),_.r0,p(0,1.86,0),0,0),I(new Q(.08,.1,.3,6),_.k0,p(0,2.1,0),0,0),...tu(_.k2,_.k0,p(0,2.18,.08,.3,0,0,1.45))]),eP=()=>La([I(new Q(.075,.06,.84,6),_.k1,p(0,-.42,0),0,0),I(C(.2,.13,.4,.03),_.k0,p(0,-.83,.08),0,0)]),nP=()=>La([I(new Q(.07,.08,1.1,6),_.k1,p(0,-.5,0),0,0),I(new Q(.035,.035,.8,5),_.b0,p(0,-1.05,.3,Math.PI/2),0,0),I(C(.3,.52,.3,.04),_.k0,p(0,-1.05,.72),0,0)]),xf=(n,t)=>{const e=new Gi(n,Ia,t);return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e};let Jn;function iP(n){if(Jn)return Jn;const t=e_.length*Zh,e=Oc*2;Jn={body:xf(tP(),t+e),legs:xf(eP(),(t+e)*2),arms:xf(nP(),e),n:t,w:e};const i=[];for(let s=0;s<e;s++){const[o,r,a]=rp(s);i.push(I(C(.8,.95,1.1,.06),_.k1,p(o+a*1.25,.47,r))),i.push(I(C(.62,.16,.8,.03),"#a5522a",p(o+a*1.25,1.03,r)))}return n.g.add(Jn.body,Jn.legs,Jn.arms,Lt(i)),Jn}const rp=n=>{const t=n<Oc?-1:1;return[t*QC,5-n%Oc*3.6,t]},M0=new le,n_=new le,Jl=O();function Y1(n,t,e,i,s,o){M0.copy(p(t,e,i,0,s)),Jn.body.setMatrixAt(n,M0);for(const r of[0,1])Jn.legs.setMatrixAt(n*2+r,n_.copy(M0).multiply(p(r?.2:-.2,.92,0,(r?1:-1)*o)))}function sP(n){const t=Math.floor(n/Kh),e=n/Kh-t,i=t+Mt(0,.7,e),s=Math.cos(i*Math.PI)*.46,o=Math.sin(Mt(0,.7,e)*Math.PI)*.07,r=$1*Zh;let a=0;e_.forEach((l,u)=>{const f=u<3?-1:1;for(let h=0;h<Zh;h++){const d=((f*i*jC+h*$1)%r+r)%r;Y1(a++,l,o,JC-r+d,f<0?Math.PI:0,s)}});const c=e<.78?tt(-.75,-2.5,Mt(.08,.6,e)):tt(-2.5,-.75,((e-.78)/.22)**2);for(let l=0;l<Jn.w;l++){const[u,f,h]=rp(l);Y1(a++,u,0,f,h*Math.PI/2,0),Jl.set(.52,1.8,.1),Jn.arms.setMatrixAt(l,n_.copy(M0).multiply(p(Jl.x,Jl.y,Jl.z,c)))}for(const l of[Jn.body,Jn.legs,Jn.arms])l.instanceMatrix.needsUpdate=!0}function oP(){for(const n of[1,2,3,4,Oc+2,Oc+4]){const[t,e,i]=rp(n);Pn(O(t+i*1.2,1.2,e).add(ti),5,"#ffb65a",3.5)}}const oo={day:new Ct("#7d6a52"),night:new Ct("#3b3027"),sunD:new Ct("#ffdcb4"),sunN:new Ct("#e0a068"),star:new Ct("#7fa8ff"),rim:new Ct("#ffcf96")},i_=1.9,ei={stage:null,beat:-1,far:0,t:0};let Oo=null;const zi=(n,t,e)=>O(n,t,e).add(ti),er=(n,t)=>ae.aspect<1?t:n;function s_(n){for(const[t,e,,i]of t_)Math.random()<n*3.4&&Re.emit({p:zi(t,i,e),v:O(.9,3.4,.2),l:9,s0:2.4,s1:11,a:.6,c:"#2b231b",dr:.08})}function ap(){if(ei.stage=op(),iP(ei.stage),ei.stage.g.visible=!0,ei.beat=-1,ei.far=ae.far,ae.far=450,$s.visible=!1,Re.L.length=0,Oo)Re.L.push(...Oo.smoke);else for(let t=0;t<90;t++)s_(.1),Re.up(.1);const n=(Oo==null?void 0:Oo.flow)??0;return Oo=null,n}function cp(n=!1){Oo=n?{smoke:[...Re.L],flow:tn.flow.value}:null,ei.stage.g.visible=!1,ae.far=ei.far,$s.visible=!0,Re.L.length=Yc.L.length=0,Gd(0,L.time),Eh(1,1),_t.fog.color.copy(ma),_t.fog.near=K0,_t.fog.far=Z0,tn.fog.value.copy(ma),tn.flow.value=tn.slit.value=0,tn.glow.value=.12,tn.star.value=1,Je.color.set("#ffdcb4"),Je.intensity=3.5,Bi.color.set("#cfc0ab"),Bi.intensity=2.1,j0.value.set("#ffcf96"),J0.value=.75,Xn.k.value=1}function lp(n,t=0,e=0){_t.fog.color.copy(oo.night).lerp(oo.day,n),_t.fog.near=tt(14,26,e),_t.fog.far=tt(92,112,e),tn.fog.value.copy(_t.fog.color).multiplyScalar(tt(1.5,1,n)),Je.color.copy(oo.sunN).lerp(oo.sunD,n).lerp(oo.star,t),Je.intensity=tt(tt(1.5,2.3,e),3,n)+t*.6,Bi.color.set("#cfc0ab").lerp(oo.star,t*.6),Bi.intensity=tt(tt(1.5,2.5,e),1.9,n),j0.value.copy(oo.rim).lerp(oo.star,t),J0.value=tt(.5,.75,n)+t*.5,Xn.k.value=0,ei.stage.glass.color.set("#ffa94d").multiplyScalar(tt(1.7,.35,n))}function up(n){tn.slit.value=i_,tn.glow.value=.85,tn.star.value=.6,tn.flow.value=n}function fp(n,t=!1){const e=Math.floor(ei.t/Kh);e!==ei.beat&&(ei.beat=e,t&&oP(),n&&(Kt(74,.22,.42*n,"sine",36),ze(.07,1.6*n,420,1.2),Kt(e%2?560:620,.16,.05*n,"triangle")))}function hp(n){ei.t+=n,s_(n),ZC(ei.t),sP(ei.t)}const ao={line:4.6,rise:7,end:9.6},K1=2.7;function rP(n,t){if(n<ao.line){const e=n/ao.line;t.p.copy(zi(0,tt(7.6,8.4,e),15)),t.f.copy(zi(0,tt(7.6,8.6,e),-14)),t.fov=er(46,62)}else{const e=(n-ao.line)/(ao.end-ao.line),i=Mt(ao.rise,ao.end,n);t.p.copy(zi(-5.7,2.9+i*1.2,tt(8.4,6,e))),t.f.copy(zi(-7.2-i*2,4.4+i*9.5,-12)),t.fov=er(42,58)}}const aP={dur:ao.end,begin(){ap(),us("whole")},update(n,t,e){lp(n>K1*2.5?0:Mt(.2,.8,.5+.5*Math.cos(n/K1*Math.PI*2))),up(.01+n*.03),hp(t),fp(1,!0),rP(n,e),M.st="walkto",M.v.set(0,0,0),M.p.copy(zi(0,-60,-30))},end:()=>cp()},dp=["#5d4630","#6b5238","#4f3c2a"],cP=1.35,lP=[1,1,2,2,2,2],Da=(n,t)=>[t[0]-n[0],t[1]-n[1],t[2]-n[2]],kc=(n,t,e)=>n.map((i,s)=>tt(i,t[s],e)),uu=(n,t)=>{const e=Da(n,t),i=Math.hypot(e[0],e[2]);return[-e[2]/i,0,e[0]/i]},Ds=(n,t,e,i=0)=>[n[0]+t[0]*e,n[1]+i,n[2]+t[2]*e];function jh(n,t,e,i,s=.1){const o=uu(e,i),r=Math.max(1,Math.round(Math.hypot(...Da(e,i))/1.5));for(const a of[-1,1])for(let c=0;c<r;c++){const l=kc(e,i,(c+Me(.06,.14))/r),u=kc(e,i,(c+Me(.78,.94))/r);n.add(new me(Et(Ds(l,o,a*(Fn-.07),s),Ds(u,o,a*(Fn-.07),s),.075,4),t))}}function Mc(n,t,e,i,s=.95){const o=uu(t,e),r=Math.hypot(...Da(t,e)),a=Math.max(1,Math.round(r/1.8)),c=(l,u)=>Ds(kc(t,e,l),o,i*(Fn+.08),u);ht(n,Et(c(0,s),c(1,s),.05,5),_.b0),ht(n,Et(c(0,s*.5),c(1,s*.5),.03,4),_.r0);for(let l=0;l<=a;l++)ht(n,Et(c(l/a,-.2),c(l/a,s),.045,5),_.r1)}function uP(n,t,e){const i=uu(t,e),s=Da(t,e),o=Math.hypot(s[0],s[2]),r=Math.atan2(s[0],s[2]),a=Math.round(o/.42);for(const c of[-1,1])ht(n,Et(Ds(t,i,c*Fn,-.22),Ds(e,i,c*Fn,-.22),.16,4),_.k3),Mc(n,t,e,c,c*i[2]>.5||c*i[0]>.5?.6:1);for(let c=0;c<a;c++){const l=kc(t,e,(c+.5)/a);ht(n,ge(Fn*2,.1,.36),qn([_.g1,_.k3,"#665848"]),p(l[0],l[1]-.07,l[2],0,r)),ht(n,ge(Fn*2,.09,.05),_.b0,p(l[0]-s[0]/o*.18,l[1]-.05,l[2]-s[2]/o*.18,0,r))}}function fP(n,t,e){const i=uu(t,e),s=Math.max(2,Math.round(Math.hypot(...Da(t,e))/.3));for(let o=0;o<=s;o++){const r=kc(t,e,o/s);ht(n,Et(Ds(r,i,-Fn,-.05),Ds(r,i,Fn,-.05),.07,4),o%3?_.k3:_.g1)}for(const o of[-1,0,1])ht(n,Et(Ds(t,i,o*Fn,-.14),Ds(e,i,o*Fn,-.14),.1,4),_.k1)}function Ql(n,t,e,i,s=1.3,o=1.3){const r=[[-s,-o],[s,-o],[s,o],[-s,o]];r.forEach(([a,c],l)=>{const[u,f]=r[(l+1)%4];ht(n,Et([t+a,0,i+c],[t+a,e-.1,i+c],.13,4),_.k3);for(let h=e-.4,d=0;h>2;h-=3,d++)ht(n,Et([t+a,h,i+c],[t+u,h,i+f],.07,4),_.r0),d<5&&ht(n,Et([t+a,h,i+c],[t+u,h-3,i+f],.045,4),_.r1)})}function hP(n,t,e){const i=t[1]-.95,s=t[2];ht(n,Et([t[0]-1,i,s],[e[0]+1,i,s],.85,16),_.r1);for(let o=t[0];o<=e[0];o+=3.5){ht(n,ln(1.02,1.02,.3,16),_.b0,p(o,i,s,0,0,Math.PI/2));for(let r=0;r<8;r++){const a=r/8*Math.PI*2;ht(n,ge(.42,.12,.12),_.k1,p(o,i+Math.cos(a)*.94,s+Math.sin(a)*.94))}}for(let o=t[0]-.9;o<e[0]+1;o+=.44)ht(n,ge(.38,.1,Fn*2+Me(-.1,.12)),qn(dp),p(o,t[1]-.06,s+Me(-.04,.04),0,Me(-.03,.03)));for(const o of[-1,1]){Mc(n,t,e,o,o>0?.55:1);for(const r of[-1,1])ht(n,Et([(e[0]-.4)*r,t[1]+(o>0?.5:3.6),s+o*1.3],[r*3,t[1]+.3,s+o*1.25],.04,4),_.k0)}for(const o of[-1,1])ht(n,Et([(e[0]-.4)*o,t[1]-1,s-1.3],[(e[0]-.4)*o,t[1]+3.8,s-1.3],.13,6),_.k3)}function dP(n){const{x:t,y:e,z:i,deck:s}=En;for(let o=0;o<40;o++){const r=o/40*Math.PI*2;ht(n,ge(.7,.12,3.1),qn(dp),p(t+Math.sin(r)*(s-1.6),e-.07-o%2*.02,i+Math.cos(r)*(s-1.6),0,r));const a=[t+Math.sin(r)*s,i+Math.cos(r)*s],c=(o+1)/40*Math.PI*2,l=[t+Math.sin(c)*s,i+Math.cos(c)*s];ht(n,Et([a[0],e-.14,a[1]],[l[0],e-.14,l[1]],.16,4),_.k3),o%5===0&&ht(n,Et([a[0],e-.2,a[1]],[t+Math.sin(r)*2.4,e-3.6,i+Math.cos(r)*2.4],.13,5),_.r0);const u=h=>h[0]<t-3.4&&Math.abs(h[1]-i+1.4)<3.2;if(u(a)||u(l))continue;const f=Math.cos(r)>.3?.55:1;ht(n,Et([a[0],e+f,a[1]],[l[0],e+f,l[1]],.05,5),_.b0),o%2&&ht(n,Et([a[0],e-.1,a[1]],[a[0],e+f,a[1]],.05,5),_.r1)}}function pP(n,t,[,e,i]){const s=ol(),o=Math.hypot(...Da(e,i))+.5,r=new ce;for(const a of[-.78,0,.78])ht(s,ge(.74,.12,o),qn(dp),p(a,-.06,-o/2+.2+Me(-.1,.1)));for(let a=.6;a<o;a+=1.4)ht(s,ge(Fn*2,.1,.24),_.r0,p(0,-.16,-a));for(const a of[-1,1])ht(s,ln(.14,.14,.4,8),_.b0,p(a*(Fn+.1),0,0,0,0,Math.PI/2));return r.add(Lt(s.parts)),jh(r,t,[0,0,-.1],[0,0,-o+.4],.04),r.position.set(...e),n.add(r),{o:r,down:Math.atan2(i[1]-e[1],e[2]-i[2]),t:0}}function mP(n,[,t]){const e=ol();for(let s=-1;s<=1;s+=.33)ht(e,Et([0,0,s],[0,1.5,s],.05,5),_.r1);for(const s of[.1,.8,1.5])ht(e,Et([0,s,-1.15],[0,s,1.15],.07,4),_.b0);ht(e,ln(.36,.36,.1,12),_.b1,p(0,.8,0,0,0,Math.PI/2));const i=Lt(e.parts);return i.position.set(...t),n.add(i),{o:i,y:t[1],t:0}}function gP(n,t){const e=[1,2].map(()=>Jd(.3)),i={marks:e,plank:null,gate:null};return il.forEach((s,o)=>{const r=e[lP[o]-1];if(s.kind==="plank")i.plank=pP(t,r,s.pts);else if(s.kind==="pipe")hP(n,s.pts[1],s.pts[2]),jh(t,r,s.pts[0],s.pts[3]),i.gate=mP(t,s.pts);else for(let a=1;a<s.pts.length;a++){const c=s.pts[a-1],l=s.pts[a],u=Math.abs(c[1]-l[1])>.1,f=Object.values(Nn).some(h=>Math.abs(l[0]-h.x)<=h.w&&Math.abs(l[2]-h.z)<=h.d&&l[1]===h.y);u?uP(n,c,l):!f&&l[0]!==13.4&&l[1]!==Nn.b.y&&fP(n,c,l),(u||a===1&&o===3)&&jh(t,r,c,l,u?.06:.04)}}),Ql(n,23.6,21.5,-43.2,1.2,2.6),Ql(n,12.7,16.8,-41.5,1.1,1.1),Ql(n,9.6,26,-45.4,1.1,1.1),Ql(n,9.6,30,-53.8,1.1,1),Mc(n,[23.7,21.5,-40.4],[23.7,21.5,-46.1],1),Mc(n,[9.5,26,-46.1],[9.5,26,-43.9],1),Mc(n,[9.5,30,-52.4],[9.5,30,-55.4],1),ht(n,ge(2.4,.16,2.4),bi,p(12.6,16.86,-41.4)),dP(n),i}function vP(n,t,e){const i=n.plank,s=i.t;i.t=t[0]?i.t+e:0;const o=Math.min(1,i.t/.6)**2,r=i.t>.6?Math.abs(Math.sin((i.t-.6)*13))*.13*Math.exp(-(i.t-.6)*5):0;return i.o.rotation.x=tt(cP,i.down,o)+r,n.gate.t=t[1]?n.gate.t+e:0,n.gate.o.position.y=n.gate.y-1.75*Math.min(1,n.gate.t/.5)**2,s<.6&&i.t>=.6}const _P=["#5b5044","#534a40","#64574a","#4d4339"],Z1=20,xP=(n,t)=>il.some(({pts:e})=>e.some((i,s)=>{if(!s)return!1;const o=e[s-1],r=i[0]-o[0],a=i[2]-o[2],c=Ee(((n-o[0])*r+(t-o[2])*a)/(r*r+a*a),0,1);return Math.hypot(n-o[0]-r*c,t-o[2]-a*c)<Fn+.35}));function MP(n,t){const{x:e,z:i,w:s,d:o,y:r}=t,a=Math.round(s*2/1.6),c=Math.round(o*2/2.1);for(let u=0;u<a;u++)for(let f=0;f<c;f++)ht(n,ge(s*2/a-.05,.1,o*2/c+.1),Me()<.06?_.r1:qn(_P),p(e-s+(u+.5)*s*2/a,r-.05+Me(-.015,.015),i-o+(f+.5)*o*2/c,.025));const l=(u,f,h,d,v)=>{const x=Math.round(Math.hypot(h-u,d-f)),g=w=>[u+(h-u)*w/x,f+(d-f)*w/x],m=Math.atan2(h-u,d-f);for(let w=0;w<x;w++){const[S,y]=g(w+.5);if(xP(S,y)||(ht(n,ge(.5,.42,.97),qn(sl),p(S,r+.2,y,0,m)),ht(n,ge(.66,.1,1),_.k3,p(S,r+.44,y,0,m)),!v))continue;const[z,P]=g(w),[D,F]=g(w+1);ht(n,Et([z,r+1.15,P],[D,r+1.15,F],.055,5),_.b0),ht(n,Et([z,r+.8,P],[D,r+.8,F],.035,4),_.r0),w%2===0&&ht(n,Et([z,r+.3,P],[z,r+1.15,P],.055,5),_.r1)}};l(e-s,i-o,e+s,i-o,!0),l(e-s,i-o,e-s,i+o,!0),l(e+s,i-o,e+s,i+o,e>0),l(e-s,i+o,e+s,i+o,!1)}function yP(n){const[t,e,i]=Zv;Qv(n,t.x,Nn.b.y,t.z,1.05),$h(n,e.x,Nn.a.y,e.z,1.5),$h(n,i.x,Nn.d.y,i.z,1.9),ht(n,ln(1.15,1.2,.3,14),bi,p(i.x,Nn.d.y+.1,i.z));for(const s of Object.values(Nn)){const o=s.z-s.d+.42,r=s.y+.62;ht(n,Et([s.x-s.w+.4,r,o-.75],[s.x+s.w-.4,r,o-.75],.17,8),_.r1);for(let a=s.x-s.w+1;a<s.x+s.w;a+=2.6)ht(n,ln(.25,.25,.22,8),_.b0,p(a,r,o-.75,0,0,Math.PI/2))}}function SP(n,{x:t,y:e,z:i,r:s,h:o}){for(let a=0;a*.26<o-.3;a++){const c=Math.round(s*Math.PI*2/.62);for(let l=0;l<c;l++){const u=(l+a%2/2)/c*Math.PI*2;ht(n,ge(.56,.26-.04,.3),qn(["#a4583a","#93492f","#b0684a","#8a4a33"]),p(t+Math.sin(u)*(s-.12),e+(a+.5)*.26,i+Math.cos(u)*(s-.12),0,u))}}ht(n,rn([[s+.16,0],[s+.1,.24],[s-.06,.26]],24),bi,p(t,e,i)),o>1.5&&ht(n,ln(s+.08,s+.08,.16,24),_.k3,p(t,e+o*.5,i)),ht(n,rn([[s-.02,o-.32],[s+.15,o-.26],[s+.15,o],[s*.72,o],[s*.7,o-.9],[0,o-.9]],24),_.b1,p(t,e,i)),ht(n,ln(s*.71,s*.71,.04,20),"#080604",p(t,e+o-.12,i))}function wP(n,{x:t,y:e,z:i,r:s,h:o,n:r}){const a=[];for(let c=0;c<r;c++){const l=ol();for(let f=0;f<Z1;f++){const h=(f+c/r+Me(-.2,.2))/Z1*Math.PI*2,d=f%3===0,v=d?s*.92:s+.06,x=Me(.75,1.15);ht(l,new $0(.34,0),qn(["#0f0c0a","#16120e","#1b1612"]),p(Math.sin(h)*v,d?o:Me(.15,o-.1),Math.cos(h)*v,0,h,0,d?O(x*1.3,x*.45,x*1.2):O(x*1.3,x*1.1,x*.45)))}const u=Lt(l.parts);u.position.set(t,e,i),n.add(u),a.push({o:u,t:-1})}return a}function bP(n,{x:t,y:e,z:i,r:s,h:o}){const r=Jd(.3);for(let a=0;a<9;a++){const c=new me(new nn(s+.3,.07,6,6,Me(.45,.6)).rotateX(Math.PI/2),r);c.position.set(t,e+o-.1,i),c.rotation.y=a/9*Math.PI*2,n.add(c)}return r}let Us;function o_(n){if(Us)return Us;const t=new ce,e=ol();for(const r of Object.values(Nn))MP(e,r);yP(e),os.forEach(r=>SP(e,r));const i=gP(e,t),s=os.map(r=>wP(t,r)),o=os.map(r=>bP(t,r));return t.add(Lt(e.parts)),n.g.add(t),Us={g:t,ways:i,dirt:s,rings:o}}const EP=()=>Us.dirt.flat().forEach(n=>(n.t=-1,n.o.visible=!0,n.o.scale.setScalar(1),n.o.position.y=n.y??(n.y=n.o.position.y))),TP=(n,t)=>Us.dirt[n][t].t=0,j1=.16,J1=.045,AP=.28;function r_(n,t,e,i){const s=.95+.45*Math.sin(n*4);Us.rings.forEach((o,r)=>Q1(o,r===e?s*1.15:e<0||r<e?J1:j1)),Us.ways.marks.forEach((o,r)=>Q1(o,r+1===e?s:e<0||r+1<e?J1:j1));for(const o of Us.dirt.flat()){if(o.t<0||!o.o.visible)continue;o.t+=t;const r=Ee(o.t/AP,0,1);o.o.scale.set(1+r*.22,1-r*.55,1+r*.22),o.o.position.y=o.y-r*r*.5,r===1&&(o.o.visible=!1)}return vP(Us.ways,i,t)}const RP=Jd(1).color,Q1=(n,t)=>n.color.copy(RP).multiplyScalar(t),ko=.3,Mf=1.5,pp=90,he={o:null,t:9,side:1,tilt:1.3,bits:null,list:[],next:0};function CP(){if(he.o)return;const n=[I(Et([0,-.7,0],[0,Mf,0],.045,6),"#7a5a38",null,0,0),I(new Q(.1,.1,.3,8),_.b1,p(0,Mf,0),0,0)];for(let t=0;t<5;t++)for(let e=0;e<12;e++){const i=(e+t/2)/12*Math.PI*2,s=.52-Math.abs(t-2)*.07,o=Mf+(t-2)*.11;n.push(I(Et([0,o,0],[Math.sin(i)*s,o+(t-2)*.04,Math.cos(i)*s],.028,3),e%2?"#93836b":_.s,null,0,0))}he.o=Lt(n),Jt.add(he.o),he.bits=new Gi(new Rd(.13),new Xc({color:"#17120e",roughness:.95}),pp),he.bits.frustumCulled=!1,Jt.parent.parent.add(he.bits)}function a_(n){CP(),he.o.visible=he.bits.visible=!0,!n&&(he.list.length=0,he.t=9)}function c_(){he.o.visible=he.bits.visible=!1}function tg(n=1.6){he.t=0,he.side*=-1,he.tilt=n>1.4?1.28:1.85}function PP(n,t){for(let e=0;e<t;e++)he.list[he.next++%pp]={p:n.clone().add(Ke(.7)),v:Ke(3).add(O(0,3.6,0)),r:Ke(3),t:0}}const yf=O(),eg=O(),l_=new Ci,rc=new On,ng=new le,LP=O();function IP(n,t,e){const i=Ee(Math.hypot(M.v.x,M.v.z)/9.4,0,1),s=Ee(he.t/ko,0,1),o=Math.max(t,1-Ee((he.t-ko)/.25,0,1)),r=he.t<ko?Math.sin(s*Math.PI):0,a=Math.sin(he.t*4.2)*t;yf.set(tt(.66,.3,o),tt(1.2,1.32,o)+a*.1,tt(.18,.42,o)+r*.42-a*.08),rc.set(tt(-.5*i-.12,he.tilt,o)+r*.22+a*.12,(he.t<ko?tt(-.55,.55,s)*he.side:0)*o,tt(-.25,0,o),"YXZ"),yf.lerp(eg.set(.58,.98,.16),e),rc.x=tt(rc.x,2.75,e);const c=1-Math.exp(-(he.t<ko?45:14)*n);he.o.position.lerp(yf,c),he.o.quaternion.slerp(l_.setFromEuler(rc),c),Jt.rotation.x+=r*.2,Jt.rotation.y+=(he.t<ko?tt(.3,-.3,s)*he.side:0)*o,Qn.position.copy(he.o.position),Qn.quaternion.copy(he.o.quaternion),is.position.lerp(eg.set(0,.5,0).applyQuaternion(he.o.quaternion).add(he.o.position),o),is.quaternion.slerp(he.o.quaternion,o),lu()}function u_(n,t=0,e=0){he.t+=n,To(0,()=>he.o.visible&&IP(n,t,e));for(let i=0;i<pp;i++){const s=he.list[i];if(!s||s.t>1.6){he.bits.setMatrixAt(i,ng.makeScale(0,0,0));continue}s.t+=n,s.v.y-=17*n,s.p.addScaledVector(s.v,n);const o=ip(s.p.x-ti.x,s.p.z-ti.z);o.d<0&&s.p.y<o.y+.06&&s.p.y>o.y-1&&(s.p.y=o.y+.06,s.v.multiplyScalar(.55).setY(Math.abs(s.v.y)*.25));const r=1-Ee((s.t-1.1)/.5,0,1);he.bits.setMatrixAt(i,ng.compose(s.p,l_.setFromEuler(rc.set(s.r.x*s.t,s.r.y*s.t,s.r.z)),LP.setScalar(r)))}he.bits.instanceMatrix.needsUpdate=!0}const jo=(n,t,e)=>zi(En.x+n,En.y+t,En.z+e),f_=()=>jo(-2.62,0,.7),fu=()=>({cam:jo(.2,3.4,11.5),look:jo(-.6,3.1,0),fov:er(48,62)}),h_=.3,DP=.72,mp=2.7,UP=1.25,Sf=1.7,y0=2.8,kt={t:0,goal:0,n:0,cool:0,step:0,close:1,peek:9,out:-1,from:null,cam:O(),hint:!1,on:!1},zc=O(),NP=n=>zi(os[n].x,os[n].y,os[n].z);function B0(){const n=os[kt.goal];return n?Math.hypot(M.p.x-ti.x-n.x,M.p.z-ti.z-n.z)-n.r:99}function FP(){if(kt.cool>0||kt.out>=0)return;kt.cool=ko;const n=os[kt.goal];if(B0()>mp)return tg(),ze(.12,.7,900,1);const t=NP(kt.goal);M.yaw=Math.atan2(t.x-M.p.x,t.z-M.p.z),kt.step=Math.max(0,B0()-UP),M.v.set(0,0,0),tg(n.h),TP(kt.goal,kt.n),kt.n++;const e=t.clone().add(O(Math.sin(M.yaw+Math.PI)*n.r,n.h,Math.cos(M.yaw+Math.PI)*n.r));Mn(e,9,2.8,{c:"#15110d",a:.95,s0:1,s1:2.6,l:.8}),Mn(e,7,3.4,{c:"#8a7660",a:.75,s0:.7,s1:2.2,l:.7}),PP(e,14),Pn(e,3,"#ffb65a",4),L.shake=Math.max(L.shake,.14);const i=kt.n/n.n;ze(.16,3.4,700+i*900,.8),ze(.07,2.2,2600,1.2),Kt(150+i*130,.12,.2,"triangle",90+i*90),kt.n>=n.n&&OP(t,n)}function OP(n,t){Ta[kt.goal]=!0,kt.n=0,kt.goal++,kt.peek=0,jc();const e=n.setY(n.y+t.h);for(let i=0;i<26;i++)Re.emit({p:e.clone().add(O((Math.random()-.5)*t.r,0,(Math.random()-.5)*t.r)),v:O((Math.random()-.5)*2.4,7+Math.random()*8,(Math.random()-.5)*2.4),l:1.4+Math.random(),s0:.8,s1:4,a:.55,c:i%3?"#8d7d68":"#1a1511",dr:1.6});Pn(e,16,"#ffb65a",7),L.shake=.4,Ao(.8),G2(.9,.5),[330,494,659].forEach((i,s)=>Kt(i,.9,.07,"triangle",i,s*.07)),kt.goal===2&&un(.7),kt.goal===os.length&&(kt.out=0,kt.from=M.p.clone())}function kP(n){kt.out+=n,M.st="walkto";const t=zi(En.x,En.y,En.z),e=kt.from.clone().sub(t),i=f_(),s=i.clone().sub(t),o=Math.atan2(e.x,e.z),r=qc(Math.atan2(s.x,s.z)-o),a=Mt(.45,.6+Math.min(1.5,.4+Math.abs(r)*.45),kt.out),c=tt(Math.hypot(e.x,e.z),Math.hypot(s.x,s.z),a);zc.copy(M.p),M.p.set(t.x+Math.sin(o+r*a)*c,t.y,t.z+Math.cos(o+r*a)*c),n&&M.v.copy(M.p).sub(zc).divideScalar(n).setY(0);const{cam:l}=fu();M.v.length()>.8&&kt.out<2?M.yaw=Ai(M.yaw,Math.atan2(M.v.x,M.v.z),14,n):M.yaw=Ai(M.yaw,Math.PI/2+Math.atan2(l.x-i.x,l.z-i.z),9,n)}function zP(n,t){var c;const e=Mt(Nn.c.y,En.y,M.p.y),i=Mt(.15,.6,kt.peek)*(1-Mt(Sf-.5,Sf,kt.peek)),s=kt.goal&&((c=il[kt.goal===1?0:2])==null?void 0:c.pts[2]);kt.close=Ie(kt.close,kt.t<.8||B0()<mp+.6&&kt.peek>Sf?1:0,2.6,n);const o=O(M.p.x+M.v.x*.22,M.p.y+1.4,M.p.z+M.v.z*.22-2.2);if(s&&i&&kt.goal<3&&o.lerp(zi(s[0]*(kt.goal===2?.1:1),s[1],s[2]),i*.55),n?kt.cam.set(Ie(kt.cam.x,o.x,4.5,n),Ie(kt.cam.y,o.y,4.5,n),Ie(kt.cam.z,o.z,4.5,n)):kt.cam.copy(o),t.f.copy(kt.cam),t.p.copy(kt.cam).add(ic(tt(er(23,34),er(15.5,24),kt.close)+i*6,tt(.68,.5,e),h_)),t.fov=er(36,46),kt.out<0)return;const r=Mt(.7,y0,kt.out),a=fu();t.p.lerp(a.cam,r),t.f.lerp(a.look,r),t.fov=tt(t.fov,a.fov,r)}function BP(n){if(kt.step<.02||kt.out>=0)return;const t=kt.step*(1-Math.exp(-14*n));kt.step-=t,M.p.x+=Math.sin(M.yaw)*t,M.p.z+=Math.cos(M.yaw)*t}const HP={yaw:h_,act:FP,bound:(n,t)=>NC(n.lerpVectors(zc,n,DP),t)};addEventListener("keydown",n=>{kt.on&&!n.repeat&&["KeyJ","KeyZ","KeyX"].includes(n.code)&&tl()});const VP={play:!0,dur:1/0,begin(){ap(),us("whole"),o_(op()),EP(),a_(),FC(M.p),Object.assign(kt,{t:0,goal:0,n:0,cool:0,step:0,close:1,peek:9,out:-1,hint:!1,on:!0}),M.yaw=-2.4,M.v.set(0,0,0),M.st="idle",M.down=0,L.atk=L.dod=0,L.area=HP,zc.copy(M.p)},update(n,t,e){kt.t=n,kt.cool-=t,kt.peek+=t,lp(0,0,1),up(.3+Math.min(.7,n*.008)),hp(t),fp(.4),r_(n,t,kt.goal,Ta)&&(Ao(.7),L.shake=Math.max(L.shake,.25),Mn(zi(...il[0].pts[2]),10,2,{s1:2.2})),n>.6&&ta("move",6),!kt.hint&&B0()<mp+.6&&kt.out<0&&(kt.hint=!0,ta("attack",6)),BP(t),kt.out>=0&&kP(t),u_(t,Ee(Mt(1.9,y0,kt.out),0,1)),zP(t,e),zc.copy(M.p)},done:()=>kt.out>y0,end(){kt.on=!1,L.area=null,L.atk=L.dod=0,jc(),c_(),mn.rotation.x=0,cp(kt.out>y0)}},Sn={rift:1.4,shut:6.2,end:10.2},GP=.5,WP=1.3,XP=2.05,qP=.95,t0=.35,$P=[2.6,5.6],d_={flow:0};function YP(n){const t=Qr+qP,[e,i]=$P;return n<e?tt(d_.flow,t-t0,1-(1-n/e)**2.2):n<i?t+tt(-t0,t0,(n-e)/(i-e)):tt(t+t0,Qr+i_+2.6,Mt(i,Sn.shut+2,n))}function KP(n,t){Gd(.55*Mt(0,Sn.rift,n)*(1-.7*Mt(Sn.shut,Sn.shut+2,n)),L.time);const e=i=>n>=i&&n-t<i;e(Sn.rift-.2)&&Eh(0,.9),e(Sn.shut+.6)&&Eh(1,3),[220,330,415,554,659].forEach((i,s)=>{e(Sn.rift+.7+s*.62)&&Kt(i,4.2-s*.4,.075,s?"sine":"triangle")})}function ZP(n,t){M.st="walkto",M.v.set(0,0,0),M.p.copy(f_());const e=Sn.rift+GP,i=Mt(e+.3,e+WP,n),{cam:s}=fu();n<e+.4?M.yaw=Ai(M.yaw,Math.PI/2+Math.atan2(s.x-M.p.x,s.z-M.p.z),9,t):M.yaw=Ai(M.yaw,XP,3,t),mn.rotation.x=tt(.24,-.62,i);const o=Mt(e-.15,e+.5,n);u_(t,1-o,o)}function jP(n,t){const e=fu(),i=Mt(0,Sn.rift+1.6,n),s=Mt(Sn.shut,Sn.end+1,n);t.p.copy(e.cam).lerp(jo(.2,1.7,10.4),i).lerp(jo(1.6,3.4,19),s),t.f.copy(e.look).lerp(jo(-.4,5.2,0),i).lerp(jo(0,5.6,0),s),t.fov=tt(e.fov,er(56,70),i)}const JP={dur:Sn.end,cut:!0,begin(){d_.flow=ap(),us("whole"),o_(op()),Ta.fill(!0),a_(!0)},update(n,t,e){lp(0,Mt(Sn.rift,Sn.rift+1.6,n)*(1-Mt(Sn.shut-1,Sn.shut+.6,n)),1),up(YP(n)),hp(t),fp(n<Sn.rift?.4:n<Sn.shut+1.2?0:.28),KP(n,t),r_(n,t,-1,Ta),ZP(n,t),jP(n,e)},end(){c_(),mn.rotation.x=0,cp()}},p_=.9,QP=1.6,m_=2.3,g_=4.3,e0=4.9,Jh=5.4,hu=6.9,Yr=7.7,t6=9.9,Hs=10.5,Bc=11.1,e6=11.6,Ti=12.3,ig=12.85,sg=13.6,Za=13.7,gp=15,wf=15.2,S0=16.3,ac=17.7,v_=20.4,vp=.09,be={now:0,prev:-1},n6=n=>{be.prev=n===0?-1:be.now,be.now=n},wi=n=>be.prev<n&&be.now>=n,Qe=(n,t)=>Mt(n,n+t,be.now),n0=[{at:0,a:[1.4,3.4,13.5,0,5,-6,44],b:[1,2.8,9.5,0,3.9,-6,44]},{at:p_-.3,a:[.7,2,6.2,.1,2.6,0,40],b:[.6,1.7,5.6,.1,2.9,0,40]},{at:m_+.75,a:[1.9,.9,3.7,-.4,5.2,-1.6,56],b:[1.9,.9,3.7,-.4,6.4,-2.2,56]},{at:g_-.2,a:[-1.9,2.7,3.7,1.2,2.55,0,38],b:[-2,2.7,3.9,1.2,2.5,0,38]},{at:Jh-.15,a:[.6,7.4,11,0,1.6,-2.4,46],b:[.4,6.6,9.4,0,1.8,-2,46]},{at:Yr-.1,a:[1.7,1.1,4.8,.9,2.3,-4,46],b:[1.7,.9,4.3,.9,2.7,-4,46]},{at:Hs-.45,a:[-8.6,1.7,-.4,5,2.5,-.8,40],b:[-8,1.6,-.3,5,2.5,-.7,40]},{at:Ti+vp,a:[1.1,.42,6.4,.3,1,-3,42],b:[1.1,.42,6.1,.3,.9,-3,42]},{at:gp,a:[2.6,.7,4.8,0,15,-5,52],b:[2.6,.7,4.8,0,12,-4,52]},{at:S0,a:[3.6,5,-1.6,-.2,.4,.5,40],b:[4,6.2,-1.9,-.2,.4,.5,40]},{at:ac-.35,a:[1.5,2.5,.2,0,.6,1.35,34],b:[.95,2.05,.45,0,.62,1.4,32]}];function i6(n){var u;let t=n0.length-1;for(;n0[t].at>be.now;)t--;const{at:e,a:i,b:s}=n0[t],o=((u=n0[t+1])==null?void 0:u.at)??v_,r=Mt(e,o,be.now),a=i.map((f,h)=>tt(f,s[h],r)),c=e>=gp?O(0,0,4):Vi;n.p.set(a[0],a[1],a[2]).add(c),n.f.set(a[3],a[4],a[5]).add(c);const l=Math.max(1,1.3/ae.aspect);n.fov=Math.min(95,2*E0.radToDeg(Math.atan(Math.tan(E0.degToRad(a[6]/2))*l)))}const s6=34,o6=.4,_p=$s.intensity,rr=O(0,0,4);function __(n=0){M.st="sleep",M.down=1,M.v.set(0,0,0),M.yaw=Math.PI+Ve,M.p.copy(rr).setY(s6*(1-(1-n)**2)+o6),gi.rotation.x=1.42+2.4*n,gi.rotation.z=1.9*n+.12}const x_=()=>{xa.forEach((n,t)=>n.rotation.x=t?-.5:.1),Pc.forEach((n,t)=>n.rotation.x=t?.9:.15),mn.rotation.x=0};function r6(){__(1-Ee((be.now-wf)/(S0-wf),0,1)),wi(wf)&&ze(1.1,1.8,500,.6),wi(S0)&&(Ao(1.6),un(.5),L.shake=.9,Mn(rr.clone().setY(.3),16,3.4),Pn(rr.clone().setY(.6),16)),wi(S0+.35)&&un(1.1);const n=be.now-ac,t=be.now<ac?1:n<.12||n>.3&&n<.4?.35:tt(.8,0,Mt(.4,2.1,n));wi(ac)&&Kt(330,.12,.05,"triangle",180),wi(ac+.4)&&Kt(262,1.9,.08,"sine",58),To(0,()=>{L.mode==="open"&&(x_(),Gs.lit(t),Gs.openTo(1),$s.intensity=_p*t)})}function M_(){gi.rotation.set(0,0,0),M.p.copy(rr),M.v.set(0,0,0),M.yaw=Math.PI+Ve,M.st="sleep",M.walk=0,$s.intensity=_p,Wv(9)}const Qh="#14110e",Xs="#5e3420",$i=5.4,Wo=3.5,Kr=5,Ye=(n,t=0)=>{const e=Math.sin(n*91.7+t*47.3)*43758.5453;return e-Math.floor(e)},og=(n,t,e)=>{const i=new oi;return i.moveTo(-n/2,0),i.lineTo(n/2,0),i.lineTo(n/2,t*.18),i.lineTo(-n/2,t),new ri(i,{depth:e,bevelEnabled:!1}).translate(0,0,-e/2)},td=(n,t)=>{const e=new oi;return e.moveTo(-n/2,-t/2),e.lineTo(n/2,-t/2),e.lineTo(n/2,t/2-n/2),e.absarc(0,t/2-n/2,n/2,0,Math.PI),e},rg=(n,t,e)=>{const i=td(n+e*2,t+e*2);return i.holes.push(td(n,t)),new ri(i,{depth:.2,curveSegments:7,bevelEnabled:!1})};function a6(n){const{put:t,lit:e}=n,i=(a,c,l,u,f,h)=>{const d=h?new Ad(td(l,u),7):new gn(l,u);f?e(d,p(a,c,.03)):t(d,Qh,p(a,c,.03))};return{win:(a,c,l,u,f,h)=>{const d=Ye(f,7)<.2,v=Ye(f,3)<.5?_.k3:_.k2;if(i(a,c,l,u,d,h),h)t(rg(l,u,.15),v,p(a,c,0));else{for(const x of[-1,1])t(C(.15,u+.3,.2,.03),v,p(a+x*(l/2+.06),c,.1));t(C(l+.5,.2,.34,.04),v,p(a,c+u/2+.12,.13)),t(C(l+.25,.1,.46,.03),_.k0,p(a,c+u/2+.27,.16))}t(C(l+.55,.14,.44,.03),_.k3,p(a,c-u/2-.1,.18));for(const x of[-1,1])t(C(.12,.26,.26,.03),_.k1,p(a+x*l*.4,c-u/2-.28,.1));t(new ve(.05,u,.06),_.k0,p(a,c,.07));for(const x of[-.18,.16])t(new ve(l,.045,.06),_.k0,p(a,c+x*u,.07));if(!h&&Ye(f,5)<.4)for(const x of[-1,1]){const g=.25+Ye(f,8+x)*.8,m=p(a+x*(l/2+.12),c,.2,0,-x*g,Ye(f,11)<.3&&x>0?.09:0);for(let w=0;w<6;w++)t(C(l/2,u/6-.03,.05,.01),Xs,m.clone().multiply(p(x*l/4,(w-2.5)*(u/6),0)))}},shutter:(a,c)=>{t(new gn(a,3.6),Qh,p(0,1.8,.03)),c&&e(new gn(a-.3,c),p(0,c/2+.05,.05));for(let l=c+.15;l<3.6;l+=.3)t(C(a,.27,.12,.05),l%.6<.3?_.k2:"#4b4036",p(0,l,.12));t(new Q(.34,.34,a+.3,8),_.k3,p(0,3.85,.22,0,0,Math.PI/2));for(const l of[-1,1])t(C(.24,4.1,.34,.04),_.k1,p(l*(a/2+.1),2.05,.16))},door:a=>{i(a,1.75,1.2,2.5,!1,!0),t(rg(1.2,2.5,.2),_.k3,p(a,1.75,0));for(const c of[-.42,-.14,.14,.42])t(C(.25,2.2,.08,.02),Xs,p(a+c,1.6,.08));for(const c of[.95,2.1])t(C(1.15,.13,.06,.02),_.k0,p(a,c,.14));t(new Tn(.07,6,5),_.b1,p(a+.38,1.55,.2));for(let c=0;c<3;c++)t(C(1.9-c*.2,.17,1-c*.3,.03),_.g1,p(a,.08+c*.15,.5-c*.15))}}}function c6(n){const{put:t,lit:e}=n;return{awning:(r,a,c,l)=>{const f=c/7;for(let h=0;h<7;h++){const d=r-c/2+f*(h+.5),v=h%2?"#6e5c45":Xs;t(C(f*.98,.06,1.5,.02),v,p(d,a,.72,.42)),t(C(f*.92,.3+Ye(l,h)*.12,.04,.01),v,p(d,a-.46,1.4))}for(const h of[-1,1])t(new ve(.05,.05,1.35),_.k0,p(r+h*c*.46,a-.38,.68)),t(new ve(.05,.05,1.1),_.k0,p(r+h*c*.46,a-.78,.5,-.8))},sign:(r,a,c)=>{t(new ve(.07,.07,1.5),_.k0,p(r,a+.75,.75)),t(new ve(.05,.05,1.3),_.k0,p(r,a+1.1,.55,.6));for(const u of[.55,1.25])t(new ve(.03,.3,.03),_.k0,p(r,a+.6,u));const l=p(r,a,.9,0,Math.PI/2);if(c){t(Pd(.44,.27,.12,12),_.b0,l);for(let u=0;u<8;u++){const f=u*Math.PI/4;t(C(.17,.17,.12,.02),_.b0,l.clone().multiply(p(Math.cos(f)*.5,Math.sin(f)*.5,0,0,0,f)))}}else{for(const u of[-1,1])t(C(1,.1,.12,.02),_.b0,l.clone().multiply(p(0,u*.45,0))),t(C(.1,1,.12,.02),_.b0,l.clone().multiply(p(u*.45,0,0)));t(C(.82,.82,.05,.01),Xs,l)}},lamp:(r,a)=>{t(new ve(.06,.06,.7),_.k0,p(r,a,.35)),t(new Q(.07,.3,.24,8),_.k3,p(r,a-.1,.7)),e(new Tn(.1,7,5),p(r,a-.24,.7))}}}function l6(n){const{put:t}=n;return{down:(r,a,c,l)=>{t(new Q(c,c,a,7),l,p(r,a/2,.36));for(let u=1.4;u<a;u+=2.3)t(new Q(c*1.35,c*1.35,.18,7),_.k3,p(r,u,.36)),t(C(c*3.4,.09,.3,.02),_.k0,p(r,u+.5,.18))},across:(r,a,c,l,u=.4)=>{t(pn(c,a,7),l,p(0,r,u,0,0,Math.PI/2));for(const f of[-1,1])t(C(.1,c*3,.5,.02),_.k0,p(f*a*.32,r-c*.4,.2))},valve:(r,a)=>{t(new nn(.26,.045,5,12),Xs,p(r,a,.78));for(const c of[0,1.05,2.1])t(new ve(.5,.04,.04),Xs,p(r,a,.78,0,0,c));t(new Q(.06,.06,.4,6),_.b0,p(r,a,.6,Math.PI/2))},stairs:(r,a)=>{for(let c=0;c<a;c++){const l=$i+.35+c*Wo,u=c%2?-1:1;t(C(r,.1,1.15,.02),_.k0,p(0,l,.72));for(let d=0;d<=6;d++)t(new ve(.045,.95,.045),_.k0,p((d/6-.5)*r,l+.5,1.26));for(const d of[.55,.98])t(new ve(r,.05,.05),_.k1,p(0,l+d,1.26));for(const d of[-1,1])t(new ve(.07,.07,1.4),_.k0,p(d*r*.42,l-.5,.55,-.85));if(c===a-1)continue;const f=Math.hypot(r*.75,Wo),h=Math.atan2(Wo,r*.75)*u;for(const d of[.55,1.15])t(C(f,.14,.05,.01),_.k1,p(0,l+Wo/2,d,0,0,h));for(let d=1;d<9;d++)t(new ve(.26,.04,.6),_.k2,p((d/9-.5)*r*.75*u,l+d/9*Wo,.85))}}}}function u6(n,t,e,i){n(C(t+.1,.35,.5,.05),_.k3,p(0,e-.5,.15));for(let r=-t/2+.35;r<t/2;r+=.62)n(C(.24,.42,.52,.04),_.k1,p(r,e-.12,.28));n(C(t+.3,.24,Kr+1,.05),_.k2,p(0,e+.2,-2.1)),n(C(t+.5,.14,Kr+1.3,.04),_.k0,p(0,e+.38,-2.05));const s=i%4;if(s===0)for(const r of[-1,0,1])n(og(t/3,1.9,Kr-.4),_.r0,p(r*t/3,e+.4,-2.5));else if(s===1){n(new Q(1.35,1.35,2.3,11),Xs,p(.4,e+2.5,-1.9)),n(new Hc(1.55,.8,11),_.k1,p(.4,e+4.05,-1.9));for(const r of[1.7,2.5,3.3])n(new Q(1.4,1.4,.09,11),_.k0,p(.4,e+r,-1.9));for(const[r,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])n(new ve(.13,1.1,.13),_.k0,p(.4+r*.85,e+.85,-1.9+a*.85))}else if(s===2)n(og(Kr,2.6,t),_.k1,p(0,e+.4,-2.5,0,-Math.PI/2)),n(C(1.1,1.3,.9,.05),_.k2,p(-.9,e+1.5,-.9)),n(new gn(.7,.8),Qh,p(-.9,e+1.5,-.43));else for(let r=-t/2+.5;r<t/2;r+=1.1)Ye(i,r)>.2&&n(C(.7,.5+Ye(i,r+1)*.4,.3,.05),_.k3,p(r,e+.75,.2));const o=(Ye(i,21)-.5)*t*.6;n(C(.9,3.4,.8,.06),_.r0,p(o,e+1.9,-3.4)),n(C(1.1,.24,1,.04),_.k0,p(o,e+3.6,-3.4));for(const r of[-.22,.22])n(rn([[.13,0],[.17,.7],[.12,.7]],7),Xs,p(o+r,e+3.7,-3.4))}function bf(n,t,{x:e,z:i,ry:s,w:o,floors:r,i:a}){const c=p(e,0,i,0,s),l=(G,W,K,et=0)=>n.push(I(G,W,c.clone().multiply(K),et)),u=(G,W)=>t.push(I(G,"#ffffff",c.clone().multiply(W),0,.3)),f={put:l,lit:u},{win:h,shutter:d,door:v}=a6(f),{awning:x,sign:g,lamp:m}=c6(f),{down:w,across:S,valve:y,stairs:z}=l6(f),P=$i+r*Wo+.8,D=[_.k2,"#4a3a2d","#3a332b","#523829"][a*7%4];l(C(o,P,Kr,.08),D,p(0,P/2-.1,-Kr/2),3.5);for(let G=0;G<26;G++)l(C(.55,.2,.1,.03),G%3?D:_.k3,p((Ye(a,G)-.5)*(o-.6),.8+Ye(G,a)*(P-2),.02));const F=(Ye(a,40)-.5)*o*.5,A=$i+1+Ye(a,41)*(P-$i-3);l(C(1.5,1.1,.08,.02),Xs,p(F,A,.03,0,0,.05)),l(C(o,.7,.4,.06),_.k1,p(0,.3,.05),.9);for(const G of[-1,1])l(C(.55,P-.6,.36,.06),_.k3,p(G*(o/2-.27),P/2-.3,.08),4),l(C(.75,.3,.5,.05),_.k1,p(G*(o/2-.27),$i-.75,.12));l(C(o+.15,.4,.55,.06),_.k3,p(0,$i-.35,.15)),l(C(o+.3,.12,.75,.03),_.k0,p(0,$i-.1,.2));const b=a%3;if(b===0)d(o*.62,Ye(a,30)<.6?.7:0);else if(b===1)v(-o*.24),h(o*.17,2.3,1.7,2,a+60);else for(const G of[-1,1])h(G*o*.2,2.2,1.5,2.6,a+70+G,!0);b&&x(b===1?o*.17:0,4.05,b===1?2.6:o*.72,a),g(o*(a%2?.36:-.36),3.55+(b?2.6:1.9),a%2),m(b===1?-o*.24:o*.34,3.9);const U=o>5.5?3:2;for(let G=0;G<r;G++)for(let W=0;W<U;W++)Ye(a,G*9+W)>.12&&h(((W+.5)/U-.5)*(o-1.1),$i+1.75+G*Wo,1,1.75,a*31+G*7+W,G===r-1);return a%3===1||a%5===0?z(o*.72,Math.min(3,r)):(S($i+.35,o,.2,_.r1),y(o*.1,$i+.35)),w(-o/2+.75,P,.13,_.b0),a%2&&w(o/2-.7,P-2,.2,_.r1),u6(l,o,P,a),P}const ag=.62,Ef=.95,ra=13,aa=-34;function f6(n,t){const e=[];for(let o=ra,r=0;o>aa;o-=ag,r++)for(let a=-t-3;a<t;a+=Ef)e.push([a+r%2*Ef*.5,o]);const i=new Gi(I(C(Ef-.06,.2,ag-.06,.05),"#ffffff",null,0,0),$n({roughness:.42,metalness:.25}),e.length),s=new Ct;e.forEach(([o,r],a)=>{i.setMatrixAt(a,p(o,-.125+Ye(a)*.03,r,(Ye(a,1)-.5)*.03,0,(Ye(a,2)-.5)*.03)),i.setColorAt(a,s.set([_.k1,_.k2,"#39322b",_.g0][Math.floor(Ye(a,3)*4)]))}),i.receiveShadow=!0,i.frustumCulled=!1,n.add(i)}function h6(n){const t=[I(C(70,.3,90,.02),_.k0,p(0,-.4,-15))];for(const e of[-2.7,-1.5])t.push(I(C(.13,.1,ra-aa,.03),_.k3,p(e,.01,(ra+aa)/2)));for(let e=ra;e>aa;e-=1.9)t.push(I(C(1.7,.06,.26,.02),_.k0,p(-2.1,-.005,e)));for(const e of[7.5,-3.6,-12,-21]){t.push(I(C(1.3,.05,.9,.02),_.k3,p(2.9,0,e)));for(let i=-4;i<=4;i++)t.push(I(new ve(.07,.05,.7),"#0d0b09",p(2.9+i*.13,.015,e)))}n.add(Lt(t))}function d6(n,t,e){const i=new gn(t*2,ra-aa).rotateX(-Math.PI/2).translate(0,.022,(ra+aa)/2),s=new me(i,new Le({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 w;varying vec3 e;const vec3 O=vec3(${Vi.toArray().map(o=>o.toFixed(1))});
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
      }`}));s.renderOrder=1,n.add(s)}function p6(n,t,e){f6(n,t),h6(n),d6(n,t,e)}function m6(n,t){const e={t:{value:0},k:{value:1}};return{m:new me(new gn(n,t),new Le({uniforms:e,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float t,k;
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
      }`})),u:e}}const ed="#5e3420";function g6(n,t){const e=t+.9,i=(s,o,r,a)=>n.push(I(s,o,r,a));i(C(4,9.5,13,.1),_.k1,p(t+4.2,10,0)),i(C(4.6,1.1,13,.1),_.k2,p(t+2.7,5.6,0));for(const s of[-1,1]){i(C(4,5.4,2.6,.1),_.k2,p(t+2.6,2.6,s*5.1),2),i(new Q(.62,.72,5.2,9),_.k3,p(t+.7,2.6,s*4.2),2);for(const o of[1.1,3,4.8])i(new Q(.8,.8,.24,9),_.b0,p(t+.7,o,s*4.2));i(Jr(.8,2.9),ed,p(t-.1,1.45,s*6)),i(new nn(1,.17,6,10,Math.PI/2),_.b0,p(t-.1,3,s*5,0,s*-Math.PI/2))}for(let s=0;s<11;s++){const o=s/10*Math.PI;i(C(.8,.95,1.05,.06),s%2?_.k3:_.r0,p(e-.2,3.6+Math.sin(o)*1.75,Math.cos(o)*3.5,0,0,0))}for(let s=-3;s<=3;s+=1)i(new Q(.1,.1,5.2,6),_.k0,p(t+.62,2.5,s));for(const s of[1.2,3])i(new ve(.12,.16,7.2),_.k0,p(t+.6,s,0));for(const[s,o,r]of[[6.7,.34,_.r1],[7.7,.22,_.b0],[8.4,.22,_.b0]])i(pn(o,13,9),r,p(t+1.7,s,0,Math.PI/2));for(const s of[-3,0,3])i(new Q(.5,.5,.2,14),_.b1,p(t+1.3,7.2,s,0,0,Math.PI/2)),i(new Q(.4,.4,.22,14),_.s,p(t+1.27,7.2,s,0,0,Math.PI/2)),i(new ve(.04,.34,.05),_.k0,p(t+1.14,7.28,s+.05,.5)),i(C(.6,3.4,.8,.06),_.k3,p(t+2.2,11,s))}function cg(n,t,e,i,s=.035){const r=a=>{const c=a/9;return[t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c-i*4*c*(1-c),t[2]+(e[2]-t[2])*c]};for(let a=0;a<9;a++)n.push(I(Et(r(a),r(a+1),s,4),"#120f0c"));return r}function v6(n,t,e){const i=e+.1;for(const[s,o,r,a,c]of[[9.2,8.4,8,4.5,1.5],[8.7,9.8,9,6,1.1],[8.2,9,-7,-9,1.7],[10.4,9.6,-8,-11,1.2],[9.5,8.8,-16,-15,1.4],[8.6,9.4,-24,-22,1.4]])cg(n,[-i,s,r],[i,o,a],c);for(const[s,o]of[[8.6,6.5],[8.4,-8],[8.6,-17],[8.6,-26]]){const r=cg(n,[-i,s,o],[i,s,o],1.4),[a,c]=r(4.5);n.push(I(new ve(.04,.5,.04),_.k0,p(a,c-.25,o)),I(new Q(.1,.5,.34,9),_.k3,p(a,c-.6,o)),I(new Q(.52,.52,.06,9),_.b0,p(a,c-.78,o))),t.push(I(new Tn(.17,8,6),"#ffffff",p(a,c-.86,o)))}}function lg(n,t,e,i,s){const o=(c,l,u)=>n.push(I(c,l,u)),r=t*2+2,a=8;for(const[c,l,u,f]of[[.35,0,.42,_.r1],[.2,.75,.22,_.b0],[.95,.5,.16,_.k3]])o(pn(u,r,9),f,p(0,e+c,i+l,0,0,Math.PI/2));for(const c of[-.5,1.1]){for(const l of[-.2,1.4])o(C(r,.14,.14,.02),_.k0,p(0,e+l,i+c));for(let l=0;l<=a;l++){const u=-r/2+l/a*r;o(new ve(.09,1.6,.09),_.k0,p(u,e+.6,i+c)),l<a&&o(Et([u,e-.2+l%2*1.6,i+c],[u+r/a,e+1.4-l%2*1.6,i+c],.05),_.k0)}}for(const c of s){for(let l=0;l<7;l++)o(new nn(.09,.028,4,7),_.k0,p(c,e-.35-l*.16,i,0,l%2*1.57));o(new nn(.2,.05,5,9,4.3),_.k3,p(c,e-1.6,i,0,0,2.4))}}function _6(n,t){const e=(s,o,r,a=.7)=>n.push(I(s,o,r,a));for(const[s,o,r]of[[-t+.6,11.2,0],[t-.7,9.6,1],[-t+.7,-7.4,1],[t-.7,-11.8,0],[-t+.7,-16.6,0],[t-.6,-17.5,1],[-t+.7,-23,1]])if(r)e(Jr(.45,1.25),ed,p(s,.62,o)),e(Jr(.45,1.25),_.k3,p(s-Math.sign(s)*.7,.62,o+.75)),e(Jr(.42,1.2),_.k2,p(s,.42,o+1.9,0,.3,Math.PI/2));else{e(C(1.1,.9,1.2,.06),_.k2,p(s,.45,o,0,.15)),e(C(.8,.7,.8,.05),ed,p(s,1.25,o-.1,0,-.3));for(const a of[-.45,.45])e(C(1.16,.94,.1,.02),_.b0,p(s,.46,o+a,0,.15))}const i=p(-2.1,0,-19);for(const[s,o,r]of[[C(1.7,1,2.4,.08),_.k3,p(0,1,0)],[C(1.9,.14,2.6,.04),_.k0,p(0,1.52,0)],[new $0(.75,0),_.k1,p(0,1.5,.3)],...[-.75,.75].flatMap(a=>[-.6,.6].map(c=>[new Q(.3,.3,.14,10),_.k0,p(c,.32,a,0,0,Math.PI/2)]))])e(s,o,i.clone().multiply(r))}function x6(n,t,e){const s=(r,a,c,l)=>n.push(I(r,a,c,l));for(const r of[-1,0,1]){const a=new oi;a.moveTo(-2.4,0),a.lineTo(2.4,0),a.lineTo(2.4,11),a.lineTo(-2.4,11);const c=new C0;c.moveTo(-1.6,0),c.lineTo(-1.6,6),c.absarc(0,6,1.6,Math.PI,0,!0),c.lineTo(1.6,0),a.holes.push(c),s(new ri(a,{depth:2,curveSegments:8,bevelEnabled:!1}),_.k1,p(r*4.8,0,-31)),s(C(.7,11,.5,.06),_.k3,p(r*4.8+2.4,5.5,-31+2.1))}s(C(e*2+3,.5,3,.06),_.k3,p(0,11.2,-30));for(let r=-e;r<=e;r+=.9)s(new ve(.1,1,.1),_.k0,p(r,12,-31+2.3));s(new ve(e*2+2,.12,.12),_.k0,p(0,12.5,-31+2.3));const o=p(0,15,-31+1.4);s(new nn(3.2,.3,6,22),_.k3,o),s(new nn(1.1,.25,6,14),_.b0,o);for(let r=0;r<8;r++){const a=r*Math.PI/4;s(C(6.3,.2,.2,.03),_.k2,p(0,15,-31+1.4,0,0,a/2+.2)),s(C(.6,.6,.6,.05),_.k2,p(Math.cos(a)*3.55,15+Math.sin(a)*3.55,-31+1.4,0,0,a))}for(const r of[-1,1])s(Et([r*3.6,11.4,-31+1.4],[0,15,-31+1.4],.22,6),_.k0);for(const r of[-2.4,2.4])t.push(I(new Tn(.2,8,6),"#ffffff",p(r,7.6,-31+2.6)))}function M6(n){const t=[[-13,-26,1.6,30],[13,-34,1.9,33],[-3.5,-50,2.4,34],[17,-14,1.4,27],[6,-58,2,30],[-20,-46,2,36]].map(([e,i,s,o])=>{const r=[[s*1.35,0],[s*1.3,2],[s,2.4],[s*.72,o],[s*.95,o+.2],[s*1.02,o+1],[s*.62,o+1]];n.push(I(rn(r,12),_.k2,p(e,0,i)));for(let a=1;a<6;a++){const c=s*(1-.047*a)*1.07;n.push(I(new Q(c,c,.3,12),a%2?_.r0:_.k0,p(e,o*a/6,i)))}for(let a=2.5;a<o;a+=.55)n.push(I(new ve(.42,.05,.05),_.k0,p(e,a,i+s*1.02)));return O(e,o+1.2,i)});for(let e=0;e<22;e++){const i=e%2?1:-1,s=8-e*3,o=17+Ye(e,50)*9,r=i*(13.5+Ye(e,51)*4),a=e>16;i<0&&s>-9||(n.push(I(C(5.5,o,6.4,.1),_.k1,p(a?i*(3+Ye(e,52)*6):r,o/2-(a?5:0),a?-42-e:s))),n.push(I(new Q(.1,3.6,2.6,4),_.k2,p(a?i*(3+Ye(e,52)*6):r,o+1.3-(a?5:0),a?-42-e:s,0,Math.PI/4))))}return t}const jn=6.2,y6=-36,Tf=6.6,S6=O(jn+1.1,2.4,0),w6=O(0,6,-9),b6=O(-10,5,0),E6=[[jn-.6,5.9,-8.4,-1],[-jn+.6,5.9,9,1],[2.9,.1,-3.6,0],[2.9,.1,7.5,0],[-jn+.5,4.2,-14,1],[2.9,.1,-12,0]];function T6(n,t){let e=0;for(const i of[-1,1])for(let s=14;s>y6;){e++;const o=5+Ye(e,2)*1.6,r=2+Math.floor(Ye(e,4)*3),a=s-o/2;if(s-=o+.05,Math.abs(a)<Tf+o/2-.9){a<0&&(s=Math.min(s,-Tf));continue}bf(n,t,{x:i*(jn+Ye(e,1)*.45),z:a,ry:-i*Math.PI/2,w:o,floors:r,i:e})}for(const i of[-5.6,0,5.6])bf(n,t,{x:-14,z:i,ry:Math.PI/2,w:5.6,floors:3,i:40+Math.round(i)});for(const[i,s]of[[-1,52],[1,55]])bf(n,t,{x:-9.7,z:i*Tf,ry:i<0?0:Math.PI,w:6.4,floors:3,i:s})}function A6(){const n=new ce,t=[],e=[],i={t:{value:0},fire:{value:1},fog:{value:new Ct}};n.position.copy(Vi),T6(t,e),g6(t,jn),v6(t,e,jn),lg(t,jn,9.6,10,[-3.4,3.8]),lg(t,jn,10.4,-13,[-2.2,1.6,4]),_6(t,jn),x6(t,e,jn);const s=M6(t);n.add(Lt(t));const o=Lt(e,new Cn({color:"#ff9b3d",vertexColors:!0}));o.castShadow=!1,o.material.color.multiplyScalar(.95),n.add(o),p6(n,jn,i);const r=m6(7.4,5.2);r.m.position.copy(S6),r.m.rotation.y=-Math.PI/2;const a=new vo("#ff9a48",60,17,1.6),c=new vo("#ffb469",70,20,1.7),l=new vo("#e08a45",40,14,1.6);return a.position.set(jn-.4,2.8,0),c.position.copy(w6),l.position.copy(b6),n.add(r.m,a,c,l),_t.add(n),{g:n,fire:r,fireL:a,lampL:c,laneL:l,waterU:i,smokeUp:u=>R6(u,s)}}function R6(n,t){for(const e of t)Math.random()<n*2.4&&Re.emit({p:e.clone().add(Vi),v:O(1.4,2.6,.4),l:6,s0:2.4,s1:11,a:.55,c:"#3a3027",dr:.1});Math.random()<n*5&&Re.emit({p:O(Math.random()*26-15,17+Math.random()*4,Math.random()*-30+3).add(Vi),v:O(1.3,.1,.3),l:6,s0:5,s1:11,a:.4,c:"#4b3e31",dr:.02});for(const[e,i,s,o]of E6)Math.random()<n*7&&Re.emit({p:O(e,i,s).add(Vi),v:o?O(o*1.3,-1.7,.1):O(.25,1.1,.1),l:1.5,s0:.16,s1:1.5,a:.2,c:"#8c7860",dr:.9})}const nd=1.05,C6=(n,t,e)=>O(n,t,e).add(Vi);function P6(n,t){const e=t/nd%1;n.work(e<.62?Mt(.1,.62,e):1-Ee((e-.62)/.12,0,1)**2)}function L6(n,t){const e=Jt.localToWorld(O(0,1.5,0)).sub(Vi);if(n.workers.forEach((i,s)=>{const o=Qe(i.when,.28),r=Qe(Za-.35+s*.05,.3),a=o*(1-r),c=be.now<e0?be.now:be.now>Za?be.now-Za:e0;P6(i,c);const l=M.p.clone().sub(Vi).sub(i.g.position),u=Math.atan2(l.x,l.z);i.g.rotation.y=i.home,i.head.rotation.y=qc(u-i.home)*a,i.look(a);const f=i.head.localToWorld(O(0,.32,.5)).sub(Vi),h=s>5?1-Qe(Yr-.3,.2):1;i.ray.aim(f,e,a*h*(n.shade?.1:.42)),wi(i.when)&&(Kt(170-s*5,.09,.16,"square",120),ze(.1,1.6,1900)),wi(i.when+.2)&&Kt(1250,.04,.07,"square",900)}),be.now<e0||be.now>Za+.5){const i=(be.now<e0?be.now:be.now-Za)/nd-.74;if(Math.floor(i)!==Math.floor(i-t/nd)&&i>0){un(.55),Kt(75,.14,.22,"sine",40);for(const s of n.workers.slice(0,4))Pn(s.g.localToWorld(O(.4,1.1,1.2)),4)}}}function I6(n){const t=n.friend,e=Qe(m_,.5)*(1-Qe(g_,.5)),i=Qe(hu-.2,.7);t.g.position.set(1.75+i*2.1,0,.1+i*1.6),t.g.rotation.y=-Math.PI/2-i*.35,t.head.rotation.x=-e*.8+i*.45,t.b.rotation.x=-e*.1+i*.08,t.look(.12)}function D6(n){const[t,e]=n.guards,i=Ee((be.now-Yr)/(t6-Yr),0,1),s=Qe(Ti+.5,2.2);for(const v of n.guards)v.g.visible=be.now>=Yr-.1;const o=tt(-19,-2.3,i)-s*9,r=v=>Qe(v-.32,.26)*(1-Qe(v,.12)),a=r(Hs),c=r(Bc),l=Qe(e6-.15,.2),u=Qe(Ti-.3,.3)*(1-s),f=1-l,h=(v,x)=>[tt(1.1,.5,Math.max(x,v*.4)),tt(1.15,2.9,v)*f+x*2.05,tt(.7,1.1,x)],d=3.2;t.pose(-.75-u*.2,o-u*.7,.1,h(a,l),.45*f,a*-.2+l*.16,d),e.pose(1.5,o-.5-u*.2,-.3,h(c,l*.6),.45*f,c*-.2+l*.1,d);for(let v=0;v<5;v++)wi(Yr+.15+v*.52)&&(Ao(.5+v*.14),L.shake=Math.max(L.shake,.06+v*.03),Mn(C6(0,.2,o),3,1.6))}const U6=O(-.54,1.08,.1),N6=O(-.24,2.3,.6),F6=O(-.62,3.02,.52),O6=O(.5,1.08,.06),k6=O(.36,1.72,.55),id=(n,t,e)=>O(n,t,e).add(Vi);function z6(n){for(const[e,i]of[[Hs,1],[Bc,1.3],[Ti,.8]])wi(e)&&(Ao(i),un(.6),L.shake=.5,Pn(M.p.clone().setY(1.8),14));wi(Ti)&&(Kt(520,.5,.16,"sawtooth",90),ze(.45,2.6,2600));const t=[Hs,Bc,Ti].some(e=>be.now>=e&&be.now<e+vp);Wi.toneMappingExposure=t?0:n}function B6(){const n=Qe(hu+.2,.8),t=Qe(Hs,.1),e=Qe(Bc,.12),i=Qe(Ti+.5,2.2);M.st="walkto",M.v.set(0,0,0),M.p.copy(id(-.9+n*.7,0,t*.35+e*.25-i*9)),M.yaw=tt(Math.PI/2,Math.PI*.9,n),M.down=t*.25+e*.4}function H6(){const n=Qe(QP,.4),t=Qe(Hs,.1)*(1-Qe(Hs+.12,.4)),e=Qe(Bc,.12);mn.rotation.x=-.72*n*(1-Qe(hu,.5))+t*.5+e*.35,mn.rotation.z=t*.35-e*.3,Jt.rotation.x=-t*.4-e*.12,Gs.lit(1),Qn.position.copy(O6).lerp(k6,Qe(Hs,.12)*(1-Qe(Ti+.3,.6))),is.position.copy(U6).lerp(N6,Qe(p_,.4)).lerp(F6,n),is.position.y+=Math.sin(be.now*2.2)*.03-t*.25,lu(),is.quaternion.copy(Vd.quaternion),Hd.updateMatrixWorld()}function V6(n){const{arm:t}=n;n.fallen||(n.fallen=!0,us("torn"),t.visible=!0);const e=Ee((be.now-Ti)/(ig-Ti),0,1),i=Ee((be.now-sg)/.45,0,1)**2;t.position.set(tt(-.6,.35,e),tt(2.6,.07,e*e),tt(0,2.7,e)),t.rotation.set(tt(5,.1,e),0,tt(.4,.2,e)+i*1.3),wi(ig)&&(un(1.25),Pn(id(.35,.2,2.7),10),Mn(id(.35,.1,2.7),4,1.2)),wi(sg+.42)&&un(.9)}const xp=new Ct("#ff9430");function ug(n,t,e=0){const i=new ce,s=new ce,o=new ce,r=$n({side:Pe});i.add(s),s.add(Lt(G6(n,t,e),r)),o.position.set(0,2.02,.04),s.add(o);const a=eu({color:["#55493c","#4a4036","#5e4a38"][e%3],dark:"#2c251f",trim:t,m:r});a.g.scale.setScalar(1.12),o.add(a.g);const c=[-1,1].map(f=>{const h=U0(.075,n,1.5,r),d=U0(.062,_.k2,1.5,r),v=Lt([I(C(.16,.16,.18,.03),t),I(C(.06,.12,.08,.02),_.k0,p(.08,0,.06))]);return s.add(h,d,v),{s:f,a:h,f:d,fist:v}}),l=(f,h,d,v)=>{const{s:x,a:g,f:m,fist:w}=c[f],S=O(x*.46,1.78,0),y=O(x*h,d,v),z=S.clone().lerp(y,.5).add(O(x*.16,-.12,-.14));Xi(g,S,z),Xi(m,z,y),w.position.copy(y)},u=f=>a.eye.color.copy(xp).multiplyScalar(tt(.3,3.4,f));return l(0,.62,1.05,.15),l(1,.62,1.05,.15),u(0),{g:i,b:s,head:o,arms:c,hand:l,look:u}}function G6(n,t,e){const i=e%2?[I(new Q(.2,.2,.62,8),_.r0,p(0,1.5,-.4)),...[1.3,1.68].map(s=>I(new Q(.22,.22,.05,8),t,p(0,s,-.4))),I(new Q(.05,.05,.5,6),_.k0,p(.12,1.98,-.42))]:[I(C(.52,.48,.24,.05),_.k1,p(0,1.52,-.38)),...[-.16,.16].map(s=>I(C(.06,.56,.28,.02),t,p(s,1.52,-.38)))];return[Hn([[1.02,.28,.24,.24],[1.3,.34,.3,.26],[1.8,.42,.28,.28],[1.98,.22,.16,.18]],"#2a231d"),Hn([[1.42,.4,.37,.3],[1.86,.44,.28,.3]],n,Os),Hn([[1.2,.35,.33,.26],[1.44,.38,.35,.28]],_.k3,Os),Hn([[.5,.42,.4,.3],[1.14,.32,.3,.26]],["#5a3d28","#4c3826","#63452e"][e%3],Os),Hn([[.62,.4,.3,.36],[1.14,.31,.26,.28]],n,{from:2,to:6}),I(C(.72,.1,.6,.03),t,p(0,1.16,0)),I(C(.16,.16,.08,.02),_.b1,p(0,1.16,.32)),...Ma(-1,-.48,1.8,.2,n,_.k2),...Ma(1,.48,1.8,.2,n,_.k2),...iu([[-.28,1.72,.2],[.28,1.72,.2],[-.22,1.3,.24],[.22,1.3,.24]],.024),bo([[.1,1.95,-.3],[.4,2.02,-.2],[.42,1.7,.1],[.26,1.5,.28]],.03,_.k0),...i,...[-.18,.18].flatMap(s=>[I(new Q(.07,.06,.9,7),_.k1,p(s,.62,0)),I(new Tn(.09,6,5),_.k3,p(s,.5,.02)),I(new Q(.09,.1,.24,7),_.k2,p(s,.24,0)),I(C(.2,.13,.4,.03),_.k0,p(s,.07,.07))])]}function W6(n){const t=new ce;t.add(Lt([I(new Q(.035,.035,.9,6),_.b0,p(0,0,.35,Math.PI/2)),I(C(.5,.26,.26,.04),_.k3,p(0,0,.8))])),n.b.add(t);const e=Lt([I(C(1.3,.9,.7,.06),_.k1,p(0,.45,0),.8),I(C(1.5,.18,.85,.04),_.b0,p(0,.95,0))]);return e.position.z=1.25,n.g.add(e),i=>{const s=tt(1.3,2.75,i),o=tt(.72,.3,i);n.hand(1,.4,s,o),n.hand(0,.3,1.25,.6),t.position.set(.4,s,o),t.rotation.x=tt(.12,-1.1,i),n.b.rotation.x=tt(.2,-.06,i)}}function fg(){const n=Vo(0,0,{big:!0});return vn.pop(),_t.remove(n.mark),n.pose=(t,e,i,s,o,r,a)=>{n.rg.rotation.x+=Math.hypot(t-n.p.x,e-n.p.z)*2,n.p.set(t,0,e),n.g.position.copy(n.p),n.g.rotation.y=i,n.b.rotation.x=r;for(const c of n.arms){c.h.set(c.s*s[0],s[1],s[2]);const l=O(c.s*.78,1.85,0),u=l.clone().lerp(c.h,.5).add(O(c.s*.3,.12,-.12));Xi(c.a,l,u),Xi(c.f,u,c.h),c.cl.position.copy(c.h),c.jaws.forEach((f,h)=>f.rotation.y=(h?1:-1)*o)}n.mg.color.copy(xp).multiplyScalar(a)},n}function X6(){const n=new ce,t=$n({side:Pe}),e=Lt(nu(),t),i=Lt(Od(),t),s=Lt(kd(),t),o=O(.1,.62,0),r=O(0,1.24,0);return e.up0=i.up0=O(0,1,0),Xi(e,O(),o),Xi(i,o,r),s.position.copy(r),n.add(e,i,s),n.scale.copy(Jt.scale),n.add(Lt([bo([[0,.05,0],[.08,-.1,.04],[.02,-.26,.1]],.025,_.b1),bo([[0,.05,0],[-.07,-.08,-.03],[-.13,-.2,0]],.02,_.k0)])),n}function q6(){const n=new Q(.5,.09,1,20,1,!0);n.translate(0,.5,0);const t={k:{value:0},c:{value:xp}},e=new me(n,new Le({transparent:!0,depthWrite:!1,side:Pe,blending:si,uniforms:t,vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform float k;uniform vec3 c;void main(){gl_FragColor=vec4(c*k*(.42-.26*y)*smoothstep(1.,.9,y),1.);}"}));e.frustumCulled=!1,e.renderOrder=8;const i=O(0,1,0);let s=!0;return{m:e,aim:(o,r,a)=>{e.visible=s||a>.01,s=!1;const c=r.clone().sub(o),l=c.length()||.01;e.position.copy(o),e.quaternion.setFromUnitVectors(i,c.divideScalar(l)),e.scale.set(1,l,1),t.k.value=a}}}const Hr={fog:"#4d3f31",near:13,far:62,sun:1.5,hemi:1.15},$6=70,Y6=40,K6={sun:.25,hemi:.35};let hn=null,Mi=null;function Z6(){const n=A6(),{g:t}=n,e=ug(hg[0],hg[1],2),i=[];for(let r=0;r<8;r++){const a=r%2?1:-1,c=[-5.4,-5.4,-9.6,-9.6,-14,-14,6.3,6.3][r],l=ug(["#40372e","#54402f","#4a4036"][r%3],"#7a5b2c",r);l.g.position.set(a*(jn-1.9),0,c),l.home=a*Math.PI/2,l.work=W6(l),l.when=Jh+(hu-Jh)*Math.sqrt([0,2,1,4,5,6,3,7][r]/7)*.9,l.ray=q6(),t.add(l.g,l.ray.m),i.push(l)}const s=[fg(),fg()],o=X6();return t.add(e.g,o,...s.map(r=>r.g)),{stage:n,g:t,friend:e,workers:i,guards:s,arm:o,fallen:!1,shade:!1}}const hg=["#5b4e40","#a67c3a"];function j6(){hn??(hn=Z6()),Mi={fog:_t.fog.color.clone(),near:_t.fog.near,far:_t.fog.far,sky:tn.fog.value.clone(),sun:Je.intensity,hemi:Bi.intensity,ash:Xn.k.value,exposure:Wi.toneMappingExposure},hn.g.visible=!0,hn.fallen=!1,hn.arm.visible=!1,us("whole"),Re.L.length=0,Xn.k.value=0,_t.fog.color.set(Hr.fog),_t.fog.near=Hr.near,_t.fog.far=Hr.far,tn.fog.value.set(Hr.fog),hn.stage.waterU.fog.value.set(Hr.fog);for(let n=0;n<240;n++)hn.stage.smokeUp(1/30),Re.up(1/30)}function y_(){hn.g.visible=!1,_t.fog.color.copy(Mi.fog),_t.fog.near=Mi.near,_t.fog.far=Mi.far,tn.fog.value.copy(Mi.sky),Xn.k.value=Mi.ash,Je.intensity=Mi.sun,Bi.intensity=Mi.hemi,Wi.toneMappingExposure=Mi.exposure}function J6(){Mi&&(y_(),Mi=null,us("armed"),Re.L.length=0,L.shake=0,M_())}function Q6(n){const{stage:t}=hn;hn.shade=be.now>Hs-.45&&be.now<Ti+vp;const e=hn.shade?K6:Hr;Je.intensity=e.sun,Bi.intensity=e.hemi;const i=1+.06*Math.sin(be.now*17)+.05*Math.sin(be.now*29);t.fire.u.k.value=(hn.shade?.72:.6)*i,t.fire.u.t.value=be.now,t.fireL.intensity=55*i,t.lampL.intensity=hn.shade?0:$6,t.laneL.intensity=hn.shade?5:Y6,t.waterU.t.value=be.now,t.waterU.fire.value=(hn.shade?1.25:.9)*i,t.smokeUp(n),B6(),To(0,()=>{L.mode!=="open"||!hn.g.visible||(H6(),_t.updateMatrixWorld(),L6(hn,n))}),I6(hn),D6(hn),z6(Mi.exposure),be.now>=Ti&&V6(hn)}function tL(n,t,e){n6(n),n<gp?Q6(t):(hn.g.visible&&(y_(),Re.L.length=0,Xn.k.value=0),r6()),i6(e)}const eL={dur:v_,begin:j6,update:tL,end:J6};function nL(){const n={t:{value:0},open:{value:0},part:{value:0},asp:{value:1},mid:{value:new rt},half:{value:new rt(.1,.02)},roll:{value:0}},t=new me(new gn(2,2),new Le({uniforms:n,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 p;uniform float t,open,part,asp,roll;uniform vec2 mid,half_;${Fd}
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
      }`.replaceAll("half_","halfS")}));n.halfS=n.half,t.frustumCulled=!1,t.renderOrder=50,t.visible=!1,_t.add(t);const e=[0,1,2,3].map(()=>new k),i=[0,1,2,3].map(()=>new k);return t.onBeforeRender=()=>{const s=ae.aspect;e.forEach((l,u)=>i[u].copy(l).project(ae));const[o,r,a,c]=i;n.asp.value=s,n.mid.value.set((o.x+r.x)/4+a.x/2,(o.y+r.y)/4+a.y/2),n.roll.value=Math.atan2(r.y-o.y,(r.x-o.x)*s),n.half.value.set(Math.hypot((r.x-o.x)*s,r.y-o.y)/2,Math.hypot((c.x-a.x)*s,c.y-a.y))},{m:t,u:n,eye:e}}const S_=.7,xo=1.3,w_=3,Mp=5.7,H0=7.7,w0=8.7,Mo=10,dg=10.7,b_=12.2,E_=O(0,.28,.4),iL=[O(-.2,.28,.24),O(.2,.28,.24),E_,O(0,.35,.385)],sL=.55,oL=.22,rL=O(.12,.3,.16),aL=new le().makeRotationFromEuler(new On(1.5,.7,.5)),pg=new le,cL=new Ci,mg=new Ci,gg=O(),vg=O(),lL=O(1,1,1),uL=O(0,1,0),fL=O(-1.15,.16,.75);let yo=null,rs=0,yp=-1,T_=1;const zo=n=>yp<n&&rs>=n,Vn=(n,t)=>Mt(n,n+t,rs);function hL(){const n=an.clone();return _t.add(n),{sky:nL(),prop:n}}function dL(){yo??(yo=hL()),yp=-1,T_=Xn.k.value,Xn.k.value=0,Re.L.length=0,us("torn"),yo.prop.visible=!0,yo.sky.m.visible=!1}function pL(){yo.sky.m.visible=yo.prop.visible=!1,Xn.k.value=T_,Re.L.length=0,L.shake=0,us("armed"),M_()}const mL=()=>.12*Vn(S_,.5)+.88*Vn(xo+.4,1.2)+.25*Vn(Mo,.1);function gL(){const n=Vn(H0,1.1);__(),M.p.y*=1-n,gi.rotation.x*=1-n,gi.rotation.z*=1-n,To(0,()=>{if(L.mode!=="open")return;const t=[...xa,...Pc],e=t.map(r=>r.rotation.x),i=Vn(dg+.3,1.2)*oL,s=mL();x_(),t.forEach((r,a)=>r.rotation.x=tt(r.rotation.x,e[a],n)*(1-i)),Jt.position.y+=i*1.05;const o=Vn(H0+.6,.5)*(1-Vn(Mo+.1,.5));mn.rotation.x=tt(0,sL,n)-Vn(dg,.8)*.7,mn.rotation.y+=o*-.6,Gs.lit(s),Gs.openTo(1),$s.intensity=_p*Math.min(s,1),vL(),_t.updateMatrixWorld(),_L()})}function vL(){const{prop:n}=yo,t=Vn(w0-.6,.55),e=Vn(w0+.2,Mo-w0-.2)**1.5;if(Jt.updateWorldMatrix(!0,!1),rs<Mo){pg.compose(rr,cL.setFromAxisAngle(uL,M.yaw),lL),aL.clone().setPosition(fL).premultiply(pg).decompose(n.position,n.quaternion,n.scale),Jt.matrixWorld.clone().multiply(an.matrix.compose(an.position,an.quaternion,an.scale)).decompose(gg,mg,vg),n.position.lerp(gg,e),n.position.y+=Math.sin(e*Math.PI)*.35,n.quaternion.slerp(mg,e),n.scale.copy(vg),n.updateMatrixWorld();const i=Jt.worldToLocal(n.localToWorld(rL.clone()));Qn.position.lerp(i,t)}else Qn.position.lerp(an.position.clone().add(O(.16,.1,.25)),1-Vn(Mo+.35,.4));lu()}function _L(){const{m:n,u:t,eye:e}=yo.sky,i=Ee((rs-xo-.5)/(w_-xo-.5),0,1)-Vn(Mp,1.15);n.visible=i>.001||rs<.05,n.visible&&(iL.forEach((s,o)=>mn.localToWorld(e[o].copy(s))),t.t.value=rs,t.open.value=Ee(i,0,1),t.part.value=Vn(xo+.5,3))}function xL(){if(zo(S_)&&Kt(1318,1.6,.05,"sine"),zo(xo)&&ze(2.2,.5,700,.5),[220,330,415,554,659,880].forEach((t,e)=>{zo(xo+.9+e*.42)&&Kt(t,3.6-e*.3,.07,e?"sine":"triangle")}),zo(H0)&&ze(.5,1,500,1),zo(w0)&&un(.6),!zo(Mo))return;const n=Jt.localToWorld(an.position.clone());un(1.3),Ao(1),Kt(110,.9,.3,"sawtooth",220),ze(.8,2.6,2200),Pn(n,18),Mn(n,8,2.4),L.shake=.35}const i0=[{at:Mp+1.1,a:[-3.3,1,-.6,.7,1.7,1.5,50],b:[-3.7,.9,-1,.7,2.1,1.5,50]},{at:H0+.45,a:[-1.6,1.6,-3.7,.45,.9,-.1,38],b:[-1.35,1.5,-3.4,.35,1.1,0,38]},{at:Mo+.25,a:[-1.5,.75,-2.9,.15,1.3,0,42],b:[-1.2,.6,-2.6,.15,1.55,0,42]}],ML=O(.04,-.12,2.1),yL=O(0,.2,.95),_g=O(),xg=O();function SL(n){var c;let t=i0.length-1;for(;t>=0&&i0[t].at>rs;)t--;if(t<0){mn.updateWorldMatrix(!0,!1);const l=mn.localToWorld(E_.clone()),u=Vn(xo,w_-xo)**1.6*(1-Vn(Mp,1.1));xg.copy(ML).applyMatrix4(mn.matrixWorld),_g.copy(yL).applyMatrix4(mn.matrixWorld),n.p.copy(xg).lerp(_g,u),n.f.copy(l),n.fov=32;return}const{at:e,a:i,b:s}=i0[t],o=Mt(e,((c=i0[t+1])==null?void 0:c.at)??b_,rs),r=i.map((l,u)=>tt(l,s[u],o));n.p.set(r[0],r[1],r[2]).add(rr),n.f.set(r[3],r[4],r[5]).add(rr);const a=Math.max(1,1.3/ae.aspect);n.fov=Math.min(95,2*E0.radToDeg(Math.atan(Math.tan(E0.degToRad(r[6]/2))*a)))}function wL(n,t,e){yp=n===0?-1:rs,rs=n,zo(Mo)&&(us("armed"),yo.prop.visible=!1),gL(),xL(),SL(e)}const bL={dur:b_,begin:dL,update:wL,end:pL},Ki=[aP,VP,JP,eL,bL],Mg=.45,We={i:-1,t:0,asked:!1,out:-1},Sp=n=>ye("black").classList.toggle("off",!n);function sd(){var n;(n=Ki[We.i])==null||n.end(),L.area=null;do We.i++;while(We.i<Ki.length&&!Ki[We.i].dur);if(We.t=0,We.out=-1,We.asked=!1,ye("skip").classList.add("off"),We.i>=Ki.length)return A_();Ki[We.i].begin(),Ki[We.i].update(0,0,ia),Sp(!1)}function A_(){We.i=-1,L.area=null,us("armed"),ye("skip").classList.add("off"),M.p.copy(O(0,0,4)),M.v.set(0,0,0),M.yaw=Math.PI+Ve,M.st="sleep",M.down=1,L.mode="wake",L.wakeT=0,Sp(!1)}function EL(){L.mode="open",We.asked=!1,sd()}function TL(n){var e,i,s;if(L.mode!=="open")return;const t=Ki[We.i];if(We.t+=n,t.update(Math.min(We.t,t.dur),n,ia),(e=t.done)!=null&&e.call(t)&&((i=Ki[We.i+1])!=null&&i.cut))return sd();(We.out>=0||(s=t.done)!=null&&s.call(t))&&(We.out=Math.max(0,We.out)+n),(We.t>t.dur-Mg||We.out>=0)&&Sp(!0),(We.t>=t.dur||We.out>Mg)&&sd()}function R_(n){if(!(L.mode!=="open"||Ki[We.i].play&&!n)){if(!We.asked)return We.asked=!0,ye("skip").classList.remove("off");Ki[We.i].end(),A_()}}addEventListener("keydown",n=>!n.repeat&&R_(n.code==="Escape"));ye("c").addEventListener("pointerdown",()=>R_(!1));const AL=.28;function C_(n){let t=n;L.slow>0&&(L.slow-=n,t=n*.06),L.focus>0&&L.slow<=0&&(L.focus-=n,t=n*AL),L.time+=t,tn.t.value=L.time,Xn.t.value=L.time,Xn.c.value.copy(ys),Nd.uniforms.t.value=L.time,zs.uniforms.t.value=L.time%10,zs.uniforms.hurt.value=Ie(zs.uniforms.hurt.value,M.st==="hurt"||M.hp===1&&L.mode==="play"?.5:0,6,n),L.mode==="wake"&&(L.wakeT+=n,L.wakeT>.9&&M.st==="sleep"&&(M.st="idle"),L.wakeT>2.6&&(L.mode="play",ye("hud").classList.remove("off"))),TL(n),L.mode==="sky"&&HT(n),dC(t),Wv(t),TC(),X4(t),YE(t),rR(t),DC(t);for(const e of vn)SR(e,t);Ob(t),oE(t),cC(t),xR(t),uT(t),uC(),JT(),mT(t),fC(),nA(t),w4(t),_4(t),mE(t),Re.up(t),Yc.up(t),hv(n),n5(M.p,n),vE(t),RE(n),g5(L.mode==="open"?ia.f:M.p),eE(n)}let od=0,ja=0,yg=0;function P_(n){if(requestAnimationFrame(P_),window.GAME.hold)return;const t=(n-od)/1e3;od=n;const e=Ee(t,.001,.04);C_(e),Ws.render(e),t<.2&&++yg>60&&(ja=t>.026?ja+1:Math.max(0,ja-1),ja>50&&LT()&&(ja=0,yg=0))}lC();v4();Jc();hv(.016);window.GAME={P:M,EN:vn,step:C_,get time(){return L.time},render:()=>Ws.render(.016),get mode(){return L.mode},set:n=>{n.got!=null&&(L.got=n.got,Jc()),n.cine&&dv()},hold:!1,K:fi,hit:()=>{tl(),Bs.on=!1},roll:Qd,info:Wi.info,get s(){return{got:L.got,wave:L.wave,cin:L.cin,gateY:L.gateY,vh:Si.hp,fin:Un.st}}};const RL=new URLSearchParams(location.search).has("skip");ye("start").onclick=()=>{Zc(),de==null||de.resume(),ye("title").classList.add("off"),RL?L.mode="wake":EL(),ye("start").blur(),ye("start").disabled=!0,ye("c").focus()};ye("again").onclick=()=>location.reload();var Sg;(Sg=document.fonts)==null||Sg.ready.catch(()=>{});ye("start").disabled=!1;ye("start").textContent="눈뜨기";requestAnimationFrame(n=>{od=n,P_(n)});
