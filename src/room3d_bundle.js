/* うちのこ日和：3D の おへや（src/room3d/）と Three.js 0.170.0（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */
var UchinokoRoom3D=(()=>{var qa=Object.defineProperty;var Kf=Object.getOwnPropertyDescriptor;var Jf=Object.getOwnPropertyNames;var $f=Object.prototype.hasOwnProperty;var Yh=(i,t)=>{for(var e in t)qa(i,e,{get:t[e],enumerable:!0})},Qf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Jf(t))!$f.call(i,s)&&s!==e&&qa(i,s,{get:()=>t[s],enumerable:!(n=Kf(t,s))||n.enumerable});return i};var jf=i=>Qf(qa({},"__esModule",{value:!0}),i);var rv={};Yh(rv,{VERSION:()=>Zf,create:()=>sv,supports:()=>Yf});var tp=0,Zh=1,ep=2;var ld=1,Zl=2,Si=3,Xi=0,hn=1,Xe=2,Gi=0,Zs=1,Kh=2,Jh=3,$h=4,np=5,ps=100,ip=101,sp=102,rp=103,op=104,ap=200,cp=201,lp=202,hp=203,Cc=204,Rc=205,up=206,dp=207,fp=208,pp=209,mp=210,gp=211,xp=212,yp=213,_p=214,Ic=0,Pc=1,Fc=2,Qs=3,Dc=4,Lc=5,Uc=6,Nc=7,hd=0,vp=1,Mp=2,Hi=0,bp=1,Sp=2,wp=3,Tp=4,Ap=5,Ep=6,Kl=7,Qh="attached",Cp="detached",ud=300,js=301,tr=302,Bc=303,zc=304,ma=306,Cr=1e3,Ti=1001,Oc=1002,Dn=1003,Rp=1004;var lo=1005;var bn=1006,Ya=1007;var xs=1008;var Ci=1009,dd=1010,fd=1011,Rr=1012,Jl=1013,ys=1014,hi=1015,Vr=1016,$l=1017,Ql=1018,er=1020,pd=35902,md=1021,gd=1022,kn=1023,xd=1024,yd=1025,Ks=1026,nr=1027,_d=1028,jl=1029,vd=1030,th=1031;var eh=1033,No=33776,Bo=33777,zo=33778,Oo=33779,kc=35840,Vc=35841,Gc=35842,Hc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37808,Zc=37809,Kc=37810,Jc=37811,$c=37812,Qc=37813,jc=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,ko=36492,al=36494,cl=36495,Md=36283,ll=36284,hl=36285,ul=36286;var Vo=2300,dl=2301,Za=2302,jh=2400,tu=2401,eu=2402;var Ip=3200,Pp=3201;var nh=0,Fp=1,Vi="",Je="srgb",cr="srgb-linear",ga="linear",De="srgb";var Ps=7680;var nu=519,Dp=512,Lp=513,Up=514,bd=515,Np=516,Bp=517,zp=518,Op=519,iu=35044;var su="300 es",Ai=2e3,Go=2001,qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=1234567,Sr=Math.PI/180,Ir=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ln(i,t,e){return Math.max(t,Math.min(e,i))}function ih(i,t){return(i%t+t)%t}function kp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vp(i,t,e){return i!==t?(e-i)/(t-i):0}function wr(i,t,e){return(1-e)*i+e*t}function Gp(i,t,e,n){return wr(i,t,1-Math.exp(-e*n))}function Hp(i,t=1){return t-Math.abs(ih(i,t*2)-t)}function Wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yp(i,t){return i+Math.random()*(t-i)}function Zp(i){return i*(.5-Math.random())}function Kp(i){i!==void 0&&(ru=i);let t=ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jp(i){return i*Sr}function $p(i){return i*Ir}function Qp(i){return(i&i-1)===0&&i!==0}function jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function em(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),l=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*d,a*h);break;case"YZY":i.set(c*d,a*u,c*f,a*h);break;case"ZXZ":i.set(c*f,c*d,a*u,a*h);break;case"XZX":i.set(a*u,c*p,c*l,a*h);break;case"YXY":i.set(c*l,a*u,c*p,a*h);break;case"ZYZ":i.set(c*p,c*l,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sd={DEG2RAD:Sr,RAD2DEG:Ir,generateUUID:$i,clamp:ln,euclideanModulo:ih,mapLinear:kp,inverseLerp:Vp,lerp:wr,damp:Gp,pingpong:Hp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Zp,seededRandom:Kp,degToRad:Jp,radToDeg:$p,isPowerOfTwo:Qp,ceilPowerOfTwo:jp,floorPowerOfTwo:tm,setQuaternionFromProperEuler:em,normalize:vn,denormalize:Xs},Rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],f=n[7],d=n[2],l=n[5],p=n[8],x=s[0],g=s[3],m=s[6],M=s[1],S=s[4],y=s[7],I=s[2],T=s[5],b=s[8];return r[0]=o*x+a*M+c*I,r[3]=o*g+a*S+c*T,r[6]=o*m+a*y+c*b,r[1]=h*x+u*M+f*I,r[4]=h*g+u*S+f*T,r[7]=h*m+u*y+f*b,r[2]=d*x+l*M+p*I,r[5]=d*g+l*S+p*T,r[8]=d*m+l*y+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=u*o-a*h,d=a*c-u*r,l=h*r-o*c,p=e*f+n*d+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*h-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=l*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new ge;function wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=Ho("canvas");return i.style.display="block",i}var ou={};function Mr(i){i in ou||(ou[i]=!0,console.warn(i))}function im(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function sm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Te={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?ga:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var au=[.64,.33,.3,.6,.15,.06],cu=[.2126,.7152,.0722],lu=[.3127,.329],hu=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[cr]:{primaries:au,whitePoint:lu,transfer:ga,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:cu,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:au,whitePoint:lu,transfer:De,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:cu,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var Fs,fl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=Ho("canvas")),Fs.width=t.width,Fs.height=t.height;let n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},om=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ja(s[o].image)):r.push(Ja(s[o]))}else r=Ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var am=0,An=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=bn,o=xs,a=kn,c=Ci,h=i.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=$i(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ud;An.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],d=c[1],l=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+l+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,y=(l+1)/2,I=(m+1)/2,T=(u+d)/4,b=(f+x)/4,w=(p+g)/4;return S>y&&S>I?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=b/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=w/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=b/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(f-x)/M,this.z=(d-u)/M,this.w=Math.acos((h+l+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new An(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],l=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=l,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==d||h!==l||u!==p){let g=1-a,m=c*d+h*l+u*p+f*x,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let I=Math.sqrt(S),T=Math.atan2(I,m*M);g=Math.sin(g*T)/I,a=Math.sin(a*T)/I}let y=a*M;if(c=c*g+d*y,h=h*g+l*y,u=u*g+p*y,f=f*g+x*y,g===1-a){let I=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=I,h*=I,u*=I,f*=I}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o],d=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+u*f+c*l-h*d,t[e+1]=c*p+u*d+h*f-a*l,t[e+2]=h*p+u*l+a*d-c*f,t[e+3]=u*p-a*f-c*d-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"YXZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"ZXY":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"ZYX":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"YZX":this._x=d*u*f+h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f-d*l*p;break;case"XZY":this._x=d*u*f-h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f+d*l*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(u-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(n>a&&n>f){let l=2*Math.sqrt(1+n-a-f);this._w=(u-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-n-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+u)/l}else{let l=2*Math.sqrt(1+f-n-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+u)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),f=Math.sin((1-e)*u)/h,d=Math.sin(e*u)/h;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*u,this.y=n+c*u+a*h-r*f,this.z=s+c*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $a.copy(this).projectOnVector(t),this.sub($a)}reflect(t){return this.sub($a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$a=new C,du=new Ae,Yi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),uo.subVectors(this.max,gr),Ds.subVectors(t.a,gr),Ls.subVectors(t.b,gr),Us.subVectors(t.c,gr),Ui.subVectors(Ls,Ds),Ni.subVectors(Us,Ls),as.subVectors(Ds,Us);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-as.z,as.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,as.z,0,-as.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-as.y,as.x,0];return!Qa(e,Ds,Ls,Us,uo)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Ds,Ls,Us,uo))?!1:(fo.crossVectors(Ui,Ni),e=[fo.x,fo.y,fo.z],Qa(e,Ds,Ls,Us,uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new C,new C,new C,new C,new C,new C,new C,new C],$n=new C,ho=new Yi,Ds=new C,Ls=new C,Us=new C,Ui=new C,Ni=new C,as=new C,gr=new C,uo=new C,fo=new C,cs=new C;function Qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),h=e.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var cm=new Yi,xr=new C,ja=new C,_s=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(ja)),this.expandByPoint(xr.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new C,tc=new C,po=new C,Bi=new C,ec=new C,mo=new C,nc=new C,qo=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tc.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(po),a=Bi.dot(this.direction),c=-Bi.dot(po),h=Bi.lengthSq(),u=Math.abs(1-o*o),f,d,l,p;if(u>0)if(f=o*c-a,d=o*a-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let x=1/u;f*=x,d*=x,l=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),l=d*(d+2*c)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tc).addScaledVector(po,d),l}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){ec.subVectors(e,t),mo.subVectors(n,t),nc.crossVectors(ec,mo);let o=this.direction.dot(nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let c=a*this.direction.dot(mo.crossVectors(Bi,mo));if(c<0)return null;let h=a*this.direction.dot(ec.cross(Bi));if(h<0||c+h>o)return null;let u=-a*Bi.dot(nc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,c,h,u,f,d,l,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,u,f,d,l,p,x,g)}set(t,e,n,s,r,o,a,c,h,u,f,d,l,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=u,m[10]=f,m[14]=d,m[3]=l,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,l=o*f,p=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=d-x*h,e[9]=-a*c,e[2]=x-d*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,l=c*f,p=h*u,x=h*f;e[0]=d+x*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=l*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,l=c*f,p=h*u,x=h*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,l=o*f,p=a*u,x=a*f;e[0]=c*u,e[4]=p*h-l,e[8]=d*h+x,e[1]=c*f,e[5]=x*h+d,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*u,e[4]=x-d*f,e[8]=p*f+l,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=l*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=d*f+x,e[5]=o*u,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,hm)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),zi.crossVectors(n,Pn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),zi.crossVectors(n,Pn)),zi.normalize(),go.crossVectors(Pn,zi),s[0]=zi.x,s[4]=go.x,s[8]=Pn.x,s[1]=zi.y,s[5]=go.y,s[9]=Pn.y,s[2]=zi.z,s[6]=go.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],f=n[5],d=n[9],l=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],S=n[7],y=n[11],I=n[15],T=s[0],b=s[4],w=s[8],_=s[12],v=s[1],E=s[5],P=s[9],F=s[13],U=s[2],V=s[6],D=s[10],G=s[14],O=s[3],tt=s[7],J=s[11],ht=s[15];return r[0]=o*T+a*v+c*U+h*O,r[4]=o*b+a*E+c*V+h*tt,r[8]=o*w+a*P+c*D+h*J,r[12]=o*_+a*F+c*G+h*ht,r[1]=u*T+f*v+d*U+l*O,r[5]=u*b+f*E+d*V+l*tt,r[9]=u*w+f*P+d*D+l*J,r[13]=u*_+f*F+d*G+l*ht,r[2]=p*T+x*v+g*U+m*O,r[6]=p*b+x*E+g*V+m*tt,r[10]=p*w+x*P+g*D+m*J,r[14]=p*_+x*F+g*G+m*ht,r[3]=M*T+S*v+y*U+I*O,r[7]=M*b+S*E+y*V+I*tt,r[11]=M*w+S*P+y*D+I*J,r[15]=M*_+S*F+y*G+I*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],u=t[2],f=t[6],d=t[10],l=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*h*f-r*a*d+n*h*d+s*a*l-n*c*l)+x*(+e*c*l-e*h*d+r*o*d-s*o*l+s*h*u-r*c*u)+g*(+e*h*f-e*a*l-r*o*f+n*o*l+r*a*u-n*h*u)+m*(-s*a*u-e*c*f+e*a*d+s*o*f-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=t[9],d=t[10],l=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=f*g*h-x*d*h+x*c*l-a*g*l-f*c*m+a*d*m,S=p*d*h-u*g*h-p*c*l+o*g*l+u*c*m-o*d*m,y=u*x*h-p*f*h+p*a*l-o*x*l-u*a*m+o*f*m,I=p*f*c-u*x*c-p*a*d+o*x*d+u*a*g-o*f*g,T=e*M+n*S+s*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return t[0]=M*b,t[1]=(x*d*r-f*g*r-x*s*l+n*g*l+f*s*m-n*d*m)*b,t[2]=(a*g*r-x*c*r+x*s*h-n*g*h-a*s*m+n*c*m)*b,t[3]=(f*c*r-a*d*r-f*s*h+n*d*h+a*s*l-n*c*l)*b,t[4]=S*b,t[5]=(u*g*r-p*d*r+p*s*l-e*g*l-u*s*m+e*d*m)*b,t[6]=(p*c*r-o*g*r-p*s*h+e*g*h+o*s*m-e*c*m)*b,t[7]=(o*d*r-u*c*r+u*s*h-e*d*h-o*s*l+e*c*l)*b,t[8]=y*b,t[9]=(p*f*r-u*x*r-p*n*l+e*x*l+u*n*m-e*f*m)*b,t[10]=(o*x*r-p*a*r+p*n*h-e*x*h-o*n*m+e*a*m)*b,t[11]=(u*a*r-o*f*r-u*n*h+e*f*h+o*n*l-e*a*l)*b,t[12]=I*b,t[13]=(u*x*s-p*f*s+p*n*d-e*x*d-u*n*g+e*f*g)*b,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*b,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*d+e*a*d)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,u=o+o,f=a+a,d=r*h,l=r*u,p=r*f,x=o*u,g=o*f,m=a*f,M=c*h,S=c*u,y=c*f,I=n.x,T=n.y,b=n.z;return s[0]=(1-(x+m))*I,s[1]=(l+y)*I,s[2]=(p-S)*I,s[3]=0,s[4]=(l-y)*T,s[5]=(1-(d+m))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(p+S)*b,s[9]=(g-M)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let h=1/r,u=1/o,f=1/a;return Qn.elements[0]*=h,Qn.elements[1]*=h,Qn.elements[2]*=h,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),l,p;if(a===Ai)l=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Go)l=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){let c=this.elements,h=1/(e-t),u=1/(n-s),f=1/(o-r),d=(e+t)*h,l=(n+s)*u,p,x;if(a===Ai)p=(o+r)*f,x=-2*f;else if(a===Go)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new C,Qn=new de,lm=new C(0,0,0),hm=new C(1,1,1),zi=new C,go=new C,Pn=new C,fu=new de,pu=new Ae,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],f=s[2],d=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ln(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,mu=new C,Bs=new Ae,vi=new de,xo=new C,yr=new C,dm=new C,fm=new Ae,gu=new C(1,0,0),xu=new C(0,1,0),yu=new C(0,0,1),_u={type:"added"},pm={type:"removed"},zs={type:"childadded",child:null},ic={type:"childremoved",child:null},mn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Gn,n=new Ae,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ge}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xo.copy(t):xo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(yr,xo,this.up):vi.lookAt(xo,yr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(vi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),l.length>0&&(n.animations=l),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new C(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new C,Mi=new C,sc=new C,bi=new C,Os=new C,ks=new C,vu=new C,rc=new C,oc=new C,ac=new C,cc=new Re,lc=new Re,hc=new Re,ms=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Mi.subVectors(n,e),sc.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Mi),c=jn.dot(sc),h=Mi.dot(Mi),u=Mi.dot(sc),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,l=(h*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-l-p,p,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return cc.setScalar(0),lc.setScalar(0),hc.setScalar(0),cc.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(hc,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Mi.subVectors(t,e),jn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),jn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),ks.subVectors(r,n),rc.subVectors(t,n);let c=Os.dot(rc),h=ks.dot(rc);if(c<=0&&h<=0)return e.copy(n);oc.subVectors(t,s);let u=Os.dot(oc),f=ks.dot(oc);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Os,o);ac.subVectors(t,r);let l=Os.dot(ac),p=ks.dot(ac);if(p>=0&&l<=p)return e.copy(r);let x=l*h-c*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(ks,a);let g=u*p-l*f;if(g<=0&&f-u>=0&&l-p>=0)return vu.subVectors(r,s),a=(f-u)/(f-u+(l-p)),e.copy(s).addScaledVector(vu,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(Os,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},yo={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=ih(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uc(o,r,t+1/3),this.g=uc(o,r,t),this.b=uc(o,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Te.fromWorkingColorSpace(pn.copy(this),t),Math.round(ln(pn.r*255,0,255))*65536+Math.round(ln(pn.g*255,0,255))*256+Math.round(ln(pn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Je){Te.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(yo);let n=wr(Oi.h,yo.h,e),s=wr(Oi.s,yo.s,e),r=wr(Oi.l,yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new bt;bt.NAMES=Td;var mm=0,Zi=class extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=$i(),this.name="",this.blending=Zs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Rc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cc&&(n.blendSrc=this.blendSrc),this.blendDst!==Rc&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ln=class extends Zi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new C,_o=new Rt,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==iu&&(t.usage=this.usage),t}};var Zo=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ko=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},gm=0,On=new de,dc=new mn,Vs=new C,Fn=new Yi,_r=new Yi,cn=new C,Ee=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wd(t)?Ko:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Fn.min,_r.min),Fn.expandByPoint(cn),cn.addVectors(Fn.max,_r.max),Fn.expandByPoint(cn)):(Fn.expandByPoint(_r.min),Fn.expandByPoint(_r.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)cn.fromBufferAttribute(a,h),c&&(Vs.fromBufferAttribute(t,h),cn.add(Vs)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new C,c[w]=new C;let h=new C,u=new C,f=new C,d=new Rt,l=new Rt,p=new Rt,x=new C,g=new C;function m(w,_,v){h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),f.fromBufferAttribute(n,v),d.fromBufferAttribute(r,w),l.fromBufferAttribute(r,_),p.fromBufferAttribute(r,v),u.sub(h),f.sub(h),l.sub(d),p.sub(d);let E=1/(l.x*p.y-p.x*l.y);isFinite(E)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(E),g.copy(f).multiplyScalar(l.x).addScaledVector(u,-p.x).multiplyScalar(E),a[w].add(x),a[_].add(x),a[v].add(x),c[w].add(g),c[_].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,_=M.length;w<_;++w){let v=M[w],E=v.start,P=v.count;for(let F=E,U=E+P;F<U;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new C,y=new C,I=new C,T=new C;function b(w){I.fromBufferAttribute(s,w),T.copy(I);let _=a[w];S.copy(_),S.sub(I.multiplyScalar(I.dot(_))).normalize(),y.crossVectors(T,_);let E=y.dot(c[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,E)}for(let w=0,_=M.length;w<_;++w){let v=M[w],E=v.start,P=v.count;for(let F=E,U=E+P;F<U;F+=3)b(t.getX(F+0)),b(t.getX(F+1)),b(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,l=n.count;d<l;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,h=new C,u=new C,f=new C;if(t)for(let d=0,l=t.count;d<l;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(u),c.add(u),h.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,l=e.count;d<l;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),l=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?l=c[x]*a.data.stride+a.offset:l=c[x]*u;for(let m=0;m<u;m++)d[p++]=h[l++]}return new Ie(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],l=t(d,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let l=h[f];u.push(l.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,l=f.length;d<l;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mu=new de,ls=new qo,vo=new _s,bu=new C,Mo=new C,bo=new C,So=new C,fc=new C,wo=new C,Su=new C,To=new C,Le=class extends mn{constructor(t=new Ee,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],f=r[c];u!==0&&(fc.fromBufferAttribute(f,t),o?wo.addScaledVector(fc,u):wo.addScaledVector(fc.sub(e),u))}e.add(wo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(vo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(vo,bu)===null||ls.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Mu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,l.start),S=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let y=M,I=S;y<I;y+=3){let T=a.getX(y),b=a.getX(y+1),w=a.getX(y+2);s=Ao(this,m,t,n,h,u,f,T,b,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=Ao(this,o,t,n,h,u,f,M,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,l.start),S=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let y=M,I=S;y<I;y+=3){let T=y,b=y+1,w=y+2;s=Ao(this,m,t,n,h,u,f,T,b,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let M=g,S=g+1,y=g+2;s=Ao(this,o,t,n,h,u,f,M,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xm(i,t,e,n,s,r,o,a){let c;if(t.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Xi,a),c===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(To);return h<e.near||h>e.far?null:{distance:h,point:To.clone(),object:i}}function Ao(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,Mo),i.getVertexPosition(c,bo),i.getVertexPosition(h,So);let u=xm(i,t,e,n,Mo,bo,So,Su);if(u){let f=new C;ms.getBarycoord(Su,Mo,bo,So,f),s&&(u.uv=ms.getInterpolatedAttribute(s,a,c,h,f,new Rt)),r&&(u.uv1=ms.getInterpolatedAttribute(r,a,c,h,f,new Rt)),o&&(u.normal=ms.getInterpolatedAttribute(o,a,c,h,f,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new C,materialIndex:0};ms.getNormal(Mo,bo,So,d.normal),u.face=d,u.barycoord=f}return u}var Un=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,l=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function p(x,g,m,M,S,y,I,T,b,w,_){let v=y/b,E=I/w,P=y/2,F=I/2,U=T/2,V=b+1,D=w+1,G=0,O=0,tt=new C;for(let J=0;J<D;J++){let ht=J*E-F;for(let It=0;It<V;It++){let gt=It*v-P;tt[x]=gt*M,tt[g]=ht*S,tt[m]=U,h.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[m]=T>0?1:-1,u.push(tt.x,tt.y,tt.z),f.push(It/b),f.push(1-J/w),G+=1}}for(let J=0;J<w;J++)for(let ht=0;ht<b;ht++){let It=d+ht+V*J,gt=d+ht+V*(J+1),Y=d+(ht+1)+V*(J+1),ct=d+(ht+1)+V*J;c.push(It,gt,ct),c.push(gt,Y,ct),O+=6}a.addGroup(l,O,_),l+=O,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ad(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var _m={clone:ir,merge:Mn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Zi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new C,wu=new Rt,Tu=new Rt,un=class extends Jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Tu),e.subVectors(Tu,wu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Hs=1,gl=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Gs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new un(Gs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new un(Gs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new un(Gs,Hs,t,e);a.layers=this.layers,this.add(a);let c=new un(Gs,Hs,t,e);c.layers=this.layers,this.add(c);let h=new un(Gs,Hs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,l),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$o=class extends An{constructor(t,e,n,s,r,o,a,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xl=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Gi});r.uniforms.tEquirect.value=e;let o=new Le(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=bn),new gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pc=new C,bm=new C,Sm=new ge,wi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sm.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new _s,Eo=new C,Pr=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],l=s[8],p=s[9],x=s[10],g=s[11],m=s[12],M=s[13],S=s[14],y=s[15];if(n[0].setComponents(c-r,d-h,g-l,y-m).normalize(),n[1].setComponents(c+r,d+h,g+l,y+m).normalize(),n[2].setComponents(c+o,d+u,g+p,y+M).normalize(),n[3].setComponents(c-o,d-u,g-p,y-M).normalize(),n[4].setComponents(c-a,d-f,g-x,y-S).normalize(),e===Ai)n[5].setComponents(c+a,d+f,g+x,y+S).normalize();else if(e===Go)n[5].setComponents(a,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ed(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wm(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort((l,p)=>l.start-p.start);let d=0;for(let l=1;l<f.length;l++){let p=f[d],x=f[l];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let l=0,p=f.length;l<p;l++){let x=f[l];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var ui=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,f=t/a,d=e/c,l=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let M=m*d-o;for(let S=0;S<h;S++){let y=S*f-r;p.push(y,-M,0),x.push(0,0,1),g.push(S/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let S=M+h*m,y=M+h*(m+1),I=M+1+h*(m+1),T=M+1+h*m;l.push(S,y,T),l.push(y,I,T)}this.setIndex(l),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,Km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,S0=`struct PhysicalMaterial {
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
}`,w0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,n1=`uniform float rotation;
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
}`,i1=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Tm,alphahash_pars_fragment:Am,alphamap_fragment:Em,alphamap_pars_fragment:Cm,alphatest_fragment:Rm,alphatest_pars_fragment:Im,aomap_fragment:Pm,aomap_pars_fragment:Fm,batching_pars_vertex:Dm,batching_vertex:Lm,begin_vertex:Um,beginnormal_vertex:Nm,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:Om,clipping_planes_fragment:km,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Hm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Zm,cube_uv_reflection_fragment:Km,defaultnormal_vertex:Jm,displacementmap_pars_vertex:$m,displacementmap_vertex:Qm,emissivemap_fragment:jm,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:a0,fog_vertex:c0,fog_pars_vertex:l0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:y0,lights_toon_pars_fragment:_0,lights_phong_fragment:v0,lights_phong_pars_fragment:M0,lights_physical_fragment:b0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:T0,lights_fragment_end:A0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:I0,map_fragment:P0,map_pars_fragment:F0,map_particle_fragment:D0,map_particle_pars_fragment:L0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:N0,morphinstance_vertex:B0,morphcolor_vertex:z0,morphnormal_vertex:O0,morphtarget_pars_vertex:k0,morphtarget_vertex:V0,normal_fragment_begin:G0,normal_fragment_maps:H0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:$0,opaque_fragment:Q0,packing:j0,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:dg,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:yg,transmission_pars_fragment:_g,uv_pars_fragment:vg,uv_pars_vertex:Mg,uv_vertex:bg,worldpos_vertex:Sg,background_vert:wg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Eg,cube_vert:Cg,cube_frag:Rg,depth_vert:Ig,depth_frag:Pg,distanceRGBA_vert:Fg,distanceRGBA_frag:Dg,equirect_vert:Lg,equirect_frag:Ug,linedashed_vert:Ng,linedashed_frag:Bg,meshbasic_vert:zg,meshbasic_frag:Og,meshlambert_vert:kg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Hg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:Kg,meshtoon_vert:Jg,meshtoon_frag:$g,points_vert:Qg,points_frag:jg,shadow_vert:t1,shadow_frag:e1,sprite_vert:n1,sprite_frag:i1},Vt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},li={basic:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new bt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Mn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Mn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new bt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Mn([Vt.points,Vt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Mn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Mn([Vt.common,Vt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Mn([Vt.sprite,Vt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Mn([Vt.common,Vt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Mn([Vt.lights,Vt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};li.physical={uniforms:Mn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Co={r:0,b:0,g:0},us=new Gn,s1=new de;function r1(i,t,e,n,s,r,o){let a=new bt(0),c=r===!0?0:1,h,u,f=null,d=0,l=null;function p(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function x(M){let S=!1,y=p(M);y===null?m(a,c):y&&y.isColor&&(m(y,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,S){let y=p(S);y&&(y.isCubeTexture||y.mapping===ma)?(u===void 0&&(u=new Le(new Un(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ir(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),us.copy(S.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(us)),u.material.toneMapped=Te.getTransfer(y.colorSpace)!==De,(f!==y||d!==y.version||l!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,l=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Le(new ui(2,2),new Nn({name:"BackgroundMaterial",uniforms:ir(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=Te.getTransfer(y.colorSpace)!==De,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,l=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function m(M,S){M.getRGB(Co,Ad(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:x,addToRenderList:g}}function o1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,E,P,F,U){let V=!1,D=f(F,P,E);r!==D&&(r=D,h(r.object)),V=l(v,F,P,U),V&&p(v,F,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(v,E,P,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function h(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function f(v,E,P){let F=P.wireframe===!0,U=n[v.id];U===void 0&&(U={},n[v.id]=U);let V=U[E.id];V===void 0&&(V={},U[E.id]=V);let D=V[F];return D===void 0&&(D=d(c()),V[F]=D),D}function d(v){let E=[],P=[],F=[];for(let U=0;U<e;U++)E[U]=0,P[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:F,object:v,attributes:{},index:null}}function l(v,E,P,F){let U=r.attributes,V=E.attributes,D=0,G=P.getAttributes();for(let O in G)if(G[O].location>=0){let J=U[O],ht=V[O];if(ht===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),J===void 0||J.attribute!==ht||ht&&J.data!==ht.data)return!0;D++}return r.attributesNum!==D||r.index!==F}function p(v,E,P,F){let U={},V=E.attributes,D=0,G=P.getAttributes();for(let O in G)if(G[O].location>=0){let J=V[O];J===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(J=v.instanceColor));let ht={};ht.attribute=J,J&&J.data&&(ht.data=J.data),U[O]=ht,D++}r.attributes=U,r.attributesNum=D,r.index=F}function x(){let v=r.newAttributes;for(let E=0,P=v.length;E<P;E++)v[E]=0}function g(v){m(v,0)}function m(v,E){let P=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;P[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),U[v]!==E&&(i.vertexAttribDivisor(v,E),U[v]=E)}function M(){let v=r.newAttributes,E=r.enabledAttributes;for(let P=0,F=E.length;P<F;P++)E[P]!==v[P]&&(i.disableVertexAttribArray(P),E[P]=0)}function S(v,E,P,F,U,V,D){D===!0?i.vertexAttribIPointer(v,E,P,U,V):i.vertexAttribPointer(v,E,P,F,U,V)}function y(v,E,P,F){x();let U=F.attributes,V=P.getAttributes(),D=E.defaultAttributeValues;for(let G in V){let O=V[G];if(O.location>=0){let tt=U[G];if(tt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor)),tt!==void 0){let J=tt.normalized,ht=tt.itemSize,It=t.get(tt);if(It===void 0)continue;let gt=It.buffer,Y=It.type,ct=It.bytesPerElement,vt=Y===i.INT||Y===i.UNSIGNED_INT||tt.gpuType===Jl;if(tt.isInterleavedBufferAttribute){let pt=tt.data,Bt=pt.stride,Nt=tt.offset;if(pt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<O.locationSize;Xt++)m(O.location+Xt,pt.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Xt=0;Xt<O.locationSize;Xt++)g(O.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let Xt=0;Xt<O.locationSize;Xt++)S(O.location+Xt,ht/O.locationSize,Y,J,Bt*ct,(Nt+ht/O.locationSize*Xt)*ct,vt)}else{if(tt.isInstancedBufferAttribute){for(let pt=0;pt<O.locationSize;pt++)m(O.location+pt,tt.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<O.locationSize;pt++)g(O.location+pt);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let pt=0;pt<O.locationSize;pt++)S(O.location+pt,ht/O.locationSize,Y,J,ht*ct,ht/O.locationSize*pt*ct,vt)}}else if(D!==void 0){let J=D[G];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(O.location,J);break;case 3:i.vertexAttrib3fv(O.location,J);break;case 4:i.vertexAttrib4fv(O.location,J);break;default:i.vertexAttrib1fv(O.location,J)}}}}M()}function I(){w();for(let v in n){let E=n[v];for(let P in E){let F=E[P];for(let U in F)u(F[U].object),delete F[U];delete E[P]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let P in E){let F=E[P];for(let U in F)u(F[U].object),delete F[U];delete E[P]}delete n[v.id]}function b(v){for(let E in n){let P=n[E];if(P[v.id]===void 0)continue;let F=P[v.id];for(let U in F)u(F[U].object),delete F[U];delete P[v.id]}}function w(){_(),o=!0,r!==s&&(r=s,h(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function a1(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function o(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function a(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let l=0;for(let p=0;p<f;p++)l+=u[p];e.update(l,n,1)}function c(h,u,f,d){if(f===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let p=0;p<h.length;p++)o(h[p],u[p],d[p]);else{l.multiDrawArraysInstancedWEBGL(n,h,0,u,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function c1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==kn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ci&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==hi&&!w)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:l,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function l1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wi,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let l=f.length!==0||d||n!==0||s;return s=d,n=f.length,l},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,l){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):h();else{let M=r?0:n,S=M*4,y=m.clippingState||null;c.value=y,y=u(p,d,S,l);for(let I=0;I!==S;++I)y[I]=e[I];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,l,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=l+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=l;S!==x;++S,y+=4)o.copy(f[S]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function h1(i){let t=new WeakMap;function e(o,a){return a===Bc?o.mapping=js:a===zc&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bc||a===zc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new xl(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qo=class extends Jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qs=4,Au=[.125,.215,.35,.446,.526,.582],gs=20,mc=new Qo,Eu=new bt,gc=null,xc=0,yc=0,_c=!1,fs=(1+Math.sqrt(5))/2,Ws=1/fs,Cu=[new C(-fs,Ws,0),new C(fs,Ws,0),new C(-Ws,0,fs),new C(Ws,0,fs),new C(0,fs,-Ws),new C(0,fs,Ws),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],jo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gc,xc,yc),this._renderer.xr.enabled=_c,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Vr,format:kn,colorSpace:cr,depthBuffer:!1},s=Ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u1(r)),this._blurMaterial=d1(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,mc)}_sceneToCubeUV(t,e,n,s){let a=new un(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Eu),u.toneMapping=Hi,u.autoClear=!1;let l=new Ln({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new Le(new Un,l),x=!1,g=t.background;g?g.isColor&&(l.color.copy(g),t.background=null,x=!0):(l.color.copy(Eu),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let S=this._cubeSize;Ro(s,M*S,m>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===js||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ro(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cu[(s-r-1)%Cu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Le(this._lodPlanes[s],h),d=h.uniforms,l=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*gs-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):gs;g>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);let m=[],M=0;for(let b=0;b<gs;++b){let w=b/x,_=Math.exp(-w*w/2);m.push(_),b===0?M+=_:b<g&&(M+=2*_)}for(let b=0;b<m.length;b++)m[b]=m[b]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=p,d.mipInt.value=S-n;let y=this._sizeLods[s],I=3*y*(s>S-qs?s-S+qs:0),T=4*(this._cubeSize-y);Ro(e,I,T,3*y,2*y),c.setRenderTarget(e),c.render(f,mc)}};function u1(i){let t=[],e=[],n=[],s=i,r=i-qs+1+Au.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qs?c=Au[o-i+qs-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],l=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*l),S=new Float32Array(g*p*l),y=new Float32Array(m*p*l);for(let T=0;T<l;T++){let b=T%3*2/3-1,w=T>2?0:-1,_=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];M.set(_,x*p*T),S.set(d,g*p*T);let v=[T,T,T,T,T,T];y.set(v,m*p*T)}let I=new Ee;I.setAttribute("position",new Ie(M,x)),I.setAttribute("uv",new Ie(S,g)),I.setAttribute("faceIndex",new Ie(y,m)),t.push(I),s>qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ru(i,t,e){let n=new Vn(i,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function d1(i,t,e){let n=new Float32Array(gs),s=new C(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Iu(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Pu(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function f1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Bc||c===zc,u=c===js||c===tr;if(h||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new jo(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let l=a.image;return h&&l&&l.height>0||u&&l&&s(l)?(e===null&&(e=new jo(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function p1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m1(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let l=r.get(d);l&&(t.remove(l),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let l=f.morphAttributes;for(let p in l){let x=l[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(f){let d=[],l=f.index,p=f.attributes.position,x=0;if(l!==null){let M=l.array;x=l.version;for(let S=0,y=M.length;S<y;S+=3){let I=M[S+0],T=M[S+1],b=M[S+2];d.push(I,T,T,b,b,I)}}else if(p!==void 0){let M=p.array;x=p.version;for(let S=0,y=M.length/3-1;S<y;S+=3){let I=S+0,T=S+1,b=S+2;d.push(I,T,T,b,b,I)}}else return;let g=new(wd(d)?Ko:Zo)(d,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function u(f){let d=r.get(f);if(d){let l=f.index;l!==null&&d.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function g1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,l){i.drawElements(n,l,r,d*o),e.update(l,n,1)}function h(d,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,d*o,p),e.update(l,n,p))}function u(d,l,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=l[m];e.update(g,n,1)}function f(d,l,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/o,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,r,d,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=l[M]*x[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function x1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y1(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let _=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;l===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*I*4*f),b=new Xo(T,y,I,f);b.type=hi,b.needsUpdate=!0;let w=S*4;for(let v=0;v<f;v++){let E=g[v],P=m[v],F=M[v],U=y*I*4*v;for(let V=0;V<E.count;V++){let D=V*w;l===!0&&(s.fromBufferAttribute(E,V),T[U+D+0]=s.x,T[U+D+1]=s.y,T[U+D+2]=s.z,T[U+D+3]=0),p===!0&&(s.fromBufferAttribute(P,V),T[U+D+4]=s.x,T[U+D+5]=s.y,T[U+D+6]=s.z,T[U+D+7]=0),x===!0&&(s.fromBufferAttribute(F,V),T[U+D+8]=s.x,T[U+D+9]=s.y,T[U+D+10]=s.z,T[U+D+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new Rt(y,I)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let x=0;x<h.length;x++)l+=h[x];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _1(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var ta=class extends An{constructor(t,e,n,s,r,o,a,c,h,u=Ks){if(u!==Ks&&u!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ks&&(n=ys),n===void 0&&u===nr&&(n=er),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Dn,this.minFilter=c!==void 0?c:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Cd=new An,Fu=new ta(1,1),Rd=new Xo,Id=new ml,Pd=new $o,Du=[],Lu=[],Uu=new Float32Array(16),Nu=new Float32Array(9),Bu=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xa(i,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Bu.set(n),i.uniformMatrix2fv(this.addr,!1,Bu),sn(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),sn(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),sn(e,n)}}function E1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fu.compareFunction=bd,r=Fu):r=Cd,e.setTexture2D(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pd,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rd,s)}function O1(i){switch(i){case 5126:return v1;case 35664:return M1;case 35665:return b1;case 35666:return S1;case 35674:return w1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return E1;case 35667:case 35671:return C1;case 35668:case 35672:return R1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return F1;case 36295:return D1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}function k1(i,t){i.uniform1fv(this.addr,t)}function V1(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function G1(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function W1(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X1(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q1(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y1(i,t){i.uniform1iv(this.addr,t)}function Z1(i,t){i.uniform2iv(this.addr,t)}function K1(i,t){i.uniform3iv(this.addr,t)}function J1(i,t){i.uniform4iv(this.addr,t)}function $1(i,t){i.uniform1uiv(this.addr,t)}function Q1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cd,r[o])}function nx(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Id,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pd,r[o])}function sx(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rd,r[o])}function rx(i){switch(i){case 5126:return k1;case 35664:return V1;case 35665:return G1;case 35666:return H1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return K1;case 35669:case 35673:return J1;case 5125:return $1;case 36294:return Q1;case 36295:return j1;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O1(e.type)}},_l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function zu(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(vc.lastIndex=0;;){let r=vc.exec(n),o=vc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){zu(e,h===void 0?new yl(a,i,t):new _l(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new vl(a),zu(e,f)),e=f}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ox(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ou(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,cx=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ku=new ge;function hx(i){Te._getMatrix(ku,Te.workingColorSpace,i);let t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case ga:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lx(i.getShaderSource(t),o)}else return s}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dx(i,t){let e;switch(t){case bp:e="Linear";break;case Sp:e="Reinhard";break;case wp:e="Cineon";break;case Tp:e="ACESFilmic";break;case Ep:e="AgX";break;case Kl:e="Neutral";break;case Ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new C;function fx(){Te.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function br(i){return i!==""}function Gu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(xx,_x)}var yx=new Map;function _x(i,t){let e=xe[t];if(e===void 0){let n=yx.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ml(e)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(i){return i.replace(vx,Mx)}function Mx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function bx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ld?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function Sx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case tr:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function Tx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hd:t="ENVMAP_BLENDING_MULTIPLY";break;case vp:t="ENVMAP_BLENDING_MIX";break;case Mp:t="ENVMAP_BLENDING_ADD";break}return t}function Ax(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ex(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=bx(e),h=Sx(e),u=wx(e),f=Tx(e),d=Ax(e),l=px(e),p=mx(r),x=s.createProgram(),g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),m.length>0&&(m+=`
`)):(g=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Hi?dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),fx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=Ml(o),o=Gu(o,e),o=Hu(o,e),a=Ml(a),a=Gu(a,e),a=Hu(a,e),o=Wu(o),a=Wu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=M+g+o,y=M+m+a,I=Ou(s,s.VERTEX_SHADER,S),T=Ou(s,s.FRAGMENT_SHADER,y);s.attachShader(x,I),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(I).trim(),U=s.getShaderInfoLog(T).trim(),V=!0,D=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,T);else{let G=Vu(s,I,"vertex"),O=Vu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+G+`
`+O)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(F===""||U==="")&&(D=!1);D&&(E.diagnostics={runnable:V,programLog:P,vertexShader:{log:F,prefix:g},fragmentShader:{log:U,prefix:m}})}s.deleteShader(I),s.deleteShader(T),w=new $s(s,x),_=gx(s,x)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,ax)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var Cx=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sl(t),e.set(t,n)),n}},Sl=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Rx(i,t,e,n,s,r,o){let a=new Yo,c=new bl,h=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,l=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return h.add(_),_===0?"uv":`uv${_}`}function g(_,v,E,P,F){let U=P.fog,V=F.geometry,D=_.isMeshStandardMaterial?P.environment:null,G=(_.isMeshStandardMaterial?e:t).get(_.envMap||D),O=G&&G.mapping===ma?G.image.height:null,tt=p[_.type];_.precision!==null&&(l=s.getMaxPrecision(_.precision),l!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",l,"instead."));let J=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=J!==void 0?J.length:0,It=0;V.morphAttributes.position!==void 0&&(It=1),V.morphAttributes.normal!==void 0&&(It=2),V.morphAttributes.color!==void 0&&(It=3);let gt,Y,ct,vt;if(tt){let Ct=li[tt];gt=Ct.vertexShader,Y=Ct.fragmentShader}else gt=_.vertexShader,Y=_.fragmentShader,c.update(_),ct=c.getVertexShaderID(_),vt=c.getFragmentShaderID(_);let pt=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),Nt=F.isInstancedMesh===!0,Xt=F.isBatchedMesh===!0,jt=!!_.map,lt=!!_.matcap,Mt=!!G,N=!!_.aoMap,Ot=!!_.lightMap,ut=!!_.bumpMap,Tt=!!_.normalMap,At=!!_.displacementMap,Zt=!!_.emissiveMap,Ft=!!_.metalnessMap,L=!!_.roughnessMap,A=_.anisotropy>0,$=_.clearcoat>0,rt=_.dispersion>0,Q=_.iridescence>0,X=_.sheen>0,it=_.transmission>0,st=A&&!!_.anisotropyMap,ft=$&&!!_.clearcoatMap,_t=$&&!!_.clearcoatNormalMap,at=$&&!!_.clearcoatRoughnessMap,xt=Q&&!!_.iridescenceMap,mt=Q&&!!_.iridescenceThicknessMap,Dt=X&&!!_.sheenColorMap,yt=X&&!!_.sheenRoughnessMap,Pt=!!_.specularMap,qt=!!_.specularColorMap,te=!!_.specularIntensityMap,k=it&&!!_.transmissionMap,W=it&&!!_.thicknessMap,z=!!_.gradientMap,H=!!_.alphaMap,B=_.alphaTest>0,q=!!_.alphaHash,nt=!!_.extensions,dt=Hi;_.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let St={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:gt,fragmentShader:Y,defines:_.defines,customVertexShaderID:ct,customFragmentShaderID:vt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:l,batching:Xt,batchingColor:Xt&&F._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&F.instanceColor!==null,instancingMorph:Nt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:cr,alphaToCoverage:!!_.alphaToCoverage,map:jt,matcap:lt,envMap:Mt,envMapMode:Mt&&G.mapping,envMapCubeUVHeight:O,aoMap:N,lightMap:Ot,bumpMap:ut,normalMap:Tt,displacementMap:d&&At,emissiveMap:Zt,normalMapObjectSpace:Tt&&_.normalMapType===Fp,normalMapTangentSpace:Tt&&_.normalMapType===nh,metalnessMap:Ft,roughnessMap:L,anisotropy:A,anisotropyMap:st,clearcoat:$,clearcoatMap:ft,clearcoatNormalMap:_t,clearcoatRoughnessMap:at,dispersion:rt,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:mt,sheen:X,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:Pt,specularColorMap:qt,specularIntensityMap:te,transmission:it,transmissionMap:k,thicknessMap:W,gradientMap:z,opaque:_.transparent===!1&&_.blending===Zs&&_.alphaToCoverage===!1,alphaMap:H,alphaTest:B,alphaHash:q,combine:_.combine,mapUv:jt&&x(_.map.channel),aoMapUv:N&&x(_.aoMap.channel),lightMapUv:Ot&&x(_.lightMap.channel),bumpMapUv:ut&&x(_.bumpMap.channel),normalMapUv:Tt&&x(_.normalMap.channel),displacementMapUv:At&&x(_.displacementMap.channel),emissiveMapUv:Zt&&x(_.emissiveMap.channel),metalnessMapUv:Ft&&x(_.metalnessMap.channel),roughnessMapUv:L&&x(_.roughnessMap.channel),anisotropyMapUv:st&&x(_.anisotropyMap.channel),clearcoatMapUv:ft&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:_t&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(_.sheenRoughnessMap.channel),specularMapUv:Pt&&x(_.specularMap.channel),specularColorMapUv:qt&&x(_.specularColorMap.channel),specularIntensityMapUv:te&&x(_.specularIntensityMap.channel),transmissionMapUv:k&&x(_.transmissionMap.channel),thicknessMapUv:W&&x(_.thicknessMap.channel),alphaMapUv:H&&x(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Tt||A),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(jt||H),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Bt,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:It,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:jt&&_.map.isVideoTexture===!0&&Te.getTransfer(_.map.colorSpace)===De,decodeVideoTextureEmissive:Zt&&_.emissiveMap.isVideoTexture===!0&&Te.getTransfer(_.emissiveMap.colorSpace)===De,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xe,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return St.vertexUv1s=h.has(1),St.vertexUv2s=h.has(2),St.vertexUv3s=h.has(3),h.clear(),St}function m(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)v.push(E),v.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(M(v,_),S(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function M(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function S(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let v=p[_.type],E;if(v){let P=li[v];E=_m.clone(P.uniforms)}else E=_.uniforms;return E}function I(_,v){let E;for(let P=0,F=u.length;P<F;P++){let U=u[P];if(U.cacheKey===v){E=U,++E.usedTimes;break}}return E===void 0&&(E=new Ex(i,v,_,r),u.push(E)),E}function T(_){if(--_.usedTimes===0){let v=u.indexOf(_);u[v]=u[u.length-1],u.pop(),_.destroy()}}function b(_){c.remove(_)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:b,programs:u,dispose:w}}function Ix(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,l,p,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:l,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=l,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,d,l,p,x,g){let m=o(f,d,l,p,x,g);l.transmission>0?n.push(m):l.transparent===!0?s.push(m):e.push(m)}function c(f,d,l,p,x,g){let m=o(f,d,l,p,x,g);l.transmission>0?n.unshift(m):l.transparent===!0?s.unshift(m):e.unshift(m)}function h(f,d){e.length>1&&e.sort(f||Px),n.length>1&&n.sort(d||qu),s.length>1&&s.sort(d||qu)}function u(){for(let f=t,d=i.length;f<d;f++){let l=i[f];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yu,i.set(n,[o])):s>=r.length?(o=new Yu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new bt};break;case"SpotLight":e={position:new C,direction:new C,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ux=0;function Nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Dx,e=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new C);let s=new C,r=new de,o=new de;function a(h){let u=0,f=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let l=0,p=0,x=0,g=0,m=0,M=0,S=0,y=0,I=0,T=0,b=0;h.sort(Nx);for(let _=0,v=h.length;_<v;_++){let E=h[_],P=E.color,F=E.intensity,U=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=P.r*F,f+=P.g*F,d+=P.b*F;else if(E.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(E.sh.coefficients[D],F);b++}else if(E.isDirectionalLight){let D=t.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,O=e.get(E);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[l]=O,n.directionalShadowMap[l]=V,n.directionalShadowMatrix[l]=E.shadow.matrix,M++}n.directional[l]=D,l++}else if(E.isSpotLight){let D=t.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(P).multiplyScalar(F),D.distance=U,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,n.spot[x]=D;let G=E.shadow;if(E.map&&(n.spotLightMap[I]=E.map,I++,G.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=G.matrix,E.castShadow){let O=e.get(E);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=V,y++}x++}else if(E.isRectAreaLight){let D=t.get(E);D.color.copy(P).multiplyScalar(F),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=D,g++}else if(E.isPointLight){let D=t.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),D.distance=E.distance,D.decay=E.decay,E.castShadow){let G=E.shadow,O=e.get(E);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=E.shadow.matrix,S++}n.point[p]=D,p++}else if(E.isHemisphereLight){let D=t.get(E);D.skyColor.copy(E.color).multiplyScalar(F),D.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[m]=D,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==l||w.pointLength!==p||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==m||w.numDirectionalShadows!==M||w.numPointShadows!==S||w.numSpotShadows!==y||w.numSpotMaps!==I||w.numLightProbes!==b)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,w.directionalLength=l,w.pointLength=p,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=m,w.numDirectionalShadows=M,w.numPointShadows=S,w.numSpotShadows=y,w.numSpotMaps=I,w.numLightProbes=b,n.version=Ux++)}function c(h,u){let f=0,d=0,l=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let S=h[m];if(S.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(S.isSpotLight){let y=n.spot[l];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),l++}else if(S.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Zu(i){let t=new Bx(i),e=[],n=[];function s(u){h.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function zx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zu(i),t.set(s,[a])):r>=o.length?(a=new Zu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var wl=class extends Zi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends Zi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`;function Vx(i,t,e){let n=new Pr,s=new Rt,r=new Rt,o=new Re,a=new wl({depthPacking:Pp}),c=new Tl,h={},u=e.maxTextureSize,f={[Xi]:hn,[hn]:Xi,[Xe]:Xe},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Ox,fragmentShader:kx}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let m=this.type;this.render=function(T,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let _=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Gi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=m!==Si&&this.type===Si,U=m===Si&&this.type!==Si;for(let V=0,D=T.length;V<D;V++){let G=T[V],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let tt=O.getFrameExtents();if(s.multiply(tt),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,O.mapSize.y=r.y)),O.map===null||F===!0||U===!0){let ht=this.type!==Si?{minFilter:Dn,magFilter:Dn}:{};O.map!==null&&O.map.dispose(),O.map=new Vn(s.x,s.y,ht),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let J=O.getViewportCount();for(let ht=0;ht<J;ht++){let It=O.getViewport(ht);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),P.viewport(o),O.updateMatrices(G,ht),n=O.getFrustum(),y(b,w,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===Si&&M(O,w),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(_,v,E)};function M(T,b){let w=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,l.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Vn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,w,d,x,null),l.uniforms.shadow_pass.value=T.mapPass.texture,l.uniforms.resolution.value=T.mapSize,l.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,w,l,x,null)}function S(T,b,w,_){let v=null,E=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)v=E;else if(v=w.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let P=v.uuid,F=b.uuid,U=h[P];U===void 0&&(U={},h[P]=U);let V=U[F];V===void 0&&(V=v.clone(),U[F]=V,b.addEventListener("dispose",I)),v=V}if(v.visible=b.visible,v.wireframe=b.wireframe,_===Si?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:f[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=i.properties.get(v);P.light=w}return v}function y(T,b,w,_,v){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let F=t.update(T),U=T.material;if(Array.isArray(U)){let V=F.groups;for(let D=0,G=V.length;D<G;D++){let O=V[D],tt=U[O.materialIndex];if(tt&&tt.visible){let J=S(T,tt,_,v);T.onBeforeShadow(i,T,b,w,F,J,O),i.renderBufferDirect(w,null,F,J,T,O),T.onAfterShadow(i,T,b,w,F,J,O)}}}else if(U.visible){let V=S(T,U,_,v);T.onBeforeShadow(i,T,b,w,F,V,null),i.renderBufferDirect(w,null,F,V,T,null),T.onAfterShadow(i,T,b,w,F,V,null)}}let P=T.children;for(let F=0,U=P.length;F<U;F++)y(P[F],b,w,_,v)}function I(T){T.target.removeEventListener("dispose",I);for(let w in h){let _=h[w],v=T.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var Gx={[Ic]:Pc,[Fc]:Uc,[Dc]:Nc,[Qs]:Lc,[Pc]:Ic,[Uc]:Fc,[Nc]:Dc,[Lc]:Qs};function Hx(i,t){function e(){let k=!1,W=new Re,z=null,H=new Re(0,0,0,0);return{setMask:function(B){z!==B&&!k&&(i.colorMask(B,B,B,B),z=B)},setLocked:function(B){k=B},setClear:function(B,q,nt,dt,St){St===!0&&(B*=dt,q*=dt,nt*=dt),W.set(B,q,nt,dt),H.equals(W)===!1&&(i.clearColor(B,q,nt,dt),H.copy(W))},reset:function(){k=!1,z=null,H.set(-1,0,0,0)}}}function n(){let k=!1,W=!1,z=null,H=null,B=null;return{setReversed:function(q){if(W!==q){let nt=t.get("EXT_clip_control");W?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let dt=B;B=null,this.setClear(dt)}W=q},getReversed:function(){return W},setTest:function(q){q?pt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(q){z!==q&&!k&&(i.depthMask(q),z=q)},setFunc:function(q){if(W&&(q=Gx[q]),H!==q){switch(q){case Ic:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=q}},setLocked:function(q){k=q},setClear:function(q){B!==q&&(W&&(q=1-q),i.clearDepth(q),B=q)},reset:function(){k=!1,z=null,H=null,B=null,W=!1}}}function s(){let k=!1,W=null,z=null,H=null,B=null,q=null,nt=null,dt=null,St=null;return{setTest:function(Ct){k||(Ct?pt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Ct){W!==Ct&&!k&&(i.stencilMask(Ct),W=Ct)},setFunc:function(Ct,Ht,Jt){(z!==Ct||H!==Ht||B!==Jt)&&(i.stencilFunc(Ct,Ht,Jt),z=Ct,H=Ht,B=Jt)},setOp:function(Ct,Ht,Jt){(q!==Ct||nt!==Ht||dt!==Jt)&&(i.stencilOp(Ct,Ht,Jt),q=Ct,nt=Ht,dt=Jt)},setLocked:function(Ct){k=Ct},setClear:function(Ct){St!==Ct&&(i.clearStencil(Ct),St=Ct)},reset:function(){k=!1,W=null,z=null,H=null,B=null,q=null,nt=null,dt=null,St=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},f={},d=new WeakMap,l=[],p=null,x=!1,g=null,m=null,M=null,S=null,y=null,I=null,T=null,b=new bt(0,0,0),w=0,_=!1,v=null,E=null,P=null,F=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=G>=2);let tt=null,J={},ht=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),gt=new Re().fromArray(ht),Y=new Re().fromArray(It);function ct(k,W,z,H){let B=new Uint8Array(4),q=i.createTexture();i.bindTexture(k,q),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<z;nt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,H,0,i.RGBA,i.UNSIGNED_BYTE,B):i.texImage2D(W+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,B);return q}let vt={};vt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Qs),ut(!1),Tt(Zh),pt(i.CULL_FACE),N(Gi);function pt(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Bt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Nt(k,W){return f[k]!==W?(i.bindFramebuffer(k,W),f[k]=W,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=W),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=W),!0):!1}function Xt(k,W){let z=l,H=!1;if(k){z=d.get(W),z===void 0&&(z=[],d.set(W,z));let B=k.textures;if(z.length!==B.length||z[0]!==i.COLOR_ATTACHMENT0){for(let q=0,nt=B.length;q<nt;q++)z[q]=i.COLOR_ATTACHMENT0+q;z.length=B.length,H=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,H=!0);H&&i.drawBuffers(z)}function jt(k){return p!==k?(i.useProgram(k),p=k,!0):!1}let lt={[ps]:i.FUNC_ADD,[ip]:i.FUNC_SUBTRACT,[sp]:i.FUNC_REVERSE_SUBTRACT};lt[rp]=i.MIN,lt[op]=i.MAX;let Mt={[ap]:i.ZERO,[cp]:i.ONE,[lp]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[fp]:i.DST_COLOR,[up]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[pp]:i.ONE_MINUS_DST_COLOR,[dp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[yp]:i.CONSTANT_ALPHA,[_p]:i.ONE_MINUS_CONSTANT_ALPHA};function N(k,W,z,H,B,q,nt,dt,St,Ct){if(k===Gi){x===!0&&(Bt(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),k!==np){if(k!==g||Ct!==_){if((m!==ps||y!==ps)&&(i.blendEquation(i.FUNC_ADD),m=ps,y=ps),Ct)switch(k){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,S=null,I=null,T=null,b.set(0,0,0),w=0,g=k,_=Ct}return}B=B||W,q=q||z,nt=nt||H,(W!==m||B!==y)&&(i.blendEquationSeparate(lt[W],lt[B]),m=W,y=B),(z!==M||H!==S||q!==I||nt!==T)&&(i.blendFuncSeparate(Mt[z],Mt[H],Mt[q],Mt[nt]),M=z,S=H,I=q,T=nt),(dt.equals(b)===!1||St!==w)&&(i.blendColor(dt.r,dt.g,dt.b,St),b.copy(dt),w=St),g=k,_=!1}function Ot(k,W){k.side===Xe?Bt(i.CULL_FACE):pt(i.CULL_FACE);let z=k.side===hn;W&&(z=!z),ut(z),k.blending===Zs&&k.transparent===!1?N(Gi):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let H=k.stencilWrite;a.setTest(H),H&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function Tt(k){k!==tp?(pt(i.CULL_FACE),k!==E&&(k===Zh?i.cullFace(i.BACK):k===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),E=k}function At(k){k!==P&&(D&&i.lineWidth(k),P=k)}function Zt(k,W,z){k?(pt(i.POLYGON_OFFSET_FILL),(F!==W||U!==z)&&(i.polygonOffset(W,z),F=W,U=z)):Bt(i.POLYGON_OFFSET_FILL)}function Ft(k){k?pt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function L(k){k===void 0&&(k=i.TEXTURE0+V-1),tt!==k&&(i.activeTexture(k),tt=k)}function A(k,W,z){z===void 0&&(tt===null?z=i.TEXTURE0+V-1:z=tt);let H=J[z];H===void 0&&(H={type:void 0,texture:void 0},J[z]=H),(H.type!==k||H.texture!==W)&&(tt!==z&&(i.activeTexture(z),tt=z),i.bindTexture(k,W||vt[k]),H.type=k,H.texture=W)}function $(){let k=J[tt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(k){gt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),gt.copy(k))}function yt(k){Y.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function Pt(k,W){let z=h.get(W);z===void 0&&(z=new WeakMap,h.set(W,z));let H=z.get(k);H===void 0&&(H=i.getUniformBlockIndex(W,k.name),z.set(k,H))}function qt(k,W){let H=h.get(W).get(k);c.get(W)!==H&&(i.uniformBlockBinding(W,H,k.__bindingPointIndex),c.set(W,H))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},tt=null,J={},f={},d=new WeakMap,l=[],p=null,x=!1,g=null,m=null,M=null,S=null,y=null,I=null,T=null,b=new bt(0,0,0),w=0,_=!1,v=null,E=null,P=null,F=null,U=null,gt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Bt,bindFramebuffer:Nt,drawBuffers:Xt,useProgram:jt,setBlending:N,setMaterial:Ot,setFlipSided:ut,setCullFace:Tt,setLineWidth:At,setPolygonOffset:Zt,setScissorTest:Ft,activeTexture:L,bindTexture:A,unbindTexture:$,compressedTexImage2D:rt,compressedTexImage3D:Q,texImage2D:xt,texImage3D:mt,updateUBOMapping:Pt,uniformBlockBinding:qt,texStorage2D:_t,texStorage3D:at,texSubImage2D:X,texSubImage3D:it,compressedTexSubImage2D:st,compressedTexSubImage3D:ft,scissor:Dt,viewport:yt,reset:te}}function Ku(i,t,e,n){let s=Wx(n);switch(e){case md:return i*t;case xd:return i*t;case yd:return i*t*2;case _d:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case vd:return i*t*2/s.components*s.byteLength;case th:return i*t*2/s.components*s.byteLength;case gd:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case eh:return i*t*4/s.components*s.byteLength;case No:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Hc:return Math.max(i,16)*Math.max(t,8)/4;case kc:case Gc:return Math.max(i,8)*Math.max(t,8)/2;case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case al:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Md:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wx(i){switch(i){case Ci:case dd:return{byteLength:1,components:1};case Rr:case fd:case Vr:return{byteLength:2,components:1};case $l:case Ql:return{byteLength:2,components:4};case ys:case Jl:case hi:return{byteLength:4,components:1};case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Rt,u=new WeakMap,f,d=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return l?new OffscreenCanvas(L,A):Ho("canvas")}function x(L,A,$){let rt=1,Q=Ft(L);if((Q.width>$||Q.height>$)&&(rt=$/Math.max(Q.width,Q.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let X=Math.floor(rt*Q.width),it=Math.floor(rt*Q.height);f===void 0&&(f=p(X,it));let st=A?p(X,it):f;return st.width=X,st.height=it,st.getContext("2d").drawImage(L,0,0,X,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+it+")."),st}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,A,$,rt,Q=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let X=A;if(A===i.RED&&($===i.FLOAT&&(X=i.R32F),$===i.HALF_FLOAT&&(X=i.R16F),$===i.UNSIGNED_BYTE&&(X=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(X=i.R8UI),$===i.UNSIGNED_SHORT&&(X=i.R16UI),$===i.UNSIGNED_INT&&(X=i.R32UI),$===i.BYTE&&(X=i.R8I),$===i.SHORT&&(X=i.R16I),$===i.INT&&(X=i.R32I)),A===i.RG&&($===i.FLOAT&&(X=i.RG32F),$===i.HALF_FLOAT&&(X=i.RG16F),$===i.UNSIGNED_BYTE&&(X=i.RG8)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(X=i.RG8UI),$===i.UNSIGNED_SHORT&&(X=i.RG16UI),$===i.UNSIGNED_INT&&(X=i.RG32UI),$===i.BYTE&&(X=i.RG8I),$===i.SHORT&&(X=i.RG16I),$===i.INT&&(X=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(X=i.RGB8UI),$===i.UNSIGNED_SHORT&&(X=i.RGB16UI),$===i.UNSIGNED_INT&&(X=i.RGB32UI),$===i.BYTE&&(X=i.RGB8I),$===i.SHORT&&(X=i.RGB16I),$===i.INT&&(X=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),$===i.UNSIGNED_INT&&(X=i.RGBA32UI),$===i.BYTE&&(X=i.RGBA8I),$===i.SHORT&&(X=i.RGBA16I),$===i.INT&&(X=i.RGBA32I)),A===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),A===i.RGBA){let it=Q?ga:Te.getTransfer(rt);$===i.FLOAT&&(X=i.RGBA32F),$===i.HALF_FLOAT&&(X=i.RGBA16F),$===i.UNSIGNED_BYTE&&(X=it===De?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(L,A){let $;return L?A===null||A===ys||A===er?$=i.DEPTH24_STENCIL8:A===hi?$=i.DEPTH32F_STENCIL8:A===Rr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ys||A===er?$=i.DEPTH_COMPONENT24:A===hi?$=i.DEPTH_COMPONENT32F:A===Rr&&($=i.DEPTH_COMPONENT16),$}function I(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dn&&L.minFilter!==bn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function T(L){let A=L.target;A.removeEventListener("dispose",T),w(A),A.isVideoTexture&&u.delete(A)}function b(L){let A=L.target;A.removeEventListener("dispose",b),v(A)}function w(L){let A=n.get(L);if(A.__webglInit===void 0)return;let $=L.source,rt=d.get($);if(rt){let Q=rt[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(L),Object.keys(rt).length===0&&d.delete($)}n.remove(L)}function _(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let $=L.source,rt=d.get($);delete rt[A.__cacheKey],o.memory.textures--}function v(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(A.__webglFramebuffer[rt]))for(let Q=0;Q<A.__webglFramebuffer[rt].length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[rt][Q]);else i.deleteFramebuffer(A.__webglFramebuffer[rt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[rt])}else{if(Array.isArray(A.__webglFramebuffer))for(let rt=0;rt<A.__webglFramebuffer.length;rt++)i.deleteFramebuffer(A.__webglFramebuffer[rt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let rt=0;rt<A.__webglColorRenderbuffer.length;rt++)A.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[rt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let $=L.textures;for(let rt=0,Q=$.length;rt<Q;rt++){let X=n.get($[rt]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove($[rt])}n.remove(L)}let E=0;function P(){E=0}function F(){let L=E;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),E+=1,L}function U(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function V(L,A){let $=n.get(L);if(L.isVideoTexture&&At(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let rt=L.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y($,L,A);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function D(L,A){let $=n.get(L);if(L.version>0&&$.__version!==L.version){Y($,L,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function G(L,A){let $=n.get(L);if(L.version>0&&$.__version!==L.version){Y($,L,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function O(L,A){let $=n.get(L);if(L.version>0&&$.__version!==L.version){ct($,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let tt={[Cr]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Oc]:i.MIRRORED_REPEAT},J={[Dn]:i.NEAREST,[Rp]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},ht={[Dp]:i.NEVER,[Op]:i.ALWAYS,[Lp]:i.LESS,[bd]:i.LEQUAL,[Up]:i.EQUAL,[zp]:i.GEQUAL,[Np]:i.GREATER,[Bp]:i.NOTEQUAL};function It(L,A){if(A.type===hi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===bn||A.magFilter===Ya||A.magFilter===lo||A.magFilter===xs||A.minFilter===bn||A.minFilter===Ya||A.minFilter===lo||A.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,tt[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,tt[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,tt[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,J[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,J[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Dn||A.minFilter!==lo&&A.minFilter!==xs||A.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function gt(L,A){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",T));let rt=A.source,Q=d.get(rt);Q===void 0&&(Q={},d.set(rt,Q));let X=U(A);if(X!==L.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Q[X].usedTimes++;let it=Q[L.__cacheKey];it!==void 0&&(Q[L.__cacheKey].usedTimes--,it.usedTimes===0&&_(A)),L.__cacheKey=X,L.__webglTexture=Q[X].texture}return $}function Y(L,A,$){let rt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=i.TEXTURE_3D);let Q=gt(L,A),X=A.source;e.bindTexture(rt,L.__webglTexture,i.TEXTURE0+$);let it=n.get(X);if(X.version!==it.__version||Q===!0){e.activeTexture(i.TEXTURE0+$);let st=Te.getPrimaries(Te.workingColorSpace),ft=A.colorSpace===Vi?null:Te.getPrimaries(A.colorSpace),_t=A.colorSpace===Vi||st===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let at=x(A.image,!1,s.maxTextureSize);at=Zt(A,at);let xt=r.convert(A.format,A.colorSpace),mt=r.convert(A.type),Dt=S(A.internalFormat,xt,mt,A.colorSpace,A.isVideoTexture);It(rt,A);let yt,Pt=A.mipmaps,qt=A.isVideoTexture!==!0,te=it.__version===void 0||Q===!0,k=X.dataReady,W=I(A,at);if(A.isDepthTexture)Dt=y(A.format===nr,A.type),te&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Dt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,xt,mt,null));else if(A.isDataTexture)if(Pt.length>0){qt&&te&&e.texStorage2D(i.TEXTURE_2D,W,Dt,Pt[0].width,Pt[0].height);for(let z=0,H=Pt.length;z<H;z++)yt=Pt[z],qt?k&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,yt.width,yt.height,xt,mt,yt.data):e.texImage2D(i.TEXTURE_2D,z,Dt,yt.width,yt.height,0,xt,mt,yt.data);A.generateMipmaps=!1}else qt?(te&&e.texStorage2D(i.TEXTURE_2D,W,Dt,at.width,at.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,xt,mt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,xt,mt,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){qt&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,W,Dt,Pt[0].width,Pt[0].height,at.depth);for(let z=0,H=Pt.length;z<H;z++)if(yt=Pt[z],A.format!==kn)if(xt!==null)if(qt){if(k)if(A.layerUpdates.size>0){let B=Ku(yt.width,yt.height,A.format,A.type);for(let q of A.layerUpdates){let nt=yt.data.subarray(q*B/yt.data.BYTES_PER_ELEMENT,(q+1)*B/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,q,yt.width,yt.height,1,xt,nt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,yt.width,yt.height,at.depth,xt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,Dt,yt.width,yt.height,at.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,yt.width,yt.height,at.depth,xt,mt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,z,Dt,yt.width,yt.height,at.depth,0,xt,mt,yt.data)}else{qt&&te&&e.texStorage2D(i.TEXTURE_2D,W,Dt,Pt[0].width,Pt[0].height);for(let z=0,H=Pt.length;z<H;z++)yt=Pt[z],A.format!==kn?xt!==null?qt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,z,Dt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?k&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,yt.width,yt.height,xt,mt,yt.data):e.texImage2D(i.TEXTURE_2D,z,Dt,yt.width,yt.height,0,xt,mt,yt.data)}else if(A.isDataArrayTexture)if(qt){if(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,W,Dt,at.width,at.height,at.depth),k)if(A.layerUpdates.size>0){let z=Ku(at.width,at.height,A.format,A.type);for(let H of A.layerUpdates){let B=at.data.subarray(H*z/at.data.BYTES_PER_ELEMENT,(H+1)*z/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,H,at.width,at.height,1,xt,mt,B)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,mt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,at.width,at.height,at.depth,0,xt,mt,at.data);else if(A.isData3DTexture)qt?(te&&e.texStorage3D(i.TEXTURE_3D,W,Dt,at.width,at.height,at.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,mt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,at.width,at.height,at.depth,0,xt,mt,at.data);else if(A.isFramebufferTexture){if(te)if(qt)e.texStorage2D(i.TEXTURE_2D,W,Dt,at.width,at.height);else{let z=at.width,H=at.height;for(let B=0;B<W;B++)e.texImage2D(i.TEXTURE_2D,B,Dt,z,H,0,xt,mt,null),z>>=1,H>>=1}}else if(Pt.length>0){if(qt&&te){let z=Ft(Pt[0]);e.texStorage2D(i.TEXTURE_2D,W,Dt,z.width,z.height)}for(let z=0,H=Pt.length;z<H;z++)yt=Pt[z],qt?k&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,xt,mt,yt):e.texImage2D(i.TEXTURE_2D,z,Dt,xt,mt,yt);A.generateMipmaps=!1}else if(qt){if(te){let z=Ft(at);e.texStorage2D(i.TEXTURE_2D,W,Dt,z.width,z.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,mt,at)}else e.texImage2D(i.TEXTURE_2D,0,Dt,xt,mt,at);g(A)&&m(rt),it.__version=X.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ct(L,A,$){if(A.image.length!==6)return;let rt=gt(L,A),Q=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);let X=n.get(Q);if(Q.version!==X.__version||rt===!0){e.activeTexture(i.TEXTURE0+$);let it=Te.getPrimaries(Te.workingColorSpace),st=A.colorSpace===Vi?null:Te.getPrimaries(A.colorSpace),ft=A.colorSpace===Vi||it===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let _t=A.isCompressedTexture||A.image[0].isCompressedTexture,at=A.image[0]&&A.image[0].isDataTexture,xt=[];for(let H=0;H<6;H++)!_t&&!at?xt[H]=x(A.image[H],!0,s.maxCubemapSize):xt[H]=at?A.image[H].image:A.image[H],xt[H]=Zt(A,xt[H]);let mt=xt[0],Dt=r.convert(A.format,A.colorSpace),yt=r.convert(A.type),Pt=S(A.internalFormat,Dt,yt,A.colorSpace),qt=A.isVideoTexture!==!0,te=X.__version===void 0||rt===!0,k=Q.dataReady,W=I(A,mt);It(i.TEXTURE_CUBE_MAP,A);let z;if(_t){qt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,W,Pt,mt.width,mt.height);for(let H=0;H<6;H++){z=xt[H].mipmaps;for(let B=0;B<z.length;B++){let q=z[B];A.format!==kn?Dt!==null?qt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B,0,0,q.width,q.height,Dt,q.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B,Pt,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B,0,0,q.width,q.height,Dt,yt,q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B,Pt,q.width,q.height,0,Dt,yt,q.data)}}}else{if(z=A.mipmaps,qt&&te){z.length>0&&W++;let H=Ft(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,W,Pt,H.width,H.height)}for(let H=0;H<6;H++)if(at){qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,xt[H].width,xt[H].height,Dt,yt,xt[H].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Pt,xt[H].width,xt[H].height,0,Dt,yt,xt[H].data);for(let B=0;B<z.length;B++){let nt=z[B].image[H].image;qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B+1,0,0,nt.width,nt.height,Dt,yt,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B+1,Pt,nt.width,nt.height,0,Dt,yt,nt.data)}}else{qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,Dt,yt,xt[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Pt,Dt,yt,xt[H]);for(let B=0;B<z.length;B++){let q=z[B];qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B+1,0,0,Dt,yt,q.image[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B+1,Pt,Dt,yt,q.image[H])}}}g(A)&&m(i.TEXTURE_CUBE_MAP),X.__version=Q.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function vt(L,A,$,rt,Q,X){let it=r.convert($.format,$.colorSpace),st=r.convert($.type),ft=S($.internalFormat,it,st,$.colorSpace),_t=n.get(A),at=n.get($);if(at.__renderTarget=A,!_t.__hasExternalTextures){let xt=Math.max(1,A.width>>X),mt=Math.max(1,A.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,X,ft,xt,mt,A.depth,0,it,st,null):e.texImage2D(Q,X,ft,xt,mt,0,it,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Q,at.__webglTexture,0,ut(A)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,Q,at.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let rt=A.depthTexture,Q=rt&&rt.isDepthTexture?rt.type:null,X=y(A.stencilBuffer,Q),it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=ut(A);Tt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,X,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,X,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,X,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,L)}else{let rt=A.textures;for(let Q=0;Q<rt.length;Q++){let X=rt[Q],it=r.convert(X.format,X.colorSpace),st=r.convert(X.type),ft=S(X.internalFormat,it,st,X.colorSpace),_t=ut(A);$&&Tt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,ft,A.width,A.height):Tt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,ft,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ft,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(A.depthTexture);rt.__renderTarget=A,(!rt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let Q=rt.__webglTexture,X=ut(A);if(A.depthTexture.format===Ks)Tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(A.depthTexture.format===nr)Tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Nt(L){let A=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let rt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),rt){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,rt.removeEventListener("dispose",Q)};rt.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=rt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Bt(A.__webglFramebuffer,L)}else if($){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]===void 0)A.__webglDepthbuffer[rt]=i.createRenderbuffer(),pt(A.__webglDepthbuffer[rt],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),pt(A.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(L,A,$){let rt=n.get(L);A!==void 0&&vt(rt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Nt(L)}function jt(L){let A=L.texture,$=n.get(L),rt=n.get(A);L.addEventListener("dispose",b);let Q=L.textures,X=L.isWebGLCubeRenderTarget===!0,it=Q.length>1;if(it||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=A.version,o.memory.textures++),X){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let ft=0;ft<A.mipmaps.length;ft++)$.__webglFramebuffer[st][ft]=i.createFramebuffer()}else $.__webglFramebuffer[st]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<A.mipmaps.length;st++)$.__webglFramebuffer[st]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(it)for(let st=0,ft=Q.length;st<ft;st++){let _t=n.get(Q[st]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Tt(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<Q.length;st++){let ft=Q[st];$.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[st]);let _t=r.convert(ft.format,ft.colorSpace),at=r.convert(ft.type),xt=S(ft.internalFormat,_t,at,ft.colorSpace,L.isXRRenderTarget===!0),mt=ut(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,xt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,$.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),pt($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),It(i.TEXTURE_CUBE_MAP,A);for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)vt($.__webglFramebuffer[st][ft],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft);else vt($.__webglFramebuffer[st],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let st=0,ft=Q.length;st<ft;st++){let _t=Q[st],at=n.get(_t);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),It(i.TEXTURE_2D,_t),vt($.__webglFramebuffer,L,_t,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),g(_t)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,rt.__webglTexture),It(st,A),A.mipmaps&&A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)vt($.__webglFramebuffer[ft],L,A,i.COLOR_ATTACHMENT0,st,ft);else vt($.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,st,0);g(A)&&m(st),e.unbindTexture()}L.depthBuffer&&Nt(L)}function lt(L){let A=L.textures;for(let $=0,rt=A.length;$<rt;$++){let Q=A[$];if(g(Q)){let X=M(L),it=n.get(Q).__webglTexture;e.bindTexture(X,it),m(X),e.unbindTexture()}}}let Mt=[],N=[];function Ot(L){if(L.samples>0){if(Tt(L)===!1){let A=L.textures,$=L.width,rt=L.height,Q=i.COLOR_BUFFER_BIT,X=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(L),st=A.length>1;if(st)for(let ft=0;ft<A.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let ft=0;ft<A.length;ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let _t=n.get(A[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,$,rt,0,0,$,rt,Q,i.NEAREST),c===!0&&(Mt.length=0,N.length=0,Mt.push(i.COLOR_ATTACHMENT0+ft),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Mt.push(X),N.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let ft=0;ft<A.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let _t=n.get(A[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ut(L){return Math.min(s.maxSamples,L.samples)}function Tt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function At(L){let A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Zt(L,A){let $=L.colorSpace,rt=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==cr&&$!==Vi&&(Te.getTransfer($)===De?(rt!==kn||Q!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function Ft(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=Xt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Tt}function qx(i,t){function e(n,s=Vi){let r,o=Te.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return i.BYTE;if(n===fd)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Vr)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===kn)return i.RGBA;if(n===xd)return i.LUMINANCE;if(n===yd)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===_d)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===vd)return i.RG;if(n===th)return i.RG_INTEGER;if(n===eh)return i.RGBA_INTEGER;if(n===No||n===Bo||n===zo||n===Oo)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Vc||n===Gc||n===Hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===Xc)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yc||n===Zc||n===Kc||n===Jc||n===$c||n===Qc||n===jc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===al||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Md||n===ll||n===hl||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Al=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yx={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&d>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:Zx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,l=null,p=null,x=new El,g=e.getContextAttributes(),m=null,M=null,S=[],y=[],I=new Rt,T=null,b=new un;b.viewport=new Re;let w=new un;w.viewport=new Re;let _=[b,w],v=new Al,E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ct=S[Y];return ct===void 0&&(ct=new Tr,S[Y]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Y){let ct=S[Y];return ct===void 0&&(ct=new Tr,S[Y]=ct),ct.getGripSpace()},this.getHand=function(Y){let ct=S[Y];return ct===void 0&&(ct=new Tr,S[Y]=ct),ct.getHandSpace()};function F(Y){let ct=y.indexOf(Y.inputSource);if(ct===-1)return;let vt=S[ct];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,h||o),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<S.length;Y++){let ct=y[Y];ct!==null&&(y[Y]=null,S[Y].disconnect(ct))}E=null,P=null,x.reset(),t.setRenderTarget(m),l=null,d=null,f=null,s=null,M=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let ct={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),M=new Vn(l.framebufferWidth,l.framebufferHeight,{format:kn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ct=null,vt=null,pt=null;g.depth&&(pt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=g.stencil?nr:Ks,vt=g.stencil?er:ys);let Bt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Vn(d.textureWidth,d.textureHeight,{format:kn,type:Ci,depthTexture:new ta(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(Y){for(let ct=0;ct<Y.removed.length;ct++){let vt=Y.removed[ct],pt=y.indexOf(vt);pt>=0&&(y[pt]=null,S[pt].disconnect(vt))}for(let ct=0;ct<Y.added.length;ct++){let vt=Y.added[ct],pt=y.indexOf(vt);if(pt===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=y.length){y.push(vt),pt=Nt;break}else if(y[Nt]===null){y[Nt]=vt,pt=Nt;break}if(pt===-1)break}let Bt=S[pt];Bt&&Bt.connect(vt)}}let D=new C,G=new C;function O(Y,ct,vt){D.setFromMatrixPosition(ct.matrixWorld),G.setFromMatrixPosition(vt.matrixWorld);let pt=D.distanceTo(G),Bt=ct.projectionMatrix.elements,Nt=vt.projectionMatrix.elements,Xt=Bt[14]/(Bt[10]-1),jt=Bt[14]/(Bt[10]+1),lt=(Bt[9]+1)/Bt[5],Mt=(Bt[9]-1)/Bt[5],N=(Bt[8]-1)/Bt[0],Ot=(Nt[8]+1)/Nt[0],ut=Xt*N,Tt=Xt*Ot,At=pt/(-N+Ot),Zt=At*-N;if(ct.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Zt),Y.translateZ(At),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Bt[10]===-1)Y.projectionMatrix.copy(ct.projectionMatrix),Y.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let Ft=Xt+At,L=jt+At,A=ut-Zt,$=Tt+(pt-Zt),rt=lt*jt/L*Ft,Q=Mt*jt/L*Ft;Y.projectionMatrix.makePerspective(A,$,rt,Q,Ft,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function tt(Y,ct){ct===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ct.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ct=Y.near,vt=Y.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),v.near=w.near=b.near=ct,v.far=w.far=b.far=vt,(E!==v.near||P!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,P=v.far),b.layers.mask=Y.layers.mask|2,w.layers.mask=Y.layers.mask|4,v.layers.mask=b.layers.mask|w.layers.mask;let pt=Y.parent,Bt=v.cameras;tt(v,pt);for(let Nt=0;Nt<Bt.length;Nt++)tt(Bt[Nt],pt);Bt.length===2?O(v,b,w):v.projectionMatrix.copy(b.projectionMatrix),J(Y,v,pt)};function J(Y,ct,vt){vt===null?Y.matrix.copy(ct.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ct.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ct.projectionMatrix),Y.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ir*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&l===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ht=null;function It(Y,ct){if(u=ct.getViewerPose(h||o),p=ct,u!==null){let vt=u.views;l!==null&&(t.setRenderTargetFramebuffer(M,l.framebuffer),t.setRenderTarget(M));let pt=!1;vt.length!==v.cameras.length&&(v.cameras.length=0,pt=!0);for(let Nt=0;Nt<vt.length;Nt++){let Xt=vt[Nt],jt=null;if(l!==null)jt=l.getViewport(Xt);else{let Mt=f.getViewSubImage(d,Xt);jt=Mt.viewport,Nt===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,d.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(M))}let lt=_[Nt];lt===void 0&&(lt=new un,lt.layers.enable(Nt),lt.viewport=new Re,_[Nt]=lt),lt.matrix.fromArray(Xt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Xt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(jt.x,jt.y,jt.width,jt.height),Nt===0&&(v.matrix.copy(lt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),pt===!0&&v.cameras.push(lt)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){let Nt=f.getDepthInformation(vt[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,s.renderState)}}for(let vt=0;vt<S.length;vt++){let pt=y[vt],Bt=S[vt];pt!==null&&Bt!==void 0&&Bt.update(pt,ct,h||o)}ht&&ht(Y,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let gt=new Ed;gt.setAnimationLoop(It),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},ds=new Gn,Jx=new de;function $x(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ad(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,S,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&l(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,M,S):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),S=M.envMap,y=M.envMapRotation;S&&(g.envMap.value=S,ds.copy(y),ds.x*=-1,ds.y*=-1,ds.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(ds)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let y=S.program;n.uniformBlockBinding(M,y)}function h(M,S){let y=s[M.id];y===void 0&&(p(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",g));let I=S.program;n.updateUBOMapping(M,I);let T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function u(M){let S=f();M.__bindingPointIndex=S;let y=i.createBuffer(),I=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],y=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,b=y.length;T<b;T++){let w=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,v=w.length;_<v;_++){let E=w[_];if(l(E,T,_,I)===!0){let P=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],U=0;for(let V=0;V<F.length;V++){let D=F[V],G=x(D);typeof D=="number"||typeof D=="boolean"?(E.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,P+U,E.__data)):D.isMatrix3?(E.__data[0]=D.elements[0],E.__data[1]=D.elements[1],E.__data[2]=D.elements[2],E.__data[3]=0,E.__data[4]=D.elements[3],E.__data[5]=D.elements[4],E.__data[6]=D.elements[5],E.__data[7]=0,E.__data[8]=D.elements[6],E.__data[9]=D.elements[7],E.__data[10]=D.elements[8],E.__data[11]=0):(D.toArray(E.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(M,S,y,I){let T=M.value,b=S+"_"+y;if(I[b]===void 0)return typeof T=="number"||typeof T=="boolean"?I[b]=T:I[b]=T.clone(),!0;{let w=I[b];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return I[b]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function p(M){let S=M.uniforms,y=0,I=16;for(let b=0,w=S.length;b<w;b++){let _=Array.isArray(S[b])?S[b]:[S[b]];for(let v=0,E=_.length;v<E;v++){let P=_[v],F=Array.isArray(P.value)?P.value:[P.value];for(let U=0,V=F.length;U<V;U++){let D=F[U],G=x(D),O=y%I,tt=O%G.boundary,J=O+tt;y+=tt,J!==0&&I-J<G.storage&&(y+=I-J),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=G.storage}}}let T=y%I;return T>0&&(y+=I-T),M.__size=y,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){let S=M.target;S.removeEventListener("dispose",g);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var ea=class{constructor(t={}){let{canvas:e=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Hi,this.toneMappingExposure=1;let y=this,I=!1,T=0,b=0,w=null,_=-1,v=null,E=new Re,P=new Re,F=null,U=new bt(0),V=0,D=e.width,G=e.height,O=1,tt=null,J=null,ht=new Re(0,0,D,G),It=new Re(0,0,D,G),gt=!1,Y=new Pr,ct=!1,vt=!1,pt=new de,Bt=new de,Nt=new C,Xt=new Re,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function Mt(){return w===null?O:1}let N=n;function Ot(R,Z){return e.getContext(R,Z)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",B,!1),e.addEventListener("webglcontextcreationerror",q,!1),N===null){let Z="webgl2";if(N=Ot(Z,R),N===null)throw Ot(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ut,Tt,At,Zt,Ft,L,A,$,rt,Q,X,it,st,ft,_t,at,xt,mt,Dt,yt,Pt,qt,te,k;function W(){ut=new p1(N),ut.init(),qt=new qx(N,ut),Tt=new c1(N,ut,t,qt),At=new Hx(N,ut),Tt.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),Zt=new x1(N),Ft=new Ix,L=new Xx(N,ut,At,Ft,Tt,qt,Zt),A=new h1(y),$=new f1(y),rt=new wm(N),te=new o1(N,rt),Q=new m1(N,rt,Zt,te),X=new _1(N,Q,rt,Zt),Dt=new y1(N,Tt,L),at=new l1(Ft),it=new Rx(y,A,$,ut,Tt,te,at),st=new $x(y,Ft),ft=new Fx,_t=new zx(ut),mt=new r1(y,A,$,At,X,l,c),xt=new Vx(y,X,Tt),k=new Qx(N,Zt,Tt,At),yt=new a1(N,ut,Zt),Pt=new g1(N,ut,Zt),Zt.programs=it.programs,y.capabilities=Tt,y.extensions=ut,y.properties=Ft,y.renderLists=ft,y.shadowMap=xt,y.state=At,y.info=Zt}W();let z=new Cl(y,N);this.xr=z,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=ut.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ut.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(D,G,!1))},this.getSize=function(R){return R.set(D,G)},this.setSize=function(R,Z,et=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,G=Z,e.width=Math.floor(R*O),e.height=Math.floor(Z*O),et===!0&&(e.style.width=R+"px",e.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(D*O,G*O).floor()},this.setDrawingBufferSize=function(R,Z,et){D=R,G=Z,O=et,e.width=Math.floor(R*et),e.height=Math.floor(Z*et),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(ht)},this.setViewport=function(R,Z,et,j){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,Z,et,j),At.viewport(E.copy(ht).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,Z,et,j){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,Z,et,j),At.scissor(P.copy(It).multiplyScalar(O).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(R){At.setScissorTest(gt=R)},this.setOpaqueSort=function(R){tt=R},this.setTransparentSort=function(R){J=R},this.getClearColor=function(R){return R.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(R=!0,Z=!0,et=!0){let j=0;if(R){let K=!1;if(w!==null){let Et=w.texture.format;K=Et===eh||Et===th||Et===jl}if(K){let Et=w.texture.type,Ut=Et===Ci||Et===ys||Et===Rr||Et===er||Et===$l||Et===Ql,kt=mt.getClearColor(),Wt=mt.getClearAlpha(),se=kt.r,le=kt.g,Yt=kt.b;Ut?(p[0]=se,p[1]=le,p[2]=Yt,p[3]=Wt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=se,x[1]=le,x[2]=Yt,x[3]=Wt,N.clearBufferiv(N.COLOR,0,x))}else j|=N.COLOR_BUFFER_BIT}Z&&(j|=N.DEPTH_BUFFER_BIT),et&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",B,!1),e.removeEventListener("webglcontextcreationerror",q,!1),ft.dispose(),_t.dispose(),Ft.dispose(),A.dispose(),$.dispose(),X.dispose(),te.dispose(),k.dispose(),it.dispose(),z.dispose(),z.removeEventListener("sessionstart",Se),z.removeEventListener("sessionend",ve),Me.stop()};function H(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let R=Zt.autoReset,Z=xt.enabled,et=xt.autoUpdate,j=xt.needsUpdate,K=xt.type;W(),Zt.autoReset=R,xt.enabled=Z,xt.autoUpdate=et,xt.needsUpdate=j,xt.type=K}function q(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){let Z=R.target;Z.removeEventListener("dispose",nt),dt(Z)}function dt(R){St(R),Ft.remove(R)}function St(R){let Z=Ft.get(R).programs;Z!==void 0&&(Z.forEach(function(et){it.releaseProgram(et)}),R.isShaderMaterial&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,et,j,K,Et){Z===null&&(Z=jt);let Ut=K.isMesh&&K.matrixWorld.determinant()<0,kt=ne(R,Z,et,j,K);At.setMaterial(j,Ut);let Wt=et.index,se=1;if(j.wireframe===!0){if(Wt=Q.getWireframeAttribute(et),Wt===void 0)return;se=2}let le=et.drawRange,Yt=et.attributes.position,he=le.start*se,re=(le.start+le.count)*se;Et!==null&&(he=Math.max(he,Et.start*se),re=Math.min(re,(Et.start+Et.count)*se)),Wt!==null?(he=Math.max(he,0),re=Math.min(re,Wt.count)):Yt!=null&&(he=Math.max(he,0),re=Math.min(re,Yt.count));let we=re-he;if(we<0||we===1/0)return;te.setup(K,j,kt,et,Wt);let He,Qt=yt;if(Wt!==null&&(He=rt.get(Wt),Qt=Pt,Qt.setIndex(He)),K.isMesh)j.wireframe===!0?(At.setLineWidth(j.wireframeLinewidth*Mt()),Qt.setMode(N.LINES)):Qt.setMode(N.TRIANGLES);else if(K.isLine){let Gt=j.linewidth;Gt===void 0&&(Gt=1),At.setLineWidth(Gt*Mt()),K.isLineSegments?Qt.setMode(N.LINES):K.isLineLoop?Qt.setMode(N.LINE_LOOP):Qt.setMode(N.LINE_STRIP)}else K.isPoints?Qt.setMode(N.POINTS):K.isSprite&&Qt.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Qt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Qt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Gt=K._multiDrawStarts,Ke=K._multiDrawCounts,ye=K._multiDrawCount,rn=Wt?rt.get(Wt).bytesPerElement:1,Tn=Ft.get(j).currentProgram.getUniforms();for(let _n=0;_n<ye;_n++)Tn.setValue(N,"_gl_DrawID",_n),Qt.render(Gt[_n]/rn,Ke[_n])}else if(K.isInstancedMesh)Qt.renderInstances(he,we,K.count);else if(et.isInstancedBufferGeometry){let Gt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ke=Math.min(et.instanceCount,Gt);Qt.renderInstances(he,we,Ke)}else Qt.render(he,we)};function Ct(R,Z,et){R.transparent===!0&&R.side===Xe&&R.forceSinglePass===!1?(R.side=hn,R.needsUpdate=!0,wt(R,Z,et),R.side=Xi,R.needsUpdate=!0,wt(R,Z,et),R.side=Xe):wt(R,Z,et)}this.compile=function(R,Z,et=null){et===null&&(et=R),m=_t.get(et),m.init(Z),S.push(m),et.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),R!==et&&R.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();let j=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Et=K.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let kt=Et[Ut];Ct(kt,et,K),j.add(kt)}else Ct(Et,et,K),j.add(Et)}),S.pop(),m=null,j},this.compileAsync=function(R,Z,et=null){let j=this.compile(R,Z,et);return new Promise(K=>{function Et(){if(j.forEach(function(Ut){Ft.get(Ut).currentProgram.isReady()&&j.delete(Ut)}),j.size===0){K(R);return}setTimeout(Et,10)}ut.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ht=null;function Jt(R){Ht&&Ht(R)}function Se(){Me.stop()}function ve(){Me.start()}let Me=new Ed;Me.setAnimationLoop(Jt),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(R){Ht=R,z.setAnimationLoop(R),R===null?Me.stop():Me.start()},z.addEventListener("sessionstart",Se),z.addEventListener("sessionend",ve),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(Z),Z=z.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,Z,w),m=_t.get(R,S.length),m.init(Z),S.push(m),Bt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Y.setFromProjectionMatrix(Bt),vt=this.localClippingEnabled,ct=at.init(this.clippingPlanes,vt),g=ft.get(R,M.length),g.init(),M.push(g),z.enabled===!0&&z.isPresenting===!0){let Et=y.xr.getDepthSensingMesh();Et!==null&&ze(Et,Z,-1/0,y.sortObjects)}ze(R,Z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(tt,J),lt=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,lt&&mt.addToRenderList(g,R),this.info.render.frame++,ct===!0&&at.beginShadows();let et=m.state.shadowsArray;xt.render(et,R,Z),ct===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,K=g.transmissive;if(m.setupLights(),Z.isArrayCamera){let Et=Z.cameras;if(K.length>0)for(let Ut=0,kt=Et.length;Ut<kt;Ut++){let Wt=Et[Ut];ot(j,K,R,Wt)}lt&&mt.render(R);for(let Ut=0,kt=Et.length;Ut<kt;Ut++){let Wt=Et[Ut];ae(g,R,Wt,Wt.viewport)}}else K.length>0&&ot(j,K,R,Z),lt&&mt.render(R),ae(g,R,Z);w!==null&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(y,R,Z),te.resetDefaultState(),_=-1,v=null,S.pop(),S.length>0?(m=S[S.length-1],ct===!0&&at.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ze(R,Z,et,j){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){j&&Xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Bt);let Ut=X.update(R),kt=R.material;kt.visible&&g.push(R,Ut,kt,et,Xt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){let Ut=X.update(R),kt=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xt.copy(R.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Xt.copy(Ut.boundingSphere.center)),Xt.applyMatrix4(R.matrixWorld).applyMatrix4(Bt)),Array.isArray(kt)){let Wt=Ut.groups;for(let se=0,le=Wt.length;se<le;se++){let Yt=Wt[se],he=kt[Yt.materialIndex];he&&he.visible&&g.push(R,Ut,he,et,Xt.z,Yt)}}else kt.visible&&g.push(R,Ut,kt,et,Xt.z,null)}}let Et=R.children;for(let Ut=0,kt=Et.length;Ut<kt;Ut++)ze(Et[Ut],Z,et,j)}function ae(R,Z,et,j){let K=R.opaque,Et=R.transmissive,Ut=R.transparent;m.setupLightsView(et),ct===!0&&at.setGlobalState(y.clippingPlanes,et),j&&At.viewport(E.copy(j)),K.length>0&&Lt(K,Z,et),Et.length>0&&Lt(Et,Z,et),Ut.length>0&&Lt(Ut,Z,et),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ot(R,Z,et,j){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Vn(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Vr:Ci,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));let Et=m.state.transmissionRenderTarget[j.id],Ut=j.viewport||E;Et.setSize(Ut.z,Ut.w);let kt=y.getRenderTarget();y.setRenderTarget(Et),y.getClearColor(U),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),lt&&mt.render(et);let Wt=y.toneMapping;y.toneMapping=Hi;let se=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),ct===!0&&at.setGlobalState(y.clippingPlanes,j),Lt(R,et,j),L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et),ut.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Yt=0,he=Z.length;Yt<he;Yt++){let re=Z[Yt],we=re.object,He=re.geometry,Qt=re.material,Gt=re.group;if(Qt.side===Xe&&we.layers.test(j.layers)){let Ke=Qt.side;Qt.side=hn,Qt.needsUpdate=!0,$t(we,et,j,He,Qt,Gt),Qt.side=Ke,Qt.needsUpdate=!0,le=!0}}le===!0&&(L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et))}y.setRenderTarget(kt),y.setClearColor(U,V),se!==void 0&&(j.viewport=se),y.toneMapping=Wt}function Lt(R,Z,et){let j=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Et=R.length;K<Et;K++){let Ut=R[K],kt=Ut.object,Wt=Ut.geometry,se=j===null?Ut.material:j,le=Ut.group;kt.layers.test(et.layers)&&$t(kt,Z,et,Wt,se,le)}}function $t(R,Z,et,j,K,Et){R.onBeforeRender(y,Z,et,j,K,Et),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(y,Z,et,j,R,Et),K.transparent===!0&&K.side===Xe&&K.forceSinglePass===!1?(K.side=hn,K.needsUpdate=!0,y.renderBufferDirect(et,Z,j,K,R,Et),K.side=Xi,K.needsUpdate=!0,y.renderBufferDirect(et,Z,j,K,R,Et),K.side=Xe):y.renderBufferDirect(et,Z,j,K,R,Et),R.onAfterRender(y,Z,et,j,K,Et)}function wt(R,Z,et){Z.isScene!==!0&&(Z=jt);let j=Ft.get(R),K=m.state.lights,Et=m.state.shadowsArray,Ut=K.state.version,kt=it.getParameters(R,K.state,Et,Z,et),Wt=it.getProgramCacheKey(kt),se=j.programs;j.environment=R.isMeshStandardMaterial?Z.environment:null,j.fog=Z.fog,j.envMap=(R.isMeshStandardMaterial?$:A).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,se===void 0&&(R.addEventListener("dispose",nt),se=new Map,j.programs=se);let le=se.get(Wt);if(le!==void 0){if(j.currentProgram===le&&j.lightsStateVersion===Ut)return Kt(R,kt),le}else kt.uniforms=it.getUniforms(R),R.onBeforeCompile(kt,y),le=it.acquireProgram(kt,Wt),se.set(Wt,le),j.uniforms=kt.uniforms;let Yt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Yt.clippingPlanes=at.uniform),Kt(R,kt),j.needsLights=oe(R),j.lightsStateVersion=Ut,j.needsLights&&(Yt.ambientLightColor.value=K.state.ambient,Yt.lightProbe.value=K.state.probe,Yt.directionalLights.value=K.state.directional,Yt.directionalLightShadows.value=K.state.directionalShadow,Yt.spotLights.value=K.state.spot,Yt.spotLightShadows.value=K.state.spotShadow,Yt.rectAreaLights.value=K.state.rectArea,Yt.ltc_1.value=K.state.rectAreaLTC1,Yt.ltc_2.value=K.state.rectAreaLTC2,Yt.pointLights.value=K.state.point,Yt.pointLightShadows.value=K.state.pointShadow,Yt.hemisphereLights.value=K.state.hemi,Yt.directionalShadowMap.value=K.state.directionalShadowMap,Yt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Yt.spotShadowMap.value=K.state.spotShadowMap,Yt.spotLightMatrix.value=K.state.spotLightMatrix,Yt.spotLightMap.value=K.state.spotLightMap,Yt.pointShadowMap.value=K.state.pointShadowMap,Yt.pointShadowMatrix.value=K.state.pointShadowMatrix),j.currentProgram=le,j.uniformsList=null,le}function ee(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=$s.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Kt(R,Z){let et=Ft.get(R);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.batchingColor=Z.batchingColor,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.instancingMorph=Z.instancingMorph,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function ne(R,Z,et,j,K){Z.isScene!==!0&&(Z=jt),L.resetTextureUnits();let Et=Z.fog,Ut=j.isMeshStandardMaterial?Z.environment:null,kt=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:cr,Wt=(j.isMeshStandardMaterial?$:A).get(j.envMap||Ut),se=j.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,le=!!et.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Yt=!!et.morphAttributes.position,he=!!et.morphAttributes.normal,re=!!et.morphAttributes.color,we=Hi;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(we=y.toneMapping);let He=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Qt=He!==void 0?He.length:0,Gt=Ft.get(j),Ke=m.state.lights;if(ct===!0&&(vt===!0||R!==v)){let an=R===v&&j.id===_;at.setState(j,R,an)}let ye=!1;j.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ke.state.version||Gt.outputColorSpace!==kt||K.isBatchedMesh&&Gt.batching===!1||!K.isBatchedMesh&&Gt.batching===!0||K.isBatchedMesh&&Gt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Gt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Gt.instancing===!1||!K.isInstancedMesh&&Gt.instancing===!0||K.isSkinnedMesh&&Gt.skinning===!1||!K.isSkinnedMesh&&Gt.skinning===!0||K.isInstancedMesh&&Gt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Gt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Gt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Gt.instancingMorph===!1&&K.morphTexture!==null||Gt.envMap!==Wt||j.fog===!0&&Gt.fog!==Et||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==at.numPlanes||Gt.numIntersection!==at.numIntersection)||Gt.vertexAlphas!==se||Gt.vertexTangents!==le||Gt.morphTargets!==Yt||Gt.morphNormals!==he||Gt.morphColors!==re||Gt.toneMapping!==we||Gt.morphTargetsCount!==Qt)&&(ye=!0):(ye=!0,Gt.__version=j.version);let rn=Gt.currentProgram;ye===!0&&(rn=wt(j,Z,K));let Tn=!1,_n=!1,Li=!1,ue=rn.getUniforms(),Oe=Gt.uniforms;if(At.useProgram(rn.program)&&(Tn=!0,_n=!0,Li=!0),j.id!==_&&(_=j.id,_n=!0),Tn||v!==R){At.buffers.depth.getReversed()?(pt.copy(R.projectionMatrix),sm(pt),rm(pt),ue.setValue(N,"projectionMatrix",pt)):ue.setValue(N,"projectionMatrix",R.projectionMatrix),ue.setValue(N,"viewMatrix",R.matrixWorldInverse);let zn=ue.map.cameraPosition;zn!==void 0&&zn.setValue(N,Nt.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&ue.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ue.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,_n=!0,Li=!0)}if(K.isSkinnedMesh){ue.setOptional(N,K,"bindMatrix"),ue.setOptional(N,K,"bindMatrixInverse");let an=K.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ue.setValue(N,"boneTexture",an.boneTexture,L))}K.isBatchedMesh&&(ue.setOptional(N,K,"batchingTexture"),ue.setValue(N,"batchingTexture",K._matricesTexture,L),ue.setOptional(N,K,"batchingIdTexture"),ue.setValue(N,"batchingIdTexture",K._indirectTexture,L),ue.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&ue.setValue(N,"batchingColorTexture",K._colorsTexture,L));let on=et.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Dt.update(K,et,rn),(_n||Gt.receiveShadow!==K.receiveShadow)&&(Gt.receiveShadow=K.receiveShadow,ue.setValue(N,"receiveShadow",K.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Oe.envMap.value=Wt,Oe.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&Z.environment!==null&&(Oe.envMapIntensity.value=Z.environmentIntensity),_n&&(ue.setValue(N,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&en(Oe,Li),Et&&j.fog===!0&&st.refreshFogUniforms(Oe,Et),st.refreshMaterialUniforms(Oe,j,O,G,m.state.transmissionRenderTarget[R.id]),$s.upload(N,ee(Gt),Oe,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&($s.upload(N,ee(Gt),Oe,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ue.setValue(N,"center",K.center),ue.setValue(N,"modelViewMatrix",K.modelViewMatrix),ue.setValue(N,"normalMatrix",K.normalMatrix),ue.setValue(N,"modelMatrix",K.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let an=j.uniformsGroups;for(let zn=0,Jn=an.length;zn<Jn;zn++){let mr=an[zn];k.update(mr,rn),k.bind(mr,rn)}}return rn}function en(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function oe(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,Z,et){Ft.get(R.texture).__webglTexture=Z,Ft.get(R.depthTexture).__webglTexture=et;let j=Ft.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=et===void 0,j.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Z){let et=Ft.get(R);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,et=0){w=R,T=Z,b=et;let j=!0,K=null,Et=!1,Ut=!1;if(R){let Wt=Ft.get(R);if(Wt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Wt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Wt.__hasExternalTextures)L.rebindTextures(R,Ft.get(R.texture).__webglTexture,Ft.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Yt=R.depthTexture;if(Wt.__boundDepthTexture!==Yt){if(Yt!==null&&Ft.has(Yt)&&(R.width!==Yt.image.width||R.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}let se=R.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ut=!0);let le=Ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(le[Z])?K=le[Z][et]:K=le[Z],Et=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?K=Ft.get(R).__webglMultisampledFramebuffer:Array.isArray(le)?K=le[et]:K=le,E.copy(R.viewport),P.copy(R.scissor),F=R.scissorTest}else E.copy(ht).multiplyScalar(O).floor(),P.copy(It).multiplyScalar(O).floor(),F=gt;if(At.bindFramebuffer(N.FRAMEBUFFER,K)&&j&&At.drawBuffers(R,K),At.viewport(E),At.scissor(P),At.setScissorTest(F),Et){let Wt=Ft.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Wt.__webglTexture,et)}else if(Ut){let Wt=Ft.get(R.texture),se=Z||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.__webglTexture,et||0,se)}_=-1},this.readRenderTargetPixels=function(R,Z,et,j,K,Et,Ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt){At.bindFramebuffer(N.FRAMEBUFFER,kt);try{let Wt=R.texture,se=Wt.format,le=Wt.type;if(!Tt.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-j&&et>=0&&et<=R.height-K&&N.readPixels(Z,et,j,K,qt.convert(se),qt.convert(le),Et)}finally{let Wt=w!==null?Ft.get(w).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,Z,et,j,K,Et,Ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt){let Wt=R.texture,se=Wt.format,le=Wt.type;if(!Tt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=R.width-j&&et>=0&&et<=R.height-K){At.bindFramebuffer(N.FRAMEBUFFER,kt);let Yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.bufferData(N.PIXEL_PACK_BUFFER,Et.byteLength,N.STREAM_READ),N.readPixels(Z,et,j,K,qt.convert(se),qt.convert(le),0);let he=w!==null?Ft.get(w).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,he);let re=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await im(N,re,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Et),N.deleteBuffer(Yt),N.deleteSync(re),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Z=null,et=0){R.isTexture!==!0&&(Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1]);let j=Math.pow(2,-et),K=Math.floor(R.image.width*j),Et=Math.floor(R.image.height*j),Ut=Z!==null?Z.x:0,kt=Z!==null?Z.y:0;L.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,et,0,0,Ut,kt,K,Et),At.unbindTexture()},this.copyTextureToTexture=function(R,Z,et=null,j=null,K=0){R.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],Z=arguments[2],K=arguments[3]||0,et=null);let Et,Ut,kt,Wt,se,le,Yt,he,re,we=R.isCompressedTexture?R.mipmaps[K]:R.image;et!==null?(Et=et.max.x-et.min.x,Ut=et.max.y-et.min.y,kt=et.isBox3?et.max.z-et.min.z:1,Wt=et.min.x,se=et.min.y,le=et.isBox3?et.min.z:0):(Et=we.width,Ut=we.height,kt=we.depth||1,Wt=0,se=0,le=0),j!==null?(Yt=j.x,he=j.y,re=j.z):(Yt=0,he=0,re=0);let He=qt.convert(Z.format),Qt=qt.convert(Z.type),Gt;Z.isData3DTexture?(L.setTexture3D(Z,0),Gt=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(L.setTexture2DArray(Z,0),Gt=N.TEXTURE_2D_ARRAY):(L.setTexture2D(Z,0),Gt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ke=N.getParameter(N.UNPACK_ROW_LENGTH),ye=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rn=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),_n=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,se),N.pixelStorei(N.UNPACK_SKIP_IMAGES,le);let Li=R.isDataArrayTexture||R.isData3DTexture,ue=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Oe=Ft.get(R),on=Ft.get(Z),an=Ft.get(Oe.__renderTarget),zn=Ft.get(on.__renderTarget);At.bindFramebuffer(N.READ_FRAMEBUFFER,an.__webglFramebuffer),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let Jn=0;Jn<kt;Jn++)Li&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(R).__webglTexture,K,le+Jn),R.isDepthTexture?(ue&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(Z).__webglTexture,K,re+Jn),N.blitFramebuffer(Wt,se,Et,Ut,Yt,he,Et,Ut,N.DEPTH_BUFFER_BIT,N.NEAREST)):ue?N.copyTexSubImage3D(Gt,K,Yt,he,re+Jn,Wt,se,Et,Ut):N.copyTexSubImage2D(Gt,K,Yt,he,re+Jn,Wt,se,Et,Ut);At.bindFramebuffer(N.READ_FRAMEBUFFER,null),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ue?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Gt,K,Yt,he,re,Et,Ut,kt,He,Qt,we.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D(Gt,K,Yt,he,re,Et,Ut,kt,He,we.data):N.texSubImage3D(Gt,K,Yt,he,re,Et,Ut,kt,He,Qt,we):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,K,Yt,he,Et,Ut,He,Qt,we.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,K,Yt,he,we.width,we.height,He,we.data):N.texSubImage2D(N.TEXTURE_2D,K,Yt,he,Et,Ut,He,Qt,we);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ke),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,_n),K===0&&Z.generateMipmaps&&N.generateMipmap(Gt),At.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,et=null,j=null,K=0){return R.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,j=arguments[1]||null,R=arguments[2],Z=arguments[3],K=arguments[4]||0),Mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Z,et,j,K)},this.initRenderTarget=function(R){Ft.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){T=0,b=0,w=null,At.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var sr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ju=new C,$u=new Re,Qu=new Re,jx=new C,ju=new de,Po=new C,Mc=new _s,td=new de,bc=new qo,rr=class extends Le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new de,this.bindMatrixInverse=new de,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Po),this.boundingBox.expandByPoint(Po)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _s),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Po),this.boundingSphere.expandByPoint(Po)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mc.copy(this.boundingSphere),Mc.applyMatrix4(s),t.ray.intersectsSphere(Mc)!==!1&&(td.copy(s).invert(),bc.copy(t.ray).applyMatrix4(td),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,bc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;$u.fromBufferAttribute(s.attributes.skinIndex,t),Qu.fromBufferAttribute(s.attributes.skinWeight,t),Ju.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Qu.getComponent(r);if(o!==0){let a=$u.getComponent(r);ju.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(jx.copy(Ju).applyMatrix4(ju),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Fr=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rl=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,c,h=Dn,u=Dn,f,d){super(null,o,a,c,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ed=new de,ty=new de,na=class i{constructor(t=[],e=[]){this.uuid=$i(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new de)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new de;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ty;ed.multiplyMatrices(a,e[r]),ed.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Rl(e,t,t,kn,hi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Fr),this.bones.push(o),this.boneInverses.push(new de().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var Ri=class extends An{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,l=(o-u)/d;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new de;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ln(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(ln(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,l=h-this.aY;c=d*u-l*f+this.aX,h=d*f+l*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Il=class extends Dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,f){let d=(o-r)/h-(a-r)/(h+u)+(a-o)/u,l=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,l*=u,s(o,a,d,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fo=new C,Sc=new rh,wc=new rh,Tc=new rh,En=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(Fo.subVectors(s[0],s[1]).add(s[0]),h=Fo);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),x=Math.pow(f.distanceToSquared(d),l),g=Math.pow(d.distanceToSquared(u),l);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Sc.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,x,g),wc.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,x,g),Tc.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),wc.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),Tc.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return n.set(Sc.calc(c),wc.calc(c),Tc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ey(i,t){let e=1-i;return e*e*t}function ny(i,t){return 2*(1-i)*i*t}function iy(i,t){return i*i*t}function Ar(i,t,e,n){return ey(i,t)+ny(i,e)+iy(i,n)}function sy(i,t){let e=1-i;return e*e*e*t}function ry(i,t){let e=1-i;return 3*e*e*i*t}function oy(i,t){return 3*(1-i)*i*i*t}function ay(i,t){return i*i*i*t}function Er(i,t,e,n,s){return sy(i,t)+ry(i,e)+oy(i,n)+ay(i,s)}var ia=class extends Hn{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends Hn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y),Er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Hn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Hn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Hn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends Hn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y),Ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(nd(a,c.x,h.x,u.x,f.x),nd(a,c.y,h.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},aa=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:En,CubicBezierCurve:ia,CubicBezierCurve3:Pl,EllipseCurve:Dr,LineCurve:sa,LineCurve3:Fl,QuadraticBezierCurve:ra,QuadraticBezierCurve3:or,SplineCurve:oa}),Dl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new aa[s.type]().fromJSON(s))}return this}},ca=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ra(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ia(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new Dr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},di=class i extends Ee{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ln(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/e,f=new C,d=new Rt,l=new C,p=new C,x=new C,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,l.x=m*1,l.y=-g,l.z=m*0,x.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,l.x=m*1,l.y=-g,l.z=m*0,p.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),c.push(l.x,l.y,l.z),x.copy(p)}for(let M=0;M<=e;M++){let S=n+M*u*s,y=Math.sin(S),I=Math.cos(S);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*y,f.y=t[T].y,f.z=t[T].x*I,o.push(f.x,f.y,f.z),d.x=M/e,d.y=T/(t.length-1),a.push(d.x,d.y);let b=c[3*T+0]*y,w=c[3*T+1],_=c[3*T+0]*I;h.push(b,w,_)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let y=S+M*t.length,I=y,T=y+t.length,b=y+t.length+1,w=y+1;r.push(I,T,w),r.push(b,w,T)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Wn=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new C,u=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let l=n+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qe=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],l=[],p=0,x=[],g=n/2,m=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(l,2));function M(){let y=new C,I=new C,T=0,b=(e-t)/n;for(let w=0;w<=r;w++){let _=[],v=w/r,E=v*(e-t)+t;for(let P=0;P<=s;P++){let F=P/s,U=F*c+a,V=Math.sin(U),D=Math.cos(U);I.x=E*V,I.y=-v*n+g,I.z=E*D,f.push(I.x,I.y,I.z),y.set(V,b,D).normalize(),d.push(y.x,y.y,y.z),l.push(F,1-v),_.push(p++)}x.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){let v=x[_][w],E=x[_+1][w],P=x[_+1][w+1],F=x[_][w+1];(t>0||_!==0)&&(u.push(v,E,F),T+=3),(e>0||_!==r-1)&&(u.push(E,P,F),T+=3)}h.addGroup(m,T,0),m+=T}function S(y){let I=p,T=new Rt,b=new C,w=0,_=y===!0?t:e,v=y===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,g*v,0),d.push(0,v,0),l.push(.5,.5),p++;let E=p;for(let P=0;P<=s;P++){let U=P/s*c+a,V=Math.cos(U),D=Math.sin(U);b.x=_*D,b.y=g*v,b.z=_*V,f.push(b.x,b.y,b.z),d.push(0,v,0),T.x=V*.5+.5,T.y=D*.5*v+.5,l.push(T.x,T.y),p++}for(let P=0;P<s;P++){let F=I+P,U=E+P;y===!0?u.push(U,U+1,F):u.push(U+1,U,F),w+=3}h.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fi=class i extends qe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},la=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new C,y=new C,I=new C;for(let T=0;T<e.length;T+=3)l(e[T+0],S),l(e[T+1],y),l(e[T+2],I),c(S,y,I,M)}function c(M,S,y,I){let T=I+1,b=[];for(let w=0;w<=T;w++){b[w]=[];let _=M.clone().lerp(y,w/T),v=S.clone().lerp(y,w/T),E=T-w;for(let P=0;P<=E;P++)P===0&&w===T?b[w][P]=_:b[w][P]=_.clone().lerp(v,P/E)}for(let w=0;w<T;w++)for(let _=0;_<2*(T-w)-1;_++){let v=Math.floor(_/2);_%2===0?(d(b[w][v+1]),d(b[w+1][v]),d(b[w][v])):(d(b[w][v+1]),d(b[w+1][v+1]),d(b[w+1][v]))}}function h(M){let S=new C;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(M),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let M=new C;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let y=g(M)/2/Math.PI+.5,I=m(M)/Math.PI+.5;o.push(y,1-I)}p(),f()}function f(){for(let M=0;M<o.length;M+=6){let S=o[M+0],y=o[M+2],I=o[M+4],T=Math.max(S,y,I),b=Math.min(S,y,I);T>.9&&b<.1&&(S<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function l(M,S){let y=M*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let M=new C,S=new C,y=new C,I=new C,T=new Rt,b=new Rt,w=new Rt;for(let _=0,v=0;_<r.length;_+=9,v+=6){M.set(r[_+0],r[_+1],r[_+2]),S.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),T.set(o[v+0],o[v+1]),b.set(o[v+2],o[v+3]),w.set(o[v+4],o[v+5]),I.copy(M).add(S).add(y).divideScalar(3);let E=g(I);x(T,v+0,M,E),x(b,v+2,S,E),x(w,v+4,y,E)}}function x(M,S,y,I){I<0&&M.x===1&&(o[S]=M.x-1),y.x===0&&y.z===0&&(o[S]=I/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var dn=class extends ca{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ca().fromJSON(s))}return this}},cy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,u,f,d,l;if(n&&(r=fy(i,t,r,e)),i.length>80*e){a=h=i[0],c=u=i[1];for(let p=e;p<s;p+=e)f=i[p],d=i[p+1],f<a&&(a=f),d<c&&(c=d),f>h&&(h=f),d>u&&(u=d);l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Lr(r,o,e,a,c,l,0),o}};function Fd(i,t,e,n,s){let r,o;if(s===wy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=id(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=id(r,i[r],i[r+1],o);return o&&ya(o,o.next)&&(Nr(o),o=o.next),o}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ya(e,e.next)||We(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&yy(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?hy(i,n,s,r):ly(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Nr(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=uy(vs(i),t,e),Lr(i,t,e,n,s,r,2)):o===2&&dy(i,t,e,n,s,r):Lr(vs(i),t,e,n,s,r,1);break}}}function ly(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<h?a:h:c<h?c:h,d=s>r?s>o?s:o:r>o?r:o,l=a>c?a>h?a:h:c>h?c:h,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=l&&Ys(s,a,r,c,o,h,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,u=s.y,f=r.y,d=o.y,l=a<c?a<h?a:h:c<h?c:h,p=u<f?u<d?u:d:f<d?f:d,x=a>c?a>h?a:h:c>h?c:h,g=u>f?u>d?u:d:f>d?f:d,m=Ll(l,p,t,e,n),M=Ll(x,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=m&&y&&y.z<=M;){if(S.x>=l&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Ys(a,u,c,f,h,d,S.x,S.y)&&We(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=l&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ys(a,u,c,f,h,d,y.x,y.y)&&We(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=l&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Ys(a,u,c,f,h,d,S.x,S.y)&&We(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=l&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ys(a,u,c,f,h,d,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function uy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ya(s,r)&&Dd(s,n,n.next,r)&&Ur(s,r)&&Ur(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Nr(n),Nr(n.next),n=i=r),n=n.next}while(n!==i);return vs(n)}function dy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&My(o,a)){let c=Ld(o,a);o=vs(o,o.next),c=vs(c,c.next),Lr(o,t,e,n,s,r,0),Lr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function fy(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=Fd(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(vy(h));for(s.sort(py),r=0;r<s.length;r++)e=my(s[r],e);return e}function py(i,t){return i.x-t.x}function my(i,t){let e=gy(i,t);if(!e)return t;let n=Ld(e,i);return vs(n,n.next),vs(e,e.next)}function gy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ys(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Ur(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&xy(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function xy(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function yy(i,t,e,n){let s=i;do s.z===0&&(s.z=Ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_y(s)}function _y(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function Ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ys(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function My(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!by(i,t)&&(Ur(i,t)&&Ur(t,i)&&Sy(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||ya(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ya(i,t){return i.x===t.x&&i.y===t.y}function Dd(i,t,e,n){let s=Lo(We(i,t,e)),r=Lo(We(i,t,n)),o=Lo(We(e,n,i)),a=Lo(We(e,n,t));return!!(s!==r&&o!==a||s===0&&Do(i,e,t)||r===0&&Do(i,n,t)||o===0&&Do(e,i,n)||a===0&&Do(e,t,n))}function Do(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lo(i){return i>0?1:i<0?-1:0}function by(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Dd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Sy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ld(i,t){let e=new Ul(i.i,i.x,i.y),n=new Ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function id(i,t,e,n){let s=new Ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sd(t),rd(n,t);let o=t.length;e.forEach(sd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,rd(n,e[c]);let a=cy.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function sd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ii=class i extends Ee{constructor(t=new dn([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Ty,S,y=!1,I,T,b,w;m&&(S=m.getSpacedPoints(u),y=!0,d=!1,I=m.computeFrenetFrames(u,!1),T=new C,b=new C,w=new C),d||(g=0,l=0,p=0,x=0);let _=a.extractPoints(h),v=_.shape,E=_.holes;if(!Wi.isClockWise(v)){v=v.reverse();for(let lt=0,Mt=E.length;lt<Mt;lt++){let N=E[lt];Wi.isClockWise(N)&&(E[lt]=N.reverse())}}let F=Wi.triangulateShape(v,E),U=v;for(let lt=0,Mt=E.length;lt<Mt;lt++){let N=E[lt];v=v.concat(N)}function V(lt,Mt,N){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(Mt,N)}let D=v.length,G=F.length;function O(lt,Mt,N){let Ot,ut,Tt,At=lt.x-Mt.x,Zt=lt.y-Mt.y,Ft=N.x-lt.x,L=N.y-lt.y,A=At*At+Zt*Zt,$=At*L-Zt*Ft;if(Math.abs($)>Number.EPSILON){let rt=Math.sqrt(A),Q=Math.sqrt(Ft*Ft+L*L),X=Mt.x-Zt/rt,it=Mt.y+At/rt,st=N.x-L/Q,ft=N.y+Ft/Q,_t=((st-X)*L-(ft-it)*Ft)/(At*L-Zt*Ft);Ot=X+At*_t-lt.x,ut=it+Zt*_t-lt.y;let at=Ot*Ot+ut*ut;if(at<=2)return new Rt(Ot,ut);Tt=Math.sqrt(at/2)}else{let rt=!1;At>Number.EPSILON?Ft>Number.EPSILON&&(rt=!0):At<-Number.EPSILON?Ft<-Number.EPSILON&&(rt=!0):Math.sign(Zt)===Math.sign(L)&&(rt=!0),rt?(Ot=-Zt,ut=At,Tt=Math.sqrt(A)):(Ot=At,ut=Zt,Tt=Math.sqrt(A/2))}return new Rt(Ot/Tt,ut/Tt)}let tt=[];for(let lt=0,Mt=U.length,N=Mt-1,Ot=lt+1;lt<Mt;lt++,N++,Ot++)N===Mt&&(N=0),Ot===Mt&&(Ot=0),tt[lt]=O(U[lt],U[N],U[Ot]);let J=[],ht,It=tt.concat();for(let lt=0,Mt=E.length;lt<Mt;lt++){let N=E[lt];ht=[];for(let Ot=0,ut=N.length,Tt=ut-1,At=Ot+1;Ot<ut;Ot++,Tt++,At++)Tt===ut&&(Tt=0),At===ut&&(At=0),ht[Ot]=O(N[Ot],N[Tt],N[At]);J.push(ht),It=It.concat(ht)}for(let lt=0;lt<g;lt++){let Mt=lt/g,N=l*Math.cos(Mt*Math.PI/2),Ot=p*Math.sin(Mt*Math.PI/2)+x;for(let ut=0,Tt=U.length;ut<Tt;ut++){let At=V(U[ut],tt[ut],Ot);pt(At.x,At.y,-N)}for(let ut=0,Tt=E.length;ut<Tt;ut++){let At=E[ut];ht=J[ut];for(let Zt=0,Ft=At.length;Zt<Ft;Zt++){let L=V(At[Zt],ht[Zt],Ot);pt(L.x,L.y,-N)}}}let gt=p+x;for(let lt=0;lt<D;lt++){let Mt=d?V(v[lt],It[lt],gt):v[lt];y?(b.copy(I.normals[0]).multiplyScalar(Mt.x),T.copy(I.binormals[0]).multiplyScalar(Mt.y),w.copy(S[0]).add(b).add(T),pt(w.x,w.y,w.z)):pt(Mt.x,Mt.y,0)}for(let lt=1;lt<=u;lt++)for(let Mt=0;Mt<D;Mt++){let N=d?V(v[Mt],It[Mt],gt):v[Mt];y?(b.copy(I.normals[lt]).multiplyScalar(N.x),T.copy(I.binormals[lt]).multiplyScalar(N.y),w.copy(S[lt]).add(b).add(T),pt(w.x,w.y,w.z)):pt(N.x,N.y,f/u*lt)}for(let lt=g-1;lt>=0;lt--){let Mt=lt/g,N=l*Math.cos(Mt*Math.PI/2),Ot=p*Math.sin(Mt*Math.PI/2)+x;for(let ut=0,Tt=U.length;ut<Tt;ut++){let At=V(U[ut],tt[ut],Ot);pt(At.x,At.y,f+N)}for(let ut=0,Tt=E.length;ut<Tt;ut++){let At=E[ut];ht=J[ut];for(let Zt=0,Ft=At.length;Zt<Ft;Zt++){let L=V(At[Zt],ht[Zt],Ot);y?pt(L.x,L.y+S[u-1].y,S[u-1].x+N):pt(L.x,L.y,f+N)}}}Y(),ct();function Y(){let lt=s.length/3;if(d){let Mt=0,N=D*Mt;for(let Ot=0;Ot<G;Ot++){let ut=F[Ot];Bt(ut[2]+N,ut[1]+N,ut[0]+N)}Mt=u+g*2,N=D*Mt;for(let Ot=0;Ot<G;Ot++){let ut=F[Ot];Bt(ut[0]+N,ut[1]+N,ut[2]+N)}}else{for(let Mt=0;Mt<G;Mt++){let N=F[Mt];Bt(N[2],N[1],N[0])}for(let Mt=0;Mt<G;Mt++){let N=F[Mt];Bt(N[0]+D*u,N[1]+D*u,N[2]+D*u)}}n.addGroup(lt,s.length/3-lt,0)}function ct(){let lt=s.length/3,Mt=0;vt(U,Mt),Mt+=U.length;for(let N=0,Ot=E.length;N<Ot;N++){let ut=E[N];vt(ut,Mt),Mt+=ut.length}n.addGroup(lt,s.length/3-lt,1)}function vt(lt,Mt){let N=lt.length;for(;--N>=0;){let Ot=N,ut=N-1;ut<0&&(ut=lt.length-1);for(let Tt=0,At=u+g*2;Tt<At;Tt++){let Zt=D*Tt,Ft=D*(Tt+1),L=Mt+Ot+Zt,A=Mt+ut+Zt,$=Mt+ut+Ft,rt=Mt+Ot+Ft;Nt(L,A,$,rt)}}}function pt(lt,Mt,N){c.push(lt),c.push(Mt),c.push(N)}function Bt(lt,Mt,N){Xt(lt),Xt(Mt),Xt(N);let Ot=s.length/3,ut=M.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);jt(ut[0]),jt(ut[1]),jt(ut[2])}function Nt(lt,Mt,N,Ot){Xt(lt),Xt(Mt),Xt(Ot),Xt(Mt),Xt(N),Xt(Ot);let ut=s.length/3,Tt=M.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);jt(Tt[0]),jt(Tt[1]),jt(Tt[3]),jt(Tt[1]),jt(Tt[2]),jt(Tt[3])}function Xt(lt){s.push(c[lt*3+0]),s.push(c[lt*3+1]),s.push(c[lt*3+2])}function jt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ay(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new aa[s.type]().fromJSON(s)),new i(n,t.options)}},Ty={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new Rt(r,o),new Rt(a,c),new Rt(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],l=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new Rt(o,1-c),new Rt(h,1-f),new Rt(d,1-p),new Rt(x,1-m)]:[new Rt(a,1-c),new Rt(u,1-f),new Rt(l,1-p),new Rt(g,1-m)]}};function Ay(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Br=class i extends la{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ha=class i extends la{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ki=class i extends Ee{constructor(t=new dn([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(o,2));function h(u){let f=s.length/3,d=u.extractPoints(e),l=d.shape,p=d.holes;Wi.isClockWise(l)===!1&&(l=l.reverse());for(let g=0,m=p.length;g<m;g++){let M=p[g];Wi.isClockWise(M)===!0&&(p[g]=M.reverse())}let x=Wi.triangulateShape(l,p);for(let g=0,m=p.length;g<m;g++){let M=p[g];l=l.concat(M)}for(let g=0,m=l.length;g<m;g++){let M=l[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,m=x.length;g<m;g++){let M=x[g],S=M[0]+f,y=M[1]+f,I=M[2]+f;n.push(S,y,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ey(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ey(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ne=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new C,d=new C,l=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let M=[],S=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let T=I/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(T+y,1-S),M.push(h++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let S=u[m][M+1],y=u[m][M],I=u[m+1][M],T=u[m+1][M+1];(m!==0||o>0)&&l.push(S,y,T),(m!==n-1||c<Math.PI)&&l.push(y,I,T)}this.setIndex(l),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sn=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],u=new C,f=new C,d=new C;for(let l=0;l<=n;l++)for(let p=0;p<=s;p++){let x=p/s*r,g=l/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),h.push(p/s),h.push(l/n)}for(let l=1;l<=n;l++)for(let p=1;p<=s;p++){let x=(s+1)*l+p-1,g=(s+1)*(l-1)+p-1,m=(s+1)*(l-1)+p,M=(s+1)*l+p;o.push(x,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var pi=class i extends Ee{constructor(t=new or(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,h=new Rt,u=new C,f=[],d=[],l=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(l,2));function x(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),M(),m()}function g(S){u=t.getPointAt(S/e,u);let y=o.normals[S],I=o.binormals[S];for(let T=0;T<=s;T++){let b=T/s*Math.PI*2,w=Math.sin(b),_=-Math.cos(b);c.x=_*y.x+w*I.x,c.y=_*y.y+w*I.y,c.z=_*y.z+w*I.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let I=(s+1)*(S-1)+(y-1),T=(s+1)*S+(y-1),b=(s+1)*S+y,w=(s+1)*(S-1)+y;p.push(I,T,w),p.push(T,b,w)}}function M(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)h.x=S/e,h.y=y/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ji=class extends Zi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zr=class extends Zi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function Uo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends ar{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=t,a=2*e-n;break;case eu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tu:o=t,c=2*n-e;break;case eu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,l=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-l)*g+(1.5+l)*x+.5*p,y=l*g-l*x;for(let I=0;I!==a;++I)r[I]=m*o[u+I]+M*o[h+I]+S*o[c+I]+y*o[f+I];return r}},Bl=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*f+o[c+d]*u;return r}},zl=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uo(e,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Uo(t.times,Array),values:Uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case dl:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Cy(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,l=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let l=0;l!==n;++l)e[d+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=dl;var Ms=class extends ti{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Vo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends ti{};Ol.prototype.ValueTypeName="color";var kl=class extends ti{};kl.prototype.ValueTypeName="number";var Vl=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Ae.slerpFlat(r,0,o,h-a,o,h,c);return r}},ua=class extends ti{InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends ti{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Vo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends ti{};Gl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(u))return p}return null}}},Ry=new Hl,Wl=class{constructor(t){this.manager=t!==void 0?t:Ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ac=new de,od=new C,ad=new C,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;od.setFromMatrixPosition(t.matrixWorld),e.position.copy(od),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var cd=new de,vr=new C,Ec=new C,Xl=class extends fa{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(vr),Ec.copy(n.position),Ec.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ec),n.updateMatrixWorld(),s.makeTranslation(-vr.x,-vr.y,-vr.z),cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cd)}},pa=class extends Or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ql=class extends fa{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oh="\\[\\]\\.:\\/",Iy=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",Py="[^"+oh.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",ah),Dy=/(WCOD+)?/.source.replace("WCOD",Py),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Ny=new RegExp("^"+Fy+Dy+Ly+Uy+"$"),By=["material","materials","bones","map"],Yl=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(t){let e=Ny.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);By.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Yl;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Qi=Math.PI/180,Fe=(i,t,e)=>Math.min(e,Math.max(t,i)),mi=i=>Math.min(1,Math.max(0,i)),_e=(i,t,e)=>i+(t-i)*e,Gr=i=>i*i*(3-2*i),ji=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},ei=(i,t)=>1-Math.exp(-i*t);function Ss(i,t,e,n=1,s=128){let r=document.createElement("canvas");r.width=Math.max(2,Math.round(i*s)),r.height=Math.max(2,Math.round(t*s));let o=r.getContext("2d");o.scale(s,s),e(o,i,t);let a=new Ri(r);return a.colorSpace=Je,a.wrapS=a.wrapT=Cr,a.anisotropy=n,a.userData.size=[i,t],a}function _a(i,t){if(!i)return null;let e=new Image;return e.onload=()=>{try{t(e)}catch{}},e.onerror=()=>{},e.decoding="async",e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),e}var zt=(i,t=.9,e)=>new Ji(Object.assign({color:i,roughness:t},e));function fe(i,t,e,n=0,s=0,r=0,o=!0){let a=new Le(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var Ge=(i,t,e,n,s,r,o,a,c)=>fe(i,new Un(e,n,s),t,r,o,a,c);function ni(i,t){i&&(i.traverse(e=>{e.geometry&&e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:e.material?[e.material]:[])n.map&&!(t&&t.has(n.map))&&n.map.dispose(),n.dispose()}),i.removeFromParent())}function ch(i,t=6){let e=/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(i||"");if(!e)return null;let n=parseFloat(e[3]),s=parseFloat(e[4]);if(!(n>0&&s>0))return null;let r=i.replace(/<svg\b/,o=>o+` width="${Math.round(n*t)}" height="${Math.round(s*t)}"`);return r.indexOf("xmlns=")<0&&(r=r.replace(/<svg\b/,o=>o+' xmlns="http://www.w3.org/2000/svg"')),[r,n,s]}function Ud(i,t,e,n){let s=ch(i);if(!s)return null;let r=t*s[1]/s[2],o=new Ji({color:"#ffffff",roughness:1,alphaTest:.5,side:Xe}),a=new Le(new ui(r,t),o);return a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,_a(s[0],c=>{if(!a.parent)return;let h=document.createElement("canvas");h.width=Math.round(s[1]*6),h.height=Math.round(s[2]*6),h.getContext("2d").drawImage(c,0,0,h.width,h.height);let u=new Ri(h);u.colorSpace=Je,u.anisotropy=e,o.map=u,o.needsUpdate=!0,a.visible=!0,n()}),a.userData.w=r,a}var kd=(i,t=.45)=>{let e=new dn;for(let n=0;n<10;n++){let s=n*Math.PI/5+Math.PI/2,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},Vd=[[0,-17],[3.2,-9.6],[9.6,-13],[7.8,-5.4],[15.4,-4.8],[10,.4],[14.6,4.8],[6.6,4.6],[5.8,13],[0,7.6],[-5.8,13],[-6.6,4.6],[-14.6,4.8],[-10,.4],[-15.4,-4.8],[-7.8,-5.4],[-9.6,-13],[-3.2,-9.6]];function zy(i){if(i==="ball")return new Ne(.075,14,10).translate(0,-.085,0);let t=new dn;if(i==="flag")t.moveTo(-.1,0),t.lineTo(.1,0),t.lineTo(0,-.2),t.closePath();else if(i==="heart")t.moveTo(0,-.2),t.bezierCurveTo(-.15,-.11,-.16,-.03,-.12,0),t.bezierCurveTo(-.08,.03,-.02,.02,0,-.03),t.bezierCurveTo(.02,.02,.08,.03,.12,0),t.bezierCurveTo(.16,-.03,.15,-.11,0,-.2);else{if(i==="star")return new Ki(kd(.1)).translate(0,-.1,0);if(i==="flower")return new Wn(.085,20).translate(0,-.09,0);if(i==="leaf")Vd.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*.0075,-n*.0075-.13)),t.closePath();else return null}return new Ki(t)}var Oy=1.134/80,ky={tsuyu:.42/80,summer:.42/40};function je(){let i=[],t=[],e=[],n=new bt,s=new de,r=new de,o=new ge,a=new C,c=new Ae,h=new Gn(0,0,0,"YXZ"),u=new C,f=new C,d=new de,l=[],p=m=>{m&&m.isQuaternion?c.copy(m):(h.set(m?m[0]:0,m?m[1]:0,m?m[2]:0),c.setFromEuler(h))},x=m=>{Array.isArray(m)?u.set(m[0],m[1],m[2]):u.setScalar(m??1)},g={add(m,M,S=0,y=0,I=0,T,b){let w=m.index?m.toNonIndexed():m;p(T),x(b),s.compose(f.set(S,y,I),c,u).premultiply(d),o.getNormalMatrix(s);let _=w.attributes.position,v=w.attributes.normal,E=typeof M=="function";E||n.set(M);for(let P=0;P<_.count;P++)a.fromBufferAttribute(_,P),E&&M(a,n),a.applyMatrix4(s),i.push(a.x,a.y,a.z),a.fromBufferAttribute(v,P).applyMatrix3(o).normalize(),t.push(a.x,a.y,a.z),e.push(n.r,n.g,n.b);return w!==m&&w.dispose(),m.dispose(),g},group(m,M,S,y,I,T){return l.push(d.clone()),p(y),x(I),d.multiply(r.compose(f.set(m,M,S),c,u)),T(),d.copy(l.pop()),g},count:()=>i.length/9,mesh(m=.85,M,S=!0){let y=new Ee;y.setAttribute("position",new ie(i,3)),y.setAttribute("normal",new ie(t,3)),y.setAttribute("color",new ie(e,3));let I=new Le(y,zt("#ffffff",m,Object.assign({vertexColors:!0},M)));return I.castShadow=S,I.receiveShadow=!0,I}};return g}var be=(i=1,t=14,e=10)=>new Ne(i,t,e),wn=(i,t,e,n=16,s=!1)=>new qe(i,t,e,n,1,s),gn=(i,t,e)=>new Un(i,t,e),ws=i=>new C(i[0],i[1],i[2]||0),Vy=(i,t,e=14,n=6)=>new pi(new En(i.map(ws)),e,t,n,!1);function Xn(i,t,e,n,s,r){i.add(Vy(t,e,s,r),n);let o=t[0],a=t[t.length-1];i.add(be(e,8,6),n,o[0],o[1],o[2]||0),i.add(be(e,8,6),n,a[0],a[1],a[2]||0)}function Hr(i,t,e,n,s){let r=[[-i/2,s,-t/2],[i/2,s,-t/2],[i/2,s,t/2],[-i/2,s,t/2]],o=[[-e/2,0,-n/2],[e/2,0,-n/2],[e/2,0,n/2],[-e/2,0,n/2]],a=[[r[3],r[2],r[1],r[0]],[o[0],o[1],o[2],o[3]],[o[3],o[2],r[2],r[3]],[o[1],o[0],r[0],r[1]],[o[2],o[1],r[1],r[2]],[o[0],o[3],r[3],r[0]]],c=[];for(let[u,f,d,l]of a)c.push(...u,...f,...d,...u,...d,...l);let h=new Ee;return h.setAttribute("position",new ie(c,3)),h.computeVertexNormals(),h}function Gd(i,t){let e=new dn;return i.forEach(([n,s],r)=>e[r?"lineTo":"moveTo"](n,s)),e.closePath(),new Ii(e,{depth:t,bevelEnabled:!1,curveSegments:6}).translate(0,0,-t/2)}function ii(i,t,e,n,s,r=0,o=!1){let a=e*Math.sqrt(Math.max(0,1-(n/i)**2-(s/t)**2));o&&(a=-a);let c=n/(i*i),h=s/(t*t),u=a/(e*e),f=Math.hypot(c,h,u)||1;return{x:n+c/f*r,y:s+h/f*r,z:a+u/f*r,rx:-Math.asin(h/f),ry:Math.atan2(c,u)}}function Nd(i,t,e,n,s,r,o,a=0,c=[0,0,0]){let h=s.map(([u,f])=>{let d=ii(t,e,n,u,f,a);return[d.x+c[0],d.y+c[1],d.z+c[2]]});Xn(i,h,r,o,Math.max(8,s.length*3),5)}var Xr=(i,t,e,n=8)=>Array.from({length:n+1},(s,r)=>{let o=r/n,a=1-o;return[a*a*i[0]+2*a*o*t[0]+o*o*e[0],a*a*i[1]+2*a*o*t[1]+o*o*e[1]]}),Gy=new C(0,1,0),Hy=new C(1,0,0),Bd=(i,t,e=Gy)=>new Ae().setFromUnitVectors(e,ws(t).sub(ws(i)).normalize()),zd=(i,t,e,n)=>i.set(t).lerp(Wy.set(e),n),Wy=new bt,Od=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Wr=(i,t=.7)=>Gd(Vd.map(([e,n])=>[e*i,-n*i]),t),lh={halloween(){let i=je(),t=22,e=16,n=20,s=16,r=(c,h)=>1+.06*Math.cos(c*8)*h,o=new Ne(1,32,16,-Math.PI/2);{let c=o.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),f=c.getY(h),d=c.getZ(h),l=Math.sqrt(Math.max(0,1-f*f)),p=r(Math.atan2(d,u),l);c.setXYZ(h,u*p,f*(.9+.1*l),d*p)}o.computeVertexNormals()}i.add(o,(c,h)=>{let u=Math.sqrt(Math.max(0,1-c.y*c.y));zd(h,"#F0A04B","#C97A30",Od(.55,1,(1-Math.cos(Math.atan2(c.z,c.x)*8))/2)*u*.9)},0,s,0,null,[t,e,n]);let a=(c,h,u=0)=>{let f=ii(t,e,n,c,h,u),d=c/t,l=h/e,p=Math.sqrt(Math.max(0,1-d*d-l*l)),x=r(Math.atan2(p,d),Math.sqrt(Math.max(0,1-l*l)));return f.x*=x,f.z*=x,f.y+=s,f};for(let c of[-1,1]){let h=a(c*8.33,1,.2);i.add(Gd([[c*1.67,3],[-c*3.33,-1],[c*1.67,-2]],1.4),"#5A3A24",h.x,h.y,h.z,[h.rx,h.ry,0])}{let c=Xr([-9,-7],[0,-13],[9,-7],10).map(([h,u])=>{let f=a(h,u,.3);return[f.x,f.y,f.z]});Xn(i,c,1.2,"#5A3A24",24,5)}return Xn(i,[[0,s+14.6,0],[.6,s+19,0],[3,s+22.5,0],[7,s+24.5,0]],1.7,"#5C8A3A",12,7),i.add(be(7,16,12),"#9F8BD6",26,7,8),i.add(be(6,16,12),"#F7A9C4",-26,6,6),{g:i.mesh(.8),r:.42}},newyear(){let i=je();return i.add(Hr(48,46,60,56,12),"#C9A97A"),i.add(be(1,24,14),"#FFFFFF",0,21,0,null,[26,10,22]),i.add(be(1,24,14),"#FFFFFF",0,37,0,null,[19,8,16]),i.add(be(8,18,12),"#F5A43A",0,51.5,0,null,[1,.92,1]),i.add(wn(.9,.9,2.6,8),"#5C8A3A",0,59.4,0),i.add(be(1,10,8),"#5C8A3A",4.6,60.2,0,[0,0,.45],[5,1.1,2.6]),{g:i.mesh(.85),r:.46}},valentine(){let i=je(),t="#FFFFFF";i.add(gn(48,32,42),"#F497B0",0,16,0),i.add(gn(56,12,50),"#F7A9C4",0,36,0),i.add(gn(5,30.6,43),t,0,15.3,0),i.add(gn(48.8,30.6,5),t,0,15.3,0),i.add(gn(5.4,12.8,50.8),t,0,36,0),i.add(gn(56.8,12.8,5.4),t,0,36,0);for(let e of[-1,1])i.add(be(1,14,10),t,e*7.8,47.4,0,[0,0,e*.42],[7.6,4.6,4]);return i.add(be(2.9,12,8),t,0,44.8,0),{g:i.mesh(.8),r:.44}},sakura(){let i=je(),t="#8B5A3C";i.add(wn(10,7,28,20),"#7EC4E8",0,14,0),i.add(new Sn(10,1.1,8,20),"#7EC4E8",0,28,0,[Math.PI/2,0,0]);let e=[[-26,70,6],[28,68,-4],[2,74,-2],[-8,62,20],[10,60,-20]],n=[[-12,48,3],[12,46,-2],[2,50,-1],[-5,46,9],[6,45,-9]];return e.forEach((r,o)=>Xn(i,[[0,24,0],n[o],r],1.3,t,12,6)),[[-26,70,6],[-16,62,5],[28,68,-4],[16,58,-3],[2,74,-2],[-6,52,2],[10,46,0],[-8,62,20],[-4,50,12],[10,60,-20],[6,49,-11],[-20,52,-6],[20,50,8]].forEach(([r,o,a],c)=>{let h=Math.hypot(r,a),u=h<5?c*1.9:Math.atan2(r,a),f=h<5?-1.2:-.45;i.group(r,o,a,[f,u,c*.7],1,()=>{for(let d=0;d<5;d++){let l=d*Math.PI*2/5+Math.PI/2;i.add(be(3.3,8,6),"#F9C6D3",Math.cos(l)*3.5,Math.sin(l)*3.5,0,null,[1,1,.5])}i.add(be(1.9,8,6),"#E8869E",0,0,.9,null,[1,1,.8])})}),{g:i.mesh(.85),r:.34}},kodomo(){let i=new pe,t=je(),e=-30;t.add(wn(1.7,1.9,92,10),"#8B5A3C",e,46,0),t.add(be(4,14,10),"#F5C843",e,93,0),t.add(wn(5,6.6,3,14),"#8B5A3C",e,1.5,0),i.add(t.mesh(.85));let n=[[76,50,"#2E2A33"],[52,44,"#E8505A"],[28,36,"#5B8FD9"]].map(([s,r,o])=>{let a=je(),c=[[5.4,0],[7.4,2.5],[8,r*.32],[6.8,r*.7],[4.4,r],[6.9,r+8]].map(([u,f])=>new Rt(u,f));a.group(0,0,0,null,[1,1,.62],()=>{a.add(new di(c,18),o,0,0,0,[0,0,-Math.PI/2]),a.add(new Sn(5.4,.9,6,18),"#FFFFFF",0,0,0,[0,Math.PI/2,0])});for(let u of[-1,1])a.add(be(2.7,10,8),"#FFFFFF",8,1.6,u*4.9,null,[1,1,.35]),a.add(be(1.3,8,6),"#2E2A33",8.3,1.6,u*5.6,null,[1,1,.4]);let h=a.mesh(.85,{side:Xe});return h.position.set(e+2,s,0),i.add(h),h});return{g:i,r:.45,tick(s){n.forEach((r,o)=>{r.rotation.y=Math.sin(s*1.5+o*1.3)*.15,r.rotation.z=Math.sin(s*1.1+o*.9)*.05-.05})}}},tanabata(){let i=je(),t="#7CC26A",e=o=>-6*(o/92)**1.6;Xn(i,[1.7,30,62,92].map(o=>[e(o),o,0]),1.7,"#5C8A3A",16,7);let n=(o,a)=>{let c=[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],h=ws(a).sub(ws(o)).length();i.add(be(1,10,6),t,c[0],c[1],c[2],Bd(o,a,Hy),[h/2,2.1,2.1])},s=["#F0728E","#F5C843","#7EC4E8","#B8A6EC","#7CC26A","#F0A04B"];[[22,26,6],[52,22,-5],[18,48,-7],[58,46,7],[26,70,3],[56,70,-4]].forEach(([o,a,c],h)=>{let u=o-40,f=98-a,d=u<0?-1:1;n([e(f-2),f-2,0],[u,f,c]),i.add(gn(6,14,.7),s[h],u-d*1,f-9.5,c,[0,h*.9-1.6,0]),i.add(wn(.3,.3,3,5),"#B9A79A",u-d*1,f-1.5,c)}),[[5,84,12],[-9,60,-14],[7,40,13],[-5,30,-12],[-11,87,-7],[3,91,3]].forEach(([o,a,c])=>n([e(a-3),a-3,0],[o+e(a),a,c]));let r=i.mesh(.85);return{g:r,r:.3,tick(o){r.rotation.z=Math.sin(o*.9)*.02,r.rotation.x=Math.sin(o*.7+1)*.012}}},summer(){let i=je(),t=32,e=.5;i.add(new Ne(t,22,22,-e,e*2,0,Math.PI),(s,r)=>zd(r,"#3E8A45","#2C6A36",Od(.2,.8,Math.abs(Math.sin(Math.atan2(s.z,-s.x)*9+Math.sin(s.y*.55)*.5)))),0,t,0,[0,0,Math.PI/2]);let n=(s,r)=>{let o=new dn;return o.moveTo(-s,0),o.absarc(0,0,s,Math.PI,Math.PI*2,!1),r>0&&(o.lineTo(r,0),o.absarc(0,0,r,Math.PI*2,Math.PI,!0)),o.closePath(),new Ki(o,18)};for(let s of[1,-1]){let r=new C(0,Math.sin(e),s*Math.cos(e)),o=new C(0,Math.cos(e),-s*Math.sin(e)),a=new C().crossVectors(o,r),c=new Ae().setFromRotationMatrix(new de().makeBasis(a,o,r));i.group(0,t,0,c,1,()=>{i.add(n(t,t-1.4),"#3E8A45"),i.add(n(t-1.4,t-3.2),"#F2EFC9"),i.add(n(t-3.2,0),"#E8505A"),[[-14,8],[0,12],[14,8]].forEach(([h,u])=>i.add(be(1,8,6),"#2E2A33",h,-u,.2,null,[1.6,2.6,.8]))})}return{g:i.mesh(.75),r:.4}},tsukimi(){let i=je(),t="#B9A06A",e="#E7D9B0",n=-13;i.add(wn(5.2,6.4,14,16),"#C9A97A",n,7,0);let s=[[[n,12,0],[n-1.5,30,0],[n-3,48,0]],[[n,12,0],[n-5,45,3],[n-17,66,5]],[[n+1,12,0],[n+7,45,-3],[n+25,62,-4]],[[n,12,1],[n+1,44,8],[n+5,60,18]],[[n,12,-1],[n-3,42,-8],[n-3,58,-16]]],r=[[[n-3,48,0],[n+1,64,0]],[[n-17,66,5],[n-15,52,6]],[[n+25,62,-4],[n+37,61,-5]],[[n+5,60,18],[n+8,47,23]],[[n-3,58,-16],[n-2,45,-21]]];s.forEach(a=>Xn(i,a,1.1,t,12,5)),r.forEach(([a,c])=>{let h=ws(c).sub(ws(a)).length();i.add(be(1,10,8),e,(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2,Bd(a,c),[2.9,h/2+1.5,2.9])});let o=19;return i.add(Hr(22,22,30,30,8),"#C9A97A",o,0,0),[[-6.4,3.7],[6.4,3.7],[0,-7.4]].forEach(([a,c])=>i.add(be(6,14,10),"#FFFFFF",o+a,13.6,c)),i.add(be(6,14,10),"#FFFFFF",o,23,0),{g:i.mesh(.85),r:.44}},momiji(){let i=new pe,t=je(),e=32,n=22,s=26;t.add(new Ne(1,24,10,0,Math.PI*2,0,Math.PI/2),"#E7A05A",0,0,0,null,[e,n,s]);let r=[[20,56,"#E8505A",-20],[34,50,"#F5C843",10],[48,52,"#D9772E",-8],[60,58,"#E8505A",24],[28,62,"#F0A04B",0],[52,63,"#F5C843",-30]],o=f=>s*Math.sqrt(Math.max(0,1-(f/e)**2)),a=-Math.PI/2+.16,c=2.4,h=(f,d,l,p,x)=>{let g=p*Math.PI/180;if(d<7){t.add(Wr(.42),l,f,c,x?-o(f)-1.5:o(f)+3,[a,x?Math.PI:0,x?g:-g]);return}let m=ii(e,n,s,f,d,.5,x);t.add(Wr(.42),l,m.x,m.y,m.z,[m.rx,m.ry,x?g:-g])};r.forEach(([f,d,l,p],x)=>{h(f-40,66-d,l,p,!1),h(40-f+(x%2?3:-3),66-d+x%3*2-1,r[(x+2)%6][2],p,!0)});{let f=ii(e,n,s,-2,21.4,.5);t.add(Wr(.4),"#F5C843",f.x,f.y,f.z,[f.rx,f.ry,2.2])}t.add(Wr(.4),"#F0A04B",-e-2.5,c,5,[a,-Math.PI/2,.5]),t.add(Wr(.4),"#D9772E",e+3,c,-4,[a,Math.PI/2,-.4]),t.group(6,27.5,3,[0,.25,.24],1,()=>{t.add(be(1,18,12),"#9B5C9E",0,0,0,null,[15.5,6.8,6.8]),t.add(be(1,14,10),"#F7D774",12.6,.2,0,null,[3.4,5,5])}),i.add(t.mesh(.85));let u=je();return Xn(u,[[4,40,3],[1.5,45.5,3],[4,51,3]],1,"#BDB5C8",10,5),Xn(u,[[12,42,3],[9.5,47.5,3],[12,53,3]],1,"#BDB5C8",10,5),i.add(u.mesh(1,{transparent:!0,opacity:.7,depthWrite:!1},!1)),{g:i,r:.46}},toshikoshi(){let i=je(),t=n=>34-6*n/26,e=n=>28-5*n/26;i.add(Hr(56,46,68,56,26),"#E8505A");for(let n of[6,16]){for(let s=-t(n)+5;s<t(n)-3;s+=8)for(let r of[-1,1])i.add(gn(4,1.3,.7),"#F7C1C6",s+2,n,r*(e(n)+.12));for(let s=-e(n)+5;s<e(n)-3;s+=8)for(let r of[-1,1])i.add(gn(.7,1.3,4),"#F7C1C6",r*(t(n)+.12),n,s+2)}return i.add(gn(72,7,60),"#C9A97A",0,28.5,0),i.add(wn(11.5,14,7,20),"#E6D2AE",0,35.5,0),[[-7,42.4,2.5],[7,42.4,2.5],[0,42.4,-8.5],[0,50.6,-1]].forEach(([n,s,r])=>{i.add(be(6,16,12),"#F5A031",n,s,r,null,[1,.9,1]),i.add(wn(.9,1.1,1.3,6),"#3E7A30",n+.4,s+5.6,r)}),{g:i.mesh(.85),r:.5}},setsubun(){let i=je(),t=-14,e="#D9B886",n="#8B6A3E",s="#EED19A";i.add(Hr(40,36,34,30,26),e,t,0,0);for(let a of[-1,1])i.add(gn(41.4,2,2),n,t,25.6,a*17.6),i.add(gn(2,2,37.2),n,t+a*19.7,25.6,0);let r=a=>Math.sin(a*12.9898)*43758.5453%1,o=0;return[[4,27.4,8.2],[3,31.8,8],[2,35.8,7.4]].forEach(([a,c,h])=>{for(let u=0;u<a;u++)for(let f=0;f<a;f++)o++,i.add(be(3.6,9,7),s,t+(u-(a-1)/2)*h+r(o)*1.2,c+r(o+50)*.8,(f-(a-1)/2)*h+r(o+99)*1.2,null,[1,.86,1])}),i.group(23,18.2,7,[-.22,-.18,-.17],1,()=>{i.add(be(1,26,16),"#E8505A",0,0,0,null,[16,18,5.5]);for(let u of[-1,1]){i.add(new fi(3.5,11.5,12),"#F5C843",u*9,19,0,[0,0,-u*.3]),Nd(i,16,18,5.5,Xr([u*10,4],[u*6,8],[u*2,4],6),1.15,"#2E2A33",.5),Xn(i,[[u*14,12,-1],[u*16.6,19.5,-1.5],[u*12.4,26,-1]],1.5,"#5A3A24",10,6);{let f=ii(16,18,5.5,u*3.6,-9.2,.9);i.add(new fi(1.3,3.2,8),"#FFFFFF",f.x,f.y-1.2,f.z,[Math.PI,0,0])}}Nd(i,16,18,5.5,Xr([-7,-7],[0,-12],[7,-7],8),1.1,"#2E2A33",.5)}),{g:i.mesh(.85),r:.46}},hina(){let i=je(),t="#2E2A33",e="#FBF3EA",n="#F5C843";i.add(Hr(68,38,76,44,14),"#E8505A"),i.add(gn(69.8,1.6,39.8),n,0,12.2,0);let s=(r,o,a,c)=>{let h=f=>14-6*(f-14)/26;i.add(wn(8,14,26,20),o,r,27,0),i.add(be(1,16,8),o,r,40,0,null,[8,2.4,8]);for(let f of[-1,1]){let d=[[f*6,39.6],[f*3,27],[0,14.6]].map(([l,p])=>{let x=h(p)+.3;return[r+l,p,Math.sqrt(Math.max(0,x*x-l*l))]});Xn(i,d,.8,a,10,5)}c&&i.add(wn(11.3,12,3,20,!0),n,r,26,0);let u=49;i.add(be(9,20,14),e,r,u,0),i.add(new Ne(9.5,20,10,0,Math.PI*2,0,c?1.72:1.5),t,r,u,0,[-.55,0,0]),c?(i.add(be(1,12,10),t,r,u-8,-7.4,null,[6.6,11,2.8]),i.add(new fi(4.6,6.4,6),n,r,u+11.2,-.6)):i.add(wn(2.5,3,9,10),t,r,u+12.4,-1.4);{let f=Xr([-2.9,-3.3],[0,-5.6],[2.9,-3.3],6).map(([d,l])=>{let p=ii(9,9,9,d,l,.25);return[r+p.x,u+p.y,p.z]});Xn(i,f,.55,"#3A2A33",10,5)}for(let f of[-1,1]){let d=ii(9,9,9,f*4.4,-2.6,.05);i.add(be(1,8,6),"#FF9DB2",r+d.x,u+d.y,d.z,[d.rx,d.ry,0],[2,2,.5]);let l=ii(9,9,9,f*3.1,.2,.1);i.add(be(1,8,6),"#3A2A33",r+l.x,u+l.y,l.z,[l.rx,l.ry,0],[.9,.9,.45])}};return s(-16,"#2E3A6E","#5B6FB0",!1),s(16,"#E8505A","#F7C1C6",!0),{g:i.mesh(.85),r:.5}}},hh={tsuyu(){let i=je(),t=-24;i.add(wn(.5,.5,14,5),"#9AA3B5",0,-7,0),i.add(be(11,20,14),"#FFFFFF",0,t,0);let e=[[0,-52],[15.5,-52.6],[15.2,-51],[12.4,-44],[9,-37],[6.4,-32.5],[4.5,-31]].map(([s,r])=>new Rt(s,r));i.add(new di(e,20),"#FFFFFF"),i.add(new Sn(7.6,1.3,8,18),"#F0728E",0,-34.2,0,[Math.PI/2,0,0]);for(let s of[-1,1]){let r=ii(11,11,11,s*4,1,.1);i.add(be(1,8,6),"#3A3147",r.x,t+r.y,r.z,[r.rx,r.ry,0],[1.4,1.4,.6])}{let s=Xr([-3,-3],[0,-5.4],[3,-3],6).map(([r,o])=>{let a=ii(11,11,11,r,o,.3);return[a.x,t+a.y,a.z]});Xn(i,s,.7,"#3A3147",10,5)}let n=i.mesh(.9,{side:Xe},!1);return{g:n,tick(s){n.rotation.z=Math.sin(s*1.7)*.09,n.rotation.x=Math.sin(s*1.1+.8)*.04}}},summer(){let i=new pe,t=je(),e=je(),n=je();t.add(wn(.45,.45,14,5),"#9AA3B5",0,-7,0),t.add(new Sn(12,.7,6,24),"#6FA8C2",0,-26,0,[Math.PI/2,0,0]),t.add(wn(.3,.3,12,5),"#9AA3B5",0,-27,0),t.add(be(1.6,10,8),"#C9A44C",0,-29,0),[-.9,0,.9].forEach((r,o)=>{let a=ii(12,12,12,Math.sin(r)*8,4.5+(o===1?1.4:0),.15);t.add(be(1,8,6),"#F0728E",a.x,-26+a.y,a.z,[a.rx,a.ry,0],[2,1.5,.5])}),i.add(t.mesh(.8,null,!1)),e.add(new Ne(12,24,12,0,Math.PI*2,0,Math.PI/2),"#CDEEF7",0,-26,0),i.add(e.mesh(.25,{transparent:!0,opacity:.72,side:Xe,depthWrite:!1},!1)),n.add(wn(.3,.3,4,5),"#9AA3B5",0,-2,0),n.add(gn(10,20,.5),"#FFF3C9",0,-14,0),n.add(gn(10.6,1,.6),"#C9A44C",0,-4.2,0),n.add(gn(10.6,1,.6),"#C9A44C",0,-23.8,0);let s=n.mesh(.9,{side:Xe},!1);return s.position.y=-32,i.add(s),{g:i,tick(r){i.rotation.z=Math.sin(r*2.1)*.07,s.rotation.z=Math.sin(r*2.1-.9)*.22,s.rotation.y=Math.sin(r*.8)*.5}}}},hv={item:Object.keys(lh).concat("christmas"),hang:Object.keys(hh)};function Hd(i,t,e){let n={solid:0,item:null,board:null,hang:null,strings:[],u:0,v:0,n:6,key:"",tick:null,hangTick:null,kind:""},s=new pe;i.add(s);function r(){for(let c of n.strings)ni(c);n.strings=[],ni(n.item),n.item=null,n.board=null,ni(n.hang),n.hang=null,n.solid=0,n.tick=null,n.hangTick=null,n.kind=""}function o(){let c=new pe,h=je(),u=je();h.add(new qe(.08,.1,.24,12),"#8B5A3C",0,.12,0),[[.5,.62,.2],[.4,.56,.56],[.29,.5,.9]].forEach(([l,p,x],g)=>h.add(new fi(l,p,24),g%2?"#347A3C":"#3E8A45",0,x+p/2,0)),c.add(h.mesh(.9));let f=fe(c,new Ii(kd(.12),{depth:.03,bevelEnabled:!1}),zt("#F5C843",.5,{emissive:"#F5C843",emissiveIntensity:.25}),0,1.47,-.015,!1);f.name="star";let d=["#E8505A","#F5C843","#7EC4E8","#FFFFFF"];return[[.3,.42,.5],[-.34,.5,2.2],[.1,.5,3.9],[.27,.8,1.3],[-.24,.82,3.2],[.02,.86,5.2],[.16,1.12,2.6],[-.15,1.14,.4]].forEach(([l,p,x],g)=>{let m=Math.abs(l)+.02;u.add(new Ne(.052,12,8),d[g%4],Math.cos(x)*m,p,Math.sin(x)*m)}),c.add(u.mesh(.45,null,!1)),c}function a(){if(!n.item||n.board)return;let c=[n.v,n.u,n.n-n.v,n.n-n.u];n.item.rotation.y=[0,Math.PI/2,Math.PI,-Math.PI/2][c.indexOf(Math.min(c[0],c[1],c[2],c[3]))]}return n.set=(c,h,u,f)=>{if(r(),n.n=u,!!c){if(c.garland&&c.garland[0]){let[d,l]=c.garland,p=zy(d);p&&h.forEach(x=>{let g=new pe;g.position.z=.02,x.g.add(g),n.strings.push(g);let m=u*.05,M=u*.95,S=f-.1,y=.1+u*.03,I=new or(new C(m,S,.02),new C((m+M)/2,S-y*2,.02),new C(M,S,.02)),T=fe(g,new pi(I,24,.008,5),zt("#B9A79A",.9),0,0,0,!1);T.receiveShadow=!1;let b=l.map(w=>zt(w,.8,{side:Xe}));for(let w=1;w<11;w++){let _=I.getPoint(w/11),v=fe(g,p,b[w%b.length],_.x,_.y,d==="ball"?.06:.03,!1);if(v.receiveShadow=!1,d==="flower"){let E=fe(g,new Wn(.032,12),zt("#F5C04A",.8),_.x,_.y-.09,.034,!1);E.receiveShadow=!1}}g.traverse(w=>{w.castShadow=!1})})}if(c.item){let d=n.item=new pe;s.add(d);let l=null;if(c.id==="christmas")d.add(o()),n.solid=.5,n.kind="solid";else{if(Object.prototype.hasOwnProperty.call(lh,c.id))try{l=lh[c.id]()}catch{l=null}if(l){let p=new pe;p.scale.setScalar(Oy),p.add(l.g),d.add(p),n.solid=l.r||.42,n.tick=l.tick||null,n.kind="solid"}else{let p=ch(c.item),x=p?1.05*p[2]/p[1]*1.08:1.2,g=n.board=Ud(c.item,x,t,e);g&&(g.position.y=x/2-x*.04,d.add(g));let m=fe(d,new Wn(.42,24),new Ln({color:"#3A283C",transparent:!0,opacity:.16,depthWrite:!1}),0,.012,0,!1);m.rotation.x=-Math.PI/2,m.receiveShadow=!1,n.solid=.42,n.kind="board"}}d.position.set(n.u,0,n.v),a()}if(c.hang&&h[0]){let d=n.hang=new pe;h[0].g.add(d);let l=null;if(Object.prototype.hasOwnProperty.call(hh,c.id))try{l=hh[c.id]()}catch{l=null}if(l){d.position.set(h[0].at(u/2-1.25),f-.46-(n.strings.length?.16:0),.2);let x=new pe;x.scale.setScalar(ky[c.id]||.42/80),x.add(l.g),d.add(x);let g=fe(d,new qe(.012,.012,.2,6),zt("#B9A79A",.9),0,0,-.2/2,!1);g.rotation.x=Math.PI/2,g.receiveShadow=!1,g.name="peg",n.hangTick=l.tick||null}else{let p=ch(c.hang),x=p?.42*p[2]/p[1]:.63,g=Ud(c.hang,x,t,e);d.position.set(h[0].at(u/2-1.25),f-.46,.06),g&&(g.position.y=-x/2,d.add(g),n.hangTick=m=>{d.rotation.z=Math.sin(m*2.1)*.1})}}e()}},n.place=(c,h)=>{n.u=c,n.v=h,n.item&&(n.item.position.set(c,0,h),a())},n.update=(c,h,u,f)=>{if(n.board&&n.item){let d=Math.atan2(u.position.x-n.item.position.x,u.position.z-n.item.position.z);Math.abs(d-n.item.rotation.y)>.002&&(n.item.rotation.y=d)}return f||(n.tick&&n.tick(h),n.hangTick&&n.hangTick(h)),!1},n.dispose=()=>{r(),i.remove(s)},n}var qr=new C;function qn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;qr.copy(t),qr[n]=0,qr.normalize();let h=.5*o/(o+a),u=1-qr.angleTo(i)/c;return Math.sign(qr[e])===1?u*h:a/(o+a)+h+h*(1-u)}var va=class extends Un{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,l=u.length/6,p=new C,x=.5/s;for(let g=0,m=0;g<u.length;g+=3,m+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/l)){case 0:p.set(1,0,0),d[m+0]=qn(p,c,"z","y",r,n),d[m+1]=1-qn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),d[m+0]=1-qn(p,c,"z","y",r,n),d[m+1]=1-qn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),d[m+0]=1-qn(p,c,"x","z",r,t),d[m+1]=qn(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),d[m+0]=1-qn(p,c,"x","z",r,t),d[m+1]=1-qn(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),d[m+0]=1-qn(p,c,"x","y",r,t),d[m+1]=1-qn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),d[m+0]=qn(p,c,"x","y",r,t),d[m+1]=1-qn(p,c,"y","x",r,e);break}}};var Bn=(i,t,e,n,s,r,o,a,c=.04)=>fe(i,new va(e,n,s,3,Math.min(c,e/2-.001,n/2-.001,s/2-.001)),t,r,o,a),tn=(i,t,e,n,s,r,o=1,a=1,c=1,h=18)=>{let u=fe(i,new Ne(e,h,Math.max(8,h*.7|0)),t,n,s,r);return u.scale.set(o,a,c),u},Rn=(i,t,e,n,s,r,o,a,c=24)=>fe(i,new qe(e,n,s,c),t,r,o,a),uh={bear(i){let t=zt("#C98A5C",.95),e=zt("#F0D2B0",.95),n=zt("#3A2F3A",.5),s=zt("#F0728E",.7);tn(i,t,.2,0,.225,0,1,1.05,.9),tn(i,e,.12,0,.21,.12,1,1,.5);for(let r of[-1,1])tn(i,t,.085,r*.11,.07,.1,1,.8,1.3),tn(i,t,.07,r*.19,.25,.03,.9,1.35,.9),tn(i,t,.062,r*.12,.62,-.01,1,1,.7),tn(i,e,.035,r*.12,.62,.03,1,1,.5,12),tn(i,n,.02,r*.06,.51,.145,1,1,1,10),tn(i,s,.045,r*.055,.355,.16,1.2,.8,.6,12);tn(i,t,.16,0,.48,0),tn(i,e,.07,0,.45,.13,1.1,.85,.7),tn(i,n,.026,0,.475,.19,1.2,.9,1,10),tn(i,s,.025,0,.355,.175,1,1,1,10)},toybox(i){let t=zt("#F5C562",.85),e=zt("#F8D584",.85),n=zt("#E0A63C",.85),s=zt("#6FABE3",.6),r=zt("#FFFFFF",.7),o=zt("#FFF6E6",.8);Bn(i,t,.76,.44,.54,0,.22,0,.05),Bn(i,e,.8,.09,.58,0,.45,0,.035);let a=new pe;a.position.set(0,.2,.272),i.add(a);let c=(f,d,l)=>{let p=fe(a,new qe(f,f,.012,20),n,d,l,0,!1);p.rotation.x=Math.PI/2,p.scale.z=.86};c(.07,0,-.02);for(let[f,d]of[[-.08,.07],[-.03,.1],[.03,.1],[.08,.07]])c(.028,f,d);tn(i,s,.13,-.16,.55,-.06);for(let f of[-1,1]){let d=fe(i,new Sn(.13,.012,8,32),r,-.16,.55,-.06,!1);d.rotation.y=f*.45}let h=new pe;h.position.set(.15,.58,.04),h.rotation.set(.2,.3,-.65),i.add(h);let u=fe(h,new qe(.04,.04,.26,14),o,0,0,0);u.rotation.z=Math.PI/2;for(let f of[-.14,.14])for(let d of[-.035,.035])tn(h,o,.045,f,0,d,1,1,1,12)},table(i){let t=zt("#F0C997",.75),e=zt("#E0B07A",.8),n=zt("#8A5A3B",.8),s=zt("#FFFFFF",.5),r=zt("#A6E0D2",.45),o=zt("#3F8A57",.8),a=zt("#F0728E",.7);Rn(i,n,.19,.21,.035,0,.018,0,28),Rn(i,n,.045,.045,.46,0,.26,0,14),Rn(i,e,.4,.4,.04,0,.49,0,40),Rn(i,t,.41,.41,.035,0,.528,0,40),Rn(i,s,.065,.055,.11,-.16,.6,.02,20);let c=fe(i,new Sn(.035,.012,8,16,Math.PI),s,-.225,.6,.02,!1);c.rotation.z=Math.PI/2,Rn(i,r,.055,.065,.15,.14,.62,-.06,20),Rn(i,o,.008,.008,.16,.14,.76,-.06,6),tn(i,a,.05,.14,.85,-.06,1,1,1,14)},shelf(i){let t=zt("#E0B07A",.8),e=zt("#B98552",.9),n=1.15,s=1,r=.42;Ge(i,e,s-.06,n-.06,.04,0,n/2,-r/2+.03);for(let h of[-1,1])Bn(i,t,.06,n,r,h*(s/2-.03),n/2,0,.02);for(let h of[.03,n/2,n-.03])Bn(i,t,s,.06,r,0,h,0,.02);let o=[["#F0728E",.09,.42],["#6FABE3",.08,.48],["#7CC28F",.1,.38],["#F5C562",.07,.45]],a=-.4;for(let[h,u,f]of o)Ge(i,zt(h,.8),u,f,.3,a+u/2,n/2+.03+f/2,-.02),a+=u+.01;let c=Ge(i,zt("#B8A6EC",.8),.08,.4,.3,a+.1,n/2+.03+.19,-.02);c.rotation.z=-.32,Rn(i,zt("#F1A889",.85),.07,.055,.1,.36,n/2+.08,0,16);for(let h of[-1,1]){let u=tn(i,zt("#7CC28F",.85),.06,.36+h*.03,n/2+.19,0,.6,1.4,.5,12);u.rotation.z=-h*.4}Ge(i,zt("#F3D9A4",.85),.34,.26,.3,-.24,.06+.13,0),tn(i,zt("#F0728E",.7),.1,.25,.06+.1,.02)},tower(i){let t=zt("#E9CFA0",1),e=zt("#C9B3E8",.95),n=zt("#6E5A92",.9),s=zt("#F0728E",.8),r=zt("#8C7A86",.7);Bn(i,e,.9,.1,.9,0,.05,0,.04),Rn(i,t,.07,.07,1.36,-.22,.78,-.15,16),Rn(i,t,.07,.07,.72,.2,.46,.15,16),Bn(i,e,.5,.42,.5,.2,1.03,.15,.06),fe(i,new Wn(.12,28),n,.2,1.01,.402,!1).rotation.set(0,0,0),Bn(i,e,.52,.08,.52,-.22,1.5,-.15,.035),Rn(i,r,.006,.006,.3,-.44,1.33,.05,6),tn(i,s,.06,-.44,1.17,.05,1,1,1,14)},sofa(i){let t=zt("#F2A7A0",.95),e=zt("#F6BDB6",.95),n=zt("#8A5A3B",.8),s=zt("#FFF3D6",.95);for(let o of[-.66,.66])for(let a of[-.26,.26])Rn(i,n,.035,.03,.17,o,.085,a,12);Bn(i,t,1.5,.24,.74,0,.29,0,.06);for(let o of[-1,1])Bn(i,e,.66,.13,.6,o*.34,.47,.05,.06);Bn(i,t,1.5,.6,.22,0,.66,-.27,.09);for(let o of[-1,1])Bn(i,t,.22,.52,.78,o*.78,.43,0,.09);Bn(i,s,.3,.27,.09,-.38,.67,-.12,.05).rotation.set(-.25,0,-.14)},house(i){let t=zt("#B8D9F2",.85),e=zt("#9CC5E8",.85),n=zt("#3F5C80",.9),s=zt("#F3B9C6",.95),r=zt("#F5C562",.6);Bn(i,e,1.08,.08,.98,0,.04,0,.035);let o=(h,u)=>{let f=new dn,d=h/2;return f.moveTo(-d,0),f.absarc(0,u-d,d,Math.PI,0,!0),f.lineTo(d,0),f},a=new Ii(o(1,.92),{depth:.86,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:28});a.translate(0,0,-.43),fe(i,a,t,0,.08,0);let c=fe(i,new Ki(o(.42,.5),20),n,0,.085,.462,!1);c.position.z=.462,tn(i,s,.2,0,.1,.36,1,.22,.55),tn(i,r,.065,0,1.06,0,1,1,1,14)},bigplant(i){let t=zt("#EDE3D6",.85),e=zt("#E2D5C4",.85),n=zt("#7A5A44",1),s=zt("#5DAE74",.8),r=zt("#3F8A57",.8);Rn(i,t,.24,.18,.46,0,.23,0,28),Rn(i,e,.27,.27,.07,0,.46,0,28),fe(i,new qe(.22,.22,.02,24),n,0,.49,0,!1),[[0,.05,1.1,.3],[1.3,.45,.9,.32],[2.6,.4,.95,.3],[3.9,.5,.85,.3],[5.1,.35,1,.32]].forEach(([o,a,c,h],u)=>{let f=new pe;f.position.y=.48,f.rotation.y=o,i.add(f);let d=new pe;d.rotation.z=-a,f.add(d),fe(d,new Ne(.5,16,12),u%2?r:s,0,c/2,0).scale.set(h,c,.1)})}};function Wd(i){let t=Object.prototype.hasOwnProperty.call(uh,i)?uh[i]:null;if(!t)return null;let e=new pe;return e.userData.id=i,t(e),e}var gv=Object.keys(uh);var ts=3.35,dh=.14,Ce=.16,es={morning:{hemi:["#fff3e8","#f1e2d2",2.15],sun:["#ffd9b4",1.9,[.9,.62,.5]],fill:.45,lamp:0,glow:0},day:{hemi:["#ffffff","#f3ebdf",2.3],sun:["#fff6e6",1.9,[.5,.9,.75]],fill:.5,lamp:0,glow:0},evening:{hemi:["#ffd9bd","#d9a384",1.55],sun:["#ff9d5e",2.3,[-.95,.5,.5]],fill:.35,lamp:2.5,glow:.35},night:{hemi:["#98a4ea","#3a4078",1.4],sun:["#9db2ff",.7,[-.6,.9,.45]],fill:.15,lamp:13,glow:1}},Xd={morning:["#FFC4A3","#CFE9FF"],day:["#9ED2F4","#DDF2FF"],evening:["#F3906A","#F9D29C"],night:["#141A3A","#323A74"]};function Xy(i,t){let e=i.pc,n=(s,r,o)=>Ss(s,r,a=>{a.fillStyle=i.base,a.fillRect(0,0,s,r),a.fillStyle=e,o(a)},t);switch(i.pat){case"stripe":return n(.5,.5,s=>s.fillRect(.15,0,.2,.5));case"check":return n(1,1,s=>{s.fillRect(0,0,.5,1),s.fillRect(0,0,1,.5)});case"wood":return n(.7,.5,s=>s.fillRect(0,0,.035,.5));case"star":return n(1,1,s=>{for(let[r,o,a]of[[.25,.25,.05],[.75,.7,.034]]){s.beginPath();for(let c=0;c<10;c++){let h=c*Math.PI/5-Math.PI/2,u=c%2?a*.45:a;s.lineTo(r+Math.cos(h)*u,o+Math.sin(h)*u)}s.fill()}for(let[r,o]of[[.6,.2],[.2,.78]])s.beginPath(),s.arc(r,o,.018,0,7),s.fill()});case"heart":return n(.8,.8,s=>{for(let[r,o]of[[.22,.22],[.62,.62]])s.save(),s.translate(r,o),s.scale(.62,.62),s.beginPath(),s.moveTo(0,.1),s.bezierCurveTo(-.15,0,-.19,-.09,-.12,-.14),s.bezierCurveTo(-.07,-.175,-.02,-.14,0,-.1),s.bezierCurveTo(.02,-.14,.07,-.175,.12,-.14),s.bezierCurveTo(.19,-.09,.15,0,0,.1),s.fill(),s.restore()})}return n(.5,.5,s=>{s.beginPath(),s.arc(.25,.25,.06,0,7),s.fill()})}function qy(i,t){let e="rgba(120,80,40,.16)";return i.pat==="tile"?Ss(1,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,1,1),n.fillStyle=i.c2,n.fillRect(0,0,.5,.5),n.fillRect(.5,.5,.5,.5)},t):i.pat==="tatami"?Ss(2,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,2,1),n.fillStyle="rgba(90,110,50,.12)";for(let s of[.25,.5,.75])n.fillRect(0,s-.01,2,.02);n.fillStyle="rgba(90,110,50,.4)",n.fillRect(0,0,2,.023),n.fillRect(0,.977,2,.023),n.fillRect(0,0,.023,1),n.fillRect(1.977,0,.023,1)},t):i.pat==="plain"?Ss(.5,.5,n=>{n.fillStyle=i.c1,n.fillRect(0,0,.5,.5),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(.25,.25,.028,0,7),n.fill()},t):Ss(3,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,3,1),n.fillStyle=i.c2,n.globalAlpha=.28,n.fillRect(0,.5,1,.5),n.fillRect(1,0,2,.5),n.globalAlpha=1,n.fillStyle=e,n.fillRect(0,0,3,.018),n.fillRect(0,.982,3,.018),n.fillRect(0,.482,3,.036),n.fillRect(.982,0,.036,.5),n.fillRect(2.482,.5,.036,.5)},t)}function Yy(i,t){return Ss(2,2,e=>{if(i.stripe){e.fillStyle=i.stripe[1],e.fillRect(0,0,2,2),e.fillStyle=i.stripe[0];for(let s=0;s<2;s+=.25)e.fillRect(s,0,.15,2);return}let n=i.id==="tricolore"?[[1,"#1F4FA3"],[.86,"#D9272E"],[.76,"#FFFFFF"],[.68,"#1F4FA3"]]:[[1,i.rings[2]],[.63,i.rings[1]],[.58,i.rings[0]]];for(let[s,r]of n)e.fillStyle=r,e.beginPath(),e.arc(1,1,s,0,7),e.fill()},t)}function qd(i,t){let e=new da("#ffffff","#e9dccb",2),n=new kr("#fff6e6",2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-4e-4,n.shadow.normalBias=.03;let s=new kr("#ffffff",.6),r=new pa("#ffd08a",0,11,1.6);i.add(e,n,n.target,s,s.target,r);let o=256,a=292,c=document.createElement("canvas");c.width=o,c.height=a;let h=document.createElement("canvas");h.width=o,h.height=a;let u=document.createElement("canvas");u.width=o,u.height=a;let f=new Ri(c);f.colorSpace=Je;let d=new Set([f]),l={n:5,tod:"day",room:null,shell:null,items:null,oki:null,okiIt:{},walls:[],posts:[],clock:null,lampShade:null,food:null,viewImg:null,weather:null,wAcc:0,frame:null,spots:{},obstacles:[],bed:{u:3.5,v:1.1,r:.9},season:null,dirty:!0,keys:{},lights:{hemi:e,sun:n,fill:s,lampLight:r}},p=l.season=Hd(i,t,()=>{l.dirty=!0});function x(){let b=h.getContext("2d"),w=Xd[l.tod]||Xd.day,_=b.createLinearGradient(0,0,0,a),v=l.tod==="night";_.addColorStop(0,w[0]),_.addColorStop(1,w[1]),b.globalAlpha=1,b.fillStyle=_,b.fillRect(0,0,o,a);let E=(P,F,U,V,D)=>{b.globalAlpha=D,b.fillStyle=V,b.beginPath(),b.arc(P,F,U,0,7),b.fill(),b.globalAlpha=1};if(v){for(let P=0;P<26;P++)E((P*97+31)%o,(P*61+17)%(a*.8),P%3?1.6:2.3,"#FFFFFF",.8);E(198,62,30,"#F6F0C8",1),b.fillStyle=w[0],b.beginPath(),b.arc(184,55,28,0,7),b.fill()}else E(198,62,44,"#FFE6A1",.35),E(198,62,34,"#FFE6A1",1);if(b.globalAlpha=v?.15:.9,b.fillStyle="#FFFFFF",b.beginPath(),b.ellipse(84,190,50,19,0,0,7),b.fill(),b.beginPath(),b.ellipse(80,176,26,22,0,0,7),b.fill(),b.globalAlpha=1,l.viewImg){let P=Math.max(o/100,a/128),F=100*P,U=128*P;if(v){let V=u.getContext("2d");V.globalCompositeOperation="source-over",V.clearRect(0,0,o,a),V.drawImage(l.viewImg,(o-F)/2,a-U,F,U),V.globalCompositeOperation="source-atop",V.fillStyle="rgba(8,10,30,.5)",V.fillRect(0,0,o,a),b.drawImage(u,0,0)}else b.drawImage(l.viewImg,(o-F)/2,a-U,F,U)}g(0,0)}function g(b){let w=c.getContext("2d");w.globalAlpha=1,w.drawImage(h,0,0);let _=l.weather;if(!_){f.needsUpdate=!0;return}if(_==="rain"){w.strokeStyle="rgba(255,255,255,.55)",w.lineWidth=2,w.beginPath();for(let v=0;v<26;v++){let E=v*53%(o+60)-30,P=(v*89+b*520)%(a+60)-30;w.moveTo(E,P),w.lineTo(E-7,P+26)}w.stroke()}else{let v=_==="snow"?["#FFFFFF","#FFFFFF"]:_==="petals"?["#F9C6D3","#F4B4C6"]:["#E8705A","#F0A04B"],E=_==="snow"?26:_==="petals"?16:20;for(let P=0;P<22;P++){let F=(P*71+23)%o+Math.sin(b*.9+P)*(_==="snow"?5:9),U=(P*131%a+b*E*(1+P%3*.25))%(a+16)-8;w.fillStyle=v[P%2],w.beginPath(),_==="snow"?w.arc(F,U,P%2?3:4,0,7):w.ellipse(F,U,6.5,4.2,b*.8+P,0,7),w.fill()}}f.needsUpdate=!0}function m(b){ni(l.shell,d);let w=l.shell=new pe;i.add(w);let _=l.n,v=zt("#FFFFFF",.8),E=zt("#F3EDE4",.9),P=qy(b.floor,t);P.repeat.set(_/P.userData.size[0],_/P.userData.size[1]);let F=fe(w,new ui(_,_),zt("#ffffff",.92,{map:P}),_/2,0,_/2,!1);F.rotation.x=-Math.PI/2;let U=new bt(b.floor.c2).lerp(new bt("#6A4A34"),.28);Ge(w,zt(U,.95),_+Ce*2,dh,_+Ce*2,_/2,-dh/2-.002,_/2,!1);let V=Xy(b.wall,t);V.repeat.set(_/V.userData.size[0],ts/V.userData.size[1]);let D=zt("#ffffff",.95,{map:V}),G=[{id:"A",pos:[0,0,_],ry:Math.PI/2,at:Y=>_-Y},{id:"B",pos:[0,0,0],ry:0,at:Y=>Y},{id:"C",pos:[_,0,0],ry:-Math.PI/2,at:Y=>Y},{id:"D",pos:[_,0,_],ry:Math.PI,at:Y=>_-Y}],O=l.walls;l.walls=G.map((Y,ct)=>{let vt=new pe;return vt.position.set(...Y.pos),vt.rotation.y=Y.ry,w.add(vt),fe(vt,new Un(_,ts,Ce),[E,E,E,E,D,E],_/2,ts/2,-Ce/2,!1),Ge(vt,v,_,.1,Ce+.06,_/2,ts+.05,-Ce/2,!1),Ge(vt,v,_,.17,.035,_/2,.085,.018,!1),{id:Y.id,g:vt,at:Y.at,k:O[ct]?O[ct].k:1,show:!0}});let[tt,J,ht,It]=l.walls;{let Y=new pe;Y.position.set(tt.at(_/2),1.7,0),tt.g.add(Y),Ge(Y,v,2.04,1.78,.07,0,0,.035),fe(Y,new ui(1.78,1.52),new Ln({map:f,toneMapped:!1}),0,0,.074,!1),Ge(Y,v,.07,1.52,.03,0,0,.08,!1),Ge(Y,v,1.78,.07,.03,0,0,.08,!1),Ge(Y,E,2.24,.1,.22,0,-.94,.11)}{let Y=new pe;Y.position.set(J.at(_*.26),2.2,.03),J.g.add(Y);let ct=fe(Y,new qe(.36,.36,.05,40),zt("#FFFFFF",.7),0,0,0);ct.rotation.x=Math.PI/2,fe(Y,new Sn(.36,.042,10,48),zt("#F2B8C6",.7),0,0,.01);let vt=zt("#3A3147",.6),pt=new pe,Bt=new pe;pt.position.z=Bt.position.z=.034,Y.add(pt,Bt),Ge(pt,vt,.046,.18,.016,0,.08,0,!1),Ge(Bt,vt,.032,.27,.016,0,.125,.006,!1),fe(Y,new Ne(.03,12,8),zt("#EC6C8A",.6),0,0,.04,!1),l.clock={hour:pt,min:Bt}}{let Y=new pe;Y.position.set(J.at(_*.58),1.72,0),Y.rotation.z=-.07,J.g.add(Y),Ge(Y,v,.95,.95,.06,0,0,.03);let ct=zt("#ffffff",.9);fe(Y,new ui(.78,.78),ct,0,0,.064,!1),Ge(Y,zt("#B9A79A",.8),.02,.2,.02,0,.57,.02,!1),l.frame={g:Y,mat:ct,src:null},Y.visible=!1}{let Y=new pe;Y.position.set(ht.at(Fe(_*.6,1,_-1)),0,0),ht.g.add(Y),Ge(Y,v,1.28,2.5,.05,0,1.25,.025),Ge(Y,zt("#E7C49A",.85),1.1,2.36,.05,0,1.18,.045);let ct=zt("#F2DBB9",.85);Ge(Y,ct,.7,.74,.02,0,1.78,.075,!1),Ge(Y,ct,.7,.8,.02,0,.72,.075,!1),fe(Y,new Ne(.06,14,10),zt("#F2B544",.35,{metalness:.5}),.4,1.22,.1)}{let Y=new pe;Y.position.set(It.at(Fe(_*.58,1.2,_-1.2)),1.55,0),It.g.add(Y),Ge(Y,zt("#FFFFFF",.85),1.6,.07,.36,0,0,.18),[["#EC6C8A",.36],["#6FABE3",.43],["#EFB443",.31]].forEach(([vt,pt],Bt)=>Ge(Y,zt(vt,.8),.12,pt,.25,-.6+Bt*.14,.035+pt/2,.17)),fe(Y,new qe(.11,.085,.18,16),zt("#E08D6D",.85),.42,.125,.18);let ct=zt("#7CC28F",.85);for(let vt of[-1,1]){let pt=fe(Y,new Ne(.12,14,10),ct,.42+vt*.07,.33,.18);pt.scale.set(.7,1.25,.5),pt.rotation.z=-vt*.45}}for(let Y of l.walls)Y.g.traverse(ct=>{ct.castShadow=!1});l.posts=[[0,0,0,1],[_,0,1,2],[_,_,2,3],[0,_,3,0]].map(([Y,ct,vt,pt])=>{let Bt=Ge(w,E,Ce+.03,ts+.1,Ce+.03,Y+(Y?Ce/2:-Ce/2),0,ct+(ct?Ce/2:-Ce/2),!1);return Bt.geometry.translate(0,(ts+.1)/2,0),{m:Bt,a:l.walls[vt],b:l.walls[pt]}});let gt=_*.75+1.6;Object.assign(n.shadow.camera,{left:-gt,right:gt,top:gt,bottom:-gt,near:1,far:60}),n.shadow.camera.updateProjectionMatrix(),n.target.position.set(_/2,0,_/2),s.target.position.set(_/2,1,_/2),l.keys.frame=null,l.keys.season=null}function M(b){ni(l.items,d);let w=l.items=new pe;i.add(w);let _=E=>{let P=new pe;return P.userData.id=E,w.add(P),P},v=l.it={};if(!b.rug.none){let E=v.rug=_("rug"),P=Yy(b.rug,t);P.wrapS=P.wrapT=Ti;let F=fe(E,new Wn(1.9,64),zt("#ffffff",1,{map:P}),0,.014,0,!1);F.rotation.x=-Math.PI/2,fe(E,new qe(1.9,1.9,.012,64,1,!0),zt(b.rug.stripe?b.rug.stripe[0]:b.rug.id==="tricolore"?"#1F4FA3":b.rug.rings[2],1),0,.008,0,!1)}{let E=v.bed=_("bed"),P=b.bed,F=fe(E,new Sn(.62,.25,18,44),zt(P.c,.95),0,.2,0);F.rotation.x=Math.PI/2,F.scale.z=.8;let U=fe(E,new Ne(.64,32,16),zt(P.i,1),0,.14,0,!1);U.scale.y=.26}{let E=v.bowl=_("bowl"),P=[[0,0],[.27,0],[.31,.04],[.37,.26],[.39,.29],[.36,.3],[.33,.27],[.3,.2],[0,.2]].map(U=>new Rt(U[0],U[1]));fe(E,new di(P,36),zt("#6FC3AE",.55));let F=l.food=new pe;E.add(F),[[-.13,.02,"#C98A48"],[-.04,-.1,"#B57638"],[.09,-.08,"#C98A48"],[.15,.05,"#B57638"],[.02,.08,"#D39A5A"],[-.06,.14,"#B57638"]].forEach(([U,V,D])=>{let G=fe(F,new Ne(.085,14,10),zt(D,1),U,.215,V,!1);G.scale.y=.7}),F.visible=!!l.filled}{let E=v.plant=_("plant");fe(E,new qe(.2,.14,.42,24),zt("#F1A889",.85),0,.21,0),fe(E,new qe(.225,.225,.07,24),zt("#E08F70",.85),0,.42,0),fe(E,new qe(.18,.18,.02,20),zt("#7A5A44",1),0,.45,0,!1);let P=zt("#7CC28F",.8),F=zt("#5FAE78",.8);[[0,.08,1.02,.34],[1.2,.5,.78,.3],[2.5,.42,.86,.3],[3.8,.55,.7,.28],[5,.3,.92,.3]].forEach(([U,V,D,G],O)=>{let tt=new pe;tt.position.y=.44,tt.rotation.y=U,E.add(tt);let J=new pe;J.rotation.z=-V,tt.add(J),fe(J,new Ne(.5,14,12),O%2?F:P,0,D/2,0).scale.set(G,D,.12)})}{let E=v.lamp=_("lamp"),P=zt("#8C7A86",.6);fe(E,new qe(.2,.22,.05,24),P,0,.025,0),fe(E,new qe(.025,.025,1.2,10),P,0,.62,0),l.lampShade=zt("#FFF3D6",.9,{emissive:"#FFD890",emissiveIntensity:0,side:Xe}),fe(E,new qe(.11,.25,.44,28,1,!0),l.lampShade,0,1.42,0)}}function S(b){ni(l.oki,d);let w=l.oki=new pe;i.add(w),l.okiIt={};for(let _ of b){let v=Wd(_);v&&(w.add(v),l.okiIt[_]=v)}}function y(b,w){let _=l.n,v=l.it,E={rug:[_/2,_/2],bed:[_-1.5,1.1],bowl:[1,_-1.5],plant:[.5,_-.5],lamp:[_-.5,.5],deco:[_*.4,.55]},P={};for(let F in E){let U=b&&b[F];P[F]=U&&isFinite(U.u)&&isFinite(U.v)?[Fe(U.u,0,_),Fe(U.v,0,_)]:E[F]}l.spots=P;for(let F of["rug","bed","bowl","plant","lamp"])v[F]&&(v[F].position.x=P[F][0],v[F].position.z=P[F][1]);r.position.set(P.lamp[0],1.42,P.lamp[1]),l.bed={u:P.bed[0],v:P.bed[1],r:.9},l.obstacles=[{id:"bowl",u:P.bowl[0],v:P.bowl[1],r:.42},{id:"plant",u:P.plant[0],v:P.plant[1],r:.3},{id:"lamp",u:P.lamp[0],v:P.lamp[1],r:.26}],p.place(P.deco[0],P.deco[1]),p.solid&&l.obstacles.push({id:"deco",u:P.deco[0],v:P.deco[1],r:p.solid});for(let F of w||[]){let U=l.okiIt[F.id];if(!U||!isFinite(F.u)||!isFinite(F.v))continue;let V=Fe(F.u,0,_),D=Fe(F.v,0,_),G=[[V,1,0],[D,0,1],[_-V,-1,0],[_-D,0,-1]].sort((O,tt)=>O[0]-tt[0])[0];U.position.set(V,0,D),U.rotation.y=G[0]<1.6?Math.atan2(G[1],G[2]):Math.atan2(1,1),l.obstacles.push({id:"oki",u:V,v:D,r:Fe(Number(F.r)||.4,.2,1)})}}function I(){let b=es[l.tod]||es.day,w=l.n;e.color.set(b.hemi[0]),e.groundColor.set(b.hemi[1]),e.intensity=b.hemi[2],n.color.set(b.sun[0]),n.intensity=b.sun[1];let _=new C(...b.sun[2]).normalize();n.position.set(w/2,0,w/2).addScaledVector(_,24),s.position.set(w/2,1,w/2).add(new C(-_.x,.5,-_.z).multiplyScalar(10)),s.intensity=b.fill,r.intensity=b.lamp,l.lampShade&&(l.lampShade.emissiveIntensity=b.glow),x()}l.tint=()=>{let b=E=>{let P=new bt(E.hemi[0]),F=new bt(E.hemi[1]),U=new bt(E.sun[0]);return V=>(P[V]+F[V])*.5*E.hemi[2]+U[V]*E.sun[1]*.3},w=b(es[l.tod]||es.day),_=b(es.day),v=E=>Math.min(1,w(E)/_(E));return new bt(v("r"),v("g"),v("b"))},l.set=b=>{l.room=b;let w=Fe(Math.round(b.n)||5,3,12),_=l.keys,v=JSON.stringify,E=v([w,b.wall,b.floor]),P=v([b.rug,b.bed]),F=v([b.view||""]),U=v([w,b.season||null]),V=!1;if(_.shell!==E&&(l.n=w,m(b),_.shell=E,V=!0),(_.items!==P||!l.items)&&(M(b),_.items=P,V=!0),_.view!==F){_.view=F,l.viewImg=null,V=!0;let O=F;b.view&&_a(b.view,tt=>{_.view===O&&(l.viewImg=tt,x(),l.dirty=!0)})}_.season!==U&&(_.season=U,p.set(b.season||null,l.walls,l.n,ts)),l.weather=b.season&&b.season.weather||null;let D=Array.isArray(b.oki)?b.oki.filter(O=>O&&typeof O.id=="string"):[],G=v(D.map(O=>O.id));_.oki!==G&&(S(D.map(O=>O.id)),_.oki=G),y(b.spots,D),b.tod&&b.tod!==l.tod&&(l.tod=b.tod,V=!0),V&&I(),l.setPhoto(b.photo||null),l.dirty=!0},l.setTod=b=>{b&&b!==l.tod&&es[b]&&(l.tod=b,I(),l.dirty=!0)},l.setBowl=b=>{l.filled=!!b,l.food&&(l.food.visible=l.filled),l.dirty=!0},l.setPhoto=b=>{let w=l.frame;if(!w||l.keys.frame===b||(l.keys.frame=b,w.mat.map&&(w.mat.map.dispose(),w.mat.map=null,w.mat.needsUpdate=!0),w.g.visible=!1,!b))return;let _=new Image;_.onload=()=>{if(l.keys.frame!==b||l.frame!==w)return;let v=document.createElement("canvas"),E=Math.min(_.naturalWidth,_.naturalHeight)||1;v.width=v.height=256;try{v.getContext("2d").drawImage(_,(_.naturalWidth-E)/2,(_.naturalHeight-E)/2,E,E,0,0,256,256)}catch{return}let P=new Ri(v);P.colorSpace=Je,w.mat.map=P,w.mat.needsUpdate=!0,w.g.visible=!0,l.dirty=!0},_.onerror=()=>{},_.src=b};let T=-1;return l.update=(b,w,_,v,E)=>{let P=l.n,F=_.position,U=.35,V=!1;l.walls.forEach((O,tt)=>{O.show=tt===0?F.x>U:tt===1?F.z>U:tt===2?F.x<P-U:F.z<P-U;let J=O.show?1:0;Math.abs(O.k-J)>.002?(O.k=E||v?J:_e(O.k,J,ei(b,12)),V=!0):O.k=J,O.g.scale.y=Math.max(.001,O.k),O.g.visible=O.k>.01});for(let O of l.posts){let tt=Math.max(O.a.k,O.b.k);O.m.scale.y=Math.max(.001,tt),O.m.visible=tt>.01}let D=new Date,G=D.getMinutes();if(l.clock&&G!==T){T=G;let O=D.getHours()%12+G/60;l.clock.min.rotation.z=-G/60*Math.PI*2,l.clock.hour.rotation.z=-O/12*Math.PI*2,V=!0}return l.weather&&!v&&(l.wAcc+=b,l.wAcc>.06&&(l.wAcc=0,g(w))),p.update(b,w,_,v)&&(V=!0),l.dirty&&(l.dirty=!1,V=!0),V},l.framePts=()=>{let b=l.n,w=[],_=ts+.12;for(let U of[-Ce,b+Ce])for(let V of[-Ce,b+Ce])w.push(new C(U,-dh,V));let[v,E,P,F]=l.walls;return v&&v.show&&w.push(new C(-Ce,_,-Ce),new C(-Ce,_,b+Ce)),E&&E.show&&w.push(new C(-Ce,_,-Ce),new C(b+Ce,_,-Ce)),P&&P.show&&w.push(new C(b+Ce,_,-Ce),new C(b+Ce,_,b+Ce)),F&&F.show&&w.push(new C(-Ce,_,b+Ce),new C(b+Ce,_,b+Ce)),w},l.dispose=()=>{ni(l.shell,d),ni(l.items,d),ni(l.oki,d),p.dispose(),l.frame&&l.frame.mat.map&&l.frame.mat.map.dispose(),f.dispose(),i.remove(e,n,n.target,s,s.target,r),n.shadow.map&&n.shadow.map.dispose()},l}var Yr=24,Ts=45*Qi,Ma=30*Qi,Yd=6*Qi,Zd=80*Qi,Yn=1.6,Zy=.7;function Kd(i){let t=new un(Yr,1,1,160),e=new un(Yr,1,1,400),n=new C,s=new C,r=new C,o=new C,a=Math.tan(Yr*Qi/2),c={cam:t,az:Ts,el:Ma,z:0,W:1,H:1,cur:{az:Ts,el:Ma,d:30,t:new C(2.5,1.2,2.5),ready:!1},fit:{c:new C,d:30},pad:{x:12,top:16,bottom:22}},h=(d,l,p)=>p.set(Math.sin(d)*Math.cos(l),Math.sin(l),Math.cos(d)*Math.cos(l));c.resize=(d,l)=>{c.W=Math.max(1,d),c.H=Math.max(1,l),t.aspect=c.W/c.H,t.updateProjectionMatrix()},c.orbit=(d,l)=>{c.az+=d,c.el=Fe(c.el+l,Yd,Zd)},c.turn=d=>{let l=Math.round((c.az-Ts)/(Math.PI/2));c.az=Ts+(l+(d>0?1:-1))*Math.PI/2},c.setView=(d,l)=>{d!=null&&(c.az=d),l!=null&&(c.el=Fe(l,Yd,Zd))},c.snap=()=>{c.cur.ready=!1},c.quarter=()=>(Math.round((Ts-c.az)/(Math.PI/2))%4+4)%4,c.setQuarter=d=>{c.az+=ji(Ts-(Math.round(+d||0)%4+4)%4*Math.PI/2,c.az),c.el=Ma};function u(d,l){let p=i.framePts(),x=i.n,g=c.fit.c.set(x/2,3.35*.3,x/2),m=1-2*c.pad.x/c.W,M=1-2*c.pad.top/c.H,S=1-2*c.pad.bottom/c.H;e.aspect=c.W/c.H,e.updateProjectionMatrix(),h(d,l,o);let y=30;for(let I=0;I<3;I++){let T=2,b=300,w=0,_=0,v=0,E=0,P=F=>{e.position.copy(g).addScaledVector(o,F),e.lookAt(g),e.updateMatrixWorld(),w=v=9,_=E=-9;for(let U of p)n.copy(U).project(e),w=Math.min(w,n.x),_=Math.max(_,n.x),v=Math.min(v,n.y),E=Math.max(E,n.y);return w>=-m&&_<=m&&v>=-S&&E<=M};for(let F=0;F<18;F++){let U=(T+b)/2;P(U)?b=U:T=U}y=b,P(y),s.setFromMatrixColumn(e.matrixWorld,0),r.setFromMatrixColumn(e.matrixWorld,1),g.addScaledVector(s,(w+_)/2*y*a*e.aspect).addScaledVector(r,((v+E)/2-(M-S)/2)*y*a)}return c.fit.d=y,c.fit}let f=new C;return c.update=(d,l,p)=>{let x=u(c.az,c.el),g=Math.min(x.d,Yn*1.05/(2*a*(c.W/c.H)*.54)),m=Fe(c.z,0,1),M=c.cur,S=Math.exp(_e(Math.log(x.d),Math.log(g),m));f.copy(x.c).lerp(n.set(l.u,Yn*Zy+(l.y||0),l.v),m);let y=M.ready&&!p?ei(d,9):1,I=M.az+M.el*3+M.d+M.t.x+M.t.y+M.t.z;M.az=_e(M.az,c.az,y),M.el=_e(M.el,c.el,y),M.d=_e(M.d,S,y),M.t.lerp(f,y),M.ready=!0,h(M.az,M.el,o),t.position.copy(M.t).addScaledVector(o,M.d),t.lookAt(M.t),t.updateMatrixWorld();let T=M.az+M.el*3+M.d+M.t.x+M.t.y+M.t.z;return Math.abs(T-I)>1e-4||Math.abs(c.az-M.az)>.001||Math.abs(S-M.d)>.001},c.yawFrom=(d,l)=>Math.atan2(t.position.x-d,t.position.z-l),c.elevFrom=(d,l,p)=>Math.atan2(t.position.y-l,Math.hypot(t.position.x-d,t.position.z-p)),c.project=(d,l,p,x)=>{n.set(d,l,p).applyMatrix4(t.matrixWorldInverse);let g=-n.z;return n.applyMatrix4(t.projectionMatrix),x.x=(n.x+1)/2*c.W,x.y=(1-n.y)/2*c.H,x.z=g,x},c.ppu=d=>c.H/(2*a*Math.max(.5,d)),c.depthOf=(d,l,p)=>-n.set(d,l,p).applyMatrix4(t.matrixWorldInverse).z,c.turned=()=>Math.abs(ji(c.az,Ts))>.05||Math.abs(c.el-Ma)>.05,c}var Wh={};Yh(Wh,{PET_ID_LAYER:()=>Sa,__dbg:()=>Q_,disposePet3D:()=>Ga,makePet3D:()=>Gh,petGain:()=>kh,petIdMaterial:()=>$r,posePet:()=>Ha,rollOffset:()=>Hh,setPetGain:()=>Vh,setPetTint:()=>Oh,setPetView:()=>pf});function $d(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ee,h=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,u),h+=l}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let l=i[d].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+u);u+=i[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Jd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let l=[];for(let x=0;x<o[u].length;++x)l.push(o[u][x][d]);let p=Jd(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Jd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ie(o,e,n),c=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let f=c/e;for(let d=0,l=u.count;d<l;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);a.setComponent(d+f,p,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var ba=Sd.smoothstep,jd="#3A2A3A",Ky=.0085,ph=.42,Jy=.05,mh=.3,Zr=.7,tf=(i,t,e)=>Math.min(e,Math.max(t,i)),$y=i=>tf(i||0,0,1),ef=(()=>{let i=Kr(jd);return`vec3( ${(i[0]/255).toFixed(4)}, ${(i[1]/255).toFixed(4)}, ${(i[2]/255).toFixed(4)} )`})(),Qy=`
#define PET_LIT __LIT__
#define PET_SHADE __SHADE__
#define PET_FILL __FILL__
#define PET_VIEW __VIEW__
varying vec3 vViewPosition;
struct ToonMaterial { vec3 diffuseColor; };
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 lv = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz + vec3( -.2, 0., .9 ) );
	float d = dot( geometryNormal, normalize( mix( directLight.direction, lv, PET_VIEW ) ) );
	float key = smoothstep( .45, .7, max( directLight.color.r, max( directLight.color.g, directLight.color.b ) ) );
	float g = mix( PET_FILL, mix( PET_SHADE, PET_LIT, smoothstep( -.06, .1, d ) ), key );
	reflectedLight.directDiffuse += g * directLight.color * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct RE_Direct_Toon
#define RE_IndirectDiffuse RE_IndirectDiffuse_Toon
uniform vec3 uGain;
`.replace("__LIT__",ph.toFixed(3)).replace("__SHADE__",Jy.toFixed(3)).replace("__FILL__",mh.toFixed(3)).replace("__VIEW__","0.7");var jy=`
{
	float inkK = petInk();
	if ( inkK > 0. ){
		vec3 inkC = pow( max( diffuseColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) );
		inkC = pow( mix( inkC, ${ef}, .5 ), vec3( 2.2 ) );
		outgoingLight = mix( outgoingLight, inkC * uTint, inkK );
	}
}
`,t_=`
{
	vec3 petL = outgoingLight * uGain / max( diffuseColor.rgb, vec3( .003 ) );
	outgoingLight = diffuseColor.rgb * pow( petL, vec3( ${Zr.toFixed(3)} ) );
}
`;var Sa=2;function Kr(i){i=String(i).replace("#",""),i.length===3&&(i=i.split("").map(e=>e+e).join(""));let t=parseInt(i,16);return[t>>16&255,t>>8&255,t&255]}function nf(i,t,e){return"#"+[i,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}function sf(i,t,e){let n=Kr(i),s=Kr(t);return nf(n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e,n[2]+(s[2]-n[2])*e)}function e_(i){let[t,e,n]=Kr(i).map(s=>(s/=255,s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)));return .2126*t+.7152*e+.0722*n}var n_=(i,t)=>sf(i,"#ffffff",t);function i_(i,t,e){let n=i.attributes.normal,s=new C,r=new C;for(let o=0;o<=e;o++){let a=o*(t+1),c=a+t;if(o===0||o===e){for(let h=a;h<=c;h++)n.setXYZ(h,0,o===0?1:-1,0);continue}s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z)}}function s_(i,t,e,n){let s=new Ne(1,i,t),r=s.attributes.position,o=new C,a=new bt,c=n?new Float32Array(r.count*3):null;for(let h=0;h<r.count;h++)if(o.fromBufferAttribute(r,h).normalize(),n&&(n(o.x,o.y,o.z,a),a.toArray(c,h*3)),e){let u=e(o.x,o.y,o.z);r.setXYZ(h,o.x*u,o.y*u,o.z*u)}return n&&s.setAttribute("color",new Ie(c,3)),s}function r_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=Math.sqrt(1-r*r),a=s*n+t+.3*Math.sin(s*7.3+t);e.push([o*Math.cos(a),r,o*Math.sin(a)])}return e}function o_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let o=0;o<i;o++){let a=1-2*(o+.5)/i,c=Math.sqrt(1-a*a),h=o*n+t;e.push([c*Math.cos(h),a,c*Math.sin(h)])}let s=Math.sqrt(4*Math.PI/(.866*i))*.62,r=Math.cos(Math.min(3,s));return(o,a,c)=>{let h=.3;for(let u of e){let f=o*u[0]+a*u[1]+c*u[2];if(f>r){let d=Math.acos(Math.min(1,f))/s,l=1-d*d;l>h&&(h=l)}}return Math.sqrt(h)}}function a_(i){let t=i?54:73,e=Math.PI*(3-Math.sqrt(5)),n=[];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*e+.13*Math.sin(r*5.1),h=new C(a*Math.cos(c),o,a*Math.sin(c)),u=new C(-Math.sin(c),0,Math.cos(c));n.push({center:h,east:u,north:new C().crossVectors(u,h),phase:r*e})}let s=new C;return(r,o,a)=>{s.set(r,o,a);let c=0,h=0;for(let{center:u,east:f,north:d,phase:l}of n){let p=1-s.dot(u);if(p>=.12)continue;c+=Math.exp(-p*(i?70:89));let x=Math.atan2(s.dot(d),s.dot(f))+l,g=Math.sqrt(2*p)-(.123+.036*Math.cos(x));h=Math.max(h,Math.exp(-g*g/.0017)*(.5+.5*Math.sin(x)))}return{r:1+.088*c-.021*h,v:.93+.07*Math.min(1,c)-.07*h}}}function c_(i,t,e,n,s,r,o=.18){let a=(i-e)/s,c=(t-n)/r;return 1-ba(a*a+c*c,1-o,1+o)}function l_(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,h=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)),u=i-e-o*h,f=t-n-a*h;return Math.sqrt(u*u+f*f)}function rf(i,t,e,n,s){let r=new En(e.map(a=>new C(...a))),o=new Le(new pi(r,8,n,5,!1),s);return t.add(o),o}function h_(i,t,e,n,s){rf(i,t,e,n,s);for(let r of[e[0],e[e.length-1]])i.dot(t,s,r[0],r[1],r[2],n,n,n)}function u_(i,t,e){let n=i.geometry=i.geometry.clone(),s=n.attributes.position,r=n.attributes.normal,o=i.position,a=i.scale,c=new C,h=new C;for(let u=0;u<s.count;u++)c.set((o.x+s.getX(u)*a.x)/t[0]**2,(o.y+s.getY(u)*a.y)/t[1]**2,(o.z+s.getZ(u)*a.z)/t[2]**2).normalize(),h.set(r.getX(u)/a.x,r.getY(u)/a.y,r.getZ(u)/a.z).normalize().lerp(c,e).normalize(),r.setXYZ(u,h.x*a.x,h.y*a.y,h.z*a.z);return i}function d_(i,t,e,n,s){let r=new En(i.map(f=>new C(...f))),o=new pi(r,t,1,e,!1),a=o.attributes.position,c=o.attributes.normal,h=[],u=new bt;for(let f=0;f<=t;f++){let d=f/t,l=r.getPointAt(d);for(let p=0;p<=e;p++){let x=f*(e+1)+p,g=n(d,p/e);a.setXYZ(x,l.x+c.getX(x)*g,l.y+c.getY(x)*g,l.z+c.getZ(x)*g),s(d,p/e,u),u.toArray(h,x*3)}}o.setAttribute("color",new ie(h,3)),o.computeVertexNormals();for(let f=0;f<=t;f++){let d=f*(e+1),l=d+e,p=c.getX(d)+c.getX(l),x=c.getY(d)+c.getY(l),g=c.getZ(d)+c.getZ(l),m=Math.hypot(p,x,g)||1;c.setXYZ(d,p/m,x/m,g/m),c.setXYZ(l,p/m,x/m,g/m)}return o}function f_(i,t,e){i.updateMatrixWorld(!0);let n=new de,s=new de,r=new Set;for(let c of t){s.copy(c.matrixWorld).invert();let h=new Map,u=[],f=d=>{for(let l of d.children)if(!(t.has(l)||e.has(l))){if(l.isMesh){let p=l.geometry.clone();r.add(l.geometry),p.applyMatrix4(n.multiplyMatrices(s,l.matrixWorld)),p.deleteAttribute("uv"),fh(p,l.userData.pid);let x=l.material.uuid+(p.attributes.color?"|c":"");h.has(x)||h.set(x,{mat:l.material,geos:[]}),h.get(x).geos.push(p.index?p:p.setIndex([...Array(p.attributes.position.count).keys()])),u.push(l)}f(l)}};f(c);for(let d of u)d.removeFromParent();for(let{mat:d,geos:l}of h.values()){let p=l.length===1?l[0]:$d(l,!1);l.length>1&&l.forEach(g=>g.dispose());let x=new Le(p,d);x.castShadow=!d.transparent,x.receiveShadow=!1,c.add(x)}}let o=[];i.traverse(c=>{c!==i&&!c.isMesh&&!t.has(c)&&c.children.length===0&&o.push(c)}),o.forEach(c=>c.removeFromParent());for(let c of e)c.traverse(h=>{h.isMesh&&(r.add(h.geometry),h.geometry=fh(h.geometry.clone(),h.userData.pid))});let a=new Set;i.traverse(c=>{c.geometry&&a.add(c.geometry)});for(let c of r)a.has(c)||c.dispose()}function of(i){let t=new Set;i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose());let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n)t.has(s)||(t.add(s),s.dispose())}),i.removeFromParent()}function p_(i){let t=(e,n)=>{n=e.userData.pid??n,e.isMesh&&(e.userData.pid=n);for(let s of e.children)t(s,n)};t(i,1)}function fh(i,t){return i.setAttribute("pid",new Ie(new Float32Array(i.attributes.position.count).fill(t||1),1)),i}function m_(i,t){let e=new C,n=new C,s=new C;for(let r of i.children){if(!r.isMesh||!r.material.isMeshToonMaterial)continue;let o=r.geometry,a=o.attributes.position,c=o.attributes.normal;o.setAttribute("normal0",c.clone());for(let h=0;h<a.count;h++){e.set(a.getX(h)/t[0],a.getY(h)/t[1],a.getZ(h)/t[2]).normalize();let u=.9*ba(e.z,0,.45)*(1-ba(e.y,.55,.9));u<=0||(n.fromBufferAttribute(c,h).lerp(s.set(e.x*.4,.3,1).normalize(),u).normalize(),c.setXYZ(h,n.x,n.y,n.z))}}}var Qd=new bt;function af(i,t){let e=i.userData.ink;if(e){e.uTint.value.copy(t),Qd.setRGB(Math.pow(t.r,Zr),Math.pow(t.g,Zr),Math.pow(t.b,Zr));for(let n of i.userData.flats||[])n.mat.color.copy(n.base).multiply(Qd)}}function cf(i,t,e,n,s,r=0){let o=a=>Math.PI/Math.max(.001,(i[a]+t[a])*.5*e+ph*n[a]*s+mh*r);return new bt(o("r"),o("g"),o("b"))}function lf(i,t){let e=i.userData.ink;e&&e.uGain.value.copy(t)}var Zn={TOON_PARS:Qy,SOFT_MAIN:t_,INK_MAIN:jy,INK_GLSL:ef,INK:jd,LINE_W:Ky,SOFT:Zr,LIT:ph,FILL:mh,SS:ba,clamp:tf,clamp01:$y,rgb:Kr,hex:nf,mixHex:sf,lumHex:e_,lightenHex:n_,fixSeam:i_,ball:s_,sphereDots:r_,puffField:o_,fleeceField:a_,ell:c_,seg:l_,stroke:rf,arc:h_,faceNormals:u_,tube:d_,bake:f_,stampPids:p_,pidAttr:fh,flattenFace:m_};var{TOON_PARS:g_,SOFT_MAIN:x_,INK_MAIN:y_,INK_GLSL:__,INK:v_,LINE_W:uf,mixHex:M_}=Zn;var b_=`
uniform sampler2D tId;
uniform vec2 uInv;
uniform float uR;
uniform vec3 uTint;
uniform float uZk;
float petInk(){
	if ( uR <= 0. ) return 0.;
	vec2 uv = gl_FragCoord.xy * uInv;
	float n = 0., m = 0.;
	for ( int i = 0; i < 4; i ++ ){
		float a = float( i ) * .7853982 + .3927;
		vec2 d = vec2( cos( a ), sin( a ) ) * uInv * uR;
		vec4 p1 = texture2D( tId, uv + d ), p2 = texture2D( tId, uv - d );
		vec4 q1 = texture2D( tId, uv + d * .5 ), q2 = texture2D( tId, uv - d * .5 );
		vec3 p = abs( p1.rgb - p2.rgb ), q = abs( q1.rgb - q2.rgb );
		n += max( p.r, max( p.g, p.b ) ) + .5 * max( q.r, max( q.g, q.b ) );
		#ifdef PET_DEPTH_INK
		float s1 = abs( q2.a - p2.a ), s2 = abs( q1.a - q2.a ), s3 = abs( p1.a - q1.a ), sb = 1.2 * min( min( s1, s3 ), s2 * .5 );
		m = max( m, max( max( s1, s3 ) - sb, s2 - 2. * sb ) );
		#endif
	}
	float k = smoothstep( .8, 2.8, n );
	#ifdef PET_DEPTH_INK
	k = max( k, smoothstep( uZk, uZk * 2., m ) );
	#endif
	return k;
}
`;function wa(i,t,e,n){let s=new zr(Object.assign({toneMapped:!1},i));return s.userData.line=!!e,n&&(s.defines=Object.assign(s.defines||{},{PET_DEPTH_INK:""})),s.onBeforeCompile=r=>{r.uniforms.uGain=t.uGain,r.fragmentShader=r.fragmentShader.replace("#include <lights_toon_pars_fragment>",g_).replace("#include <opaque_fragment>",x_+(e?y_:"")+"#include <opaque_fragment>"),e&&(Object.assign(r.uniforms,{tId:t.tId,uInv:t.uInv,uR:t.uR,uTint:t.uTint,uZk:t.uZk}),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>"+b_))},s.customProgramCacheKey=()=>"uchinoko3-toon"+(e?"-ink":"")+(n?"-z":""),s}var hf=null;function $r(){return hf||(hf=new Nn({side:Xe,uniforms:{uZ:{value:new Rt(0,1)}},vertexShader:`attribute float pid;
varying float vPid;
centroid varying float vZ;
#include <common>
#include <skinning_pars_vertex>
void main(){
	vPid = pid;
	#include <skinbase_vertex>
	#include <begin_vertex>
	#include <skinning_vertex>
	vec4 mv = modelViewMatrix * vec4( transformed, 1.0 );
	vZ = - mv.z;
	gl_Position = projectionMatrix * mv;
}`,fragmentShader:`uniform vec2 uZ;
varying float vPid;
centroid varying float vZ;
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }`}))}function df(i=1){let t={tId:{value:null},uInv:{value:new Rt(1,1)},uR:{value:0},uTint:{value:new bt(1,1,1)},uThick:{value:uf},uGain:{value:new bt(1,1,1)},uZk:{value:.02}},e=[],n=new Map,s=new Ne(1,16,12),r=new Ne(1,10,8),o={ink:t,flats:e,sphere:s,tiny:r,seg:a=>Math.max(8,Math.round(a*i/2)*2),std(a,c=.9,h=0,u=!0){let f=a+"|"+u;return n.has(f)||n.set(f,wa({color:a},t,u)),n.get(f)},plain(a){return o.std(a,.9,0,!1)},flat(a,c=1){let h="flat|"+a+"|"+c;if(!n.has(h)){let u=new Ln({color:a,transparent:c<1,opacity:c,depthWrite:c>=1,toneMapped:!1});n.set(h,u),e.push({mat:u,base:u.color.clone()})}return n.get(h)},paint:wa({vertexColors:!0},t,!0),cloth:wa({vertexColors:!0,side:Xe},t,!0),skin:wa({vertexColors:!0},t,!0,!0),add(a,c,h,u=0,f=0,d=0,l=1,p=l,x=l){let g=new Le(c,h);return g.position.set(u,f,d),g.scale.set(l,p,x),g.castShadow=!0,g.receiveShadow=!1,a.add(g),g},oval(a,c,h,u,f,d,l,p){return o.add(a,s,c,h,u,f,d,l,p)},dot(a,c,h,u,f,d,l,p){return o.add(a,r,c,h,u,f,d,l,p)},group(a,c=0,h=0,u=0,f){let d=new pe;return d.position.set(c,h,u),f&&(d.name=f),a.add(d),d}};return o}function ff(i,t){let e=new Map,n=(o,a)=>(o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uThick:t.uThick,uTint:t.uTint,tId:t.tId,uInv:t.uInv,uR:t.uR}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uThick;
attribute float pid;
varying float vPid;`+(a?`
attribute vec3 normal0;`:"")).replace("#include <project_vertex>",`vPid = pid;
vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );
#ifdef USE_SKINNING
	vec3 hullN = normalize( transformedNormal );
	#ifdef FLIP_SIDED
		hullN = - hullN;
	#endif
#else
	vec3 hullN = normalize( normalMatrix * ${a?"normal0":"normal"} );
#endif
mvPosition.xyz += hullN * uThick;
gl_Position = projectionMatrix * mvPosition;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint;
uniform sampler2D tId;
uniform vec2 uInv;
uniform float uR;
varying float vPid;`).replace("#include <color_fragment>",`if ( uR > 0. ){ vec3 dd = abs( texture2D( tId, gl_FragCoord.xy * uInv ).rgb - mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ) ); if ( max( dd.r, max( dd.g, dd.b ) ) < .3 ) discard; }
#if defined( USE_COLOR )
{ vec3 c = pow( max( vColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) ); diffuseColor.rgb *= pow( mix( c, ${__}, .5 ), vec3( 2.2 ) ); }
#endif
diffuseColor.rgb *= uTint;`)},o.customProgramCacheKey=()=>a?"uchinoko3-hull-n0":"uchinoko3-hull",o),s=(o,a)=>{let c=(o.vertexColors?"paint":o.color.getHexString())+(a?"|n0":"");return e.has(c)||e.set(c,n(o.vertexColors?new Ln({vertexColors:!0,side:hn,toneMapped:!1}):new Ln({color:M_("#"+o.color.getHexString(),v_,.5),side:hn,toneMapped:!1}),a)),e.get(c)},r=[];i.traverse(o=>{!o.isMesh||!o.material.isMeshToonMaterial||(o.layers.enable(Sa),o.material.userData.line&&r.push(o))});for(let o of r){let a=s(o.material,!!o.geometry.attributes.normal0),c;o.isSkinnedMesh?(c=new rr(o.geometry,a),c.bind(o.skeleton,o.bindMatrix),c.frustumCulled=!1):c=new Le(o.geometry,a),c.name="line",c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},o.add(c)}}function pf(i,t,e,n,s,r=.9,o=0,a=1,c=.034){let h=i.userData.ink;if(!h)return;let u=Math.max(uf*i.scale.x,r/Math.max(1e-6,s));h.uThick.value=u,h.uR.value=t?1.25*u*s:0,h.tId.value=t,h.uInv.value.set(1/Math.max(1,e),1/Math.max(1,n));let f=Math.max(.001,a-o);$r().uniforms.uZ.value.set(o,1/f),h.uZk.value=Math.max(3.6/255,c*i.scale.x/f)}var xn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function si(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,h=Math.sqrt(o*o+a*a+c*c);if(h<1e-5)return-Math.min(n,s,r);let u=o/n,f=a/s,d=c/r;return h*(h-1)/Math.sqrt(u*u+f*f+d*d)}function gh(i,t,e,n,s,r,o){let a=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],u=a*a+c*c+h*h,f=r-o,d=u-f*f,l=1/u,p=i-n[0],x=t-n[1],g=e-n[2],m=p*a+x*c+g*h,M=m-u,S=p*u-a*m,y=x*u-c*m,I=g*u-h*m,T=S*S+y*y+I*I,b=m*m*u,w=M*M*u,_=Math.sign(f)*f*f*T;return Math.sign(M)*d*w>_?Math.sqrt(T+w)*l-o:Math.sign(m)*d*b<_?Math.sqrt(T+b)*l-r:(Math.sqrt(T*d*l)+m*f)*l-r}function ns(i,t,e,n,s,r){let o=i(t+s,e-s,n-s),a=i(t-s,e-s,n+s),c=i(t-s,e+s,n-s),h=i(t+s,e+s,n+s),u=o-a-c+h,f=-o-a+c+h,d=-o+a-c+h,l=Math.sqrt(u*u+f*f+d*d)||1;return r[0]=u/l,r[1]=f/l,r[2]=d/l,r[3]=l/(4*s),r[4]=(o+a+c+h)*.25,r}function mf(i,t,e,n,s=4){let r=[0,1,2].map(P=>Math.max(s,Math.ceil((e[P]-t[P])/n/s)*s)),o=r[0]+1,a=r[1]+1,c=o*a,h=r[2]+1,u=new Float32Array(c*h).fill(NaN),f=(P,F,U)=>{let V=P+F*o+U*c,D=u[V];return D!==D&&(D=u[V]=i(t[0]+P*n,t[1]+F*n,t[2]+U*n)),D},d=r[0],l=r[1],p=r[2],x=d*l,g=new Int32Array(x*p).fill(-1),m=[],M=(P,F,U)=>{P>=0&&F>=0&&U>=0&&P<d&&F<l&&U<p&&g[P+F*d+U*x]===-1&&m.push(P,F,U)};for(let P=0;P<=p;P+=s)for(let F=0;F<=l;F+=s)for(let U=0;U<=d;U+=s){let V=f(U,F,P)<0;if(U<d&&f(U+s,F,P)<0!==V){for(let D=U;D<U+s;D++)if(f(D+1,F,P)<0!==V){M(D,Math.min(F,l-1),Math.min(P,p-1));break}}if(F<l&&f(U,F+s,P)<0!==V){for(let D=F;D<F+s;D++)if(f(U,D+1,P)<0!==V){M(Math.min(U,d-1),D,Math.min(P,p-1));break}}if(P<p&&f(U,F,P+s)<0!==V){for(let D=P;D<P+s;D++)if(f(U,F,D+1)<0!==V){M(Math.min(U,d-1),Math.min(F,l-1),D);break}}}let S=[],y=new Float64Array(8),I=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],T=[[85,-1,0,0],[170,1,0,0],[51,0,-1,0],[204,0,1,0],[15,0,0,-1],[240,0,0,1]];for(;m.length;){let P=m.pop(),F=m.pop(),U=m.pop(),V=U+F*d+P*x;if(g[V]!==-1)continue;let D=0;for(let ht=0;ht<8;ht++)(y[ht]=f(U+(ht&1),F+(ht>>1&1),P+(ht>>2)))<0&&(D|=1<<ht);if(D===0||D===255){g[V]=-2;continue}let G=0,O=0,tt=0,J=0;for(let[ht,It]of I){if((D>>ht&1)===(D>>It&1))continue;let gt=y[ht]/(y[ht]-y[It]);G+=(ht&1)+((It&1)-(ht&1))*gt,O+=(ht>>1&1)+((It>>1&1)-(ht>>1&1))*gt,tt+=(ht>>2)+((It>>2)-(ht>>2))*gt,J++}g[V]=S.length/3,S.push(t[0]+(U+G/J)*n,t[1]+(F+O/J)*n,t[2]+(P+tt/J)*n);for(let[ht,It,gt,Y]of T){let ct=D&ht;ct!==0&&ct!==ht&&M(U+It,F+gt,P+Y)}}let b=[],w=0,_=new Float32Array(S),v=(P,F,U,V,D)=>{if(P<0||F<0||U<0||V<0){w++;return}if(D){let tt=F;F=V,V=tt}let G=(_[P*3]-_[U*3])**2+(_[P*3+1]-_[U*3+1])**2+(_[P*3+2]-_[U*3+2])**2,O=(_[F*3]-_[V*3])**2+(_[F*3+1]-_[V*3+1])**2+(_[F*3+2]-_[V*3+2])**2;G<=O?b.push(P,F,U,P,U,V):b.push(P,F,V,F,U,V)},E=(P,F,U)=>P<0||F<0||U<0||P>=d||F>=l||U>=p?-1:g[P+F*d+U*x];for(let P=0;P<p;P++)for(let F=0;F<l;F++)for(let U=0;U<d;U++){if(g[U+F*d+P*x]<0)continue;let V=u[U+F*o+P*c],D=u[U+1+F*o+P*c],G=u[U+(F+1)*o+P*c],O=u[U+F*o+(P+1)*c];V<0!=D<0&&v(E(U,F-1,P-1),E(U,F,P-1),E(U,F,P),E(U,F-1,P),!(V<0)),V<0!=G<0&&v(E(U-1,F,P-1),E(U-1,F,P),E(U,F,P),E(U,F,P-1),!(V<0)),V<0!=O<0&&v(E(U-1,F-1,P),E(U,F-1,P),E(U,F,P),E(U-1,F,P),!(V<0))}return w&&console.warn("meshSDF: \u3042\u306A\u304C \u3042\u308A\u307E\u3059",w),{pos:_,idx:new Uint32Array(b),holes:w}}function gf(i,t,e,n=1){let s=[0,0,0,0,0];for(let r=0;r<n;r++)for(let o=0;o<i.length;o+=3){let a=i[o],c=i[o+1],h=i[o+2];ns(t,a,c,h,e,s);let u=Math.max(-e*2,Math.min(e*2,s[4]/Math.max(.35,s[3])));i[o]=a-s[0]*u,i[o+1]=c-s[1]*u,i[o+2]=h-s[2]*u}}function xf(i,t,e,n){let{pos:s,idx:r}=i,o=s.length/3,a=new Float32Array(s.length),c=n?new Float32Array(s.length):null,h=[0,0,0,0,0],u=new bt;for(let d=0;d<o;d++){let l=s[d*3],p=s[d*3+1],x=s[d*3+2];ns(t,l,p,x,e,h),a[d*3]=h[0],a[d*3+1]=h[1],a[d*3+2]=h[2],n&&(n(l,p,x,h[0],h[1],h[2],u),u.toArray(c,d*3))}let f=new Ee;return f.setAttribute("position",new Ie(s,3)),f.setAttribute("normal",new Ie(a,3)),c&&f.setAttribute("color",new Ie(c,3)),f.setIndex(new Ie(r,1)),f}var{SS:yf,mixHex:As,ball:Qr,puffField:Ta,stroke:Aa}=Zn,In=1/150,Ye=Math.PI*2,Pe=(i,t,e)=>new C(i,t,e),wf=Pe(0,1,0),Sh=Pe(0,0,1),vh=i=>As(i,"#2A1E2A",.42),S_=new de,is=[0,0,0,0,0];function Kn(i,t,e=wf){let n=t.clone().normalize(),s=new C().crossVectors(e,n);return s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),i.quaternion.setFromRotationMatrix(S_.makeBasis(s,new C().crossVectors(n,s),n)),i}function no(i){let t=i.index.array,e=i.attributes.normal.array;for(let n=0;n<t.length;n+=3){let s=t[n+1];t[n+1]=t[n+2],t[n+2]=s}for(let n=0;n<e.length;n++)e[n]=-e[n];return i}function ri(i,t=0,e=0,n=0){let s=i.attributes.position,r=i.attributes.normal,o=0;for(let a=0;a<s.count;a++)o+=r.getX(a)*(s.getX(a)-t)+r.getY(a)*(s.getY(a)-e)+r.getZ(a)*(s.getZ(a)-n);return o<0?no(i):i}function Es(i,t,e,n,s,r=24){let o=new Le(new pi(new En(e),r,n,8,!1),s);o.castShadow=!0,o.receiveShadow=!1,t.add(o);for(let a of[e[0],e[e.length-1]])i.dot(t,s,a.x,a.y,a.z,n,n,n);return o}function Cs(i,t,e=.004){let n=Math.max(.001,t-2*e),s=new Ii(i,{depth:n,steps:1,curveSegments:10,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3});return s.translate(0,0,-n/2),s}function wh(i,t){let e=new dn,n=i/2,s=t/2;return e.moveTo(0,-s),e.bezierCurveTo(-n*.45,-s*.55,-n,-s*.15,-n,s*.35),e.bezierCurveTo(-n,s*.9,-n*.18,s*1.15,0,s*.52),e.bezierCurveTo(n*.18,s*1.15,n,s*.9,n,s*.35),e.bezierCurveTo(n,-s*.15,n*.45,-s*.55,0,-s),e}function w_(i,t=.42){let e=new dn;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](r*Math.cos(s),r*Math.sin(s))}return e.closePath(),e}function T_(i,t,e){let n=new dn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}function _f(i){let t=new dn;return i.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e,n)),t.closePath(),t}var Ea=i=>{let t=i/2;return[1-6*t*t+4*t*t*t,4*t*(1-t)]},xh=[0,.11,.22,.33,.4,.476,.57,.66,.75,.84,.92,1];function vf(i,t){let[e,n,s]=i.HR,r=i.kit,o=(c,h=new C)=>h.set(c.x/(e*e),c.y/(n*n),c.z/(s*s)).normalize(),a=(c,h)=>{let u=o(c);return{p:c.addScaledVector(u,h),n:u}};return{kit:r,g:t,a:e,b:n,c:s,Q:r.seg,sheet:i.sheet,eyes:i.eyes,nrm:o,toward:(c,h,u,f=0)=>{let d=Pe(c,h,u).normalize();return a(Pe(d.x*e,d.y*n,d.z*s),f)},arcAt:(c,h,u=0)=>{let f=Math.sqrt(1-(h/s)**2);return a(Pe(e*f*Math.sin(c),n*f*Math.cos(c),h),u)},girth:c=>{let h=Math.sqrt(Math.max(.02,1-(c/n)**2));return[e*h,s*h]}}}var eo=(i,t,e,n,s,r)=>Array.from({length:r},(o,a)=>i.arcAt(t+(e-t)*a/(r-1),n,s).p);function hr(i,t,e,n,s,r,o,a={}){let c=t.length-1,h=i.sheet(c,e,(u,f)=>{let d=f*Ye,[l,p]=r(t[Math.round(u*c)],d);return Pe(n*l*Math.sin(d),p,s*l*Math.cos(d))},(u,f,d)=>o(a.hard?Math.floor(u*c+1e-6):t[Math.round(u*c)],f*Ye,d),!0,{hard:!!a.hard});return ri(h,0,a.cy??r(.3,0)[1],0)}function Mf(i,t,e,n,s,r,o=72,a={}){let c=[-1,-1,-.72,-.38,0,.38,.72,1,1],h=c.length-1,u=i.sheet(h,o,(f,d)=>{let l=Math.round(f*h),p=c[l],x=l===0||l===h,g=d*Ye,m=t+p*e,[M,S]=i.girth(m),y=x?-.012:n+s*Math.sqrt(1-p*p)+(a.bump?a.bump(g,p):0);return Pe((M+y)*Math.sin(g),m,(S+y)*Math.cos(g))},(f,d,l)=>r(c[Math.min(h,Math.round(f*h))],d*Ye,l,Math.floor(d*o+1e-6)),!0,{hard:!!a.hard});return ri(u,0,t,0)}function jr(i,t,e,n,s,r,o={}){let a=n.length-1,c=[],h=[],u=[],f=.001,d=Pe(0,0,0);for(let p of n){let x=t(p),g=t(Math.min(1,p+f)).sub(t(Math.max(0,p-f))).normalize(),m=new C().crossVectors(g,o.depth||Sh).normalize(),M=new C().crossVectors(m,g).normalize();c.push(x),h.push(m),u.push(M),d.addScaledVector(x,1/n.length)}let l=i.sheet(a,s,(p,x)=>{let g=Math.round(p*a),[m,M]=e(n[g]),S=x*Ye;return c[g].clone().addScaledVector(h[g],m*Math.sin(S)).addScaledVector(u[g],M*Math.cos(S))},(p,x,g)=>r(o.hard?Math.floor(p*a+1e-6):n[Math.round(p*a)],x*Ye,g),!0,{hard:!!o.hard});return ri(l,d.x,d.y,d.z)}var Ca=i=>t=>{let e=1-t,n=e*e*e,s=3*e*e*t,r=3*e*t*t,o=t*t*t;return Pe(n*i[0][0]+s*i[1][0]+r*i[2][0]+o*i[3][0],n*i[0][1]+s*i[1][1]+r*i[2][1]+o*i[3][1],n*i[0][2]+s*i[1][2]+r*i[2][2]+o*i[3][2])};function Mh(i,t,e,n,s,r={}){let o=i.kit,a=r.n||5,c=o.std(n),h=r.long||1,u=e*(r.dist||1.1);for(let f=0;f<a;f++){let d=Math.PI/2+f/a*Ye,l=o.dot(t,c,Math.cos(d)*u,Math.sin(d)*u,0,e,e*h,e*.45);h!==1&&(l.rotation.z=d-Math.PI/2)}o.dot(t,o.plain(s),0,0,e*.3,e*(r.core||.72),e*(r.core||.72),e*.4)}function bh(i,t,e){let n=i.kit,s=6,r=12,o=new bt(e.c),a=e.stripes?e.stripes.map(l=>new bt(l)):null,c=e.fat||1,h=l=>l<=.87?.014+(e.h-.014)*(l/.87):e.h*Math.sqrt(Math.max(0,1-((l-.87)/.13)**2)),u=l=>(.011+.021*Math.sin(Math.PI*Math.min(1,l/.92)**.8))*c,f=(l,p)=>{if(!a)return-Math.cos(l*Math.PI);let x=Math.min(.027/p,.8);return[-1,-(1+x)/2,-x,0,x,(1+x)/2,1][Math.round(l*s)]},d=i.sheet(r,2*s,(l,p)=>{let x=Math.round(p*2*s)%(2*s),g=x>s,m=f((g?2*s-x:x)/s,h(l));return Pe(l*e.len,m*h(l),(g?-1:1)*u(l)*Math.sqrt(Math.max(0,1-m*m)))},(l,p,x)=>{if(!a)return x.copy(o);let g=Math.floor(p*2*s+1e-6)%(2*s);return x.copy(a[Math.floor((g>=s?2*s-1-g:g)/2)])},!0,{hard:!!a});ri(d,e.len*.5,0,0);for(let l of[1,-1]){let p=n.add(t,d,a?n.paint:n.std(e.c));l<0&&(p.rotation.y=Math.PI)}if(n.oval(t,n.std(e.knotC),0,0,.012*c,e.knot,e.knot,e.knot*.8),e.knotDot&&n.dot(t,n.plain(e.knotDot),0,0,.012*c+e.knot*.78,e.knot*.4,e.knot*.4,.005),e.dots)for(let l of[1,-1])for(let[p,x,g]of[[.08,.02,.0133],[.093,-.033,.012]]){let m=p/e.len,M=h(m),S=u(m)*Math.sqrt(Math.max(0,1-(x/M)**2));n.dot(t,n.plain(e.dots),l*p,x,S+.001,g,g,.004)}}function yh(i,t){let e=i.toward(.47,.78,.41,t),n=i.kit.group(i.g,e.p.x,e.p.y,e.p.z);return Kn(n,e.n.clone().multiplyScalar(.55).add(Pe(0,.1,.75))),n}function bf(i,t,e){let{kit:n}=i,s=.19;Es(n,i.g,eo(i,-1.15,1.15,s,.008,30),.0145,n.std(t),40);for(let r of[-1,1]){let o=i.arcAt(r*.494,s,.01),a=n.group(i.g,o.p.x,o.p.y+.094,o.p.z-.012);a.rotation.set(-.14,0,-r*.1),a.userData.pid=5,e==="heart"?n.add(a,Cs(wh(.19,.175),.05,.016),n.std("#F0728E")):n.add(a,Cs(w_(.094),.042,.011),n.std("#FFE08A"))}}var Tf={ribbon(i,t){let e=yh(i,.03);e.rotateZ(-.24),bh(i,e,{len:.13,h:.067,c:t.c,dots:t.d,knot:.037,knotC:As(t.c,"#FFFFFF",.25)})},hishi(i){let t=yh(i,.03);t.rotateZ(-.24),bh(i,t,{len:.137,h:.073,c:"#FFFFFF",stripes:["#8CC26A","#FFFFFF","#F497B0"],knot:.037,knotC:"#FFFFFF",knotDot:"#F497B0"})},flowerpin(i){let t=yh(i,.022);Mh(i,t,.04,"#F9C6D3","#E8869E",{long:1.42,dist:1.33,core:.67})},flower(i,t){let e=i.kit,n=.19,s={mix:{petals:["#F7A9C4","#FFFFFF","#C9B6F2","#FFD27A"],center:"#F5C04A",r:.0293},sun:{petals:["#F7C843"],center:"#8B5A2B",r:.032},sakura:{petals:["#F9C6D3","#FBD9E2"],center:"#E8869E",r:.0293}}[t.set]||{petals:["#F7A9C4"],center:"#F5C04A",r:.0293};Es(e,i.g,eo(i,-1.36,1.36,n,.008,28),.009,e.plain("#6FB583"),36);for(let r=-3;r<=3;r++){let o=i.arcAt(r*.4,n,.02),a=e.group(i.g,o.p.x,o.p.y,o.p.z);Kn(a,o.n.clone().add(Pe(0,0,.35))),a.userData.pid=(r+3)%2?5:4,Mh(i,a,s.r*(Math.abs(r)===3?.88:1),s.petals[(r+3)%s.petals.length],s.center)}for(let r=-2.5;r<=2.5;r++){let o=i.arcAt(r*.4,n-.04,.012),a=e.dot(i.g,e.std("#7CC28F"),o.p.x,o.p.y,o.p.z,.034,.017,.012);Kn(a,o.n),a.rotateZ(r>0?-.5:.5)}},heartband(i){bf(i,"#F7A9C4","heart")},starband(i){bf(i,"#7EC4E8","star")},oni(i){let t=i.kit,e=.19,n=new bt("#F5C843"),s=new bt("#C98A2A");Es(t,i.g,eo(i,-1.15,1.15,e,.008,30),.0165,t.std("#E8505A"),40);let r=[0,.1,.21,.29,.39,.49,.57,.68,.8,.9,1];for(let o of[-1,1]){let a=jr(i,u=>Pe(-o*.045*u*u,.245*u,0),u=>{let f=.058*(1-u)**.8;return[f,f*.86]},r,14,(u,f,d)=>d.copy(u===2||u===5?s:n),{hard:!0}),c=i.arcAt(o*.45,e,.004),h=t.group(i.g,c.p.x,c.p.y-.012,c.p.z);h.rotation.x=-.1,h.userData.pid=5,t.add(h,a,t.paint)}},usagi(i){let t=i.kit,e=.19,n=Qr(i.Q(28),i.Q(20));Es(t,i.g,eo(i,-1.08,1.08,e,.008,28),.0165,t.std("#FFFFFF"),36);for(let s of[-1,1]){let r=i.arcAt(s*.28,e,0),o=t.group(i.g,r.p.x,r.p.y-.01,r.p.z-.005);o.rotation.set(-.1,0,-s*.21),o.userData.pid=5,t.add(o,n,t.std("#FFFFFF"),0,.21,0,.078,.213,.036),t.oval(o,t.plain("#F9C6D3"),0,.22,.027,.04,.147,.014)}},tiara(i){let t=i.kit,e=.17,n="#E4E8F2";Es(t,i.g,eo(i,-.92,.92,e,.008,24),.0165,t.std(n),32);let s=i.arcAt(0,e,.006),r=t.group(i.g,0,s.p.y-.014,s.p.z+.004);r.rotation.x=-.12,r.userData.pid=5,t.add(r,Cs(_f([[-.067,0],[.067,0],[.04,.094],[0,.03],[-.04,.094]]),.018,.004),t.std(n));let o=t.add(r,new ha(1,0),t.std("#C9B6F2"),0,.118,.004,.032,.046,.02);o.userData.pid=4;for(let a of[-1,1]){let c=i.arcAt(a*.39,e,.016).p;t.dot(i.g,t.std("#F7A9C4"),c.x,c.y,c.z,.017,.017,.017).userData.pid=5}},hachimaki(i){let{kit:t,a:e,b:n,c:s}=i,r=.173,o=.2326,a=.04,c=new bt("#FFFFFF"),h=new bt("#E0969B"),u=I=>{let T=Math.sin(I),b=Math.cos(I),w=T*T/(e*e)+b*b/(s*s)+o*o*b*b/(n*n),_=2*r*o*b/(n*n),v=r*r/(n*n)-1,E=(-_+Math.sqrt(_*_-4*w*v))/(2*w);return Pe(E*T,r+o*E*b,E*b)},f=[[1,0],[.78,0],[.4,0],[0,0],[-.4,0],[-.78,0],[-1,0],[-1,1],[1,1]],d=f.length,l=new C,p=new C,x=i.sheet(d,72,(I,T)=>{let[b,w]=f[Math.round(I*d)%d],_=u(T*Ye);return i.nrm(_,l),p.copy(wf).addScaledVector(l,-l.y).normalize(),_.addScaledVector(l,w?.004:.02+.006*(1-b*b)).addScaledVector(p,b*a)},(I,T,b)=>{let w=Math.floor(I*d+1e-6);return b.copy(w===0||w===5?h:c)},!0,{loop:!0,hard:!0});t.add(i.g,ri(x,0,r,0),t.paint);let g=u(0),m=i.nrm(g);Kn(t.dot(i.g,t.plain("#E0474C"),g.x+m.x*.0262,g.y+m.y*.0262,g.z+m.z*.0262,.037,.037,.004),m);let M=u(1.85),S=i.nrm(M),y=M.clone().addScaledVector(S,.032);t.oval(i.g,t.std("#FFFFFF"),y.x,y.y,y.z,.03,.03,.026).userData.pid=5;for(let[I,T,b]of[[.22,-.5,.125],[-.38,-.55,.11]]){let w=S.clone().multiplyScalar(.85).add(Pe(0,I,T)).normalize(),_=new C().crossVectors(Sh,w).normalize(),v=new C().crossVectors(w,_).normalize(),E=i.sheet(6,4,(P,F)=>{let U=Math.round(F*4)%4,V=y.clone().addScaledVector(w,P*b);return V.y-=.03*P*P,V.addScaledVector(_,(U===0||U===3?1:-1)*.02).addScaledVector(v,(U<2?1:-1)*.0045)},(P,F,U)=>U.copy(c),!0);t.add(i.g,ri(E,y.x+w.x*b*.5,y.y+w.y*b*.5,y.z+w.z*b*.5),t.cloth).userData.pid=5}},crown(i,t){let e=i.kit,n=e.group(i.g,0,.283,.05),s=.15,r=.05,o=.1,a=.185,c=.16,h=.014,u=5,f=60,d=t.gem==="heart";n.rotation.x=.1;let l=y=>{let I=(y*u%1+1)%1,T=(y%1+1)%1;return o+((T<.1||T>.9?a*1.14:a)-o)*Math.abs(1-2*I)},p=new bt("#F5C843"),x=new bt("#F7D774"),g=new bt("#D9A92F"),m=(y,I,T)=>{let b=y.length-1;return i.sheet(b,f,(w,_)=>{let v=Math.round(w*b),E=y[v](_),P=s+c*Math.max(0,E)+I[v],F=_*Ye;return Pe(P*Math.sin(F),E,P*Math.cos(F))},(w,_,v)=>T(Math.floor(w*b+1e-6),v),!0,{hard:!0})};e.add(n,ri(m([()=>-.03,()=>r,l],[0,0,0],(y,I)=>I.copy(y?p:x)),0,.05,0),e.paint),e.add(n,no(ri(m([l,()=>-.03],[-h,-h],(y,I)=>I.copy(g)),0,.05,0)),e.paint);let M=m([l,l],[0,-h],(y,I)=>I.copy(p));M.attributes.normal.getY(0)<0&&no(M),e.add(n,M,e.paint);for(let y=0;y<u;y++){let I=y/u,T=l(I),b=s+c*T-h/2,w=I*Ye;e.dot(n,e.std(d&&!y?"#F0728E":"#FFFFFF"),b*Math.sin(w),T+.014,b*Math.cos(w),.021,.021,.021).userData.pid=5}let S=y=>s+c*y;if(d){let y=e.add(n,Cs(wh(.086,.08),.022,.007),e.std("#F0728E"),0,.096,S(.096)+.004);y.rotation.x=c,y.userData.pid=5}else{e.dot(n,e.std(t.gem||"#E8505A"),0,.096,S(.096)+.002,.03,.03,.013).userData.pid=5;for(let y of[-1,1]){let I=y*.68;e.dot(n,e.plain("#6FABE3"),S(.025)*Math.sin(I),.025,S(.025)*Math.cos(I),.0165,.0165,.007).rotation.y=I}}},beret(i,t){let e=i.kit,n=e.group(i.g,-.035,.33,.085);n.rotation.set(.14,0,.21),e.add(n,Qr(i.Q(36),i.Q(20),(s,r)=>r<0?1-.3*r*r:1),e.std(t.c),0,0,0,.215,.07,.19),Aa(e,n,[[0,.062,0],[.006,.086,0],[.022,.1,0]],.009,e.plain(vh(t.c)))},beanie(i,t){let e=i.kit,n=new bt(t.c),s=t.s?new bt(t.s):null,r=.2,o=.4,[a,c]=i.girth(r),h=Ta(26,1.7);e.add(i.g,hr(i,xh,48,a+.02,c+.02,d=>{let[l,p]=Ea(d);return[l,r+(o-r)*p]},(d,l,p)=>p.copy(s&&(d===3||d===4||d===7||d===8)?s:n),{hard:!0}),e.paint);let u=new bt(As(t.c,"#2A1E2A",.1)),f=new bt(As(As(t.c,"#2A1E2A",.1),vh(t.c),.35));e.add(i.g,Mf(i,.197,.044,.02,.02,(d,l,p,x)=>p.copy(x%6===0?f:u),144,{hard:!0}),e.paint).userData.pid=5,e.add(i.g,Qr(i.Q(24),i.Q(16),(d,l,p)=>1+.16*(h(d,l,p)-.8)),e.std(t.s||t.c),0,o+.046,0,.067).userData.pid=5},straw(i,t,e){e.hideEars=!0;let n=i.kit,s=n.group(i.g,0,.272,.02),r=.2,o=.46,a=.93,c=[0,.3,.6,.85,1],h=new bt("#F2D488");s.rotation.x=.09;let u=l=>l>.23?-.045*((l-.23)/.23)**1.6:0,f=i.sheet(10,64,(l,p)=>{let x=Math.round(l*10)%10,g=x>=5,m=r+(o-r)*c[g?9-x:x],M=p*Ye;return Pe(m*Math.sin(M),u(m)-(g?.016:0),m*a*Math.cos(M))},(l,p,x)=>x.copy(h),!0,{loop:!0});f.attributes.normal.getY(64)<0&&no(f),n.add(s,f,n.paint),n.add(s,hr(i,xh,44,.232,.216,l=>{let[p,x]=Ea(l);return[p,.178*x]},(l,p,x)=>x.set("#EBC774")),n.paint).userData.pid=5;let d=new bt("#D9534F");n.add(s,hr(i,[0,.5,1],44,.24,.224,l=>l<.75?[1,.004+.1*l]:[.955,.056],(l,p,x)=>x.copy(d),{cy:.03}),n.paint),n.oval(s,n.std("#D9534F"),0,.03,-.232,.024,.022,.018);for(let l of[-1,1])n.oval(s,n.std("#D9534F"),l*.034,.004,-.3,.017,.006,.056).rotation.set(-.1,l*.5,0)},pumpkin(i){let t=i.kit,e=.17,n=.115,s=.16,r=t.group(i.g,0,.385,.045),o=t.plain("#5A3A24"),a=new bt("#F0A04B"),c=new bt("#C97A30");r.rotation.x=.08;let h=(d,l)=>Math.cos(12*Math.atan2(d,l));t.add(r,Qr(i.Q(48),i.Q(28),(d,l,p)=>1+.035*h(d,p)*Math.sqrt(Math.max(0,1-l*l)),(d,l,p,x)=>x.copy(a).lerp(c,.75*yf(-h(d,p),.5,.95)*(1-l*l*l*l))),t.paint,0,0,0,e,n,s);let u=(d,l,p)=>{let x=s*Math.sqrt(Math.max(0,1-(d/e)**2-(l/n)**2)),g=Pe(d/(e*e),l/(n*n),x/(s*s)).normalize();return{p:Pe(d,l,x).addScaledVector(g,p),n:g}};for(let d of[-1,1]){let l=u(d*.047,.016,.006),p=t.add(r,Cs(_f([[-.034,-.016],[.034,-.016],[0,.026]]),.006,0),o,l.p.x,l.p.y,l.p.z);Kn(p,l.n)}Aa(t,r,[-.067,-.036,0,.036,.067].map(d=>u(d,-.062-.022*(1-(d/.067)**2),.007).p.toArray()),.009,o),t.add(r,jr(i,Ca([[0,.1,0],[0,.135,0],[.012,.165,0],[.052,.185,0]]),d=>{let l=.02-.006*d;return[l,l]},[0,.2,.4,.6,.8,1],8,(d,l,p)=>p.set("#5C8A3A")),t.std("#5C8A3A")).userData.pid=5;let f=t.dot(r,t.std("#7CC26A"),.095,.176,0,.046,.007,.024);f.rotation.z=-.2,f.userData.pid=5},santa(i){let t=i.kit,e=.267,n=Ta(60,4.1),s=Ta(22,.6),r=new bt("#FFFFFF"),o=new bt("#E8505A"),[a,c]=i.girth(.29),h=Ca([[0,.29,0],[.02,.5,.005],[.2,.6,-.02],[.3,.465,-.03]]);t.add(i.g,jr(i,h,f=>{let d=1-.87*f**.85;return[(a+.012)*d,(c+.012)*d]},[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],28,(f,d,l)=>l.copy(o)),t.paint),t.add(i.g,Mf(i,e,.053,.028,.03,(f,d,l)=>l.copy(r),72,{bump:(f,d)=>{let l=Math.sqrt(1-.36*d*d);return .022*(n(Math.sin(f)*l,.6*d,Math.cos(f)*l)-.8)}}),t.paint).userData.pid=5;let u=h(1);t.add(i.g,Qr(i.Q(24),i.Q(16),(f,d,l)=>1+.15*(s(f,d,l)-.8)),t.std("#FFFFFF"),u.x+.012,u.y-.03,u.z,.062).userData.pid=5},kabuto(i){let t=i.kit,e=.24,n=.41,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new bt("#3E5FA8"),h=new bt("#5B7FC9");t.add(i.g,hr(i,xh,48,o,a,b=>{let[w,_]=Ea(b);return[w,e+(n-e)*_]},(b,w,_)=>_.copy(c)),t.paint);let u=(o+a)/2,f=[.975*u,.045],d=[1.145*u,-.04],l=.0075,p=Math.hypot(d[0]-f[0],d[1]-f[1]),x=(d[0]-f[0])/p,g=(d[1]-f[1])/p,m=-g,M=x,S=[[f[0]+l*m,f[1]+l*M],[d[0]+l*m,d[1]+l*M],[d[0]+l*x,d[1]+l*g],[d[0]-l*m,d[1]-l*M],[f[0]-l*m,f[1]-l*M],[f[0]-l*x,f[1]-l*g]],y=i.sheet(6,48,(b,w)=>{let[_,v]=S[Math.round(b*6)%6],E=_/u,P=w*Ye;return Pe(o*E*Math.sin(P),e+v,a*E*Math.cos(P))},(b,w,_)=>_.copy(h),!0,{loop:!0});t.add(i.g,ri(y,0,e,0),t.paint).userData.pid=5;for(let b of[-1,1]){let w=new dn;w.moveTo(b*16*In,18*In),w.bezierCurveTo(b*24*In,44*In,b*12*In,52*In,b*8*In,52*In),w.bezierCurveTo(b*10*In,40*In,b*8*In,28*In,b*4*In,20*In),w.closePath();let _=t.add(i.g,Cs(w,.014,.004),t.std("#F5C843"),0,.262,.125);_.rotation.x=-.1,_.userData.pid=5}let[I]=Ea(.33),T=a*I;Kn(t.dot(i.g,t.std("#F5C843"),0,.333,T+.004,.04,.04,.012),Pe(0,.35,1)).userData.pid=5},rainhat(i){let t=i.kit,e=.335,n=.3,s=.457,r=[1,.93,.82,.68,.52,.35,.18,0],o=new bt("#7EC4E8"),a=t.plain("#3E7FA8"),c=(u,f)=>Pe(e*u*Math.sin(f),s-.23*u**1.9+.03*Math.sin(4*f)**2*u**4,n*u*Math.cos(f)),h=i.sheet(r.length-1,64,(u,f)=>c(r[Math.round(u*(r.length-1))],f*Ye),(u,f,d)=>d.copy(o),!0);t.add(i.g,ri(h,0,.28,0),t.cloth);for(let u=0;u<8;u++)Aa(t,i.g,[.04,.25,.5,.75,1].map(f=>{let d=c(f,u*Ye/8);return d.y+=.003,d.toArray()}),.0055,a);Aa(t,i.g,[[0,s-.005,0],[0,s+.05,0]],.011,a),t.dot(i.g,a,0,s+.05,0,.011,.011,.011)},acorn(i){let t=i.kit,e=t.group(i.g,0,0,0),n=.275,s=.48,[r,o]=i.girth(n),a=Ta(70,3.3),c=new bt("#9A6A43"),h=new bt("#C99466");e.rotation.set(.1,0,.14);let u=p=>{let x=1-p;return[(120-(82*x*x*x+240*x*x*p+294*x*p*p+120*p*p*p))/38,(84*x*x*p+114*x*p*p+38*p*p*p)/38]},f=(p,x,g)=>{let m=Math.hypot(p,x*.9)||1;return a(p*Math.sin(g)/m,x*.9/m,p*Math.cos(g)/m)},d=Array.from({length:19},(p,x)=>x/18);t.add(e,hr(i,d,56,r+.024,o+.024,(p,x)=>{let[g,m]=u(p),M=1+.045*(f(g,m,x)-.8)*Math.min(1,p*6);return[g*M,n+(s-n)*m*M-.03*Math.sin(4*x)**2*(1-p)**4]},(p,x,g)=>{let[m,M]=u(p);return g.copy(c).lerp(h,.85*(1-yf(f(m,M,x),.6,.78)))}),t.paint),t.add(e,jr(i,Ca([[0,s-.012,0],[.002,s+.03,0],[.012,s+.06,0],[.04,s+.082,0]]),p=>{let x=.019-.003*p;return[x,x]},[0,.25,.5,.75,1],8,(p,x,g)=>g.set("#8B5A3C")),t.std("#8B5A3C")).userData.pid=5;let l=t.dot(e,t.std("#8B5A3C"),.04,s+.082,0,.016,.016,.016);l.userData.pid=5},mikanhat(i){let t=i.kit,e=.265,n=.445,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new bt("#F5A031"),h=d=>{let l=d*Math.PI/2,p=Math.cos(l);return[p,e+(n-e)*(Math.sin(l)**.85-.07*Math.exp(-((p/.16)**2)))]};t.add(i.g,hr(i,Array.from({length:13},(d,l)=>l/12),48,o,a,h,(d,l,p)=>p.copy(c)),t.paint);for(let d=0;d<14;d++){let l=.12+.7*(d+.5)/14,p=d*2.39996,[x,g]=h(l),m=Pe(o*x*Math.sin(p),g,a*x*Math.cos(p)),M=Pe(m.x/(o*o),(m.y-e)/(n-e)**2,m.z/(a*a)).normalize();Kn(t.dot(i.g,t.plain("#F7BE5E"),m.x+M.x*.002,m.y+M.y*.002,m.z+M.z*.002,.011,.011,.003),M)}let u=h(1)[1];t.add(i.g,jr(i,Ca([[0,u-.008,0],[0,u+.02,0],[.008,u+.04,0],[.03,u+.052,0]]),d=>[.014,.014],[0,.25,.5,.75,1],8,(d,l,p)=>p.set("#5C7A2E")),t.std("#5C7A2E")).userData.pid=5;let f=t.dot(i.g,t.std("#6DB35A"),.1,u+.06,0,.07,.007,.033);f.rotation.z=.16,f.userData.pid=5}};function Sf(i,t,e){let n=i.kit,s=n.std(t.c),r=e==="round"?.087:e==="heart"?.088:.1,o=[],a=[];i.eyes.forEach((h,u)=>{let f=u?1:-1,d=Sh.clone().applyQuaternion(h.quaternion),l=n.group(i.g,0,0,0);if(l.position.copy(h.position).addScaledVector(d,.05),l.quaternion.copy(h.quaternion),e==="round")n.add(l,new Sn(r,.0105,8,32),s),n.add(l,new Wn(r-.006,24),n.flat("#ffffff",.2));else{n.add(l,Cs(e==="heart"?wh(.185,.165):T_(.2,.147,.062),.014,.004),s);let x=n.dot(l,n.flat("#ffffff",.7),-.037,.043,.009,.02,.006,.003);x.rotation.z=.54}let p=(x,g)=>l.position.clone().add(Pe(x,g,0).applyQuaternion(l.quaternion));o.push(p(-f*r*.93,.03)),a.push(p(f*r*.98,.02)),Es(n,i.g,[a[u],i.toward(f*.9,.12,.42,.02).p,i.toward(f,.14,.1,.014).p,i.toward(f*.98,.16,-.22,.014).p],.0095,s,20)});let c=o[0].clone().add(o[1]).multiplyScalar(.5);c.y+=.028,c.z+=.012,Es(n,i.g,[o[0],c,o[1]],.0095,s,12)}var Af={glasses(i,t){Sf(i,t,"round")},shades(i,t){Sf(i,t,t.heart?"heart":"rect")}};function A_(i,t){return{kit:i.kit,g:t,Q:i.kit.seg,sheet:i.sheet,ringPt:i.ringPt,ringOut:i.ringOut,ringTan:i.ringTan,RU:i.RU,RING:i.RING,mane:i.maneSmooth,hang:!!i.hang}}function to(i,t,e,n=6){for(let s=0;s<n;s++){let r=i.mane(t.x,t.y,t.z)-e;if(r>=0)break;ns(i.mane,t.x,t.y,t.z,.008,is),t.x-=is[0]*r,t.y-=is[1]*r,t.z-=is[2]*r}return t}var E_=(i,t)=>(ns(i.mane,t.x,t.y,t.z,.02,is),Pe(is[0],is[1],is[2]));function _h(i,t,e,n={}){let s=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],r=s.length,o=new C,a=new C,c=i.sheet(r,n.cols||96,(h,u)=>{let[f,d]=s[Math.round(h*r)%r],l=u*Ye,p=(d?-.014:.011+.005*(1-f*f))-.1*f*t;return i.ringPt(l,a).addScaledVector(i.ringOut(l,o),p).addScaledVector(i.RU,f*t).clone()},(h,u,f)=>{let[d,l]=s[Math.round(h*r)%r];return e(u*Ye,d,l,f)},!0,{loop:!0});return i.kit.add(i.g,c,i.kit.cloth)}var Ef={bandana(i,t,e){let n=i.kit,s=new bt(t.c),r=.78,o=.27,a=16,c=10;_h(i,.022,(S,y,I,T)=>T.copy(s).multiplyScalar(Math.abs(y)>.9?.88:1));let h=i.hang?i.ringPt(.47):null,u=h?n.group(i.g,0,h.y,h.z,"wear-hang"):i.g,f=h?h.y:0,d=h?h.z:0;h&&(e.pivots.push(u),e.hang.push(u));let l=(S,y)=>{let I=i.ringOut(S),T=i.ringPt(S).addScaledVector(I,.02).addScaledVector(i.RU,-.012),b=Pe(0,-1,0).addScaledVector(I,.35).normalize(),w=[];for(let _=0;_<=c;_++)_&&(T.addScaledVector(b,y/c),b.lerp(Pe(0,-1,0),.25).normalize()),to(i,T,.024),w.push({p:T.clone(),n:E_(i,T)});return w},p=Array.from({length:a+1},(S,y)=>{let I=y/a*2-1;return l(I*r,Math.max(.004,o*(1-Math.abs(I)**1.15)))}),x=i.sheet(c,2*a,(S,y)=>{let I=Math.round(y*2*a)%(2*a),T=I>a,b=p[T?2*a-I:I][Math.round(S*c)],w=b.p.clone().addScaledVector(b.n,T?-.007:.007);return h&&(w.y-=f,w.z-=d),w},(S,y,I)=>I.copy(s).multiplyScalar(S>.93?.88:1),!0),g=(c>>1)*2*a+a/2,m=p[a/2][c>>1].n,M=x.attributes.normal;if(M.getX(g)*m.x+M.getY(g)*m.y+M.getZ(g)*m.z<0&&no(x),n.add(u,x,n.cloth),t.d)for(let[S,y]of[[-.47,.035],[0,.06],[.47,.035],[0,.153]]){let I=l(S*r,y),T=I[c];Kn(n.dot(u,n.plain(t.d),T.p.x+T.n.x*.0085,T.p.y+T.n.y*.0085-f,T.p.z+T.n.z*.0085-d,.016,.016,.003),T.n)}},bell(i,t){let e=i.kit,n=t.c==="rainbow",s=new bt(n?"#FFFFFF":t.c),r=["#F27B7B","#F5C562","#8CC26A","#6FABE3","#B8A6EC"].map(u=>new bt(u));_h(i,.027,(u,f,d,l)=>{if(n){let p=(Math.sin(u)+1)/2*(r.length-1),x=Math.min(r.length-2,Math.floor(p));l.copy(r[x]).lerp(r[x+1],p-x)}else l.copy(s);(Math.abs(f)>.9||d)&&l.multiplyScalar(.84)});for(let u=0;u<8;u++){let f=(u+.5)/8*Ye,d=i.ringOut(f),l=i.ringPt(f).addScaledVector(d,.0175),p=e.dot(i.g,e.flat("#ffffff",.7),l.x,l.y,l.z,.012,.0035,.002);Kn(p,d,i.RU)}let o=i.ringOut(0),a=to(i,i.ringPt(0).addScaledVector(o,.045).addScaledVector(i.RU,-.064),.03),c=e.group(i.g,a.x,a.y,a.z),h=e.plain(vh(t.b));Kn(c,o.clone().add(Pe(0,.2,0))),c.userData.pid=7,e.oval(c,e.std(t.b),0,0,0,.056,.056,.056),e.oval(c,h,0,-.012,.05,.032,.0045,.012),e.oval(c,h,0,-.03,.044,.0065,.014,.009),e.dot(c,e.flat("#ffffff",.75),-.02,.022,.047,.012,.012,.005)},bowtie(i,t){let e=i.kit,n=new bt(As(t.c,"#2A1E2A",.12)),s=i.ringOut(0),r=to(i,i.ringPt(0).addScaledVector(s,.04),.02),o=e.group(i.g,r.x,r.y,r.z);_h(i,.018,(a,c,h,u)=>u.copy(n)),Kn(o,s.clone().add(Pe(0,.25,0))),o.userData.pid=7,bh(i,o,{len:.14,h:.067,c:t.c,knot:.04,knotC:As(t.c,"#FFFFFF",.18),fat:1.1})},pearls(i){let t=i.kit,e=30,n=t.std("#FBF7F2");for(let r=0;r<e;r++){let o=(r+.5)/e*Ye,a=Math.max(0,Math.cos(o)),c=i.ringPt(o).addScaledVector(i.ringOut(o),.028).addScaledVector(i.RU,-.03*a*a);t.oval(i.g,n,c.x,c.y,c.z,.029,.029,.029)}let s=to(i,i.ringPt(0).addScaledVector(i.ringOut(0),.04).addScaledVector(i.RU,-.082),.022);t.oval(i.g,t.std("#F7C9D6"),s.x,s.y,s.z,.035,.035,.035).userData.pid=7},lei(i){let t=i.kit,e=["#F7A9C4","#FFD27A","#FFFFFF","#C9B6F2","#F28C8C"],n=15;for(let s=0;s<n;s++){let r=s/n*Ye,o=i.ringOut(r),a=i.ringPt(r).addScaledVector(o,.04).addScaledVector(i.RU,-.012),c=t.group(i.g,a.x,a.y,a.z);Kn(c,o.clone().addScaledVector(i.RU,.45)),c.userData.pid=s%2?7:4,Mh(i,c,.028,e[s%e.length],"#F5C04A")}},ukiwa(i){let t=i.kit,e=.068,n=96,s=12,r=new bt("#F27B7B"),o=new bt("#FFFFFF"),a=[],c=[];for(let u=0;u<n;u++){let f=u/n*Ye,d=i.ringOut(f);a.push(to(i,i.ringPt(f).addScaledVector(d,.05).addScaledVector(i.RU,-.012),.034)),c.push(d)}let h=i.sheet(s,n,(u,f)=>{let d=Math.round(f*n)%n,l=u*Ye;return a[d].clone().addScaledVector(c[d],e*Math.cos(l)).addScaledVector(i.RU,e*Math.sin(l))},(u,f,d)=>d.copy(Math.floor((f*Ye+Math.PI/6)/(Math.PI/3))%2?r:o),!0,{loop:!0,hard:!0});t.add(i.g,ri(h,i.RING.c[0],i.RING.c[1],i.RING.c[2]),t.paint)}},Nv={head:Object.keys(Tf),face:Object.keys(Af),neck:Object.keys(Ef)};function Cf(i,t){let e={pivots:[],hang:[],hideEars:!1};if(!t)return e;let n=(s,r,o,a,c,h)=>{if(!r||typeof r.kind!="string"||!Object.prototype.hasOwnProperty.call(s,r.kind))return;let u=i.kit.group(o,0,0,0,a),f=e.hideEars,d=e.pivots.length,l=e.hang.length;u.userData.pid=c;try{s[r.kind](h(i,u),r.p&&typeof r.p=="object"?r.p:{},e),e.pivots.push(u)}catch{e.hideEars=f,e.pivots.length=d,e.hang.length=l,u.traverse(x=>{x.geometry&&x.geometry.dispose()}),o.remove(u)}};return n(Tf,t.head,i.head,"wear-head",4,vf),n(Af,t.face,i.head,"wear-face",7,vf),n(Ef,t.neck,i.neckG,"wear-neck",4,A_),e}var{SS:io,clamp:Eh,puffField:Ra,fleeceField:Rf}=Zn,ss=.056,dr={torso:.016,mane:.0215,tail:.02},yn={head:1,earL:2,earR:3,band:4,mane:5,torso:6,tail:7,knot:2,endA:3,endB:7},ur=.07,Ch=i=>!!i&&i.species==="dog"&&i.breedId==="pomeranian",If=i=>Ch(i)&&(i.ear!=="small"||i.coat!=="fluffy"||i.tail!=="plume"||i.legs!=="normal")?Object.assign({},i,{ear:"small",coat:"fluffy",tail:"plume",legs:"normal"}):i,Th=i=>new C(i[0],i[1],i[2]),Pi=new C,so=new C;function Rh(i,t,e,n,s,r){Pi.subVectors(t,i);let o=Pi.length()||1e-6;Pi.multiplyScalar(1/o);let a=Eh(o,Math.abs(e-n)+.012,(e+n)*.992),c=Eh((e*e+a*a-n*n)/(2*e*a),-1,1),h=Math.sqrt(1-c*c);return so.copy(s).addScaledVector(Pi,-s.dot(Pi)),so.lengthSq()<1e-8&&so.set(0,0,1).addScaledVector(Pi,-Pi.z),so.normalize(),r.copy(i).addScaledVector(Pi,e*c).addScaledVector(so,e*h),t.copy(i).addScaledVector(Pi,a),r}function Ah(i,t,e){let n=t[0]-i[0],s=t[1]-i[1],r=t[2]-i[2],o=Math.hypot(n,r),a=Math.sqrt(Math.max(0,e*e-s*s));if(o<=a)return t;let c=a/(o||1);return[i[0]+n*c,t[1],i[2]+r*c]}function Ih(i){let t=i.species==="cat",e=i.legs==="short",n=i.coat,s=n==="smooth"?"none":i.ear==="small"&&n!=="curly"?"big":"mid",r=e?-.03:ur,o=t?[.41,.335,.35]:[.4,.34,.355],a=[0,.835+r,.31],c=t?.92:1,h=t?.92:1,u=(t?.95:1)*(e?1.1:1),f=t?.9:1,d=t?.92:1,l=[.285*c,.245*h,.385*u],p=l[2]-.385,x=-2*p,g=[0,.385+r,-.05-p],m=new C(0,.33+r,.19),M=new C(0,.4+r,-.03-p),S=[.115*c,.15,.145],y=[0,.405+r,.09],I=[s==="big"?.4*c:l[0]+(s==="mid"?.05:.012),.24*h,.25],T=e?[.135,.113,.142,.12]:[.19,.16,.2,.17],b=e?.71:1,w=[0,1,2,3].map(W=>{let z=W%2?-1:1,H=W>=2,B=H?{j0:[z*.15*c,.33+r,-.24+x],foot:[z*.14*c,ss,-.25+x],a:T[2],b:T[3],r:[.1*f,.072*f,.054*f],pole:[0,0,-1],pawR:[.074*d,.047*d,.086*d]}:{j0:[z*.125*c,.33+r,.19],foot:[z*.12*c,ss,.205],a:T[0],b:T[1],r:[.088*f,.068*f,.054*f],pole:[0,0,1],pawR:[.078*d,.048*d,.09*d]},q=new C,nt=Th(B.foot);return Rh(Th(B.j0),nt,B.a,B.b,Th(B.pole),q),B.j1=q.toArray(),B.j2=nt.toArray(),B.paw=[B.j2[0],B.pawR[1],B.j2[2]+.03],B.s=z,B.hind=H,B.hn=H?[z*.18*c,.3+r,-.215+x]:null,B}),_=(W,z,H)=>{let B=si(W-g[0],z-g[1],H-g[2],l[0],l[1],l[2]);if(H>-.2&&(B=xn(B,si(W-y[0],z-y[1],H-y[2],I[0],I[1],I[2]),.07)),H<.05)for(let q of w)q.hn&&(B=xn(B,si(W-q.hn[0],z-q.hn[1],H-q.hn[2],S[0],S[1],S[2]),.06));return B},v=(W,z,H,B,q)=>(q[0]=gh(z,H,B,W.j0,W.j1,W.r[0],W.r[1]),q[1]=gh(z,H,B,W.j1,W.j2,W.r[1],W.r[2]),q[2]=si(z-W.paw[0],H-W.paw[1],B-W.paw[2],W.pawR[0],W.pawR[1],W.pawR[2]),q),E=[0,0,0],P=.52+r,F=(W,z,H,B)=>H>P||z>0!=W.s>0&&Math.abs(z)>.12||Math.abs(B-W.j0[2])>.34?1:(v(W,z,H,B,E),xn(xn(E[0],E[1],.02),E[2],.03)),U=(W,z,H)=>{let B=_(W,z,H);for(let q of w)B=xn(B,F(q,W,z,H),.05);return B},V=n==="fluffy"?Ra(44,.4):n==="long"?Ra(30,1.1):null,D=n==="fluffy"?.062:.046,G=n==="curly"?Rf(!1):null,O=(W,z,H)=>{let B=_(W,z,H),q=1,nt=B;for(let ve of w){let Me=F(ve,W,z,H);Me<q&&(q=Me),nt=xn(nt,Me,.05)}if(!V&&!G||nt>.09||nt<-.09)return nt;let dt=io(q-B,-.01,.05);if(dt<=0)return nt;let St=(W-g[0])/l[0],Ct=(z-g[1])/l[1],Ht=(H-g[2])/l[2],Jt=Math.sqrt(St*St+Ct*Ct+Ht*Ht)||1;if(G)return nt-.3*dt*(G(St/Jt,Ct/Jt,Ht/Jt).r-1);let Se=D*dt*(1-.55*io(-Ct/Jt,.3,.8));return nt-Se*(V(St/Jt,Ct/Jt,Ht/Jt)-.8)},tt=G?(W,z,H)=>{let B=(W-g[0])/l[0],q=(z-g[1])/l[1],nt=(H-g[2])/l[2],dt=Math.sqrt(B*B+q*q+nt*nt)||1;return G(B/dt,q/dt,nt/dt).v}:null,J=s==="big"?{c:[0,.56+r,.24],a:.325,b:.285,tau:.27}:s==="mid"?{c:[0,.56+r,.24],a:.279,b:.25,tau:.27}:{c:[0,.635+r,.175],a:.24,b:.2,tau:.478},ht=W=>{let z={c:W.c,a:W.a,b:W.b,hb:.048,U:[0,Math.cos(W.tau),Math.sin(W.tau)],F:[0,-Math.sin(W.tau),Math.cos(W.tau)]};return{RING:z,RU:new C(...z.U),ringPt:(H,B=new C)=>{let q=z.b*Math.cos(H);return B.set(z.a*Math.sin(H),z.c[1]+q*z.F[1],z.c[2]+q*z.F[2])},ringOut:(H,B=new C)=>{let q=z.b*Math.sin(H),nt=z.a*Math.cos(H),dt=Math.hypot(q,nt);return B.set(q/dt,nt/dt*z.F[1],nt/dt*z.F[2])},ringTan:(H,B=new C)=>{let q=z.a*Math.cos(H),nt=-z.b*Math.sin(H),dt=Math.hypot(q,nt);return B.set(q/dt,nt/dt*z.F[1],nt/dt*z.F[2])}}},It=ht(J),{RING:gt,ringPt:Y,ringOut:ct,ringTan:vt,RU:pt}=It,Bt=s!=="none"?It:ht(t?{c:[0,.54+r,.15],a:.24,b:.24,tau:.45}:{c:[0,.55+r,.16],a:.25,b:.24,tau:.5}),Nt=s==="big"?{rx:.318,rz:.295,cz:.155,cy:.435,dy:.115,d2:.035,bk:.03,tr:.097,t2:.004,st:1.3,sb:.65,amp:.085}:s==="mid"?{rx:.272,rz:.262,cz:.16,cy:.45,dy:.1,d2:.03,bk:.03,tr:.08,t2:.003,st:1.3,sb:.5,amp:.065}:null,Xt={kf:1.8,ks:2.4,kb:1.9,lf:.26,ls:.26,lb:.65,inq:.92,thin:.06},jt=(W,z,H)=>((W-a[0])/o[0])**2+((z-a[1])/o[1])**2+((H-a[2])/o[2])**2,lt=[0,gt.c[1]+gt.U[1]*.07,gt.c[2]+gt.U[2]*.07],Mt=[];if(Nt)for(let W=0,z=32;W<z;W++){let H=W/z*Math.PI*2,B=io(-Math.cos(H),.15,.95),q=Math.max(0,Math.cos(H))**2,nt=Math.max(0,-Math.cos(H))**2,dt=Math.sin(H)**2,St=Xt.lf*q+Xt.ls*dt+Xt.lb*nt,Ct=Math.hypot(Nt.rx*Math.sin(H),Nt.rz*Math.cos(H)),Ht=Nt.rx*Math.sin(H),Jt=Nt.cy+r-Nt.dy*Math.cos(H)+Nt.d2*Math.cos(2*H)-Nt.bk*B,Se=Nt.cz+Nt.rz*Math.cos(H),ve=Nt.tr-Nt.t2*Math.cos(2*H),Me=1+(Xt.kf-1)*q+(Xt.ks-1)*dt+(Xt.kb-1)*nt,ze=St*Nt.rx*Math.sin(H)/Ct,ae=St*Nt.rz*Math.cos(H)/Ct,ot=ve*Me,Lt=ot*ot/(ot+.06),$t=Ht-ze*Lt,wt=Jt+ot,ee=Se-ae*Lt;if(jt($t,wt,ee)>Xt.inq){let Kt=0,ne=1;for(let Z=0;Z<24;Z++){let et=(Kt+ne)/2;jt($t+(lt[0]-$t)*et,wt+(lt[1]-wt)*et,ee+(lt[2]-ee)*et)>Xt.inq?Kt=et:ne=et}let en=$t+(lt[0]-$t)*ne,oe=wt+(lt[1]-wt)*ne,R=ee+(lt[2]-ee)*ne;oe-Jt>ve*.8&&(ot=oe-Jt,Me=ot/ve,Lt=ot*ot/(ot+.06),ze=(Ht-en)/Lt,ae=(Se-R)/Lt)}Mt.push([Ht,Jt,Se,ve,Nt.st+Nt.sb*B,Me,ze,ae])}function N(W,z,H,B){let q=Mt.length,nt=Math.round(Math.atan2(W/Nt.rx,(H-Nt.cz)/Nt.rz)/(Math.PI*2)*q),dt=1e9;for(let St=nt-3;St<nt+3;St++){let Ct=Mt[(St%q+q)%q],Ht=Mt[((St+1)%q+q)%q],Jt=Ht[0]-Ct[0],Se=Ht[1]-Ct[1],ve=Ht[2]-Ct[2],Me=W-Ct[0],ze=z-Ct[1],ae=H-Ct[2],ot=Eh((Me*Jt+ze*Se+ae*ve)/(Jt*Jt+Se*Se+ve*ve),0,1),Lt=ze-Se*ot;Lt<0&&(Lt/=Ct[4]+(Ht[4]-Ct[4])*ot);let $t=Me-Jt*ot,wt=ae-ve*ot;if(B&&Lt>0){let Kt=Lt*Lt/(Lt+.06);$t+=(Ct[6]+(Ht[6]-Ct[6])*ot)*Kt,wt+=(Ct[7]+(Ht[7]-Ct[7])*ot)*Kt,Lt/=Ct[5]+(Ht[5]-Ct[5])*ot}let ee=Math.sqrt($t*$t+Lt*Lt+wt*wt)-(Ct[3]+(Ht[3]-Ct[3])*ot);ee<dt&&(dt=ee)}return dt}let Ot=.03,ut=.1;function Tt(W,z,H,B){let q=z-gt.c[1],nt=H-gt.c[2],dt=q*gt.U[1]+nt*gt.U[2],St=q*gt.F[1]+nt*gt.F[2],Ct=gt.a-.037-(B||0),Ht=gt.b-.037-(B||0),Jt=W/Ct,Se=St/Ht,ve=Math.sqrt(Jt*Jt+Se*Se),Me=Math.sqrt(Jt*Jt/(Ct*Ct)+Se*Se/(Ht*Ht))||1e-6,ze=ve*(ve-1)/Me,ae=Math.abs(dt+Ot)-ut,ot=Math.max(ze,0),Lt=Math.max(ae,0);return Math.min(Math.max(ze,ae),0)+Math.sqrt(ot*ot+Lt*Lt)-.02}let At=Nt?(W,z,H)=>xn(N(W,z,H),Tt(W,z,H),.05):Tt,Zt=Nt?Ra(n==="long"?34:46,.9):null,Ft=Nt&&n==="curly"?Rf(!1):null,L=(W,z,H)=>{let B=z-gt.c[1],q=H-gt.c[2],nt=B*gt.U[1]+q*gt.U[2],dt=B*gt.F[1]+q*gt.F[2],St=Math.atan2(W/gt.a,dt/gt.b),Ct=W-gt.a*Math.sin(St),Ht=dt-gt.b*Math.cos(St);return Math.sqrt(Ct*Ct+nt*nt+Ht*Ht)},A=(W,z,H,B)=>{let q=W/.45,nt=(z-.45-r)/.3,dt=(H-.15)/.4,St=Math.sqrt(q*q+nt*nt+dt*dt)||1;return B[0]=q/St,B[1]=nt/St,B[2]=dt/St,B},$=[0,0,0],rt=Nt?(W,z,H)=>{let B=At(W,z,H);if(B>.09||B<-.09)return B;let q=io(L(W,z,H),.06,.125);return q<=0?B:(A(W,z,H,$),Ft?B-.3*q*(Ft($[0],$[1],$[2]).r-1):B-Nt.amp*q*(Zt($[0],$[1],$[2])-.8))}:Tt,Q=Nt?(W,z,H)=>xn(N(W,z,H,!0),Tt(W,z,H,Xt.thin),.05):null,X=Nt?(W,z,H)=>{let B=N(W,z,H,!0);return B<.09&&B>-.09&&(A(W,z,H,$),B-=Ft?.3*(Ft($[0],$[1],$[2]).r-1):Nt.amp*(Zt($[0],$[1],$[2])-.8)),xn(B,Tt(W,z,H,Xt.thin),.05)}:null,it=Ft?(W,z,H)=>(A(W,z,H,$),Ft($[0],$[1],$[2]).v):null,st=Nt?At:(W,z,H)=>xn(Tt(W,z,H),_(W,z,H),.03),ft=[0,.47+ur,-.4],_t=[0,.47+r,-.4+x],at=(W,z,H)=>(z-=ur,xn(xn(si(W,z-.52,H+.42,.085,.1,.085),si(W,z-.64,H+.4,.165,.16,.16),.08),si(W,z-.72,H+.3,.15,.13,.15),.08)),xt=Ra(24,5.2),mt=(W,z,H)=>{let B=at(W,z,H);if(B>.08||B<-.08)return B;let q=W/.2,nt=(z-ur-.64)/.22,dt=(H+.37)/.22,St=Math.sqrt(q*q+nt*nt+dt*dt)||1;return B-.07*io(z-ur,.5,.58)*(xt(q/St,nt/St,dt/St)-.8)},Dt=.13+r+(.245-l[1]),yt=(W,z)=>W+(z-W)*b,Pt=(T[0]+T[1])*.992,qt=(T[2]+T[3])*.992,te=w.map(W=>{let z=[W.j0[0],W.j0[1]-Dt,W.j0[2]];return W.hind?Ah(z,[W.s*(.15*c+.11*b),.045,yt(-.24,.07)+x],qt):Ah(z,[W.s*.12*c,.045,yt(.19,.5)],Pt)});return{cat:t,short:e,coat:n,ruff:s,UP:r,HR:o,HEAD:a,BC:g,BR:l,back:p,zb:x,kx:c,kleg:b,S0:m,MID:M,HN_R:S,SH:y,SH_R:I,LEGS:w,RING:gt,RU:pt,WEAR:Bt,COL:Nt,TAIL_PIVOT:_t,TAIL_PIVOT0:ft,UP0:ur,coreD:_,legParts:v,legD:F,torsoSmooth:U,torsoPuff:O,coatV:tt,ringPt:Y,ringOut:ct,ringTan:vt,collarD:N,plugD:Tt,maneSmooth:At,manePuff:rt,maneSmoothBare:Q,manePuffBare:X,maneV:it,drapeD:st,tailSmooth:at,tailPuff:mt,lieDrop:Dt,LIE_FOOT:te,lenF:Pt,lenH:qt,reach:Ah,fit:a[1]-r+.34+.1,BEG_PAW:s==="big"?[.105*c,yt(.33,.22),yt(.19,.47)]:[.1*c,yt(.33,.13),yt(.19,.29)],BEG_POLE:s==="big"?[.55,-.5,.65]:[.3,.25,1],STRIDE:.33*b,FAR:.14*b,LEAD:.11*b,FMAX:e?4.4:3.6,LIFT:e?.8:1,bowDrop:Math.min(.17,g[1]-l[1]-.04+1e-9),scrBig:e?.7:.5,scrAt:[gt.a+.175,gt.c[1]-.13,gt.c[2]-.16],groomNod:e?.55:.3,groomDip:e?.08:.03,RC:new C(...gt.c),HEAD_RC:new C(a[0]-gt.c[0],a[1]-gt.c[1],a[2]-gt.c[2])}}var{SS:$e,mixHex:Ph,lumHex:Ia,ball:Fh,puffField:Pf,fleeceField:Ff,ell:Fi,seg:C_,stroke:Pa,arc:Fa,faceNormals:Dh}=Zn,Df=new C(0,0,1);function R_(i,t,e,n,s,r,o,a){let c=new En(i),h=[],u=[],f=[],d=new bt,l=new C,p=new C,x=new C,g=new C;for(let I=0;I<=t;I++){let T=I/t;c.getPointAt(T,g),c.getTangentAt(T,l),p.copy(n).addScaledVector(l,-n.dot(l)).normalize(),x.crossVectors(l,p).normalize();let b=s(T),w=r(T);for(let _=0;_<e;_++){let v=_/e*Math.PI*2,E=o?o(T,v):1,P=Math.cos(v)*b*E,F=Math.sin(v)*w*E;if(h.push(g.x+x.x*P+p.x*F,g.y+x.y*P+p.y*F,g.z+x.z*P+p.z*F),a(T,v,d),u.push(d.r,d.g,d.b),I){let U=(I-1)*e+_,V=(I-1)*e+(_+1)%e,D=U+e,G=V+e;f.push(U,V,D,D,V,G)}}}let m=new Ee;m.setAttribute("position",new ie(h,3)),m.setAttribute("color",new ie(u,3)),m.setIndex(f),m.computeVertexNormals();let M=m.attributes.position,S=m.attributes.normal,y=Math.floor(t/2)*e+Math.floor(e/4);if(c.getPointAt(.5,g),(M.getX(y)-g.x)*S.getX(y)+(M.getY(y)-g.y)*S.getY(y)+(M.getZ(y)-g.z)*S.getZ(y)<0){let I=m.index.array;for(let b=0;b<I.length;b+=3){let w=I[b+1];I[b+1]=I[b+2],I[b+2]=w}let T=S.array;for(let b=0;b<T.length;b++)T[b]=-T[b]}return m}function Lf(i){let{kit:t,root:e,L:n,Z:s,col:r,hex:o,M:a}=i,c=n.colors,h=n.marks||{},u=s.cat,f=s.HR,d=t.seg,l=n.coat,p=l==="fluffy",x=l==="long",g=l==="curly",m=l!=="smooth",M=h.patchL&&c.ear===c.main?h.patchL:c.ear,S=h.patchR&&c.ear===c.main?h.patchR:c.ear,y=Q=>u?Ph(Q,"#F4AEBB",.7):Ph(Q,"#F3C2C9",.55),I=n.face==="mask"?c.face:h.patchL||c.main,T=Ia(I)<.12,b=Ia(h.mask||o.muzzle)<.12?"#F4E6EA":"#3A2A33",w=t.group(e,s.HEAD[0],s.HEAD[1],s.HEAD[2],"head");w.userData.pid=yn.head;let _=t.group(w,0,0,0,"mouth-w"),v=t.group(w,0,0,0,"mouth-o"),E=t.group(w,0,0,0,"blush");v.visible=E.visible=!1;let P=u?.4:.383,F=u?.06:.04,U=(u?{short:109,medium:111,long:113}:{short:112,medium:116,long:119})[n.muzzle]||(u?111:112),V=(100-(U+2))/51,D=u?.6:.58,G=a.spots?[[100,64,4],[140,60,5],[124,72,3.5],[70,94,4],[170,90,4.5]].map(([Q,X,it])=>[(Q-120)/60,(100-X)/51,it/55]):[],O=u?(100-(U-4))/51:(100-(U+2))/51,tt=u?[.63,.63]:[.52,.51],J=(Q,X,it,st)=>{let ft=Q,_t=X,at=$e(it,-.3,.12);st.copy(r.main),a.patchL&&st.lerp(a.patchL,Fi(ft,_t,-.5,.27,.64,.74,.22)),a.patchR&&st.lerp(a.patchR,Fi(ft,_t,.5,.27,.64,.74,.22));let xt=0;if(n.face==="lower")xt=Math.max(Fi(ft,_t,0,-.59,u?.83:.8,.59,.09),$e(-_t,.78,.92));else if(n.face==="mask"){xt=Math.max(Fi(ft,_t,0,-.39,.97,.67),Fi(ft,_t,-.38,.04,.27,.25),Fi(ft,_t,.38,.04,.27,.25),$e(-_t,.75,.9));let mt=.133-.07*(1.06-_t)/.9;_t>.12&&(xt*=$e(Math.abs(ft),mt-.03,mt+.03))}else if(n.face==="hachiware"){let mt=Math.max(-.25,.71-2.6*Math.abs(ft));xt=1-$e(_t-mt,-.05,.05)}else if(n.face==="blaze"){let mt=_t>.39?.085:.085+(.39-_t)*.62;xt=(1-$e(Math.abs(ft)-mt,-.03,.03))*(1-$e(_t,1,1.1)),xt=Math.max(xt,$e(-_t,.8,.95))}if(xt>0&&st.lerp(r.face,xt*at),a.stripes){let mt=0;for(let[Dt,yt]of[[-.133,.63],[0,.67],[.133,.63]]){let Pt=Dt*(.75+.25*$e(_t,.63,.86));mt=Math.max(mt,1-$e(_t>=yt?Math.abs(ft-Pt):Math.hypot(ft-Dt*.75,_t-yt),.03,.05))}for(let Dt of[[-1,-.04,-.77,-.1],[-.97,-.24,-.77,-.24],[1,-.04,.77,-.1],[.97,-.24,.77,-.24]])mt=Math.max(mt,1-$e(C_(ft,_t,...Dt),.03,.05));it<0&&Math.abs(ft)<.42&&(mt=Math.max(mt,(1-$e(Math.abs(_t+.667+.088*(1-(ft/.367)**2)),.03,.05))*(1-$e(Math.abs(ft),.34,.4))*(1-$e(it,-.4,-.05)))),st.lerp(a.stripes,mt)}if(a.spots){let mt=0;for(let[Dt,yt,Pt]of G)mt=Math.max(mt,Fi(ft,_t,Dt,yt,Pt,Pt*1.15,.3));st.lerp(a.spots,mt)}a.brows&&st.lerp(a.brows,Math.max(Fi(ft,_t,-P,.35,.092,.078,.3),Fi(ft,_t,P,.35,.092,.078,.3))*at),a.mask&&st.lerp(a.mask,.92*(1-$e((ft/tt[0])**2+((_t-O)/tt[1])**2,.25,1.05))*at)},ht=p||x?Pf(56,2.1):null,It=g?Ff(!1):null,gt=(Q,X)=>$e(X,.2,.6)*(1-$e(Q,.4,.75)),Y=It?(Q,X,it)=>1+(It(Q,X,it).r-1)*(1-gt(X,it))*1.1:ht?(Q,X,it)=>1+.2*(ht(Q,X,it)-.8)*(1-gt(X,it)):null,ct=Fh(d(88),d(64),Y,(Q,X,it,st)=>{J(Q,X,it,st),It&&st.multiplyScalar(1-(1-It(Q,X,it).v)*(1-gt(X,it)))});t.add(w,ct,t.paint,0,0,0,f[0],f[1],f[2]).name="skull";let vt=(Q,X,it,st=0)=>{let ft=new C(Q,X,it??Math.sqrt(Math.max(0,1-Q*Q-X*X))).normalize(),_t=new C(ft.x*f[0],ft.y*f[1],ft.z*f[2]),at=new C(_t.x/f[0]**2,_t.y/f[1]**2,_t.z/f[2]**2).normalize();return{p:_t.addScaledVector(at,-st),n:at}},pt=[],Bt=u?[.068,.076,.03]:[.06,.07,.03],Nt=Ia(c.eye)>.06,Xt=t.plain(T?"#FFF2EA":"#2E2430");for(let Q of[-1,1]){let{p:X,n:it}=vt(Q*P,F,null,.012),st=t.group(w,X.x,X.y,X.z);st.quaternion.setFromUnitVectors(Df,it.clone().add(new C(0,0,.7)).normalize());let ft=t.group(st,0,0,0,"eye-open"),_t=t.group(st,0,0,.012,"eye-happy"),at=t.group(st,0,0,.012,"eye-closed");T&&t.oval(ft,t.plain(Ph(I,"#ffffff",.42)),0,0,-.004,Bt[0]*1.24,Bt[1]*1.22,Bt[2]*.7),t.oval(ft,t.plain(c.eye),0,0,0,...Bt),Nt&&t.oval(ft,t.plain("#1E1620"),0,-.002,Bt[2]*.72,u?.024:.029,u?.056:.04,.012),t.dot(ft,t.flat("#ffffff"),.022,.028,Bt[2]*.92,.021,.021,.01),t.dot(ft,t.flat("#ffffff",.85),-.022,-.03,Bt[2]*.85,.01,.01,.006),Fa(t,_t,[[-.06,-.013,0],[-.032,.012,.006],[0,.021,.008],[.032,.012,.006],[.06,-.013,0]],.0125,Xt),Fa(t,at,[[-.06,.002,0],[-.03,-.0175,.006],[0,-.0233,.008],[.03,-.0175,.006],[.06,.002,0]],.0115,Xt),_t.visible=at.visible=!1,st.userData.parts={open:ft,happy:_t,closed:at},pt.push(st)}let jt,lt,Mt=1;if(u){let Q=-f[1]*(U-100+6)/51,X=Math.sqrt(1-(Q/f[1])**2)*f[2]-.035;for(let xt of[-1,1])Dh(t.oval(w,t.std(o.muzzle),xt*.052,Q,X,.068,.055,.06),f,.85);Dh(t.oval(w,t.std(o.muzzle),0,Q-.04,X-.01,.05,.035,.045),f,.85);let it=-f[1]*(U-100)/51,st=Math.sqrt(1-(it/f[1])**2)*f[2]+.022,ft=t.add(w,new fi(.034,.036,3),t.plain(c.nose),0,it+.004,st);ft.rotation.set(-Math.PI/2+.25,0,Math.PI),ft.scale.set(1,1,.55);let _t=t.plain(b);Pa(t,w,[[0,it-.014,st-.002],[0,it-.03,st+.004]],.006,_t);for(let xt of[-1,1])Fa(t,_,[[0,it-.03,st+.004],[xt*.02,it-.045,st+.006],[xt*.045,it-.033,st+.002]],.006,_t);t.oval(v,t.plain("#7A2F43"),0,it-.05,st-.012,.044,.026,.02),t.oval(v,t.plain("#F38BA0"),0,it-.064,st-.004,.024,.017,.014);let at=Ia(c.main)<.2?t.flat("#ffffff",.65):t.flat("#3C2837",.45);for(let xt of[-1,1])for(let mt of[-1,0,1])Pa(t,w,[[xt*.07,Q+mt*.012,X+.04],[xt*.2,Q+mt*.03+.006,X+.005],[xt*.3,Q+mt*.05,X-.05]],.0035,at);jt=t.oval(w,t.plain("#F38BA0"),0,Q-.055,X+.03,.026,.014,.03),lt=[0,it-.04,st+.01],Mt=.6}else{let Q={short:.085,medium:.095,long:.145}[n.muzzle]??.085,X={short:[.17,.115,.135],medium:[.18,.125,.16],long:[.185,.13,.21]}[n.muzzle]||[.17,.115,.135],it=-f[1]*({short:.4,medium:.43,long:.46}[n.muzzle]??.4),st=Math.sqrt(1-(it/f[1])**2)*f[2]+Q-X[2],ft=Fh(d(32),d(24),null,(Dt,yt,Pt,qt)=>{qt.copy(r.muzzle),a.mask&&qt.lerp(a.mask,.9*$e(Pt,-.4,.35))});Dh(t.add(w,ft,t.paint,0,it,st,...X),f,.85).name="muzzle";let _t=(Dt,yt,Pt)=>[Dt*X[0],it+yt*X[1],st+Math.sqrt(Math.max(0,1-Dt*Dt-yt*yt))*X[2]+Pt],at=_t(0,.5,-.01),xt=n.muzzle==="short"?.9:1;t.add(w,Fh(d(24),d(16),(Dt,yt)=>1+.13*Math.sin(3*Math.atan2(yt,Dt))*(Dt*Dt+yt*yt)),t.plain(c.nose),at[0],at[1]+.003,at[2],.0585*xt,.0445*xt,.042*xt),t.dot(w,t.flat("#ffffff",.6),-.018*xt,at[1]+.017,at[2]+.031,.014,.008,.005);let mt=t.plain(b);Pa(t,w,[_t(0,.18,.002),_t(0,-.08,.002)],.007,mt);for(let Dt of[-1,1])Fa(t,_,[_t(0,-.08,.002),_t(Dt*.2,-.24,.002),_t(Dt*.42,-.06,.002)],.007,mt);{let Dt=[],yt=[];for(let W=0;W<=5;W++)for(let z=0;z<=12;z++){let H=z/12*2-1,B=-.06-.116*(1-H*H),q=-.06-.52*(1-H*H);if(Dt.push(..._t(.39*H,B+(q-B)*W/5,.005)),W&&z){let nt=W*13+z,dt=nt-1,St=nt-13,Ct=St-1;yt.push(Ct,dt,St,St,dt,nt)}}let te=new Ee;te.setAttribute("position",new ie(Dt,3)),te.setIndex(yt),te.computeVertexNormals(),t.add(v,te,t.plain("#7A2F43"));let k=_t(0,-.6,0);t.oval(v,t.plain("#F38BA0"),k[0],k[1],k[2],.037,.028,.014)}jt=t.oval(w,t.plain("#F38BA0"),0,it-X[1]*.72,st+X[2]*.62,.042,.022,.05),lt=n.muzzle==="short"||!n.muzzle?[0,-.14,.42]:[0,it-.08*X[1]+.005,st+X[2]+.01]}jt.rotation.x=.45,jt.visible=!1;for(let Q of[-1,1]){let X=vt(Q*D,V,null,-.003),it=new Ae().setFromUnitVectors(Df,X.n);t.dot(w,t.flat("#FF9DB2",.45),X.p.x,X.p.y,X.p.z,.0567,.0333,.005).quaternion.copy(it),t.dot(E,t.flat("#FF8FA8",.42),X.p.x+X.n.x*.002,X.p.y+X.n.y*.002,X.p.z+X.n.z*.002,.058,.036,.005).quaternion.copy(it)}let N=t.group(w,0,0,0,"brow-sad");N.visible=!1;for(let Q of[-1,1]){let X=[0,.5,1].map(it=>vt(Q*(P+.134-.234*it),F+.254+.098*it,null,-.004).p.toArray());Pa(t,N,X,.0095,Xt)}let Ot=[],ut=0,Tt=g?Ff(!0):null,At=p||x?Pf(16,3.3):null,Zt=[[1,0],[.94,.2],[.74,.45],[.46,.72],[.16,.94],[.01,1]],Ft=u||n.ear==="small"?Zt:[[.67,0],[.97,.17],[1,.32],[.85,.52],[.54,.78],[.15,.96],[.005,1]],L=Q=>{for(let X=1;X<Ft.length;X++)if(Q<=Ft[X][1]){let it=Ft[X-1],st=Ft[X];return it[0]+(st[0]-it[0])*(Q-it[1])/(st[1]-it[1])}return 0},A=(Q,X,it)=>{let _t=[],at=[];for(let mt=0;mt<=10;mt++){let Dt=mt/10,yt=.16+.64*Dt,Pt=L(yt)*Q,qt=.66*(1-Math.pow(Dt,2.2))*Pt;for(let te=0;te<=8;te++){let k=(te/8*2-1)*qt;if(_t.push(k,yt*X,Math.sqrt(Math.max(0,Pt*Pt-k*k))*it+.004),mt&&te){let W=mt*9+te,z=W-1,H=W-9,B=H-1;at.push(B,H,z,z,H,W)}}}let xt=new Ee;return xt.setAttribute("position",new ie(_t,3)),xt.setIndex(at),xt.computeVertexNormals(),xt},$=(Q,X,it,st,ft=.55,_t="patch")=>{let at=Ft[0][0],xt=[[at*.92,-.6],[at*1.02,-.28],...Ft],mt=t.add(Q,new di(xt.map(([Dt,yt])=>new Rt(Dt*X,yt*it)),22),t.std(st),0,0,0);mt.scale.z=ft,_t==="oval"?t.oval(Q,t.plain(y(st)),0,it*.4,X*ft*.52,X*.5,it*.32,X*.1):_t==="patch"&&t.add(Q,A(X,it,ft),t.plain(y(st)))},rt=n.ear;for(let Q of[-1,1]){let X=Q<0?M:S,it,st,ft=0,_t=0,at=0,xt=!1;if(rt==="pointy"||rt==="big"||rt==="small"){let mt=u?{pointy:[.16,.37,.58,.72,.1,.28],big:[.185,.46,.6,.7,.06,.38],small:[.12,m?.19:.23,.55,.76,.12,.27]}[rt]:{pointy:[.155,.36,.56,.74,.06,.33],big:[.19,.455,.6,.7,.02,.41],small:[.102,.19,.52,.79,.1,.3]}[rt];it=vt(Q*mt[2],mt[3],mt[4],rt==="small"&&m?0:.045),st=t.group(w,it.p.x,it.p.y,it.p.z),at=-Q*mt[5],_t=Q*.28,$(st,mt[0],mt[1],X,rt==="small"&&!u?.68:.55,rt==="small"&&!u?"oval":"patch"),ut=Math.max(ut,it.p.y+mt[1]*Math.cos(mt[5]))}else if(rt==="semi"){it=vt(Q*.6,.72,.04,.04),st=t.group(w,it.p.x,it.p.y,it.p.z),at=-Q*.3,_t=Q*.2,$(st,.13,.16,X,.55,null);let mt=t.group(st,0,.13,.01);mt.rotation.x=2.05,t.oval(mt,t.std(X),0,.06,.012,.105,.075,.028)}else if(rt==="fold")it=vt(Q*.45,.84,.25,.01),st=t.group(w,it.p.x,it.p.y,it.p.z),ft=1.2,at=-Q*.25,t.oval(st,t.std(X),0,.035,0,.1,.065,.035);else{let mt=rt==="long",Dt=mt&&m,yt=vt(Q*.8,.58,-.03,-.012).p,Pt=[vt(Q*.5,.86,-.05,.012).p,yt.clone(),vt(Q,.12,0,-.03).p,new C(Q*(f[0]+.042),mt?-.2:-.13,.002),new C(Q*(f[0]+(mt?.036:.022)),mt?-.4:-.255,.008)];mt&&Pt.push(new C(Q*(f[0]+.016),-.475,.014)),st=t.group(w,yt.x,yt.y,yt.z),xt=!0;for(let q of Pt)q.sub(yt);let qt=mt?Dt?.15:.125:.118,te=mt?Dt?.058:.04:.034,k=q=>Math.pow($e(q,0,.34),.7)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(q-.7)/.3),2.2))),W=(q,nt)=>[Math.cos(nt)*.8,1-2*q,Math.sin(nt)*.8],z=Tt?(q,nt)=>{let dt=W(q,nt),St=Math.hypot(dt[0],dt[1],dt[2]);return 1+1.6*(Tt(dt[0]/St,dt[1]/St,dt[2]/St).r-1)*$e(q,.1,.3)}:At&&mt?(q,nt)=>{let dt=W(q,nt),St=Math.hypot(dt[0],dt[1],dt[2]);return 1+.5*(At(dt[0]/St,dt[1]/St,dt[2]/St)-.8)*$e(q,.1,.3)}:null,H=new bt(X),B=R_(Pt,d(30),d(16),new C(Q,.12,0).normalize(),q=>.012+qt*k(q),q=>.01+te*k(q),z,Tt?(q,nt,dt)=>{let St=W(q,nt),Ct=Math.hypot(St[0],St[1],St[2]);dt.copy(H).multiplyScalar(Tt(St[0]/Ct,St[1]/Ct,St[2]/Ct).v)}:(q,nt,dt)=>dt.copy(H));t.add(st,B,t.paint)}st.rotation.set(ft,_t,at),st.userData.pid=Q<0?yn.earL:yn.earR,Ot.push({g:st,rx:ft,ry:_t,rz:at,floppy:xt})}return{head:w,eyes:pt,ears:Ot,tongue:jt,mouthW:_,mouthO:v,blush:E,brow:N,mouthAt:lt,lickK:Mt,onHead:vt,earTop:ut}}var{SS:Rs,clamp:I_,ball:Uf,puffField:P_,fleeceField:F_,tube:Nf,pidAttr:D_}=Zn,Da=new C(1,0,0),L_=new C(0,1,0),U_=(i,t,e)=>i+(t-i)*e;function Na(i,t){return new En(i.map(n=>new C(n[0],n[1],n[2]))).getSpacedPoints(t-1)}function Of(i){let{kit:t,root:e,pelvisG:n,L:s,Z:r,col:o,M:a,sdfMesh:c}=i,h=t.seg,u=s.colors,f=s.coat,d=r.cat,l=t.group(n,...r.TAIL_PIVOT,"tail");l.userData.pid=yn.tail,l.rotation.order="YXZ";let p=u.tailTip?new bt(u.tailTip):null,x=s.tail,g=f==="fluffy"||f==="long",m={tailG:l,kind:x,dyn:null,kit:t,root:e,pelvisG:n,Z:r,cat:d,hz:x==="plume"?1:x==="curl"?1.1:x==="stub"?1.4:x==="straight"?1:.5,amp:x==="straight"?.5:.28},M=y=>a.stripes?1-Rs(Math.abs(y/.15%1-.5),.16,.24):0,S=(y,I)=>(T,b,w)=>{w.copy(o.tail),I&&a.stripes&&w.lerp(a.stripes,M(T)*(1-Rs(T,.86,.9))*Rs(T,.08,.12)),p&&w.lerp(p,Rs(T,y,y+.08))};if(x==="plume")if(f==="curly"){t.add(l,Nf([[0,-.03,.03],[0,.08,-.03],[0,.17,-.05]],10,8,()=>.036,S(2,!1)),t.paint);let y=F_(!1),I=p||o.tail;t.add(l,Uf(h(32),h(24),(T,b,w)=>y(T,b,w).r,(T,b,w,_)=>_.copy(I).multiplyScalar(y(T,b,w).v)),t.paint,0,.25,-.05,.118,.118,.118),m.pom=!0}else{let y=c(r.tailPuff,r.tailSmooth,[-.26,.38+r.UP0,-.64],[.26,.92+r.UP0,-.1],dr.tail,p?(I,T,b,w,_,v,E)=>E.copy(o.tail).lerp(p,Rs(T-r.UP0,.66,.76)):(I,T,b,w,_,v,E)=>E.copy(o.tail));y.translate(-r.TAIL_PIVOT0[0],-r.TAIL_PIVOT0[1],-r.TAIL_PIVOT0[2]),t.add(l,y,t.paint).name="plume"}else if(x==="curl"){let y=[[0,-.04,.05],[0,0,0],[-.08,.12,-.1],[-.065,.27,-.14],[.044,.35,-.13],[.17,.32,-.11],[.21,.22,-.11],[.16,.17,-.14],[.12,.19,-.156]],I=f==="fluffy"?1.3:f==="long"?1.2:1;t.add(l,Nf(y,h(46),h(14),T=>I*(.062+.05*Math.pow(Math.sin(Math.PI*T),.55)-.06*Rs(T,.79,1)),S(.8,!1)),t.paint).name="curl"}else if(x==="stub"){let y=g?P_(12,4.4):null;t.add(l,Uf(h(20),h(16),y?(I,T,b)=>1+.2*(y(I,T,b)-.8):null,(I,T,b,w)=>w.copy(p||o.tail)),t.paint,0,.03,-.02,.075,.07,.075).name="stub"}else{let y=x==="straight",I=x==="fluffy",T=y?6:8,b=y?[[0,0,0],[0,.08,-.12],[0,.2,-.2],[0,.33,-.24]]:[[0,0,0],[0,.02,-.15],[0,.12,-.27],[0,.3,-.31],[0,.45,-.25],[0,.5,-.17]],w=y?[[0,0,0],[0,.13,-.05],[0,.27,-.07],[0,.4,-.06]]:[[0,0,0],[0,.15,-.07],[0,.32,-.09],[0,.48,-.09],[0,.62,-.06],[0,.68,.01]],_=y?[[0,0,0],[0,0,-.13],[0,-.01,-.27],[0,-.02,-.4]]:[[0,0,0],[0,0,-.17],[0,-.01,-.34],[0,-.02,-.5],[0,-.02,-.66]],v=y?[[0,0,0],[.1,.08,-.07],[.24,.055,-.05],[.36,.085,.05]]:[[0,0,0],[.14,.075,-.1],[.31,.06,0],[.4,.06,.17],[.41,.1,.33],[.37,.26,.4]],E=y?[[0,0,0],[.05,.12,-.1],[.15,.055,-.19],[.28,.055,-.2]]:[[0,0,0],[.09,.11,-.12],[.25,.055,-.15],[.39,.055,-.02],[.43,.055,.17],[.39,.07,.33]],P=y?g?.068:.052:I?.085:.044,F=y?U=>P*(1-.55*Rs(U,.3,1))*(U>.94?Math.sqrt(Math.max(.04,1-((U-.94)/.06)**2)):1):U=>P*(I?1+.25*Math.sin(Math.PI*U):1)*(U>.9?Math.sqrt(Math.max(.03,1-((U-.9)/.1)**2)):1);m.dyn={N:T,dog:y,fat:I,rows:h(y?22:40),radial:h(y?12:14),radius:F,paint:S(y?.78:.82,!y),S:Na(b,T),U:Na(w,T),K:Na(_,T),Ts:v,Ls:E}}return m}function kf(i,t,e){let n=i.dyn;if(!n)return;let{rows:s,radial:r,N:o}=n,a=(s+1)*r,c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),f=[],d=new bt;n.rad=new Float32Array(s+1);for(let g=0;g<=s;g++){let m=g/s;n.rad[g]=n.radius(m);for(let M=0;M<r;M++)if(n.paint(m,M/r,d),d.toArray(u,(g*r+M)*3),g){let S=(g-1)*r+M,y=(g-1)*r+(M+1)%r,I=S+r,T=y+r;f.push(S,y,I,I,y,T)}}n.rad[s]=.001;let l=new Ee;l.setAttribute("position",new Ie(c,3)),l.setAttribute("normal",new Ie(h,3)),l.setAttribute("color",new Ie(u,3)),l.setIndex(f),D_(l,yn.tail);let p=i.kit.add(i.root,l,i.kit.paint);p.name="tail-tube",p.frustumCulled=!1,p.userData.pid=yn.tail,n.mesh=p,n.geo=l;let x=(g,m)=>Na(g.map((M,S)=>S?[m.x+M[0],M[1],m.z+M[2]]:[m.x,m.y,m.z]),o);n.T=x(n.Ts,t),n.Lz=x(n.Ls,e),n.B=Array.from({length:o},()=>new C),n.C=Array.from({length:o},()=>new C),n.P=Array.from({length:s+1},()=>new C)}var Bf=new C,ro=new C,Lh=new C,fr=new C,rs=new C,gi=new C,La=new C,Uh=new Ae,Ua=new Ae,zf=new Ae,Nh=new C;function N_(i,t,e){let n=i.length,s=Math.min(n-2,Math.floor(t)),r=t-s,o=i[Math.max(0,s-1)],a=i[s],c=i[s+1],h=i[Math.min(n-1,s+2)],u=r*r,f=u*r,d=-.5*f+u-.5*r,l=1.5*f-2.5*u+1,p=-1.5*f+2*u+.5*r,x=.5*f-.5*u;return e.set(d*o.x+l*a.x+p*c.x+x*h.x,d*o.y+l*a.y+p*c.y+x*h.y,d*o.z+l*a.z+p*c.z+x*h.z)}function Vf(i,t){let e=i.tailG,n=i.kind,{thP:s,sit:r,lie:o,wAir:a,bounce:c,sad:h,bow:u,tailUp:f,tailBack:d,wave:l,calm:p,tt:x}=t,g=f*(1-r),m=p?0:.06*f*Math.sin(x*40);if(n==="plume"){e.rotation.set(s*.8+.25*o-.2*a+c*1.2-.35*h-.12*u-.32*g-1.25*d,(l*.3*(1-f)+.5*r)*(1-.6*g),(l*.3*(1-f)-(.95-.22*f)*r-.3*o)*(1-.6*g)*(1-.5*d)+m),e.scale.setScalar(1+.22*f);return}if(n==="curl"){e.rotation.set(s*.85+.2*o-.15*a+c*.9-.4*h-.1*u-.15*g-1.1*d,(l*.22*(1-f)+.45*r)*(1-.5*g),(l*.34*(1-f)-.55*r-.25*o)*(1-.5*d)+m),e.scale.setScalar(1+.1*f);return}if(n==="stub"){e.rotation.set(s*.6+c*.8-.25*h-.3*g,l*.55*(1-f),l*.25*(1-f)+m),e.scale.setScalar(1+.15*f);return}let M=i.dyn;if(!M||!M.mesh)return;let S=Math.max(d,t.roll||0),y=M.N,I=i.pelvisG,T=r,b=o*(1-S),w=S*(1-r),_=g*(1-b)*(1-w),v=Math.max(0,1-T-b-w),E=I_(T+b,0,1);Nh.set(i.Z.TAIL_PIVOT[0],i.Z.TAIL_PIVOT[1],i.Z.TAIL_PIVOT[2]);for(let J=0;J<y;J++)Bf.copy(M.S[J]).lerp(M.U[J],_),ro.copy(Bf).multiplyScalar(v).addScaledVector(M.K[J],w).multiplyScalar(1/Math.max(1e-6,v+w)),ro.add(Nh).applyQuaternion(I.quaternion).add(I.position),M.B[J].copy(ro).multiplyScalar(v+w).addScaledVector(M.T[J],T).addScaledVector(M.Lz[J],b).multiplyScalar(1/Math.max(1e-6,v+w+T+b));ro.copy(Nh).applyQuaternion(I.quaternion).add(I.position).sub(M.B[0]);for(let J=0;J<y;J++)M.B[J].addScaledVector(ro,1-J/(y-1)*E);let P=t.amp,F=M.dog?.55:.85,U=1-E;M.C[0].copy(M.B[0]),Uh.identity();for(let J=0;J<y-1;J++){Lh.subVectors(M.B[J+1],M.B[J]),fr.crossVectors(Lh,Da);let ht=fr.length();ht>1e-5?fr.multiplyScalar(1/ht):fr.set(0,0,0),fr.multiplyScalar(U).addScaledVector(L_,E).normalize();let It=M.dog?J===0?1:.32:.42,gt=J/(y-2),Y=P*It*U_(1,.25+.9*gt,E)*Math.sin(t.phase-J*F)+(J===0?m*2:0);Ua.setFromAxisAngle(fr,Y),J===0?Ua.premultiply(zf.setFromAxisAngle(Da,U*(c*1.2-.5*h-.25*a-.12*u))):J<3&&Ua.premultiply(zf.setFromAxisAngle(Da,U*(-.12*h+c*.3))),Uh.multiply(Ua),M.C[J+1].copy(Lh).applyQuaternion(Uh).add(M.C[J])}for(let J=1;J<y;J++){let ht=M.rad[Math.round(J/(y-1)*M.rows)]+.004;M.C[J].y<ht&&(M.C[J].y=ht)}let V=M.rows,D=M.radial,G=M.P,O=M.geo.attributes.position.array,tt=M.geo.attributes.normal.array;for(let J=0;J<=V;J++)N_(M.C,J/V*(y-1),G[J]);for(let J=0;J<=V;J++){rs.subVectors(G[Math.min(V,J+1)],G[Math.max(0,J-1)]).normalize(),J===0?(gi.copy(Da).addScaledVector(rs,-rs.x),gi.lengthSq()<1e-4&&gi.set(0,1,0).addScaledVector(rs,-rs.y),gi.normalize()):gi.addScaledVector(rs,-gi.dot(rs)).normalize(),La.crossVectors(rs,gi);let ht=M.rad[J],It=J*D*3;for(let gt=0;gt<D;gt++){let Y=gt/D*Math.PI*2,ct=Math.cos(Y),vt=Math.sin(Y),pt=gi.x*ct+La.x*vt,Bt=gi.y*ct+La.y*vt,Nt=gi.z*ct+La.z*vt;O[It+gt*3]=G[J].x+pt*ht,O[It+gt*3+1]=G[J].y+Bt*ht,O[It+gt*3+2]=G[J].z+Nt*ht,tt[It+gt*3]=pt,tt[It+gt*3+1]=Bt,tt[It+gt*3+2]=Nt}}M.geo.attributes.position.needsUpdate=!0,M.geo.attributes.normal.needsUpdate=!0}var{SS:ce,clamp:os,clamp01:Be,rgb:B_,mixHex:Bh,lumHex:Gf,lightenHex:Hf,INK:z_,sphereDots:O_,stroke:Wf,bake:k_,stampPids:V_,pidAttr:G_,flattenFace:H_}=Zn;var Oh=af,kh=cf,Vh=lf,oi=i=>new C(i[0],i[1],i[2]),oo=new C,W_=new C,Kv=new Ae,xi=new C(1,0,0),Ba=new C(0,1,0);function Va(i,t,e,n,s,r,o){let a=mf(i,e,n,s);if(gf(a.pos,i,s*.3,1),o!=null)for(let c=1;c<a.pos.length;c+=3)a.pos[c]<o&&(a.pos[c]=o);return xf(a,t,s*.6,r)}function zh(i,t,e,n,s,r={}){let o=[],a=[],c=[],h=new bt,u=t+(s?0:1),f=r.loop?i:i+1;for(let l=0;l<f;l++)for(let p=0;p<u;p++)e(l/i,p/t).toArray(o,o.length),n(l/i,p/t,h),c.push(h.r,h.g,h.b);for(let l=0;l<i;l++)for(let p=0;p<(s?u:u-1);p++)a.push([l*u+p,(l+1)%f*u+p,l*u+(p+1)%u,(l+1)%f*u+(p+1)%u,l,p]);let d=new Ee;if(d.setAttribute("position",new ie(o,3)),d.setAttribute("color",new ie(c,3)),d.setIndex(a.flatMap(([l,p,x,g])=>[l,p,x,x,p,g])),d.computeVertexNormals(),r.hard){let l=d.attributes.normal.array,p=[],x=[],g=[],m=[];a.forEach(([M,S,y,I,T,b],w)=>{n((T+.5)/i,(b+.5)/t,h);for(let _ of[M,S,y,I])p.push(o[_*3],o[_*3+1],o[_*3+2]),x.push(l[_*3],l[_*3+1],l[_*3+2]),g.push(h.r,h.g,h.b);m.push(w*4,w*4+1,w*4+2,w*4+2,w*4+1,w*4+3)}),d.dispose(),d=new Ee,d.setAttribute("position",new ie(p,3)),d.setAttribute("normal",new ie(x,3)),d.setAttribute("color",new ie(g,3)),d.setIndex(m)}return d}function Gh(i,t){let e=t&&t.kind?{neck:t}:t||{},n=e.neck||null,s=If(i),r=s.colors,o=s.marks||{},a=df(1),c=ot=>new bt(ot),h=Ch(s),u=Ih(s),{UP:f,HR:d,HEAD:l,BC:p,BR:x,S0:g,MID:m,HN_R:M,LEGS:S}=u,{RING:y,RU:I,ringPt:T,ringOut:b,ringTan:w}=u.WEAR,_=u.drapeD,v=new pe;v.name="uchinoko3d";let E=r.chest===r.body?Hf(r.body,Gf(r.body)>.7?0:.1):r.chest,P=r.face===r.main?Hf(r.main,Gf(r.main)>.7?0:.16):r.face,F=r.chest!==r.body?Bh(r.body,r.chest,.5):r.body,U=r.body!==r.main&&r.chest!==r.body&&r.paws!==r.body,V=U?r.main:r.body,D={main:c(r.main),body:c(r.body),face:c(r.face),chest:c(E),paws:c(r.paws),muzzle:c(P),ruff:c(F),tail:c(r.tail)},G={};for(let ot of["stripes","spots","patchL","patchR","brows","mask","saddle"])o[ot]&&(G[ot]=c(o[ot]));let O=a.group(v,0,0,0,"chest"),tt=a.group(v,0,0,0,"pelvis"),J=a.group(v,0,0,0,"neck"),ht=S.map((ot,Lt)=>a.group(v,0,0,0,"paw"+Lt)),It=u.ruff==="none"?O:J,gt=Lf({kit:a,root:v,L:s,Z:u,col:D,hex:{chest:E,muzzle:P},M:G}),{head:Y,eyes:ct,ears:vt,tongue:pt,mouthW:Bt,mouthO:Nt,blush:Xt,brow:jt}=gt,lt=!n&&!!u.COL,Mt=Va(lt?u.manePuffBare:u.manePuff,lt?u.maneSmoothBare:u.maneSmooth,[-.52,.2+f,-.32],[.52,.8+f,.62],dr.mane,u.COL?(ot,Lt,$t,wt,ee,Kt,ne)=>{ne.copy(D.body).lerp(D.ruff,(u.ruff==="big"?0:.7)+(u.ruff==="big"?1:.3)*ce($t,-.05,.25)),u.maneV&&ne.multiplyScalar(u.maneV(ot,Lt,$t))}:(ot,Lt,$t,wt,ee,Kt,ne)=>{ne.copy(U?D.main:D.body).lerp(D.chest,.9*ce(Kt,.45,.85)*(1-ce(Math.abs(ot),.11,.2)))}),N=a.add(J,Mt,a.skin);N.name="mane",N.userData.pid=yn.torso;let Ot=n&&n.kind==="scarf"?n.p||{}:null,ut=[];if(Ot){let ot=(Ot.tri||[Ot.c,Ot.c,Ot.c]).map(K=>new bt(K)),Lt=51,$t=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],wt=new C,ee=new C,Kt=zh($t.length,Lt*3,(K,Et)=>{let[Ut,kt]=$t[Math.round(K*$t.length)%$t.length],Wt=Et*Math.PI*2,se=(kt?-.014:.011+.006*(1-Ut*Ut))-.1*Ut*y.hb;return T(Wt,ee).addScaledVector(b(Wt,wt),se).addScaledVector(I,Ut*y.hb).clone()},(K,Et,Ut)=>Ut.copy(ot[Math.floor(Et*Lt+1e-6)%3]),!0,{loop:!0,hard:!0}),ne=a.add(It,Kt,a.cloth);ne.name="band",ne.userData.pid=yn.band;let en=.52,oe=T(en).addScaledVector(b(en),.034).addScaledVector(I,-.012),R=w(en),Z=b(en),et=a.add(It,a.sphere,a.std(Ot.c||"#ffffff"),oe.x,oe.y,oe.z,.052,.047,.04);et.quaternion.setFromRotationMatrix(new de().makeBasis(R,I,Z)),et.userData.pid=yn.knot;let j=[0,0,0,0,0];[[.25,.25,.085,yn.endA,.012],[-.32,.19,.078,yn.endB,0]].forEach(([K,Et,Ut,kt,Wt],se)=>{let Yt=[],he=[],re=oe.clone().addScaledVector(I,-.02).addScaledVector(Z,.012),we=new C(0,-1,0).addScaledVector(Z,.5).addScaledVector(R,K).normalize();for(let ue=0;ue<=14;ue++){ue&&(re.addScaledVector(we,Et/14),we.lerp(oo.set(0,-1,0).addScaledVector(R,K*.35),.3).normalize());for(let Oe=0;Oe<4;Oe++){let on=_(re.x,re.y,re.z)-(.03+Wt);ns(_,re.x,re.y,re.z,.008,j),on<0&&re.addScaledVector(oo.set(j[0],j[1],j[2]),-on)}ns(_,re.x,re.y,re.z,.02,j),Yt.push(re.clone()),he.push(new C(j[0],j[1],j[2]))}let He=a.group(It,oe.x,oe.y,oe.z,"scarf-end"+se),Qt=ue=>W_.subVectors(Yt[Math.min(14,ue+1)],Yt[Math.max(0,ue-1)]).normalize(),Gt=ue=>{let Oe=Qt(ue).clone(),on=new C().crossVectors(Oe,he[ue]).normalize(),an=new C().crossVectors(on,Oe).normalize();return{t:Oe,w:on,n:an}},Ke=Yt.map((ue,Oe)=>Gt(Oe)),ye=ue=>Ut*(.6+.4*ce(ue,0,.3))*.5,rn=zh(14,8,(ue,Oe)=>{let on=Math.round(ue*14),an=Math.round(Oe*8)%8,zn=an>=4,Jn=zn?(7-an)/3:an/3,mr=Ke[on];return Yt[on].clone().sub(oe).addScaledVector(mr.w,(Jn*2-1)*ye(ue)).addScaledVector(mr.n,(zn?-.006:.006)+.008*Math.sin(Jn*Math.PI)*(zn?0:1))},(ue,Oe,on)=>on.copy(ot[[1,2,0][Math.floor(ue*Et/.04)%3]]),!0,{hard:!0}),Tn=a.add(He,rn,a.cloth);Tn.userData.pid=kt;let _n=a.plain(Ot.tri?Ot.tri[0]:Bh(Ot.c,"#2A1E2A",.3)),Li=Ke[14];for(let ue of[-.6,0,.6]){let Oe=Yt[14].clone().sub(oe).addScaledVector(Li.w,ue*ye(1)),on=Oe.clone().addScaledVector(Li.t,.034);Wf(a,He,[Oe.toArray(),on.toArray()],.008,_n).userData.pid=kt}He.userData.pid=kt,ut.push({g:He,ax:0,az:0,vx:0,vz:0,len:Et})})}let Tt=Cf({kit:a,head:Y,neckG:It,HR:d,eyes:ct,sheet:zh,ringPt:T,ringOut:b,ringTan:w,RU:I,RING:y,maneSmooth:_,hang:It===O},{head:e.head,face:e.face,neck:n&&n.kind!=="scarf"?n:null});if(Tt.hideEars&&s.ear!=="pointy"&&s.ear!=="big")for(let ot of vt)ot.floppy||(ot.g.visible=!1);let At=Of({kit:a,root:v,pelvisG:tt,L:s,Z:u,col:D,M:G,sdfMesh:Va}),Zt=At.tailG,Ft=a.plain(Bh(r.paws,z_,.36));S.forEach((ot,Lt)=>{if(ht[Lt].userData.pid=yn.torso,!ot.hind)for(let $t of[-1,1]){let wt=[.62,.3,-.02,-.3].map(ee=>{let Kt=$t*.34,ne=Math.sqrt(Math.max(0,1-Kt*Kt-ee*ee));return[ot.paw[0]+Kt*ot.pawR[0],ot.paw[1]+ee*ot.pawR[1],ot.paw[2]+ne*ot.pawR[2]+.0015]});Wf(a,ht[Lt],wt,.0048,Ft)}}),V_(v),k_(v,new Set([v,O,J,tt,Zt,Y,Bt,Nt,Xt,jt,...ht,...ct,...ct.flatMap(ot=>Object.values(ot.userData.parts)),...vt.map(ot=>ot.g),...ut.map(ot=>ot.g),...Tt.pivots]),new Set([pt])),H_(Y,d);let L=u.ruff==="none"?[.5,.62]:[.36,.52],A=G.spots?O_(34,1.7).filter(ot=>ot[1]>-.4):[],$=!!(G.saddle||o.bodyPatch||G.stripes||G.spots),rt=h&&!$||!U&&!$&&r.paws===V&&!u.coatV&&(u.ruff==="big"||E===r.body),Q=[0,0,0],X=(ot,Lt,$t,wt)=>((Lt-ot.j0[0])*(ot.j1[0]-ot.j0[0])+($t-ot.j0[1])*(ot.j1[1]-ot.j0[1])+(wt-ot.j0[2])*(ot.j1[2]-ot.j0[2]))/(ot.a*ot.a),it=(ot,Lt,$t,wt)=>ot.hind||u.ruff==="big"?1:ce(X(ot,Lt,$t,wt),.1,.6),st=(ot,Lt,$t,wt)=>ce(X(ot,Lt,$t,wt),-.08,.1),ft=(ot,Lt,$t,wt,ee,Kt,ne)=>{let en=1-ce(Math.abs(ot),.11,.2),oe=Lt-f,R=Math.max(ce(-ee,.45,.85)*ce(oe,.1,.17)*en,ce(Kt,.45,.85)*(1-ce(oe,L[0],L[1]))*ce(oe,.16,.22)*en);if(rt){ne.copy(D.body).lerp(D.chest,.9*R);return}let Z=u.coreD(ot,Lt,$t),et=1,j=0;for(let Qt=0;Qt<4;Qt++){let Gt=u.legD(S[Qt],ot,Lt,$t);Gt<et&&(et=Gt,j=Qt)}let K=ce(Z-et,-.035,.03),Et=j<2&&u.ruff!=="big"?(1-ce(et-Z,.035,.08))*st(S[j],ot,Lt,$t):0,Ut=(1-K)*(1-Et),kt=(ot-p[0])/x[0],Wt=(Lt-p[1])/x[1],se=($t-p[2])/x[2],le=Math.sqrt(kt*kt+Wt*Wt+se*se)||1,Yt=kt/le,he=Wt/le,re=se/le;ne.copy(D.body);let we=0,He=0;if(U||G.saddle){for(let Qt of S)Qt.hn&&(we=Math.max(we,1-ce(si(ot-Qt.hn[0],Lt-Qt.hn[1],$t-Qt.hn[2],M[0],M[1],M[2]),.02,.09)));K>0&&S[j].hind&&(u.legParts(S[j],ot,Lt,$t,Q),He=K*(1-ce(Q[0]-Q[1],-.03,.03)))}if(U){let Qt=re-.15,Gt=.07-(Qt<0?.58:.46)*Qt*Qt,Ke=ce(he-Gt,-.1,.1)*(1-ce(re,.45,.75)*(1-ce(Math.abs(Yt),.3,.55)))*Ut;ne.lerp(D.main,1-Math.max(Ke,we,He))}if(G.saddle){let Qt=Math.max(0,-re-.2),Gt=.25-.8*Qt*Qt;ne.lerp(G.saddle,Math.max(ce(he-Gt,-.13,.13)*(1-ce(re,.62,.9))*Ut,we,He))}if(o.bodyPatch){let Qt=(Gt,Ke,ye,rn)=>{let Tn=Math.cos(rn*Math.PI/180);return ce((Yt*Gt+he*Ke+re*ye)/Math.hypot(Gt,Ke,ye),Tn-.05,Tn+.05)*Ut};G.patchR&&(ne.lerp(G.patchR,Qt(.8,.3,.1,36)),ne.lerp(G.patchR,Qt(-.45,.65,-.6,22))),G.patchL&&(ne.lerp(G.patchL,Qt(-.8,-.12,-.5,27)),ne.lerp(G.patchL,Qt(-.75,-.3,.45,18)))}if(ne.lerp(D.chest,.9*R*(1-Et)),G.stripes){let Qt=ce(he,-.3,-.05)*(1-ce(re,.42,.62))*(1-ce(-re,.72,.9)*(1-ce(he,.35,.6))),Gt=re*3.1-.28*(1-he)*(1-he),Ke=1-ce(Math.abs((Gt%1+1)%1-.5),.16,.24),ye=(1-ce(Math.abs(Yt),.07,.12))*ce(he,.8,.88)*(1-ce(re,.5,.7));if(ne.lerp(G.stripes,Math.max(Ke*Qt,ye)*Ut),!u.short&&K>0){let rn=S[j],Tn=(rn.j0[1]-Lt)/(rn.j0[1]-ss);ne.lerp(G.stripes,Math.max(1-ce(Math.abs(Tn-.6),.035,.06),1-ce(Math.abs(Tn-.76),.035,.06))*K)}}if(G.spots){let Qt=0;for(let Gt of A){let Ke=1-(Yt*Gt[0]+he*Gt[1]+re*Gt[2]);Qt=Math.max(Qt,1-ce(Ke,.008,.016))}ne.lerp(G.spots,Qt*(1-ce(re,.5,.7))*Ut)}r.paws!==V&&K>0&&(u.legParts(S[j],ot,Lt,$t,Q),ne.lerp(D.paws,K*ce(Q[1]-Q[2],-.02,.025))),u.coatV&&ne.multiplyScalar(1-(1-u.coatV(ot,Lt,$t))*Ut)},_t=Va(u.torsoPuff,u.torsoSmooth,[-.46,-.03,-.54+Math.min(0,u.zb)],[.46,.72+f,.46],dr.torso,ft,.0015),at=_t.attributes.position.count,xt=_t.attributes.position.array,mt=new Uint16Array(at*4),Dt=new Float32Array(at*4),yt=16,Pt=new Float32Array(yt),qt=[0,0,0],te=[9,9,9,9];for(let ot=0;ot<at;ot++){let Lt=xt[ot*3],$t=xt[ot*3+1],wt=xt[ot*3+2];Pt.fill(0);let ee=u.coreD(Lt,$t,wt),Kt=0;for(let oe=0;oe<4;oe++)te[oe]=Lt>0!=S[oe].s>0&&Math.abs(Lt)>.1?9:(u.legParts(S[oe],Lt,$t,wt,qt),xn(xn(qt[0],qt[1],.02),qt[2],.03));if(S.forEach((oe,R)=>{if(te[R]>8)return;u.legParts(oe,Lt,$t,wt,qt);let Z=te[R],et=1;for(let Wt=0;Wt<4;Wt++)Wt!==R&&(et*=ce(te[Wt]-Z,-.02,.02));let j=ce(ee-Z,-.035,.03)*et,K=0;j*=it(oe,Lt,$t,wt),oe.hn&&(K=1-ce(si(Lt-oe.hn[0],$t-oe.hn[1],wt-oe.hn[2],M[0],M[1],M[2]),-.03,.05));let Et=ce(qt[0]-qt[1],-.03,.03),Ut=ce(qt[1]-qt[2],-.02,.025),kt=2+R*3;Pt[kt]=j*(1-Et),Pt[kt+1]=j*Et*(1-Ut),Pt[kt+2]=j*Et*Ut,Kt+=Pt[kt]+Pt[kt+1]+Pt[kt+2],oe.hn&&(Pt[12+R]=K*(1-j),Kt+=Pt[12+R])}),Kt>1){for(let oe=2;oe<yt;oe++)Pt[oe]/=Kt;Kt=1}let ne=1-ce(wt+u.back,-.17,.06);Pt[0]=(1-Kt)*(1-ne),Pt[1]=(1-Kt)*ne;let en=0;for(let oe=0;oe<4;oe++){let R=0;for(let Z=1;Z<yt;Z++)Pt[Z]>Pt[R]&&(R=Z);mt[ot*4+oe]=R,Dt[ot*4+oe]=Pt[R],en+=Pt[R],Pt[R]=-1}for(let oe=0;oe<4;oe++)Dt[ot*4+oe]=Math.max(0,Dt[ot*4+oe])/en}_t.setAttribute("skinIndex",new Ie(mt,4)),_t.setAttribute("skinWeight",new Ie(Dt,4)),G_(_t,yn.torso);let k=[],W=ot=>{let Lt=new Fr;return Lt.name=ot,v.add(Lt),k.push(Lt),Lt},z=W("b-chest"),H=W("b-pelvis"),B=S.map((ot,Lt)=>({L:ot,upper:W("b-up"+Lt),lower:W("b-low"+Lt),paw:W("b-paw"+Lt),j0:oi(ot.j0),j1:oi(ot.j1),j2:oi(ot.j2),dirU:oi(ot.j1).sub(oi(ot.j0)).normalize(),dirL:oi(ot.j2).sub(oi(ot.j1)).normalize(),pole:oi(ot.pole),home:oi(ot.j2)})),q=[W("b-hn2"),W("b-hn3")];v.updateMatrixWorld(!0);let nt=new na(k),dt=new rr(_t,a.skin);dt.name="torso",dt.castShadow=!0,dt.receiveShadow=!1,dt.frustumCulled=!1,v.add(dt),dt.bind(nt,new de);let St=[];for(let ot=0;ot<at;ot++){let Lt=xt[ot*3],$t=xt[ot*3+1],wt=xt[ot*3+2];wt<p[2]&&u.coreD(Lt,$t,wt)<.015&&St.push(Lt,$t,wt)}let Ct=.1,Ht=ot=>{let Lt=new Ae().setFromAxisAngle(xi,-ot),$t=new Ae().setFromAxisAngle(xi,-(ot+Ct)),wt=m.clone().sub(g).applyQuaternion(Lt).add(g),ee=9;for(let Kt=0;Kt<St.length;Kt+=3)oo.set(St[Kt],St[Kt+1],St[Kt+2]).sub(m).applyQuaternion($t).add(wt),oo.y<ee&&(ee=oo.y);return ee},Jt=0,Se=1.2;for(let ot=0;ot<22;ot++){let Lt=(Jt+Se)/2;Ht(Lt)>.012?Jt=Lt:Se=Lt}let ve=Jt,Me=.4,ze=Math.max(0,.012-Ht(ve+Me)),ae=S.map(ot=>{if(!ot.hind)return[ot.s*.09*u.kx,ss,ot.foot[2]-.005];let Lt=new Ae().setFromAxisAngle(xi,-ve),$t=new Ae().setFromAxisAngle(xi,-(ve+Ct)),wt=m.clone().sub(g).applyQuaternion(Lt).add(g),ee=oi(ot.j0).sub(m).applyQuaternion($t).add(wt);return u.reach(ee.toArray(),[ot.s*(Math.abs(ee.x)+.155*u.kleg),ss,ee.z+.17*u.kleg],u.lenH)});{let ot=new Ae().setFromAxisAngle(xi,-ve),Lt=new Ae().setFromAxisAngle(xi,-(ve+Ct)),$t=m.clone().sub(g).applyQuaternion(ot).add(g);kf(At,oi(u.TAIL_PIVOT).sub(m).applyQuaternion(Lt).add($t),new C(u.TAIL_PIVOT[0],u.TAIL_PIVOT[1]-u.lieDrop,u.TAIL_PIVOT[2]))}return ff(v,a.ink),v.userData.height=.33+f,v.userData.ink=a.ink,v.userData.flats=a.flats,v.userData.size={H:.33+f,BW:x[0],BH:x[1],BL:x[2],HR:d,headY:l[1],headZ:l[2],top:l[1]+d[1]+.2,fit:u.fit,mouth:gt.mouthAt,topY:Math.max(.36,gt.earTop-.11)},v.userData.rig3={Z:u,head:Y,eyes:ct,ears:vt,tongue:pt,tongue0:pt.position.clone(),lickK:gt.lickK,mouthAt:gt.mouthAt,mouthW:Bt,mouthO:Nt,blush:Xt,brow:jt,chestG:O,pelvisG:tt,neckG:J,pawG:ht,tailG:Zt,tail:At,ends:ut,hang:Tt.hang,hangK:It===O?K_:0,bChest:z,bPelvis:H,legRig:B,hnBones:q,skeleton:nt,skin:dt,sitC:ve,sitP:Ct,sitFoot:ae,begA:Me,begLift:ze,lieDrop:u.lieDrop,seed:B_(r.main)[0]%17/10,st:null},Ha(v,0,0,{sit:0}),v}function Ga(i){let t=i.userData.rig3;t&&t.skeleton&&t.skeleton.dispose(),of(i)}var pr=.58,X_=[0,.5,.56,.06],Ze=new C,Ue=new C,za=new C,ai=new C,ci=new C,ao=new C,me=new C,Di=new Ae,Is=new Ae,Oa=new Ae,ka=new Ae,co=new C,q_=new C,Y_=new C,Z_=.5,K_=.5,ke=(i,t,e)=>i+(t-i)*e;function J_(i){return{phi:0,v:0,dropF:0,dropH:0,legs:i.legRig.map(t=>({p:t.home.clone(),sw:null,cyc:-1,lift:0,pitch:0})),bounce:0,bounceV:0,lastBy:0,wagT:0}}function $_(i,t,e,n,s,r,o){let a=Math.max(1,Math.ceil(o/.012)),c=o/a;for(let h=0;h<a;h++)i[e]+=(-s*s*(i[t]-n)-2*r*s*i[e])*c,i[t]+=i[e]*c}function Ha(i,t,e,n={}){let s=i.userData.rig3;if(!s)return;let r=s.Z,o=r.S0,a=r.MID,c=r.kleg,h=s.st||(s.st=J_(s)),u=!!n.calm,f=u?0:t;e=os(e||0,0,.1);let d=Be(n.lie),l=Be(n.sit)*(1-d),p=Be(n.sleep),x=n.happy||0,g=Math.max(0,n.air||0),m=ce(g,.03,.14),M=Be(n.crouch),S=Be(n.land),y=(1-l)*(1-d),I=Be(n.beg)*l,T=Be(n.bow)*y*(1-m),b=Be(n.headDrop)*(1-m),w=Be(n.sad),_=Be(n.wag),v=Be(n.free),E=Be(n.curl),P=Be(n.pawUp),F=Be(n.pawHigh),U=n.pawSide?1:0,V=Be(n.scratch)*l,D=Be(n.tailUp),G=Be(n.tailBack),O=Be(n.groom)*l,tt=os(n.wipe||0,0,1.2),J=Be(n.nib),ht=n.dx||0,It=n.dz||0,gt=n.dth||0,Y=Math.cos(gt),ct=Math.sin(gt),vt=e>0?ht/e:0,pt=e>0?It/e:0,Bt=e>0?gt/e:0,Nt=Math.hypot(vt,pt),Xt=Nt+Math.abs(Bt)*.2;h.v+=(Nt-h.v)*(1-Math.exp(-e*10));let jt=y<.5||m>.5||v>.5,lt=Xt>.05&&!jt,Mt=os(Xt/r.STRIDE,1.5,r.FMAX);lt&&(h.phi+=Mt*e);let N=0;for(let B of h.legs)B.sw&&N++;let Ot=B=>{let q=B.x-ht,nt=B.z-It;B.x=q*Y-nt*ct,B.z=q*ct+nt*Y};h.legs.forEach((B,q)=>{let nt=s.legRig[q].home;B.sw?Ot(B.sw.from):Ot(B.p);let dt=h.phi+X_[q],St=Math.floor(dt),Ct=dt-St;if(!B.sw){let Ht=Math.hypot(B.p.x-nt.x,B.p.z-nt.z);(lt?Ct>=pr&&B.cyc!==St||Ht>r.FAR:Ht>.02&&N===0)?(B.sw={t:0,dur:lt?Math.max(.1,(1-(Ct>=pr?Ct:pr))/Mt):.15,from:B.p.clone(),lift:(lt?.034+.04*Be(h.v/.8):.026)*r.LIFT},B.cyc=St,N++):(B.pitch=lt?.3*ce(Ct,pr-.1,pr):0,B.lift=0)}if(B.sw){let Ht=B.sw;Ht.t+=e/Ht.dur;let Jt=Be(Ht.t),Se=Jt*Jt*(3-2*Jt),ve=0,Me=0;if(lt){let ze=pr/(2*Mt);ve=(vt+Bt*nt.z)*ze,Me=(pt-Bt*nt.x)*ze;let ae=Math.hypot(ve,Me);ae>r.LEAD&&(ve*=r.LEAD/ae,Me*=r.LEAD/ae)}B.p.x=Ht.from.x+(nt.x+ve-Ht.from.x)*Se,B.p.z=Ht.from.z+(nt.z+Me-Ht.from.z)*Se,B.lift=Ht.lift*Math.pow(Math.sin(Math.PI*Math.pow(Jt,.85)),.9),B.pitch=.55*(1-Jt)*Math.sin(Math.PI*Math.pow(Jt,.6))+.3*(1-ce(Jt,0,.25))-.2*ce(Jt,.5,.85)*(1-ce(Jt,.88,1)),Ht.t>=1&&(B.sw=null,B.lift=0,B.pitch=0)}});let ut=ce(h.v,.04,.35)*y*(1-m),Tt=h.phi*Math.PI*2,At=u?0:Math.sin(f*(p>.5?1.5:2.3)),Zt=s.sitC*l+s.begA*I,Ft=(s.sitC+s.sitP)*l+s.begA*I,L=Math.cos(Tt-.44*Math.PI*2),A=ut*(.012+.014*(1+Math.cos(2*Tt-1.04*Math.PI)))*c,$=-s.lieDrop*d+g-.05*M-.05*Math.sin(Math.PI*S)+.003*At*(1-m)-A+s.begLift*I-r.bowDrop*T-.035*b*y;Di.setFromAxisAngle(xi,-Zt-.04*M+.05*m+.46*T+.1*b*y).premultiply(Oa.setFromAxisAngle(Ba,.03*ut*L)),Is.setFromAxisAngle(xi,-Ft+.06*M-.08*m+.12*T).premultiply(Oa.setFromAxisAngle(Ba,-.075*ut*L)),ci.copy(o),ci.x+=.006*ut*Math.sin(Tt-.3),ci.y+=$,ci.z+=-.012*l,ao.copy(a).sub(o).applyQuaternion(Di).add(ci);let rt=0,Q=0;jt||s.legRig.forEach((B,q)=>{let nt=h.legs[q];if(nt.sw)return;let dt=!B.L.hind,St=(B.L.a+B.L.b)*.985;dt?Ze.copy(B.j0).sub(o).applyQuaternion(Di).add(ci):Ze.copy(B.j0).sub(a).applyQuaternion(Is).add(ao);let Ct=(Ze.x-nt.p.x)**2+(Ze.z-nt.p.z)**2,Ht=Ze.y-(ss+Math.sqrt(Math.max(0,St*St-Ct)));dt?rt=Math.max(rt,Ht):Q=Math.max(Q,Ht)});let X=1-Math.exp(-e*28);h.dropF+=(Math.min(.06,rt)-h.dropF)*X,h.dropH+=(Math.min(.06,Q)-h.dropH)*X,ci.y-=h.dropF,ao.y-=h.dropH,s.bChest.quaternion.copy(Di),s.bChest.position.copy(ci).sub(me.copy(o).applyQuaternion(Di)),s.bPelvis.quaternion.copy(Is),s.bPelvis.position.copy(ao).sub(me.copy(a).applyQuaternion(Is)),s.chestG.position.copy(s.bChest.position),s.chestG.quaternion.copy(Di),s.pelvisG.position.copy(s.bPelvis.position),s.pelvisG.quaternion.copy(Is);let it=s.head,st=.13*p;ka.setFromAxisAngle(xi,-Z_*Zt-.04*M+.05*m+.2*T+.3*b).premultiply(Oa.setFromAxisAngle(Ba,.03*ut*L)),co.copy(r.RC).sub(o).applyQuaternion(Di).add(ci),co.y-=.07*p+.07*b,co.z+=.02*p+.03*b,s.neckG.quaternion.copy(ka),s.neckG.position.copy(co).sub(me.copy(r.RC).applyQuaternion(ka)),me.copy(r.HEAD_RC).applyQuaternion(ka).add(co);let ft=Be(n.chew),_t=Math.sin(f*19);it.position.set(me.x*.5,me.y-(st-.07*p)+.004*At-.15*b+.008*ft*_t,me.z+.03*p+.07*b),n.headOff&&(it.position.x+=n.headOff[0],it.position.y+=n.headOff[1],it.position.z+=n.headOff[2]),it.rotation.set((n.pitch||0)+.028*ut*Math.sin(Tt*2+.6)+.1*p+.05*M-.06*m+.62*b+.1*w+.03*ft*_t+(ut>.1?0:.012*Math.sin(f*1.65)),n.yaw||0,(n.roll||0)+(ut>.1||p>.1?0:.03*Math.sin(f*1.34))),O>0&&(it.position.y-=r.groomDip*O,it.rotation.x+=r.groomNod*O),s.legRig.forEach((B,q)=>{let nt=h.legs[q],dt=B.L,St=!dt.hind;St?Ze.copy(B.j0).sub(o).applyQuaternion(Di).add(ci):Ze.copy(B.j0).sub(a).applyQuaternion(Is).add(ao);let Ct=nt.pitch;if(Ue.set(nt.p.x,ss+nt.lift+Math.max(0,.1*Math.sin(nt.pitch)),nt.p.z),ai.copy(B.pole),l>0){let ae=s.sitFoot[q];Ue.x=ke(Ue.x,ae[0],l),Ue.z=ke(Ue.z,ae[2],l),Ue.y=ke(Ue.y,ae[1],l)+.03*Math.sin(Math.PI*l),St||ai.lerp(me.set(dt.s*.6,.7,.2),l)}if(d>0){let ae=r.LIE_FOOT[q];Ue.x=ke(Ue.x,ae[0],d),Ue.z=ke(Ue.z,ae[2],d),Ue.y=ke(Ue.y,ae[1],d),St?ai.lerp(me.set(dt.s*.3,.9,.3),d):ai.lerp(me.set(dt.s*.9,.35,0),d)}if(St&&I>0&&(me.set(dt.s*r.BEG_PAW[0],r.BEG_PAW[1]+r.UP,r.BEG_PAW[2]).sub(o).applyQuaternion(Di).add(ci),me.y+=.03*Math.sin(f*9+(dt.s>0?0:Math.PI))*os(n.paw||0,0,3),Ue.lerp(me,I),Ct=ke(Ct,1.05,I),ai.lerp(me.set(dt.s*r.BEG_POLE[0],r.BEG_POLE[1],r.BEG_POLE[2]),I)),St&&T>0&&(Ue.z+=.15*c*T,Ue.x+=dt.s*.02*T),v>0){let ae=E*Be(n.paw)*Math.sin(f*7+(dt.s>0?0:Math.PI)+(St?0:1.3));St?me.set(Ze.x+dt.s*.03*E,Ze.y-ke(.33,.2,E)*c+.03*ae,Ze.z+ke(.07,.14,E)*c+.025*ae):me.set(Ze.x+dt.s*.09*E,Ze.y-ke(.35,.21,E)*c+.015*ae,Ze.z+ke(-.06,.1,E)*c+.01*ae),Ue.lerp(me,v),Ct=ke(Ct,ke(.3,.95,E),v),St?ai.lerp(me.set(dt.s*.2,-.2,1),v):ai.lerp(me.set(dt.s*.3,.1,-1),v)}let Ht=1;if(!St&&dt.s>0&&V>0){let ae=u?0:Math.sin(f*30);Ht=1+r.scrBig*V,me.set(r.scrAt[0],r.scrAt[1]+.05*ae,r.scrAt[2]+.03*Math.cos(f*30)),Ue.lerp(me,V),Ct=ke(Ct,-.5,V),ai.lerp(me.set(.6,-.3,-.6),V)}m>0&&(me.copy(Ze),me.y-=(St?.25:.24)*c,me.z+=(St?.11:-.12)*c,Ue.lerp(me,m),Ct=ke(Ct,St?.5:.65,m)),St&&q===U&&P>0&&(me.set(Ze.x+dt.s*ke(.07,.2,F)*c,Ze.y+ke(-.02,.25,F)*c,Ze.z+ke(.33,.14,F)*c),Ue.lerp(me,P),Ct=ke(Ct,ke(.15,-1.1,F),P),ai.lerp(me.set(dt.s*.5,-.8,.3),P));let Jt=1,Se=B.dirU,ve=B.dirL,Me=1,ze=1;if(St&&q===0&&O>0){let ae=r.HR,ot=s.mouthAt,Lt=Math.min(1,tt),$t=ke(.03,.11,Lt)+.02*Math.max(0,tt-1),wt=ke(ot[1]-.035,-.01,Lt)+.05*Math.max(0,tt-1),ee=ae[2]*Math.sqrt(Math.max(.05,1-($t/ae[0])**2-(wt/ae[1])**2));me.set($t,wt+.02*J,ke(ot[2]+.03,ee+.045,Lt)+.03*Math.sin(Math.PI*Lt)).applyQuaternion(it.quaternion).add(it.position),Ue.lerp(me,O),Ct=ke(Ct,-1.4+it.rotation.x,O),ai.lerp(me.set(.7,-.6,.25),O),Jt=os(Ze.distanceTo(Ue)/((dt.a+dt.b)*.94),1,2.2),Jt>1&&(Se=q_.set(B.dirU.x,B.dirU.y*Jt,B.dirU.z),Me=Se.length(),Se.multiplyScalar(1/Me),ve=Y_.set(B.dirL.x,B.dirL.y*Jt,B.dirL.z),ze=ve.length(),ve.multiplyScalar(1/ze))}if(me.copy(Ue),Rh(Ze,Ue,dt.a*Ht*Me,dt.b*Ht*ze,ai,za),nt.err=me.distanceTo(Ue),B.upper.scale.set(Ht,Ht*Jt,Ht),B.lower.scale.set(Ht,Ht*Jt,Ht),B.paw.scale.setScalar(Ht),B.upper.quaternion.setFromUnitVectors(Se,me.subVectors(za,Ze).normalize()),me.copy(B.j0).multiplyScalar(Ht),me.y*=Jt,B.upper.position.copy(Ze).sub(me.applyQuaternion(B.upper.quaternion)),!St){let ae=s.hnBones[q-2],ot=1+.36*l;ae.quaternion.copy(Is).slerp(B.upper.quaternion,.35),ae.scale.setScalar(ot),ae.position.copy(Ze).sub(me.copy(B.j0).multiplyScalar(ot).applyQuaternion(ae.quaternion)),ae.position.x+=dt.s*.07*r.kx*l}B.lower.quaternion.setFromUnitVectors(ve,me.subVectors(Ue,za).normalize()),me.copy(B.j1).multiplyScalar(Ht),me.y*=Jt,B.lower.position.copy(za).sub(me.applyQuaternion(B.lower.quaternion)),B.paw.quaternion.setFromAxisAngle(xi,Ct),!St&&l>0&&B.paw.quaternion.premultiply(Oa.setFromAxisAngle(Ba,dt.s*.32*l)),B.paw.position.copy(Ue).sub(me.copy(B.j2).multiplyScalar(Ht).applyQuaternion(B.paw.quaternion)),s.pawG[q].position.copy(B.paw.position),s.pawG[q].quaternion.copy(B.paw.quaternion),s.pawG[q].scale.setScalar(Ht)});let at=$-h.dropF,xt=e>0?os((at-h.lastBy)/e,-3,3):0;h.lastBy=at,$_(h,"bounce","bounceV",u?0:-xt*.05,16,.32,e);let mt=s.tail,Dt=x>.3||_>.3,yt=Be(n.tailSway),Pt=(Dt?7.4:ut>.5?6:3.4)*mt.hz;h.wagT+=e*(yt>0?ke(Pt,Math.max(Pt,2.6),yt):Pt)*(u?0:1);let qt=(1-.9*p)*(1-.7*w),te=yt>0?Math.sin(h.wagT)*Math.max((Dt?1:.55)*qt,yt):Math.sin(h.wagT)*(Dt?1:.55)*(1-.9*p)*(1-.7*w);Vf(mt,{thP:Ft,sit:l,lie:d,wAir:m,bounce:h.bounce,sad:w,bow:T,tailUp:D,tailBack:G,roll:Be(n.rolled),wave:te,calm:u,tt:f,phase:h.wagT,amp:Math.max(mt.amp*(Dt?1:.55)*qt,.5*yt)*(1-D)}),s.ears.forEach((B,q)=>{let nt=q?1:-1,dt=n.ear?Math.sin(n.ear*Math.PI*5)*.24*(1-n.ear):0;if(B.floppy){let St=os(h.bounce*2.6+ut*.05*(1+Math.sin(Tt*2+q*1.3))+.3*m,-.02,.7);B.g.rotation.set(B.rx+ut*.07*Math.sin(Tt*2+.5+q)-.05*w,B.ry,B.rz+nt*St+(q===0?dt*.5:0)+nt*.012*(1+Math.sin(f*1.1+q)))}else B.g.rotation.set(B.rx-h.bounce*2.2-.22*w,B.ry,B.rz+(q===0?dt:0)-nt*(x>.5?.07:0)-nt*.3*w+nt*.02*Math.sin(f*1.1+q))});let k=s.hangK*Zt;s.ends.forEach((B,q)=>{let nt=os(h.bounce*3.2+ut*.05*Math.sin(Tt*2+q)+.5*m,-.03,.9);B.g.rotation.set(-nt*.8+k,0,nt*.5+ut*.04*Math.sin(Tt+q*1.3))});for(let B of s.hang)B.rotation.x=k;let W=u?0:Math.max(0,1-Math.abs((f+s.seed)%4.3-3.6)/.11),z=p>.5||n.eyes==="closed"?"closed":x>.5||n.eyes==="happy"||n.eyes==="smile"?"happy":"open",H=p>.5?!1:ft>.5?_t>.1:(n.mouth||0)>.5||z==="happy"&&(x>.5||n.eyes==="happy");for(let B of s.eyes){let q=B.userData.parts;q.open.visible=z==="open",q.happy.visible=z==="happy",q.closed.visible=z==="closed",q.open.scale.y=1-.92*W}if(s.mouthW.visible=!H,s.mouthO.visible=H,s.blush.visible=z==="happy",s.brow&&(s.brow.visible=w>.5&&z==="open"),s.tongue){let B=Be(n.lick),q=s.tongue,nt=s.tongue0,dt=s.lickK||1;if(q.visible=B>0&&B<1?!0:(!!n.pant&&z!=="closed"||!!n.tongue)&&!H,B>0&&B<1){let St=Math.pow(Math.sin(Math.PI*B),.6),Ct=Math.sin((B-.5)*Math.PI*1.15);q.position.set(nt.x+.055*Ct*St*dt,nt.y+.042*St*dt,nt.z+.03*St*dt),q.rotation.set(.45-.85*St,0,-.7*Ct*St)}else O>0&&n.tongue?(q.position.set(nt.x+.012,nt.y-.006-.016*(1-J),nt.z+.014),q.rotation.set(.8,0,0)):(q.position.copy(nt),q.rotation.set(.45,0,0))}}function Hh(i,t,e,n){let s=i.userData.rig3.Z,r=s.BC[1]-s.lieDrop*e,o=Math.sin(t),a=Math.cos(t),c=(1-a)/2,h=r+(.06*o*o+.075*c*c)*e;return n.x=r*o,n.y=h-r*a,n.head[0]=.06*o*e,n.head[1]=-.5*c*e,n.head[2]=.2*c*e,n}var Q_={makeShape:Ih,sdfMesh:Va,CELL:dr};var Yf=i=>!!i&&typeof i=="object",Wa={bsit:1,bup:1,bdown:1},Xf={sit:1,down:1,sleep:1,side:1,beg:1,cheer:1,lean:1},j_=[0,-.14,.42],qf=.5,Xa=.62,tv=.6,ev={sit:1.1,paw:1.6,down:1.5,spin:1,bigjump:.9,high:1.6,roll:1.3,bow:1.4,dance:1.8,bang:2.2,stretch:1.6,punch:1.5},nv=-(Math.PI-.28),iv=-1.66;function Xh(i,t,e){let n={g:new sr,m:null,S:1,u:2.5,v:2.5,yaw:0,want:0,move:null,pose:null,sit:1,lie:0,sleep:0,beg:0,bow:0,drop:0,sad:0,jump:-1,jumpDur:.62,jumpH:1,land:0,spin:0,spinning:!1,lookAt:0,pitch:0,roll:0,ear:0,earAt:5,bedY:0,mv:[0,0,0],tilt:-1,lean:0,leanTo:0,req:null,air:0,gest:null,gestT:0,trick:null,trickT:0,eatT:0,ball:null,shake:0,faceCam:0,first:!0,tint:null,wasBusy:!1,wasHappy:!1,rollA:0,free:0,curl:0,pawUp:0,pawHigh:0,scr:0,tailUp:0,tailBack:0,side:0,groom:0,wipe:0,ro:{x:0,y:0,head:[0,0,0]}};i.add(n.g);let s=new C,r=new C;n.mount=(d,l)=>{n.m&&(Ga(n.m),n.g.remove(n.m),n.m=null),n.g.overrideMaterial=$r();let p=n.m=Gh(d,l),x=p.userData.size;n.S=Yn/(x.fit||x.headY+x.HR[1]+.1),p.scale.setScalar(n.S),n.g.add(p),n.light()},n.light=()=>{if(!n.m)return;let d=es.day;Vh(n.m,kh(new bt(d.hemi[0]),new bt(d.hemi[1]),d.hemi[2],new bt(d.sun[0]),d.sun[1],d.fill)),Oh(n.m,t.tint())};function o(d,l){let p=t.n;for(let x=0;x<2;x++){for(let g of t.obstacles){let m=g.r+qf,M=d-g.u,S=l-g.v,y=Math.hypot(M,S);if(!(y>=m)){if(y<.35){let I=g.id==="bowl",T=I?g.u-e.cam.position.x:p/2-g.u,b=I?g.v-e.cam.position.z:p/2-g.v,w=Math.hypot(T,b)||1,_=I?1:1-y/.35;M=_e(M/(y||1),T/w,_),S=_e(S/(y||1),b/w,_),y=Math.hypot(M,S)||1}d=g.u+M/y*m,l=g.v+S/y*m}}d=Fe(d,Xa,p-Xa),l=Fe(l,Xa,p-Xa)}return[d,l]}function a(d,l){for(let p of t.obstacles){let x=p.r+qf,g=d-p.u,m=l-p.v,M=Math.hypot(g,m);M<x&&M>.001&&(d=p.u+g/M*x,l=p.v+m/M*x)}return[d,l]}n.moveTo=(d,l,p)=>{let x=n.req&&Math.hypot(d-n.req[0],l-n.req[1])<.05;if(n.req=[d,l],x&&!n.first&&!(p>0))return;let[g,m]=o(d,l),M=Math.hypot(g-n.u,m-n.v);if(n.first||!(p>0)){n.first=!1,n.move=null,M>.02&&(n.u=g,n.v=m,n.m&&n.m.userData.rig3&&(n.m.userData.rig3.st=null));return}if(M<.02){n.move=null;return}let S=p/1e3,y=Math.abs(ji(Math.atan2(g-n.u,m-n.v),n.yaw)),I=M<.3,T=I?0:Math.min(S*.35,y/7+(n.sit>.5||n.lie>.5?.18:0));n.move={fu:n.u,fv:n.v,tu:g,tv:m,t:0,dur:S,wait:T,small:I,turn:y}},n.event=(d,l)=>{d==="jump"?(c(.62,1),!n.move&&!Wa[n.pose]&&(n.faceCam=1)):d==="tilt"?(n.tilt=0,!n.move&&!Wa[n.pose]&&(n.faceCam=1)):d==="pounce"?c(.42,.45):d==="spin"?(c(1,.7),n.spinning=!0):d==="trick"?(n.trick=l,n.trickT=0,l==="bigjump"?c(.9,1.9):l==="spin"?(c(1,.7),n.spinning=!0):l==="high"&&c(.5,.5,.25),n.faceCam=1):d==="trickEnd"?n.trick===l&&(n.trick=null):d==="face"&&n.lie<.5&&(n.faceCam=1)};function c(d,l,p){n.jump=-(p||0)/d-1e-6,p||(n.jump=0),n.jumpDur=d,n.jumpH=l,n.jumpWait=p||0}n.setLean=d=>{n.leanTo=d==null?0:Fe(d,-1,1)};function h(d){let p=new Br(.19,3),x=p.attributes.position,g=new Float32Array(x.count*3),m=new bt,M=new Br(1,0),S=M.attributes.position,y=d?"#F497B0":"#FFFFFF",I=d?"#B5577A":"#2E2A33";for(let b=0;b<x.count;b++){s.fromBufferAttribute(x,b).normalize();let w=0;for(let _=0;_<S.count;_++){let v=s.dot(r.fromBufferAttribute(S,_).normalize());v>w&&(w=v)}m.set(d?Math.sin(s.y*16+s.x*5)>.55?I:y:w>.935?I:y),g[b*3]=m.r,g[b*3+1]=m.g,g[b*3+2]=m.b}M.dispose(),p.setAttribute("color",new Ie(g,3));let T=new Le(p,new Ji({vertexColors:!0,roughness:.6}));return T.castShadow=!0,T.receiveShadow=!1,T}n.toy=(d,l,p,x)=>{let g=t.n;if(d==="add"){n.ball&&n.toy("remove");let m=h(!!x),M=e.yawFrom(n.u,n.v),S=Fe(n.u+Math.sin(M)*1.1,.3,g-.3),y=Fe(n.v+Math.cos(M)*1.1,.3,g-.3);i.add(m),m.position.set(S,2.4,y),n.ball={m,fx:S,fz:y,tx:S,tz:y,fy:2.4,t:0,dur:.55,out:-1,roll:0}}else if(d==="to"&&n.ball){let m=n.ball,M=e.yawFrom(l,p);m.fx=m.m.position.x,m.fz=m.m.position.z,m.fy=m.m.position.y,m.tx=Fe(l+Math.sin(M)*.66,.3,g-.3),m.tz=Fe(p+Math.cos(M)*.66,.3,g-.3),m.t=0,m.dur=.8}else d==="remove"&&n.ball&&n.ball.out<0&&(n.ball.out=0)};function u(d){let l=n.ball;if(!l)return!1;if(l.out>=0)return l.out+=d/.3,l.m.scale.setScalar(Math.max(.001,1-l.out)),l.out>=1&&(i.remove(l.m),l.m.geometry.dispose(),l.m.material.dispose(),n.ball=null),!0;if(l.t>=l.dur)return!1;l.t=Math.min(l.dur,l.t+d);let p=l.t/l.dur,x=1-Math.pow(1-p,2.4),g=_e(l.fx,l.tx,x),m=_e(l.fz,l.tz,x),M=Math.abs(Math.sin(p*Math.PI*2.5))*.75*(1-p)*(1-p),S=Math.hypot(g-l.m.position.x,m-l.m.position.z);return l.m.position.set(g,.19+_e(Math.max(0,l.fy-.19),0,Math.min(1,p*3))+M,m),S>1e-4&&Math.hypot(l.tx-l.fx,l.tz-l.fz)>.001&&l.m.rotateOnWorldAxis(s.set(l.tz-l.fz,0,-(l.tx-l.fx)).normalize(),S/.19),!0}n.update=(d,l,p,x)=>{let g=n.m;if(!g)return!1;let m=n.S,M=t.n,S=p.pose||"sit",y=!1,I=!1,T=n.u,b=n.v,w=n.yaw,_=!1;if(S!==n.pose){let wt=n.pose;n.pose=S,_=!0,Wa[S]?n.want=-Math.PI/2:Xf[S]&&(!wt||!Xf[wt])&&(n.faceCam=S==="sleep"?2:1)}n.gest!==(p.gest||null)&&(n.gest=p.gest||null,n.gestT=0,n.gest==="ear"&&(n.ear=.001)),n.gest&&(n.gestT+=d),n.trick&&(n.trickT+=d,n.trickT>(ev[n.trick]||1.5)+.4&&(n.trick=null));let v=n.move;if(v){v.t+=d;let wt=mi((v.t-v.wait)/Math.max(.05,v.dur-v.wait)),ee=_e(wt,Gr(wt),.65),Kt=a(_e(v.fu,v.tu,ee),_e(v.fv,v.tv,ee));n.u=Kt[0],n.v=Kt[1];let ne=v.tu-n.u,en=v.tv-n.v;!v.small&&Math.hypot(ne,en)>.1&&(n.want=Math.atan2(ne,en)),v.t>=v.dur&&(n.u=v.tu,n.v=v.tv,n.move=null),I=!v.small,y=!0}let E=t.obstacles[0],P=p.expr==="eat"&&E&&Math.hypot(n.u-E.u,n.v-E.v)<1.4,F=e.yawFrom(n.u,n.v),U=p.expr==="happy";U&&!n.wasHappy&&!p.busy&&(n.faceCam=n.faceCam||1),n.move||(P?n.want=Math.atan2(E.u-n.u,E.v-n.v):n.ball&&(S==="bow"||S==="stand")&&p.busy?n.want=Math.atan2(n.ball.tx-n.u,n.ball.tz-n.v):!Wa[S]&&(n.sleep<.5||n.faceCam===2)&&(p.busy&&!n.faceCam&&(!n.wasBusy||v||_||Math.abs(ji(F,n.want))>.9)&&(n.faceCam=1),n.faceCam&&(n.want=F+(n.faceCam===2?Math.sin(l*7.3)>0?.5:-.5:0))),n.faceCam=0),n.wasBusy=!!p.busy,n.wasHappy=U;let V=ji(n.want,n.yaw),D=!v||v.small,G=D&&Math.abs(V)>tv,O=D?3.8*(G?1-.85*Math.max(n.sit,n.lie):1):Math.max(4.2,v.turn/Math.max(.12,v.wait)*1.25);n.yaw+=x?V:Fe(V*8,-O,O)*d,Math.abs(V)>.01&&(y=!0);{let wt=n.u-T,ee=n.v-b,Kt=Math.cos(n.yaw),ne=Math.sin(n.yaw);n.mv[0]=(wt*Kt-ee*ne)/m,n.mv[1]=(wt*ne+ee*Kt)/m,n.mv[2]=n.yaw-w}let tt=0,J=0,ht=0,It=0,gt=0,Y=null,ct=0,vt=p.expr==="happy"?1:0,pt=p.wag?1:0,Bt=p.expr==="eat"?1:0,Nt=p.expr==="sad"?1:0,Xt=0,jt=null,lt=0,Mt=0,N=0,Ot=0,ut=!0,Tt=0,At=null,Zt=0,Ft=0,L=0,A=0,$=0,rt=0,Q=0,X=0,it=0,st=0,ft=0,_t=0,at=0,xt=0,mt=0,Dt=0,yt=0;switch(S){case"sit":case"lean":tt=1;break;case"down":J=1;break;case"bdown":J=1,ut=!1;break;case"sleep":J=1,Ot=1;break;case"side":J=1,Tt=nv,Zt=1,Ft=1,ct=1,Q=1,vt=1,pt=1,Y=.4,ut=!1;break;case"beg":tt=1,ht=1,ct=1;break;case"cheer":tt=1,ht=1,ct=2,vt=1;break;case"bow":It=1,pt=1;break;case"bsit":tt=1,ut=!1;break;case"bup":tt=1,ut=!1,Y=-.4;break}(p.sleeping||p.expr==="sleep")&&(Ot=J?1:Ot),P?(n.eatT+=d,tt=0,ht=0,gt=n.eatT%1.8<.95?1:0,y=!0):n.eatT=0;let Pt=n.gest,qt=n.gestT,te=wt=>Math.sin(Math.PI*mi(qt/wt));if(Pt==="look")N=Math.sin(qt/1.8*Math.PI*2)*.6,ut=!1;else if(Pt==="yawn"){let wt=te(1.6);Xt=wt>.35?1:0,jt=wt>.5?"closed":null,Y=-.3*wt}else if(Pt==="shake")n.shake=te(.8),jt=n.shake>.3?"closed":null;else if(Pt==="scratch"){let wt=te(1.7);$=wt>.1?1:0,Mt=-.32*wt,at=.12*wt,N=.1*wt+.02*Math.sin(qt*30)*wt,jt=wt>.3?"smile":null,it=.06*wt,ut=!1}else if(Pt==="tailup")rt=1;else if(Pt==="pant")lt=1,pt=1;else if(Pt==="lick")ft=mi(qt/.9);else if(Pt==="stretch"){let wt=te(1.9);It=wt>.25?1:0,jt=wt>.45?"closed":null}else if(Pt==="sniff")gt=te(1.6)>.2?.9:0,N=.1*Math.sin(qt*8),ut=!1;else if(Pt==="lookup")Y=-.45*te(1.3),ut=!1;else if(Pt==="groom"){let wt=qt/2.4,ee=(Kt,ne)=>Gr(mi((wt-Kt)/(ne-Kt)));xt=ee(0,.12)*(1-ee(.88,1)),wt>.17&&wt<.47&&(Dt=.5-.5*Math.cos((wt-.17)/.1*Math.PI*2),_t=1),mt=wt<.5?0:wt<.56?ee(.5,.56):wt<.66?1-.85*ee(.56,.66):wt<.76?.15+.93*ee(.66,.76):1.08*(1-ee(.76,.88)),Mt=-(.09*ee(0,.12)*(1-ee(.5,.6))+.16*ee(.5,.6)*(1-ee(.8,1))),jt=n.groom>.3?"closed":null,ut=!1}else Pt==="sway"&&(yt=te(2.4));Pt!=="shake"&&(n.shake=0);let k=n.trick,W=n.trickT;if(k){let wt=(Kt,ne)=>Gr(mi((W-Kt)/(ne-Kt))),ee=(Kt,ne,en,oe)=>wt(Kt,ne)*(1-wt(en,oe));if(vt=1,Tt=0,Zt=0,Q=0,k==="sit")tt=1,J=0,W>=.3&&W-d<.3&&(n.land=1);else if(k==="paw")tt=1,J=0,L=ee(.05,.32,1.2,1.5);else if(k==="punch")tt=1,J=0,L=W<1.4?Math.abs(Math.sin(W/.35*Math.PI/2)):0,A=.4;else if(k==="down")J=1,tt=0;else if(k==="high")tt=1,J=0,L=ee(.05,.38,1.12,1.45),A=1;else if(k==="roll"){let Kt=wt(.14,1.16),ne=Math.sin(Math.PI*Kt);J=1,tt=0,At=-2*Math.PI*Kt,Zt=Ft=ne>.2?1:0,X=.3*ne,ct=1,pt=1}else if(k==="bow")It=1,tt=0,J=0,gt=.5*ee(.3,.5,.9,1.1);else if(k==="stretch")It=1,tt=0,J=0,jt="closed";else if(k==="dance"){let Kt=wt(0,.18)*(1-wt(1.44,1.62)),ne=Math.sin(W/.72*Math.PI*2);tt=1,J=0,ht=1,ct=2.6,it=-.175*ne*Kt,st=.05*Math.abs(ne)*Kt,Mt=.09*ne*Kt,N=-.2*ne*Kt}else if(k==="bang"){let Kt=Math.pow(mi((W-.33)/.42),2.4)*(1-wt(1.62,2.08));it=.14*Math.sin(Math.PI*mi(W/.4))*(1-mi((W-.3)/.12)),At=iv*Kt,J=Kt>.1?1:0,tt=J?0:1,Zt=Kt>.25?1:0,Ft=0,Kt>.5&&(Ot=1,vt=0,jt="closed",_t=1),W>=.75&&W-d<.75&&(n.land=1)}else(k==="bigjump"||k==="spin")&&(tt=0,J=0);y=!0}let z=n.jump>=0||n.jumpWait>0;(I||z&&!k)&&(tt=0,J=0,ht=0,It=z?0:It),Math.abs(V)>.3&&!I&&k!=="roll"&&k!=="bang"&&((n.sit<.5||G)&&(tt=0),(n.lie<.5||G)&&(J=0),ht=0),At==null&&Tt!==0&&!(J===1&&n.lie>.55)&&(Tt=0,Zt=0,Ft=0,Q=0);let B=At==null&&Tt===0&&Math.abs(n.rollA)>.35;B&&(J=1,tt=0,ht=0,It=0);let q=x?1:ei(d,5),nt=x?1:ei(d,7),dt=n.sit+n.lie+n.beg+n.bow+n.drop;n.sit=_e(n.sit,tt,q),n.lie=_e(n.lie,J,nt),n.sleep=_e(n.sleep,Ot,nt),n.beg=_e(n.beg,ht,nt),n.bow=_e(n.bow,It,nt),n.drop=_e(n.drop,gt,nt),n.sad=_e(n.sad,Nt,q),Math.abs(n.sit+n.lie+n.beg+n.bow+n.drop-dt)>2e-4&&(y=!0);{let wt=x?1:ei(d,12),ee=n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side;At!=null?n.rollA=At:(Math.abs(n.rollA)>Math.PI&&(n.rollA-=Math.sign(n.rollA)*Math.PI*2),n.rollA=_e(n.rollA,Tt,x?1:ei(d,Tt?5:8)),Math.abs(n.rollA-Tt)<.002&&(n.rollA=Tt)),n.free=_e(n.free,Zt,nt),n.curl=_e(n.curl,Ft,nt),n.pawUp=_e(n.pawUp,L,wt),n.pawHigh=_e(n.pawHigh,A,wt),n.scr=_e(n.scr,$,wt),n.tailUp=_e(n.tailUp,rt,nt),n.tailBack=_e(n.tailBack,Q,nt),n.side=_e(n.side,X,wt);let Kt=n.groom+n.wipe;n.groom=_e(n.groom,xt,wt),n.wipe=_e(n.wipe,mt,x?1:ei(d,20)),(Math.abs(n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side-ee)>2e-4||$||it||st||ft>0&&ft<1||Math.abs(n.groom+n.wipe-Kt)>2e-4||xt||yt)&&(y=!0)}let St=t.bed,Ct=Math.hypot(n.u-St.u,n.v-St.v)<.7,Ht=n.bedY;n.bedY=_e(n.bedY,Ct?.17:0,nt),Math.abs(n.bedY-Ht)>1e-4&&(y=!0);let Jt=0,Se=0,ve=0;if(n.jumpWait>0)n.jumpWait-=d,n.jumpWait<=0&&(n.jumpWait=0,n.jump=0),y=!0;else if(n.jump>=0){n.jump+=d/n.jumpDur;let wt=n.jump;wt>=1?(n.jump=-1,n.land=1,n.spinning=!1):(Jt=(wt<.2?0:2*((wt-.2)/.8)*(1-(wt-.2)/.8))*n.jumpH,Se=x?0:wt<.2?Math.sin(wt/.2*Math.PI/2):Math.max(0,1-(wt-.2)*7),n.spinning&&(ve=Math.PI*2*Gr(mi((wt-.15)/.75)))),y=!0}n.land>0&&(n.land=Math.max(0,n.land-d/.3),y=!0),B&&(Jt=0,Se=0);let Me=ji(e.yawFrom(n.u,n.v),n.yaw),ze=!I&&n.lie<.5&&ut&&n.drop<.3,ae=x?1:ei(d,5);n.lookAt=_e(n.lookAt,ze&&Math.abs(Me)<2?Fe(Me,-.7,.7):0,ae);let ot=e.elevFrom(n.u,Yn*.8+n.bedY,n.v);n.pitch=_e(n.pitch,(Y??(ze&&Math.abs(Me)<1.6?-Fe(ot*.6,-.1,.34):0))+at,ae),n.tilt>=0&&(n.tilt+=d,n.tilt>=1?n.tilt=-1:(Mt+=.3*Math.sin(Math.PI*n.tilt)*(Math.sin(l*3.1)>=0,1),y=!0)),n.lean=_e(n.lean,n.leanTo,ae),l>n.earAt&&!x&&!Pt&&(n.ear=.001,n.earAt=l+4+Math.random()*6),n.ear>0&&(n.ear+=d/.7,n.ear>=1&&(n.ear=0),y=!0);let Lt=n.shake?Math.sin(l*46)*.06*n.shake:0;n.shake&&(y=!0);let $t=Hh(g,n.rollA,n.lie,n.ro);return n.g.position.set(n.u,0,n.v),n.g.rotation.y=n.yaw+ve+Lt,g.position.set(($t.x+n.side)*m,n.bedY+($t.y+st)*m,0),g.rotation.set(0,0,n.rollA+it+Lt*.8),g.scale.setScalar(m),Ha(g,l,d,{sit:n.sit,lie:n.lie,sleep:n.sleep,happy:vt,yaw:n.lookAt+N+.32*n.lean,pitch:n.pitch,roll:Mt+.1*n.lean,ear:n.ear,calm:x,dx:n.mv[0],dz:n.mv[1],dth:n.mv[2],air:Jt/m,crouch:Se,land:x?0:n.land,beg:n.beg,paw:ct,bow:n.bow,headDrop:n.drop,chew:Bt,mouth:Xt,eyes:jt,wag:pt,sad:n.sad,pant:lt,free:n.free,curl:n.curl,pawUp:n.pawUp,pawHigh:n.pawHigh,scratch:n.scr,tailUp:n.tailUp,tailBack:n.tailBack,lick:ft,tongue:_t,headOff:$t.head,rolled:Math.abs(Math.sin(n.rollA/2)),groom:n.groom,wipe:n.wipe,nib:Dt,tailSway:yt}),u(d)&&(y=!0),(vt||pt||Bt||ct&&n.beg>.3)&&(y=!0),n.air=Jt,y};let f=new Ae;return n.points=d=>{d.feet.set(n.u,n.bedY,n.v),d.mid&&d.mid.set(n.u,Yn*.5+n.bedY,n.v);let l=n.m&&n.m.userData.rig3;if(!l)return d.head.set(n.u,Yn*.7,n.v),d.mouth.copy(d.head),d.top.set(n.u,Yn,n.v),d;l.head.updateWorldMatrix(!0,!1),l.head.getWorldPosition(d.head),l.head.getWorldQuaternion(f);{let p=n.m.userData.size.mouth||j_;d.mouth.set(p[0],p[1],p[2]).multiplyScalar(n.S).applyQuaternion(f).add(d.head)}return d.top.copy(d.head),d.top.y+=(n.m.userData.size.topY||.36)*n.S,d},n.petScene=n.g,n.dispose=()=>{n.m&&(Ga(n.m),n.g.remove(n.m),n.m=null),n.ball&&(i.remove(n.ball.m),n.ball.m.geometry.dispose(),n.ball.m.material.dispose(),n.ball=null),i.remove(n.g)},n}var qh=Wh;var Zf="r8";function sv(i){let t=i.canvas,e=new ea({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.outputColorSpace=Je,e.shadowMap.enabled=!0,e.shadowMap.type=Zl,e.toneMapping=Kl,e.toneMappingExposure=1,e.setClearColor(0,0);let n=Math.min(8,e.capabilities.getMaxAnisotropy()),s=new sr,r=qd(s,n),o=Kd(r),a=Xh(s,r,o),c=[],h=new Vn(4,4,{samples:0,minFilter:bn,magFilter:bn,generateMipmaps:!1}),u=new Rt,f=new C,d=Math.tan(Yr*Qi/2),l={feet:new C,mid:new C,head:new C,mouth:new C,top:new C},p=()=>({x:0,y:0,z:0}),x={feet:p(),mid:p(),head:p(),mouth:p(),top:p(),ppu:1,active:!1},g={u:0,v:0,y:0},m=0,M=!0,S=!1,y=!1,I=1,T=1,b=!0,w={version:Zf,lost:!1},_=D=>{D.preventDefault(),w.lost=!0,i.onLost&&i.onLost()};t.addEventListener("webglcontextlost",_);function v(){e.getDrawingBufferSize(u),E(a,h);for(let D of c)D&&D.P.m&&E(D.P,D.rt)}function E(D,G){if(!D.m)return;let O=o.cam;(G.width!==u.x||G.height!==u.y)&&G.setSize(u.x,u.y),f.set(D.u,Yn*.5+D.bedY+(D.air||0),D.v);let tt=O.position.distanceTo(f),J=-f.applyMatrix4(O.matrixWorldInverse).z;qh.setPetView(D.m,G.texture,u.x,u.y,u.y/(2*d*tt),.9,J-1.3,J+1.3),O.layers.set(qh.PET_ID_LAYER),e.setRenderTarget(G),e.setClearColor(0,1),e.render(D.petScene,O),e.setClearColor(0,0),e.setRenderTarget(null),O.layers.set(0)}function P(){e.setPixelRatio(Fe(Math.min(I,2)*T,.5,2)),e.setSize(o.W,o.H,!1)}function F(){S||!y||w.lost||(v(),e.render(s,o.cam))}w.resize=(D,G,O)=>{o.resize(Math.round(D),Math.round(G)),I=O>0?O:1,P()},w.setQuality=(D,G)=>{T=Fe(D||1,.5,1),P(),G!=null&&!!G!==b&&(b=!!G,r.lights.sun.castShadow=b,e.shadowMap.needsUpdate=!0,r.dirty=!0),F()},w.setRoom=D=>{let G=r.n,O=!r.room;r.set(D),a.light();for(let tt of c)tt&&tt.P.light();(O||r.n!==G)&&(M=!0)},w.setTod=D=>{r.setTod(D),a.light();for(let G of c)G&&G.P.light()},w.setBowl=D=>r.setBowl(D),w.setPhoto=D=>r.setPhoto(D),w.setPet=(D,G)=>{a.mount(D,G),r.dirty=!0},w.moveTo=(D,G,O)=>a.moveTo(D,G,O),w.event=(D,G)=>a.event(D,G),w.toy=(D,G,O,tt)=>a.toy(D,G,O,tt),w.setLean=D=>a.setLean(D),w.orbit=(D,G)=>o.orbit(D,G),w.turn=D=>o.turn(D),w.setZoom=D=>{o.z=Fe(+D||0,0,1)},w.setView=(D,G)=>o.setView(D,G),w.setQuarter=D=>o.setQuarter(D),w.view=()=>({az:o.az,el:o.el,z:o.z,quarter:o.quarter(),turned:o.turned()}),w.snap=()=>{M=!0},w.pet=()=>({u:a.u,v:a.v,yaw:a.yaw,moving:!!a.move});let U=D=>(c[D]||(c[D]={P:Xh(s,r,o),rt:new Vn(4,4,{samples:0,minFilter:bn,magFilter:bn,generateMipmaps:!1})}),c[D]);w.setMate=(D,G,O)=>{U(D).P.mount(G,O),r.dirty=!0},w.dropMate=D=>{let G=c[D];if(G){for(G.P.dispose(),G.rt.dispose(),c[D]=null;c.length&&!c[c.length-1];)c.pop();r.dirty=!0}},w.mateTo=(D,G,O,tt)=>{let J=c[D];J&&J.P.moveTo(G,O,tt)},w.mateEvent=(D,G,O)=>{let tt=c[D];tt&&tt.P.event(G,O)},w.swapMate=D=>{let G=c[D];if(!G||!G.P.m)return!1;let O=G.P;if(G.P=a,a=O,a.setLean(null),G.P.setLean(null),a.ball||G.P.ball){let tt=G.P.ball;G.P.ball=a.ball,a.ball=tt}return!0},w.mates=()=>c.map(D=>D&&D.P.m?{u:D.P.u,v:D.P.v,yaw:D.P.yaw,moving:!!D.P.move}:null);let V=p();return w.mateAt=(D,G)=>{let O=-1,tt=1/0;return c.forEach((J,ht)=>{if(!J||!J.P.m)return;o.project(J.P.u,Yn*.5+J.P.bedY,J.P.v,V);let It=o.ppu(V.z)*Yn*.62,gt=Math.hypot(D-V.x,G-V.y);gt<It&&gt<tt&&(tt=gt,O=ht)}),O},w.frame=(D,G,O)=>{if(S)return x;G=G||{};let tt=!!G.calm;D=Fe(+D||0,0,.1),m+=D;let J=!1;M&&(g.u=a.u,g.v=a.v,g.y=a.bedY,o.snap(),o.update(0,g,!0),r.update(0,m,o.cam,!0,!0),o.snap(),o.update(0,g,!0),M=!1,J=!0),a.update(D,m,G,tt)&&(J=!0);for(let ht=0;ht<c.length;ht++){let It=c[ht];if(!It||!It.P.m)continue;let gt=G.mates&&G.mates[ht]||{};It.P.update(D,m,{pose:gt.pose,expr:gt.expr,sleeping:gt.sleeping,busy:!1,gest:gt.gest,wag:gt.wag,calm:tt},tt)&&(J=!0)}return g.u=a.u,g.v=a.v,g.y=a.bedY,o.update(D,g,tt)&&(J=!0),r.update(D,m,o.cam,tt,!1)&&(J=!0),a.points(l),o.project(l.feet.x,l.feet.y,l.feet.z,x.feet),o.project(l.head.x,l.head.y,l.head.z,x.head),o.project(l.mouth.x,l.mouth.y,l.mouth.z,x.mouth),o.project(l.top.x,l.top.y,l.top.z,x.top),o.project(l.mid.x,l.mid.y,l.mid.z,x.mid),x.ppu=o.ppu(x.mid.z),O!==!1&&(v(),e.render(s,o.cam),y=!0),x.active=J,x},w.dispose=()=>{if(!S){S=!0,t.removeEventListener("webglcontextlost",_);try{for(let D of c)D&&(D.P.dispose(),D.rt.dispose());a.dispose(),r.dispose(),h.dispose(),e.dispose(),e.getContext().isContextLost()||e.forceContextLoss()}catch{}}},w._={renderer:e,scene:s,R:r,C:o,get P(){return a},mates:c},w}return jf(rv);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
