/* うちのこ日和：3D の おへや（src/room3d/）と Three.js 0.170.0（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */
var UchinokoRoom3D=(()=>{var qa=Object.defineProperty;var Kd=Object.getOwnPropertyDescriptor;var $d=Object.getOwnPropertyNames;var Jd=Object.prototype.hasOwnProperty;var Yh=(i,t)=>{for(var e in t)qa(i,e,{get:t[e],enumerable:!0})},Qd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of $d(t))!Jd.call(i,s)&&s!==e&&qa(i,s,{get:()=>t[s],enumerable:!(n=Kd(t,s))||n.enumerable});return i};var jd=i=>Qd(qa({},"__esModule",{value:!0}),i);var rv={};Yh(rv,{VERSION:()=>Zd,create:()=>sv,supports:()=>Yd});var tp=0,Zh=1,ep=2;var hf=1,Zl=2,Si=3,Xi=0,hn=1,qe=2,Gi=0,Zs=1,Kh=2,$h=3,Jh=4,np=5,ps=100,ip=101,sp=102,rp=103,op=104,ap=200,cp=201,lp=202,hp=203,Cc=204,Rc=205,up=206,fp=207,dp=208,pp=209,mp=210,gp=211,xp=212,yp=213,_p=214,Ic=0,Pc=1,Fc=2,Qs=3,Dc=4,Lc=5,Uc=6,Nc=7,uf=0,vp=1,Mp=2,Hi=0,bp=1,Sp=2,wp=3,Tp=4,Ap=5,Ep=6,Kl=7,Qh="attached",Cp="detached",ff=300,js=301,tr=302,Bc=303,zc=304,ma=306,Cr=1e3,Ti=1001,Oc=1002,Dn=1003,Rp=1004;var lo=1005;var bn=1006,Ya=1007;var xs=1008;var Ci=1009,df=1010,pf=1011,Rr=1012,$l=1013,ys=1014,hi=1015,Vr=1016,Jl=1017,Ql=1018,er=1020,mf=35902,gf=1021,xf=1022,kn=1023,yf=1024,_f=1025,Ks=1026,nr=1027,vf=1028,jl=1029,Mf=1030,th=1031;var eh=1033,No=33776,Bo=33777,zo=33778,Oo=33779,kc=35840,Vc=35841,Gc=35842,Hc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37808,Zc=37809,Kc=37810,$c=37811,Jc=37812,Qc=37813,jc=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,ko=36492,al=36494,cl=36495,bf=36283,ll=36284,hl=36285,ul=36286;var Vo=2300,fl=2301,Za=2302,jh=2400,tu=2401,eu=2402;var Ip=3200,Pp=3201;var nh=0,Fp=1,Vi="",$e="srgb",cr="srgb-linear",ga="linear",De="srgb";var Ps=7680;var nu=519,Dp=512,Lp=513,Up=514,Sf=515,Np=516,Bp=517,zp=518,Op=519,iu=35044;var su="300 es",Ai=2e3,Go=2001,qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=1234567,Sr=Math.PI/180,Ir=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ln(i,t,e){return Math.max(t,Math.min(e,i))}function ih(i,t){return(i%t+t)%t}function kp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vp(i,t,e){return i!==t?(e-i)/(t-i):0}function wr(i,t,e){return(1-e)*i+e*t}function Gp(i,t,e,n){return wr(i,t,1-Math.exp(-e*n))}function Hp(i,t=1){return t-Math.abs(ih(i,t*2)-t)}function Wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yp(i,t){return i+Math.random()*(t-i)}function Zp(i){return i*(.5-Math.random())}function Kp(i){i!==void 0&&(ru=i);let t=ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $p(i){return i*Sr}function Jp(i){return i*Ir}function Qp(i){return(i&i-1)===0&&i!==0}function jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function em(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),l=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*d,c*f,a*h);break;case"YZY":i.set(c*f,a*u,c*d,a*h);break;case"ZXZ":i.set(c*d,c*f,a*u,a*h);break;case"XZX":i.set(a*u,c*p,c*l,a*h);break;case"YXY":i.set(c*l,a*u,c*p,a*h);break;case"ZYZ":i.set(c*p,c*l,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wf={DEG2RAD:Sr,RAD2DEG:Ir,generateUUID:Ji,clamp:ln,euclideanModulo:ih,mapLinear:kp,inverseLerp:Vp,lerp:wr,damp:Gp,pingpong:Hp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Zp,seededRandom:Kp,degToRad:$p,radToDeg:Jp,isPowerOfTwo:Qp,ceilPowerOfTwo:jp,floorPowerOfTwo:tm,setQuaternionFromProperEuler:em,normalize:vn,denormalize:Xs},It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],d=n[7],f=n[2],l=n[5],p=n[8],x=s[0],g=s[3],m=s[6],M=s[1],S=s[4],y=s[7],I=s[2],T=s[5],b=s[8];return r[0]=o*x+a*M+c*I,r[3]=o*g+a*S+c*T,r[6]=o*m+a*y+c*b,r[1]=h*x+u*M+d*I,r[4]=h*g+u*S+d*T,r[7]=h*m+u*y+d*b,r[2]=f*x+l*M+p*I,r[5]=f*g+l*S+p*T,r[8]=f*m+l*y+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],d=u*o-a*h,f=a*c-u*r,l=h*r-o*c,p=e*d+n*f+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*h-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=l*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new ge;function Tf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=Ho("canvas");return i.style.display="block",i}var ou={};function Mr(i){i in ou||(ou[i]=!0,console.warn(i))}function im(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function sm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Te={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?ga:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var au=[.64,.33,.3,.6,.15,.06],cu=[.2126,.7152,.0722],lu=[.3127,.329],hu=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[cr]:{primaries:au,whitePoint:lu,transfer:ga,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:cu,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:au,whitePoint:lu,transfer:De,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:cu,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});var Fs,dl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=Ho("canvas")),Fs.width=t.width,Fs.height=t.height;let n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},om=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($a(s[o].image)):r.push($a(s[o]))}else r=$a(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var am=0,An=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=bn,o=xs,a=kn,c=Ci,h=i.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ji(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ff;An.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],d=c[8],f=c[1],l=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+l+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,y=(l+1)/2,I=(m+1)/2,T=(u+f)/4,b=(d+x)/4,w=(p+g)/4;return S>y&&S>I?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=b/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=w/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=b/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-x)/M,this.z=(f-u)/M,this.w=Math.acos((h+l+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new An(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],l=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=l,t[e+2]=p,t[e+3]=x;return}if(d!==x||c!==f||h!==l||u!==p){let g=1-a,m=c*f+h*l+u*p+d*x,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let I=Math.sqrt(S),T=Math.atan2(I,m*M);g=Math.sin(g*T)/I,a=Math.sin(a*T)/I}let y=a*M;if(c=c*g+f*y,h=h*g+l*y,u=u*g+p*y,d=d*g+x*y,g===1-a){let I=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=I,h*=I,u*=I,d*=I}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o],f=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+u*d+c*l-h*f,t[e+1]=c*p+u*f+h*d-a*l,t[e+2]=h*p+u*l+a*f-c*d,t[e+3]=u*p-a*d-c*f-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*d+h*l*p,this._y=h*l*d-f*u*p,this._z=h*u*p+f*l*d,this._w=h*u*d-f*l*p;break;case"YXZ":this._x=f*u*d+h*l*p,this._y=h*l*d-f*u*p,this._z=h*u*p-f*l*d,this._w=h*u*d+f*l*p;break;case"ZXY":this._x=f*u*d-h*l*p,this._y=h*l*d+f*u*p,this._z=h*u*p+f*l*d,this._w=h*u*d-f*l*p;break;case"ZYX":this._x=f*u*d-h*l*p,this._y=h*l*d+f*u*p,this._z=h*u*p-f*l*d,this._w=h*u*d+f*l*p;break;case"YZX":this._x=f*u*d+h*l*p,this._y=h*l*d+f*u*p,this._z=h*u*p-f*l*d,this._w=h*u*d-f*l*p;break;case"XZY":this._x=f*u*d-h*l*p,this._y=h*l*d-f*u*p,this._z=h*u*p+f*l*d,this._w=h*u*d+f*l*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){let l=.5/Math.sqrt(f+1);this._w=.25/l,this._x=(u-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(n>a&&n>d){let l=2*Math.sqrt(1+n-a-d);this._w=(u-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>d){let l=2*Math.sqrt(1+a-n-d);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+u)/l}else{let l=2*Math.sqrt(1+d-n-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+u)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),d=Math.sin((1-e)*u)/h,f=Math.sin(e*u)/h;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*h+o*d-a*u,this.y=n+c*u+a*h-r*d,this.z=s+c*d+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new C,fu=new Ae,Yi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),uo.subVectors(this.max,gr),Ds.subVectors(t.a,gr),Ls.subVectors(t.b,gr),Us.subVectors(t.c,gr),Ui.subVectors(Ls,Ds),Ni.subVectors(Us,Ls),as.subVectors(Ds,Us);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-as.z,as.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,as.z,0,-as.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-as.y,as.x,0];return!Qa(e,Ds,Ls,Us,uo)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Ds,Ls,Us,uo))?!1:(fo.crossVectors(Ui,Ni),e=[fo.x,fo.y,fo.z],Qa(e,Ds,Ls,Us,uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new C,new C,new C,new C,new C,new C,new C,new C],Jn=new C,ho=new Yi,Ds=new C,Ls=new C,Us=new C,Ui=new C,Ni=new C,as=new C,gr=new C,uo=new C,fo=new C,cs=new C;function Qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),h=e.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var cm=new Yi,xr=new C,ja=new C,_s=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(ja)),this.expandByPoint(xr.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new C,tc=new C,po=new C,Bi=new C,ec=new C,mo=new C,nc=new C,qo=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tc.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(po),a=Bi.dot(this.direction),c=-Bi.dot(po),h=Bi.lengthSq(),u=Math.abs(1-o*o),d,f,l,p;if(u>0)if(d=o*c-a,f=o*a-c,p=r*u,d>=0)if(f>=-p)if(f<=p){let x=1/u;d*=x,f*=x,l=d*(d+o*f+2*a)+f*(o*d+f+2*c)+h}else f=r,d=Math.max(0,-(o*f+a)),l=-d*d+f*(f+2*c)+h;else f=-r,d=Math.max(0,-(o*f+a)),l=-d*d+f*(f+2*c)+h;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),l=-d*d+f*(f+2*c)+h):f<=p?(d=0,f=Math.min(Math.max(-r,-c),r),l=f*(f+2*c)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),l=-d*d+f*(f+2*c)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),l=-d*d+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(tc).addScaledVector(po,f),l}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){ec.subVectors(e,t),mo.subVectors(n,t),nc.crossVectors(ec,mo);let o=this.direction.dot(nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let c=a*this.direction.dot(mo.crossVectors(Bi,mo));if(c<0)return null;let h=a*this.direction.dot(ec.cross(Bi));if(h<0||c+h>o)return null;let u=-a*Bi.dot(nc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,c,h,u,d,f,l,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,u,d,f,l,p,x,g)}set(t,e,n,s,r,o,a,c,h,u,d,f,l,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=u,m[10]=d,m[14]=f,m[3]=l,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*u,l=o*d,p=a*u,x=a*d;e[0]=c*u,e[4]=-c*d,e[8]=h,e[1]=l+p*h,e[5]=f-x*h,e[9]=-a*c,e[2]=x-f*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,l=c*d,p=h*u,x=h*d;e[0]=f+x*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=l*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,l=c*d,p=h*u,x=h*d;e[0]=f-x*a,e[4]=-o*d,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,l=o*d,p=a*u,x=a*d;e[0]=c*u,e[4]=p*h-l,e[8]=f*h+x,e[1]=c*d,e[5]=x*h+f,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*u,e[4]=x-f*d,e[8]=p*d+l,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=l*d+p,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*u,e[4]=-d,e[8]=h*u,e[1]=f*d+x,e[5]=o*u,e[9]=l*d-p,e[2]=p*d-l,e[6]=a*u,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,hm)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),zi.crossVectors(n,Pn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),zi.crossVectors(n,Pn)),zi.normalize(),go.crossVectors(Pn,zi),s[0]=zi.x,s[4]=go.x,s[8]=Pn.x,s[1]=zi.y,s[5]=go.y,s[9]=Pn.y,s[2]=zi.z,s[6]=go.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],d=n[5],f=n[9],l=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],S=n[7],y=n[11],I=n[15],T=s[0],b=s[4],w=s[8],_=s[12],v=s[1],A=s[5],F=s[9],D=s[13],U=s[2],G=s[6],P=s[10],O=s[14],k=s[3],J=s[7],X=s[11],ct=s[15];return r[0]=o*T+a*v+c*U+h*k,r[4]=o*b+a*A+c*G+h*J,r[8]=o*w+a*F+c*P+h*X,r[12]=o*_+a*D+c*O+h*ct,r[1]=u*T+d*v+f*U+l*k,r[5]=u*b+d*A+f*G+l*J,r[9]=u*w+d*F+f*P+l*X,r[13]=u*_+d*D+f*O+l*ct,r[2]=p*T+x*v+g*U+m*k,r[6]=p*b+x*A+g*G+m*J,r[10]=p*w+x*F+g*P+m*X,r[14]=p*_+x*D+g*O+m*ct,r[3]=M*T+S*v+y*U+I*k,r[7]=M*b+S*A+y*G+I*J,r[11]=M*w+S*F+y*P+I*X,r[15]=M*_+S*D+y*O+I*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],u=t[2],d=t[6],f=t[10],l=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*d-s*h*d-r*a*f+n*h*f+s*a*l-n*c*l)+x*(+e*c*l-e*h*f+r*o*f-s*o*l+s*h*u-r*c*u)+g*(+e*h*d-e*a*l-r*o*d+n*o*l+r*a*u-n*h*u)+m*(-s*a*u-e*c*d+e*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],d=t[9],f=t[10],l=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=d*g*h-x*f*h+x*c*l-a*g*l-d*c*m+a*f*m,S=p*f*h-u*g*h-p*c*l+o*g*l+u*c*m-o*f*m,y=u*x*h-p*d*h+p*a*l-o*x*l-u*a*m+o*d*m,I=p*d*c-u*x*c-p*a*f+o*x*f+u*a*g-o*d*g,T=e*M+n*S+s*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return t[0]=M*b,t[1]=(x*f*r-d*g*r-x*s*l+n*g*l+d*s*m-n*f*m)*b,t[2]=(a*g*r-x*c*r+x*s*h-n*g*h-a*s*m+n*c*m)*b,t[3]=(d*c*r-a*f*r-d*s*h+n*f*h+a*s*l-n*c*l)*b,t[4]=S*b,t[5]=(u*g*r-p*f*r+p*s*l-e*g*l-u*s*m+e*f*m)*b,t[6]=(p*c*r-o*g*r-p*s*h+e*g*h+o*s*m-e*c*m)*b,t[7]=(o*f*r-u*c*r+u*s*h-e*f*h-o*s*l+e*c*l)*b,t[8]=y*b,t[9]=(p*d*r-u*x*r-p*n*l+e*x*l+u*n*m-e*d*m)*b,t[10]=(o*x*r-p*a*r+p*n*h-e*x*h-o*n*m+e*a*m)*b,t[11]=(u*a*r-o*d*r-u*n*h+e*d*h+o*n*l-e*a*l)*b,t[12]=I*b,t[13]=(u*x*s-p*d*s+p*n*f-e*x*f-u*n*g+e*d*g)*b,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*b,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*f+e*a*f)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,u=o+o,d=a+a,f=r*h,l=r*u,p=r*d,x=o*u,g=o*d,m=a*d,M=c*h,S=c*u,y=c*d,I=n.x,T=n.y,b=n.z;return s[0]=(1-(x+m))*I,s[1]=(l+y)*I,s[2]=(p-S)*I,s[3]=0,s[4]=(l-y)*T,s[5]=(1-(f+m))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(p+S)*b,s[9]=(g-M)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let h=1/r,u=1/o,d=1/a;return Qn.elements[0]*=h,Qn.elements[1]*=h,Qn.elements[2]*=h,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),l,p;if(a===Ai)l=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Go)l=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){let c=this.elements,h=1/(e-t),u=1/(n-s),d=1/(o-r),f=(e+t)*h,l=(n+s)*u,p,x;if(a===Ai)p=(o+r)*d,x=-2*d;else if(a===Go)p=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new C,Qn=new de,lm=new C(0,0,0),hm=new C(1,1,1),zi=new C,go=new C,Pn=new C,du=new de,pu=new Ae,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],d=s[2],f=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,mu=new C,Bs=new Ae,vi=new de,xo=new C,yr=new C,fm=new C,dm=new Ae,gu=new C(1,0,0),xu=new C(0,1,0),yu=new C(0,0,1),_u={type:"added"},pm={type:"removed"},zs={type:"childadded",child:null},ic={type:"childremoved",child:null},mn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Gn,n=new Ae,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ge}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xo.copy(t):xo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(yr,xo,this.up):vi.lookAt(xo,yr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(vi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),l.length>0&&(n.animations=l),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new C(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new C,Mi=new C,sc=new C,bi=new C,Os=new C,ks=new C,vu=new C,rc=new C,oc=new C,ac=new C,cc=new Re,lc=new Re,hc=new Re,ms=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Mi.subVectors(n,e),sc.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Mi),c=jn.dot(sc),h=Mi.dot(Mi),u=Mi.dot(sc),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,l=(h*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-l-p,p,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return cc.setScalar(0),lc.setScalar(0),hc.setScalar(0),cc.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(hc,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Mi.subVectors(t,e),jn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),jn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),ks.subVectors(r,n),rc.subVectors(t,n);let c=Os.dot(rc),h=ks.dot(rc);if(c<=0&&h<=0)return e.copy(n);oc.subVectors(t,s);let u=Os.dot(oc),d=ks.dot(oc);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*h;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Os,o);ac.subVectors(t,r);let l=Os.dot(ac),p=ks.dot(ac);if(p>=0&&l<=p)return e.copy(r);let x=l*h-c*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(ks,a);let g=u*p-l*d;if(g<=0&&d-u>=0&&l-p>=0)return vu.subVectors(r,s),a=(d-u)/(d-u+(l-p)),e.copy(s).addScaledVector(vu,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Os,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},yo={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=ih(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uc(o,r,t+1/3),this.g=uc(o,r,t),this.b=uc(o,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Te.fromWorkingColorSpace(pn.copy(this),t),Math.round(ln(pn.r*255,0,255))*65536+Math.round(ln(pn.g*255,0,255))*256+Math.round(ln(pn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=$e){Te.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(yo);let n=wr(Oi.h,yo.h,e),s=wr(Oi.s,yo.s,e),r=wr(Oi.l,yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new bt;bt.NAMES=Af;var mm=0,Zi=class extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Ji(),this.name="",this.blending=Zs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Rc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cc&&(n.blendSrc=this.blendSrc),this.blendDst!==Rc&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ln=class extends Zi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new C,_o=new It,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==iu&&(t.usage=this.usage),t}};var Zo=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ko=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},gm=0,On=new de,fc=new mn,Vs=new C,Fn=new Yi,_r=new Yi,cn=new C,Ee=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tf(t)?Ko:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Fn.min,_r.min),Fn.expandByPoint(cn),cn.addVectors(Fn.max,_r.max),Fn.expandByPoint(cn)):(Fn.expandByPoint(_r.min),Fn.expandByPoint(_r.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)cn.fromBufferAttribute(a,h),c&&(Vs.fromBufferAttribute(t,h),cn.add(Vs)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new C,c[w]=new C;let h=new C,u=new C,d=new C,f=new It,l=new It,p=new It,x=new C,g=new C;function m(w,_,v){h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,w),l.fromBufferAttribute(r,_),p.fromBufferAttribute(r,v),u.sub(h),d.sub(h),l.sub(f),p.sub(f);let A=1/(l.x*p.y-p.x*l.y);isFinite(A)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(d,-l.y).multiplyScalar(A),g.copy(d).multiplyScalar(l.x).addScaledVector(u,-p.x).multiplyScalar(A),a[w].add(x),a[_].add(x),a[v].add(x),c[w].add(g),c[_].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,_=M.length;w<_;++w){let v=M[w],A=v.start,F=v.count;for(let D=A,U=A+F;D<U;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new C,y=new C,I=new C,T=new C;function b(w){I.fromBufferAttribute(s,w),T.copy(I);let _=a[w];S.copy(_),S.sub(I.multiplyScalar(I.dot(_))).normalize(),y.crossVectors(T,_);let A=y.dot(c[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,A)}for(let w=0,_=M.length;w<_;++w){let v=M[w],A=v.start,F=v.count;for(let D=A,U=A+F;D<U;D+=3)b(t.getX(D+0)),b(t.getX(D+1)),b(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,l=n.count;f<l;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,h=new C,u=new C,d=new C;if(t)for(let f=0,l=t.count;f<l;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(u),c.add(u),h.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,l=e.count;f<l;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,c){let h=a.array,u=a.itemSize,d=a.normalized,f=new h.constructor(c.length*u),l=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?l=c[x]*a.data.stride+a.offset:l=c[x]*u;for(let m=0;m<u;m++)f[p++]=h[l++]}return new Ie(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let f=h[u],l=t(f,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){let l=h[d];u.push(l.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],d=r[h];for(let f=0,l=d.length;f<l;f++)u.push(d[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mu=new de,ls=new qo,vo=new _s,bu=new C,Mo=new C,bo=new C,So=new C,dc=new C,wo=new C,Su=new C,To=new C,Le=class extends mn{constructor(t=new Ee,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],d=r[c];u!==0&&(dc.fromBufferAttribute(d,t),o?wo.addScaledVector(dc,u):wo.addScaledVector(dc.sub(e),u))}e.add(wo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(vo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(vo,bu)===null||ls.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Mu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],M=Math.max(g.start,l.start),S=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let y=M,I=S;y<I;y+=3){let T=a.getX(y),b=a.getX(y+1),w=a.getX(y+2);s=Ao(this,m,t,n,h,u,d,T,b,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=Ao(this,o,t,n,h,u,d,M,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],M=Math.max(g.start,l.start),S=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let y=M,I=S;y<I;y+=3){let T=y,b=y+1,w=y+2;s=Ao(this,m,t,n,h,u,d,T,b,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let M=g,S=g+1,y=g+2;s=Ao(this,o,t,n,h,u,d,M,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xm(i,t,e,n,s,r,o,a){let c;if(t.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Xi,a),c===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(To);return h<e.near||h>e.far?null:{distance:h,point:To.clone(),object:i}}function Ao(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,Mo),i.getVertexPosition(c,bo),i.getVertexPosition(h,So);let u=xm(i,t,e,n,Mo,bo,So,Su);if(u){let d=new C;ms.getBarycoord(Su,Mo,bo,So,d),s&&(u.uv=ms.getInterpolatedAttribute(s,a,c,h,d,new It)),r&&(u.uv1=ms.getInterpolatedAttribute(r,a,c,h,d,new It)),o&&(u.normal=ms.getInterpolatedAttribute(o,a,c,h,d,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new C,materialIndex:0};ms.getNormal(Mo,bo,So,f.normal),u.face=f,u.barycoord=d}return u}var Un=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],d=[],f=0,l=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function p(x,g,m,M,S,y,I,T,b,w,_){let v=y/b,A=I/w,F=y/2,D=I/2,U=T/2,G=b+1,P=w+1,O=0,k=0,J=new C;for(let X=0;X<P;X++){let ct=X*A-D;for(let At=0;At<G;At++){let mt=At*v-F;J[x]=mt*M,J[g]=ct*S,J[m]=U,h.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[m]=T>0?1:-1,u.push(J.x,J.y,J.z),d.push(At/b),d.push(1-X/w),O+=1}}for(let X=0;X<w;X++)for(let ct=0;ct<b;ct++){let At=f+ct+G*X,mt=f+ct+G*(X+1),Z=f+(ct+1)+G*(X+1),lt=f+(ct+1)+G*X;c.push(At,mt,lt),c.push(mt,Z,lt),k+=6}a.addGroup(l,k,_),l+=k,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ef(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var _m={clone:ir,merge:Mn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Zi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$o=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new C,wu=new It,Tu=new It,un=class extends $o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Tu),e.subVectors(Tu,wu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Hs=1,gl=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Gs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new un(Gs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new un(Gs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new un(Gs,Hs,t,e);a.layers=this.layers,this.add(a);let c=new un(Gs,Hs,t,e);c.layers=this.layers,this.add(c);let h=new un(Gs,Hs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,l),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Jo=class extends An{constructor(t,e,n,s,r,o,a,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xl=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Gi});r.uniforms.tEquirect.value=e;let o=new Le(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=bn),new gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pc=new C,bm=new C,Sm=new ge,wi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sm.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new _s,Eo=new C,Pr=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],l=s[8],p=s[9],x=s[10],g=s[11],m=s[12],M=s[13],S=s[14],y=s[15];if(n[0].setComponents(c-r,f-h,g-l,y-m).normalize(),n[1].setComponents(c+r,f+h,g+l,y+m).normalize(),n[2].setComponents(c+o,f+u,g+p,y+M).normalize(),n[3].setComponents(c-o,f-u,g-p,y-M).normalize(),n[4].setComponents(c-a,f-d,g-x,y-S).normalize(),e===Ai)n[5].setComponents(c+a,f+d,g+x,y+S).normalize();else if(e===Go)n[5].setComponents(a,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wm(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,u);else{d.sort((l,p)=>l.start-p.start);let f=0;for(let l=1;l<d.length;l++){let p=d[f],x=d[l];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let l=0,p=d.length;l<p;l++){let x=d[l];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var ui=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,d=t/a,f=e/c,l=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let M=m*f-o;for(let S=0;S<h;S++){let y=S*d-r;p.push(y,-M,0),x.push(0,0,1),g.push(S/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let S=M+h*m,y=M+h*(m+1),I=M+1+h*(m+1),T=M+1+h*m;l.push(S,y,T),l.push(y,I,T)}this.setIndex(l),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Tm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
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
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
}`,$g=`#define TOON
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
}`,Jg=`#define TOON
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
}`,xe={alphahash_fragment:Tm,alphahash_pars_fragment:Am,alphamap_fragment:Em,alphamap_pars_fragment:Cm,alphatest_fragment:Rm,alphatest_pars_fragment:Im,aomap_fragment:Pm,aomap_pars_fragment:Fm,batching_pars_vertex:Dm,batching_vertex:Lm,begin_vertex:Um,beginnormal_vertex:Nm,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:Om,clipping_planes_fragment:km,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Hm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Zm,cube_uv_reflection_fragment:Km,defaultnormal_vertex:$m,displacementmap_pars_vertex:Jm,displacementmap_vertex:Qm,emissivemap_fragment:jm,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:a0,fog_vertex:c0,fog_pars_vertex:l0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:d0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:y0,lights_toon_pars_fragment:_0,lights_phong_fragment:v0,lights_phong_pars_fragment:M0,lights_physical_fragment:b0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:T0,lights_fragment_end:A0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:I0,map_fragment:P0,map_pars_fragment:F0,map_particle_fragment:D0,map_particle_pars_fragment:L0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:N0,morphinstance_vertex:B0,morphcolor_vertex:z0,morphnormal_vertex:O0,morphtarget_pars_vertex:k0,morphtarget_vertex:V0,normal_fragment_begin:G0,normal_fragment_maps:H0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:J0,opaque_fragment:Q0,packing:j0,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:yg,transmission_pars_fragment:_g,uv_pars_fragment:vg,uv_pars_vertex:Mg,uv_vertex:bg,worldpos_vertex:Sg,background_vert:wg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Eg,cube_vert:Cg,cube_frag:Rg,depth_vert:Ig,depth_frag:Pg,distanceRGBA_vert:Fg,distanceRGBA_frag:Dg,equirect_vert:Lg,equirect_frag:Ug,linedashed_vert:Ng,linedashed_frag:Bg,meshbasic_vert:zg,meshbasic_frag:Og,meshlambert_vert:kg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Hg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:Kg,meshtoon_vert:$g,meshtoon_frag:Jg,points_vert:Qg,points_frag:jg,shadow_vert:t1,shadow_frag:e1,sprite_vert:n1,sprite_frag:i1},Vt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},li={basic:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new bt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Mn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Mn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new bt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Mn([Vt.points,Vt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Mn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Mn([Vt.common,Vt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Mn([Vt.sprite,Vt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Mn([Vt.common,Vt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Mn([Vt.lights,Vt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};li.physical={uniforms:Mn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Co={r:0,b:0,g:0},us=new Gn,s1=new de;function r1(i,t,e,n,s,r,o){let a=new bt(0),c=r===!0?0:1,h,u,d=null,f=0,l=null;function p(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function x(M){let S=!1,y=p(M);y===null?m(a,c):y&&y.isColor&&(m(y,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,S){let y=p(S);y&&(y.isCubeTexture||y.mapping===ma)?(u===void 0&&(u=new Le(new Un(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ir(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),us.copy(S.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(us)),u.material.toneMapped=Te.getTransfer(y.colorSpace)!==De,(d!==y||f!==y.version||l!==i.toneMapping)&&(u.material.needsUpdate=!0,d=y,f=y.version,l=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Le(new ui(2,2),new Nn({name:"BackgroundMaterial",uniforms:ir(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=Te.getTransfer(y.colorSpace)!==De,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,l=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function m(M,S){M.getRGB(Co,Ef(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:x,addToRenderList:g}}function o1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,A,F,D,U){let G=!1,P=d(D,F,A);r!==P&&(r=P,h(r.object)),G=l(v,D,F,U),G&&p(v,D,F,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(v,A,F,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function h(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function d(v,A,F){let D=F.wireframe===!0,U=n[v.id];U===void 0&&(U={},n[v.id]=U);let G=U[A.id];G===void 0&&(G={},U[A.id]=G);let P=G[D];return P===void 0&&(P=f(c()),G[D]=P),P}function f(v){let A=[],F=[],D=[];for(let U=0;U<e;U++)A[U]=0,F[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:D,object:v,attributes:{},index:null}}function l(v,A,F,D){let U=r.attributes,G=A.attributes,P=0,O=F.getAttributes();for(let k in O)if(O[k].location>=0){let X=U[k],ct=G[k];if(ct===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),X===void 0||X.attribute!==ct||ct&&X.data!==ct.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function p(v,A,F,D){let U={},G=A.attributes,P=0,O=F.getAttributes();for(let k in O)if(O[k].location>=0){let X=G[k];X===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(X=v.instanceColor));let ct={};ct.attribute=X,X&&X.data&&(ct.data=X.data),U[k]=ct,P++}r.attributes=U,r.attributesNum=P,r.index=D}function x(){let v=r.newAttributes;for(let A=0,F=v.length;A<F;A++)v[A]=0}function g(v){m(v,0)}function m(v,A){let F=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;F[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),U[v]!==A&&(i.vertexAttribDivisor(v,A),U[v]=A)}function M(){let v=r.newAttributes,A=r.enabledAttributes;for(let F=0,D=A.length;F<D;F++)A[F]!==v[F]&&(i.disableVertexAttribArray(F),A[F]=0)}function S(v,A,F,D,U,G,P){P===!0?i.vertexAttribIPointer(v,A,F,U,G):i.vertexAttribPointer(v,A,F,D,U,G)}function y(v,A,F,D){x();let U=D.attributes,G=F.getAttributes(),P=A.defaultAttributeValues;for(let O in G){let k=G[O];if(k.location>=0){let J=U[O];if(J===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){let X=J.normalized,ct=J.itemSize,At=t.get(J);if(At===void 0)continue;let mt=At.buffer,Z=At.type,lt=At.bytesPerElement,vt=Z===i.INT||Z===i.UNSIGNED_INT||J.gpuType===$l;if(J.isInterleavedBufferAttribute){let pt=J.data,zt=pt.stride,Nt=J.offset;if(pt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<k.locationSize;Xt++)m(k.location+Xt,pt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Xt=0;Xt<k.locationSize;Xt++)g(k.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Xt=0;Xt<k.locationSize;Xt++)S(k.location+Xt,ct/k.locationSize,Z,X,zt*lt,(Nt+ct/k.locationSize*Xt)*lt,vt)}else{if(J.isInstancedBufferAttribute){for(let pt=0;pt<k.locationSize;pt++)m(k.location+pt,J.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let pt=0;pt<k.locationSize;pt++)g(k.location+pt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let pt=0;pt<k.locationSize;pt++)S(k.location+pt,ct/k.locationSize,Z,X,ct*lt,ct/k.locationSize*pt*lt,vt)}}else if(P!==void 0){let X=P[O];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(k.location,X);break;case 3:i.vertexAttrib3fv(k.location,X);break;case 4:i.vertexAttrib4fv(k.location,X);break;default:i.vertexAttrib1fv(k.location,X)}}}}M()}function I(){w();for(let v in n){let A=n[v];for(let F in A){let D=A[F];for(let U in D)u(D[U].object),delete D[U];delete A[F]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let F in A){let D=A[F];for(let U in D)u(D[U].object),delete D[U];delete A[F]}delete n[v.id]}function b(v){for(let A in n){let F=n[A];if(F[v.id]===void 0)continue;let D=F[v.id];for(let U in D)u(D[U].object),delete D[U];delete F[v.id]}}function w(){_(),o=!0,r!==s&&(r=s,h(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function a1(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function o(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),e.update(u,n,d))}function a(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let l=0;for(let p=0;p<d;p++)l+=u[p];e.update(l,n,1)}function c(h,u,d,f){if(d===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let p=0;p<h.length;p++)o(h[p],u[p],f[p]);else{l.multiDrawArraysInstancedWEBGL(n,h,0,u,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x]*f[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function c1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==kn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ci&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==hi&&!w)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:l,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function l1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wi,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let l=d.length!==0||f||n!==0||s;return s=f,n=d.length,l},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,l){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):h();else{let M=r?0:n,S=M*4,y=m.clippingState||null;c.value=y,y=u(p,f,S,l);for(let I=0;I!==S;++I)y[I]=e[I];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,l,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=l+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=l;S!==x;++S,y+=4)o.copy(d[S]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function h1(i){let t=new WeakMap;function e(o,a){return a===Bc?o.mapping=js:a===zc&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bc||a===zc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new xl(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qo=class extends $o{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qs=4,Au=[.125,.215,.35,.446,.526,.582],gs=20,mc=new Qo,Eu=new bt,gc=null,xc=0,yc=0,_c=!1,ds=(1+Math.sqrt(5))/2,Ws=1/ds,Cu=[new C(-ds,Ws,0),new C(ds,Ws,0),new C(-Ws,0,ds),new C(Ws,0,ds),new C(0,ds,-Ws),new C(0,ds,Ws),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],jo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gc,xc,yc),this._renderer.xr.enabled=_c,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Vr,format:kn,colorSpace:cr,depthBuffer:!1},s=Ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u1(r)),this._blurMaterial=f1(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,mc)}_sceneToCubeUV(t,e,n,s){let a=new un(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Eu),u.toneMapping=Hi,u.autoClear=!1;let l=new Ln({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new Le(new Un,l),x=!1,g=t.background;g?g.isColor&&(l.color.copy(g),t.background=null,x=!0):(l.color.copy(Eu),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let S=this._cubeSize;Ro(s,M*S,m>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===js||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ro(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cu[(s-r-1)%Cu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Le(this._lodPlanes[s],h),f=h.uniforms,l=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*gs-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):gs;g>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);let m=[],M=0;for(let b=0;b<gs;++b){let w=b/x,_=Math.exp(-w*w/2);m.push(_),b===0?M+=_:b<g&&(M+=2*_)}for(let b=0;b<m.length;b++)m[b]=m[b]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=p,f.mipInt.value=S-n;let y=this._sizeLods[s],I=3*y*(s>S-qs?s-S+qs:0),T=4*(this._cubeSize-y);Ro(e,I,T,3*y,2*y),c.setRenderTarget(e),c.render(d,mc)}};function u1(i){let t=[],e=[],n=[],s=i,r=i-qs+1+Au.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qs?c=Au[o-i+qs-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],l=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*l),S=new Float32Array(g*p*l),y=new Float32Array(m*p*l);for(let T=0;T<l;T++){let b=T%3*2/3-1,w=T>2?0:-1,_=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];M.set(_,x*p*T),S.set(f,g*p*T);let v=[T,T,T,T,T,T];y.set(v,m*p*T)}let I=new Ee;I.setAttribute("position",new Ie(M,x)),I.setAttribute("uv",new Ie(S,g)),I.setAttribute("faceIndex",new Ie(y,m)),t.push(I),s>qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ru(i,t,e){let n=new Vn(i,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function f1(i,t,e){let n=new Float32Array(gs),s=new C(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sh(),fragmentShader:`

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
	`}function d1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Bc||c===zc,u=c===js||c===tr;if(h||u){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new jo(i)),d=h?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let l=a.image;return h&&l&&l.height>0||u&&l&&s(l)?(e===null&&(e=new jo(i)),d=h?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function p1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m1(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let l=r.get(f);l&&(t.remove(l),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let l=d.morphAttributes;for(let p in l){let x=l[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(d){let f=[],l=d.index,p=d.attributes.position,x=0;if(l!==null){let M=l.array;x=l.version;for(let S=0,y=M.length;S<y;S+=3){let I=M[S+0],T=M[S+1],b=M[S+2];f.push(I,T,T,b,b,I)}}else if(p!==void 0){let M=p.array;x=p.version;for(let S=0,y=M.length/3-1;S<y;S+=3){let I=S+0,T=S+1,b=S+2;f.push(I,T,T,b,b,I)}}else return;let g=new(Tf(f)?Ko:Zo)(f,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function u(d){let f=r.get(d);if(f){let l=d.index;l!==null&&f.version<l.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function g1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,l){i.drawElements(n,l,r,f*o),e.update(l,n,1)}function h(f,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,f*o,p),e.update(l,n,p))}function u(f,l,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=l[m];e.update(g,n,1)}function d(f,l,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)h(f[m]/o,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,r,f,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=l[M]*x[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function x1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y1(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let _=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;l===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*I*4*d),b=new Xo(T,y,I,d);b.type=hi,b.needsUpdate=!0;let w=S*4;for(let v=0;v<d;v++){let A=g[v],F=m[v],D=M[v],U=y*I*4*v;for(let G=0;G<A.count;G++){let P=G*w;l===!0&&(s.fromBufferAttribute(A,G),T[U+P+0]=s.x,T[U+P+1]=s.y,T[U+P+2]=s.z,T[U+P+3]=0),p===!0&&(s.fromBufferAttribute(F,G),T[U+P+4]=s.x,T[U+P+5]=s.y,T[U+P+6]=s.z,T[U+P+7]=0),x===!0&&(s.fromBufferAttribute(D,G),T[U+P+8]=s.x,T[U+P+9]=s.y,T[U+P+10]=s.z,T[U+P+11]=D.itemSize===4?s.w:1)}}f={count:d,texture:b,size:new It(y,I)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let x=0;x<h.length;x++)l+=h[x];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _1(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var ta=class extends An{constructor(t,e,n,s,r,o,a,c,h,u=Ks){if(u!==Ks&&u!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ks&&(n=ys),n===void 0&&u===nr&&(n=er),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Dn,this.minFilter=c!==void 0?c:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rf=new An,Fu=new ta(1,1),If=new Xo,Pf=new ml,Ff=new Jo,Du=[],Lu=[],Uu=new Float32Array(16),Nu=new Float32Array(9),Bu=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xa(i,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Bu.set(n),i.uniformMatrix2fv(this.addr,!1,Bu),sn(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),sn(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),sn(e,n)}}function E1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fu.compareFunction=Sf,r=Fu):r=Rf,e.setTexture2D(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pf,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ff,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||If,s)}function O1(i){switch(i){case 5126:return v1;case 35664:return M1;case 35665:return b1;case 35666:return S1;case 35674:return w1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return E1;case 35667:case 35671:return C1;case 35668:case 35672:return R1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return F1;case 36295:return D1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}function k1(i,t){i.uniform1fv(this.addr,t)}function V1(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function G1(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function W1(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X1(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q1(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y1(i,t){i.uniform1iv(this.addr,t)}function Z1(i,t){i.uniform2iv(this.addr,t)}function K1(i,t){i.uniform3iv(this.addr,t)}function $1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function Q1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Rf,r[o])}function nx(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pf,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ff,r[o])}function sx(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||If,r[o])}function rx(i){switch(i){case 5126:return k1;case 35664:return V1;case 35665:return G1;case 35666:return H1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return K1;case 35669:case 35673:return $1;case 5125:return J1;case 36294:return Q1;case 36295:return j1;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O1(e.type)}},_l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function zu(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(vc.lastIndex=0;;){let r=vc.exec(n),o=vc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){zu(e,h===void 0?new yl(a,i,t):new _l(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new vl(a),zu(e,d)),e=d}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ox(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ou(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,cx=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ku=new ge;function hx(i){Te._getMatrix(ku,Te.workingColorSpace,i);let t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case ga:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lx(i.getShaderSource(t),o)}else return s}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,t){let e;switch(t){case bp:e="Linear";break;case Sp:e="Reinhard";break;case wp:e="Cineon";break;case Tp:e="ACESFilmic";break;case Ep:e="AgX";break;case Kl:e="Neutral";break;case Ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new C;function dx(){Te.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}function bx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function Sx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case tr:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function Tx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uf:t="ENVMAP_BLENDING_MULTIPLY";break;case vp:t="ENVMAP_BLENDING_MIX";break;case Mp:t="ENVMAP_BLENDING_ADD";break}return t}function Ax(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ex(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=bx(e),h=Sx(e),u=wx(e),d=Tx(e),f=Ax(e),l=px(e),p=mx(r),x=s.createProgram(),g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),m.length>0&&(m+=`
`)):(g=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Hi?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=Ml(o),o=Gu(o,e),o=Hu(o,e),a=Ml(a),a=Gu(a,e),a=Hu(a,e),o=Wu(o),a=Wu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=M+g+o,y=M+m+a,I=Ou(s,s.VERTEX_SHADER,S),T=Ou(s,s.FRAGMENT_SHADER,y);s.attachShader(x,I),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(A){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(I).trim(),U=s.getShaderInfoLog(T).trim(),G=!0,P=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,T);else{let O=Vu(s,I,"vertex"),k=Vu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+O+`
`+k)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||U==="")&&(P=!1);P&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:D,prefix:g},fragmentShader:{log:U,prefix:m}})}s.deleteShader(I),s.deleteShader(T),w=new Js(s,x),_=gx(s,x)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,ax)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var Cx=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sl(t),e.set(t,n)),n}},Sl=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Rx(i,t,e,n,s,r,o){let a=new Yo,c=new bl,h=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,l=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return h.add(_),_===0?"uv":`uv${_}`}function g(_,v,A,F,D){let U=F.fog,G=D.geometry,P=_.isMeshStandardMaterial?F.environment:null,O=(_.isMeshStandardMaterial?e:t).get(_.envMap||P),k=O&&O.mapping===ma?O.image.height:null,J=p[_.type];_.precision!==null&&(l=s.getMaxPrecision(_.precision),l!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",l,"instead."));let X=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ct=X!==void 0?X.length:0,At=0;G.morphAttributes.position!==void 0&&(At=1),G.morphAttributes.normal!==void 0&&(At=2),G.morphAttributes.color!==void 0&&(At=3);let mt,Z,lt,vt;if(J){let Rt=li[J];mt=Rt.vertexShader,Z=Rt.fragmentShader}else mt=_.vertexShader,Z=_.fragmentShader,c.update(_),lt=c.getVertexShaderID(_),vt=c.getFragmentShaderID(_);let pt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,Xt=D.isBatchedMesh===!0,jt=!!_.map,ht=!!_.matcap,Mt=!!O,N=!!_.aoMap,Ot=!!_.lightMap,ut=!!_.bumpMap,Tt=!!_.normalMap,Et=!!_.displacementMap,Zt=!!_.emissiveMap,Ft=!!_.metalnessMap,L=!!_.roughnessMap,E=_.anisotropy>0,Q=_.clearcoat>0,rt=_.dispersion>0,j=_.iridescence>0,q=_.sheen>0,it=_.transmission>0,st=E&&!!_.anisotropyMap,dt=Q&&!!_.clearcoatMap,_t=Q&&!!_.clearcoatNormalMap,at=Q&&!!_.clearcoatRoughnessMap,xt=j&&!!_.iridescenceMap,gt=j&&!!_.iridescenceThicknessMap,Dt=q&&!!_.sheenColorMap,yt=q&&!!_.sheenRoughnessMap,Pt=!!_.specularMap,qt=!!_.specularColorMap,te=!!_.specularIntensityMap,V=it&&!!_.transmissionMap,W=it&&!!_.thicknessMap,z=!!_.gradientMap,H=!!_.alphaMap,B=_.alphaTest>0,Y=!!_.alphaHash,nt=!!_.extensions,ft=Hi;_.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let St={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:mt,fragmentShader:Z,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:vt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:l,batching:Xt,batchingColor:Xt&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:cr,alphaToCoverage:!!_.alphaToCoverage,map:jt,matcap:ht,envMap:Mt,envMapMode:Mt&&O.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:Ot,bumpMap:ut,normalMap:Tt,displacementMap:f&&Et,emissiveMap:Zt,normalMapObjectSpace:Tt&&_.normalMapType===Fp,normalMapTangentSpace:Tt&&_.normalMapType===nh,metalnessMap:Ft,roughnessMap:L,anisotropy:E,anisotropyMap:st,clearcoat:Q,clearcoatMap:dt,clearcoatNormalMap:_t,clearcoatRoughnessMap:at,dispersion:rt,iridescence:j,iridescenceMap:xt,iridescenceThicknessMap:gt,sheen:q,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:Pt,specularColorMap:qt,specularIntensityMap:te,transmission:it,transmissionMap:V,thicknessMap:W,gradientMap:z,opaque:_.transparent===!1&&_.blending===Zs&&_.alphaToCoverage===!1,alphaMap:H,alphaTest:B,alphaHash:Y,combine:_.combine,mapUv:jt&&x(_.map.channel),aoMapUv:N&&x(_.aoMap.channel),lightMapUv:Ot&&x(_.lightMap.channel),bumpMapUv:ut&&x(_.bumpMap.channel),normalMapUv:Tt&&x(_.normalMap.channel),displacementMapUv:Et&&x(_.displacementMap.channel),emissiveMapUv:Zt&&x(_.emissiveMap.channel),metalnessMapUv:Ft&&x(_.metalnessMap.channel),roughnessMapUv:L&&x(_.roughnessMap.channel),anisotropyMapUv:st&&x(_.anisotropyMap.channel),clearcoatMapUv:dt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:_t&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(_.sheenRoughnessMap.channel),specularMapUv:Pt&&x(_.specularMap.channel),specularColorMapUv:qt&&x(_.specularColorMap.channel),specularIntensityMapUv:te&&x(_.specularIntensityMap.channel),transmissionMapUv:V&&x(_.transmissionMap.channel),thicknessMapUv:W&&x(_.thicknessMap.channel),alphaMapUv:H&&x(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Tt||E),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(jt||H),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:zt,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:At,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:jt&&_.map.isVideoTexture===!0&&Te.getTransfer(_.map.colorSpace)===De,decodeVideoTextureEmissive:Zt&&_.emissiveMap.isVideoTexture===!0&&Te.getTransfer(_.emissiveMap.colorSpace)===De,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qe,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return St.vertexUv1s=h.has(1),St.vertexUv2s=h.has(2),St.vertexUv3s=h.has(3),h.clear(),St}function m(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)v.push(A),v.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(M(v,_),S(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function M(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function S(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let v=p[_.type],A;if(v){let F=li[v];A=_m.clone(F.uniforms)}else A=_.uniforms;return A}function I(_,v){let A;for(let F=0,D=u.length;F<D;F++){let U=u[F];if(U.cacheKey===v){A=U,++A.usedTimes;break}}return A===void 0&&(A=new Ex(i,v,_,r),u.push(A)),A}function T(_){if(--_.usedTimes===0){let v=u.indexOf(_);u[v]=u[u.length-1],u.pop(),_.destroy()}}function b(_){c.remove(_)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:b,programs:u,dispose:w}}function Ix(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,l,p,x,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:l,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=l,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,f,l,p,x,g){let m=o(d,f,l,p,x,g);l.transmission>0?n.push(m):l.transparent===!0?s.push(m):e.push(m)}function c(d,f,l,p,x,g){let m=o(d,f,l,p,x,g);l.transmission>0?n.unshift(m):l.transparent===!0?s.unshift(m):e.unshift(m)}function h(d,f){e.length>1&&e.sort(d||Px),n.length>1&&n.sort(f||qu),s.length>1&&s.sort(f||qu)}function u(){for(let d=t,f=i.length;d<f;d++){let l=i[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yu,i.set(n,[o])):s>=r.length?(o=new Yu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new bt};break;case"SpotLight":e={position:new C,direction:new C,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ux=0;function Nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Dx,e=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new C);let s=new C,r=new de,o=new de;function a(h){let u=0,d=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let l=0,p=0,x=0,g=0,m=0,M=0,S=0,y=0,I=0,T=0,b=0;h.sort(Nx);for(let _=0,v=h.length;_<v;_++){let A=h[_],F=A.color,D=A.intensity,U=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=F.r*D,d+=F.g*D,f+=F.b*D;else if(A.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(A.sh.coefficients[P],D);b++}else if(A.isDirectionalLight){let P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,k=e.get(A);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[l]=k,n.directionalShadowMap[l]=G,n.directionalShadowMatrix[l]=A.shadow.matrix,M++}n.directional[l]=P,l++}else if(A.isSpotLight){let P=t.get(A);P.position.setFromMatrixPosition(A.matrixWorld),P.color.copy(F).multiplyScalar(D),P.distance=U,P.coneCos=Math.cos(A.angle),P.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),P.decay=A.decay,n.spot[x]=P;let O=A.shadow;if(A.map&&(n.spotLightMap[I]=A.map,I++,O.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,A.castShadow){let k=e.get(A);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=G,y++}x++}else if(A.isRectAreaLight){let P=t.get(A);P.color.copy(F).multiplyScalar(D),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=P,g++}else if(A.isPointLight){let P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),P.distance=A.distance,P.decay=A.decay,A.castShadow){let O=A.shadow,k=e.get(A);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=A.shadow.matrix,S++}n.point[p]=P,p++}else if(A.isHemisphereLight){let P=t.get(A);P.skyColor.copy(A.color).multiplyScalar(D),P.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[m]=P,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==l||w.pointLength!==p||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==m||w.numDirectionalShadows!==M||w.numPointShadows!==S||w.numSpotShadows!==y||w.numSpotMaps!==I||w.numLightProbes!==b)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,w.directionalLength=l,w.pointLength=p,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=m,w.numDirectionalShadows=M,w.numPointShadows=S,w.numSpotShadows=y,w.numSpotMaps=I,w.numLightProbes=b,n.version=Ux++)}function c(h,u){let d=0,f=0,l=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let S=h[m];if(S.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(S.isSpotLight){let y=n.spot[l];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),l++}else if(S.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Zu(i){let t=new Bx(i),e=[],n=[];function s(u){h.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function zx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zu(i),t.set(s,[a])):r>=o.length?(a=new Zu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var wl=class extends Zi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends Zi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ox=`void main() {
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
}`;function Vx(i,t,e){let n=new Pr,s=new It,r=new It,o=new Re,a=new wl({depthPacking:Pp}),c=new Tl,h={},u=e.maxTextureSize,d={[Xi]:hn,[hn]:Xi,[qe]:qe},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Ox,fragmentShader:kx}),l=f.clone();l.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hf;let m=this.type;this.render=function(T,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let _=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Gi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=m!==Si&&this.type===Si,U=m===Si&&this.type!==Si;for(let G=0,P=T.length;G<P;G++){let O=T[G],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let J=k.getFrameExtents();if(s.multiply(J),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,k.mapSize.y=r.y)),k.map===null||D===!0||U===!0){let ct=this.type!==Si?{minFilter:Dn,magFilter:Dn}:{};k.map!==null&&k.map.dispose(),k.map=new Vn(s.x,s.y,ct),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let X=k.getViewportCount();for(let ct=0;ct<X;ct++){let At=k.getViewport(ct);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),F.viewport(o),k.updateMatrices(O,ct),n=k.getFrustum(),y(b,w,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===Si&&M(k,w),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(_,v,A)};function M(T,b){let w=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,l.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,l.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Vn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,w,f,x,null),l.uniforms.shadow_pass.value=T.mapPass.texture,l.uniforms.resolution.value=T.mapSize,l.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,w,l,x,null)}function S(T,b,w,_){let v=null,A=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)v=A;else if(v=w.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let F=v.uuid,D=b.uuid,U=h[F];U===void 0&&(U={},h[F]=U);let G=U[D];G===void 0&&(G=v.clone(),U[D]=G,b.addEventListener("dispose",I)),v=G}if(v.visible=b.visible,v.wireframe=b.wireframe,_===Si?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:d[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=i.properties.get(v);F.light=w}return v}function y(T,b,w,_,v){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let D=t.update(T),U=T.material;if(Array.isArray(U)){let G=D.groups;for(let P=0,O=G.length;P<O;P++){let k=G[P],J=U[k.materialIndex];if(J&&J.visible){let X=S(T,J,_,v);T.onBeforeShadow(i,T,b,w,D,X,k),i.renderBufferDirect(w,null,D,X,T,k),T.onAfterShadow(i,T,b,w,D,X,k)}}}else if(U.visible){let G=S(T,U,_,v);T.onBeforeShadow(i,T,b,w,D,G,null),i.renderBufferDirect(w,null,D,G,T,null),T.onAfterShadow(i,T,b,w,D,G,null)}}let F=T.children;for(let D=0,U=F.length;D<U;D++)y(F[D],b,w,_,v)}function I(T){T.target.removeEventListener("dispose",I);for(let w in h){let _=h[w],v=T.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var Gx={[Ic]:Pc,[Fc]:Uc,[Dc]:Nc,[Qs]:Lc,[Pc]:Ic,[Uc]:Fc,[Nc]:Dc,[Lc]:Qs};function Hx(i,t){function e(){let V=!1,W=new Re,z=null,H=new Re(0,0,0,0);return{setMask:function(B){z!==B&&!V&&(i.colorMask(B,B,B,B),z=B)},setLocked:function(B){V=B},setClear:function(B,Y,nt,ft,St){St===!0&&(B*=ft,Y*=ft,nt*=ft),W.set(B,Y,nt,ft),H.equals(W)===!1&&(i.clearColor(B,Y,nt,ft),H.copy(W))},reset:function(){V=!1,z=null,H.set(-1,0,0,0)}}}function n(){let V=!1,W=!1,z=null,H=null,B=null;return{setReversed:function(Y){if(W!==Y){let nt=t.get("EXT_clip_control");W?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let ft=B;B=null,this.setClear(ft)}W=Y},getReversed:function(){return W},setTest:function(Y){Y?pt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(Y){z!==Y&&!V&&(i.depthMask(Y),z=Y)},setFunc:function(Y){if(W&&(Y=Gx[Y]),H!==Y){switch(Y){case Ic:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=Y}},setLocked:function(Y){V=Y},setClear:function(Y){B!==Y&&(W&&(Y=1-Y),i.clearDepth(Y),B=Y)},reset:function(){V=!1,z=null,H=null,B=null,W=!1}}}function s(){let V=!1,W=null,z=null,H=null,B=null,Y=null,nt=null,ft=null,St=null;return{setTest:function(Rt){V||(Rt?pt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Rt){W!==Rt&&!V&&(i.stencilMask(Rt),W=Rt)},setFunc:function(Rt,Ht,$t){(z!==Rt||H!==Ht||B!==$t)&&(i.stencilFunc(Rt,Ht,$t),z=Rt,H=Ht,B=$t)},setOp:function(Rt,Ht,$t){(Y!==Rt||nt!==Ht||ft!==$t)&&(i.stencilOp(Rt,Ht,$t),Y=Rt,nt=Ht,ft=$t)},setLocked:function(Rt){V=Rt},setClear:function(Rt){St!==Rt&&(i.clearStencil(Rt),St=Rt)},reset:function(){V=!1,W=null,z=null,H=null,B=null,Y=null,nt=null,ft=null,St=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},d={},f=new WeakMap,l=[],p=null,x=!1,g=null,m=null,M=null,S=null,y=null,I=null,T=null,b=new bt(0,0,0),w=0,_=!1,v=null,A=null,F=null,D=null,U=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),P=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),P=O>=2);let J=null,X={},ct=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),mt=new Re().fromArray(ct),Z=new Re().fromArray(At);function lt(V,W,z,H){let B=new Uint8Array(4),Y=i.createTexture();i.bindTexture(V,Y),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<z;nt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,H,0,i.RGBA,i.UNSIGNED_BYTE,B):i.texImage2D(W+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,B);return Y}let vt={};vt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Qs),ut(!1),Tt(Zh),pt(i.CULL_FACE),N(Gi);function pt(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function zt(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Nt(V,W){return d[V]!==W?(i.bindFramebuffer(V,W),d[V]=W,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=W),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=W),!0):!1}function Xt(V,W){let z=l,H=!1;if(V){z=f.get(W),z===void 0&&(z=[],f.set(W,z));let B=V.textures;if(z.length!==B.length||z[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,nt=B.length;Y<nt;Y++)z[Y]=i.COLOR_ATTACHMENT0+Y;z.length=B.length,H=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,H=!0);H&&i.drawBuffers(z)}function jt(V){return p!==V?(i.useProgram(V),p=V,!0):!1}let ht={[ps]:i.FUNC_ADD,[ip]:i.FUNC_SUBTRACT,[sp]:i.FUNC_REVERSE_SUBTRACT};ht[rp]=i.MIN,ht[op]=i.MAX;let Mt={[ap]:i.ZERO,[cp]:i.ONE,[lp]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[up]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[pp]:i.ONE_MINUS_DST_COLOR,[fp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[yp]:i.CONSTANT_ALPHA,[_p]:i.ONE_MINUS_CONSTANT_ALPHA};function N(V,W,z,H,B,Y,nt,ft,St,Rt){if(V===Gi){x===!0&&(zt(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),V!==np){if(V!==g||Rt!==_){if((m!==ps||y!==ps)&&(i.blendEquation(i.FUNC_ADD),m=ps,y=ps),Rt)switch(V){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.ONE,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,S=null,I=null,T=null,b.set(0,0,0),w=0,g=V,_=Rt}return}B=B||W,Y=Y||z,nt=nt||H,(W!==m||B!==y)&&(i.blendEquationSeparate(ht[W],ht[B]),m=W,y=B),(z!==M||H!==S||Y!==I||nt!==T)&&(i.blendFuncSeparate(Mt[z],Mt[H],Mt[Y],Mt[nt]),M=z,S=H,I=Y,T=nt),(ft.equals(b)===!1||St!==w)&&(i.blendColor(ft.r,ft.g,ft.b,St),b.copy(ft),w=St),g=V,_=!1}function Ot(V,W){V.side===qe?zt(i.CULL_FACE):pt(i.CULL_FACE);let z=V.side===hn;W&&(z=!z),ut(z),V.blending===Zs&&V.transparent===!1?N(Gi):N(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let H=V.stencilWrite;a.setTest(H),H&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Zt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function Tt(V){V!==tp?(pt(i.CULL_FACE),V!==A&&(V===Zh?i.cullFace(i.BACK):V===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),A=V}function Et(V){V!==F&&(P&&i.lineWidth(V),F=V)}function Zt(V,W,z){V?(pt(i.POLYGON_OFFSET_FILL),(D!==W||U!==z)&&(i.polygonOffset(W,z),D=W,U=z)):zt(i.POLYGON_OFFSET_FILL)}function Ft(V){V?pt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function L(V){V===void 0&&(V=i.TEXTURE0+G-1),J!==V&&(i.activeTexture(V),J=V)}function E(V,W,z){z===void 0&&(J===null?z=i.TEXTURE0+G-1:z=J);let H=X[z];H===void 0&&(H={type:void 0,texture:void 0},X[z]=H),(H.type!==V||H.texture!==W)&&(J!==z&&(i.activeTexture(z),J=z),i.bindTexture(V,W||vt[V]),H.type=V,H.texture=W)}function Q(){let V=X[J];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function gt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(V){mt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),mt.copy(V))}function yt(V){Z.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Z.copy(V))}function Pt(V,W){let z=h.get(W);z===void 0&&(z=new WeakMap,h.set(W,z));let H=z.get(V);H===void 0&&(H=i.getUniformBlockIndex(W,V.name),z.set(V,H))}function qt(V,W){let H=h.get(W).get(V);c.get(W)!==H&&(i.uniformBlockBinding(W,H,V.__bindingPointIndex),c.set(W,H))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,X={},d={},f=new WeakMap,l=[],p=null,x=!1,g=null,m=null,M=null,S=null,y=null,I=null,T=null,b=new bt(0,0,0),w=0,_=!1,v=null,A=null,F=null,D=null,U=null,mt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:zt,bindFramebuffer:Nt,drawBuffers:Xt,useProgram:jt,setBlending:N,setMaterial:Ot,setFlipSided:ut,setCullFace:Tt,setLineWidth:Et,setPolygonOffset:Zt,setScissorTest:Ft,activeTexture:L,bindTexture:E,unbindTexture:Q,compressedTexImage2D:rt,compressedTexImage3D:j,texImage2D:xt,texImage3D:gt,updateUBOMapping:Pt,uniformBlockBinding:qt,texStorage2D:_t,texStorage3D:at,texSubImage2D:q,texSubImage3D:it,compressedTexSubImage2D:st,compressedTexSubImage3D:dt,scissor:Dt,viewport:yt,reset:te}}function Ku(i,t,e,n){let s=Wx(n);switch(e){case gf:return i*t;case yf:return i*t;case _f:return i*t*2;case vf:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case Mf:return i*t*2/s.components*s.byteLength;case th:return i*t*2/s.components*s.byteLength;case xf:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case eh:return i*t*4/s.components*s.byteLength;case No:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Hc:return Math.max(i,16)*Math.max(t,8)/4;case kc:case Gc:return Math.max(i,8)*Math.max(t,8)/2;case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case al:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bf:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wx(i){switch(i){case Ci:case df:return{byteLength:1,components:1};case Rr:case pf:case Vr:return{byteLength:2,components:1};case Jl:case Ql:return{byteLength:2,components:4};case ys:case $l:case hi:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new It,u=new WeakMap,d,f=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return l?new OffscreenCanvas(L,E):Ho("canvas")}function x(L,E,Q){let rt=1,j=Ft(L);if((j.width>Q||j.height>Q)&&(rt=Q/Math.max(j.width,j.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let q=Math.floor(rt*j.width),it=Math.floor(rt*j.height);d===void 0&&(d=p(q,it));let st=E?p(q,it):d;return st.width=q,st.height=it,st.getContext("2d").drawImage(L,0,0,q,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+it+")."),st}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,E,Q,rt,j=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let q=E;if(E===i.RED&&(Q===i.FLOAT&&(q=i.R32F),Q===i.HALF_FLOAT&&(q=i.R16F),Q===i.UNSIGNED_BYTE&&(q=i.R8)),E===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.R8UI),Q===i.UNSIGNED_SHORT&&(q=i.R16UI),Q===i.UNSIGNED_INT&&(q=i.R32UI),Q===i.BYTE&&(q=i.R8I),Q===i.SHORT&&(q=i.R16I),Q===i.INT&&(q=i.R32I)),E===i.RG&&(Q===i.FLOAT&&(q=i.RG32F),Q===i.HALF_FLOAT&&(q=i.RG16F),Q===i.UNSIGNED_BYTE&&(q=i.RG8)),E===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.RG8UI),Q===i.UNSIGNED_SHORT&&(q=i.RG16UI),Q===i.UNSIGNED_INT&&(q=i.RG32UI),Q===i.BYTE&&(q=i.RG8I),Q===i.SHORT&&(q=i.RG16I),Q===i.INT&&(q=i.RG32I)),E===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(q=i.RGB16UI),Q===i.UNSIGNED_INT&&(q=i.RGB32UI),Q===i.BYTE&&(q=i.RGB8I),Q===i.SHORT&&(q=i.RGB16I),Q===i.INT&&(q=i.RGB32I)),E===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),Q===i.UNSIGNED_INT&&(q=i.RGBA32UI),Q===i.BYTE&&(q=i.RGBA8I),Q===i.SHORT&&(q=i.RGBA16I),Q===i.INT&&(q=i.RGBA32I)),E===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),E===i.RGBA){let it=j?ga:Te.getTransfer(rt);Q===i.FLOAT&&(q=i.RGBA32F),Q===i.HALF_FLOAT&&(q=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(q=it===De?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(L,E){let Q;return L?E===null||E===ys||E===er?Q=i.DEPTH24_STENCIL8:E===hi?Q=i.DEPTH32F_STENCIL8:E===Rr&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ys||E===er?Q=i.DEPTH_COMPONENT24:E===hi?Q=i.DEPTH_COMPONENT32F:E===Rr&&(Q=i.DEPTH_COMPONENT16),Q}function I(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dn&&L.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function T(L){let E=L.target;E.removeEventListener("dispose",T),w(E),E.isVideoTexture&&u.delete(E)}function b(L){let E=L.target;E.removeEventListener("dispose",b),v(E)}function w(L){let E=n.get(L);if(E.__webglInit===void 0)return;let Q=L.source,rt=f.get(Q);if(rt){let j=rt[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(L),Object.keys(rt).length===0&&f.delete(Q)}n.remove(L)}function _(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let Q=L.source,rt=f.get(Q);delete rt[E.__cacheKey],o.memory.textures--}function v(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let j=0;j<E.__webglFramebuffer[rt].length;j++)i.deleteFramebuffer(E.__webglFramebuffer[rt][j]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Q=L.textures;for(let rt=0,j=Q.length;rt<j;rt++){let q=n.get(Q[rt]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(Q[rt])}n.remove(L)}let A=0;function F(){A=0}function D(){let L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function U(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function G(L,E){let Q=n.get(L);if(L.isVideoTexture&&Et(L),L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){let rt=L.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Q,L,E);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+E)}function P(L,E){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){Z(Q,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+E)}function O(L,E){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){Z(Q,L,E);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+E)}function k(L,E){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){lt(Q,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+E)}let J={[Cr]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Oc]:i.MIRRORED_REPEAT},X={[Dn]:i.NEAREST,[Rp]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},ct={[Dp]:i.NEVER,[Op]:i.ALWAYS,[Lp]:i.LESS,[Sf]:i.LEQUAL,[Up]:i.EQUAL,[zp]:i.GEQUAL,[Np]:i.GREATER,[Bp]:i.NOTEQUAL};function At(L,E){if(E.type===hi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===bn||E.magFilter===Ya||E.magFilter===lo||E.magFilter===xs||E.minFilter===bn||E.minFilter===Ya||E.minFilter===lo||E.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,J[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,J[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,J[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,X[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ct[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dn||E.minFilter!==lo&&E.minFilter!==xs||E.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function mt(L,E){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",T));let rt=E.source,j=f.get(rt);j===void 0&&(j={},f.set(rt,j));let q=U(E);if(q!==L.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),j[q].usedTimes++;let it=j[L.__cacheKey];it!==void 0&&(j[L.__cacheKey].usedTimes--,it.usedTimes===0&&_(E)),L.__cacheKey=q,L.__webglTexture=j[q].texture}return Q}function Z(L,E,Q){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let j=mt(L,E),q=E.source;e.bindTexture(rt,L.__webglTexture,i.TEXTURE0+Q);let it=n.get(q);if(q.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+Q);let st=Te.getPrimaries(Te.workingColorSpace),dt=E.colorSpace===Vi?null:Te.getPrimaries(E.colorSpace),_t=E.colorSpace===Vi||st===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let at=x(E.image,!1,s.maxTextureSize);at=Zt(E,at);let xt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),Dt=S(E.internalFormat,xt,gt,E.colorSpace,E.isVideoTexture);At(rt,E);let yt,Pt=E.mipmaps,qt=E.isVideoTexture!==!0,te=it.__version===void 0||j===!0,V=q.dataReady,W=I(E,at);if(E.isDepthTexture)Dt=y(E.format===nr,E.type),te&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Dt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,xt,gt,null));else if(E.isDataTexture)if(Pt.length>0){qt&&te&&e.texStorage2D(i.TEXTURE_2D,W,Dt,Pt[0].width,Pt[0].height);for(let z=0,H=Pt.length;z<H;z++)yt=Pt[z],qt?V&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,yt.width,yt.height,xt,gt,yt.data):e.texImage2D(i.TEXTURE_2D,z,Dt,yt.width,yt.height,0,xt,gt,yt.data);E.generateMipmaps=!1}else qt?(te&&e.texStorage2D(i.TEXTURE_2D,W,Dt,at.width,at.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,xt,gt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,xt,gt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){qt&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,W,Dt,Pt[0].width,Pt[0].height,at.depth);for(let z=0,H=Pt.length;z<H;z++)if(yt=Pt[z],E.format!==kn)if(xt!==null)if(qt){if(V)if(E.layerUpdates.size>0){let B=Ku(yt.width,yt.height,E.format,E.type);for(let Y of E.layerUpdates){let nt=yt.data.subarray(Y*B/yt.data.BYTES_PER_ELEMENT,(Y+1)*B/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,Y,yt.width,yt.height,1,xt,nt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,yt.width,yt.height,at.depth,xt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,Dt,yt.width,yt.height,at.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,yt.width,yt.height,at.depth,xt,gt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,z,Dt,yt.width,yt.height,at.depth,0,xt,gt,yt.data)}else{qt&&te&&e.texStorage2D(i.TEXTURE_2D,W,Dt,Pt[0].width,Pt[0].height);for(let z=0,H=Pt.length;z<H;z++)yt=Pt[z],E.format!==kn?xt!==null?qt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,z,Dt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?V&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,yt.width,yt.height,xt,gt,yt.data):e.texImage2D(i.TEXTURE_2D,z,Dt,yt.width,yt.height,0,xt,gt,yt.data)}else if(E.isDataArrayTexture)if(qt){if(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,W,Dt,at.width,at.height,at.depth),V)if(E.layerUpdates.size>0){let z=Ku(at.width,at.height,E.format,E.type);for(let H of E.layerUpdates){let B=at.data.subarray(H*z/at.data.BYTES_PER_ELEMENT,(H+1)*z/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,H,at.width,at.height,1,xt,gt,B)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,gt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,at.width,at.height,at.depth,0,xt,gt,at.data);else if(E.isData3DTexture)qt?(te&&e.texStorage3D(i.TEXTURE_3D,W,Dt,at.width,at.height,at.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,gt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,at.width,at.height,at.depth,0,xt,gt,at.data);else if(E.isFramebufferTexture){if(te)if(qt)e.texStorage2D(i.TEXTURE_2D,W,Dt,at.width,at.height);else{let z=at.width,H=at.height;for(let B=0;B<W;B++)e.texImage2D(i.TEXTURE_2D,B,Dt,z,H,0,xt,gt,null),z>>=1,H>>=1}}else if(Pt.length>0){if(qt&&te){let z=Ft(Pt[0]);e.texStorage2D(i.TEXTURE_2D,W,Dt,z.width,z.height)}for(let z=0,H=Pt.length;z<H;z++)yt=Pt[z],qt?V&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,xt,gt,yt):e.texImage2D(i.TEXTURE_2D,z,Dt,xt,gt,yt);E.generateMipmaps=!1}else if(qt){if(te){let z=Ft(at);e.texStorage2D(i.TEXTURE_2D,W,Dt,z.width,z.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,gt,at)}else e.texImage2D(i.TEXTURE_2D,0,Dt,xt,gt,at);g(E)&&m(rt),it.__version=q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function lt(L,E,Q){if(E.image.length!==6)return;let rt=mt(L,E),j=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Q);let q=n.get(j);if(j.version!==q.__version||rt===!0){e.activeTexture(i.TEXTURE0+Q);let it=Te.getPrimaries(Te.workingColorSpace),st=E.colorSpace===Vi?null:Te.getPrimaries(E.colorSpace),dt=E.colorSpace===Vi||it===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let _t=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,xt=[];for(let H=0;H<6;H++)!_t&&!at?xt[H]=x(E.image[H],!0,s.maxCubemapSize):xt[H]=at?E.image[H].image:E.image[H],xt[H]=Zt(E,xt[H]);let gt=xt[0],Dt=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),Pt=S(E.internalFormat,Dt,yt,E.colorSpace),qt=E.isVideoTexture!==!0,te=q.__version===void 0||rt===!0,V=j.dataReady,W=I(E,gt);At(i.TEXTURE_CUBE_MAP,E);let z;if(_t){qt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,W,Pt,gt.width,gt.height);for(let H=0;H<6;H++){z=xt[H].mipmaps;for(let B=0;B<z.length;B++){let Y=z[B];E.format!==kn?Dt!==null?qt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B,0,0,Y.width,Y.height,Dt,Y.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B,Pt,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B,0,0,Y.width,Y.height,Dt,yt,Y.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B,Pt,Y.width,Y.height,0,Dt,yt,Y.data)}}}else{if(z=E.mipmaps,qt&&te){z.length>0&&W++;let H=Ft(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,W,Pt,H.width,H.height)}for(let H=0;H<6;H++)if(at){qt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,xt[H].width,xt[H].height,Dt,yt,xt[H].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Pt,xt[H].width,xt[H].height,0,Dt,yt,xt[H].data);for(let B=0;B<z.length;B++){let nt=z[B].image[H].image;qt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B+1,0,0,nt.width,nt.height,Dt,yt,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B+1,Pt,nt.width,nt.height,0,Dt,yt,nt.data)}}else{qt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,Dt,yt,xt[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Pt,Dt,yt,xt[H]);for(let B=0;B<z.length;B++){let Y=z[B];qt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B+1,0,0,Dt,yt,Y.image[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,B+1,Pt,Dt,yt,Y.image[H])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),q.__version=j.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function vt(L,E,Q,rt,j,q){let it=r.convert(Q.format,Q.colorSpace),st=r.convert(Q.type),dt=S(Q.internalFormat,it,st,Q.colorSpace),_t=n.get(E),at=n.get(Q);if(at.__renderTarget=E,!_t.__hasExternalTextures){let xt=Math.max(1,E.width>>q),gt=Math.max(1,E.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,q,dt,xt,gt,E.depth,0,it,st,null):e.texImage2D(j,q,dt,xt,gt,0,it,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,j,at.__webglTexture,0,ut(E)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,j,at.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,E,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let rt=E.depthTexture,j=rt&&rt.isDepthTexture?rt.type:null,q=y(E.stencilBuffer,j),it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=ut(E);Tt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,q,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,L)}else{let rt=E.textures;for(let j=0;j<rt.length;j++){let q=rt[j],it=r.convert(q.format,q.colorSpace),st=r.convert(q.type),dt=S(q.internalFormat,it,st,q.colorSpace),_t=ut(E);Q&&Tt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,dt,E.width,E.height):Tt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,dt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(E.depthTexture);rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let j=rt.__webglTexture,q=ut(E);if(E.depthTexture.format===Ks)Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(E.depthTexture.format===nr)Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Nt(L){let E=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let rt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",j)};rt.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=rt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");zt(E.__webglFramebuffer,L)}else if(Q){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[rt],L,!1);else{let j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(L,E,Q){let rt=n.get(L);E!==void 0&&vt(rt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Nt(L)}function jt(L){let E=L.texture,Q=n.get(L),rt=n.get(E);L.addEventListener("dispose",b);let j=L.textures,q=L.isWebGLCubeRenderTarget===!0,it=j.length>1;if(it||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,o.memory.textures++),q){Q.__webglFramebuffer=[];for(let st=0;st<6;st++)if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer[st]=[];for(let dt=0;dt<E.mipmaps.length;dt++)Q.__webglFramebuffer[st][dt]=i.createFramebuffer()}else Q.__webglFramebuffer[st]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let st=0;st<E.mipmaps.length;st++)Q.__webglFramebuffer[st]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(it)for(let st=0,dt=j.length;st<dt;st++){let _t=n.get(j[st]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Tt(L)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let st=0;st<j.length;st++){let dt=j[st];Q.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[st]);let _t=r.convert(dt.format,dt.colorSpace),at=r.convert(dt.type),xt=S(dt.internalFormat,_t,at,dt.colorSpace,L.isXRRenderTarget===!0),gt=ut(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,xt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Q.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),At(i.TEXTURE_CUBE_MAP,E);for(let st=0;st<6;st++)if(E.mipmaps&&E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)vt(Q.__webglFramebuffer[st][dt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,dt);else vt(Q.__webglFramebuffer[st],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let st=0,dt=j.length;st<dt;st++){let _t=j[st],at=n.get(_t);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),At(i.TEXTURE_2D,_t),vt(Q.__webglFramebuffer,L,_t,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),g(_t)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,rt.__webglTexture),At(st,E),E.mipmaps&&E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)vt(Q.__webglFramebuffer[dt],L,E,i.COLOR_ATTACHMENT0,st,dt);else vt(Q.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,st,0);g(E)&&m(st),e.unbindTexture()}L.depthBuffer&&Nt(L)}function ht(L){let E=L.textures;for(let Q=0,rt=E.length;Q<rt;Q++){let j=E[Q];if(g(j)){let q=M(L),it=n.get(j).__webglTexture;e.bindTexture(q,it),m(q),e.unbindTexture()}}}let Mt=[],N=[];function Ot(L){if(L.samples>0){if(Tt(L)===!1){let E=L.textures,Q=L.width,rt=L.height,j=i.COLOR_BUFFER_BIT,q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(L),st=E.length>1;if(st)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);let _t=n.get(E[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,Q,rt,0,0,Q,rt,j,i.NEAREST),c===!0&&(Mt.length=0,N.length=0,Mt.push(i.COLOR_ATTACHMENT0+dt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Mt.push(q),N.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);let _t=n.get(E[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ut(L){return Math.min(s.maxSamples,L.samples)}function Tt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Et(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function Zt(L,E){let Q=L.colorSpace,rt=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==cr&&Q!==Vi&&(Te.getTransfer(Q)===De?(rt!==kn||j!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),E}function Ft(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=Xt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Tt}function qx(i,t){function e(n,s=Vi){let r,o=Te.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return i.BYTE;if(n===pf)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===$l)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Vr)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===xf)return i.RGB;if(n===kn)return i.RGBA;if(n===yf)return i.LUMINANCE;if(n===_f)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===vf)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===Mf)return i.RG;if(n===th)return i.RG_INTEGER;if(n===eh)return i.RGBA_INTEGER;if(n===No||n===Bo||n===zo||n===Oo)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Vc||n===Gc||n===Hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===Xc)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yc||n===Zc||n===Kc||n===$c||n===Jc||n===Qc||n===jc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===al||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bf||n===ll||n===hl||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Al=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yx={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),l=.02,p=.005;h.inputState.pinching&&f>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zx=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:Zx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,d=null,f=null,l=null,p=null,x=new El,g=e.getContextAttributes(),m=null,M=null,S=[],y=[],I=new It,T=null,b=new un;b.viewport=new Re;let w=new un;w.viewport=new Re;let _=[b,w],v=new Al,A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=S[Z];return lt===void 0&&(lt=new Tr,S[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=S[Z];return lt===void 0&&(lt=new Tr,S[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=S[Z];return lt===void 0&&(lt=new Tr,S[Z]=lt),lt.getHandSpace()};function D(Z){let lt=y.indexOf(Z.inputSource);if(lt===-1)return;let vt=S[lt];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,h||o),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let Z=0;Z<S.length;Z++){let lt=y[Z];lt!==null&&(y[Z]=null,S[Z].disconnect(lt))}A=null,F=null,x.reset(),t.setRenderTarget(m),l=null,f=null,d=null,s=null,M=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return f!==null?f:l},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let lt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),M=new Vn(l.framebufferWidth,l.framebufferHeight,{format:kn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let lt=null,vt=null,pt=null;g.depth&&(pt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=g.stencil?nr:Ks,vt=g.stencil?er:ys);let zt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Vn(f.textureWidth,f.textureHeight,{format:kn,type:Ci,depthTexture:new ta(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(Z){for(let lt=0;lt<Z.removed.length;lt++){let vt=Z.removed[lt],pt=y.indexOf(vt);pt>=0&&(y[pt]=null,S[pt].disconnect(vt))}for(let lt=0;lt<Z.added.length;lt++){let vt=Z.added[lt],pt=y.indexOf(vt);if(pt===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=y.length){y.push(vt),pt=Nt;break}else if(y[Nt]===null){y[Nt]=vt,pt=Nt;break}if(pt===-1)break}let zt=S[pt];zt&&zt.connect(vt)}}let P=new C,O=new C;function k(Z,lt,vt){P.setFromMatrixPosition(lt.matrixWorld),O.setFromMatrixPosition(vt.matrixWorld);let pt=P.distanceTo(O),zt=lt.projectionMatrix.elements,Nt=vt.projectionMatrix.elements,Xt=zt[14]/(zt[10]-1),jt=zt[14]/(zt[10]+1),ht=(zt[9]+1)/zt[5],Mt=(zt[9]-1)/zt[5],N=(zt[8]-1)/zt[0],Ot=(Nt[8]+1)/Nt[0],ut=Xt*N,Tt=Xt*Ot,Et=pt/(-N+Ot),Zt=Et*-N;if(lt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Zt),Z.translateZ(Et),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),zt[10]===-1)Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Ft=Xt+Et,L=jt+Et,E=ut-Zt,Q=Tt+(pt-Zt),rt=ht*jt/L*Ft,j=Mt*jt/L*Ft;Z.projectionMatrix.makePerspective(E,Q,rt,j,Ft,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function J(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let lt=Z.near,vt=Z.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),v.near=w.near=b.near=lt,v.far=w.far=b.far=vt,(A!==v.near||F!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,F=v.far),b.layers.mask=Z.layers.mask|2,w.layers.mask=Z.layers.mask|4,v.layers.mask=b.layers.mask|w.layers.mask;let pt=Z.parent,zt=v.cameras;J(v,pt);for(let Nt=0;Nt<zt.length;Nt++)J(zt[Nt],pt);zt.length===2?k(v,b,w):v.projectionMatrix.copy(b.projectionMatrix),X(Z,v,pt)};function X(Z,lt,vt){vt===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ir*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&l===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ct=null;function At(Z,lt){if(u=lt.getViewerPose(h||o),p=lt,u!==null){let vt=u.views;l!==null&&(t.setRenderTargetFramebuffer(M,l.framebuffer),t.setRenderTarget(M));let pt=!1;vt.length!==v.cameras.length&&(v.cameras.length=0,pt=!0);for(let Nt=0;Nt<vt.length;Nt++){let Xt=vt[Nt],jt=null;if(l!==null)jt=l.getViewport(Xt);else{let Mt=d.getViewSubImage(f,Xt);jt=Mt.viewport,Nt===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,f.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(M))}let ht=_[Nt];ht===void 0&&(ht=new un,ht.layers.enable(Nt),ht.viewport=new Re,_[Nt]=ht),ht.matrix.fromArray(Xt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Xt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(jt.x,jt.y,jt.width,jt.height),Nt===0&&(v.matrix.copy(ht.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),pt===!0&&v.cameras.push(ht)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Nt=d.getDepthInformation(vt[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,s.renderState)}}for(let vt=0;vt<S.length;vt++){let pt=y[vt],zt=S[vt];pt!==null&&zt!==void 0&&zt.update(pt,lt,h||o)}ct&&ct(Z,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let mt=new Cf;mt.setAnimationLoop(At),this.setAnimationLoop=function(Z){ct=Z},this.dispose=function(){}}},fs=new Gn,$x=new de;function Jx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ef(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,S,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&l(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,M,S):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),S=M.envMap,y=M.envMapRotation;S&&(g.envMap.value=S,fs.copy(y),fs.x*=-1,fs.y*=-1,fs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(fs)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let y=S.program;n.uniformBlockBinding(M,y)}function h(M,S){let y=s[M.id];y===void 0&&(p(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",g));let I=S.program;n.updateUBOMapping(M,I);let T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function u(M){let S=d();M.__bindingPointIndex=S;let y=i.createBuffer(),I=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let S=s[M.id],y=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,b=y.length;T<b;T++){let w=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,v=w.length;_<v;_++){let A=w[_];if(l(A,T,_,I)===!0){let F=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],U=0;for(let G=0;G<D.length;G++){let P=D[G],O=x(P);typeof P=="number"||typeof P=="boolean"?(A.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,F+U,A.__data)):P.isMatrix3?(A.__data[0]=P.elements[0],A.__data[1]=P.elements[1],A.__data[2]=P.elements[2],A.__data[3]=0,A.__data[4]=P.elements[3],A.__data[5]=P.elements[4],A.__data[6]=P.elements[5],A.__data[7]=0,A.__data[8]=P.elements[6],A.__data[9]=P.elements[7],A.__data[10]=P.elements[8],A.__data[11]=0):(P.toArray(A.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(M,S,y,I){let T=M.value,b=S+"_"+y;if(I[b]===void 0)return typeof T=="number"||typeof T=="boolean"?I[b]=T:I[b]=T.clone(),!0;{let w=I[b];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return I[b]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function p(M){let S=M.uniforms,y=0,I=16;for(let b=0,w=S.length;b<w;b++){let _=Array.isArray(S[b])?S[b]:[S[b]];for(let v=0,A=_.length;v<A;v++){let F=_[v],D=Array.isArray(F.value)?F.value:[F.value];for(let U=0,G=D.length;U<G;U++){let P=D[U],O=x(P),k=y%I,J=k%O.boundary,X=k+J;y+=J,X!==0&&I-X<O.storage&&(y+=I-X),F.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=O.storage}}}let T=y%I;return T>0&&(y+=I-T),M.__size=y,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){let S=M.target;S.removeEventListener("dispose",g);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var ea=class{constructor(t={}){let{canvas:e=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Hi,this.toneMappingExposure=1;let y=this,I=!1,T=0,b=0,w=null,_=-1,v=null,A=new Re,F=new Re,D=null,U=new bt(0),G=0,P=e.width,O=e.height,k=1,J=null,X=null,ct=new Re(0,0,P,O),At=new Re(0,0,P,O),mt=!1,Z=new Pr,lt=!1,vt=!1,pt=new de,zt=new de,Nt=new C,Xt=new Re,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function Mt(){return w===null?k:1}let N=n;function Ot(R,K){return e.getContext(R,K)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",B,!1),e.addEventListener("webglcontextcreationerror",Y,!1),N===null){let K="webgl2";if(N=Ot(K,R),N===null)throw Ot(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ut,Tt,Et,Zt,Ft,L,E,Q,rt,j,q,it,st,dt,_t,at,xt,gt,Dt,yt,Pt,qt,te,V;function W(){ut=new p1(N),ut.init(),qt=new qx(N,ut),Tt=new c1(N,ut,t,qt),Et=new Hx(N,ut),Tt.reverseDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),Zt=new x1(N),Ft=new Ix,L=new Xx(N,ut,Et,Ft,Tt,qt,Zt),E=new h1(y),Q=new d1(y),rt=new wm(N),te=new o1(N,rt),j=new m1(N,rt,Zt,te),q=new _1(N,j,rt,Zt),Dt=new y1(N,Tt,L),at=new l1(Ft),it=new Rx(y,E,Q,ut,Tt,te,at),st=new Jx(y,Ft),dt=new Fx,_t=new zx(ut),gt=new r1(y,E,Q,Et,q,l,c),xt=new Vx(y,q,Tt),V=new Qx(N,Zt,Tt,Et),yt=new a1(N,ut,Zt),Pt=new g1(N,ut,Zt),Zt.programs=it.programs,y.capabilities=Tt,y.extensions=ut,y.properties=Ft,y.renderLists=dt,y.shadowMap=xt,y.state=Et,y.info=Zt}W();let z=new Cl(y,N);this.xr=z,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=ut.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ut.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(P,O,!1))},this.getSize=function(R){return R.set(P,O)},this.setSize=function(R,K,et=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=R,O=K,e.width=Math.floor(R*k),e.height=Math.floor(K*k),et===!0&&(e.style.width=R+"px",e.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(P*k,O*k).floor()},this.setDrawingBufferSize=function(R,K,et){P=R,O=K,k=et,e.width=Math.floor(R*et),e.height=Math.floor(K*et),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(ct)},this.setViewport=function(R,K,et,tt){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,K,et,tt),Et.viewport(A.copy(ct).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(At)},this.setScissor=function(R,K,et,tt){R.isVector4?At.set(R.x,R.y,R.z,R.w):At.set(R,K,et,tt),Et.scissor(F.copy(At).multiplyScalar(k).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(R){Et.setScissorTest(mt=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){X=R},this.getClearColor=function(R){return R.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(R=!0,K=!0,et=!0){let tt=0;if(R){let $=!1;if(w!==null){let Ct=w.texture.format;$=Ct===eh||Ct===th||Ct===jl}if($){let Ct=w.texture.type,Ut=Ct===Ci||Ct===ys||Ct===Rr||Ct===er||Ct===Jl||Ct===Ql,kt=gt.getClearColor(),Wt=gt.getClearAlpha(),se=kt.r,he=kt.g,Yt=kt.b;Ut?(p[0]=se,p[1]=he,p[2]=Yt,p[3]=Wt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=se,x[1]=he,x[2]=Yt,x[3]=Wt,N.clearBufferiv(N.COLOR,0,x))}else tt|=N.COLOR_BUFFER_BIT}K&&(tt|=N.DEPTH_BUFFER_BIT),et&&(tt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",B,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),dt.dispose(),_t.dispose(),Ft.dispose(),E.dispose(),Q.dispose(),q.dispose(),te.dispose(),V.dispose(),it.dispose(),z.dispose(),z.removeEventListener("sessionstart",Se),z.removeEventListener("sessionend",ve),Me.stop()};function H(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let R=Zt.autoReset,K=xt.enabled,et=xt.autoUpdate,tt=xt.needsUpdate,$=xt.type;W(),Zt.autoReset=R,xt.enabled=K,xt.autoUpdate=et,xt.needsUpdate=tt,xt.type=$}function Y(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){let K=R.target;K.removeEventListener("dispose",nt),ft(K)}function ft(R){St(R),Ft.remove(R)}function St(R){let K=Ft.get(R).programs;K!==void 0&&(K.forEach(function(et){it.releaseProgram(et)}),R.isShaderMaterial&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,et,tt,$,Ct){K===null&&(K=jt);let Ut=$.isMesh&&$.matrixWorld.determinant()<0,kt=ne(R,K,et,tt,$);Et.setMaterial(tt,Ut);let Wt=et.index,se=1;if(tt.wireframe===!0){if(Wt=j.getWireframeAttribute(et),Wt===void 0)return;se=2}let he=et.drawRange,Yt=et.attributes.position,ue=he.start*se,re=(he.start+he.count)*se;Ct!==null&&(ue=Math.max(ue,Ct.start*se),re=Math.min(re,(Ct.start+Ct.count)*se)),Wt!==null?(ue=Math.max(ue,0),re=Math.min(re,Wt.count)):Yt!=null&&(ue=Math.max(ue,0),re=Math.min(re,Yt.count));let we=re-ue;if(we<0||we===1/0)return;te.setup($,tt,kt,et,Wt);let We,Qt=yt;if(Wt!==null&&(We=rt.get(Wt),Qt=Pt,Qt.setIndex(We)),$.isMesh)tt.wireframe===!0?(Et.setLineWidth(tt.wireframeLinewidth*Mt()),Qt.setMode(N.LINES)):Qt.setMode(N.TRIANGLES);else if($.isLine){let Gt=tt.linewidth;Gt===void 0&&(Gt=1),Et.setLineWidth(Gt*Mt()),$.isLineSegments?Qt.setMode(N.LINES):$.isLineLoop?Qt.setMode(N.LINE_LOOP):Qt.setMode(N.LINE_STRIP)}else $.isPoints?Qt.setMode(N.POINTS):$.isSprite&&Qt.setMode(N.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Qt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Qt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Gt=$._multiDrawStarts,Ke=$._multiDrawCounts,ye=$._multiDrawCount,rn=Wt?rt.get(Wt).bytesPerElement:1,Tn=Ft.get(tt).currentProgram.getUniforms();for(let _n=0;_n<ye;_n++)Tn.setValue(N,"_gl_DrawID",_n),Qt.render(Gt[_n]/rn,Ke[_n])}else if($.isInstancedMesh)Qt.renderInstances(ue,we,$.count);else if(et.isInstancedBufferGeometry){let Gt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ke=Math.min(et.instanceCount,Gt);Qt.renderInstances(ue,we,Ke)}else Qt.render(ue,we)};function Rt(R,K,et){R.transparent===!0&&R.side===qe&&R.forceSinglePass===!1?(R.side=hn,R.needsUpdate=!0,wt(R,K,et),R.side=Xi,R.needsUpdate=!0,wt(R,K,et),R.side=qe):wt(R,K,et)}this.compile=function(R,K,et=null){et===null&&(et=R),m=_t.get(et),m.init(K),S.push(m),et.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),R!==et&&R.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let tt=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ct=$.material;if(Ct)if(Array.isArray(Ct))for(let Ut=0;Ut<Ct.length;Ut++){let kt=Ct[Ut];Rt(kt,et,$),tt.add(kt)}else Rt(Ct,et,$),tt.add(Ct)}),S.pop(),m=null,tt},this.compileAsync=function(R,K,et=null){let tt=this.compile(R,K,et);return new Promise($=>{function Ct(){if(tt.forEach(function(Ut){Ft.get(Ut).currentProgram.isReady()&&tt.delete(Ut)}),tt.size===0){$(R);return}setTimeout(Ct,10)}ut.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ht=null;function $t(R){Ht&&Ht(R)}function Se(){Me.stop()}function ve(){Me.start()}let Me=new Cf;Me.setAnimationLoop($t),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(R){Ht=R,z.setAnimationLoop(R),R===null?Me.stop():Me.start()},z.addEventListener("sessionstart",Se),z.addEventListener("sessionend",ve),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(K),K=z.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,K,w),m=_t.get(R,S.length),m.init(K),S.push(m),zt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Z.setFromProjectionMatrix(zt),vt=this.localClippingEnabled,lt=at.init(this.clippingPlanes,vt),g=dt.get(R,M.length),g.init(),M.push(g),z.enabled===!0&&z.isPresenting===!0){let Ct=y.xr.getDepthSensingMesh();Ct!==null&&ze(Ct,K,-1/0,y.sortObjects)}ze(R,K,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(J,X),ht=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,ht&&gt.addToRenderList(g,R),this.info.render.frame++,lt===!0&&at.beginShadows();let et=m.state.shadowsArray;xt.render(et,R,K),lt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=g.opaque,$=g.transmissive;if(m.setupLights(),K.isArrayCamera){let Ct=K.cameras;if($.length>0)for(let Ut=0,kt=Ct.length;Ut<kt;Ut++){let Wt=Ct[Ut];ot(tt,$,R,Wt)}ht&&gt.render(R);for(let Ut=0,kt=Ct.length;Ut<kt;Ut++){let Wt=Ct[Ut];ae(g,R,Wt,Wt.viewport)}}else $.length>0&&ot(tt,$,R,K),ht&&gt.render(R),ae(g,R,K);w!==null&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(y,R,K),te.resetDefaultState(),_=-1,v=null,S.pop(),S.length>0?(m=S[S.length-1],lt===!0&&at.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ze(R,K,et,tt){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){tt&&Xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(zt);let Ut=q.update(R),kt=R.material;kt.visible&&g.push(R,Ut,kt,et,Xt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let Ut=q.update(R),kt=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xt.copy(R.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Xt.copy(Ut.boundingSphere.center)),Xt.applyMatrix4(R.matrixWorld).applyMatrix4(zt)),Array.isArray(kt)){let Wt=Ut.groups;for(let se=0,he=Wt.length;se<he;se++){let Yt=Wt[se],ue=kt[Yt.materialIndex];ue&&ue.visible&&g.push(R,Ut,ue,et,Xt.z,Yt)}}else kt.visible&&g.push(R,Ut,kt,et,Xt.z,null)}}let Ct=R.children;for(let Ut=0,kt=Ct.length;Ut<kt;Ut++)ze(Ct[Ut],K,et,tt)}function ae(R,K,et,tt){let $=R.opaque,Ct=R.transmissive,Ut=R.transparent;m.setupLightsView(et),lt===!0&&at.setGlobalState(y.clippingPlanes,et),tt&&Et.viewport(A.copy(tt)),$.length>0&&Lt($,K,et),Ct.length>0&&Lt(Ct,K,et),Ut.length>0&&Lt(Ut,K,et),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ot(R,K,et,tt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[tt.id]===void 0&&(m.state.transmissionRenderTarget[tt.id]=new Vn(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Vr:Ci,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));let Ct=m.state.transmissionRenderTarget[tt.id],Ut=tt.viewport||A;Ct.setSize(Ut.z,Ut.w);let kt=y.getRenderTarget();y.setRenderTarget(Ct),y.getClearColor(U),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),ht&&gt.render(et);let Wt=y.toneMapping;y.toneMapping=Hi;let se=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),m.setupLightsView(tt),lt===!0&&at.setGlobalState(y.clippingPlanes,tt),Lt(R,et,tt),L.updateMultisampleRenderTarget(Ct),L.updateRenderTargetMipmap(Ct),ut.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Yt=0,ue=K.length;Yt<ue;Yt++){let re=K[Yt],we=re.object,We=re.geometry,Qt=re.material,Gt=re.group;if(Qt.side===qe&&we.layers.test(tt.layers)){let Ke=Qt.side;Qt.side=hn,Qt.needsUpdate=!0,Jt(we,et,tt,We,Qt,Gt),Qt.side=Ke,Qt.needsUpdate=!0,he=!0}}he===!0&&(L.updateMultisampleRenderTarget(Ct),L.updateRenderTargetMipmap(Ct))}y.setRenderTarget(kt),y.setClearColor(U,G),se!==void 0&&(tt.viewport=se),y.toneMapping=Wt}function Lt(R,K,et){let tt=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Ct=R.length;$<Ct;$++){let Ut=R[$],kt=Ut.object,Wt=Ut.geometry,se=tt===null?Ut.material:tt,he=Ut.group;kt.layers.test(et.layers)&&Jt(kt,K,et,Wt,se,he)}}function Jt(R,K,et,tt,$,Ct){R.onBeforeRender(y,K,et,tt,$,Ct),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(y,K,et,tt,R,Ct),$.transparent===!0&&$.side===qe&&$.forceSinglePass===!1?($.side=hn,$.needsUpdate=!0,y.renderBufferDirect(et,K,tt,$,R,Ct),$.side=Xi,$.needsUpdate=!0,y.renderBufferDirect(et,K,tt,$,R,Ct),$.side=qe):y.renderBufferDirect(et,K,tt,$,R,Ct),R.onAfterRender(y,K,et,tt,$,Ct)}function wt(R,K,et){K.isScene!==!0&&(K=jt);let tt=Ft.get(R),$=m.state.lights,Ct=m.state.shadowsArray,Ut=$.state.version,kt=it.getParameters(R,$.state,Ct,K,et),Wt=it.getProgramCacheKey(kt),se=tt.programs;tt.environment=R.isMeshStandardMaterial?K.environment:null,tt.fog=K.fog,tt.envMap=(R.isMeshStandardMaterial?Q:E).get(R.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,se===void 0&&(R.addEventListener("dispose",nt),se=new Map,tt.programs=se);let he=se.get(Wt);if(he!==void 0){if(tt.currentProgram===he&&tt.lightsStateVersion===Ut)return Kt(R,kt),he}else kt.uniforms=it.getUniforms(R),R.onBeforeCompile(kt,y),he=it.acquireProgram(kt,Wt),se.set(Wt,he),tt.uniforms=kt.uniforms;let Yt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Yt.clippingPlanes=at.uniform),Kt(R,kt),tt.needsLights=oe(R),tt.lightsStateVersion=Ut,tt.needsLights&&(Yt.ambientLightColor.value=$.state.ambient,Yt.lightProbe.value=$.state.probe,Yt.directionalLights.value=$.state.directional,Yt.directionalLightShadows.value=$.state.directionalShadow,Yt.spotLights.value=$.state.spot,Yt.spotLightShadows.value=$.state.spotShadow,Yt.rectAreaLights.value=$.state.rectArea,Yt.ltc_1.value=$.state.rectAreaLTC1,Yt.ltc_2.value=$.state.rectAreaLTC2,Yt.pointLights.value=$.state.point,Yt.pointLightShadows.value=$.state.pointShadow,Yt.hemisphereLights.value=$.state.hemi,Yt.directionalShadowMap.value=$.state.directionalShadowMap,Yt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Yt.spotShadowMap.value=$.state.spotShadowMap,Yt.spotLightMatrix.value=$.state.spotLightMatrix,Yt.spotLightMap.value=$.state.spotLightMap,Yt.pointShadowMap.value=$.state.pointShadowMap,Yt.pointShadowMatrix.value=$.state.pointShadowMatrix),tt.currentProgram=he,tt.uniformsList=null,he}function ee(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Js.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Kt(R,K){let et=Ft.get(R);et.outputColorSpace=K.outputColorSpace,et.batching=K.batching,et.batchingColor=K.batchingColor,et.instancing=K.instancing,et.instancingColor=K.instancingColor,et.instancingMorph=K.instancingMorph,et.skinning=K.skinning,et.morphTargets=K.morphTargets,et.morphNormals=K.morphNormals,et.morphColors=K.morphColors,et.morphTargetsCount=K.morphTargetsCount,et.numClippingPlanes=K.numClippingPlanes,et.numIntersection=K.numClipIntersection,et.vertexAlphas=K.vertexAlphas,et.vertexTangents=K.vertexTangents,et.toneMapping=K.toneMapping}function ne(R,K,et,tt,$){K.isScene!==!0&&(K=jt),L.resetTextureUnits();let Ct=K.fog,Ut=tt.isMeshStandardMaterial?K.environment:null,kt=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:cr,Wt=(tt.isMeshStandardMaterial?Q:E).get(tt.envMap||Ut),se=tt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,he=!!et.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Yt=!!et.morphAttributes.position,ue=!!et.morphAttributes.normal,re=!!et.morphAttributes.color,we=Hi;tt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(we=y.toneMapping);let We=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Qt=We!==void 0?We.length:0,Gt=Ft.get(tt),Ke=m.state.lights;if(lt===!0&&(vt===!0||R!==v)){let an=R===v&&tt.id===_;at.setState(tt,R,an)}let ye=!1;tt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ke.state.version||Gt.outputColorSpace!==kt||$.isBatchedMesh&&Gt.batching===!1||!$.isBatchedMesh&&Gt.batching===!0||$.isBatchedMesh&&Gt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Gt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Gt.instancing===!1||!$.isInstancedMesh&&Gt.instancing===!0||$.isSkinnedMesh&&Gt.skinning===!1||!$.isSkinnedMesh&&Gt.skinning===!0||$.isInstancedMesh&&Gt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Gt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Gt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Gt.instancingMorph===!1&&$.morphTexture!==null||Gt.envMap!==Wt||tt.fog===!0&&Gt.fog!==Ct||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==at.numPlanes||Gt.numIntersection!==at.numIntersection)||Gt.vertexAlphas!==se||Gt.vertexTangents!==he||Gt.morphTargets!==Yt||Gt.morphNormals!==ue||Gt.morphColors!==re||Gt.toneMapping!==we||Gt.morphTargetsCount!==Qt)&&(ye=!0):(ye=!0,Gt.__version=tt.version);let rn=Gt.currentProgram;ye===!0&&(rn=wt(tt,K,$));let Tn=!1,_n=!1,Li=!1,fe=rn.getUniforms(),Oe=Gt.uniforms;if(Et.useProgram(rn.program)&&(Tn=!0,_n=!0,Li=!0),tt.id!==_&&(_=tt.id,_n=!0),Tn||v!==R){Et.buffers.depth.getReversed()?(pt.copy(R.projectionMatrix),sm(pt),rm(pt),fe.setValue(N,"projectionMatrix",pt)):fe.setValue(N,"projectionMatrix",R.projectionMatrix),fe.setValue(N,"viewMatrix",R.matrixWorldInverse);let zn=fe.map.cameraPosition;zn!==void 0&&zn.setValue(N,Nt.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&fe.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&fe.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,_n=!0,Li=!0)}if($.isSkinnedMesh){fe.setOptional(N,$,"bindMatrix"),fe.setOptional(N,$,"bindMatrixInverse");let an=$.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),fe.setValue(N,"boneTexture",an.boneTexture,L))}$.isBatchedMesh&&(fe.setOptional(N,$,"batchingTexture"),fe.setValue(N,"batchingTexture",$._matricesTexture,L),fe.setOptional(N,$,"batchingIdTexture"),fe.setValue(N,"batchingIdTexture",$._indirectTexture,L),fe.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&fe.setValue(N,"batchingColorTexture",$._colorsTexture,L));let on=et.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Dt.update($,et,rn),(_n||Gt.receiveShadow!==$.receiveShadow)&&(Gt.receiveShadow=$.receiveShadow,fe.setValue(N,"receiveShadow",$.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Oe.envMap.value=Wt,Oe.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&K.environment!==null&&(Oe.envMapIntensity.value=K.environmentIntensity),_n&&(fe.setValue(N,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&en(Oe,Li),Ct&&tt.fog===!0&&st.refreshFogUniforms(Oe,Ct),st.refreshMaterialUniforms(Oe,tt,k,O,m.state.transmissionRenderTarget[R.id]),Js.upload(N,ee(Gt),Oe,L)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Js.upload(N,ee(Gt),Oe,L),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&fe.setValue(N,"center",$.center),fe.setValue(N,"modelViewMatrix",$.modelViewMatrix),fe.setValue(N,"normalMatrix",$.normalMatrix),fe.setValue(N,"modelMatrix",$.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let an=tt.uniformsGroups;for(let zn=0,$n=an.length;zn<$n;zn++){let mr=an[zn];V.update(mr,rn),V.bind(mr,rn)}}return rn}function en(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function oe(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,K,et){Ft.get(R.texture).__webglTexture=K,Ft.get(R.depthTexture).__webglTexture=et;let tt=Ft.get(R);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=et===void 0,tt.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,K){let et=Ft.get(R);et.__webglFramebuffer=K,et.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,et=0){w=R,T=K,b=et;let tt=!0,$=null,Ct=!1,Ut=!1;if(R){let Wt=Ft.get(R);if(Wt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(N.FRAMEBUFFER,null),tt=!1;else if(Wt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Wt.__hasExternalTextures)L.rebindTextures(R,Ft.get(R.texture).__webglTexture,Ft.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Yt=R.depthTexture;if(Wt.__boundDepthTexture!==Yt){if(Yt!==null&&Ft.has(Yt)&&(R.width!==Yt.image.width||R.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}let se=R.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ut=!0);let he=Ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(he[K])?$=he[K][et]:$=he[K],Ct=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?$=Ft.get(R).__webglMultisampledFramebuffer:Array.isArray(he)?$=he[et]:$=he,A.copy(R.viewport),F.copy(R.scissor),D=R.scissorTest}else A.copy(ct).multiplyScalar(k).floor(),F.copy(At).multiplyScalar(k).floor(),D=mt;if(Et.bindFramebuffer(N.FRAMEBUFFER,$)&&tt&&Et.drawBuffers(R,$),Et.viewport(A),Et.scissor(F),Et.setScissorTest(D),Ct){let Wt=Ft.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+K,Wt.__webglTexture,et)}else if(Ut){let Wt=Ft.get(R.texture),se=K||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.__webglTexture,et||0,se)}_=-1},this.readRenderTargetPixels=function(R,K,et,tt,$,Ct,Ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt){Et.bindFramebuffer(N.FRAMEBUFFER,kt);try{let Wt=R.texture,se=Wt.format,he=Wt.type;if(!Tt.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-tt&&et>=0&&et<=R.height-$&&N.readPixels(K,et,tt,$,qt.convert(se),qt.convert(he),Ct)}finally{let Wt=w!==null?Ft.get(w).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,K,et,tt,$,Ct,Ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt){let Wt=R.texture,se=Wt.format,he=Wt.type;if(!Tt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=R.width-tt&&et>=0&&et<=R.height-$){Et.bindFramebuffer(N.FRAMEBUFFER,kt);let Yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.bufferData(N.PIXEL_PACK_BUFFER,Ct.byteLength,N.STREAM_READ),N.readPixels(K,et,tt,$,qt.convert(se),qt.convert(he),0);let ue=w!==null?Ft.get(w).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,ue);let re=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await im(N,re,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ct),N.deleteBuffer(Yt),N.deleteSync(re),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,K=null,et=0){R.isTexture!==!0&&(Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1]);let tt=Math.pow(2,-et),$=Math.floor(R.image.width*tt),Ct=Math.floor(R.image.height*tt),Ut=K!==null?K.x:0,kt=K!==null?K.y:0;L.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,et,0,0,Ut,kt,$,Ct),Et.unbindTexture()},this.copyTextureToTexture=function(R,K,et=null,tt=null,$=0){R.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,R=arguments[1],K=arguments[2],$=arguments[3]||0,et=null);let Ct,Ut,kt,Wt,se,he,Yt,ue,re,we=R.isCompressedTexture?R.mipmaps[$]:R.image;et!==null?(Ct=et.max.x-et.min.x,Ut=et.max.y-et.min.y,kt=et.isBox3?et.max.z-et.min.z:1,Wt=et.min.x,se=et.min.y,he=et.isBox3?et.min.z:0):(Ct=we.width,Ut=we.height,kt=we.depth||1,Wt=0,se=0,he=0),tt!==null?(Yt=tt.x,ue=tt.y,re=tt.z):(Yt=0,ue=0,re=0);let We=qt.convert(K.format),Qt=qt.convert(K.type),Gt;K.isData3DTexture?(L.setTexture3D(K,0),Gt=N.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(L.setTexture2DArray(K,0),Gt=N.TEXTURE_2D_ARRAY):(L.setTexture2D(K,0),Gt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,K.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,K.unpackAlignment);let Ke=N.getParameter(N.UNPACK_ROW_LENGTH),ye=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rn=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),_n=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,se),N.pixelStorei(N.UNPACK_SKIP_IMAGES,he);let Li=R.isDataArrayTexture||R.isData3DTexture,fe=K.isDataArrayTexture||K.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Oe=Ft.get(R),on=Ft.get(K),an=Ft.get(Oe.__renderTarget),zn=Ft.get(on.__renderTarget);Et.bindFramebuffer(N.READ_FRAMEBUFFER,an.__webglFramebuffer),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let $n=0;$n<kt;$n++)Li&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(R).__webglTexture,$,he+$n),R.isDepthTexture?(fe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(K).__webglTexture,$,re+$n),N.blitFramebuffer(Wt,se,Ct,Ut,Yt,ue,Ct,Ut,N.DEPTH_BUFFER_BIT,N.NEAREST)):fe?N.copyTexSubImage3D(Gt,$,Yt,ue,re+$n,Wt,se,Ct,Ut):N.copyTexSubImage2D(Gt,$,Yt,ue,re+$n,Wt,se,Ct,Ut);Et.bindFramebuffer(N.READ_FRAMEBUFFER,null),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fe?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Gt,$,Yt,ue,re,Ct,Ut,kt,We,Qt,we.data):K.isCompressedArrayTexture?N.compressedTexSubImage3D(Gt,$,Yt,ue,re,Ct,Ut,kt,We,we.data):N.texSubImage3D(Gt,$,Yt,ue,re,Ct,Ut,kt,We,Qt,we):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,$,Yt,ue,Ct,Ut,We,Qt,we.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,$,Yt,ue,we.width,we.height,We,we.data):N.texSubImage2D(N.TEXTURE_2D,$,Yt,ue,Ct,Ut,We,Qt,we);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ke),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,_n),$===0&&K.generateMipmaps&&N.generateMipmap(Gt),Et.unbindTexture()},this.copyTextureToTexture3D=function(R,K,et=null,tt=null,$=0){return R.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,tt=arguments[1]||null,R=arguments[2],K=arguments[3],$=arguments[4]||0),Mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,K,et,tt,$)},this.initRenderTarget=function(R){Ft.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Et.unbindTexture()},this.resetState=function(){T=0,b=0,w=null,Et.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var sr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $u=new C,Ju=new Re,Qu=new Re,jx=new C,ju=new de,Po=new C,Mc=new _s,tf=new de,bc=new qo,rr=class extends Le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new de,this.bindMatrixInverse=new de,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Po),this.boundingBox.expandByPoint(Po)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _s),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Po),this.boundingSphere.expandByPoint(Po)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mc.copy(this.boundingSphere),Mc.applyMatrix4(s),t.ray.intersectsSphere(Mc)!==!1&&(tf.copy(s).invert(),bc.copy(t.ray).applyMatrix4(tf),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,bc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ju.fromBufferAttribute(s.attributes.skinIndex,t),Qu.fromBufferAttribute(s.attributes.skinWeight,t),$u.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Qu.getComponent(r);if(o!==0){let a=Ju.getComponent(r);ju.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(jx.copy($u).applyMatrix4(ju),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Fr=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rl=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,c,h=Dn,u=Dn,d,f){super(null,o,a,c,h,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ef=new de,ty=new de,na=class i{constructor(t=[],e=[]){this.uuid=Ji(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new de)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new de;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ty;ef.multiplyMatrices(a,e[r]),ef.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Rl(e,t,t,kn,hi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Fr),this.bones.push(o),this.boneInverses.push(new de().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var Ri=class extends An{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,l=(o-u)/f;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new de;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ln(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(ln(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,l=h-this.aY;c=f*u-l*d+this.aX,h=f*d+l*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Il=class extends Dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,d){let f=(o-r)/h-(a-r)/(h+u)+(a-o)/u,l=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,l*=u,s(o,a,f,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fo=new C,Sc=new rh,wc=new rh,Tc=new rh,En=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(Fo.subVectors(s[0],s[1]).add(s[0]),h=Fo);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(d),l),x=Math.pow(d.distanceToSquared(f),l),g=Math.pow(f.distanceToSquared(u),l);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Sc.initNonuniformCatmullRom(h.x,d.x,f.x,u.x,p,x,g),wc.initNonuniformCatmullRom(h.y,d.y,f.y,u.y,p,x,g),Tc.initNonuniformCatmullRom(h.z,d.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(h.x,d.x,f.x,u.x,this.tension),wc.initCatmullRom(h.y,d.y,f.y,u.y,this.tension),Tc.initCatmullRom(h.z,d.z,f.z,u.z,this.tension));return n.set(Sc.calc(c),wc.calc(c),Tc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ey(i,t){let e=1-i;return e*e*t}function ny(i,t){return 2*(1-i)*i*t}function iy(i,t){return i*i*t}function Ar(i,t,e,n){return ey(i,t)+ny(i,e)+iy(i,n)}function sy(i,t){let e=1-i;return e*e*e*t}function ry(i,t){let e=1-i;return 3*e*e*i*t}function oy(i,t){return 3*(1-i)*i*i*t}function ay(i,t){return i*i*i*t}function Er(i,t,e,n,s){return sy(i,t)+ry(i,e)+oy(i,n)+ay(i,s)}var ia=class extends Hn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends Hn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y),Er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Hn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Hn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Hn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends Hn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y),Ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(nf(a,c.x,h.x,u.x,d.x),nf(a,c.y,h.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},aa=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:En,CubicBezierCurve:ia,CubicBezierCurve3:Pl,EllipseCurve:Dr,LineCurve:sa,LineCurve3:Fl,QuadraticBezierCurve:ra,QuadraticBezierCurve3:or,SplineCurve:oa}),Dl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new aa[s.type]().fromJSON(s))}return this}},ca=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ra(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ia(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new Dr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fi=class i extends Ee{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ln(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/e,d=new C,f=new It,l=new C,p=new C,x=new C,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,l.x=m*1,l.y=-g,l.z=m*0,x.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,l.x=m*1,l.y=-g,l.z=m*0,p.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),c.push(l.x,l.y,l.z),x.copy(p)}for(let M=0;M<=e;M++){let S=n+M*u*s,y=Math.sin(S),I=Math.cos(S);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*y,d.y=t[T].y,d.z=t[T].x*I,o.push(d.x,d.y,d.z),f.x=M/e,f.y=T/(t.length-1),a.push(f.x,f.y);let b=c[3*T+0]*y,w=c[3*T+1],_=c[3*T+0]*I;h.push(b,w,_)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let y=S+M*t.length,I=y,T=y+t.length,b=y+t.length+1,w=y+1;r.push(I,T,w),r.push(b,w,T)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Wn=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new C,u=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let l=n+d/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],l=[],p=0,x=[],g=n/2,m=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(l,2));function M(){let y=new C,I=new C,T=0,b=(e-t)/n;for(let w=0;w<=r;w++){let _=[],v=w/r,A=v*(e-t)+t;for(let F=0;F<=s;F++){let D=F/s,U=D*c+a,G=Math.sin(U),P=Math.cos(U);I.x=A*G,I.y=-v*n+g,I.z=A*P,d.push(I.x,I.y,I.z),y.set(G,b,P).normalize(),f.push(y.x,y.y,y.z),l.push(D,1-v),_.push(p++)}x.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){let v=x[_][w],A=x[_+1][w],F=x[_+1][w+1],D=x[_][w+1];(t>0||_!==0)&&(u.push(v,A,D),T+=3),(e>0||_!==r-1)&&(u.push(A,F,D),T+=3)}h.addGroup(m,T,0),m+=T}function S(y){let I=p,T=new It,b=new C,w=0,_=y===!0?t:e,v=y===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*v,0),f.push(0,v,0),l.push(.5,.5),p++;let A=p;for(let F=0;F<=s;F++){let U=F/s*c+a,G=Math.cos(U),P=Math.sin(U);b.x=_*P,b.y=g*v,b.z=_*G,d.push(b.x,b.y,b.z),f.push(0,v,0),T.x=G*.5+.5,T.y=P*.5*v+.5,l.push(T.x,T.y),p++}for(let F=0;F<s;F++){let D=I+F,U=A+F;y===!0?u.push(U,U+1,D):u.push(U+1,U,D),w+=3}h.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},di=class i extends Ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},la=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new C,y=new C,I=new C;for(let T=0;T<e.length;T+=3)l(e[T+0],S),l(e[T+1],y),l(e[T+2],I),c(S,y,I,M)}function c(M,S,y,I){let T=I+1,b=[];for(let w=0;w<=T;w++){b[w]=[];let _=M.clone().lerp(y,w/T),v=S.clone().lerp(y,w/T),A=T-w;for(let F=0;F<=A;F++)F===0&&w===T?b[w][F]=_:b[w][F]=_.clone().lerp(v,F/A)}for(let w=0;w<T;w++)for(let _=0;_<2*(T-w)-1;_++){let v=Math.floor(_/2);_%2===0?(f(b[w][v+1]),f(b[w+1][v]),f(b[w][v])):(f(b[w][v+1]),f(b[w+1][v+1]),f(b[w+1][v]))}}function h(M){let S=new C;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(M),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let M=new C;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let y=g(M)/2/Math.PI+.5,I=m(M)/Math.PI+.5;o.push(y,1-I)}p(),d()}function d(){for(let M=0;M<o.length;M+=6){let S=o[M+0],y=o[M+2],I=o[M+4],T=Math.max(S,y,I),b=Math.min(S,y,I);T>.9&&b<.1&&(S<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function l(M,S){let y=M*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let M=new C,S=new C,y=new C,I=new C,T=new It,b=new It,w=new It;for(let _=0,v=0;_<r.length;_+=9,v+=6){M.set(r[_+0],r[_+1],r[_+2]),S.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),T.set(o[v+0],o[v+1]),b.set(o[v+2],o[v+3]),w.set(o[v+4],o[v+5]),I.copy(M).add(S).add(y).divideScalar(3);let A=g(I);x(T,v+0,M,A),x(b,v+2,S,A),x(w,v+4,y,A)}}function x(M,S,y,I){I<0&&M.x===1&&(o[S]=M.x-1),y.x===0&&y.z===0&&(o[S]=I/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var fn=class extends ca{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ca().fromJSON(s))}return this}},cy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Df(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,u,d,f,l;if(n&&(r=dy(i,t,r,e)),i.length>80*e){a=h=i[0],c=u=i[1];for(let p=e;p<s;p+=e)d=i[p],f=i[p+1],d<a&&(a=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Lr(r,o,e,a,c,l,0),o}};function Df(i,t,e,n,s){let r,o;if(s===wy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=sf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=sf(r,i[r],i[r+1],o);return o&&ya(o,o.next)&&(Nr(o),o=o.next),o}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ya(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&yy(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?hy(i,n,s,r):ly(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Nr(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=uy(vs(i),t,e),Lr(i,t,e,n,s,r,2)):o===2&&fy(i,t,e,n,s,r):Lr(vs(i),t,e,n,s,r,1);break}}}function ly(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,u=s<r?s<o?s:o:r<o?r:o,d=a<c?a<h?a:h:c<h?c:h,f=s>r?s>o?s:o:r>o?r:o,l=a>c?a>h?a:h:c>h?c:h,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=l&&Ys(s,a,r,c,o,h,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,u=s.y,d=r.y,f=o.y,l=a<c?a<h?a:h:c<h?c:h,p=u<d?u<f?u:f:d<f?d:f,x=a>c?a>h?a:h:c>h?c:h,g=u>d?u>f?u:f:d>f?d:f,m=Ll(l,p,t,e,n),M=Ll(x,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=m&&y&&y.z<=M;){if(S.x>=l&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Ys(a,u,c,d,h,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=l&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ys(a,u,c,d,h,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=l&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Ys(a,u,c,d,h,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=l&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ys(a,u,c,d,h,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function uy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ya(s,r)&&Lf(s,n,n.next,r)&&Ur(s,r)&&Ur(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Nr(n),Nr(n.next),n=i=r),n=n.next}while(n!==i);return vs(n)}function fy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&My(o,a)){let c=Uf(o,a);o=vs(o,o.next),c=vs(c,c.next),Lr(o,t,e,n,s,r,0),Lr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dy(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=Df(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(vy(h));for(s.sort(py),r=0;r<s.length;r++)e=my(s[r],e);return e}function py(i,t){return i.x-t.x}function my(i,t){let e=gy(i,t);if(!e)return t;let n=Uf(e,i);return vs(n,n.next),vs(e,e.next)}function gy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ys(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ur(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&xy(s,e)))&&(s=e,u=d)),e=e.next;while(e!==a);return s}function xy(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function yy(i,t,e,n){let s=i;do s.z===0&&(s.z=Ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_y(s)}function _y(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function Ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ys(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function My(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!by(i,t)&&(Ur(i,t)&&Ur(t,i)&&Sy(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||ya(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ya(i,t){return i.x===t.x&&i.y===t.y}function Lf(i,t,e,n){let s=Lo(Xe(i,t,e)),r=Lo(Xe(i,t,n)),o=Lo(Xe(e,n,i)),a=Lo(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Do(i,e,t)||r===0&&Do(i,n,t)||o===0&&Do(e,i,n)||a===0&&Do(e,t,n))}function Do(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lo(i){return i>0?1:i<0?-1:0}function by(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Sy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uf(i,t){let e=new Ul(i.i,i.x,i.y),n=new Ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sf(i,t,e,n){let s=new Ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rf(t),of(n,t);let o=t.length;e.forEach(rf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,of(n,e[c]);let a=cy.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function rf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function of(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ii=class i extends Ee{constructor(t=new fn([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Ty,S,y=!1,I,T,b,w;m&&(S=m.getSpacedPoints(u),y=!0,f=!1,I=m.computeFrenetFrames(u,!1),T=new C,b=new C,w=new C),f||(g=0,l=0,p=0,x=0);let _=a.extractPoints(h),v=_.shape,A=_.holes;if(!Wi.isClockWise(v)){v=v.reverse();for(let ht=0,Mt=A.length;ht<Mt;ht++){let N=A[ht];Wi.isClockWise(N)&&(A[ht]=N.reverse())}}let D=Wi.triangulateShape(v,A),U=v;for(let ht=0,Mt=A.length;ht<Mt;ht++){let N=A[ht];v=v.concat(N)}function G(ht,Mt,N){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Mt,N)}let P=v.length,O=D.length;function k(ht,Mt,N){let Ot,ut,Tt,Et=ht.x-Mt.x,Zt=ht.y-Mt.y,Ft=N.x-ht.x,L=N.y-ht.y,E=Et*Et+Zt*Zt,Q=Et*L-Zt*Ft;if(Math.abs(Q)>Number.EPSILON){let rt=Math.sqrt(E),j=Math.sqrt(Ft*Ft+L*L),q=Mt.x-Zt/rt,it=Mt.y+Et/rt,st=N.x-L/j,dt=N.y+Ft/j,_t=((st-q)*L-(dt-it)*Ft)/(Et*L-Zt*Ft);Ot=q+Et*_t-ht.x,ut=it+Zt*_t-ht.y;let at=Ot*Ot+ut*ut;if(at<=2)return new It(Ot,ut);Tt=Math.sqrt(at/2)}else{let rt=!1;Et>Number.EPSILON?Ft>Number.EPSILON&&(rt=!0):Et<-Number.EPSILON?Ft<-Number.EPSILON&&(rt=!0):Math.sign(Zt)===Math.sign(L)&&(rt=!0),rt?(Ot=-Zt,ut=Et,Tt=Math.sqrt(E)):(Ot=Et,ut=Zt,Tt=Math.sqrt(E/2))}return new It(Ot/Tt,ut/Tt)}let J=[];for(let ht=0,Mt=U.length,N=Mt-1,Ot=ht+1;ht<Mt;ht++,N++,Ot++)N===Mt&&(N=0),Ot===Mt&&(Ot=0),J[ht]=k(U[ht],U[N],U[Ot]);let X=[],ct,At=J.concat();for(let ht=0,Mt=A.length;ht<Mt;ht++){let N=A[ht];ct=[];for(let Ot=0,ut=N.length,Tt=ut-1,Et=Ot+1;Ot<ut;Ot++,Tt++,Et++)Tt===ut&&(Tt=0),Et===ut&&(Et=0),ct[Ot]=k(N[Ot],N[Tt],N[Et]);X.push(ct),At=At.concat(ct)}for(let ht=0;ht<g;ht++){let Mt=ht/g,N=l*Math.cos(Mt*Math.PI/2),Ot=p*Math.sin(Mt*Math.PI/2)+x;for(let ut=0,Tt=U.length;ut<Tt;ut++){let Et=G(U[ut],J[ut],Ot);pt(Et.x,Et.y,-N)}for(let ut=0,Tt=A.length;ut<Tt;ut++){let Et=A[ut];ct=X[ut];for(let Zt=0,Ft=Et.length;Zt<Ft;Zt++){let L=G(Et[Zt],ct[Zt],Ot);pt(L.x,L.y,-N)}}}let mt=p+x;for(let ht=0;ht<P;ht++){let Mt=f?G(v[ht],At[ht],mt):v[ht];y?(b.copy(I.normals[0]).multiplyScalar(Mt.x),T.copy(I.binormals[0]).multiplyScalar(Mt.y),w.copy(S[0]).add(b).add(T),pt(w.x,w.y,w.z)):pt(Mt.x,Mt.y,0)}for(let ht=1;ht<=u;ht++)for(let Mt=0;Mt<P;Mt++){let N=f?G(v[Mt],At[Mt],mt):v[Mt];y?(b.copy(I.normals[ht]).multiplyScalar(N.x),T.copy(I.binormals[ht]).multiplyScalar(N.y),w.copy(S[ht]).add(b).add(T),pt(w.x,w.y,w.z)):pt(N.x,N.y,d/u*ht)}for(let ht=g-1;ht>=0;ht--){let Mt=ht/g,N=l*Math.cos(Mt*Math.PI/2),Ot=p*Math.sin(Mt*Math.PI/2)+x;for(let ut=0,Tt=U.length;ut<Tt;ut++){let Et=G(U[ut],J[ut],Ot);pt(Et.x,Et.y,d+N)}for(let ut=0,Tt=A.length;ut<Tt;ut++){let Et=A[ut];ct=X[ut];for(let Zt=0,Ft=Et.length;Zt<Ft;Zt++){let L=G(Et[Zt],ct[Zt],Ot);y?pt(L.x,L.y+S[u-1].y,S[u-1].x+N):pt(L.x,L.y,d+N)}}}Z(),lt();function Z(){let ht=s.length/3;if(f){let Mt=0,N=P*Mt;for(let Ot=0;Ot<O;Ot++){let ut=D[Ot];zt(ut[2]+N,ut[1]+N,ut[0]+N)}Mt=u+g*2,N=P*Mt;for(let Ot=0;Ot<O;Ot++){let ut=D[Ot];zt(ut[0]+N,ut[1]+N,ut[2]+N)}}else{for(let Mt=0;Mt<O;Mt++){let N=D[Mt];zt(N[2],N[1],N[0])}for(let Mt=0;Mt<O;Mt++){let N=D[Mt];zt(N[0]+P*u,N[1]+P*u,N[2]+P*u)}}n.addGroup(ht,s.length/3-ht,0)}function lt(){let ht=s.length/3,Mt=0;vt(U,Mt),Mt+=U.length;for(let N=0,Ot=A.length;N<Ot;N++){let ut=A[N];vt(ut,Mt),Mt+=ut.length}n.addGroup(ht,s.length/3-ht,1)}function vt(ht,Mt){let N=ht.length;for(;--N>=0;){let Ot=N,ut=N-1;ut<0&&(ut=ht.length-1);for(let Tt=0,Et=u+g*2;Tt<Et;Tt++){let Zt=P*Tt,Ft=P*(Tt+1),L=Mt+Ot+Zt,E=Mt+ut+Zt,Q=Mt+ut+Ft,rt=Mt+Ot+Ft;Nt(L,E,Q,rt)}}}function pt(ht,Mt,N){c.push(ht),c.push(Mt),c.push(N)}function zt(ht,Mt,N){Xt(ht),Xt(Mt),Xt(N);let Ot=s.length/3,ut=M.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);jt(ut[0]),jt(ut[1]),jt(ut[2])}function Nt(ht,Mt,N,Ot){Xt(ht),Xt(Mt),Xt(Ot),Xt(Mt),Xt(N),Xt(Ot);let ut=s.length/3,Tt=M.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);jt(Tt[0]),jt(Tt[1]),jt(Tt[3]),jt(Tt[1]),jt(Tt[2]),jt(Tt[3])}function Xt(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function jt(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ay(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new aa[s.type]().fromJSON(s)),new i(n,t.options)}},Ty={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new It(r,o),new It(a,c),new It(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[s*3],l=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new It(o,1-c),new It(h,1-d),new It(f,1-p),new It(x,1-m)]:[new It(a,1-c),new It(u,1-d),new It(l,1-p),new It(g,1-m)]}};function Ay(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Br=class i extends la{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ha=class i extends la{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ki=class i extends Ee{constructor(t=new fn([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(o,2));function h(u){let d=s.length/3,f=u.extractPoints(e),l=f.shape,p=f.holes;Wi.isClockWise(l)===!1&&(l=l.reverse());for(let g=0,m=p.length;g<m;g++){let M=p[g];Wi.isClockWise(M)===!0&&(p[g]=M.reverse())}let x=Wi.triangulateShape(l,p);for(let g=0,m=p.length;g<m;g++){let M=p[g];l=l.concat(M)}for(let g=0,m=l.length;g<m;g++){let M=l[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,m=x.length;g<m;g++){let M=x[g],S=M[0]+d,y=M[1]+d,I=M[2]+d;n.push(S,y,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ey(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ey(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ne=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],d=new C,f=new C,l=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let M=[],S=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let T=I/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-S),M.push(h++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let S=u[m][M+1],y=u[m][M],I=u[m+1][M],T=u[m+1][M+1];(m!==0||o>0)&&l.push(S,y,T),(m!==n-1||c<Math.PI)&&l.push(y,I,T)}this.setIndex(l),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sn=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],u=new C,d=new C,f=new C;for(let l=0;l<=n;l++)for(let p=0;p<=s;p++){let x=p/s*r,g=l/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),h.push(p/s),h.push(l/n)}for(let l=1;l<=n;l++)for(let p=1;p<=s;p++){let x=(s+1)*l+p-1,g=(s+1)*(l-1)+p-1,m=(s+1)*(l-1)+p,M=(s+1)*l+p;o.push(x,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var pi=class i extends Ee{constructor(t=new or(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,h=new It,u=new C,d=[],f=[],l=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(l,2));function x(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),M(),m()}function g(S){u=t.getPointAt(S/e,u);let y=o.normals[S],I=o.binormals[S];for(let T=0;T<=s;T++){let b=T/s*Math.PI*2,w=Math.sin(b),_=-Math.cos(b);c.x=_*y.x+w*I.x,c.y=_*y.y+w*I.y,c.z=_*y.z+w*I.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let I=(s+1)*(S-1)+(y-1),T=(s+1)*S+(y-1),b=(s+1)*S+y,w=(s+1)*(S-1)+y;p.push(I,T,w),p.push(T,b,w)}}function M(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)h.x=S/e,h.y=y/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var $i=class extends Zi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zr=class extends Zi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function Uo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends ar{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=t,a=2*e-n;break;case eu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tu:o=t,c=2*n-e;break;case eu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,l=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,S=(-1-l)*g+(1.5+l)*x+.5*p,y=l*g-l*x;for(let I=0;I!==a;++I)r[I]=m*o[u+I]+M*o[h+I]+S*o[c+I]+y*o[d+I];return r}},Bl=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==a;++f)r[f]=o[h+f]*d+o[c+f]*u;return r}},zl=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uo(e,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Uo(t.times,Array),values:Uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Cy(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,l=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[f+p]||x!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let l=0;l!==n;++l)e[f+l]=e[d+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=fl;var Ms=class extends ti{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Vo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends ti{};Ol.prototype.ValueTypeName="color";var kl=class extends ti{};kl.prototype.ValueTypeName="number";var Vl=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Ae.slerpFlat(r,0,o,h-a,o,h,c);return r}},ua=class extends ti{InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends ti{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Vo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends ti{};Gl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let l=h[d],p=h[d+1];if(l.global&&(l.lastIndex=0),l.test(u))return p}return null}}},Ry=new Hl,Wl=class{constructor(t){this.manager=t!==void 0?t:Ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fa=class extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ac=new de,af=new C,cf=new C,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;af.setFromMatrixPosition(t.matrixWorld),e.position.copy(af),cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cf),e.updateMatrixWorld(),Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lf=new de,vr=new C,Ec=new C,Xl=class extends da{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(vr),Ec.copy(n.position),Ec.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ec),n.updateMatrixWorld(),s.makeTranslation(-vr.x,-vr.y,-vr.z),lf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lf)}},pa=class extends Or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ql=class extends da{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oh="\\[\\]\\.:\\/",Iy=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",Py="[^"+oh.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",ah),Dy=/(WCOD+)?/.source.replace("WCOD",Py),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Ny=new RegExp("^"+Fy+Dy+Ly+Uy+"$"),By=["material","materials","bones","map"],Yl=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(t){let e=Ny.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);By.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Yl;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Qi=Math.PI/180,Pe=(i,t,e)=>Math.min(e,Math.max(t,i)),mi=i=>Math.min(1,Math.max(0,i)),_e=(i,t,e)=>i+(t-i)*e,Gr=i=>i*i*(3-2*i),ji=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},ei=(i,t)=>1-Math.exp(-i*t);function Ss(i,t,e,n=1,s=128){let r=document.createElement("canvas");r.width=Math.max(2,Math.round(i*s)),r.height=Math.max(2,Math.round(t*s));let o=r.getContext("2d");o.scale(s,s),e(o,i,t);let a=new Ri(r);return a.colorSpace=$e,a.wrapS=a.wrapT=Cr,a.anisotropy=n,a.userData.size=[i,t],a}function _a(i,t){if(!i)return null;let e=new Image;return e.onload=()=>{try{t(e)}catch{}},e.onerror=()=>{},e.decoding="async",e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),e}var Bt=(i,t=.9,e)=>new $i(Object.assign({color:i,roughness:t},e));function ce(i,t,e,n=0,s=0,r=0,o=!0){let a=new Le(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var He=(i,t,e,n,s,r,o,a,c)=>ce(i,new Un(e,n,s),t,r,o,a,c);function ni(i,t){i&&(i.traverse(e=>{e.geometry&&e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:e.material?[e.material]:[])n.map&&!(t&&t.has(n.map))&&n.map.dispose(),n.dispose()}),i.removeFromParent())}function ch(i,t=6){let e=/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(i||"");if(!e)return null;let n=parseFloat(e[3]),s=parseFloat(e[4]);if(!(n>0&&s>0))return null;let r=i.replace(/<svg\b/,o=>o+` width="${Math.round(n*t)}" height="${Math.round(s*t)}"`);return r.indexOf("xmlns=")<0&&(r=r.replace(/<svg\b/,o=>o+' xmlns="http://www.w3.org/2000/svg"')),[r,n,s]}function Nf(i,t,e,n){let s=ch(i);if(!s)return null;let r=t*s[1]/s[2],o=new $i({color:"#ffffff",roughness:1,alphaTest:.5,side:qe}),a=new Le(new ui(r,t),o);return a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,_a(s[0],c=>{if(!a.parent)return;let h=document.createElement("canvas");h.width=Math.round(s[1]*6),h.height=Math.round(s[2]*6),h.getContext("2d").drawImage(c,0,0,h.width,h.height);let u=new Ri(h);u.colorSpace=$e,u.anisotropy=e,o.map=u,o.needsUpdate=!0,a.visible=!0,n()}),a.userData.w=r,a}var Vf=(i,t=.45)=>{let e=new fn;for(let n=0;n<10;n++){let s=n*Math.PI/5+Math.PI/2,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},Gf=[[0,-17],[3.2,-9.6],[9.6,-13],[7.8,-5.4],[15.4,-4.8],[10,.4],[14.6,4.8],[6.6,4.6],[5.8,13],[0,7.6],[-5.8,13],[-6.6,4.6],[-14.6,4.8],[-10,.4],[-15.4,-4.8],[-7.8,-5.4],[-9.6,-13],[-3.2,-9.6]];function zy(i){if(i==="ball")return new Ne(.075,14,10).translate(0,-.085,0);let t=new fn;if(i==="flag")t.moveTo(-.1,0),t.lineTo(.1,0),t.lineTo(0,-.2),t.closePath();else if(i==="heart")t.moveTo(0,-.2),t.bezierCurveTo(-.15,-.11,-.16,-.03,-.12,0),t.bezierCurveTo(-.08,.03,-.02,.02,0,-.03),t.bezierCurveTo(.02,.02,.08,.03,.12,0),t.bezierCurveTo(.16,-.03,.15,-.11,0,-.2);else{if(i==="star")return new Ki(Vf(.1)).translate(0,-.1,0);if(i==="flower")return new Wn(.085,20).translate(0,-.09,0);if(i==="leaf")Gf.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*.0075,-n*.0075-.13)),t.closePath();else return null}return new Ki(t)}var Oy=1.134/80,ky={tsuyu:.42/80,summer:.42/40};function je(){let i=[],t=[],e=[],n=new bt,s=new de,r=new de,o=new ge,a=new C,c=new Ae,h=new Gn(0,0,0,"YXZ"),u=new C,d=new C,f=new de,l=[],p=m=>{m&&m.isQuaternion?c.copy(m):(h.set(m?m[0]:0,m?m[1]:0,m?m[2]:0),c.setFromEuler(h))},x=m=>{Array.isArray(m)?u.set(m[0],m[1],m[2]):u.setScalar(m??1)},g={add(m,M,S=0,y=0,I=0,T,b){let w=m.index?m.toNonIndexed():m;p(T),x(b),s.compose(d.set(S,y,I),c,u).premultiply(f),o.getNormalMatrix(s);let _=w.attributes.position,v=w.attributes.normal,A=typeof M=="function";A||n.set(M);for(let F=0;F<_.count;F++)a.fromBufferAttribute(_,F),A&&M(a,n),a.applyMatrix4(s),i.push(a.x,a.y,a.z),a.fromBufferAttribute(v,F).applyMatrix3(o).normalize(),t.push(a.x,a.y,a.z),e.push(n.r,n.g,n.b);return w!==m&&w.dispose(),m.dispose(),g},group(m,M,S,y,I,T){return l.push(f.clone()),p(y),x(I),f.multiply(r.compose(d.set(m,M,S),c,u)),T(),f.copy(l.pop()),g},count:()=>i.length/9,mesh(m=.85,M,S=!0){let y=new Ee;y.setAttribute("position",new ie(i,3)),y.setAttribute("normal",new ie(t,3)),y.setAttribute("color",new ie(e,3));let I=new Le(y,Bt("#ffffff",m,Object.assign({vertexColors:!0},M)));return I.castShadow=S,I.receiveShadow=!0,I}};return g}var be=(i=1,t=14,e=10)=>new Ne(i,t,e),wn=(i,t,e,n=16,s=!1)=>new Ge(i,t,e,n,1,s),gn=(i,t,e)=>new Un(i,t,e),ws=i=>new C(i[0],i[1],i[2]||0),Vy=(i,t,e=14,n=6)=>new pi(new En(i.map(ws)),e,t,n,!1);function Xn(i,t,e,n,s,r){i.add(Vy(t,e,s,r),n);let o=t[0],a=t[t.length-1];i.add(be(e,8,6),n,o[0],o[1],o[2]||0),i.add(be(e,8,6),n,a[0],a[1],a[2]||0)}function Hr(i,t,e,n,s){let r=[[-i/2,s,-t/2],[i/2,s,-t/2],[i/2,s,t/2],[-i/2,s,t/2]],o=[[-e/2,0,-n/2],[e/2,0,-n/2],[e/2,0,n/2],[-e/2,0,n/2]],a=[[r[3],r[2],r[1],r[0]],[o[0],o[1],o[2],o[3]],[o[3],o[2],r[2],r[3]],[o[1],o[0],r[0],r[1]],[o[2],o[1],r[1],r[2]],[o[0],o[3],r[3],r[0]]],c=[];for(let[u,d,f,l]of a)c.push(...u,...d,...f,...u,...f,...l);let h=new Ee;return h.setAttribute("position",new ie(c,3)),h.computeVertexNormals(),h}function Hf(i,t){let e=new fn;return i.forEach(([n,s],r)=>e[r?"lineTo":"moveTo"](n,s)),e.closePath(),new Ii(e,{depth:t,bevelEnabled:!1,curveSegments:6}).translate(0,0,-t/2)}function ii(i,t,e,n,s,r=0,o=!1){let a=e*Math.sqrt(Math.max(0,1-(n/i)**2-(s/t)**2));o&&(a=-a);let c=n/(i*i),h=s/(t*t),u=a/(e*e),d=Math.hypot(c,h,u)||1;return{x:n+c/d*r,y:s+h/d*r,z:a+u/d*r,rx:-Math.asin(h/d),ry:Math.atan2(c,u)}}function Bf(i,t,e,n,s,r,o,a=0,c=[0,0,0]){let h=s.map(([u,d])=>{let f=ii(t,e,n,u,d,a);return[f.x+c[0],f.y+c[1],f.z+c[2]]});Xn(i,h,r,o,Math.max(8,s.length*3),5)}var Xr=(i,t,e,n=8)=>Array.from({length:n+1},(s,r)=>{let o=r/n,a=1-o;return[a*a*i[0]+2*a*o*t[0]+o*o*e[0],a*a*i[1]+2*a*o*t[1]+o*o*e[1]]}),Gy=new C(0,1,0),Hy=new C(1,0,0),zf=(i,t,e=Gy)=>new Ae().setFromUnitVectors(e,ws(t).sub(ws(i)).normalize()),Of=(i,t,e,n)=>i.set(t).lerp(Wy.set(e),n),Wy=new bt,kf=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Wr=(i,t=.7)=>Hf(Gf.map(([e,n])=>[e*i,-n*i]),t),lh={halloween(){let i=je(),t=22,e=16,n=20,s=16,r=(c,h)=>1+.06*Math.cos(c*8)*h,o=new Ne(1,32,16,-Math.PI/2);{let c=o.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),f=c.getZ(h),l=Math.sqrt(Math.max(0,1-d*d)),p=r(Math.atan2(f,u),l);c.setXYZ(h,u*p,d*(.9+.1*l),f*p)}o.computeVertexNormals()}i.add(o,(c,h)=>{let u=Math.sqrt(Math.max(0,1-c.y*c.y));Of(h,"#F0A04B","#C97A30",kf(.55,1,(1-Math.cos(Math.atan2(c.z,c.x)*8))/2)*u*.9)},0,s,0,null,[t,e,n]);let a=(c,h,u=0)=>{let d=ii(t,e,n,c,h,u),f=c/t,l=h/e,p=Math.sqrt(Math.max(0,1-f*f-l*l)),x=r(Math.atan2(p,f),Math.sqrt(Math.max(0,1-l*l)));return d.x*=x,d.z*=x,d.y+=s,d};for(let c of[-1,1]){let h=a(c*8.33,1,.2);i.add(Hf([[c*1.67,3],[-c*3.33,-1],[c*1.67,-2]],1.4),"#5A3A24",h.x,h.y,h.z,[h.rx,h.ry,0])}{let c=Xr([-9,-7],[0,-13],[9,-7],10).map(([h,u])=>{let d=a(h,u,.3);return[d.x,d.y,d.z]});Xn(i,c,1.2,"#5A3A24",24,5)}return Xn(i,[[0,s+14.6,0],[.6,s+19,0],[3,s+22.5,0],[7,s+24.5,0]],1.7,"#5C8A3A",12,7),i.add(be(7,16,12),"#9F8BD6",26,7,8),i.add(be(6,16,12),"#F7A9C4",-26,6,6),{g:i.mesh(.8),r:.42}},newyear(){let i=je();return i.add(Hr(48,46,60,56,12),"#C9A97A"),i.add(be(1,24,14),"#FFFFFF",0,21,0,null,[26,10,22]),i.add(be(1,24,14),"#FFFFFF",0,37,0,null,[19,8,16]),i.add(be(8,18,12),"#F5A43A",0,51.5,0,null,[1,.92,1]),i.add(wn(.9,.9,2.6,8),"#5C8A3A",0,59.4,0),i.add(be(1,10,8),"#5C8A3A",4.6,60.2,0,[0,0,.45],[5,1.1,2.6]),{g:i.mesh(.85),r:.46}},valentine(){let i=je(),t="#FFFFFF";i.add(gn(48,32,42),"#F497B0",0,16,0),i.add(gn(56,12,50),"#F7A9C4",0,36,0),i.add(gn(5,30.6,43),t,0,15.3,0),i.add(gn(48.8,30.6,5),t,0,15.3,0),i.add(gn(5.4,12.8,50.8),t,0,36,0),i.add(gn(56.8,12.8,5.4),t,0,36,0);for(let e of[-1,1])i.add(be(1,14,10),t,e*7.8,47.4,0,[0,0,e*.42],[7.6,4.6,4]);return i.add(be(2.9,12,8),t,0,44.8,0),{g:i.mesh(.8),r:.44}},sakura(){let i=je(),t="#8B5A3C";i.add(wn(10,7,28,20),"#7EC4E8",0,14,0),i.add(new Sn(10,1.1,8,20),"#7EC4E8",0,28,0,[Math.PI/2,0,0]);let e=[[-26,70,6],[28,68,-4],[2,74,-2],[-8,62,20],[10,60,-20]],n=[[-12,48,3],[12,46,-2],[2,50,-1],[-5,46,9],[6,45,-9]];return e.forEach((r,o)=>Xn(i,[[0,24,0],n[o],r],1.3,t,12,6)),[[-26,70,6],[-16,62,5],[28,68,-4],[16,58,-3],[2,74,-2],[-6,52,2],[10,46,0],[-8,62,20],[-4,50,12],[10,60,-20],[6,49,-11],[-20,52,-6],[20,50,8]].forEach(([r,o,a],c)=>{let h=Math.hypot(r,a),u=h<5?c*1.9:Math.atan2(r,a),d=h<5?-1.2:-.45;i.group(r,o,a,[d,u,c*.7],1,()=>{for(let f=0;f<5;f++){let l=f*Math.PI*2/5+Math.PI/2;i.add(be(3.3,8,6),"#F9C6D3",Math.cos(l)*3.5,Math.sin(l)*3.5,0,null,[1,1,.5])}i.add(be(1.9,8,6),"#E8869E",0,0,.9,null,[1,1,.8])})}),{g:i.mesh(.85),r:.34}},kodomo(){let i=new pe,t=je(),e=-30;t.add(wn(1.7,1.9,92,10),"#8B5A3C",e,46,0),t.add(be(4,14,10),"#F5C843",e,93,0),t.add(wn(5,6.6,3,14),"#8B5A3C",e,1.5,0),i.add(t.mesh(.85));let n=[[76,50,"#2E2A33"],[52,44,"#E8505A"],[28,36,"#5B8FD9"]].map(([s,r,o])=>{let a=je(),c=[[5.4,0],[7.4,2.5],[8,r*.32],[6.8,r*.7],[4.4,r],[6.9,r+8]].map(([u,d])=>new It(u,d));a.group(0,0,0,null,[1,1,.62],()=>{a.add(new fi(c,18),o,0,0,0,[0,0,-Math.PI/2]),a.add(new Sn(5.4,.9,6,18),"#FFFFFF",0,0,0,[0,Math.PI/2,0])});for(let u of[-1,1])a.add(be(2.7,10,8),"#FFFFFF",8,1.6,u*4.9,null,[1,1,.35]),a.add(be(1.3,8,6),"#2E2A33",8.3,1.6,u*5.6,null,[1,1,.4]);let h=a.mesh(.85,{side:qe});return h.position.set(e+2,s,0),i.add(h),h});return{g:i,r:.45,tick(s){n.forEach((r,o)=>{r.rotation.y=Math.sin(s*1.5+o*1.3)*.15,r.rotation.z=Math.sin(s*1.1+o*.9)*.05-.05})}}},tanabata(){let i=je(),t="#7CC26A",e=o=>-6*(o/92)**1.6;Xn(i,[1.7,30,62,92].map(o=>[e(o),o,0]),1.7,"#5C8A3A",16,7);let n=(o,a)=>{let c=[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],h=ws(a).sub(ws(o)).length();i.add(be(1,10,6),t,c[0],c[1],c[2],zf(o,a,Hy),[h/2,2.1,2.1])},s=["#F0728E","#F5C843","#7EC4E8","#B8A6EC","#7CC26A","#F0A04B"];[[22,26,6],[52,22,-5],[18,48,-7],[58,46,7],[26,70,3],[56,70,-4]].forEach(([o,a,c],h)=>{let u=o-40,d=98-a,f=u<0?-1:1;n([e(d-2),d-2,0],[u,d,c]),i.add(gn(6,14,.7),s[h],u-f*1,d-9.5,c,[0,h*.9-1.6,0]),i.add(wn(.3,.3,3,5),"#B9A79A",u-f*1,d-1.5,c)}),[[5,84,12],[-9,60,-14],[7,40,13],[-5,30,-12],[-11,87,-7],[3,91,3]].forEach(([o,a,c])=>n([e(a-3),a-3,0],[o+e(a),a,c]));let r=i.mesh(.85);return{g:r,r:.3,tick(o){r.rotation.z=Math.sin(o*.9)*.02,r.rotation.x=Math.sin(o*.7+1)*.012}}},summer(){let i=je(),t=32,e=.5;i.add(new Ne(t,22,22,-e,e*2,0,Math.PI),(s,r)=>Of(r,"#3E8A45","#2C6A36",kf(.2,.8,Math.abs(Math.sin(Math.atan2(s.z,-s.x)*9+Math.sin(s.y*.55)*.5)))),0,t,0,[0,0,Math.PI/2]);let n=(s,r)=>{let o=new fn;return o.moveTo(-s,0),o.absarc(0,0,s,Math.PI,Math.PI*2,!1),r>0&&(o.lineTo(r,0),o.absarc(0,0,r,Math.PI*2,Math.PI,!0)),o.closePath(),new Ki(o,18)};for(let s of[1,-1]){let r=new C(0,Math.sin(e),s*Math.cos(e)),o=new C(0,Math.cos(e),-s*Math.sin(e)),a=new C().crossVectors(o,r),c=new Ae().setFromRotationMatrix(new de().makeBasis(a,o,r));i.group(0,t,0,c,1,()=>{i.add(n(t,t-1.4),"#3E8A45"),i.add(n(t-1.4,t-3.2),"#F2EFC9"),i.add(n(t-3.2,0),"#E8505A"),[[-14,8],[0,12],[14,8]].forEach(([h,u])=>i.add(be(1,8,6),"#2E2A33",h,-u,.2,null,[1.6,2.6,.8]))})}return{g:i.mesh(.75),r:.4}},tsukimi(){let i=je(),t="#B9A06A",e="#E7D9B0",n=-13;i.add(wn(5.2,6.4,14,16),"#C9A97A",n,7,0);let s=[[[n,12,0],[n-1.5,30,0],[n-3,48,0]],[[n,12,0],[n-5,45,3],[n-17,66,5]],[[n+1,12,0],[n+7,45,-3],[n+25,62,-4]],[[n,12,1],[n+1,44,8],[n+5,60,18]],[[n,12,-1],[n-3,42,-8],[n-3,58,-16]]],r=[[[n-3,48,0],[n+1,64,0]],[[n-17,66,5],[n-15,52,6]],[[n+25,62,-4],[n+37,61,-5]],[[n+5,60,18],[n+8,47,23]],[[n-3,58,-16],[n-2,45,-21]]];s.forEach(a=>Xn(i,a,1.1,t,12,5)),r.forEach(([a,c])=>{let h=ws(c).sub(ws(a)).length();i.add(be(1,10,8),e,(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2,zf(a,c),[2.9,h/2+1.5,2.9])});let o=19;return i.add(Hr(22,22,30,30,8),"#C9A97A",o,0,0),[[-6.4,3.7],[6.4,3.7],[0,-7.4]].forEach(([a,c])=>i.add(be(6,14,10),"#FFFFFF",o+a,13.6,c)),i.add(be(6,14,10),"#FFFFFF",o,23,0),{g:i.mesh(.85),r:.44}},momiji(){let i=new pe,t=je(),e=32,n=22,s=26;t.add(new Ne(1,24,10,0,Math.PI*2,0,Math.PI/2),"#E7A05A",0,0,0,null,[e,n,s]);let r=[[20,56,"#E8505A",-20],[34,50,"#F5C843",10],[48,52,"#D9772E",-8],[60,58,"#E8505A",24],[28,62,"#F0A04B",0],[52,63,"#F5C843",-30]],o=d=>s*Math.sqrt(Math.max(0,1-(d/e)**2)),a=-Math.PI/2+.16,c=2.4,h=(d,f,l,p,x)=>{let g=p*Math.PI/180;if(f<7){t.add(Wr(.42),l,d,c,x?-o(d)-1.5:o(d)+3,[a,x?Math.PI:0,x?g:-g]);return}let m=ii(e,n,s,d,f,.5,x);t.add(Wr(.42),l,m.x,m.y,m.z,[m.rx,m.ry,x?g:-g])};r.forEach(([d,f,l,p],x)=>{h(d-40,66-f,l,p,!1),h(40-d+(x%2?3:-3),66-f+x%3*2-1,r[(x+2)%6][2],p,!0)});{let d=ii(e,n,s,-2,21.4,.5);t.add(Wr(.4),"#F5C843",d.x,d.y,d.z,[d.rx,d.ry,2.2])}t.add(Wr(.4),"#F0A04B",-e-2.5,c,5,[a,-Math.PI/2,.5]),t.add(Wr(.4),"#D9772E",e+3,c,-4,[a,Math.PI/2,-.4]),t.group(6,27.5,3,[0,.25,.24],1,()=>{t.add(be(1,18,12),"#9B5C9E",0,0,0,null,[15.5,6.8,6.8]),t.add(be(1,14,10),"#F7D774",12.6,.2,0,null,[3.4,5,5])}),i.add(t.mesh(.85));let u=je();return Xn(u,[[4,40,3],[1.5,45.5,3],[4,51,3]],1,"#BDB5C8",10,5),Xn(u,[[12,42,3],[9.5,47.5,3],[12,53,3]],1,"#BDB5C8",10,5),i.add(u.mesh(1,{transparent:!0,opacity:.7,depthWrite:!1},!1)),{g:i,r:.46}},toshikoshi(){let i=je(),t=n=>34-6*n/26,e=n=>28-5*n/26;i.add(Hr(56,46,68,56,26),"#E8505A");for(let n of[6,16]){for(let s=-t(n)+5;s<t(n)-3;s+=8)for(let r of[-1,1])i.add(gn(4,1.3,.7),"#F7C1C6",s+2,n,r*(e(n)+.12));for(let s=-e(n)+5;s<e(n)-3;s+=8)for(let r of[-1,1])i.add(gn(.7,1.3,4),"#F7C1C6",r*(t(n)+.12),n,s+2)}return i.add(gn(72,7,60),"#C9A97A",0,28.5,0),i.add(wn(11.5,14,7,20),"#E6D2AE",0,35.5,0),[[-7,42.4,2.5],[7,42.4,2.5],[0,42.4,-8.5],[0,50.6,-1]].forEach(([n,s,r])=>{i.add(be(6,16,12),"#F5A031",n,s,r,null,[1,.9,1]),i.add(wn(.9,1.1,1.3,6),"#3E7A30",n+.4,s+5.6,r)}),{g:i.mesh(.85),r:.5}},setsubun(){let i=je(),t=-14,e="#D9B886",n="#8B6A3E",s="#EED19A";i.add(Hr(40,36,34,30,26),e,t,0,0);for(let a of[-1,1])i.add(gn(41.4,2,2),n,t,25.6,a*17.6),i.add(gn(2,2,37.2),n,t+a*19.7,25.6,0);let r=a=>Math.sin(a*12.9898)*43758.5453%1,o=0;return[[4,27.4,8.2],[3,31.8,8],[2,35.8,7.4]].forEach(([a,c,h])=>{for(let u=0;u<a;u++)for(let d=0;d<a;d++)o++,i.add(be(3.6,9,7),s,t+(u-(a-1)/2)*h+r(o)*1.2,c+r(o+50)*.8,(d-(a-1)/2)*h+r(o+99)*1.2,null,[1,.86,1])}),i.group(23,18.2,7,[-.22,-.18,-.17],1,()=>{i.add(be(1,26,16),"#E8505A",0,0,0,null,[16,18,5.5]);for(let u of[-1,1]){i.add(new di(3.5,11.5,12),"#F5C843",u*9,19,0,[0,0,-u*.3]),Bf(i,16,18,5.5,Xr([u*10,4],[u*6,8],[u*2,4],6),1.15,"#2E2A33",.5),Xn(i,[[u*14,12,-1],[u*16.6,19.5,-1.5],[u*12.4,26,-1]],1.5,"#5A3A24",10,6);{let d=ii(16,18,5.5,u*3.6,-9.2,.9);i.add(new di(1.3,3.2,8),"#FFFFFF",d.x,d.y-1.2,d.z,[Math.PI,0,0])}}Bf(i,16,18,5.5,Xr([-7,-7],[0,-12],[7,-7],8),1.1,"#2E2A33",.5)}),{g:i.mesh(.85),r:.46}},hina(){let i=je(),t="#2E2A33",e="#FBF3EA",n="#F5C843";i.add(Hr(68,38,76,44,14),"#E8505A"),i.add(gn(69.8,1.6,39.8),n,0,12.2,0);let s=(r,o,a,c)=>{let h=d=>14-6*(d-14)/26;i.add(wn(8,14,26,20),o,r,27,0),i.add(be(1,16,8),o,r,40,0,null,[8,2.4,8]);for(let d of[-1,1]){let f=[[d*6,39.6],[d*3,27],[0,14.6]].map(([l,p])=>{let x=h(p)+.3;return[r+l,p,Math.sqrt(Math.max(0,x*x-l*l))]});Xn(i,f,.8,a,10,5)}c&&i.add(wn(11.3,12,3,20,!0),n,r,26,0);let u=49;i.add(be(9,20,14),e,r,u,0),i.add(new Ne(9.5,20,10,0,Math.PI*2,0,c?1.72:1.5),t,r,u,0,[-.55,0,0]),c?(i.add(be(1,12,10),t,r,u-8,-7.4,null,[6.6,11,2.8]),i.add(new di(4.6,6.4,6),n,r,u+11.2,-.6)):i.add(wn(2.5,3,9,10),t,r,u+12.4,-1.4);{let d=Xr([-2.9,-3.3],[0,-5.6],[2.9,-3.3],6).map(([f,l])=>{let p=ii(9,9,9,f,l,.25);return[r+p.x,u+p.y,p.z]});Xn(i,d,.55,"#3A2A33",10,5)}for(let d of[-1,1]){let f=ii(9,9,9,d*4.4,-2.6,.05);i.add(be(1,8,6),"#FF9DB2",r+f.x,u+f.y,f.z,[f.rx,f.ry,0],[2,2,.5]);let l=ii(9,9,9,d*3.1,.2,.1);i.add(be(1,8,6),"#3A2A33",r+l.x,u+l.y,l.z,[l.rx,l.ry,0],[.9,.9,.45])}};return s(-16,"#2E3A6E","#5B6FB0",!1),s(16,"#E8505A","#F7C1C6",!0),{g:i.mesh(.85),r:.5}}},hh={tsuyu(){let i=je(),t=-24;i.add(wn(.5,.5,14,5),"#9AA3B5",0,-7,0),i.add(be(11,20,14),"#FFFFFF",0,t,0);let e=[[0,-52],[15.5,-52.6],[15.2,-51],[12.4,-44],[9,-37],[6.4,-32.5],[4.5,-31]].map(([s,r])=>new It(s,r));i.add(new fi(e,20),"#FFFFFF"),i.add(new Sn(7.6,1.3,8,18),"#F0728E",0,-34.2,0,[Math.PI/2,0,0]);for(let s of[-1,1]){let r=ii(11,11,11,s*4,1,.1);i.add(be(1,8,6),"#3A3147",r.x,t+r.y,r.z,[r.rx,r.ry,0],[1.4,1.4,.6])}{let s=Xr([-3,-3],[0,-5.4],[3,-3],6).map(([r,o])=>{let a=ii(11,11,11,r,o,.3);return[a.x,t+a.y,a.z]});Xn(i,s,.7,"#3A3147",10,5)}let n=i.mesh(.9,{side:qe},!1);return{g:n,tick(s){n.rotation.z=Math.sin(s*1.7)*.09,n.rotation.x=Math.sin(s*1.1+.8)*.04}}},summer(){let i=new pe,t=je(),e=je(),n=je();t.add(wn(.45,.45,14,5),"#9AA3B5",0,-7,0),t.add(new Sn(12,.7,6,24),"#6FA8C2",0,-26,0,[Math.PI/2,0,0]),t.add(wn(.3,.3,12,5),"#9AA3B5",0,-27,0),t.add(be(1.6,10,8),"#C9A44C",0,-29,0),[-.9,0,.9].forEach((r,o)=>{let a=ii(12,12,12,Math.sin(r)*8,4.5+(o===1?1.4:0),.15);t.add(be(1,8,6),"#F0728E",a.x,-26+a.y,a.z,[a.rx,a.ry,0],[2,1.5,.5])}),i.add(t.mesh(.8,null,!1)),e.add(new Ne(12,24,12,0,Math.PI*2,0,Math.PI/2),"#CDEEF7",0,-26,0),i.add(e.mesh(.25,{transparent:!0,opacity:.72,side:qe,depthWrite:!1},!1)),n.add(wn(.3,.3,4,5),"#9AA3B5",0,-2,0),n.add(gn(10,20,.5),"#FFF3C9",0,-14,0),n.add(gn(10.6,1,.6),"#C9A44C",0,-4.2,0),n.add(gn(10.6,1,.6),"#C9A44C",0,-23.8,0);let s=n.mesh(.9,{side:qe},!1);return s.position.y=-32,i.add(s),{g:i,tick(r){i.rotation.z=Math.sin(r*2.1)*.07,s.rotation.z=Math.sin(r*2.1-.9)*.22,s.rotation.y=Math.sin(r*.8)*.5}}}},hv={item:Object.keys(lh).concat("christmas"),hang:Object.keys(hh)};function Wf(i,t,e){let n={solid:0,item:null,board:null,hang:null,strings:[],u:0,v:0,n:6,key:"",tick:null,hangTick:null,kind:""},s=new pe;i.add(s);function r(){for(let c of n.strings)ni(c);n.strings=[],ni(n.item),n.item=null,n.board=null,ni(n.hang),n.hang=null,n.solid=0,n.tick=null,n.hangTick=null,n.kind=""}function o(){let c=new pe,h=je(),u=je();h.add(new Ge(.08,.1,.24,12),"#8B5A3C",0,.12,0),[[.5,.62,.2],[.4,.56,.56],[.29,.5,.9]].forEach(([l,p,x],g)=>h.add(new di(l,p,24),g%2?"#347A3C":"#3E8A45",0,x+p/2,0)),c.add(h.mesh(.9));let d=ce(c,new Ii(Vf(.12),{depth:.03,bevelEnabled:!1}),Bt("#F5C843",.5,{emissive:"#F5C843",emissiveIntensity:.25}),0,1.47,-.015,!1);d.name="star";let f=["#E8505A","#F5C843","#7EC4E8","#FFFFFF"];return[[.3,.42,.5],[-.34,.5,2.2],[.1,.5,3.9],[.27,.8,1.3],[-.24,.82,3.2],[.02,.86,5.2],[.16,1.12,2.6],[-.15,1.14,.4]].forEach(([l,p,x],g)=>{let m=Math.abs(l)+.02;u.add(new Ne(.052,12,8),f[g%4],Math.cos(x)*m,p,Math.sin(x)*m)}),c.add(u.mesh(.45,null,!1)),c}function a(){if(!n.item||n.board)return;let c=[n.v,n.u,n.n-n.v,n.n-n.u];n.item.rotation.y=[0,Math.PI/2,Math.PI,-Math.PI/2][c.indexOf(Math.min(c[0],c[1],c[2],c[3]))]}return n.set=(c,h,u,d)=>{if(r(),n.n=u,!!c){if(c.garland&&c.garland[0]){let[f,l]=c.garland,p=zy(f);p&&h.forEach(x=>{let g=new pe;g.position.z=.02,x.g.add(g),n.strings.push(g);let m=u*.05,M=u*.95,S=d-.1,y=.1+u*.03,I=new or(new C(m,S,.02),new C((m+M)/2,S-y*2,.02),new C(M,S,.02)),T=ce(g,new pi(I,24,.008,5),Bt("#B9A79A",.9),0,0,0,!1);T.receiveShadow=!1;let b=l.map(w=>Bt(w,.8,{side:qe}));for(let w=1;w<11;w++){let _=I.getPoint(w/11),v=ce(g,p,b[w%b.length],_.x,_.y,f==="ball"?.06:.03,!1);if(v.receiveShadow=!1,f==="flower"){let A=ce(g,new Wn(.032,12),Bt("#F5C04A",.8),_.x,_.y-.09,.034,!1);A.receiveShadow=!1}}g.traverse(w=>{w.castShadow=!1})})}if(c.item){let f=n.item=new pe;s.add(f);let l=null;if(c.id==="christmas")f.add(o()),n.solid=.5,n.kind="solid";else{if(Object.prototype.hasOwnProperty.call(lh,c.id))try{l=lh[c.id]()}catch{l=null}if(l){let p=new pe;p.scale.setScalar(Oy),p.add(l.g),f.add(p),n.solid=l.r||.42,n.tick=l.tick||null,n.kind="solid"}else{let p=ch(c.item),x=p?1.05*p[2]/p[1]*1.08:1.2,g=n.board=Nf(c.item,x,t,e);g&&(g.position.y=x/2-x*.04,f.add(g));let m=ce(f,new Wn(.42,24),new Ln({color:"#3A283C",transparent:!0,opacity:.16,depthWrite:!1}),0,.012,0,!1);m.rotation.x=-Math.PI/2,m.receiveShadow=!1,n.solid=.42,n.kind="board"}}f.position.set(n.u,0,n.v),a()}if(c.hang&&h[0]){let f=n.hang=new pe;h[0].g.add(f);let l=null;if(Object.prototype.hasOwnProperty.call(hh,c.id))try{l=hh[c.id]()}catch{l=null}if(l){f.position.set(h[0].at(u/2-1.25),d-.46-(n.strings.length?.16:0),.2);let x=new pe;x.scale.setScalar(ky[c.id]||.42/80),x.add(l.g),f.add(x);let g=ce(f,new Ge(.012,.012,.2,6),Bt("#B9A79A",.9),0,0,-.2/2,!1);g.rotation.x=Math.PI/2,g.receiveShadow=!1,g.name="peg",n.hangTick=l.tick||null}else{let p=ch(c.hang),x=p?.42*p[2]/p[1]:.63,g=Nf(c.hang,x,t,e);f.position.set(h[0].at(u/2-1.25),d-.46,.06),g&&(g.position.y=-x/2,f.add(g),n.hangTick=m=>{f.rotation.z=Math.sin(m*2.1)*.1})}}e()}},n.place=(c,h)=>{n.u=c,n.v=h,n.item&&(n.item.position.set(c,0,h),a())},n.update=(c,h,u,d)=>{if(n.board&&n.item){let f=Math.atan2(u.position.x-n.item.position.x,u.position.z-n.item.position.z);Math.abs(f-n.item.rotation.y)>.002&&(n.item.rotation.y=f)}return d||(n.tick&&n.tick(h),n.hangTick&&n.hangTick(h)),!1},n.dispose=()=>{r(),i.remove(s)},n}var qr=new C;function qn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;qr.copy(t),qr[n]=0,qr.normalize();let h=.5*o/(o+a),u=1-qr.angleTo(i)/c;return Math.sign(qr[e])===1?u*h:a/(o+a)+h+h*(1-u)}var va=class extends Un{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,l=u.length/6,p=new C,x=.5/s;for(let g=0,m=0;g<u.length;g+=3,m+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/l)){case 0:p.set(1,0,0),f[m+0]=qn(p,c,"z","y",r,n),f[m+1]=1-qn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-qn(p,c,"z","y",r,n),f[m+1]=1-qn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-qn(p,c,"x","z",r,t),f[m+1]=qn(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[m+0]=1-qn(p,c,"x","z",r,t),f[m+1]=1-qn(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[m+0]=1-qn(p,c,"x","y",r,t),f[m+1]=1-qn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=qn(p,c,"x","y",r,t),f[m+1]=1-qn(p,c,"y","x",r,e);break}}};var Bn=(i,t,e,n,s,r,o,a,c=.04)=>ce(i,new va(e,n,s,3,Math.min(c,e/2-.001,n/2-.001,s/2-.001)),t,r,o,a),tn=(i,t,e,n,s,r,o=1,a=1,c=1,h=18)=>{let u=ce(i,new Ne(e,h,Math.max(8,h*.7|0)),t,n,s,r);return u.scale.set(o,a,c),u},Rn=(i,t,e,n,s,r,o,a,c=24)=>ce(i,new Ge(e,n,s,c),t,r,o,a),uh={bear(i){let t=Bt("#C98A5C",.95),e=Bt("#F0D2B0",.95),n=Bt("#3A2F3A",.5),s=Bt("#F0728E",.7);tn(i,t,.2,0,.225,0,1,1.05,.9),tn(i,e,.12,0,.21,.12,1,1,.5);for(let r of[-1,1])tn(i,t,.085,r*.11,.07,.1,1,.8,1.3),tn(i,t,.07,r*.19,.25,.03,.9,1.35,.9),tn(i,t,.062,r*.12,.62,-.01,1,1,.7),tn(i,e,.035,r*.12,.62,.03,1,1,.5,12),tn(i,n,.02,r*.06,.51,.145,1,1,1,10),tn(i,s,.045,r*.055,.355,.16,1.2,.8,.6,12);tn(i,t,.16,0,.48,0),tn(i,e,.07,0,.45,.13,1.1,.85,.7),tn(i,n,.026,0,.475,.19,1.2,.9,1,10),tn(i,s,.025,0,.355,.175,1,1,1,10)},toybox(i){let t=Bt("#F5C562",.85),e=Bt("#F8D584",.85),n=Bt("#E0A63C",.85),s=Bt("#6FABE3",.6),r=Bt("#FFFFFF",.7),o=Bt("#FFF6E6",.8);Bn(i,t,.76,.44,.54,0,.22,0,.05),Bn(i,e,.8,.09,.58,0,.45,0,.035);let a=new pe;a.position.set(0,.2,.272),i.add(a);let c=(d,f,l)=>{let p=ce(a,new Ge(d,d,.012,20),n,f,l,0,!1);p.rotation.x=Math.PI/2,p.scale.z=.86};c(.07,0,-.02);for(let[d,f]of[[-.08,.07],[-.03,.1],[.03,.1],[.08,.07]])c(.028,d,f);tn(i,s,.13,-.16,.55,-.06);for(let d of[-1,1]){let f=ce(i,new Sn(.13,.012,8,32),r,-.16,.55,-.06,!1);f.rotation.y=d*.45}let h=new pe;h.position.set(.15,.58,.04),h.rotation.set(.2,.3,-.65),i.add(h);let u=ce(h,new Ge(.04,.04,.26,14),o,0,0,0);u.rotation.z=Math.PI/2;for(let d of[-.14,.14])for(let f of[-.035,.035])tn(h,o,.045,d,0,f,1,1,1,12)},table(i){let t=Bt("#F0C997",.75),e=Bt("#E0B07A",.8),n=Bt("#8A5A3B",.8),s=Bt("#FFFFFF",.5),r=Bt("#A6E0D2",.45),o=Bt("#3F8A57",.8),a=Bt("#F0728E",.7);Rn(i,n,.19,.21,.035,0,.018,0,28),Rn(i,n,.045,.045,.46,0,.26,0,14),Rn(i,e,.4,.4,.04,0,.49,0,40),Rn(i,t,.41,.41,.035,0,.528,0,40),Rn(i,s,.065,.055,.11,-.16,.6,.02,20);let c=ce(i,new Sn(.035,.012,8,16,Math.PI),s,-.225,.6,.02,!1);c.rotation.z=Math.PI/2,Rn(i,r,.055,.065,.15,.14,.62,-.06,20),Rn(i,o,.008,.008,.16,.14,.76,-.06,6),tn(i,a,.05,.14,.85,-.06,1,1,1,14)},shelf(i){let t=Bt("#E0B07A",.8),e=Bt("#B98552",.9),n=1.15,s=1,r=.42;He(i,e,s-.06,n-.06,.04,0,n/2,-r/2+.03);for(let h of[-1,1])Bn(i,t,.06,n,r,h*(s/2-.03),n/2,0,.02);for(let h of[.03,n/2,n-.03])Bn(i,t,s,.06,r,0,h,0,.02);let o=[["#F0728E",.09,.42],["#6FABE3",.08,.48],["#7CC28F",.1,.38],["#F5C562",.07,.45]],a=-.4;for(let[h,u,d]of o)He(i,Bt(h,.8),u,d,.3,a+u/2,n/2+.03+d/2,-.02),a+=u+.01;let c=He(i,Bt("#B8A6EC",.8),.08,.4,.3,a+.1,n/2+.03+.19,-.02);c.rotation.z=-.32,Rn(i,Bt("#F1A889",.85),.07,.055,.1,.36,n/2+.08,0,16);for(let h of[-1,1]){let u=tn(i,Bt("#7CC28F",.85),.06,.36+h*.03,n/2+.19,0,.6,1.4,.5,12);u.rotation.z=-h*.4}He(i,Bt("#F3D9A4",.85),.34,.26,.3,-.24,.06+.13,0),tn(i,Bt("#F0728E",.7),.1,.25,.06+.1,.02)},tower(i){let t=Bt("#E9CFA0",1),e=Bt("#C9B3E8",.95),n=Bt("#6E5A92",.9),s=Bt("#F0728E",.8),r=Bt("#8C7A86",.7);Bn(i,e,.9,.1,.9,0,.05,0,.04),Rn(i,t,.07,.07,1.36,-.22,.78,-.15,16),Rn(i,t,.07,.07,.72,.2,.46,.15,16),Bn(i,e,.5,.42,.5,.2,1.03,.15,.06),ce(i,new Wn(.12,28),n,.2,1.01,.402,!1).rotation.set(0,0,0),Bn(i,e,.52,.08,.52,-.22,1.5,-.15,.035),Rn(i,r,.006,.006,.3,-.44,1.33,.05,6),tn(i,s,.06,-.44,1.17,.05,1,1,1,14)},sofa(i){let t=Bt("#F2A7A0",.95),e=Bt("#F6BDB6",.95),n=Bt("#8A5A3B",.8),s=Bt("#FFF3D6",.95);for(let o of[-.66,.66])for(let a of[-.26,.26])Rn(i,n,.035,.03,.17,o,.085,a,12);Bn(i,t,1.5,.24,.74,0,.29,0,.06);for(let o of[-1,1])Bn(i,e,.66,.13,.6,o*.34,.47,.05,.06);Bn(i,t,1.5,.6,.22,0,.66,-.27,.09);for(let o of[-1,1])Bn(i,t,.22,.52,.78,o*.78,.43,0,.09);Bn(i,s,.3,.27,.09,-.38,.67,-.12,.05).rotation.set(-.25,0,-.14)},house(i){let t=Bt("#B8D9F2",.85),e=Bt("#9CC5E8",.85),n=Bt("#3F5C80",.9),s=Bt("#F3B9C6",.95),r=Bt("#F5C562",.6);Bn(i,e,1.08,.08,.98,0,.04,0,.035);let o=(h,u)=>{let d=new fn,f=h/2;return d.moveTo(-f,0),d.absarc(0,u-f,f,Math.PI,0,!0),d.lineTo(f,0),d},a=new Ii(o(1,.92),{depth:.86,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:28});a.translate(0,0,-.43),ce(i,a,t,0,.08,0);let c=ce(i,new Ki(o(.42,.5),20),n,0,.085,.462,!1);c.position.z=.462,tn(i,s,.2,0,.1,.36,1,.22,.55),tn(i,r,.065,0,1.06,0,1,1,1,14)},bigplant(i){let t=Bt("#EDE3D6",.85),e=Bt("#E2D5C4",.85),n=Bt("#7A5A44",1),s=Bt("#5DAE74",.8),r=Bt("#3F8A57",.8);Rn(i,t,.24,.18,.46,0,.23,0,28),Rn(i,e,.27,.27,.07,0,.46,0,28),ce(i,new Ge(.22,.22,.02,24),n,0,.49,0,!1),[[0,.05,1.1,.3],[1.3,.45,.9,.32],[2.6,.4,.95,.3],[3.9,.5,.85,.3],[5.1,.35,1,.32]].forEach(([o,a,c,h],u)=>{let d=new pe;d.position.y=.48,d.rotation.y=o,i.add(d);let f=new pe;f.rotation.z=-a,d.add(f),ce(f,new Ne(.5,16,12),u%2?r:s,0,c/2,0).scale.set(h,c,.1)})}};function Xf(i){let t=Object.prototype.hasOwnProperty.call(uh,i)?uh[i]:null;if(!t)return null;let e=new pe;return e.userData.id=i,t(e),e}var gv=Object.keys(uh);var ts=3.35,fh=.14,Ce=.16,es={morning:{hemi:["#fff3e8","#f1e2d2",2.15],sun:["#ffd9b4",1.9,[.9,.62,.5]],fill:.45,lamp:0,glow:0},day:{hemi:["#ffffff","#f3ebdf",2.3],sun:["#fff6e6",1.9,[.5,.9,.75]],fill:.5,lamp:0,glow:0},evening:{hemi:["#ffd9bd","#d9a384",1.55],sun:["#ff9d5e",2.3,[-.95,.5,.5]],fill:.35,lamp:2.5,glow:.35},night:{hemi:["#98a4ea","#3a4078",1.4],sun:["#9db2ff",.7,[-.6,.9,.45]],fill:.15,lamp:13,glow:1}},qf={morning:["#FFC4A3","#CFE9FF"],day:["#9ED2F4","#DDF2FF"],evening:["#F3906A","#F9D29C"],night:["#141A3A","#323A74"]};function Xy(i,t){let e=i.pc,n=(s,r,o)=>Ss(s,r,a=>{a.fillStyle=i.base,a.fillRect(0,0,s,r),a.fillStyle=e,o(a)},t);switch(i.pat){case"stripe":return n(.5,.5,s=>s.fillRect(.15,0,.2,.5));case"check":return n(1,1,s=>{s.fillRect(0,0,.5,1),s.fillRect(0,0,1,.5)});case"wood":return n(.7,.5,s=>s.fillRect(0,0,.035,.5));case"star":return n(1,1,s=>{for(let[r,o,a]of[[.25,.25,.05],[.75,.7,.034]]){s.beginPath();for(let c=0;c<10;c++){let h=c*Math.PI/5-Math.PI/2,u=c%2?a*.45:a;s.lineTo(r+Math.cos(h)*u,o+Math.sin(h)*u)}s.fill()}for(let[r,o]of[[.6,.2],[.2,.78]])s.beginPath(),s.arc(r,o,.018,0,7),s.fill()});case"heart":return n(.8,.8,s=>{for(let[r,o]of[[.22,.22],[.62,.62]])s.save(),s.translate(r,o),s.scale(.62,.62),s.beginPath(),s.moveTo(0,.1),s.bezierCurveTo(-.15,0,-.19,-.09,-.12,-.14),s.bezierCurveTo(-.07,-.175,-.02,-.14,0,-.1),s.bezierCurveTo(.02,-.14,.07,-.175,.12,-.14),s.bezierCurveTo(.19,-.09,.15,0,0,.1),s.fill(),s.restore()})}return n(.5,.5,s=>{s.beginPath(),s.arc(.25,.25,.06,0,7),s.fill()})}function qy(i,t){let e="rgba(120,80,40,.16)";return i.pat==="tile"?Ss(1,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,1,1),n.fillStyle=i.c2,n.fillRect(0,0,.5,.5),n.fillRect(.5,.5,.5,.5)},t):i.pat==="tatami"?Ss(2,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,2,1),n.fillStyle="rgba(90,110,50,.12)";for(let s of[.25,.5,.75])n.fillRect(0,s-.01,2,.02);n.fillStyle="rgba(90,110,50,.4)",n.fillRect(0,0,2,.023),n.fillRect(0,.977,2,.023),n.fillRect(0,0,.023,1),n.fillRect(1.977,0,.023,1)},t):i.pat==="plain"?Ss(.5,.5,n=>{n.fillStyle=i.c1,n.fillRect(0,0,.5,.5),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(.25,.25,.028,0,7),n.fill()},t):Ss(3,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,3,1),n.fillStyle=i.c2,n.globalAlpha=.28,n.fillRect(0,.5,1,.5),n.fillRect(1,0,2,.5),n.globalAlpha=1,n.fillStyle=e,n.fillRect(0,0,3,.018),n.fillRect(0,.982,3,.018),n.fillRect(0,.482,3,.036),n.fillRect(.982,0,.036,.5),n.fillRect(2.482,.5,.036,.5)},t)}function Yy(i,t){return Ss(2,2,e=>{if(i.stripe){e.fillStyle=i.stripe[1],e.fillRect(0,0,2,2),e.fillStyle=i.stripe[0];for(let s=0;s<2;s+=.25)e.fillRect(s,0,.15,2);return}let n=i.id==="tricolore"?[[1,"#1F4FA3"],[.86,"#D9272E"],[.76,"#FFFFFF"],[.68,"#1F4FA3"]]:[[1,i.rings[2]],[.63,i.rings[1]],[.58,i.rings[0]]];for(let[s,r]of n)e.fillStyle=r,e.beginPath(),e.arc(1,1,s,0,7),e.fill()},t)}function Yf(i,t){let e=new fa("#ffffff","#e9dccb",2),n=new kr("#fff6e6",2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-4e-4,n.shadow.normalBias=.03;let s=new kr("#ffffff",.6),r=new pa("#ffd08a",0,11,1.6);i.add(e,n,n.target,s,s.target,r);let o=256,a=292,c=document.createElement("canvas");c.width=o,c.height=a;let h=document.createElement("canvas");h.width=o,h.height=a;let u=document.createElement("canvas");u.width=o,u.height=a;let d=new Ri(c);d.colorSpace=$e;let f=new Set([d]),l={n:5,tod:"day",room:null,shell:null,items:null,oki:null,okiIt:{},walls:[],posts:[],clock:null,lampShade:null,foods:{},fill:{},viewImg:null,weather:null,wAcc:0,frame:null,spots:{},obstacles:[],bed:{u:3.5,v:1.1,r:.9},season:null,dirty:!0,keys:{},lights:{hemi:e,sun:n,fill:s,lampLight:r}},p=l.season=Wf(i,t,()=>{l.dirty=!0});function x(){let b=h.getContext("2d"),w=qf[l.tod]||qf.day,_=b.createLinearGradient(0,0,0,a),v=l.tod==="night";_.addColorStop(0,w[0]),_.addColorStop(1,w[1]),b.globalAlpha=1,b.fillStyle=_,b.fillRect(0,0,o,a);let A=(F,D,U,G,P)=>{b.globalAlpha=P,b.fillStyle=G,b.beginPath(),b.arc(F,D,U,0,7),b.fill(),b.globalAlpha=1};if(v){for(let F=0;F<26;F++)A((F*97+31)%o,(F*61+17)%(a*.8),F%3?1.6:2.3,"#FFFFFF",.8);A(198,62,30,"#F6F0C8",1),b.fillStyle=w[0],b.beginPath(),b.arc(184,55,28,0,7),b.fill()}else A(198,62,44,"#FFE6A1",.35),A(198,62,34,"#FFE6A1",1);if(b.globalAlpha=v?.15:.9,b.fillStyle="#FFFFFF",b.beginPath(),b.ellipse(84,190,50,19,0,0,7),b.fill(),b.beginPath(),b.ellipse(80,176,26,22,0,0,7),b.fill(),b.globalAlpha=1,l.viewImg){let F=Math.max(o/100,a/128),D=100*F,U=128*F;if(v){let G=u.getContext("2d");G.globalCompositeOperation="source-over",G.clearRect(0,0,o,a),G.drawImage(l.viewImg,(o-D)/2,a-U,D,U),G.globalCompositeOperation="source-atop",G.fillStyle="rgba(8,10,30,.5)",G.fillRect(0,0,o,a),b.drawImage(u,0,0)}else b.drawImage(l.viewImg,(o-D)/2,a-U,D,U)}g(0,0)}function g(b){let w=c.getContext("2d");w.globalAlpha=1,w.drawImage(h,0,0);let _=l.weather;if(!_){d.needsUpdate=!0;return}if(_==="rain"){w.strokeStyle="rgba(255,255,255,.55)",w.lineWidth=2,w.beginPath();for(let v=0;v<26;v++){let A=v*53%(o+60)-30,F=(v*89+b*520)%(a+60)-30;w.moveTo(A,F),w.lineTo(A-7,F+26)}w.stroke()}else{let v=_==="snow"?["#FFFFFF","#FFFFFF"]:_==="petals"?["#F9C6D3","#F4B4C6"]:["#E8705A","#F0A04B"],A=_==="snow"?26:_==="petals"?16:20;for(let F=0;F<22;F++){let D=(F*71+23)%o+Math.sin(b*.9+F)*(_==="snow"?5:9),U=(F*131%a+b*A*(1+F%3*.25))%(a+16)-8;w.fillStyle=v[F%2],w.beginPath(),_==="snow"?w.arc(D,U,F%2?3:4,0,7):w.ellipse(D,U,6.5,4.2,b*.8+F,0,7),w.fill()}}d.needsUpdate=!0}function m(b){ni(l.shell,f);let w=l.shell=new pe;i.add(w);let _=l.n,v=Bt("#FFFFFF",.8),A=Bt("#F3EDE4",.9),F=qy(b.floor,t);F.repeat.set(_/F.userData.size[0],_/F.userData.size[1]);let D=ce(w,new ui(_,_),Bt("#ffffff",.92,{map:F}),_/2,0,_/2,!1);D.rotation.x=-Math.PI/2;let U=new bt(b.floor.c2).lerp(new bt("#6A4A34"),.28);He(w,Bt(U,.95),_+Ce*2,fh,_+Ce*2,_/2,-fh/2-.002,_/2,!1);let G=Xy(b.wall,t);G.repeat.set(_/G.userData.size[0],ts/G.userData.size[1]);let P=Bt("#ffffff",.95,{map:G}),O=[{id:"A",pos:[0,0,_],ry:Math.PI/2,at:Z=>_-Z},{id:"B",pos:[0,0,0],ry:0,at:Z=>Z},{id:"C",pos:[_,0,0],ry:-Math.PI/2,at:Z=>Z},{id:"D",pos:[_,0,_],ry:Math.PI,at:Z=>_-Z}],k=l.walls;l.walls=O.map((Z,lt)=>{let vt=new pe;return vt.position.set(...Z.pos),vt.rotation.y=Z.ry,w.add(vt),ce(vt,new Un(_,ts,Ce),[A,A,A,A,P,A],_/2,ts/2,-Ce/2,!1),He(vt,v,_,.1,Ce+.06,_/2,ts+.05,-Ce/2,!1),He(vt,v,_,.17,.035,_/2,.085,.018,!1),{id:Z.id,g:vt,at:Z.at,k:k[lt]?k[lt].k:1,show:!0}});let[J,X,ct,At]=l.walls;{let Z=new pe;Z.position.set(J.at(_/2),1.7,0),J.g.add(Z),He(Z,v,2.04,1.78,.07,0,0,.035),ce(Z,new ui(1.78,1.52),new Ln({map:d,toneMapped:!1}),0,0,.074,!1),He(Z,v,.07,1.52,.03,0,0,.08,!1),He(Z,v,1.78,.07,.03,0,0,.08,!1),He(Z,A,2.24,.1,.22,0,-.94,.11)}{let Z=new pe;Z.position.set(X.at(_*.26),2.2,.03),X.g.add(Z);let lt=ce(Z,new Ge(.36,.36,.05,40),Bt("#FFFFFF",.7),0,0,0);lt.rotation.x=Math.PI/2,ce(Z,new Sn(.36,.042,10,48),Bt("#F2B8C6",.7),0,0,.01);let vt=Bt("#3A3147",.6),pt=new pe,zt=new pe;pt.position.z=zt.position.z=.034,Z.add(pt,zt),He(pt,vt,.046,.18,.016,0,.08,0,!1),He(zt,vt,.032,.27,.016,0,.125,.006,!1),ce(Z,new Ne(.03,12,8),Bt("#EC6C8A",.6),0,0,.04,!1),l.clock={hour:pt,min:zt}}{let Z=new pe;Z.position.set(X.at(_*.58),1.72,0),Z.rotation.z=-.07,X.g.add(Z),He(Z,v,.95,.95,.06,0,0,.03);let lt=Bt("#ffffff",.9);ce(Z,new ui(.78,.78),lt,0,0,.064,!1),He(Z,Bt("#B9A79A",.8),.02,.2,.02,0,.57,.02,!1),l.frame={g:Z,mat:lt,src:null},Z.visible=!1}{let Z=new pe;Z.position.set(ct.at(Pe(_*.6,1,_-1)),0,0),ct.g.add(Z),He(Z,v,1.28,2.5,.05,0,1.25,.025),He(Z,Bt("#E7C49A",.85),1.1,2.36,.05,0,1.18,.045);let lt=Bt("#F2DBB9",.85);He(Z,lt,.7,.74,.02,0,1.78,.075,!1),He(Z,lt,.7,.8,.02,0,.72,.075,!1),ce(Z,new Ne(.06,14,10),Bt("#F2B544",.35,{metalness:.5}),.4,1.22,.1)}{let Z=new pe;Z.position.set(At.at(Pe(_*.58,1.2,_-1.2)),1.55,0),At.g.add(Z),He(Z,Bt("#FFFFFF",.85),1.6,.07,.36,0,0,.18),[["#EC6C8A",.36],["#6FABE3",.43],["#EFB443",.31]].forEach(([vt,pt],zt)=>He(Z,Bt(vt,.8),.12,pt,.25,-.6+zt*.14,.035+pt/2,.17)),ce(Z,new Ge(.11,.085,.18,16),Bt("#E08D6D",.85),.42,.125,.18);let lt=Bt("#7CC28F",.85);for(let vt of[-1,1]){let pt=ce(Z,new Ne(.12,14,10),lt,.42+vt*.07,.33,.18);pt.scale.set(.7,1.25,.5),pt.rotation.z=-vt*.45}}for(let Z of l.walls)Z.g.traverse(lt=>{lt.castShadow=!1});l.posts=[[0,0,0,1],[_,0,1,2],[_,_,2,3],[0,_,3,0]].map(([Z,lt,vt,pt])=>{let zt=He(w,A,Ce+.03,ts+.1,Ce+.03,Z+(Z?Ce/2:-Ce/2),0,lt+(lt?Ce/2:-Ce/2),!1);return zt.geometry.translate(0,(ts+.1)/2,0),{m:zt,a:l.walls[vt],b:l.walls[pt]}});let mt=_*.75+1.6;Object.assign(n.shadow.camera,{left:-mt,right:mt,top:mt,bottom:-mt,near:1,far:60}),n.shadow.camera.updateProjectionMatrix(),n.target.position.set(_/2,0,_/2),s.target.position.set(_/2,1,_/2),l.keys.frame=null,l.keys.season=null}function M(b){ni(l.items,f);let w=l.items=new pe;i.add(w);let _=A=>{let F=new pe;return F.userData.id=A,w.add(F),F},v=l.it={};if(!b.rug.none){let A=v.rug=_("rug"),F=Yy(b.rug,t);F.wrapS=F.wrapT=Ti;let D=ce(A,new Wn(1.9,64),Bt("#ffffff",1,{map:F}),0,.014,0,!1);D.rotation.x=-Math.PI/2,ce(A,new Ge(1.9,1.9,.012,64,1,!0),Bt(b.rug.stripe?b.rug.stripe[0]:b.rug.id==="tricolore"?"#1F4FA3":b.rug.rings[2],1),0,.008,0,!1)}{let A=v.bed=_("bed"),F=b.bed,D=ce(A,new Sn(.62,.25,18,44),Bt(F.c,.95),0,.2,0);D.rotation.x=Math.PI/2,D.scale.z=.8;let U=ce(A,new Ne(.64,32,16),Bt(F.i,1),0,.14,0,!1);U.scale.y=.26}{let A=U=>typeof U=="string"&&/^#[0-9A-Fa-f]{6}$/.test(U)?U:null,F=Array.isArray(b.bowls)&&b.bowls.length?b.bowls:[{no:1,c:"#6FC3AE"}],D=[[0,0],[.27,0],[.31,.04],[.37,.26],[.39,.29],[.36,.3],[.33,.27],[.3,.2],[0,.2]].map(U=>new It(U[0],U[1]));v.bowls=[],l.foods={},F.forEach((U,G)=>{let P=_("bowl");G||(v.bowl=P),v.bowls.push(P),ce(P,new fi(D,36),Bt(A(U.c)||"#6FC3AE",.55));let O=Array.isArray(U.band)?U.band.map(A):[];O[0]&&ce(P,new Ge(.3576,.344,.05,36,1,!0),Bt(O[0],.55),0,.175,0,!1),O[1]&&ce(P,new Ge(.344,.3304,.05,36,1,!0),Bt(O[1],.55),0,.125,0,!1);let k=new pe;P.add(k),[[-.13,.02,"#C98A48"],[-.04,-.1,"#B57638"],[.09,-.08,"#C98A48"],[.15,.05,"#B57638"],[.02,.08,"#D39A5A"],[-.06,.14,"#B57638"]].forEach(([X,ct,At])=>{let mt=ce(k,new Ne(.085,14,10),Bt(At,1),X,.215,ct,!1);mt.scale.y=.7});let J=Number.isInteger(U.no)?U.no:G+1;l.foods[J]=k,k.visible=!!l.fill[J],F.length>1&&P.scale.setScalar(.82)})}{let A=v.plant=_("plant");ce(A,new Ge(.2,.14,.42,24),Bt("#F1A889",.85),0,.21,0),ce(A,new Ge(.225,.225,.07,24),Bt("#E08F70",.85),0,.42,0),ce(A,new Ge(.18,.18,.02,20),Bt("#7A5A44",1),0,.45,0,!1);let F=Bt("#7CC28F",.8),D=Bt("#5FAE78",.8);[[0,.08,1.02,.34],[1.2,.5,.78,.3],[2.5,.42,.86,.3],[3.8,.55,.7,.28],[5,.3,.92,.3]].forEach(([U,G,P,O],k)=>{let J=new pe;J.position.y=.44,J.rotation.y=U,A.add(J);let X=new pe;X.rotation.z=-G,J.add(X),ce(X,new Ne(.5,14,12),k%2?D:F,0,P/2,0).scale.set(O,P,.12)})}{let A=v.lamp=_("lamp"),F=Bt("#8C7A86",.6);ce(A,new Ge(.2,.22,.05,24),F,0,.025,0),ce(A,new Ge(.025,.025,1.2,10),F,0,.62,0),l.lampShade=Bt("#FFF3D6",.9,{emissive:"#FFD890",emissiveIntensity:0,side:qe}),ce(A,new Ge(.11,.25,.44,28,1,!0),l.lampShade,0,1.42,0)}}function S(b){ni(l.oki,f);let w=l.oki=new pe;i.add(w),l.okiIt={};for(let _ of b){let v=Xf(_);v&&(w.add(v),l.okiIt[_]=v)}}function y(b,w,_){let v=l.n,A=l.it,F={rug:[v/2,v/2],bed:[v-1.5,1.1],bowl:[1,v-1.5],plant:[.5,v-.5],lamp:[v-.5,.5],deco:[v*.4,.55]},D={};for(let P in F){let O=b&&b[P];D[P]=O&&isFinite(O.u)&&isFinite(O.v)?[Pe(O.u,0,v),Pe(O.v,0,v)]:F[P]}l.spots=D;for(let P of["rug","bed","bowl","plant","lamp"])A[P]&&(A[P].position.x=D[P][0],A[P].position.z=D[P][1]);r.position.set(D.lamp[0],1.42,D.lamp[1]),l.bed={u:D.bed[0],v:D.bed[1],r:.9};let U=[{id:"bowl",u:D.bowl[0],v:D.bowl[1],r:.42}],G=Array.isArray(_)?_.filter(P=>P&&isFinite(P.u)&&isFinite(P.v)):[];if(G.length&&A.bowls&&A.bowls.length===G.length){let P=G.length>1?.82:1;U=G.map((O,k)=>{let J=Pe(O.u,0,v),X=Pe(O.v,0,v);return A.bowls[k].position.x=J,A.bowls[k].position.z=X,{id:O.sel?"bowl":"bowlx",u:J,v:X,r:(O.sel?.42:.26)*P}}),U.sort((O,k)=>(O.id==="bowl"?0:1)-(k.id==="bowl"?0:1)),U[0].id!=="bowl"&&(U[0].id="bowl",U[0].r=.42*P)}l.obstacles=U.concat([{id:"plant",u:D.plant[0],v:D.plant[1],r:.3},{id:"lamp",u:D.lamp[0],v:D.lamp[1],r:.26}]),p.place(D.deco[0],D.deco[1]),p.solid&&l.obstacles.push({id:"deco",u:D.deco[0],v:D.deco[1],r:p.solid});for(let P of w||[]){let O=l.okiIt[P.id];if(!O||!isFinite(P.u)||!isFinite(P.v))continue;let k=Pe(P.u,0,v),J=Pe(P.v,0,v),X=[[k,1,0],[J,0,1],[v-k,-1,0],[v-J,0,-1]].sort((ct,At)=>ct[0]-At[0])[0];O.position.set(k,0,J),O.rotation.y=X[0]<1.6?Math.atan2(X[1],X[2]):Math.atan2(1,1),l.obstacles.push({id:"oki",u:k,v:J,r:Pe(Number(P.r)||.4,.2,1)})}}function I(){let b=es[l.tod]||es.day,w=l.n;e.color.set(b.hemi[0]),e.groundColor.set(b.hemi[1]),e.intensity=b.hemi[2],n.color.set(b.sun[0]),n.intensity=b.sun[1];let _=new C(...b.sun[2]).normalize();n.position.set(w/2,0,w/2).addScaledVector(_,24),s.position.set(w/2,1,w/2).add(new C(-_.x,.5,-_.z).multiplyScalar(10)),s.intensity=b.fill,r.intensity=b.lamp,l.lampShade&&(l.lampShade.emissiveIntensity=b.glow),x()}l.tint=()=>{let b=A=>{let F=new bt(A.hemi[0]),D=new bt(A.hemi[1]),U=new bt(A.sun[0]);return G=>(F[G]+D[G])*.5*A.hemi[2]+U[G]*A.sun[1]*.3},w=b(es[l.tod]||es.day),_=b(es.day),v=A=>Math.min(1,w(A)/_(A));return new bt(v("r"),v("g"),v("b"))},l.set=b=>{l.room=b;let w=Pe(Math.round(b.n)||5,3,12),_=l.keys,v=JSON.stringify,A=Array.isArray(b.bowls)?b.bowls:null,F=v([w,b.wall,b.floor]),D=v([b.rug,b.bed,A?A.map(J=>[J&&J.no,J&&J.c,J&&J.band||0]):0]),U=v([b.view||""]),G=v([w,b.season||null]),P=!1;if(_.shell!==F&&(l.n=w,m(b),_.shell=F,P=!0),(_.items!==D||!l.items)&&(M(b),_.items=D,P=!0),_.view!==U){_.view=U,l.viewImg=null,P=!0;let J=U;b.view&&_a(b.view,X=>{_.view===J&&(l.viewImg=X,x(),l.dirty=!0)})}_.season!==G&&(_.season=G,p.set(b.season||null,l.walls,l.n,ts)),l.weather=b.season&&b.season.weather||null;let O=Array.isArray(b.oki)?b.oki.filter(J=>J&&typeof J.id=="string"):[],k=v(O.map(J=>J.id));_.oki!==k&&(S(O.map(J=>J.id)),_.oki=k),y(b.spots,O,A),b.tod&&b.tod!==l.tod&&(l.tod=b.tod,P=!0),P&&I(),l.setPhoto(b.photo||null),l.dirty=!0},l.setTod=b=>{b&&b!==l.tod&&es[b]&&(l.tod=b,I(),l.dirty=!0)},l.setBowl=(b,w)=>{if(w==null)for(let _ in l.foods)l.fill[_]=!!b;else l.fill[w]=!!b;for(let _ in l.foods)l.foods[_].visible=!!l.fill[_];l.dirty=!0},l.setPhoto=b=>{let w=l.frame;if(!w||l.keys.frame===b||(l.keys.frame=b,w.mat.map&&(w.mat.map.dispose(),w.mat.map=null,w.mat.needsUpdate=!0),w.g.visible=!1,!b))return;let _=new Image;_.onload=()=>{if(l.keys.frame!==b||l.frame!==w)return;let v=document.createElement("canvas"),A=Math.min(_.naturalWidth,_.naturalHeight)||1;v.width=v.height=256;try{v.getContext("2d").drawImage(_,(_.naturalWidth-A)/2,(_.naturalHeight-A)/2,A,A,0,0,256,256)}catch{return}let F=new Ri(v);F.colorSpace=$e,w.mat.map=F,w.mat.needsUpdate=!0,w.g.visible=!0,l.dirty=!0},_.onerror=()=>{},_.src=b};let T=-1;return l.update=(b,w,_,v,A)=>{let F=l.n,D=_.position,U=.35,G=!1;l.walls.forEach((k,J)=>{k.show=J===0?D.x>U:J===1?D.z>U:J===2?D.x<F-U:D.z<F-U;let X=k.show?1:0;Math.abs(k.k-X)>.002?(k.k=A||v?X:_e(k.k,X,ei(b,12)),G=!0):k.k=X,k.g.scale.y=Math.max(.001,k.k),k.g.visible=k.k>.01});for(let k of l.posts){let J=Math.max(k.a.k,k.b.k);k.m.scale.y=Math.max(.001,J),k.m.visible=J>.01}let P=new Date,O=P.getMinutes();if(l.clock&&O!==T){T=O;let k=P.getHours()%12+O/60;l.clock.min.rotation.z=-O/60*Math.PI*2,l.clock.hour.rotation.z=-k/12*Math.PI*2,G=!0}return l.weather&&!v&&(l.wAcc+=b,l.wAcc>.06&&(l.wAcc=0,g(w))),p.update(b,w,_,v)&&(G=!0),l.dirty&&(l.dirty=!1,G=!0),G},l.framePts=()=>{let b=l.n,w=[],_=ts+.12;for(let U of[-Ce,b+Ce])for(let G of[-Ce,b+Ce])w.push(new C(U,-fh,G));let[v,A,F,D]=l.walls;return v&&v.show&&w.push(new C(-Ce,_,-Ce),new C(-Ce,_,b+Ce)),A&&A.show&&w.push(new C(-Ce,_,-Ce),new C(b+Ce,_,-Ce)),F&&F.show&&w.push(new C(b+Ce,_,-Ce),new C(b+Ce,_,b+Ce)),D&&D.show&&w.push(new C(-Ce,_,b+Ce),new C(b+Ce,_,b+Ce)),w},l.dispose=()=>{ni(l.shell,f),ni(l.items,f),ni(l.oki,f),p.dispose(),l.frame&&l.frame.mat.map&&l.frame.mat.map.dispose(),d.dispose(),i.remove(e,n,n.target,s,s.target,r),n.shadow.map&&n.shadow.map.dispose()},l}var Yr=24,Ts=45*Qi,Ma=30*Qi,Zf=6*Qi,Kf=80*Qi,Yn=1.6,Zy=.7;function $f(i){let t=new un(Yr,1,1,160),e=new un(Yr,1,1,400),n=new C,s=new C,r=new C,o=new C,a=Math.tan(Yr*Qi/2),c={cam:t,az:Ts,el:Ma,z:0,W:1,H:1,cur:{az:Ts,el:Ma,d:30,t:new C(2.5,1.2,2.5),ready:!1},fit:{c:new C,d:30},pad:{x:12,top:16,bottom:22}},h=(f,l,p)=>p.set(Math.sin(f)*Math.cos(l),Math.sin(l),Math.cos(f)*Math.cos(l));c.resize=(f,l)=>{c.W=Math.max(1,f),c.H=Math.max(1,l),t.aspect=c.W/c.H,t.updateProjectionMatrix()},c.orbit=(f,l)=>{c.az+=f,c.el=Pe(c.el+l,Zf,Kf)},c.turn=f=>{let l=Math.round((c.az-Ts)/(Math.PI/2));c.az=Ts+(l+(f>0?1:-1))*Math.PI/2},c.setView=(f,l)=>{f!=null&&(c.az=f),l!=null&&(c.el=Pe(l,Zf,Kf))},c.snap=()=>{c.cur.ready=!1},c.quarter=()=>(Math.round((Ts-c.az)/(Math.PI/2))%4+4)%4,c.setQuarter=f=>{c.az+=ji(Ts-(Math.round(+f||0)%4+4)%4*Math.PI/2,c.az),c.el=Ma};function u(f,l){let p=i.framePts(),x=i.n,g=c.fit.c.set(x/2,3.35*.3,x/2),m=1-2*c.pad.x/c.W,M=1-2*c.pad.top/c.H,S=1-2*c.pad.bottom/c.H;e.aspect=c.W/c.H,e.updateProjectionMatrix(),h(f,l,o);let y=30;for(let I=0;I<3;I++){let T=2,b=300,w=0,_=0,v=0,A=0,F=D=>{e.position.copy(g).addScaledVector(o,D),e.lookAt(g),e.updateMatrixWorld(),w=v=9,_=A=-9;for(let U of p)n.copy(U).project(e),w=Math.min(w,n.x),_=Math.max(_,n.x),v=Math.min(v,n.y),A=Math.max(A,n.y);return w>=-m&&_<=m&&v>=-S&&A<=M};for(let D=0;D<18;D++){let U=(T+b)/2;F(U)?b=U:T=U}y=b,F(y),s.setFromMatrixColumn(e.matrixWorld,0),r.setFromMatrixColumn(e.matrixWorld,1),g.addScaledVector(s,(w+_)/2*y*a*e.aspect).addScaledVector(r,((v+A)/2-(M-S)/2)*y*a)}return c.fit.d=y,c.fit}let d=new C;return c.update=(f,l,p)=>{let x=u(c.az,c.el),g=Math.min(x.d,Yn*1.05/(2*a*(c.W/c.H)*.54)),m=Pe(c.z,0,1),M=c.cur,S=Math.exp(_e(Math.log(x.d),Math.log(g),m));d.copy(x.c).lerp(n.set(l.u,Yn*Zy+(l.y||0),l.v),m);let y=M.ready&&!p?ei(f,9):1,I=M.az+M.el*3+M.d+M.t.x+M.t.y+M.t.z;M.az=_e(M.az,c.az,y),M.el=_e(M.el,c.el,y),M.d=_e(M.d,S,y),M.t.lerp(d,y),M.ready=!0,h(M.az,M.el,o),t.position.copy(M.t).addScaledVector(o,M.d),t.lookAt(M.t),t.updateMatrixWorld();let T=M.az+M.el*3+M.d+M.t.x+M.t.y+M.t.z;return Math.abs(T-I)>1e-4||Math.abs(c.az-M.az)>.001||Math.abs(S-M.d)>.001},c.yawFrom=(f,l)=>Math.atan2(t.position.x-f,t.position.z-l),c.elevFrom=(f,l,p)=>Math.atan2(t.position.y-l,Math.hypot(t.position.x-f,t.position.z-p)),c.project=(f,l,p,x)=>{n.set(f,l,p).applyMatrix4(t.matrixWorldInverse);let g=-n.z;return n.applyMatrix4(t.projectionMatrix),x.x=(n.x+1)/2*c.W,x.y=(1-n.y)/2*c.H,x.z=g,x},c.ppu=f=>c.H/(2*a*Math.max(.5,f)),c.depthOf=(f,l,p)=>-n.set(f,l,p).applyMatrix4(t.matrixWorldInverse).z,c.turned=()=>Math.abs(ji(c.az,Ts))>.05||Math.abs(c.el-Ma)>.05,c}var Wh={};Yh(Wh,{PET_ID_LAYER:()=>Sa,__dbg:()=>Q_,disposePet3D:()=>Ga,makePet3D:()=>Gh,petGain:()=>kh,petIdMaterial:()=>Jr,posePet:()=>Ha,rollOffset:()=>Hh,setPetGain:()=>Vh,setPetTint:()=>Oh,setPetView:()=>pd});function Qf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ee,h=0;for(let u=0;u<i.length;++u){let d=i[u],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in d.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(d.attributes[l]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in d.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(d.morphAttributes[l])}if(t){let l;if(e)l=d.index.count;else if(d.attributes.position!==void 0)l=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,u),h+=l}}if(e){let u=0,d=[];for(let f=0;f<i.length;++f){let l=i[f].index;for(let p=0;p<l.count;++p)d.push(l.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Jf(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let l=[];for(let x=0;x<o[u].length;++x)l.push(o[u][x][f]);let p=Jf(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Jf(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ie(o,e,n),c=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let d=c/e;for(let f=0,l=u.count;f<l;f++)for(let p=0;p<e;p++){let x=u.getComponent(f,p);a.setComponent(f+d,p,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var ba=wf.smoothstep,td="#3A2A3A",Ky=.0085,ph=.42,$y=.05,mh=.3,Zr=.7,ed=(i,t,e)=>Math.min(e,Math.max(t,i)),Jy=i=>ed(i||0,0,1),nd=(()=>{let i=Kr(td);return`vec3( ${(i[0]/255).toFixed(4)}, ${(i[1]/255).toFixed(4)}, ${(i[2]/255).toFixed(4)} )`})(),Qy=`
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
`.replace("__LIT__",ph.toFixed(3)).replace("__SHADE__",$y.toFixed(3)).replace("__FILL__",mh.toFixed(3)).replace("__VIEW__","0.7");var jy=`
{
	float inkK = petInk();
	if ( inkK > 0. ){
		vec3 inkC = pow( max( diffuseColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) );
		inkC = pow( mix( inkC, ${nd}, .5 ), vec3( 2.2 ) );
		outgoingLight = mix( outgoingLight, inkC * uTint, inkK );
	}
}
`,t_=`
{
	vec3 petL = outgoingLight * uGain / max( diffuseColor.rgb, vec3( .003 ) );
	outgoingLight = diffuseColor.rgb * pow( petL, vec3( ${Zr.toFixed(3)} ) );
}
`;var Sa=2;function Kr(i){i=String(i).replace("#",""),i.length===3&&(i=i.split("").map(e=>e+e).join(""));let t=parseInt(i,16);return[t>>16&255,t>>8&255,t&255]}function id(i,t,e){return"#"+[i,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}function sd(i,t,e){let n=Kr(i),s=Kr(t);return id(n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e,n[2]+(s[2]-n[2])*e)}function e_(i){let[t,e,n]=Kr(i).map(s=>(s/=255,s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)));return .2126*t+.7152*e+.0722*n}var n_=(i,t)=>sd(i,"#ffffff",t);function i_(i,t,e){let n=i.attributes.normal,s=new C,r=new C;for(let o=0;o<=e;o++){let a=o*(t+1),c=a+t;if(o===0||o===e){for(let h=a;h<=c;h++)n.setXYZ(h,0,o===0?1:-1,0);continue}s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z)}}function s_(i,t,e,n){let s=new Ne(1,i,t),r=s.attributes.position,o=new C,a=new bt,c=n?new Float32Array(r.count*3):null;for(let h=0;h<r.count;h++)if(o.fromBufferAttribute(r,h).normalize(),n&&(n(o.x,o.y,o.z,a),a.toArray(c,h*3)),e){let u=e(o.x,o.y,o.z);r.setXYZ(h,o.x*u,o.y*u,o.z*u)}return n&&s.setAttribute("color",new Ie(c,3)),s}function r_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=Math.sqrt(1-r*r),a=s*n+t+.3*Math.sin(s*7.3+t);e.push([o*Math.cos(a),r,o*Math.sin(a)])}return e}function o_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let o=0;o<i;o++){let a=1-2*(o+.5)/i,c=Math.sqrt(1-a*a),h=o*n+t;e.push([c*Math.cos(h),a,c*Math.sin(h)])}let s=Math.sqrt(4*Math.PI/(.866*i))*.62,r=Math.cos(Math.min(3,s));return(o,a,c)=>{let h=.3;for(let u of e){let d=o*u[0]+a*u[1]+c*u[2];if(d>r){let f=Math.acos(Math.min(1,d))/s,l=1-f*f;l>h&&(h=l)}}return Math.sqrt(h)}}function a_(i){let t=i?54:73,e=Math.PI*(3-Math.sqrt(5)),n=[];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*e+.13*Math.sin(r*5.1),h=new C(a*Math.cos(c),o,a*Math.sin(c)),u=new C(-Math.sin(c),0,Math.cos(c));n.push({center:h,east:u,north:new C().crossVectors(u,h),phase:r*e})}let s=new C;return(r,o,a)=>{s.set(r,o,a);let c=0,h=0;for(let{center:u,east:d,north:f,phase:l}of n){let p=1-s.dot(u);if(p>=.12)continue;c+=Math.exp(-p*(i?70:89));let x=Math.atan2(s.dot(f),s.dot(d))+l,g=Math.sqrt(2*p)-(.123+.036*Math.cos(x));h=Math.max(h,Math.exp(-g*g/.0017)*(.5+.5*Math.sin(x)))}return{r:1+.088*c-.021*h,v:.93+.07*Math.min(1,c)-.07*h}}}function c_(i,t,e,n,s,r,o=.18){let a=(i-e)/s,c=(t-n)/r;return 1-ba(a*a+c*c,1-o,1+o)}function l_(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,h=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)),u=i-e-o*h,d=t-n-a*h;return Math.sqrt(u*u+d*d)}function rd(i,t,e,n,s){let r=new En(e.map(a=>new C(...a))),o=new Le(new pi(r,8,n,5,!1),s);return t.add(o),o}function h_(i,t,e,n,s){rd(i,t,e,n,s);for(let r of[e[0],e[e.length-1]])i.dot(t,s,r[0],r[1],r[2],n,n,n)}function u_(i,t,e){let n=i.geometry=i.geometry.clone(),s=n.attributes.position,r=n.attributes.normal,o=i.position,a=i.scale,c=new C,h=new C;for(let u=0;u<s.count;u++)c.set((o.x+s.getX(u)*a.x)/t[0]**2,(o.y+s.getY(u)*a.y)/t[1]**2,(o.z+s.getZ(u)*a.z)/t[2]**2).normalize(),h.set(r.getX(u)/a.x,r.getY(u)/a.y,r.getZ(u)/a.z).normalize().lerp(c,e).normalize(),r.setXYZ(u,h.x*a.x,h.y*a.y,h.z*a.z);return i}function f_(i,t,e,n,s){let r=new En(i.map(d=>new C(...d))),o=new pi(r,t,1,e,!1),a=o.attributes.position,c=o.attributes.normal,h=[],u=new bt;for(let d=0;d<=t;d++){let f=d/t,l=r.getPointAt(f);for(let p=0;p<=e;p++){let x=d*(e+1)+p,g=n(f,p/e);a.setXYZ(x,l.x+c.getX(x)*g,l.y+c.getY(x)*g,l.z+c.getZ(x)*g),s(f,p/e,u),u.toArray(h,x*3)}}o.setAttribute("color",new ie(h,3)),o.computeVertexNormals();for(let d=0;d<=t;d++){let f=d*(e+1),l=f+e,p=c.getX(f)+c.getX(l),x=c.getY(f)+c.getY(l),g=c.getZ(f)+c.getZ(l),m=Math.hypot(p,x,g)||1;c.setXYZ(f,p/m,x/m,g/m),c.setXYZ(l,p/m,x/m,g/m)}return o}function d_(i,t,e){i.updateMatrixWorld(!0);let n=new de,s=new de,r=new Set;for(let c of t){s.copy(c.matrixWorld).invert();let h=new Map,u=[],d=f=>{for(let l of f.children)if(!(t.has(l)||e.has(l))){if(l.isMesh){let p=l.geometry.clone();r.add(l.geometry),p.applyMatrix4(n.multiplyMatrices(s,l.matrixWorld)),p.deleteAttribute("uv"),dh(p,l.userData.pid);let x=l.material.uuid+(p.attributes.color?"|c":"");h.has(x)||h.set(x,{mat:l.material,geos:[]}),h.get(x).geos.push(p.index?p:p.setIndex([...Array(p.attributes.position.count).keys()])),u.push(l)}d(l)}};d(c);for(let f of u)f.removeFromParent();for(let{mat:f,geos:l}of h.values()){let p=l.length===1?l[0]:Qf(l,!1);l.length>1&&l.forEach(g=>g.dispose());let x=new Le(p,f);x.castShadow=!f.transparent,x.receiveShadow=!1,c.add(x)}}let o=[];i.traverse(c=>{c!==i&&!c.isMesh&&!t.has(c)&&c.children.length===0&&o.push(c)}),o.forEach(c=>c.removeFromParent());for(let c of e)c.traverse(h=>{h.isMesh&&(r.add(h.geometry),h.geometry=dh(h.geometry.clone(),h.userData.pid))});let a=new Set;i.traverse(c=>{c.geometry&&a.add(c.geometry)});for(let c of r)a.has(c)||c.dispose()}function od(i){let t=new Set;i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose());let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n)t.has(s)||(t.add(s),s.dispose())}),i.removeFromParent()}function p_(i){let t=(e,n)=>{n=e.userData.pid??n,e.isMesh&&(e.userData.pid=n);for(let s of e.children)t(s,n)};t(i,1)}function dh(i,t){return i.setAttribute("pid",new Ie(new Float32Array(i.attributes.position.count).fill(t||1),1)),i}function m_(i,t){let e=new C,n=new C,s=new C;for(let r of i.children){if(!r.isMesh||!r.material.isMeshToonMaterial)continue;let o=r.geometry,a=o.attributes.position,c=o.attributes.normal;o.setAttribute("normal0",c.clone());for(let h=0;h<a.count;h++){e.set(a.getX(h)/t[0],a.getY(h)/t[1],a.getZ(h)/t[2]).normalize();let u=.9*ba(e.z,0,.45)*(1-ba(e.y,.55,.9));u<=0||(n.fromBufferAttribute(c,h).lerp(s.set(e.x*.4,.3,1).normalize(),u).normalize(),c.setXYZ(h,n.x,n.y,n.z))}}}var jf=new bt;function ad(i,t){let e=i.userData.ink;if(e){e.uTint.value.copy(t),jf.setRGB(Math.pow(t.r,Zr),Math.pow(t.g,Zr),Math.pow(t.b,Zr));for(let n of i.userData.flats||[])n.mat.color.copy(n.base).multiply(jf)}}function cd(i,t,e,n,s,r=0){let o=a=>Math.PI/Math.max(.001,(i[a]+t[a])*.5*e+ph*n[a]*s+mh*r);return new bt(o("r"),o("g"),o("b"))}function ld(i,t){let e=i.userData.ink;e&&e.uGain.value.copy(t)}var Zn={TOON_PARS:Qy,SOFT_MAIN:t_,INK_MAIN:jy,INK_GLSL:nd,INK:td,LINE_W:Ky,SOFT:Zr,LIT:ph,FILL:mh,SS:ba,clamp:ed,clamp01:Jy,rgb:Kr,hex:id,mixHex:sd,lumHex:e_,lightenHex:n_,fixSeam:i_,ball:s_,sphereDots:r_,puffField:o_,fleeceField:a_,ell:c_,seg:l_,stroke:rd,arc:h_,faceNormals:u_,tube:f_,bake:d_,stampPids:p_,pidAttr:dh,flattenFace:m_};var{TOON_PARS:g_,SOFT_MAIN:x_,INK_MAIN:y_,INK_GLSL:__,INK:v_,LINE_W:ud,mixHex:M_}=Zn;var b_=`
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
`;function wa(i,t,e,n){let s=new zr(Object.assign({toneMapped:!1},i));return s.userData.line=!!e,n&&(s.defines=Object.assign(s.defines||{},{PET_DEPTH_INK:""})),s.onBeforeCompile=r=>{r.uniforms.uGain=t.uGain,r.fragmentShader=r.fragmentShader.replace("#include <lights_toon_pars_fragment>",g_).replace("#include <opaque_fragment>",x_+(e?y_:"")+"#include <opaque_fragment>"),e&&(Object.assign(r.uniforms,{tId:t.tId,uInv:t.uInv,uR:t.uR,uTint:t.uTint,uZk:t.uZk}),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>"+b_))},s.customProgramCacheKey=()=>"uchinoko3-toon"+(e?"-ink":"")+(n?"-z":""),s}var hd=null;function Jr(){return hd||(hd=new Nn({side:qe,uniforms:{uZ:{value:new It(0,1)}},vertexShader:`attribute float pid;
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
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }`}))}function fd(i=1){let t={tId:{value:null},uInv:{value:new It(1,1)},uR:{value:0},uTint:{value:new bt(1,1,1)},uThick:{value:ud},uGain:{value:new bt(1,1,1)},uZk:{value:.02}},e=[],n=new Map,s=new Ne(1,16,12),r=new Ne(1,10,8),o={ink:t,flats:e,sphere:s,tiny:r,seg:a=>Math.max(8,Math.round(a*i/2)*2),std(a,c=.9,h=0,u=!0){let d=a+"|"+u;return n.has(d)||n.set(d,wa({color:a},t,u)),n.get(d)},plain(a){return o.std(a,.9,0,!1)},flat(a,c=1){let h="flat|"+a+"|"+c;if(!n.has(h)){let u=new Ln({color:a,transparent:c<1,opacity:c,depthWrite:c>=1,toneMapped:!1});n.set(h,u),e.push({mat:u,base:u.color.clone()})}return n.get(h)},paint:wa({vertexColors:!0},t,!0),cloth:wa({vertexColors:!0,side:qe},t,!0),skin:wa({vertexColors:!0},t,!0,!0),add(a,c,h,u=0,d=0,f=0,l=1,p=l,x=l){let g=new Le(c,h);return g.position.set(u,d,f),g.scale.set(l,p,x),g.castShadow=!0,g.receiveShadow=!1,a.add(g),g},oval(a,c,h,u,d,f,l,p){return o.add(a,s,c,h,u,d,f,l,p)},dot(a,c,h,u,d,f,l,p){return o.add(a,r,c,h,u,d,f,l,p)},group(a,c=0,h=0,u=0,d){let f=new pe;return f.position.set(c,h,u),d&&(f.name=d),a.add(f),f}};return o}function dd(i,t){let e=new Map,n=(o,a)=>(o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uThick:t.uThick,uTint:t.uTint,tId:t.tId,uInv:t.uInv,uR:t.uR}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb *= uTint;`)},o.customProgramCacheKey=()=>a?"uchinoko3-hull-n0":"uchinoko3-hull",o),s=(o,a)=>{let c=(o.vertexColors?"paint":o.color.getHexString())+(a?"|n0":"");return e.has(c)||e.set(c,n(o.vertexColors?new Ln({vertexColors:!0,side:hn,toneMapped:!1}):new Ln({color:M_("#"+o.color.getHexString(),v_,.5),side:hn,toneMapped:!1}),a)),e.get(c)},r=[];i.traverse(o=>{!o.isMesh||!o.material.isMeshToonMaterial||(o.layers.enable(Sa),o.material.userData.line&&r.push(o))});for(let o of r){let a=s(o.material,!!o.geometry.attributes.normal0),c;o.isSkinnedMesh?(c=new rr(o.geometry,a),c.bind(o.skeleton,o.bindMatrix),c.frustumCulled=!1):c=new Le(o.geometry,a),c.name="line",c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},o.add(c)}}function pd(i,t,e,n,s,r=.9,o=0,a=1,c=.034){let h=i.userData.ink;if(!h)return;let u=Math.max(ud*i.scale.x,r/Math.max(1e-6,s));h.uThick.value=u,h.uR.value=t?1.25*u*s:0,h.tId.value=t,h.uInv.value.set(1/Math.max(1,e),1/Math.max(1,n));let d=Math.max(.001,a-o);Jr().uniforms.uZ.value.set(o,1/d),h.uZk.value=Math.max(3.6/255,c*i.scale.x/d)}var xn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function si(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,h=Math.sqrt(o*o+a*a+c*c);if(h<1e-5)return-Math.min(n,s,r);let u=o/n,d=a/s,f=c/r;return h*(h-1)/Math.sqrt(u*u+d*d+f*f)}function gh(i,t,e,n,s,r,o){let a=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],u=a*a+c*c+h*h,d=r-o,f=u-d*d,l=1/u,p=i-n[0],x=t-n[1],g=e-n[2],m=p*a+x*c+g*h,M=m-u,S=p*u-a*m,y=x*u-c*m,I=g*u-h*m,T=S*S+y*y+I*I,b=m*m*u,w=M*M*u,_=Math.sign(d)*d*d*T;return Math.sign(M)*f*w>_?Math.sqrt(T+w)*l-o:Math.sign(m)*f*b<_?Math.sqrt(T+b)*l-r:(Math.sqrt(T*f*l)+m*d)*l-r}function ns(i,t,e,n,s,r){let o=i(t+s,e-s,n-s),a=i(t-s,e-s,n+s),c=i(t-s,e+s,n-s),h=i(t+s,e+s,n+s),u=o-a-c+h,d=-o-a+c+h,f=-o+a-c+h,l=Math.sqrt(u*u+d*d+f*f)||1;return r[0]=u/l,r[1]=d/l,r[2]=f/l,r[3]=l/(4*s),r[4]=(o+a+c+h)*.25,r}function md(i,t,e,n,s=4){let r=[0,1,2].map(F=>Math.max(s,Math.ceil((e[F]-t[F])/n/s)*s)),o=r[0]+1,a=r[1]+1,c=o*a,h=r[2]+1,u=new Float32Array(c*h).fill(NaN),d=(F,D,U)=>{let G=F+D*o+U*c,P=u[G];return P!==P&&(P=u[G]=i(t[0]+F*n,t[1]+D*n,t[2]+U*n)),P},f=r[0],l=r[1],p=r[2],x=f*l,g=new Int32Array(x*p).fill(-1),m=[],M=(F,D,U)=>{F>=0&&D>=0&&U>=0&&F<f&&D<l&&U<p&&g[F+D*f+U*x]===-1&&m.push(F,D,U)};for(let F=0;F<=p;F+=s)for(let D=0;D<=l;D+=s)for(let U=0;U<=f;U+=s){let G=d(U,D,F)<0;if(U<f&&d(U+s,D,F)<0!==G){for(let P=U;P<U+s;P++)if(d(P+1,D,F)<0!==G){M(P,Math.min(D,l-1),Math.min(F,p-1));break}}if(D<l&&d(U,D+s,F)<0!==G){for(let P=D;P<D+s;P++)if(d(U,P+1,F)<0!==G){M(Math.min(U,f-1),P,Math.min(F,p-1));break}}if(F<p&&d(U,D,F+s)<0!==G){for(let P=F;P<F+s;P++)if(d(U,D,P+1)<0!==G){M(Math.min(U,f-1),Math.min(D,l-1),P);break}}}let S=[],y=new Float64Array(8),I=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],T=[[85,-1,0,0],[170,1,0,0],[51,0,-1,0],[204,0,1,0],[15,0,0,-1],[240,0,0,1]];for(;m.length;){let F=m.pop(),D=m.pop(),U=m.pop(),G=U+D*f+F*x;if(g[G]!==-1)continue;let P=0;for(let ct=0;ct<8;ct++)(y[ct]=d(U+(ct&1),D+(ct>>1&1),F+(ct>>2)))<0&&(P|=1<<ct);if(P===0||P===255){g[G]=-2;continue}let O=0,k=0,J=0,X=0;for(let[ct,At]of I){if((P>>ct&1)===(P>>At&1))continue;let mt=y[ct]/(y[ct]-y[At]);O+=(ct&1)+((At&1)-(ct&1))*mt,k+=(ct>>1&1)+((At>>1&1)-(ct>>1&1))*mt,J+=(ct>>2)+((At>>2)-(ct>>2))*mt,X++}g[G]=S.length/3,S.push(t[0]+(U+O/X)*n,t[1]+(D+k/X)*n,t[2]+(F+J/X)*n);for(let[ct,At,mt,Z]of T){let lt=P&ct;lt!==0&&lt!==ct&&M(U+At,D+mt,F+Z)}}let b=[],w=0,_=new Float32Array(S),v=(F,D,U,G,P)=>{if(F<0||D<0||U<0||G<0){w++;return}if(P){let J=D;D=G,G=J}let O=(_[F*3]-_[U*3])**2+(_[F*3+1]-_[U*3+1])**2+(_[F*3+2]-_[U*3+2])**2,k=(_[D*3]-_[G*3])**2+(_[D*3+1]-_[G*3+1])**2+(_[D*3+2]-_[G*3+2])**2;O<=k?b.push(F,D,U,F,U,G):b.push(F,D,G,D,U,G)},A=(F,D,U)=>F<0||D<0||U<0||F>=f||D>=l||U>=p?-1:g[F+D*f+U*x];for(let F=0;F<p;F++)for(let D=0;D<l;D++)for(let U=0;U<f;U++){if(g[U+D*f+F*x]<0)continue;let G=u[U+D*o+F*c],P=u[U+1+D*o+F*c],O=u[U+(D+1)*o+F*c],k=u[U+D*o+(F+1)*c];G<0!=P<0&&v(A(U,D-1,F-1),A(U,D,F-1),A(U,D,F),A(U,D-1,F),!(G<0)),G<0!=O<0&&v(A(U-1,D,F-1),A(U-1,D,F),A(U,D,F),A(U,D,F-1),!(G<0)),G<0!=k<0&&v(A(U-1,D-1,F),A(U,D-1,F),A(U,D,F),A(U-1,D,F),!(G<0))}return w&&console.warn("meshSDF: \u3042\u306A\u304C \u3042\u308A\u307E\u3059",w),{pos:_,idx:new Uint32Array(b),holes:w}}function gd(i,t,e,n=1){let s=[0,0,0,0,0];for(let r=0;r<n;r++)for(let o=0;o<i.length;o+=3){let a=i[o],c=i[o+1],h=i[o+2];ns(t,a,c,h,e,s);let u=Math.max(-e*2,Math.min(e*2,s[4]/Math.max(.35,s[3])));i[o]=a-s[0]*u,i[o+1]=c-s[1]*u,i[o+2]=h-s[2]*u}}function xd(i,t,e,n){let{pos:s,idx:r}=i,o=s.length/3,a=new Float32Array(s.length),c=n?new Float32Array(s.length):null,h=[0,0,0,0,0],u=new bt;for(let f=0;f<o;f++){let l=s[f*3],p=s[f*3+1],x=s[f*3+2];ns(t,l,p,x,e,h),a[f*3]=h[0],a[f*3+1]=h[1],a[f*3+2]=h[2],n&&(n(l,p,x,h[0],h[1],h[2],u),u.toArray(c,f*3))}let d=new Ee;return d.setAttribute("position",new Ie(s,3)),d.setAttribute("normal",new Ie(a,3)),c&&d.setAttribute("color",new Ie(c,3)),d.setIndex(new Ie(r,1)),d}var{SS:yd,mixHex:As,ball:Qr,puffField:Ta,stroke:Aa}=Zn,In=1/150,Ye=Math.PI*2,Fe=(i,t,e)=>new C(i,t,e),wd=Fe(0,1,0),Sh=Fe(0,0,1),vh=i=>As(i,"#2A1E2A",.42),S_=new de,is=[0,0,0,0,0];function Kn(i,t,e=wd){let n=t.clone().normalize(),s=new C().crossVectors(e,n);return s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),i.quaternion.setFromRotationMatrix(S_.makeBasis(s,new C().crossVectors(n,s),n)),i}function no(i){let t=i.index.array,e=i.attributes.normal.array;for(let n=0;n<t.length;n+=3){let s=t[n+1];t[n+1]=t[n+2],t[n+2]=s}for(let n=0;n<e.length;n++)e[n]=-e[n];return i}function ri(i,t=0,e=0,n=0){let s=i.attributes.position,r=i.attributes.normal,o=0;for(let a=0;a<s.count;a++)o+=r.getX(a)*(s.getX(a)-t)+r.getY(a)*(s.getY(a)-e)+r.getZ(a)*(s.getZ(a)-n);return o<0?no(i):i}function Es(i,t,e,n,s,r=24){let o=new Le(new pi(new En(e),r,n,8,!1),s);o.castShadow=!0,o.receiveShadow=!1,t.add(o);for(let a of[e[0],e[e.length-1]])i.dot(t,s,a.x,a.y,a.z,n,n,n);return o}function Cs(i,t,e=.004){let n=Math.max(.001,t-2*e),s=new Ii(i,{depth:n,steps:1,curveSegments:10,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3});return s.translate(0,0,-n/2),s}function wh(i,t){let e=new fn,n=i/2,s=t/2;return e.moveTo(0,-s),e.bezierCurveTo(-n*.45,-s*.55,-n,-s*.15,-n,s*.35),e.bezierCurveTo(-n,s*.9,-n*.18,s*1.15,0,s*.52),e.bezierCurveTo(n*.18,s*1.15,n,s*.9,n,s*.35),e.bezierCurveTo(n,-s*.15,n*.45,-s*.55,0,-s),e}function w_(i,t=.42){let e=new fn;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](r*Math.cos(s),r*Math.sin(s))}return e.closePath(),e}function T_(i,t,e){let n=new fn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}function _d(i){let t=new fn;return i.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e,n)),t.closePath(),t}var Ea=i=>{let t=i/2;return[1-6*t*t+4*t*t*t,4*t*(1-t)]},xh=[0,.11,.22,.33,.4,.476,.57,.66,.75,.84,.92,1];function vd(i,t){let[e,n,s]=i.HR,r=i.kit,o=(c,h=new C)=>h.set(c.x/(e*e),c.y/(n*n),c.z/(s*s)).normalize(),a=(c,h)=>{let u=o(c);return{p:c.addScaledVector(u,h),n:u}};return{kit:r,g:t,a:e,b:n,c:s,Q:r.seg,sheet:i.sheet,eyes:i.eyes,nrm:o,toward:(c,h,u,d=0)=>{let f=Fe(c,h,u).normalize();return a(Fe(f.x*e,f.y*n,f.z*s),d)},arcAt:(c,h,u=0)=>{let d=Math.sqrt(1-(h/s)**2);return a(Fe(e*d*Math.sin(c),n*d*Math.cos(c),h),u)},girth:c=>{let h=Math.sqrt(Math.max(.02,1-(c/n)**2));return[e*h,s*h]}}}var eo=(i,t,e,n,s,r)=>Array.from({length:r},(o,a)=>i.arcAt(t+(e-t)*a/(r-1),n,s).p);function hr(i,t,e,n,s,r,o,a={}){let c=t.length-1,h=i.sheet(c,e,(u,d)=>{let f=d*Ye,[l,p]=r(t[Math.round(u*c)],f);return Fe(n*l*Math.sin(f),p,s*l*Math.cos(f))},(u,d,f)=>o(a.hard?Math.floor(u*c+1e-6):t[Math.round(u*c)],d*Ye,f),!0,{hard:!!a.hard});return ri(h,0,a.cy??r(.3,0)[1],0)}function Md(i,t,e,n,s,r,o=72,a={}){let c=[-1,-1,-.72,-.38,0,.38,.72,1,1],h=c.length-1,u=i.sheet(h,o,(d,f)=>{let l=Math.round(d*h),p=c[l],x=l===0||l===h,g=f*Ye,m=t+p*e,[M,S]=i.girth(m),y=x?-.012:n+s*Math.sqrt(1-p*p)+(a.bump?a.bump(g,p):0);return Fe((M+y)*Math.sin(g),m,(S+y)*Math.cos(g))},(d,f,l)=>r(c[Math.min(h,Math.round(d*h))],f*Ye,l,Math.floor(f*o+1e-6)),!0,{hard:!!a.hard});return ri(u,0,t,0)}function jr(i,t,e,n,s,r,o={}){let a=n.length-1,c=[],h=[],u=[],d=.001,f=Fe(0,0,0);for(let p of n){let x=t(p),g=t(Math.min(1,p+d)).sub(t(Math.max(0,p-d))).normalize(),m=new C().crossVectors(g,o.depth||Sh).normalize(),M=new C().crossVectors(m,g).normalize();c.push(x),h.push(m),u.push(M),f.addScaledVector(x,1/n.length)}let l=i.sheet(a,s,(p,x)=>{let g=Math.round(p*a),[m,M]=e(n[g]),S=x*Ye;return c[g].clone().addScaledVector(h[g],m*Math.sin(S)).addScaledVector(u[g],M*Math.cos(S))},(p,x,g)=>r(o.hard?Math.floor(p*a+1e-6):n[Math.round(p*a)],x*Ye,g),!0,{hard:!!o.hard});return ri(l,f.x,f.y,f.z)}var Ca=i=>t=>{let e=1-t,n=e*e*e,s=3*e*e*t,r=3*e*t*t,o=t*t*t;return Fe(n*i[0][0]+s*i[1][0]+r*i[2][0]+o*i[3][0],n*i[0][1]+s*i[1][1]+r*i[2][1]+o*i[3][1],n*i[0][2]+s*i[1][2]+r*i[2][2]+o*i[3][2])};function Mh(i,t,e,n,s,r={}){let o=i.kit,a=r.n||5,c=o.std(n),h=r.long||1,u=e*(r.dist||1.1);for(let d=0;d<a;d++){let f=Math.PI/2+d/a*Ye,l=o.dot(t,c,Math.cos(f)*u,Math.sin(f)*u,0,e,e*h,e*.45);h!==1&&(l.rotation.z=f-Math.PI/2)}o.dot(t,o.plain(s),0,0,e*.3,e*(r.core||.72),e*(r.core||.72),e*.4)}function bh(i,t,e){let n=i.kit,s=6,r=12,o=new bt(e.c),a=e.stripes?e.stripes.map(l=>new bt(l)):null,c=e.fat||1,h=l=>l<=.87?.014+(e.h-.014)*(l/.87):e.h*Math.sqrt(Math.max(0,1-((l-.87)/.13)**2)),u=l=>(.011+.021*Math.sin(Math.PI*Math.min(1,l/.92)**.8))*c,d=(l,p)=>{if(!a)return-Math.cos(l*Math.PI);let x=Math.min(.027/p,.8);return[-1,-(1+x)/2,-x,0,x,(1+x)/2,1][Math.round(l*s)]},f=i.sheet(r,2*s,(l,p)=>{let x=Math.round(p*2*s)%(2*s),g=x>s,m=d((g?2*s-x:x)/s,h(l));return Fe(l*e.len,m*h(l),(g?-1:1)*u(l)*Math.sqrt(Math.max(0,1-m*m)))},(l,p,x)=>{if(!a)return x.copy(o);let g=Math.floor(p*2*s+1e-6)%(2*s);return x.copy(a[Math.floor((g>=s?2*s-1-g:g)/2)])},!0,{hard:!!a});ri(f,e.len*.5,0,0);for(let l of[1,-1]){let p=n.add(t,f,a?n.paint:n.std(e.c));l<0&&(p.rotation.y=Math.PI)}if(n.oval(t,n.std(e.knotC),0,0,.012*c,e.knot,e.knot,e.knot*.8),e.knotDot&&n.dot(t,n.plain(e.knotDot),0,0,.012*c+e.knot*.78,e.knot*.4,e.knot*.4,.005),e.dots)for(let l of[1,-1])for(let[p,x,g]of[[.08,.02,.0133],[.093,-.033,.012]]){let m=p/e.len,M=h(m),S=u(m)*Math.sqrt(Math.max(0,1-(x/M)**2));n.dot(t,n.plain(e.dots),l*p,x,S+.001,g,g,.004)}}function yh(i,t){let e=i.toward(.47,.78,.41,t),n=i.kit.group(i.g,e.p.x,e.p.y,e.p.z);return Kn(n,e.n.clone().multiplyScalar(.55).add(Fe(0,.1,.75))),n}function bd(i,t,e){let{kit:n}=i,s=.19;Es(n,i.g,eo(i,-1.15,1.15,s,.008,30),.0145,n.std(t),40);for(let r of[-1,1]){let o=i.arcAt(r*.494,s,.01),a=n.group(i.g,o.p.x,o.p.y+.094,o.p.z-.012);a.rotation.set(-.14,0,-r*.1),a.userData.pid=5,e==="heart"?n.add(a,Cs(wh(.19,.175),.05,.016),n.std("#F0728E")):n.add(a,Cs(w_(.094),.042,.011),n.std("#FFE08A"))}}var Td={ribbon(i,t){let e=yh(i,.03);e.rotateZ(-.24),bh(i,e,{len:.13,h:.067,c:t.c,dots:t.d,knot:.037,knotC:As(t.c,"#FFFFFF",.25)})},hishi(i){let t=yh(i,.03);t.rotateZ(-.24),bh(i,t,{len:.137,h:.073,c:"#FFFFFF",stripes:["#8CC26A","#FFFFFF","#F497B0"],knot:.037,knotC:"#FFFFFF",knotDot:"#F497B0"})},flowerpin(i){let t=yh(i,.022);Mh(i,t,.04,"#F9C6D3","#E8869E",{long:1.42,dist:1.33,core:.67})},flower(i,t){let e=i.kit,n=.19,s={mix:{petals:["#F7A9C4","#FFFFFF","#C9B6F2","#FFD27A"],center:"#F5C04A",r:.0293},sun:{petals:["#F7C843"],center:"#8B5A2B",r:.032},sakura:{petals:["#F9C6D3","#FBD9E2"],center:"#E8869E",r:.0293}}[t.set]||{petals:["#F7A9C4"],center:"#F5C04A",r:.0293};Es(e,i.g,eo(i,-1.36,1.36,n,.008,28),.009,e.plain("#6FB583"),36);for(let r=-3;r<=3;r++){let o=i.arcAt(r*.4,n,.02),a=e.group(i.g,o.p.x,o.p.y,o.p.z);Kn(a,o.n.clone().add(Fe(0,0,.35))),a.userData.pid=(r+3)%2?5:4,Mh(i,a,s.r*(Math.abs(r)===3?.88:1),s.petals[(r+3)%s.petals.length],s.center)}for(let r=-2.5;r<=2.5;r++){let o=i.arcAt(r*.4,n-.04,.012),a=e.dot(i.g,e.std("#7CC28F"),o.p.x,o.p.y,o.p.z,.034,.017,.012);Kn(a,o.n),a.rotateZ(r>0?-.5:.5)}},heartband(i){bd(i,"#F7A9C4","heart")},starband(i){bd(i,"#7EC4E8","star")},oni(i){let t=i.kit,e=.19,n=new bt("#F5C843"),s=new bt("#C98A2A");Es(t,i.g,eo(i,-1.15,1.15,e,.008,30),.0165,t.std("#E8505A"),40);let r=[0,.1,.21,.29,.39,.49,.57,.68,.8,.9,1];for(let o of[-1,1]){let a=jr(i,u=>Fe(-o*.045*u*u,.245*u,0),u=>{let d=.058*(1-u)**.8;return[d,d*.86]},r,14,(u,d,f)=>f.copy(u===2||u===5?s:n),{hard:!0}),c=i.arcAt(o*.45,e,.004),h=t.group(i.g,c.p.x,c.p.y-.012,c.p.z);h.rotation.x=-.1,h.userData.pid=5,t.add(h,a,t.paint)}},usagi(i){let t=i.kit,e=.19,n=Qr(i.Q(28),i.Q(20));Es(t,i.g,eo(i,-1.08,1.08,e,.008,28),.0165,t.std("#FFFFFF"),36);for(let s of[-1,1]){let r=i.arcAt(s*.28,e,0),o=t.group(i.g,r.p.x,r.p.y-.01,r.p.z-.005);o.rotation.set(-.1,0,-s*.21),o.userData.pid=5,t.add(o,n,t.std("#FFFFFF"),0,.21,0,.078,.213,.036),t.oval(o,t.plain("#F9C6D3"),0,.22,.027,.04,.147,.014)}},tiara(i){let t=i.kit,e=.17,n="#E4E8F2";Es(t,i.g,eo(i,-.92,.92,e,.008,24),.0165,t.std(n),32);let s=i.arcAt(0,e,.006),r=t.group(i.g,0,s.p.y-.014,s.p.z+.004);r.rotation.x=-.12,r.userData.pid=5,t.add(r,Cs(_d([[-.067,0],[.067,0],[.04,.094],[0,.03],[-.04,.094]]),.018,.004),t.std(n));let o=t.add(r,new ha(1,0),t.std("#C9B6F2"),0,.118,.004,.032,.046,.02);o.userData.pid=4;for(let a of[-1,1]){let c=i.arcAt(a*.39,e,.016).p;t.dot(i.g,t.std("#F7A9C4"),c.x,c.y,c.z,.017,.017,.017).userData.pid=5}},hachimaki(i){let{kit:t,a:e,b:n,c:s}=i,r=.173,o=.2326,a=.04,c=new bt("#FFFFFF"),h=new bt("#E0969B"),u=I=>{let T=Math.sin(I),b=Math.cos(I),w=T*T/(e*e)+b*b/(s*s)+o*o*b*b/(n*n),_=2*r*o*b/(n*n),v=r*r/(n*n)-1,A=(-_+Math.sqrt(_*_-4*w*v))/(2*w);return Fe(A*T,r+o*A*b,A*b)},d=[[1,0],[.78,0],[.4,0],[0,0],[-.4,0],[-.78,0],[-1,0],[-1,1],[1,1]],f=d.length,l=new C,p=new C,x=i.sheet(f,72,(I,T)=>{let[b,w]=d[Math.round(I*f)%f],_=u(T*Ye);return i.nrm(_,l),p.copy(wd).addScaledVector(l,-l.y).normalize(),_.addScaledVector(l,w?.004:.02+.006*(1-b*b)).addScaledVector(p,b*a)},(I,T,b)=>{let w=Math.floor(I*f+1e-6);return b.copy(w===0||w===5?h:c)},!0,{loop:!0,hard:!0});t.add(i.g,ri(x,0,r,0),t.paint);let g=u(0),m=i.nrm(g);Kn(t.dot(i.g,t.plain("#E0474C"),g.x+m.x*.0262,g.y+m.y*.0262,g.z+m.z*.0262,.037,.037,.004),m);let M=u(1.85),S=i.nrm(M),y=M.clone().addScaledVector(S,.032);t.oval(i.g,t.std("#FFFFFF"),y.x,y.y,y.z,.03,.03,.026).userData.pid=5;for(let[I,T,b]of[[.22,-.5,.125],[-.38,-.55,.11]]){let w=S.clone().multiplyScalar(.85).add(Fe(0,I,T)).normalize(),_=new C().crossVectors(Sh,w).normalize(),v=new C().crossVectors(w,_).normalize(),A=i.sheet(6,4,(F,D)=>{let U=Math.round(D*4)%4,G=y.clone().addScaledVector(w,F*b);return G.y-=.03*F*F,G.addScaledVector(_,(U===0||U===3?1:-1)*.02).addScaledVector(v,(U<2?1:-1)*.0045)},(F,D,U)=>U.copy(c),!0);t.add(i.g,ri(A,y.x+w.x*b*.5,y.y+w.y*b*.5,y.z+w.z*b*.5),t.cloth).userData.pid=5}},crown(i,t){let e=i.kit,n=e.group(i.g,0,.283,.05),s=.15,r=.05,o=.1,a=.185,c=.16,h=.014,u=5,d=60,f=t.gem==="heart";n.rotation.x=.1;let l=y=>{let I=(y*u%1+1)%1,T=(y%1+1)%1;return o+((T<.1||T>.9?a*1.14:a)-o)*Math.abs(1-2*I)},p=new bt("#F5C843"),x=new bt("#F7D774"),g=new bt("#D9A92F"),m=(y,I,T)=>{let b=y.length-1;return i.sheet(b,d,(w,_)=>{let v=Math.round(w*b),A=y[v](_),F=s+c*Math.max(0,A)+I[v],D=_*Ye;return Fe(F*Math.sin(D),A,F*Math.cos(D))},(w,_,v)=>T(Math.floor(w*b+1e-6),v),!0,{hard:!0})};e.add(n,ri(m([()=>-.03,()=>r,l],[0,0,0],(y,I)=>I.copy(y?p:x)),0,.05,0),e.paint),e.add(n,no(ri(m([l,()=>-.03],[-h,-h],(y,I)=>I.copy(g)),0,.05,0)),e.paint);let M=m([l,l],[0,-h],(y,I)=>I.copy(p));M.attributes.normal.getY(0)<0&&no(M),e.add(n,M,e.paint);for(let y=0;y<u;y++){let I=y/u,T=l(I),b=s+c*T-h/2,w=I*Ye;e.dot(n,e.std(f&&!y?"#F0728E":"#FFFFFF"),b*Math.sin(w),T+.014,b*Math.cos(w),.021,.021,.021).userData.pid=5}let S=y=>s+c*y;if(f){let y=e.add(n,Cs(wh(.086,.08),.022,.007),e.std("#F0728E"),0,.096,S(.096)+.004);y.rotation.x=c,y.userData.pid=5}else{e.dot(n,e.std(t.gem||"#E8505A"),0,.096,S(.096)+.002,.03,.03,.013).userData.pid=5;for(let y of[-1,1]){let I=y*.68;e.dot(n,e.plain("#6FABE3"),S(.025)*Math.sin(I),.025,S(.025)*Math.cos(I),.0165,.0165,.007).rotation.y=I}}},beret(i,t){let e=i.kit,n=e.group(i.g,-.035,.33,.085);n.rotation.set(.14,0,.21),e.add(n,Qr(i.Q(36),i.Q(20),(s,r)=>r<0?1-.3*r*r:1),e.std(t.c),0,0,0,.215,.07,.19),Aa(e,n,[[0,.062,0],[.006,.086,0],[.022,.1,0]],.009,e.plain(vh(t.c)))},beanie(i,t){let e=i.kit,n=new bt(t.c),s=t.s?new bt(t.s):null,r=.2,o=.4,[a,c]=i.girth(r),h=Ta(26,1.7);e.add(i.g,hr(i,xh,48,a+.02,c+.02,f=>{let[l,p]=Ea(f);return[l,r+(o-r)*p]},(f,l,p)=>p.copy(s&&(f===3||f===4||f===7||f===8)?s:n),{hard:!0}),e.paint);let u=new bt(As(t.c,"#2A1E2A",.1)),d=new bt(As(As(t.c,"#2A1E2A",.1),vh(t.c),.35));e.add(i.g,Md(i,.197,.044,.02,.02,(f,l,p,x)=>p.copy(x%6===0?d:u),144,{hard:!0}),e.paint).userData.pid=5,e.add(i.g,Qr(i.Q(24),i.Q(16),(f,l,p)=>1+.16*(h(f,l,p)-.8)),e.std(t.s||t.c),0,o+.046,0,.067).userData.pid=5},straw(i,t,e){e.hideEars=!0;let n=i.kit,s=n.group(i.g,0,.272,.02),r=.2,o=.46,a=.93,c=[0,.3,.6,.85,1],h=new bt("#F2D488");s.rotation.x=.09;let u=l=>l>.23?-.045*((l-.23)/.23)**1.6:0,d=i.sheet(10,64,(l,p)=>{let x=Math.round(l*10)%10,g=x>=5,m=r+(o-r)*c[g?9-x:x],M=p*Ye;return Fe(m*Math.sin(M),u(m)-(g?.016:0),m*a*Math.cos(M))},(l,p,x)=>x.copy(h),!0,{loop:!0});d.attributes.normal.getY(64)<0&&no(d),n.add(s,d,n.paint),n.add(s,hr(i,xh,44,.232,.216,l=>{let[p,x]=Ea(l);return[p,.178*x]},(l,p,x)=>x.set("#EBC774")),n.paint).userData.pid=5;let f=new bt("#D9534F");n.add(s,hr(i,[0,.5,1],44,.24,.224,l=>l<.75?[1,.004+.1*l]:[.955,.056],(l,p,x)=>x.copy(f),{cy:.03}),n.paint),n.oval(s,n.std("#D9534F"),0,.03,-.232,.024,.022,.018);for(let l of[-1,1])n.oval(s,n.std("#D9534F"),l*.034,.004,-.3,.017,.006,.056).rotation.set(-.1,l*.5,0)},pumpkin(i){let t=i.kit,e=.17,n=.115,s=.16,r=t.group(i.g,0,.385,.045),o=t.plain("#5A3A24"),a=new bt("#F0A04B"),c=new bt("#C97A30");r.rotation.x=.08;let h=(f,l)=>Math.cos(12*Math.atan2(f,l));t.add(r,Qr(i.Q(48),i.Q(28),(f,l,p)=>1+.035*h(f,p)*Math.sqrt(Math.max(0,1-l*l)),(f,l,p,x)=>x.copy(a).lerp(c,.75*yd(-h(f,p),.5,.95)*(1-l*l*l*l))),t.paint,0,0,0,e,n,s);let u=(f,l,p)=>{let x=s*Math.sqrt(Math.max(0,1-(f/e)**2-(l/n)**2)),g=Fe(f/(e*e),l/(n*n),x/(s*s)).normalize();return{p:Fe(f,l,x).addScaledVector(g,p),n:g}};for(let f of[-1,1]){let l=u(f*.047,.016,.006),p=t.add(r,Cs(_d([[-.034,-.016],[.034,-.016],[0,.026]]),.006,0),o,l.p.x,l.p.y,l.p.z);Kn(p,l.n)}Aa(t,r,[-.067,-.036,0,.036,.067].map(f=>u(f,-.062-.022*(1-(f/.067)**2),.007).p.toArray()),.009,o),t.add(r,jr(i,Ca([[0,.1,0],[0,.135,0],[.012,.165,0],[.052,.185,0]]),f=>{let l=.02-.006*f;return[l,l]},[0,.2,.4,.6,.8,1],8,(f,l,p)=>p.set("#5C8A3A")),t.std("#5C8A3A")).userData.pid=5;let d=t.dot(r,t.std("#7CC26A"),.095,.176,0,.046,.007,.024);d.rotation.z=-.2,d.userData.pid=5},santa(i){let t=i.kit,e=.267,n=Ta(60,4.1),s=Ta(22,.6),r=new bt("#FFFFFF"),o=new bt("#E8505A"),[a,c]=i.girth(.29),h=Ca([[0,.29,0],[.02,.5,.005],[.2,.6,-.02],[.3,.465,-.03]]);t.add(i.g,jr(i,h,d=>{let f=1-.87*d**.85;return[(a+.012)*f,(c+.012)*f]},[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],28,(d,f,l)=>l.copy(o)),t.paint),t.add(i.g,Md(i,e,.053,.028,.03,(d,f,l)=>l.copy(r),72,{bump:(d,f)=>{let l=Math.sqrt(1-.36*f*f);return .022*(n(Math.sin(d)*l,.6*f,Math.cos(d)*l)-.8)}}),t.paint).userData.pid=5;let u=h(1);t.add(i.g,Qr(i.Q(24),i.Q(16),(d,f,l)=>1+.15*(s(d,f,l)-.8)),t.std("#FFFFFF"),u.x+.012,u.y-.03,u.z,.062).userData.pid=5},kabuto(i){let t=i.kit,e=.24,n=.41,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new bt("#3E5FA8"),h=new bt("#5B7FC9");t.add(i.g,hr(i,xh,48,o,a,b=>{let[w,_]=Ea(b);return[w,e+(n-e)*_]},(b,w,_)=>_.copy(c)),t.paint);let u=(o+a)/2,d=[.975*u,.045],f=[1.145*u,-.04],l=.0075,p=Math.hypot(f[0]-d[0],f[1]-d[1]),x=(f[0]-d[0])/p,g=(f[1]-d[1])/p,m=-g,M=x,S=[[d[0]+l*m,d[1]+l*M],[f[0]+l*m,f[1]+l*M],[f[0]+l*x,f[1]+l*g],[f[0]-l*m,f[1]-l*M],[d[0]-l*m,d[1]-l*M],[d[0]-l*x,d[1]-l*g]],y=i.sheet(6,48,(b,w)=>{let[_,v]=S[Math.round(b*6)%6],A=_/u,F=w*Ye;return Fe(o*A*Math.sin(F),e+v,a*A*Math.cos(F))},(b,w,_)=>_.copy(h),!0,{loop:!0});t.add(i.g,ri(y,0,e,0),t.paint).userData.pid=5;for(let b of[-1,1]){let w=new fn;w.moveTo(b*16*In,18*In),w.bezierCurveTo(b*24*In,44*In,b*12*In,52*In,b*8*In,52*In),w.bezierCurveTo(b*10*In,40*In,b*8*In,28*In,b*4*In,20*In),w.closePath();let _=t.add(i.g,Cs(w,.014,.004),t.std("#F5C843"),0,.262,.125);_.rotation.x=-.1,_.userData.pid=5}let[I]=Ea(.33),T=a*I;Kn(t.dot(i.g,t.std("#F5C843"),0,.333,T+.004,.04,.04,.012),Fe(0,.35,1)).userData.pid=5},rainhat(i){let t=i.kit,e=.335,n=.3,s=.457,r=[1,.93,.82,.68,.52,.35,.18,0],o=new bt("#7EC4E8"),a=t.plain("#3E7FA8"),c=(u,d)=>Fe(e*u*Math.sin(d),s-.23*u**1.9+.03*Math.sin(4*d)**2*u**4,n*u*Math.cos(d)),h=i.sheet(r.length-1,64,(u,d)=>c(r[Math.round(u*(r.length-1))],d*Ye),(u,d,f)=>f.copy(o),!0);t.add(i.g,ri(h,0,.28,0),t.cloth);for(let u=0;u<8;u++)Aa(t,i.g,[.04,.25,.5,.75,1].map(d=>{let f=c(d,u*Ye/8);return f.y+=.003,f.toArray()}),.0055,a);Aa(t,i.g,[[0,s-.005,0],[0,s+.05,0]],.011,a),t.dot(i.g,a,0,s+.05,0,.011,.011,.011)},acorn(i){let t=i.kit,e=t.group(i.g,0,0,0),n=.275,s=.48,[r,o]=i.girth(n),a=Ta(70,3.3),c=new bt("#9A6A43"),h=new bt("#C99466");e.rotation.set(.1,0,.14);let u=p=>{let x=1-p;return[(120-(82*x*x*x+240*x*x*p+294*x*p*p+120*p*p*p))/38,(84*x*x*p+114*x*p*p+38*p*p*p)/38]},d=(p,x,g)=>{let m=Math.hypot(p,x*.9)||1;return a(p*Math.sin(g)/m,x*.9/m,p*Math.cos(g)/m)},f=Array.from({length:19},(p,x)=>x/18);t.add(e,hr(i,f,56,r+.024,o+.024,(p,x)=>{let[g,m]=u(p),M=1+.045*(d(g,m,x)-.8)*Math.min(1,p*6);return[g*M,n+(s-n)*m*M-.03*Math.sin(4*x)**2*(1-p)**4]},(p,x,g)=>{let[m,M]=u(p);return g.copy(c).lerp(h,.85*(1-yd(d(m,M,x),.6,.78)))}),t.paint),t.add(e,jr(i,Ca([[0,s-.012,0],[.002,s+.03,0],[.012,s+.06,0],[.04,s+.082,0]]),p=>{let x=.019-.003*p;return[x,x]},[0,.25,.5,.75,1],8,(p,x,g)=>g.set("#8B5A3C")),t.std("#8B5A3C")).userData.pid=5;let l=t.dot(e,t.std("#8B5A3C"),.04,s+.082,0,.016,.016,.016);l.userData.pid=5},mikanhat(i){let t=i.kit,e=.265,n=.445,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new bt("#F5A031"),h=f=>{let l=f*Math.PI/2,p=Math.cos(l);return[p,e+(n-e)*(Math.sin(l)**.85-.07*Math.exp(-((p/.16)**2)))]};t.add(i.g,hr(i,Array.from({length:13},(f,l)=>l/12),48,o,a,h,(f,l,p)=>p.copy(c)),t.paint);for(let f=0;f<14;f++){let l=.12+.7*(f+.5)/14,p=f*2.39996,[x,g]=h(l),m=Fe(o*x*Math.sin(p),g,a*x*Math.cos(p)),M=Fe(m.x/(o*o),(m.y-e)/(n-e)**2,m.z/(a*a)).normalize();Kn(t.dot(i.g,t.plain("#F7BE5E"),m.x+M.x*.002,m.y+M.y*.002,m.z+M.z*.002,.011,.011,.003),M)}let u=h(1)[1];t.add(i.g,jr(i,Ca([[0,u-.008,0],[0,u+.02,0],[.008,u+.04,0],[.03,u+.052,0]]),f=>[.014,.014],[0,.25,.5,.75,1],8,(f,l,p)=>p.set("#5C7A2E")),t.std("#5C7A2E")).userData.pid=5;let d=t.dot(i.g,t.std("#6DB35A"),.1,u+.06,0,.07,.007,.033);d.rotation.z=.16,d.userData.pid=5}};function Sd(i,t,e){let n=i.kit,s=n.std(t.c),r=e==="round"?.087:e==="heart"?.088:.1,o=[],a=[];i.eyes.forEach((h,u)=>{let d=u?1:-1,f=Sh.clone().applyQuaternion(h.quaternion),l=n.group(i.g,0,0,0);if(l.position.copy(h.position).addScaledVector(f,.05),l.quaternion.copy(h.quaternion),e==="round")n.add(l,new Sn(r,.0105,8,32),s),n.add(l,new Wn(r-.006,24),n.flat("#ffffff",.2));else{n.add(l,Cs(e==="heart"?wh(.185,.165):T_(.2,.147,.062),.014,.004),s);let x=n.dot(l,n.flat("#ffffff",.7),-.037,.043,.009,.02,.006,.003);x.rotation.z=.54}let p=(x,g)=>l.position.clone().add(Fe(x,g,0).applyQuaternion(l.quaternion));o.push(p(-d*r*.93,.03)),a.push(p(d*r*.98,.02)),Es(n,i.g,[a[u],i.toward(d*.9,.12,.42,.02).p,i.toward(d,.14,.1,.014).p,i.toward(d*.98,.16,-.22,.014).p],.0095,s,20)});let c=o[0].clone().add(o[1]).multiplyScalar(.5);c.y+=.028,c.z+=.012,Es(n,i.g,[o[0],c,o[1]],.0095,s,12)}var Ad={glasses(i,t){Sd(i,t,"round")},shades(i,t){Sd(i,t,t.heart?"heart":"rect")}};function A_(i,t){return{kit:i.kit,g:t,Q:i.kit.seg,sheet:i.sheet,ringPt:i.ringPt,ringOut:i.ringOut,ringTan:i.ringTan,RU:i.RU,RING:i.RING,mane:i.maneSmooth,hang:!!i.hang}}function to(i,t,e,n=6){for(let s=0;s<n;s++){let r=i.mane(t.x,t.y,t.z)-e;if(r>=0)break;ns(i.mane,t.x,t.y,t.z,.008,is),t.x-=is[0]*r,t.y-=is[1]*r,t.z-=is[2]*r}return t}var E_=(i,t)=>(ns(i.mane,t.x,t.y,t.z,.02,is),Fe(is[0],is[1],is[2]));function _h(i,t,e,n={}){let s=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],r=s.length,o=new C,a=new C,c=i.sheet(r,n.cols||96,(h,u)=>{let[d,f]=s[Math.round(h*r)%r],l=u*Ye,p=(f?-.014:.011+.005*(1-d*d))-.1*d*t;return i.ringPt(l,a).addScaledVector(i.ringOut(l,o),p).addScaledVector(i.RU,d*t).clone()},(h,u,d)=>{let[f,l]=s[Math.round(h*r)%r];return e(u*Ye,f,l,d)},!0,{loop:!0});return i.kit.add(i.g,c,i.kit.cloth)}var Ed={bandana(i,t,e){let n=i.kit,s=new bt(t.c),r=.78,o=.27,a=16,c=10;_h(i,.022,(S,y,I,T)=>T.copy(s).multiplyScalar(Math.abs(y)>.9?.88:1));let h=i.hang?i.ringPt(.47):null,u=h?n.group(i.g,0,h.y,h.z,"wear-hang"):i.g,d=h?h.y:0,f=h?h.z:0;h&&(e.pivots.push(u),e.hang.push(u));let l=(S,y)=>{let I=i.ringOut(S),T=i.ringPt(S).addScaledVector(I,.02).addScaledVector(i.RU,-.012),b=Fe(0,-1,0).addScaledVector(I,.35).normalize(),w=[];for(let _=0;_<=c;_++)_&&(T.addScaledVector(b,y/c),b.lerp(Fe(0,-1,0),.25).normalize()),to(i,T,.024),w.push({p:T.clone(),n:E_(i,T)});return w},p=Array.from({length:a+1},(S,y)=>{let I=y/a*2-1;return l(I*r,Math.max(.004,o*(1-Math.abs(I)**1.15)))}),x=i.sheet(c,2*a,(S,y)=>{let I=Math.round(y*2*a)%(2*a),T=I>a,b=p[T?2*a-I:I][Math.round(S*c)],w=b.p.clone().addScaledVector(b.n,T?-.007:.007);return h&&(w.y-=d,w.z-=f),w},(S,y,I)=>I.copy(s).multiplyScalar(S>.93?.88:1),!0),g=(c>>1)*2*a+a/2,m=p[a/2][c>>1].n,M=x.attributes.normal;if(M.getX(g)*m.x+M.getY(g)*m.y+M.getZ(g)*m.z<0&&no(x),n.add(u,x,n.cloth),t.d)for(let[S,y]of[[-.47,.035],[0,.06],[.47,.035],[0,.153]]){let I=l(S*r,y),T=I[c];Kn(n.dot(u,n.plain(t.d),T.p.x+T.n.x*.0085,T.p.y+T.n.y*.0085-d,T.p.z+T.n.z*.0085-f,.016,.016,.003),T.n)}},bell(i,t){let e=i.kit,n=t.c==="rainbow",s=new bt(n?"#FFFFFF":t.c),r=["#F27B7B","#F5C562","#8CC26A","#6FABE3","#B8A6EC"].map(u=>new bt(u));_h(i,.027,(u,d,f,l)=>{if(n){let p=(Math.sin(u)+1)/2*(r.length-1),x=Math.min(r.length-2,Math.floor(p));l.copy(r[x]).lerp(r[x+1],p-x)}else l.copy(s);(Math.abs(d)>.9||f)&&l.multiplyScalar(.84)});for(let u=0;u<8;u++){let d=(u+.5)/8*Ye,f=i.ringOut(d),l=i.ringPt(d).addScaledVector(f,.0175),p=e.dot(i.g,e.flat("#ffffff",.7),l.x,l.y,l.z,.012,.0035,.002);Kn(p,f,i.RU)}let o=i.ringOut(0),a=to(i,i.ringPt(0).addScaledVector(o,.045).addScaledVector(i.RU,-.064),.03),c=e.group(i.g,a.x,a.y,a.z),h=e.plain(vh(t.b));Kn(c,o.clone().add(Fe(0,.2,0))),c.userData.pid=7,e.oval(c,e.std(t.b),0,0,0,.056,.056,.056),e.oval(c,h,0,-.012,.05,.032,.0045,.012),e.oval(c,h,0,-.03,.044,.0065,.014,.009),e.dot(c,e.flat("#ffffff",.75),-.02,.022,.047,.012,.012,.005)},bowtie(i,t){let e=i.kit,n=new bt(As(t.c,"#2A1E2A",.12)),s=i.ringOut(0),r=to(i,i.ringPt(0).addScaledVector(s,.04),.02),o=e.group(i.g,r.x,r.y,r.z);_h(i,.018,(a,c,h,u)=>u.copy(n)),Kn(o,s.clone().add(Fe(0,.25,0))),o.userData.pid=7,bh(i,o,{len:.14,h:.067,c:t.c,knot:.04,knotC:As(t.c,"#FFFFFF",.18),fat:1.1})},pearls(i){let t=i.kit,e=30,n=t.std("#FBF7F2");for(let r=0;r<e;r++){let o=(r+.5)/e*Ye,a=Math.max(0,Math.cos(o)),c=i.ringPt(o).addScaledVector(i.ringOut(o),.028).addScaledVector(i.RU,-.03*a*a);t.oval(i.g,n,c.x,c.y,c.z,.029,.029,.029)}let s=to(i,i.ringPt(0).addScaledVector(i.ringOut(0),.04).addScaledVector(i.RU,-.082),.022);t.oval(i.g,t.std("#F7C9D6"),s.x,s.y,s.z,.035,.035,.035).userData.pid=7},lei(i){let t=i.kit,e=["#F7A9C4","#FFD27A","#FFFFFF","#C9B6F2","#F28C8C"],n=15;for(let s=0;s<n;s++){let r=s/n*Ye,o=i.ringOut(r),a=i.ringPt(r).addScaledVector(o,.04).addScaledVector(i.RU,-.012),c=t.group(i.g,a.x,a.y,a.z);Kn(c,o.clone().addScaledVector(i.RU,.45)),c.userData.pid=s%2?7:4,Mh(i,c,.028,e[s%e.length],"#F5C04A")}},ukiwa(i){let t=i.kit,e=.068,n=96,s=12,r=new bt("#F27B7B"),o=new bt("#FFFFFF"),a=[],c=[];for(let u=0;u<n;u++){let d=u/n*Ye,f=i.ringOut(d);a.push(to(i,i.ringPt(d).addScaledVector(f,.05).addScaledVector(i.RU,-.012),.034)),c.push(f)}let h=i.sheet(s,n,(u,d)=>{let f=Math.round(d*n)%n,l=u*Ye;return a[f].clone().addScaledVector(c[f],e*Math.cos(l)).addScaledVector(i.RU,e*Math.sin(l))},(u,d,f)=>f.copy(Math.floor((d*Ye+Math.PI/6)/(Math.PI/3))%2?r:o),!0,{loop:!0,hard:!0});t.add(i.g,ri(h,i.RING.c[0],i.RING.c[1],i.RING.c[2]),t.paint)}},Nv={head:Object.keys(Td),face:Object.keys(Ad),neck:Object.keys(Ed)};function Cd(i,t){let e={pivots:[],hang:[],hideEars:!1};if(!t)return e;let n=(s,r,o,a,c,h)=>{if(!r||typeof r.kind!="string"||!Object.prototype.hasOwnProperty.call(s,r.kind))return;let u=i.kit.group(o,0,0,0,a),d=e.hideEars,f=e.pivots.length,l=e.hang.length;u.userData.pid=c;try{s[r.kind](h(i,u),r.p&&typeof r.p=="object"?r.p:{},e),e.pivots.push(u)}catch{e.hideEars=d,e.pivots.length=f,e.hang.length=l,u.traverse(x=>{x.geometry&&x.geometry.dispose()}),o.remove(u)}};return n(Td,t.head,i.head,"wear-head",4,vd),n(Ad,t.face,i.head,"wear-face",7,vd),n(Ed,t.neck,i.neckG,"wear-neck",4,A_),e}var{SS:io,clamp:Eh,puffField:Ra,fleeceField:Rd}=Zn,ss=.056,fr={torso:.016,mane:.0215,tail:.02},yn={head:1,earL:2,earR:3,band:4,mane:5,torso:6,tail:7,knot:2,endA:3,endB:7},ur=.07,Ch=i=>!!i&&i.species==="dog"&&i.breedId==="pomeranian",Id=i=>Ch(i)&&(i.ear!=="small"||i.coat!=="fluffy"||i.tail!=="plume"||i.legs!=="normal")?Object.assign({},i,{ear:"small",coat:"fluffy",tail:"plume",legs:"normal"}):i,Th=i=>new C(i[0],i[1],i[2]),Pi=new C,so=new C;function Rh(i,t,e,n,s,r){Pi.subVectors(t,i);let o=Pi.length()||1e-6;Pi.multiplyScalar(1/o);let a=Eh(o,Math.abs(e-n)+.012,(e+n)*.992),c=Eh((e*e+a*a-n*n)/(2*e*a),-1,1),h=Math.sqrt(1-c*c);return so.copy(s).addScaledVector(Pi,-s.dot(Pi)),so.lengthSq()<1e-8&&so.set(0,0,1).addScaledVector(Pi,-Pi.z),so.normalize(),r.copy(i).addScaledVector(Pi,e*c).addScaledVector(so,e*h),t.copy(i).addScaledVector(Pi,a),r}function Ah(i,t,e){let n=t[0]-i[0],s=t[1]-i[1],r=t[2]-i[2],o=Math.hypot(n,r),a=Math.sqrt(Math.max(0,e*e-s*s));if(o<=a)return t;let c=a/(o||1);return[i[0]+n*c,t[1],i[2]+r*c]}function Ih(i){let t=i.species==="cat",e=i.legs==="short",n=i.coat,s=n==="smooth"?"none":i.ear==="small"&&n!=="curly"?"big":"mid",r=e?-.03:ur,o=t?[.41,.335,.35]:[.4,.34,.355],a=[0,.835+r,.31],c=t?.92:1,h=t?.92:1,u=(t?.95:1)*(e?1.1:1),d=t?.9:1,f=t?.92:1,l=[.285*c,.245*h,.385*u],p=l[2]-.385,x=-2*p,g=[0,.385+r,-.05-p],m=new C(0,.33+r,.19),M=new C(0,.4+r,-.03-p),S=[.115*c,.15,.145],y=[0,.405+r,.09],I=[s==="big"?.4*c:l[0]+(s==="mid"?.05:.012),.24*h,.25],T=e?[.135,.113,.142,.12]:[.19,.16,.2,.17],b=e?.71:1,w=[0,1,2,3].map(W=>{let z=W%2?-1:1,H=W>=2,B=H?{j0:[z*.15*c,.33+r,-.24+x],foot:[z*.14*c,ss,-.25+x],a:T[2],b:T[3],r:[.1*d,.072*d,.054*d],pole:[0,0,-1],pawR:[.074*f,.047*f,.086*f]}:{j0:[z*.125*c,.33+r,.19],foot:[z*.12*c,ss,.205],a:T[0],b:T[1],r:[.088*d,.068*d,.054*d],pole:[0,0,1],pawR:[.078*f,.048*f,.09*f]},Y=new C,nt=Th(B.foot);return Rh(Th(B.j0),nt,B.a,B.b,Th(B.pole),Y),B.j1=Y.toArray(),B.j2=nt.toArray(),B.paw=[B.j2[0],B.pawR[1],B.j2[2]+.03],B.s=z,B.hind=H,B.hn=H?[z*.18*c,.3+r,-.215+x]:null,B}),_=(W,z,H)=>{let B=si(W-g[0],z-g[1],H-g[2],l[0],l[1],l[2]);if(H>-.2&&(B=xn(B,si(W-y[0],z-y[1],H-y[2],I[0],I[1],I[2]),.07)),H<.05)for(let Y of w)Y.hn&&(B=xn(B,si(W-Y.hn[0],z-Y.hn[1],H-Y.hn[2],S[0],S[1],S[2]),.06));return B},v=(W,z,H,B,Y)=>(Y[0]=gh(z,H,B,W.j0,W.j1,W.r[0],W.r[1]),Y[1]=gh(z,H,B,W.j1,W.j2,W.r[1],W.r[2]),Y[2]=si(z-W.paw[0],H-W.paw[1],B-W.paw[2],W.pawR[0],W.pawR[1],W.pawR[2]),Y),A=[0,0,0],F=.52+r,D=(W,z,H,B)=>H>F||z>0!=W.s>0&&Math.abs(z)>.12||Math.abs(B-W.j0[2])>.34?1:(v(W,z,H,B,A),xn(xn(A[0],A[1],.02),A[2],.03)),U=(W,z,H)=>{let B=_(W,z,H);for(let Y of w)B=xn(B,D(Y,W,z,H),.05);return B},G=n==="fluffy"?Ra(44,.4):n==="long"?Ra(30,1.1):null,P=n==="fluffy"?.062:.046,O=n==="curly"?Rd(!1):null,k=(W,z,H)=>{let B=_(W,z,H),Y=1,nt=B;for(let ve of w){let Me=D(ve,W,z,H);Me<Y&&(Y=Me),nt=xn(nt,Me,.05)}if(!G&&!O||nt>.09||nt<-.09)return nt;let ft=io(Y-B,-.01,.05);if(ft<=0)return nt;let St=(W-g[0])/l[0],Rt=(z-g[1])/l[1],Ht=(H-g[2])/l[2],$t=Math.sqrt(St*St+Rt*Rt+Ht*Ht)||1;if(O)return nt-.3*ft*(O(St/$t,Rt/$t,Ht/$t).r-1);let Se=P*ft*(1-.55*io(-Rt/$t,.3,.8));return nt-Se*(G(St/$t,Rt/$t,Ht/$t)-.8)},J=O?(W,z,H)=>{let B=(W-g[0])/l[0],Y=(z-g[1])/l[1],nt=(H-g[2])/l[2],ft=Math.sqrt(B*B+Y*Y+nt*nt)||1;return O(B/ft,Y/ft,nt/ft).v}:null,X=s==="big"?{c:[0,.56+r,.24],a:.325,b:.285,tau:.27}:s==="mid"?{c:[0,.56+r,.24],a:.279,b:.25,tau:.27}:{c:[0,.635+r,.175],a:.24,b:.2,tau:.478},ct=W=>{let z={c:W.c,a:W.a,b:W.b,hb:.048,U:[0,Math.cos(W.tau),Math.sin(W.tau)],F:[0,-Math.sin(W.tau),Math.cos(W.tau)]};return{RING:z,RU:new C(...z.U),ringPt:(H,B=new C)=>{let Y=z.b*Math.cos(H);return B.set(z.a*Math.sin(H),z.c[1]+Y*z.F[1],z.c[2]+Y*z.F[2])},ringOut:(H,B=new C)=>{let Y=z.b*Math.sin(H),nt=z.a*Math.cos(H),ft=Math.hypot(Y,nt);return B.set(Y/ft,nt/ft*z.F[1],nt/ft*z.F[2])},ringTan:(H,B=new C)=>{let Y=z.a*Math.cos(H),nt=-z.b*Math.sin(H),ft=Math.hypot(Y,nt);return B.set(Y/ft,nt/ft*z.F[1],nt/ft*z.F[2])}}},At=ct(X),{RING:mt,ringPt:Z,ringOut:lt,ringTan:vt,RU:pt}=At,zt=s!=="none"?At:ct(t?{c:[0,.54+r,.15],a:.24,b:.24,tau:.45}:{c:[0,.55+r,.16],a:.25,b:.24,tau:.5}),Nt=s==="big"?{rx:.318,rz:.295,cz:.155,cy:.435,dy:.115,d2:.035,bk:.03,tr:.097,t2:.004,st:1.3,sb:.65,amp:.085}:s==="mid"?{rx:.272,rz:.262,cz:.16,cy:.45,dy:.1,d2:.03,bk:.03,tr:.08,t2:.003,st:1.3,sb:.5,amp:.065}:null,Xt={kf:1.8,ks:2.4,kb:1.9,lf:.26,ls:.26,lb:.65,inq:.92,thin:.06},jt=(W,z,H)=>((W-a[0])/o[0])**2+((z-a[1])/o[1])**2+((H-a[2])/o[2])**2,ht=[0,mt.c[1]+mt.U[1]*.07,mt.c[2]+mt.U[2]*.07],Mt=[];if(Nt)for(let W=0,z=32;W<z;W++){let H=W/z*Math.PI*2,B=io(-Math.cos(H),.15,.95),Y=Math.max(0,Math.cos(H))**2,nt=Math.max(0,-Math.cos(H))**2,ft=Math.sin(H)**2,St=Xt.lf*Y+Xt.ls*ft+Xt.lb*nt,Rt=Math.hypot(Nt.rx*Math.sin(H),Nt.rz*Math.cos(H)),Ht=Nt.rx*Math.sin(H),$t=Nt.cy+r-Nt.dy*Math.cos(H)+Nt.d2*Math.cos(2*H)-Nt.bk*B,Se=Nt.cz+Nt.rz*Math.cos(H),ve=Nt.tr-Nt.t2*Math.cos(2*H),Me=1+(Xt.kf-1)*Y+(Xt.ks-1)*ft+(Xt.kb-1)*nt,ze=St*Nt.rx*Math.sin(H)/Rt,ae=St*Nt.rz*Math.cos(H)/Rt,ot=ve*Me,Lt=ot*ot/(ot+.06),Jt=Ht-ze*Lt,wt=$t+ot,ee=Se-ae*Lt;if(jt(Jt,wt,ee)>Xt.inq){let Kt=0,ne=1;for(let K=0;K<24;K++){let et=(Kt+ne)/2;jt(Jt+(ht[0]-Jt)*et,wt+(ht[1]-wt)*et,ee+(ht[2]-ee)*et)>Xt.inq?Kt=et:ne=et}let en=Jt+(ht[0]-Jt)*ne,oe=wt+(ht[1]-wt)*ne,R=ee+(ht[2]-ee)*ne;oe-$t>ve*.8&&(ot=oe-$t,Me=ot/ve,Lt=ot*ot/(ot+.06),ze=(Ht-en)/Lt,ae=(Se-R)/Lt)}Mt.push([Ht,$t,Se,ve,Nt.st+Nt.sb*B,Me,ze,ae])}function N(W,z,H,B){let Y=Mt.length,nt=Math.round(Math.atan2(W/Nt.rx,(H-Nt.cz)/Nt.rz)/(Math.PI*2)*Y),ft=1e9;for(let St=nt-3;St<nt+3;St++){let Rt=Mt[(St%Y+Y)%Y],Ht=Mt[((St+1)%Y+Y)%Y],$t=Ht[0]-Rt[0],Se=Ht[1]-Rt[1],ve=Ht[2]-Rt[2],Me=W-Rt[0],ze=z-Rt[1],ae=H-Rt[2],ot=Eh((Me*$t+ze*Se+ae*ve)/($t*$t+Se*Se+ve*ve),0,1),Lt=ze-Se*ot;Lt<0&&(Lt/=Rt[4]+(Ht[4]-Rt[4])*ot);let Jt=Me-$t*ot,wt=ae-ve*ot;if(B&&Lt>0){let Kt=Lt*Lt/(Lt+.06);Jt+=(Rt[6]+(Ht[6]-Rt[6])*ot)*Kt,wt+=(Rt[7]+(Ht[7]-Rt[7])*ot)*Kt,Lt/=Rt[5]+(Ht[5]-Rt[5])*ot}let ee=Math.sqrt(Jt*Jt+Lt*Lt+wt*wt)-(Rt[3]+(Ht[3]-Rt[3])*ot);ee<ft&&(ft=ee)}return ft}let Ot=.03,ut=.1;function Tt(W,z,H,B){let Y=z-mt.c[1],nt=H-mt.c[2],ft=Y*mt.U[1]+nt*mt.U[2],St=Y*mt.F[1]+nt*mt.F[2],Rt=mt.a-.037-(B||0),Ht=mt.b-.037-(B||0),$t=W/Rt,Se=St/Ht,ve=Math.sqrt($t*$t+Se*Se),Me=Math.sqrt($t*$t/(Rt*Rt)+Se*Se/(Ht*Ht))||1e-6,ze=ve*(ve-1)/Me,ae=Math.abs(ft+Ot)-ut,ot=Math.max(ze,0),Lt=Math.max(ae,0);return Math.min(Math.max(ze,ae),0)+Math.sqrt(ot*ot+Lt*Lt)-.02}let Et=Nt?(W,z,H)=>xn(N(W,z,H),Tt(W,z,H),.05):Tt,Zt=Nt?Ra(n==="long"?34:46,.9):null,Ft=Nt&&n==="curly"?Rd(!1):null,L=(W,z,H)=>{let B=z-mt.c[1],Y=H-mt.c[2],nt=B*mt.U[1]+Y*mt.U[2],ft=B*mt.F[1]+Y*mt.F[2],St=Math.atan2(W/mt.a,ft/mt.b),Rt=W-mt.a*Math.sin(St),Ht=ft-mt.b*Math.cos(St);return Math.sqrt(Rt*Rt+nt*nt+Ht*Ht)},E=(W,z,H,B)=>{let Y=W/.45,nt=(z-.45-r)/.3,ft=(H-.15)/.4,St=Math.sqrt(Y*Y+nt*nt+ft*ft)||1;return B[0]=Y/St,B[1]=nt/St,B[2]=ft/St,B},Q=[0,0,0],rt=Nt?(W,z,H)=>{let B=Et(W,z,H);if(B>.09||B<-.09)return B;let Y=io(L(W,z,H),.06,.125);return Y<=0?B:(E(W,z,H,Q),Ft?B-.3*Y*(Ft(Q[0],Q[1],Q[2]).r-1):B-Nt.amp*Y*(Zt(Q[0],Q[1],Q[2])-.8))}:Tt,j=Nt?(W,z,H)=>xn(N(W,z,H,!0),Tt(W,z,H,Xt.thin),.05):null,q=Nt?(W,z,H)=>{let B=N(W,z,H,!0);return B<.09&&B>-.09&&(E(W,z,H,Q),B-=Ft?.3*(Ft(Q[0],Q[1],Q[2]).r-1):Nt.amp*(Zt(Q[0],Q[1],Q[2])-.8)),xn(B,Tt(W,z,H,Xt.thin),.05)}:null,it=Ft?(W,z,H)=>(E(W,z,H,Q),Ft(Q[0],Q[1],Q[2]).v):null,st=Nt?Et:(W,z,H)=>xn(Tt(W,z,H),_(W,z,H),.03),dt=[0,.47+ur,-.4],_t=[0,.47+r,-.4+x],at=(W,z,H)=>(z-=ur,xn(xn(si(W,z-.52,H+.42,.085,.1,.085),si(W,z-.64,H+.4,.165,.16,.16),.08),si(W,z-.72,H+.3,.15,.13,.15),.08)),xt=Ra(24,5.2),gt=(W,z,H)=>{let B=at(W,z,H);if(B>.08||B<-.08)return B;let Y=W/.2,nt=(z-ur-.64)/.22,ft=(H+.37)/.22,St=Math.sqrt(Y*Y+nt*nt+ft*ft)||1;return B-.07*io(z-ur,.5,.58)*(xt(Y/St,nt/St,ft/St)-.8)},Dt=.13+r+(.245-l[1]),yt=(W,z)=>W+(z-W)*b,Pt=(T[0]+T[1])*.992,qt=(T[2]+T[3])*.992,te=w.map(W=>{let z=[W.j0[0],W.j0[1]-Dt,W.j0[2]];return W.hind?Ah(z,[W.s*(.15*c+.11*b),.045,yt(-.24,.07)+x],qt):Ah(z,[W.s*.12*c,.045,yt(.19,.5)],Pt)});return{cat:t,short:e,coat:n,ruff:s,UP:r,HR:o,HEAD:a,BC:g,BR:l,back:p,zb:x,kx:c,kleg:b,S0:m,MID:M,HN_R:S,SH:y,SH_R:I,LEGS:w,RING:mt,RU:pt,WEAR:zt,COL:Nt,TAIL_PIVOT:_t,TAIL_PIVOT0:dt,UP0:ur,coreD:_,legParts:v,legD:D,torsoSmooth:U,torsoPuff:k,coatV:J,ringPt:Z,ringOut:lt,ringTan:vt,collarD:N,plugD:Tt,maneSmooth:Et,manePuff:rt,maneSmoothBare:j,manePuffBare:q,maneV:it,drapeD:st,tailSmooth:at,tailPuff:gt,lieDrop:Dt,LIE_FOOT:te,lenF:Pt,lenH:qt,reach:Ah,fit:a[1]-r+.34+.1,BEG_PAW:s==="big"?[.105*c,yt(.33,.22),yt(.19,.47)]:[.1*c,yt(.33,.13),yt(.19,.29)],BEG_POLE:s==="big"?[.55,-.5,.65]:[.3,.25,1],STRIDE:.33*b,FAR:.14*b,LEAD:.11*b,FMAX:e?4.4:3.6,LIFT:e?.8:1,bowDrop:Math.min(.17,g[1]-l[1]-.04+1e-9),scrBig:e?.7:.5,scrAt:[mt.a+.175,mt.c[1]-.13,mt.c[2]-.16],groomNod:e?.55:.3,groomDip:e?.08:.03,RC:new C(...mt.c),HEAD_RC:new C(a[0]-mt.c[0],a[1]-mt.c[1],a[2]-mt.c[2])}}var{SS:Je,mixHex:Ph,lumHex:Ia,ball:Fh,puffField:Pd,fleeceField:Fd,ell:Fi,seg:C_,stroke:Pa,arc:Fa,faceNormals:Dh}=Zn,Dd=new C(0,0,1);function R_(i,t,e,n,s,r,o,a){let c=new En(i),h=[],u=[],d=[],f=new bt,l=new C,p=new C,x=new C,g=new C;for(let I=0;I<=t;I++){let T=I/t;c.getPointAt(T,g),c.getTangentAt(T,l),p.copy(n).addScaledVector(l,-n.dot(l)).normalize(),x.crossVectors(l,p).normalize();let b=s(T),w=r(T);for(let _=0;_<e;_++){let v=_/e*Math.PI*2,A=o?o(T,v):1,F=Math.cos(v)*b*A,D=Math.sin(v)*w*A;if(h.push(g.x+x.x*F+p.x*D,g.y+x.y*F+p.y*D,g.z+x.z*F+p.z*D),a(T,v,f),u.push(f.r,f.g,f.b),I){let U=(I-1)*e+_,G=(I-1)*e+(_+1)%e,P=U+e,O=G+e;d.push(U,G,P,P,G,O)}}}let m=new Ee;m.setAttribute("position",new ie(h,3)),m.setAttribute("color",new ie(u,3)),m.setIndex(d),m.computeVertexNormals();let M=m.attributes.position,S=m.attributes.normal,y=Math.floor(t/2)*e+Math.floor(e/4);if(c.getPointAt(.5,g),(M.getX(y)-g.x)*S.getX(y)+(M.getY(y)-g.y)*S.getY(y)+(M.getZ(y)-g.z)*S.getZ(y)<0){let I=m.index.array;for(let b=0;b<I.length;b+=3){let w=I[b+1];I[b+1]=I[b+2],I[b+2]=w}let T=S.array;for(let b=0;b<T.length;b++)T[b]=-T[b]}return m}function Ld(i){let{kit:t,root:e,L:n,Z:s,col:r,hex:o,M:a}=i,c=n.colors,h=n.marks||{},u=s.cat,d=s.HR,f=t.seg,l=n.coat,p=l==="fluffy",x=l==="long",g=l==="curly",m=l!=="smooth",M=h.patchL&&c.ear===c.main?h.patchL:c.ear,S=h.patchR&&c.ear===c.main?h.patchR:c.ear,y=j=>u?Ph(j,"#F4AEBB",.7):Ph(j,"#F3C2C9",.55),I=n.face==="mask"?c.face:h.patchL||c.main,T=Ia(I)<.12,b=Ia(h.mask||o.muzzle)<.12?"#F4E6EA":"#3A2A33",w=t.group(e,s.HEAD[0],s.HEAD[1],s.HEAD[2],"head");w.userData.pid=yn.head;let _=t.group(w,0,0,0,"mouth-w"),v=t.group(w,0,0,0,"mouth-o"),A=t.group(w,0,0,0,"blush");v.visible=A.visible=!1;let F=u?.4:.383,D=u?.06:.04,U=(u?{short:109,medium:111,long:113}:{short:112,medium:116,long:119})[n.muzzle]||(u?111:112),G=(100-(U+2))/51,P=u?.6:.58,O=a.spots?[[100,64,4],[140,60,5],[124,72,3.5],[70,94,4],[170,90,4.5]].map(([j,q,it])=>[(j-120)/60,(100-q)/51,it/55]):[],k=u?(100-(U-4))/51:(100-(U+2))/51,J=u?[.63,.63]:[.52,.51],X=(j,q,it,st)=>{let dt=j,_t=q,at=Je(it,-.3,.12);st.copy(r.main),a.patchL&&st.lerp(a.patchL,Fi(dt,_t,-.5,.27,.64,.74,.22)),a.patchR&&st.lerp(a.patchR,Fi(dt,_t,.5,.27,.64,.74,.22));let xt=0;if(n.face==="lower")xt=Math.max(Fi(dt,_t,0,-.59,u?.83:.8,.59,.09),Je(-_t,.78,.92));else if(n.face==="mask"){xt=Math.max(Fi(dt,_t,0,-.39,.97,.67),Fi(dt,_t,-.38,.04,.27,.25),Fi(dt,_t,.38,.04,.27,.25),Je(-_t,.75,.9));let gt=.133-.07*(1.06-_t)/.9;_t>.12&&(xt*=Je(Math.abs(dt),gt-.03,gt+.03))}else if(n.face==="hachiware"){let gt=Math.max(-.25,.71-2.6*Math.abs(dt));xt=1-Je(_t-gt,-.05,.05)}else if(n.face==="blaze"){let gt=_t>.39?.085:.085+(.39-_t)*.62;xt=(1-Je(Math.abs(dt)-gt,-.03,.03))*(1-Je(_t,1,1.1)),xt=Math.max(xt,Je(-_t,.8,.95))}if(xt>0&&st.lerp(r.face,xt*at),a.stripes){let gt=0;for(let[Dt,yt]of[[-.133,.63],[0,.67],[.133,.63]]){let Pt=Dt*(.75+.25*Je(_t,.63,.86));gt=Math.max(gt,1-Je(_t>=yt?Math.abs(dt-Pt):Math.hypot(dt-Dt*.75,_t-yt),.03,.05))}for(let Dt of[[-1,-.04,-.77,-.1],[-.97,-.24,-.77,-.24],[1,-.04,.77,-.1],[.97,-.24,.77,-.24]])gt=Math.max(gt,1-Je(C_(dt,_t,...Dt),.03,.05));it<0&&Math.abs(dt)<.42&&(gt=Math.max(gt,(1-Je(Math.abs(_t+.667+.088*(1-(dt/.367)**2)),.03,.05))*(1-Je(Math.abs(dt),.34,.4))*(1-Je(it,-.4,-.05)))),st.lerp(a.stripes,gt)}if(a.spots){let gt=0;for(let[Dt,yt,Pt]of O)gt=Math.max(gt,Fi(dt,_t,Dt,yt,Pt,Pt*1.15,.3));st.lerp(a.spots,gt)}a.brows&&st.lerp(a.brows,Math.max(Fi(dt,_t,-F,.35,.092,.078,.3),Fi(dt,_t,F,.35,.092,.078,.3))*at),a.mask&&st.lerp(a.mask,.92*(1-Je((dt/J[0])**2+((_t-k)/J[1])**2,.25,1.05))*at)},ct=p||x?Pd(56,2.1):null,At=g?Fd(!1):null,mt=(j,q)=>Je(q,.2,.6)*(1-Je(j,.4,.75)),Z=At?(j,q,it)=>1+(At(j,q,it).r-1)*(1-mt(q,it))*1.1:ct?(j,q,it)=>1+.2*(ct(j,q,it)-.8)*(1-mt(q,it)):null,lt=Fh(f(88),f(64),Z,(j,q,it,st)=>{X(j,q,it,st),At&&st.multiplyScalar(1-(1-At(j,q,it).v)*(1-mt(q,it)))});t.add(w,lt,t.paint,0,0,0,d[0],d[1],d[2]).name="skull";let vt=(j,q,it,st=0)=>{let dt=new C(j,q,it??Math.sqrt(Math.max(0,1-j*j-q*q))).normalize(),_t=new C(dt.x*d[0],dt.y*d[1],dt.z*d[2]),at=new C(_t.x/d[0]**2,_t.y/d[1]**2,_t.z/d[2]**2).normalize();return{p:_t.addScaledVector(at,-st),n:at}},pt=[],zt=u?[.068,.076,.03]:[.06,.07,.03],Nt=Ia(c.eye)>.06,Xt=t.plain(T?"#FFF2EA":"#2E2430");for(let j of[-1,1]){let{p:q,n:it}=vt(j*F,D,null,.012),st=t.group(w,q.x,q.y,q.z);st.quaternion.setFromUnitVectors(Dd,it.clone().add(new C(0,0,.7)).normalize());let dt=t.group(st,0,0,0,"eye-open"),_t=t.group(st,0,0,.012,"eye-happy"),at=t.group(st,0,0,.012,"eye-closed");T&&t.oval(dt,t.plain(Ph(I,"#ffffff",.42)),0,0,-.004,zt[0]*1.24,zt[1]*1.22,zt[2]*.7),t.oval(dt,t.plain(c.eye),0,0,0,...zt),Nt&&t.oval(dt,t.plain("#1E1620"),0,-.002,zt[2]*.72,u?.024:.029,u?.056:.04,.012),t.dot(dt,t.flat("#ffffff"),.022,.028,zt[2]*.92,.021,.021,.01),t.dot(dt,t.flat("#ffffff",.85),-.022,-.03,zt[2]*.85,.01,.01,.006),Fa(t,_t,[[-.06,-.013,0],[-.032,.012,.006],[0,.021,.008],[.032,.012,.006],[.06,-.013,0]],.0125,Xt),Fa(t,at,[[-.06,.002,0],[-.03,-.0175,.006],[0,-.0233,.008],[.03,-.0175,.006],[.06,.002,0]],.0115,Xt),_t.visible=at.visible=!1,st.userData.parts={open:dt,happy:_t,closed:at},pt.push(st)}let jt,ht,Mt=1;if(u){let j=-d[1]*(U-100+6)/51,q=Math.sqrt(1-(j/d[1])**2)*d[2]-.035;for(let xt of[-1,1])Dh(t.oval(w,t.std(o.muzzle),xt*.052,j,q,.068,.055,.06),d,.85);Dh(t.oval(w,t.std(o.muzzle),0,j-.04,q-.01,.05,.035,.045),d,.85);let it=-d[1]*(U-100)/51,st=Math.sqrt(1-(it/d[1])**2)*d[2]+.022,dt=t.add(w,new di(.034,.036,3),t.plain(c.nose),0,it+.004,st);dt.rotation.set(-Math.PI/2+.25,0,Math.PI),dt.scale.set(1,1,.55);let _t=t.plain(b);Pa(t,w,[[0,it-.014,st-.002],[0,it-.03,st+.004]],.006,_t);for(let xt of[-1,1])Fa(t,_,[[0,it-.03,st+.004],[xt*.02,it-.045,st+.006],[xt*.045,it-.033,st+.002]],.006,_t);t.oval(v,t.plain("#7A2F43"),0,it-.05,st-.012,.044,.026,.02),t.oval(v,t.plain("#F38BA0"),0,it-.064,st-.004,.024,.017,.014);let at=Ia(c.main)<.2?t.flat("#ffffff",.65):t.flat("#3C2837",.45);for(let xt of[-1,1])for(let gt of[-1,0,1])Pa(t,w,[[xt*.07,j+gt*.012,q+.04],[xt*.2,j+gt*.03+.006,q+.005],[xt*.3,j+gt*.05,q-.05]],.0035,at);jt=t.oval(w,t.plain("#F38BA0"),0,j-.055,q+.03,.026,.014,.03),ht=[0,it-.04,st+.01],Mt=.6}else{let j={short:.085,medium:.095,long:.145}[n.muzzle]??.085,q={short:[.17,.115,.135],medium:[.18,.125,.16],long:[.185,.13,.21]}[n.muzzle]||[.17,.115,.135],it=-d[1]*({short:.4,medium:.43,long:.46}[n.muzzle]??.4),st=Math.sqrt(1-(it/d[1])**2)*d[2]+j-q[2],dt=Fh(f(32),f(24),null,(Dt,yt,Pt,qt)=>{qt.copy(r.muzzle),a.mask&&qt.lerp(a.mask,.9*Je(Pt,-.4,.35))});Dh(t.add(w,dt,t.paint,0,it,st,...q),d,.85).name="muzzle";let _t=(Dt,yt,Pt)=>[Dt*q[0],it+yt*q[1],st+Math.sqrt(Math.max(0,1-Dt*Dt-yt*yt))*q[2]+Pt],at=_t(0,.5,-.01),xt=n.muzzle==="short"?.9:1;t.add(w,Fh(f(24),f(16),(Dt,yt)=>1+.13*Math.sin(3*Math.atan2(yt,Dt))*(Dt*Dt+yt*yt)),t.plain(c.nose),at[0],at[1]+.003,at[2],.0585*xt,.0445*xt,.042*xt),t.dot(w,t.flat("#ffffff",.6),-.018*xt,at[1]+.017,at[2]+.031,.014,.008,.005);let gt=t.plain(b);Pa(t,w,[_t(0,.18,.002),_t(0,-.08,.002)],.007,gt);for(let Dt of[-1,1])Fa(t,_,[_t(0,-.08,.002),_t(Dt*.2,-.24,.002),_t(Dt*.42,-.06,.002)],.007,gt);{let Dt=[],yt=[];for(let W=0;W<=5;W++)for(let z=0;z<=12;z++){let H=z/12*2-1,B=-.06-.116*(1-H*H),Y=-.06-.52*(1-H*H);if(Dt.push(..._t(.39*H,B+(Y-B)*W/5,.005)),W&&z){let nt=W*13+z,ft=nt-1,St=nt-13,Rt=St-1;yt.push(Rt,ft,St,St,ft,nt)}}let te=new Ee;te.setAttribute("position",new ie(Dt,3)),te.setIndex(yt),te.computeVertexNormals(),t.add(v,te,t.plain("#7A2F43"));let V=_t(0,-.6,0);t.oval(v,t.plain("#F38BA0"),V[0],V[1],V[2],.037,.028,.014)}jt=t.oval(w,t.plain("#F38BA0"),0,it-q[1]*.72,st+q[2]*.62,.042,.022,.05),ht=n.muzzle==="short"||!n.muzzle?[0,-.14,.42]:[0,it-.08*q[1]+.005,st+q[2]+.01]}jt.rotation.x=.45,jt.visible=!1;for(let j of[-1,1]){let q=vt(j*P,G,null,-.003),it=new Ae().setFromUnitVectors(Dd,q.n);t.dot(w,t.flat("#FF9DB2",.45),q.p.x,q.p.y,q.p.z,.0567,.0333,.005).quaternion.copy(it),t.dot(A,t.flat("#FF8FA8",.42),q.p.x+q.n.x*.002,q.p.y+q.n.y*.002,q.p.z+q.n.z*.002,.058,.036,.005).quaternion.copy(it)}let N=t.group(w,0,0,0,"brow-sad");N.visible=!1;for(let j of[-1,1]){let q=[0,.5,1].map(it=>vt(j*(F+.134-.234*it),D+.254+.098*it,null,-.004).p.toArray());Pa(t,N,q,.0095,Xt)}let Ot=[],ut=0,Tt=g?Fd(!0):null,Et=p||x?Pd(16,3.3):null,Zt=[[1,0],[.94,.2],[.74,.45],[.46,.72],[.16,.94],[.01,1]],Ft=u||n.ear==="small"?Zt:[[.67,0],[.97,.17],[1,.32],[.85,.52],[.54,.78],[.15,.96],[.005,1]],L=j=>{for(let q=1;q<Ft.length;q++)if(j<=Ft[q][1]){let it=Ft[q-1],st=Ft[q];return it[0]+(st[0]-it[0])*(j-it[1])/(st[1]-it[1])}return 0},E=(j,q,it)=>{let _t=[],at=[];for(let gt=0;gt<=10;gt++){let Dt=gt/10,yt=.16+.64*Dt,Pt=L(yt)*j,qt=.66*(1-Math.pow(Dt,2.2))*Pt;for(let te=0;te<=8;te++){let V=(te/8*2-1)*qt;if(_t.push(V,yt*q,Math.sqrt(Math.max(0,Pt*Pt-V*V))*it+.004),gt&&te){let W=gt*9+te,z=W-1,H=W-9,B=H-1;at.push(B,H,z,z,H,W)}}}let xt=new Ee;return xt.setAttribute("position",new ie(_t,3)),xt.setIndex(at),xt.computeVertexNormals(),xt},Q=(j,q,it,st,dt=.55,_t="patch")=>{let at=Ft[0][0],xt=[[at*.92,-.6],[at*1.02,-.28],...Ft],gt=t.add(j,new fi(xt.map(([Dt,yt])=>new It(Dt*q,yt*it)),22),t.std(st),0,0,0);gt.scale.z=dt,_t==="oval"?t.oval(j,t.plain(y(st)),0,it*.4,q*dt*.52,q*.5,it*.32,q*.1):_t==="patch"&&t.add(j,E(q,it,dt),t.plain(y(st)))},rt=n.ear;for(let j of[-1,1]){let q=j<0?M:S,it,st,dt=0,_t=0,at=0,xt=!1;if(rt==="pointy"||rt==="big"||rt==="small"){let gt=u?{pointy:[.16,.37,.58,.72,.1,.28],big:[.185,.46,.6,.7,.06,.38],small:[.12,m?.19:.23,.55,.76,.12,.27]}[rt]:{pointy:[.155,.36,.56,.74,.06,.33],big:[.19,.455,.6,.7,.02,.41],small:[.102,.19,.52,.79,.1,.3]}[rt];it=vt(j*gt[2],gt[3],gt[4],rt==="small"&&m?0:.045),st=t.group(w,it.p.x,it.p.y,it.p.z),at=-j*gt[5],_t=j*.28,Q(st,gt[0],gt[1],q,rt==="small"&&!u?.68:.55,rt==="small"&&!u?"oval":"patch"),ut=Math.max(ut,it.p.y+gt[1]*Math.cos(gt[5]))}else if(rt==="semi"){it=vt(j*.6,.72,.04,.04),st=t.group(w,it.p.x,it.p.y,it.p.z),at=-j*.3,_t=j*.2,Q(st,.13,.16,q,.55,null);let gt=t.group(st,0,.13,.01);gt.rotation.x=2.05,t.oval(gt,t.std(q),0,.06,.012,.105,.075,.028)}else if(rt==="fold")it=vt(j*.45,.84,.25,.01),st=t.group(w,it.p.x,it.p.y,it.p.z),dt=1.2,at=-j*.25,t.oval(st,t.std(q),0,.035,0,.1,.065,.035);else{let gt=rt==="long",Dt=gt&&m,yt=vt(j*.8,.58,-.03,-.012).p,Pt=[vt(j*.5,.86,-.05,.012).p,yt.clone(),vt(j,.12,0,-.03).p,new C(j*(d[0]+.042),gt?-.2:-.13,.002),new C(j*(d[0]+(gt?.036:.022)),gt?-.4:-.255,.008)];gt&&Pt.push(new C(j*(d[0]+.016),-.475,.014)),st=t.group(w,yt.x,yt.y,yt.z),xt=!0;for(let Y of Pt)Y.sub(yt);let qt=gt?Dt?.15:.125:.118,te=gt?Dt?.058:.04:.034,V=Y=>Math.pow(Je(Y,0,.34),.7)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Y-.7)/.3),2.2))),W=(Y,nt)=>[Math.cos(nt)*.8,1-2*Y,Math.sin(nt)*.8],z=Tt?(Y,nt)=>{let ft=W(Y,nt),St=Math.hypot(ft[0],ft[1],ft[2]);return 1+1.6*(Tt(ft[0]/St,ft[1]/St,ft[2]/St).r-1)*Je(Y,.1,.3)}:Et&&gt?(Y,nt)=>{let ft=W(Y,nt),St=Math.hypot(ft[0],ft[1],ft[2]);return 1+.5*(Et(ft[0]/St,ft[1]/St,ft[2]/St)-.8)*Je(Y,.1,.3)}:null,H=new bt(q),B=R_(Pt,f(30),f(16),new C(j,.12,0).normalize(),Y=>.012+qt*V(Y),Y=>.01+te*V(Y),z,Tt?(Y,nt,ft)=>{let St=W(Y,nt),Rt=Math.hypot(St[0],St[1],St[2]);ft.copy(H).multiplyScalar(Tt(St[0]/Rt,St[1]/Rt,St[2]/Rt).v)}:(Y,nt,ft)=>ft.copy(H));t.add(st,B,t.paint)}st.rotation.set(dt,_t,at),st.userData.pid=j<0?yn.earL:yn.earR,Ot.push({g:st,rx:dt,ry:_t,rz:at,floppy:xt})}return{head:w,eyes:pt,ears:Ot,tongue:jt,mouthW:_,mouthO:v,blush:A,brow:N,mouthAt:ht,lickK:Mt,onHead:vt,earTop:ut}}var{SS:Rs,clamp:I_,ball:Ud,puffField:P_,fleeceField:F_,tube:Nd,pidAttr:D_}=Zn,Da=new C(1,0,0),L_=new C(0,1,0),U_=(i,t,e)=>i+(t-i)*e;function Na(i,t){return new En(i.map(n=>new C(n[0],n[1],n[2]))).getSpacedPoints(t-1)}function Od(i){let{kit:t,root:e,pelvisG:n,L:s,Z:r,col:o,M:a,sdfMesh:c}=i,h=t.seg,u=s.colors,d=s.coat,f=r.cat,l=t.group(n,...r.TAIL_PIVOT,"tail");l.userData.pid=yn.tail,l.rotation.order="YXZ";let p=u.tailTip?new bt(u.tailTip):null,x=s.tail,g=d==="fluffy"||d==="long",m={tailG:l,kind:x,dyn:null,kit:t,root:e,pelvisG:n,Z:r,cat:f,hz:x==="plume"?1:x==="curl"?1.1:x==="stub"?1.4:x==="straight"?1:.5,amp:x==="straight"?.5:.28},M=y=>a.stripes?1-Rs(Math.abs(y/.15%1-.5),.16,.24):0,S=(y,I)=>(T,b,w)=>{w.copy(o.tail),I&&a.stripes&&w.lerp(a.stripes,M(T)*(1-Rs(T,.86,.9))*Rs(T,.08,.12)),p&&w.lerp(p,Rs(T,y,y+.08))};if(x==="plume")if(d==="curly"){t.add(l,Nd([[0,-.03,.03],[0,.08,-.03],[0,.17,-.05]],10,8,()=>.036,S(2,!1)),t.paint);let y=F_(!1),I=p||o.tail;t.add(l,Ud(h(32),h(24),(T,b,w)=>y(T,b,w).r,(T,b,w,_)=>_.copy(I).multiplyScalar(y(T,b,w).v)),t.paint,0,.25,-.05,.118,.118,.118),m.pom=!0}else{let y=c(r.tailPuff,r.tailSmooth,[-.26,.38+r.UP0,-.64],[.26,.92+r.UP0,-.1],fr.tail,p?(I,T,b,w,_,v,A)=>A.copy(o.tail).lerp(p,Rs(T-r.UP0,.66,.76)):(I,T,b,w,_,v,A)=>A.copy(o.tail));y.translate(-r.TAIL_PIVOT0[0],-r.TAIL_PIVOT0[1],-r.TAIL_PIVOT0[2]),t.add(l,y,t.paint).name="plume"}else if(x==="curl"){let y=[[0,-.04,.05],[0,0,0],[-.08,.12,-.1],[-.065,.27,-.14],[.044,.35,-.13],[.17,.32,-.11],[.21,.22,-.11],[.16,.17,-.14],[.12,.19,-.156]],I=d==="fluffy"?1.3:d==="long"?1.2:1;t.add(l,Nd(y,h(46),h(14),T=>I*(.062+.05*Math.pow(Math.sin(Math.PI*T),.55)-.06*Rs(T,.79,1)),S(.8,!1)),t.paint).name="curl"}else if(x==="stub"){let y=g?P_(12,4.4):null;t.add(l,Ud(h(20),h(16),y?(I,T,b)=>1+.2*(y(I,T,b)-.8):null,(I,T,b,w)=>w.copy(p||o.tail)),t.paint,0,.03,-.02,.075,.07,.075).name="stub"}else{let y=x==="straight",I=x==="fluffy",T=y?6:8,b=y?[[0,0,0],[0,.08,-.12],[0,.2,-.2],[0,.33,-.24]]:[[0,0,0],[0,.02,-.15],[0,.12,-.27],[0,.3,-.31],[0,.45,-.25],[0,.5,-.17]],w=y?[[0,0,0],[0,.13,-.05],[0,.27,-.07],[0,.4,-.06]]:[[0,0,0],[0,.15,-.07],[0,.32,-.09],[0,.48,-.09],[0,.62,-.06],[0,.68,.01]],_=y?[[0,0,0],[0,0,-.13],[0,-.01,-.27],[0,-.02,-.4]]:[[0,0,0],[0,0,-.17],[0,-.01,-.34],[0,-.02,-.5],[0,-.02,-.66]],v=y?[[0,0,0],[.1,.08,-.07],[.24,.055,-.05],[.36,.085,.05]]:[[0,0,0],[.14,.075,-.1],[.31,.06,0],[.4,.06,.17],[.41,.1,.33],[.37,.26,.4]],A=y?[[0,0,0],[.05,.12,-.1],[.15,.055,-.19],[.28,.055,-.2]]:[[0,0,0],[.09,.11,-.12],[.25,.055,-.15],[.39,.055,-.02],[.43,.055,.17],[.39,.07,.33]],F=y?g?.068:.052:I?.085:.044,D=y?U=>F*(1-.55*Rs(U,.3,1))*(U>.94?Math.sqrt(Math.max(.04,1-((U-.94)/.06)**2)):1):U=>F*(I?1+.25*Math.sin(Math.PI*U):1)*(U>.9?Math.sqrt(Math.max(.03,1-((U-.9)/.1)**2)):1);m.dyn={N:T,dog:y,fat:I,rows:h(y?22:40),radial:h(y?12:14),radius:D,paint:S(y?.78:.82,!y),S:Na(b,T),U:Na(w,T),K:Na(_,T),Ts:v,Ls:A}}return m}function kd(i,t,e){let n=i.dyn;if(!n)return;let{rows:s,radial:r,N:o}=n,a=(s+1)*r,c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),d=[],f=new bt;n.rad=new Float32Array(s+1);for(let g=0;g<=s;g++){let m=g/s;n.rad[g]=n.radius(m);for(let M=0;M<r;M++)if(n.paint(m,M/r,f),f.toArray(u,(g*r+M)*3),g){let S=(g-1)*r+M,y=(g-1)*r+(M+1)%r,I=S+r,T=y+r;d.push(S,y,I,I,y,T)}}n.rad[s]=.001;let l=new Ee;l.setAttribute("position",new Ie(c,3)),l.setAttribute("normal",new Ie(h,3)),l.setAttribute("color",new Ie(u,3)),l.setIndex(d),D_(l,yn.tail);let p=i.kit.add(i.root,l,i.kit.paint);p.name="tail-tube",p.frustumCulled=!1,p.userData.pid=yn.tail,n.mesh=p,n.geo=l;let x=(g,m)=>Na(g.map((M,S)=>S?[m.x+M[0],M[1],m.z+M[2]]:[m.x,m.y,m.z]),o);n.T=x(n.Ts,t),n.Lz=x(n.Ls,e),n.B=Array.from({length:o},()=>new C),n.C=Array.from({length:o},()=>new C),n.P=Array.from({length:s+1},()=>new C)}var Bd=new C,ro=new C,Lh=new C,dr=new C,rs=new C,gi=new C,La=new C,Uh=new Ae,Ua=new Ae,zd=new Ae,Nh=new C;function N_(i,t,e){let n=i.length,s=Math.min(n-2,Math.floor(t)),r=t-s,o=i[Math.max(0,s-1)],a=i[s],c=i[s+1],h=i[Math.min(n-1,s+2)],u=r*r,d=u*r,f=-.5*d+u-.5*r,l=1.5*d-2.5*u+1,p=-1.5*d+2*u+.5*r,x=.5*d-.5*u;return e.set(f*o.x+l*a.x+p*c.x+x*h.x,f*o.y+l*a.y+p*c.y+x*h.y,f*o.z+l*a.z+p*c.z+x*h.z)}function Vd(i,t){let e=i.tailG,n=i.kind,{thP:s,sit:r,lie:o,wAir:a,bounce:c,sad:h,bow:u,tailUp:d,tailBack:f,wave:l,calm:p,tt:x}=t,g=d*(1-r),m=p?0:.06*d*Math.sin(x*40);if(n==="plume"){e.rotation.set(s*.8+.25*o-.2*a+c*1.2-.35*h-.12*u-.32*g-1.25*f,(l*.3*(1-d)+.5*r)*(1-.6*g),(l*.3*(1-d)-(.95-.22*d)*r-.3*o)*(1-.6*g)*(1-.5*f)+m),e.scale.setScalar(1+.22*d);return}if(n==="curl"){e.rotation.set(s*.85+.2*o-.15*a+c*.9-.4*h-.1*u-.15*g-1.1*f,(l*.22*(1-d)+.45*r)*(1-.5*g),(l*.34*(1-d)-.55*r-.25*o)*(1-.5*f)+m),e.scale.setScalar(1+.1*d);return}if(n==="stub"){e.rotation.set(s*.6+c*.8-.25*h-.3*g,l*.55*(1-d),l*.25*(1-d)+m),e.scale.setScalar(1+.15*d);return}let M=i.dyn;if(!M||!M.mesh)return;let S=Math.max(f,t.roll||0),y=M.N,I=i.pelvisG,T=r,b=o*(1-S),w=S*(1-r),_=g*(1-b)*(1-w),v=Math.max(0,1-T-b-w),A=I_(T+b,0,1);Nh.set(i.Z.TAIL_PIVOT[0],i.Z.TAIL_PIVOT[1],i.Z.TAIL_PIVOT[2]);for(let X=0;X<y;X++)Bd.copy(M.S[X]).lerp(M.U[X],_),ro.copy(Bd).multiplyScalar(v).addScaledVector(M.K[X],w).multiplyScalar(1/Math.max(1e-6,v+w)),ro.add(Nh).applyQuaternion(I.quaternion).add(I.position),M.B[X].copy(ro).multiplyScalar(v+w).addScaledVector(M.T[X],T).addScaledVector(M.Lz[X],b).multiplyScalar(1/Math.max(1e-6,v+w+T+b));ro.copy(Nh).applyQuaternion(I.quaternion).add(I.position).sub(M.B[0]);for(let X=0;X<y;X++)M.B[X].addScaledVector(ro,1-X/(y-1)*A);let F=t.amp,D=M.dog?.55:.85,U=1-A;M.C[0].copy(M.B[0]),Uh.identity();for(let X=0;X<y-1;X++){Lh.subVectors(M.B[X+1],M.B[X]),dr.crossVectors(Lh,Da);let ct=dr.length();ct>1e-5?dr.multiplyScalar(1/ct):dr.set(0,0,0),dr.multiplyScalar(U).addScaledVector(L_,A).normalize();let At=M.dog?X===0?1:.32:.42,mt=X/(y-2),Z=F*At*U_(1,.25+.9*mt,A)*Math.sin(t.phase-X*D)+(X===0?m*2:0);Ua.setFromAxisAngle(dr,Z),X===0?Ua.premultiply(zd.setFromAxisAngle(Da,U*(c*1.2-.5*h-.25*a-.12*u))):X<3&&Ua.premultiply(zd.setFromAxisAngle(Da,U*(-.12*h+c*.3))),Uh.multiply(Ua),M.C[X+1].copy(Lh).applyQuaternion(Uh).add(M.C[X])}for(let X=1;X<y;X++){let ct=M.rad[Math.round(X/(y-1)*M.rows)]+.004;M.C[X].y<ct&&(M.C[X].y=ct)}let G=M.rows,P=M.radial,O=M.P,k=M.geo.attributes.position.array,J=M.geo.attributes.normal.array;for(let X=0;X<=G;X++)N_(M.C,X/G*(y-1),O[X]);for(let X=0;X<=G;X++){rs.subVectors(O[Math.min(G,X+1)],O[Math.max(0,X-1)]).normalize(),X===0?(gi.copy(Da).addScaledVector(rs,-rs.x),gi.lengthSq()<1e-4&&gi.set(0,1,0).addScaledVector(rs,-rs.y),gi.normalize()):gi.addScaledVector(rs,-gi.dot(rs)).normalize(),La.crossVectors(rs,gi);let ct=M.rad[X],At=X*P*3;for(let mt=0;mt<P;mt++){let Z=mt/P*Math.PI*2,lt=Math.cos(Z),vt=Math.sin(Z),pt=gi.x*lt+La.x*vt,zt=gi.y*lt+La.y*vt,Nt=gi.z*lt+La.z*vt;k[At+mt*3]=O[X].x+pt*ct,k[At+mt*3+1]=O[X].y+zt*ct,k[At+mt*3+2]=O[X].z+Nt*ct,J[At+mt*3]=pt,J[At+mt*3+1]=zt,J[At+mt*3+2]=Nt}}M.geo.attributes.position.needsUpdate=!0,M.geo.attributes.normal.needsUpdate=!0}var{SS:le,clamp:os,clamp01:Be,rgb:B_,mixHex:Bh,lumHex:Gd,lightenHex:Hd,INK:z_,sphereDots:O_,stroke:Wd,bake:k_,stampPids:V_,pidAttr:G_,flattenFace:H_}=Zn;var Oh=ad,kh=cd,Vh=ld,oi=i=>new C(i[0],i[1],i[2]),oo=new C,W_=new C,Kv=new Ae,xi=new C(1,0,0),Ba=new C(0,1,0);function Va(i,t,e,n,s,r,o){let a=md(i,e,n,s);if(gd(a.pos,i,s*.3,1),o!=null)for(let c=1;c<a.pos.length;c+=3)a.pos[c]<o&&(a.pos[c]=o);return xd(a,t,s*.6,r)}function zh(i,t,e,n,s,r={}){let o=[],a=[],c=[],h=new bt,u=t+(s?0:1),d=r.loop?i:i+1;for(let l=0;l<d;l++)for(let p=0;p<u;p++)e(l/i,p/t).toArray(o,o.length),n(l/i,p/t,h),c.push(h.r,h.g,h.b);for(let l=0;l<i;l++)for(let p=0;p<(s?u:u-1);p++)a.push([l*u+p,(l+1)%d*u+p,l*u+(p+1)%u,(l+1)%d*u+(p+1)%u,l,p]);let f=new Ee;if(f.setAttribute("position",new ie(o,3)),f.setAttribute("color",new ie(c,3)),f.setIndex(a.flatMap(([l,p,x,g])=>[l,p,x,x,p,g])),f.computeVertexNormals(),r.hard){let l=f.attributes.normal.array,p=[],x=[],g=[],m=[];a.forEach(([M,S,y,I,T,b],w)=>{n((T+.5)/i,(b+.5)/t,h);for(let _ of[M,S,y,I])p.push(o[_*3],o[_*3+1],o[_*3+2]),x.push(l[_*3],l[_*3+1],l[_*3+2]),g.push(h.r,h.g,h.b);m.push(w*4,w*4+1,w*4+2,w*4+2,w*4+1,w*4+3)}),f.dispose(),f=new Ee,f.setAttribute("position",new ie(p,3)),f.setAttribute("normal",new ie(x,3)),f.setAttribute("color",new ie(g,3)),f.setIndex(m)}return f}function Gh(i,t){let e=t&&t.kind?{neck:t}:t||{},n=e.neck||null,s=Id(i),r=s.colors,o=s.marks||{},a=fd(1),c=ot=>new bt(ot),h=Ch(s),u=Ih(s),{UP:d,HR:f,HEAD:l,BC:p,BR:x,S0:g,MID:m,HN_R:M,LEGS:S}=u,{RING:y,RU:I,ringPt:T,ringOut:b,ringTan:w}=u.WEAR,_=u.drapeD,v=new pe;v.name="uchinoko3d";let A=r.chest===r.body?Hd(r.body,Gd(r.body)>.7?0:.1):r.chest,F=r.face===r.main?Hd(r.main,Gd(r.main)>.7?0:.16):r.face,D=r.chest!==r.body?Bh(r.body,r.chest,.5):r.body,U=r.body!==r.main&&r.chest!==r.body&&r.paws!==r.body,G=U?r.main:r.body,P={main:c(r.main),body:c(r.body),face:c(r.face),chest:c(A),paws:c(r.paws),muzzle:c(F),ruff:c(D),tail:c(r.tail)},O={};for(let ot of["stripes","spots","patchL","patchR","brows","mask","saddle"])o[ot]&&(O[ot]=c(o[ot]));let k=a.group(v,0,0,0,"chest"),J=a.group(v,0,0,0,"pelvis"),X=a.group(v,0,0,0,"neck"),ct=S.map((ot,Lt)=>a.group(v,0,0,0,"paw"+Lt)),At=u.ruff==="none"?k:X,mt=Ld({kit:a,root:v,L:s,Z:u,col:P,hex:{chest:A,muzzle:F},M:O}),{head:Z,eyes:lt,ears:vt,tongue:pt,mouthW:zt,mouthO:Nt,blush:Xt,brow:jt}=mt,ht=!n&&!!u.COL,Mt=Va(ht?u.manePuffBare:u.manePuff,ht?u.maneSmoothBare:u.maneSmooth,[-.52,.2+d,-.32],[.52,.8+d,.62],fr.mane,u.COL?(ot,Lt,Jt,wt,ee,Kt,ne)=>{ne.copy(P.body).lerp(P.ruff,(u.ruff==="big"?0:.7)+(u.ruff==="big"?1:.3)*le(Jt,-.05,.25)),u.maneV&&ne.multiplyScalar(u.maneV(ot,Lt,Jt))}:(ot,Lt,Jt,wt,ee,Kt,ne)=>{ne.copy(U?P.main:P.body).lerp(P.chest,.9*le(Kt,.45,.85)*(1-le(Math.abs(ot),.11,.2)))}),N=a.add(X,Mt,a.skin);N.name="mane",N.userData.pid=yn.torso;let Ot=n&&n.kind==="scarf"?n.p||{}:null,ut=[];if(Ot){let ot=(Ot.tri||[Ot.c,Ot.c,Ot.c]).map($=>new bt($)),Lt=51,Jt=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],wt=new C,ee=new C,Kt=zh(Jt.length,Lt*3,($,Ct)=>{let[Ut,kt]=Jt[Math.round($*Jt.length)%Jt.length],Wt=Ct*Math.PI*2,se=(kt?-.014:.011+.006*(1-Ut*Ut))-.1*Ut*y.hb;return T(Wt,ee).addScaledVector(b(Wt,wt),se).addScaledVector(I,Ut*y.hb).clone()},($,Ct,Ut)=>Ut.copy(ot[Math.floor(Ct*Lt+1e-6)%3]),!0,{loop:!0,hard:!0}),ne=a.add(At,Kt,a.cloth);ne.name="band",ne.userData.pid=yn.band;let en=.52,oe=T(en).addScaledVector(b(en),.034).addScaledVector(I,-.012),R=w(en),K=b(en),et=a.add(At,a.sphere,a.std(Ot.c||"#ffffff"),oe.x,oe.y,oe.z,.052,.047,.04);et.quaternion.setFromRotationMatrix(new de().makeBasis(R,I,K)),et.userData.pid=yn.knot;let tt=[0,0,0,0,0];[[.25,.25,.085,yn.endA,.012],[-.32,.19,.078,yn.endB,0]].forEach(([$,Ct,Ut,kt,Wt],se)=>{let Yt=[],ue=[],re=oe.clone().addScaledVector(I,-.02).addScaledVector(K,.012),we=new C(0,-1,0).addScaledVector(K,.5).addScaledVector(R,$).normalize();for(let fe=0;fe<=14;fe++){fe&&(re.addScaledVector(we,Ct/14),we.lerp(oo.set(0,-1,0).addScaledVector(R,$*.35),.3).normalize());for(let Oe=0;Oe<4;Oe++){let on=_(re.x,re.y,re.z)-(.03+Wt);ns(_,re.x,re.y,re.z,.008,tt),on<0&&re.addScaledVector(oo.set(tt[0],tt[1],tt[2]),-on)}ns(_,re.x,re.y,re.z,.02,tt),Yt.push(re.clone()),ue.push(new C(tt[0],tt[1],tt[2]))}let We=a.group(At,oe.x,oe.y,oe.z,"scarf-end"+se),Qt=fe=>W_.subVectors(Yt[Math.min(14,fe+1)],Yt[Math.max(0,fe-1)]).normalize(),Gt=fe=>{let Oe=Qt(fe).clone(),on=new C().crossVectors(Oe,ue[fe]).normalize(),an=new C().crossVectors(on,Oe).normalize();return{t:Oe,w:on,n:an}},Ke=Yt.map((fe,Oe)=>Gt(Oe)),ye=fe=>Ut*(.6+.4*le(fe,0,.3))*.5,rn=zh(14,8,(fe,Oe)=>{let on=Math.round(fe*14),an=Math.round(Oe*8)%8,zn=an>=4,$n=zn?(7-an)/3:an/3,mr=Ke[on];return Yt[on].clone().sub(oe).addScaledVector(mr.w,($n*2-1)*ye(fe)).addScaledVector(mr.n,(zn?-.006:.006)+.008*Math.sin($n*Math.PI)*(zn?0:1))},(fe,Oe,on)=>on.copy(ot[[1,2,0][Math.floor(fe*Ct/.04)%3]]),!0,{hard:!0}),Tn=a.add(We,rn,a.cloth);Tn.userData.pid=kt;let _n=a.plain(Ot.tri?Ot.tri[0]:Bh(Ot.c,"#2A1E2A",.3)),Li=Ke[14];for(let fe of[-.6,0,.6]){let Oe=Yt[14].clone().sub(oe).addScaledVector(Li.w,fe*ye(1)),on=Oe.clone().addScaledVector(Li.t,.034);Wd(a,We,[Oe.toArray(),on.toArray()],.008,_n).userData.pid=kt}We.userData.pid=kt,ut.push({g:We,ax:0,az:0,vx:0,vz:0,len:Ct})})}let Tt=Cd({kit:a,head:Z,neckG:At,HR:f,eyes:lt,sheet:zh,ringPt:T,ringOut:b,ringTan:w,RU:I,RING:y,maneSmooth:_,hang:At===k},{head:e.head,face:e.face,neck:n&&n.kind!=="scarf"?n:null});if(Tt.hideEars&&s.ear!=="pointy"&&s.ear!=="big")for(let ot of vt)ot.floppy||(ot.g.visible=!1);let Et=Od({kit:a,root:v,pelvisG:J,L:s,Z:u,col:P,M:O,sdfMesh:Va}),Zt=Et.tailG,Ft=a.plain(Bh(r.paws,z_,.36));S.forEach((ot,Lt)=>{if(ct[Lt].userData.pid=yn.torso,!ot.hind)for(let Jt of[-1,1]){let wt=[.62,.3,-.02,-.3].map(ee=>{let Kt=Jt*.34,ne=Math.sqrt(Math.max(0,1-Kt*Kt-ee*ee));return[ot.paw[0]+Kt*ot.pawR[0],ot.paw[1]+ee*ot.pawR[1],ot.paw[2]+ne*ot.pawR[2]+.0015]});Wd(a,ct[Lt],wt,.0048,Ft)}}),V_(v),k_(v,new Set([v,k,X,J,Zt,Z,zt,Nt,Xt,jt,...ct,...lt,...lt.flatMap(ot=>Object.values(ot.userData.parts)),...vt.map(ot=>ot.g),...ut.map(ot=>ot.g),...Tt.pivots]),new Set([pt])),H_(Z,f);let L=u.ruff==="none"?[.5,.62]:[.36,.52],E=O.spots?O_(34,1.7).filter(ot=>ot[1]>-.4):[],Q=!!(O.saddle||o.bodyPatch||O.stripes||O.spots),rt=h&&!Q||!U&&!Q&&r.paws===G&&!u.coatV&&(u.ruff==="big"||A===r.body),j=[0,0,0],q=(ot,Lt,Jt,wt)=>((Lt-ot.j0[0])*(ot.j1[0]-ot.j0[0])+(Jt-ot.j0[1])*(ot.j1[1]-ot.j0[1])+(wt-ot.j0[2])*(ot.j1[2]-ot.j0[2]))/(ot.a*ot.a),it=(ot,Lt,Jt,wt)=>ot.hind||u.ruff==="big"?1:le(q(ot,Lt,Jt,wt),.1,.6),st=(ot,Lt,Jt,wt)=>le(q(ot,Lt,Jt,wt),-.08,.1),dt=(ot,Lt,Jt,wt,ee,Kt,ne)=>{let en=1-le(Math.abs(ot),.11,.2),oe=Lt-d,R=Math.max(le(-ee,.45,.85)*le(oe,.1,.17)*en,le(Kt,.45,.85)*(1-le(oe,L[0],L[1]))*le(oe,.16,.22)*en);if(rt){ne.copy(P.body).lerp(P.chest,.9*R);return}let K=u.coreD(ot,Lt,Jt),et=1,tt=0;for(let Qt=0;Qt<4;Qt++){let Gt=u.legD(S[Qt],ot,Lt,Jt);Gt<et&&(et=Gt,tt=Qt)}let $=le(K-et,-.035,.03),Ct=tt<2&&u.ruff!=="big"?(1-le(et-K,.035,.08))*st(S[tt],ot,Lt,Jt):0,Ut=(1-$)*(1-Ct),kt=(ot-p[0])/x[0],Wt=(Lt-p[1])/x[1],se=(Jt-p[2])/x[2],he=Math.sqrt(kt*kt+Wt*Wt+se*se)||1,Yt=kt/he,ue=Wt/he,re=se/he;ne.copy(P.body);let we=0,We=0;if(U||O.saddle){for(let Qt of S)Qt.hn&&(we=Math.max(we,1-le(si(ot-Qt.hn[0],Lt-Qt.hn[1],Jt-Qt.hn[2],M[0],M[1],M[2]),.02,.09)));$>0&&S[tt].hind&&(u.legParts(S[tt],ot,Lt,Jt,j),We=$*(1-le(j[0]-j[1],-.03,.03)))}if(U){let Qt=re-.15,Gt=.07-(Qt<0?.58:.46)*Qt*Qt,Ke=le(ue-Gt,-.1,.1)*(1-le(re,.45,.75)*(1-le(Math.abs(Yt),.3,.55)))*Ut;ne.lerp(P.main,1-Math.max(Ke,we,We))}if(O.saddle){let Qt=Math.max(0,-re-.2),Gt=.25-.8*Qt*Qt;ne.lerp(O.saddle,Math.max(le(ue-Gt,-.13,.13)*(1-le(re,.62,.9))*Ut,we,We))}if(o.bodyPatch){let Qt=(Gt,Ke,ye,rn)=>{let Tn=Math.cos(rn*Math.PI/180);return le((Yt*Gt+ue*Ke+re*ye)/Math.hypot(Gt,Ke,ye),Tn-.05,Tn+.05)*Ut};O.patchR&&(ne.lerp(O.patchR,Qt(.8,.3,.1,36)),ne.lerp(O.patchR,Qt(-.45,.65,-.6,22))),O.patchL&&(ne.lerp(O.patchL,Qt(-.8,-.12,-.5,27)),ne.lerp(O.patchL,Qt(-.75,-.3,.45,18)))}if(ne.lerp(P.chest,.9*R*(1-Ct)),O.stripes){let Qt=le(ue,-.3,-.05)*(1-le(re,.42,.62))*(1-le(-re,.72,.9)*(1-le(ue,.35,.6))),Gt=re*3.1-.28*(1-ue)*(1-ue),Ke=1-le(Math.abs((Gt%1+1)%1-.5),.16,.24),ye=(1-le(Math.abs(Yt),.07,.12))*le(ue,.8,.88)*(1-le(re,.5,.7));if(ne.lerp(O.stripes,Math.max(Ke*Qt,ye)*Ut),!u.short&&$>0){let rn=S[tt],Tn=(rn.j0[1]-Lt)/(rn.j0[1]-ss);ne.lerp(O.stripes,Math.max(1-le(Math.abs(Tn-.6),.035,.06),1-le(Math.abs(Tn-.76),.035,.06))*$)}}if(O.spots){let Qt=0;for(let Gt of E){let Ke=1-(Yt*Gt[0]+ue*Gt[1]+re*Gt[2]);Qt=Math.max(Qt,1-le(Ke,.008,.016))}ne.lerp(O.spots,Qt*(1-le(re,.5,.7))*Ut)}r.paws!==G&&$>0&&(u.legParts(S[tt],ot,Lt,Jt,j),ne.lerp(P.paws,$*le(j[1]-j[2],-.02,.025))),u.coatV&&ne.multiplyScalar(1-(1-u.coatV(ot,Lt,Jt))*Ut)},_t=Va(u.torsoPuff,u.torsoSmooth,[-.46,-.03,-.54+Math.min(0,u.zb)],[.46,.72+d,.46],fr.torso,dt,.0015),at=_t.attributes.position.count,xt=_t.attributes.position.array,gt=new Uint16Array(at*4),Dt=new Float32Array(at*4),yt=16,Pt=new Float32Array(yt),qt=[0,0,0],te=[9,9,9,9];for(let ot=0;ot<at;ot++){let Lt=xt[ot*3],Jt=xt[ot*3+1],wt=xt[ot*3+2];Pt.fill(0);let ee=u.coreD(Lt,Jt,wt),Kt=0;for(let oe=0;oe<4;oe++)te[oe]=Lt>0!=S[oe].s>0&&Math.abs(Lt)>.1?9:(u.legParts(S[oe],Lt,Jt,wt,qt),xn(xn(qt[0],qt[1],.02),qt[2],.03));if(S.forEach((oe,R)=>{if(te[R]>8)return;u.legParts(oe,Lt,Jt,wt,qt);let K=te[R],et=1;for(let Wt=0;Wt<4;Wt++)Wt!==R&&(et*=le(te[Wt]-K,-.02,.02));let tt=le(ee-K,-.035,.03)*et,$=0;tt*=it(oe,Lt,Jt,wt),oe.hn&&($=1-le(si(Lt-oe.hn[0],Jt-oe.hn[1],wt-oe.hn[2],M[0],M[1],M[2]),-.03,.05));let Ct=le(qt[0]-qt[1],-.03,.03),Ut=le(qt[1]-qt[2],-.02,.025),kt=2+R*3;Pt[kt]=tt*(1-Ct),Pt[kt+1]=tt*Ct*(1-Ut),Pt[kt+2]=tt*Ct*Ut,Kt+=Pt[kt]+Pt[kt+1]+Pt[kt+2],oe.hn&&(Pt[12+R]=$*(1-tt),Kt+=Pt[12+R])}),Kt>1){for(let oe=2;oe<yt;oe++)Pt[oe]/=Kt;Kt=1}let ne=1-le(wt+u.back,-.17,.06);Pt[0]=(1-Kt)*(1-ne),Pt[1]=(1-Kt)*ne;let en=0;for(let oe=0;oe<4;oe++){let R=0;for(let K=1;K<yt;K++)Pt[K]>Pt[R]&&(R=K);gt[ot*4+oe]=R,Dt[ot*4+oe]=Pt[R],en+=Pt[R],Pt[R]=-1}for(let oe=0;oe<4;oe++)Dt[ot*4+oe]=Math.max(0,Dt[ot*4+oe])/en}_t.setAttribute("skinIndex",new Ie(gt,4)),_t.setAttribute("skinWeight",new Ie(Dt,4)),G_(_t,yn.torso);let V=[],W=ot=>{let Lt=new Fr;return Lt.name=ot,v.add(Lt),V.push(Lt),Lt},z=W("b-chest"),H=W("b-pelvis"),B=S.map((ot,Lt)=>({L:ot,upper:W("b-up"+Lt),lower:W("b-low"+Lt),paw:W("b-paw"+Lt),j0:oi(ot.j0),j1:oi(ot.j1),j2:oi(ot.j2),dirU:oi(ot.j1).sub(oi(ot.j0)).normalize(),dirL:oi(ot.j2).sub(oi(ot.j1)).normalize(),pole:oi(ot.pole),home:oi(ot.j2)})),Y=[W("b-hn2"),W("b-hn3")];v.updateMatrixWorld(!0);let nt=new na(V),ft=new rr(_t,a.skin);ft.name="torso",ft.castShadow=!0,ft.receiveShadow=!1,ft.frustumCulled=!1,v.add(ft),ft.bind(nt,new de);let St=[];for(let ot=0;ot<at;ot++){let Lt=xt[ot*3],Jt=xt[ot*3+1],wt=xt[ot*3+2];wt<p[2]&&u.coreD(Lt,Jt,wt)<.015&&St.push(Lt,Jt,wt)}let Rt=.1,Ht=ot=>{let Lt=new Ae().setFromAxisAngle(xi,-ot),Jt=new Ae().setFromAxisAngle(xi,-(ot+Rt)),wt=m.clone().sub(g).applyQuaternion(Lt).add(g),ee=9;for(let Kt=0;Kt<St.length;Kt+=3)oo.set(St[Kt],St[Kt+1],St[Kt+2]).sub(m).applyQuaternion(Jt).add(wt),oo.y<ee&&(ee=oo.y);return ee},$t=0,Se=1.2;for(let ot=0;ot<22;ot++){let Lt=($t+Se)/2;Ht(Lt)>.012?$t=Lt:Se=Lt}let ve=$t,Me=.4,ze=Math.max(0,.012-Ht(ve+Me)),ae=S.map(ot=>{if(!ot.hind)return[ot.s*.09*u.kx,ss,ot.foot[2]-.005];let Lt=new Ae().setFromAxisAngle(xi,-ve),Jt=new Ae().setFromAxisAngle(xi,-(ve+Rt)),wt=m.clone().sub(g).applyQuaternion(Lt).add(g),ee=oi(ot.j0).sub(m).applyQuaternion(Jt).add(wt);return u.reach(ee.toArray(),[ot.s*(Math.abs(ee.x)+.155*u.kleg),ss,ee.z+.17*u.kleg],u.lenH)});{let ot=new Ae().setFromAxisAngle(xi,-ve),Lt=new Ae().setFromAxisAngle(xi,-(ve+Rt)),Jt=m.clone().sub(g).applyQuaternion(ot).add(g);kd(Et,oi(u.TAIL_PIVOT).sub(m).applyQuaternion(Lt).add(Jt),new C(u.TAIL_PIVOT[0],u.TAIL_PIVOT[1]-u.lieDrop,u.TAIL_PIVOT[2]))}return dd(v,a.ink),v.userData.height=.33+d,v.userData.ink=a.ink,v.userData.flats=a.flats,v.userData.size={H:.33+d,BW:x[0],BH:x[1],BL:x[2],HR:f,headY:l[1],headZ:l[2],top:l[1]+f[1]+.2,fit:u.fit,mouth:mt.mouthAt,topY:Math.max(.36,mt.earTop-.11)},v.userData.rig3={Z:u,head:Z,eyes:lt,ears:vt,tongue:pt,tongue0:pt.position.clone(),lickK:mt.lickK,mouthAt:mt.mouthAt,mouthW:zt,mouthO:Nt,blush:Xt,brow:jt,chestG:k,pelvisG:J,neckG:X,pawG:ct,tailG:Zt,tail:Et,ends:ut,hang:Tt.hang,hangK:At===k?K_:0,bChest:z,bPelvis:H,legRig:B,hnBones:Y,skeleton:nt,skin:ft,sitC:ve,sitP:Rt,sitFoot:ae,begA:Me,begLift:ze,lieDrop:u.lieDrop,seed:B_(r.main)[0]%17/10,st:null},Ha(v,0,0,{sit:0}),v}function Ga(i){let t=i.userData.rig3;t&&t.skeleton&&t.skeleton.dispose(),od(i)}var pr=.58,X_=[0,.5,.56,.06],Ze=new C,Ue=new C,za=new C,ai=new C,ci=new C,ao=new C,me=new C,Di=new Ae,Is=new Ae,Oa=new Ae,ka=new Ae,co=new C,q_=new C,Y_=new C,Z_=.5,K_=.5,ke=(i,t,e)=>i+(t-i)*e;function $_(i){return{phi:0,v:0,dropF:0,dropH:0,legs:i.legRig.map(t=>({p:t.home.clone(),sw:null,cyc:-1,lift:0,pitch:0})),bounce:0,bounceV:0,lastBy:0,wagT:0}}function J_(i,t,e,n,s,r,o){let a=Math.max(1,Math.ceil(o/.012)),c=o/a;for(let h=0;h<a;h++)i[e]+=(-s*s*(i[t]-n)-2*r*s*i[e])*c,i[t]+=i[e]*c}function Ha(i,t,e,n={}){let s=i.userData.rig3;if(!s)return;let r=s.Z,o=r.S0,a=r.MID,c=r.kleg,h=s.st||(s.st=$_(s)),u=!!n.calm,d=u?0:t;e=os(e||0,0,.1);let f=Be(n.lie),l=Be(n.sit)*(1-f),p=Be(n.sleep),x=n.happy||0,g=Math.max(0,n.air||0),m=le(g,.03,.14),M=Be(n.crouch),S=Be(n.land),y=(1-l)*(1-f),I=Be(n.beg)*l,T=Be(n.bow)*y*(1-m),b=Be(n.headDrop)*(1-m),w=Be(n.sad),_=Be(n.wag),v=Be(n.free),A=Be(n.curl),F=Be(n.pawUp),D=Be(n.pawHigh),U=n.pawSide?1:0,G=Be(n.scratch)*l,P=Be(n.tailUp),O=Be(n.tailBack),k=Be(n.groom)*l,J=os(n.wipe||0,0,1.2),X=Be(n.nib),ct=n.dx||0,At=n.dz||0,mt=n.dth||0,Z=Math.cos(mt),lt=Math.sin(mt),vt=e>0?ct/e:0,pt=e>0?At/e:0,zt=e>0?mt/e:0,Nt=Math.hypot(vt,pt),Xt=Nt+Math.abs(zt)*.2;h.v+=(Nt-h.v)*(1-Math.exp(-e*10));let jt=y<.5||m>.5||v>.5,ht=Xt>.05&&!jt,Mt=os(Xt/r.STRIDE,1.5,r.FMAX);ht&&(h.phi+=Mt*e);let N=0;for(let B of h.legs)B.sw&&N++;let Ot=B=>{let Y=B.x-ct,nt=B.z-At;B.x=Y*Z-nt*lt,B.z=Y*lt+nt*Z};h.legs.forEach((B,Y)=>{let nt=s.legRig[Y].home;B.sw?Ot(B.sw.from):Ot(B.p);let ft=h.phi+X_[Y],St=Math.floor(ft),Rt=ft-St;if(!B.sw){let Ht=Math.hypot(B.p.x-nt.x,B.p.z-nt.z);(ht?Rt>=pr&&B.cyc!==St||Ht>r.FAR:Ht>.02&&N===0)?(B.sw={t:0,dur:ht?Math.max(.1,(1-(Rt>=pr?Rt:pr))/Mt):.15,from:B.p.clone(),lift:(ht?.034+.04*Be(h.v/.8):.026)*r.LIFT},B.cyc=St,N++):(B.pitch=ht?.3*le(Rt,pr-.1,pr):0,B.lift=0)}if(B.sw){let Ht=B.sw;Ht.t+=e/Ht.dur;let $t=Be(Ht.t),Se=$t*$t*(3-2*$t),ve=0,Me=0;if(ht){let ze=pr/(2*Mt);ve=(vt+zt*nt.z)*ze,Me=(pt-zt*nt.x)*ze;let ae=Math.hypot(ve,Me);ae>r.LEAD&&(ve*=r.LEAD/ae,Me*=r.LEAD/ae)}B.p.x=Ht.from.x+(nt.x+ve-Ht.from.x)*Se,B.p.z=Ht.from.z+(nt.z+Me-Ht.from.z)*Se,B.lift=Ht.lift*Math.pow(Math.sin(Math.PI*Math.pow($t,.85)),.9),B.pitch=.55*(1-$t)*Math.sin(Math.PI*Math.pow($t,.6))+.3*(1-le($t,0,.25))-.2*le($t,.5,.85)*(1-le($t,.88,1)),Ht.t>=1&&(B.sw=null,B.lift=0,B.pitch=0)}});let ut=le(h.v,.04,.35)*y*(1-m),Tt=h.phi*Math.PI*2,Et=u?0:Math.sin(d*(p>.5?1.5:2.3)),Zt=s.sitC*l+s.begA*I,Ft=(s.sitC+s.sitP)*l+s.begA*I,L=Math.cos(Tt-.44*Math.PI*2),E=ut*(.012+.014*(1+Math.cos(2*Tt-1.04*Math.PI)))*c,Q=-s.lieDrop*f+g-.05*M-.05*Math.sin(Math.PI*S)+.003*Et*(1-m)-E+s.begLift*I-r.bowDrop*T-.035*b*y;Di.setFromAxisAngle(xi,-Zt-.04*M+.05*m+.46*T+.1*b*y).premultiply(Oa.setFromAxisAngle(Ba,.03*ut*L)),Is.setFromAxisAngle(xi,-Ft+.06*M-.08*m+.12*T).premultiply(Oa.setFromAxisAngle(Ba,-.075*ut*L)),ci.copy(o),ci.x+=.006*ut*Math.sin(Tt-.3),ci.y+=Q,ci.z+=-.012*l,ao.copy(a).sub(o).applyQuaternion(Di).add(ci);let rt=0,j=0;jt||s.legRig.forEach((B,Y)=>{let nt=h.legs[Y];if(nt.sw)return;let ft=!B.L.hind,St=(B.L.a+B.L.b)*.985;ft?Ze.copy(B.j0).sub(o).applyQuaternion(Di).add(ci):Ze.copy(B.j0).sub(a).applyQuaternion(Is).add(ao);let Rt=(Ze.x-nt.p.x)**2+(Ze.z-nt.p.z)**2,Ht=Ze.y-(ss+Math.sqrt(Math.max(0,St*St-Rt)));ft?rt=Math.max(rt,Ht):j=Math.max(j,Ht)});let q=1-Math.exp(-e*28);h.dropF+=(Math.min(.06,rt)-h.dropF)*q,h.dropH+=(Math.min(.06,j)-h.dropH)*q,ci.y-=h.dropF,ao.y-=h.dropH,s.bChest.quaternion.copy(Di),s.bChest.position.copy(ci).sub(me.copy(o).applyQuaternion(Di)),s.bPelvis.quaternion.copy(Is),s.bPelvis.position.copy(ao).sub(me.copy(a).applyQuaternion(Is)),s.chestG.position.copy(s.bChest.position),s.chestG.quaternion.copy(Di),s.pelvisG.position.copy(s.bPelvis.position),s.pelvisG.quaternion.copy(Is);let it=s.head,st=.13*p;ka.setFromAxisAngle(xi,-Z_*Zt-.04*M+.05*m+.2*T+.3*b).premultiply(Oa.setFromAxisAngle(Ba,.03*ut*L)),co.copy(r.RC).sub(o).applyQuaternion(Di).add(ci),co.y-=.07*p+.07*b,co.z+=.02*p+.03*b,s.neckG.quaternion.copy(ka),s.neckG.position.copy(co).sub(me.copy(r.RC).applyQuaternion(ka)),me.copy(r.HEAD_RC).applyQuaternion(ka).add(co);let dt=Be(n.chew),_t=Math.sin(d*19);it.position.set(me.x*.5,me.y-(st-.07*p)+.004*Et-.15*b+.008*dt*_t,me.z+.03*p+.07*b),n.headOff&&(it.position.x+=n.headOff[0],it.position.y+=n.headOff[1],it.position.z+=n.headOff[2]),it.rotation.set((n.pitch||0)+.028*ut*Math.sin(Tt*2+.6)+.1*p+.05*M-.06*m+.62*b+.1*w+.03*dt*_t+(ut>.1?0:.012*Math.sin(d*1.65)),n.yaw||0,(n.roll||0)+(ut>.1||p>.1?0:.03*Math.sin(d*1.34))),k>0&&(it.position.y-=r.groomDip*k,it.rotation.x+=r.groomNod*k),s.legRig.forEach((B,Y)=>{let nt=h.legs[Y],ft=B.L,St=!ft.hind;St?Ze.copy(B.j0).sub(o).applyQuaternion(Di).add(ci):Ze.copy(B.j0).sub(a).applyQuaternion(Is).add(ao);let Rt=nt.pitch;if(Ue.set(nt.p.x,ss+nt.lift+Math.max(0,.1*Math.sin(nt.pitch)),nt.p.z),ai.copy(B.pole),l>0){let ae=s.sitFoot[Y];Ue.x=ke(Ue.x,ae[0],l),Ue.z=ke(Ue.z,ae[2],l),Ue.y=ke(Ue.y,ae[1],l)+.03*Math.sin(Math.PI*l),St||ai.lerp(me.set(ft.s*.6,.7,.2),l)}if(f>0){let ae=r.LIE_FOOT[Y];Ue.x=ke(Ue.x,ae[0],f),Ue.z=ke(Ue.z,ae[2],f),Ue.y=ke(Ue.y,ae[1],f),St?ai.lerp(me.set(ft.s*.3,.9,.3),f):ai.lerp(me.set(ft.s*.9,.35,0),f)}if(St&&I>0&&(me.set(ft.s*r.BEG_PAW[0],r.BEG_PAW[1]+r.UP,r.BEG_PAW[2]).sub(o).applyQuaternion(Di).add(ci),me.y+=.03*Math.sin(d*9+(ft.s>0?0:Math.PI))*os(n.paw||0,0,3),Ue.lerp(me,I),Rt=ke(Rt,1.05,I),ai.lerp(me.set(ft.s*r.BEG_POLE[0],r.BEG_POLE[1],r.BEG_POLE[2]),I)),St&&T>0&&(Ue.z+=.15*c*T,Ue.x+=ft.s*.02*T),v>0){let ae=A*Be(n.paw)*Math.sin(d*7+(ft.s>0?0:Math.PI)+(St?0:1.3));St?me.set(Ze.x+ft.s*.03*A,Ze.y-ke(.33,.2,A)*c+.03*ae,Ze.z+ke(.07,.14,A)*c+.025*ae):me.set(Ze.x+ft.s*.09*A,Ze.y-ke(.35,.21,A)*c+.015*ae,Ze.z+ke(-.06,.1,A)*c+.01*ae),Ue.lerp(me,v),Rt=ke(Rt,ke(.3,.95,A),v),St?ai.lerp(me.set(ft.s*.2,-.2,1),v):ai.lerp(me.set(ft.s*.3,.1,-1),v)}let Ht=1;if(!St&&ft.s>0&&G>0){let ae=u?0:Math.sin(d*30);Ht=1+r.scrBig*G,me.set(r.scrAt[0],r.scrAt[1]+.05*ae,r.scrAt[2]+.03*Math.cos(d*30)),Ue.lerp(me,G),Rt=ke(Rt,-.5,G),ai.lerp(me.set(.6,-.3,-.6),G)}m>0&&(me.copy(Ze),me.y-=(St?.25:.24)*c,me.z+=(St?.11:-.12)*c,Ue.lerp(me,m),Rt=ke(Rt,St?.5:.65,m)),St&&Y===U&&F>0&&(me.set(Ze.x+ft.s*ke(.07,.2,D)*c,Ze.y+ke(-.02,.25,D)*c,Ze.z+ke(.33,.14,D)*c),Ue.lerp(me,F),Rt=ke(Rt,ke(.15,-1.1,D),F),ai.lerp(me.set(ft.s*.5,-.8,.3),F));let $t=1,Se=B.dirU,ve=B.dirL,Me=1,ze=1;if(St&&Y===0&&k>0){let ae=r.HR,ot=s.mouthAt,Lt=Math.min(1,J),Jt=ke(.03,.11,Lt)+.02*Math.max(0,J-1),wt=ke(ot[1]-.035,-.01,Lt)+.05*Math.max(0,J-1),ee=ae[2]*Math.sqrt(Math.max(.05,1-(Jt/ae[0])**2-(wt/ae[1])**2));me.set(Jt,wt+.02*X,ke(ot[2]+.03,ee+.045,Lt)+.03*Math.sin(Math.PI*Lt)).applyQuaternion(it.quaternion).add(it.position),Ue.lerp(me,k),Rt=ke(Rt,-1.4+it.rotation.x,k),ai.lerp(me.set(.7,-.6,.25),k),$t=os(Ze.distanceTo(Ue)/((ft.a+ft.b)*.94),1,2.2),$t>1&&(Se=q_.set(B.dirU.x,B.dirU.y*$t,B.dirU.z),Me=Se.length(),Se.multiplyScalar(1/Me),ve=Y_.set(B.dirL.x,B.dirL.y*$t,B.dirL.z),ze=ve.length(),ve.multiplyScalar(1/ze))}if(me.copy(Ue),Rh(Ze,Ue,ft.a*Ht*Me,ft.b*Ht*ze,ai,za),nt.err=me.distanceTo(Ue),B.upper.scale.set(Ht,Ht*$t,Ht),B.lower.scale.set(Ht,Ht*$t,Ht),B.paw.scale.setScalar(Ht),B.upper.quaternion.setFromUnitVectors(Se,me.subVectors(za,Ze).normalize()),me.copy(B.j0).multiplyScalar(Ht),me.y*=$t,B.upper.position.copy(Ze).sub(me.applyQuaternion(B.upper.quaternion)),!St){let ae=s.hnBones[Y-2],ot=1+.36*l;ae.quaternion.copy(Is).slerp(B.upper.quaternion,.35),ae.scale.setScalar(ot),ae.position.copy(Ze).sub(me.copy(B.j0).multiplyScalar(ot).applyQuaternion(ae.quaternion)),ae.position.x+=ft.s*.07*r.kx*l}B.lower.quaternion.setFromUnitVectors(ve,me.subVectors(Ue,za).normalize()),me.copy(B.j1).multiplyScalar(Ht),me.y*=$t,B.lower.position.copy(za).sub(me.applyQuaternion(B.lower.quaternion)),B.paw.quaternion.setFromAxisAngle(xi,Rt),!St&&l>0&&B.paw.quaternion.premultiply(Oa.setFromAxisAngle(Ba,ft.s*.32*l)),B.paw.position.copy(Ue).sub(me.copy(B.j2).multiplyScalar(Ht).applyQuaternion(B.paw.quaternion)),s.pawG[Y].position.copy(B.paw.position),s.pawG[Y].quaternion.copy(B.paw.quaternion),s.pawG[Y].scale.setScalar(Ht)});let at=Q-h.dropF,xt=e>0?os((at-h.lastBy)/e,-3,3):0;h.lastBy=at,J_(h,"bounce","bounceV",u?0:-xt*.05,16,.32,e);let gt=s.tail,Dt=x>.3||_>.3,yt=Be(n.tailSway),Pt=(Dt?7.4:ut>.5?6:3.4)*gt.hz;h.wagT+=e*(yt>0?ke(Pt,Math.max(Pt,2.6),yt):Pt)*(u?0:1);let qt=(1-.9*p)*(1-.7*w),te=yt>0?Math.sin(h.wagT)*Math.max((Dt?1:.55)*qt,yt):Math.sin(h.wagT)*(Dt?1:.55)*(1-.9*p)*(1-.7*w);Vd(gt,{thP:Ft,sit:l,lie:f,wAir:m,bounce:h.bounce,sad:w,bow:T,tailUp:P,tailBack:O,roll:Be(n.rolled),wave:te,calm:u,tt:d,phase:h.wagT,amp:Math.max(gt.amp*(Dt?1:.55)*qt,.5*yt)*(1-P)}),s.ears.forEach((B,Y)=>{let nt=Y?1:-1,ft=n.ear?Math.sin(n.ear*Math.PI*5)*.24*(1-n.ear):0;if(B.floppy){let St=os(h.bounce*2.6+ut*.05*(1+Math.sin(Tt*2+Y*1.3))+.3*m,-.02,.7);B.g.rotation.set(B.rx+ut*.07*Math.sin(Tt*2+.5+Y)-.05*w,B.ry,B.rz+nt*St+(Y===0?ft*.5:0)+nt*.012*(1+Math.sin(d*1.1+Y)))}else B.g.rotation.set(B.rx-h.bounce*2.2-.22*w,B.ry,B.rz+(Y===0?ft:0)-nt*(x>.5?.07:0)-nt*.3*w+nt*.02*Math.sin(d*1.1+Y))});let V=s.hangK*Zt;s.ends.forEach((B,Y)=>{let nt=os(h.bounce*3.2+ut*.05*Math.sin(Tt*2+Y)+.5*m,-.03,.9);B.g.rotation.set(-nt*.8+V,0,nt*.5+ut*.04*Math.sin(Tt+Y*1.3))});for(let B of s.hang)B.rotation.x=V;let W=u?0:Math.max(0,1-Math.abs((d+s.seed)%4.3-3.6)/.11),z=p>.5||n.eyes==="closed"?"closed":x>.5||n.eyes==="happy"||n.eyes==="smile"?"happy":"open",H=p>.5?!1:dt>.5?_t>.1:(n.mouth||0)>.5||z==="happy"&&(x>.5||n.eyes==="happy");for(let B of s.eyes){let Y=B.userData.parts;Y.open.visible=z==="open",Y.happy.visible=z==="happy",Y.closed.visible=z==="closed",Y.open.scale.y=1-.92*W}if(s.mouthW.visible=!H,s.mouthO.visible=H,s.blush.visible=z==="happy",s.brow&&(s.brow.visible=w>.5&&z==="open"),s.tongue){let B=Be(n.lick),Y=s.tongue,nt=s.tongue0,ft=s.lickK||1;if(Y.visible=B>0&&B<1?!0:(!!n.pant&&z!=="closed"||!!n.tongue)&&!H,B>0&&B<1){let St=Math.pow(Math.sin(Math.PI*B),.6),Rt=Math.sin((B-.5)*Math.PI*1.15);Y.position.set(nt.x+.055*Rt*St*ft,nt.y+.042*St*ft,nt.z+.03*St*ft),Y.rotation.set(.45-.85*St,0,-.7*Rt*St)}else k>0&&n.tongue?(Y.position.set(nt.x+.012,nt.y-.006-.016*(1-X),nt.z+.014),Y.rotation.set(.8,0,0)):(Y.position.copy(nt),Y.rotation.set(.45,0,0))}}function Hh(i,t,e,n){let s=i.userData.rig3.Z,r=s.BC[1]-s.lieDrop*e,o=Math.sin(t),a=Math.cos(t),c=(1-a)/2,h=r+(.06*o*o+.075*c*c)*e;return n.x=r*o,n.y=h-r*a,n.head[0]=.06*o*e,n.head[1]=-.5*c*e,n.head[2]=.2*c*e,n}var Q_={makeShape:Ih,sdfMesh:Va,CELL:fr};var Yd=i=>!!i&&typeof i=="object",Wa={bsit:1,bup:1,bdown:1},Xd={sit:1,down:1,sleep:1,side:1,beg:1,cheer:1,lean:1},j_=[0,-.14,.42],qd=.5,Xa=.62,tv=.6,ev={sit:1.1,paw:1.6,down:1.5,spin:1,bigjump:.9,high:1.6,roll:1.3,bow:1.4,dance:1.8,bang:2.2,stretch:1.6,punch:1.5},nv=-(Math.PI-.28),iv=-1.66;function Xh(i,t,e){let n={g:new sr,m:null,S:1,u:2.5,v:2.5,yaw:0,want:0,move:null,pose:null,sit:1,lie:0,sleep:0,beg:0,bow:0,drop:0,sad:0,jump:-1,jumpDur:.62,jumpH:1,land:0,spin:0,spinning:!1,lookAt:0,pitch:0,roll:0,ear:0,earAt:5,bedY:0,mv:[0,0,0],tilt:-1,lean:0,leanTo:0,req:null,air:0,gest:null,gestT:0,trick:null,trickT:0,eatT:0,ball:null,shake:0,faceCam:0,first:!0,tint:null,wasBusy:!1,wasHappy:!1,rollA:0,free:0,curl:0,pawUp:0,pawHigh:0,scr:0,tailUp:0,tailBack:0,side:0,groom:0,wipe:0,ro:{x:0,y:0,head:[0,0,0]}};i.add(n.g);let s=new C,r=new C;n.mount=(f,l)=>{n.m&&(Ga(n.m),n.g.remove(n.m),n.m=null),n.g.overrideMaterial=Jr();let p=n.m=Gh(f,l),x=p.userData.size;n.S=Yn/(x.fit||x.headY+x.HR[1]+.1),p.scale.setScalar(n.S),n.g.add(p),n.light()},n.light=()=>{if(!n.m)return;let f=es.day;Vh(n.m,kh(new bt(f.hemi[0]),new bt(f.hemi[1]),f.hemi[2],new bt(f.sun[0]),f.sun[1],f.fill)),Oh(n.m,t.tint())};function o(f,l){let p=t.n;for(let x=0;x<2;x++){for(let g of t.obstacles){let m=g.r+qd,M=f-g.u,S=l-g.v,y=Math.hypot(M,S);if(!(y>=m)){if(y<.35){let I=g.id==="bowl",T=I?g.u-e.cam.position.x:p/2-g.u,b=I?g.v-e.cam.position.z:p/2-g.v,w=Math.hypot(T,b)||1,_=I?1:1-y/.35;M=_e(M/(y||1),T/w,_),S=_e(S/(y||1),b/w,_),y=Math.hypot(M,S)||1}f=g.u+M/y*m,l=g.v+S/y*m}}f=Pe(f,Xa,p-Xa),l=Pe(l,Xa,p-Xa)}return[f,l]}function a(f,l){for(let p of t.obstacles){let x=p.r+qd,g=f-p.u,m=l-p.v,M=Math.hypot(g,m);M<x&&M>.001&&(f=p.u+g/M*x,l=p.v+m/M*x)}return[f,l]}n.moveTo=(f,l,p)=>{let x=n.req&&Math.hypot(f-n.req[0],l-n.req[1])<.05;if(n.req=[f,l],x&&!n.first&&!(p>0))return;let[g,m]=o(f,l),M=Math.hypot(g-n.u,m-n.v);if(n.first||!(p>0)){n.first=!1,n.move=null,M>.02&&(n.u=g,n.v=m,n.m&&n.m.userData.rig3&&(n.m.userData.rig3.st=null));return}if(M<.02){n.move=null;return}let S=p/1e3,y=Math.abs(ji(Math.atan2(g-n.u,m-n.v),n.yaw)),I=M<.3,T=I?0:Math.min(S*.35,y/7+(n.sit>.5||n.lie>.5?.18:0));n.move={fu:n.u,fv:n.v,tu:g,tv:m,t:0,dur:S,wait:T,small:I,turn:y}},n.event=(f,l)=>{f==="jump"?(c(.62,1),!n.move&&!Wa[n.pose]&&(n.faceCam=1)):f==="tilt"?(n.tilt=0,!n.move&&!Wa[n.pose]&&(n.faceCam=1)):f==="pounce"?c(.42,.45):f==="spin"?(c(1,.7),n.spinning=!0):f==="trick"?(n.trick=l,n.trickT=0,l==="bigjump"?c(.9,1.9):l==="spin"?(c(1,.7),n.spinning=!0):l==="high"&&c(.5,.5,.25),n.faceCam=1):f==="trickEnd"?n.trick===l&&(n.trick=null):f==="face"&&n.lie<.5&&(n.faceCam=1)};function c(f,l,p){n.jump=-(p||0)/f-1e-6,p||(n.jump=0),n.jumpDur=f,n.jumpH=l,n.jumpWait=p||0}n.setLean=f=>{n.leanTo=f==null?0:Pe(f,-1,1)};function h(f){let p=new Br(.19,3),x=p.attributes.position,g=new Float32Array(x.count*3),m=new bt,M=new Br(1,0),S=M.attributes.position,y=f?"#F497B0":"#FFFFFF",I=f?"#B5577A":"#2E2A33";for(let b=0;b<x.count;b++){s.fromBufferAttribute(x,b).normalize();let w=0;for(let _=0;_<S.count;_++){let v=s.dot(r.fromBufferAttribute(S,_).normalize());v>w&&(w=v)}m.set(f?Math.sin(s.y*16+s.x*5)>.55?I:y:w>.935?I:y),g[b*3]=m.r,g[b*3+1]=m.g,g[b*3+2]=m.b}M.dispose(),p.setAttribute("color",new Ie(g,3));let T=new Le(p,new $i({vertexColors:!0,roughness:.6}));return T.castShadow=!0,T.receiveShadow=!1,T}n.toy=(f,l,p,x)=>{let g=t.n;if(f==="add"){n.ball&&n.toy("remove");let m=h(!!x),M=e.yawFrom(n.u,n.v),S=Pe(n.u+Math.sin(M)*1.1,.3,g-.3),y=Pe(n.v+Math.cos(M)*1.1,.3,g-.3);i.add(m),m.position.set(S,2.4,y),n.ball={m,fx:S,fz:y,tx:S,tz:y,fy:2.4,t:0,dur:.55,out:-1,roll:0}}else if(f==="to"&&n.ball){let m=n.ball,M=e.yawFrom(l,p);m.fx=m.m.position.x,m.fz=m.m.position.z,m.fy=m.m.position.y,m.tx=Pe(l+Math.sin(M)*.66,.3,g-.3),m.tz=Pe(p+Math.cos(M)*.66,.3,g-.3),m.t=0,m.dur=.8}else f==="remove"&&n.ball&&n.ball.out<0&&(n.ball.out=0)};function u(f){let l=n.ball;if(!l)return!1;if(l.out>=0)return l.out+=f/.3,l.m.scale.setScalar(Math.max(.001,1-l.out)),l.out>=1&&(i.remove(l.m),l.m.geometry.dispose(),l.m.material.dispose(),n.ball=null),!0;if(l.t>=l.dur)return!1;l.t=Math.min(l.dur,l.t+f);let p=l.t/l.dur,x=1-Math.pow(1-p,2.4),g=_e(l.fx,l.tx,x),m=_e(l.fz,l.tz,x),M=Math.abs(Math.sin(p*Math.PI*2.5))*.75*(1-p)*(1-p),S=Math.hypot(g-l.m.position.x,m-l.m.position.z);return l.m.position.set(g,.19+_e(Math.max(0,l.fy-.19),0,Math.min(1,p*3))+M,m),S>1e-4&&Math.hypot(l.tx-l.fx,l.tz-l.fz)>.001&&l.m.rotateOnWorldAxis(s.set(l.tz-l.fz,0,-(l.tx-l.fx)).normalize(),S/.19),!0}n.update=(f,l,p,x)=>{let g=n.m;if(!g)return!1;let m=n.S,M=t.n,S=p.pose||"sit",y=!1,I=!1,T=n.u,b=n.v,w=n.yaw,_=!1;if(S!==n.pose){let wt=n.pose;n.pose=S,_=!0,Wa[S]?n.want=-Math.PI/2:Xd[S]&&(!wt||!Xd[wt])&&(n.faceCam=S==="sleep"?2:1)}n.gest!==(p.gest||null)&&(n.gest=p.gest||null,n.gestT=0,n.gest==="ear"&&(n.ear=.001)),n.gest&&(n.gestT+=f),n.trick&&(n.trickT+=f,n.trickT>(ev[n.trick]||1.5)+.4&&(n.trick=null));let v=n.move;if(v){v.t+=f;let wt=mi((v.t-v.wait)/Math.max(.05,v.dur-v.wait)),ee=_e(wt,Gr(wt),.65),Kt=a(_e(v.fu,v.tu,ee),_e(v.fv,v.tv,ee));n.u=Kt[0],n.v=Kt[1];let ne=v.tu-n.u,en=v.tv-n.v;!v.small&&Math.hypot(ne,en)>.1&&(n.want=Math.atan2(ne,en)),v.t>=v.dur&&(n.u=v.tu,n.v=v.tv,n.move=null),I=!v.small,y=!0}let A=t.obstacles[0],F=p.expr==="eat"&&A&&Math.hypot(n.u-A.u,n.v-A.v)<1.4,D=e.yawFrom(n.u,n.v),U=p.expr==="happy";U&&!n.wasHappy&&!p.busy&&(n.faceCam=n.faceCam||1),n.move||(F?n.want=Math.atan2(A.u-n.u,A.v-n.v):n.ball&&(S==="bow"||S==="stand")&&p.busy?n.want=Math.atan2(n.ball.tx-n.u,n.ball.tz-n.v):!Wa[S]&&(n.sleep<.5||n.faceCam===2)&&(p.busy&&!n.faceCam&&(!n.wasBusy||v||_||Math.abs(ji(D,n.want))>.9)&&(n.faceCam=1),n.faceCam&&(n.want=D+(n.faceCam===2?Math.sin(l*7.3)>0?.5:-.5:0))),n.faceCam=0),n.wasBusy=!!p.busy,n.wasHappy=U;let G=ji(n.want,n.yaw),P=!v||v.small,O=P&&Math.abs(G)>tv,k=P?3.8*(O?1-.85*Math.max(n.sit,n.lie):1):Math.max(4.2,v.turn/Math.max(.12,v.wait)*1.25);n.yaw+=x?G:Pe(G*8,-k,k)*f,Math.abs(G)>.01&&(y=!0);{let wt=n.u-T,ee=n.v-b,Kt=Math.cos(n.yaw),ne=Math.sin(n.yaw);n.mv[0]=(wt*Kt-ee*ne)/m,n.mv[1]=(wt*ne+ee*Kt)/m,n.mv[2]=n.yaw-w}let J=0,X=0,ct=0,At=0,mt=0,Z=null,lt=0,vt=p.expr==="happy"?1:0,pt=p.wag?1:0,zt=p.expr==="eat"?1:0,Nt=p.expr==="sad"?1:0,Xt=0,jt=null,ht=0,Mt=0,N=0,Ot=0,ut=!0,Tt=0,Et=null,Zt=0,Ft=0,L=0,E=0,Q=0,rt=0,j=0,q=0,it=0,st=0,dt=0,_t=0,at=0,xt=0,gt=0,Dt=0,yt=0;switch(S){case"sit":case"lean":J=1;break;case"down":X=1;break;case"bdown":X=1,ut=!1;break;case"sleep":X=1,Ot=1;break;case"side":X=1,Tt=nv,Zt=1,Ft=1,lt=1,j=1,vt=1,pt=1,Z=.4,ut=!1;break;case"beg":J=1,ct=1,lt=1;break;case"cheer":J=1,ct=1,lt=2,vt=1;break;case"bow":At=1,pt=1;break;case"bsit":J=1,ut=!1;break;case"bup":J=1,ut=!1,Z=-.4;break}(p.sleeping||p.expr==="sleep")&&(Ot=X?1:Ot),F?(n.eatT+=f,J=0,ct=0,mt=n.eatT%1.8<.95?1:0,y=!0):n.eatT=0;let Pt=n.gest,qt=n.gestT,te=wt=>Math.sin(Math.PI*mi(qt/wt));if(Pt==="look")N=Math.sin(qt/1.8*Math.PI*2)*.6,ut=!1;else if(Pt==="yawn"){let wt=te(1.6);Xt=wt>.35?1:0,jt=wt>.5?"closed":null,Z=-.3*wt}else if(Pt==="shake")n.shake=te(.8),jt=n.shake>.3?"closed":null;else if(Pt==="scratch"){let wt=te(1.7);Q=wt>.1?1:0,Mt=-.32*wt,at=.12*wt,N=.1*wt+.02*Math.sin(qt*30)*wt,jt=wt>.3?"smile":null,it=.06*wt,ut=!1}else if(Pt==="tailup")rt=1;else if(Pt==="pant")ht=1,pt=1;else if(Pt==="lick")dt=mi(qt/.9);else if(Pt==="stretch"){let wt=te(1.9);At=wt>.25?1:0,jt=wt>.45?"closed":null}else if(Pt==="sniff")mt=te(1.6)>.2?.9:0,N=.1*Math.sin(qt*8),ut=!1;else if(Pt==="lookup")Z=-.45*te(1.3),ut=!1;else if(Pt==="groom"){let wt=qt/2.4,ee=(Kt,ne)=>Gr(mi((wt-Kt)/(ne-Kt)));xt=ee(0,.12)*(1-ee(.88,1)),wt>.17&&wt<.47&&(Dt=.5-.5*Math.cos((wt-.17)/.1*Math.PI*2),_t=1),gt=wt<.5?0:wt<.56?ee(.5,.56):wt<.66?1-.85*ee(.56,.66):wt<.76?.15+.93*ee(.66,.76):1.08*(1-ee(.76,.88)),Mt=-(.09*ee(0,.12)*(1-ee(.5,.6))+.16*ee(.5,.6)*(1-ee(.8,1))),jt=n.groom>.3?"closed":null,ut=!1}else Pt==="sway"&&(yt=te(2.4));Pt!=="shake"&&(n.shake=0);let V=n.trick,W=n.trickT;if(V){let wt=(Kt,ne)=>Gr(mi((W-Kt)/(ne-Kt))),ee=(Kt,ne,en,oe)=>wt(Kt,ne)*(1-wt(en,oe));if(vt=1,Tt=0,Zt=0,j=0,V==="sit")J=1,X=0,W>=.3&&W-f<.3&&(n.land=1);else if(V==="paw")J=1,X=0,L=ee(.05,.32,1.2,1.5);else if(V==="punch")J=1,X=0,L=W<1.4?Math.abs(Math.sin(W/.35*Math.PI/2)):0,E=.4;else if(V==="down")X=1,J=0;else if(V==="high")J=1,X=0,L=ee(.05,.38,1.12,1.45),E=1;else if(V==="roll"){let Kt=wt(.14,1.16),ne=Math.sin(Math.PI*Kt);X=1,J=0,Et=-2*Math.PI*Kt,Zt=Ft=ne>.2?1:0,q=.3*ne,lt=1,pt=1}else if(V==="bow")At=1,J=0,X=0,mt=.5*ee(.3,.5,.9,1.1);else if(V==="stretch")At=1,J=0,X=0,jt="closed";else if(V==="dance"){let Kt=wt(0,.18)*(1-wt(1.44,1.62)),ne=Math.sin(W/.72*Math.PI*2);J=1,X=0,ct=1,lt=2.6,it=-.175*ne*Kt,st=.05*Math.abs(ne)*Kt,Mt=.09*ne*Kt,N=-.2*ne*Kt}else if(V==="bang"){let Kt=Math.pow(mi((W-.33)/.42),2.4)*(1-wt(1.62,2.08));it=.14*Math.sin(Math.PI*mi(W/.4))*(1-mi((W-.3)/.12)),Et=iv*Kt,X=Kt>.1?1:0,J=X?0:1,Zt=Kt>.25?1:0,Ft=0,Kt>.5&&(Ot=1,vt=0,jt="closed",_t=1),W>=.75&&W-f<.75&&(n.land=1)}else(V==="bigjump"||V==="spin")&&(J=0,X=0);y=!0}let z=n.jump>=0||n.jumpWait>0;(I||z&&!V)&&(J=0,X=0,ct=0,At=z?0:At),Math.abs(G)>.3&&!I&&V!=="roll"&&V!=="bang"&&((n.sit<.5||O)&&(J=0),(n.lie<.5||O)&&(X=0),ct=0),Et==null&&Tt!==0&&!(X===1&&n.lie>.55)&&(Tt=0,Zt=0,Ft=0,j=0);let B=Et==null&&Tt===0&&Math.abs(n.rollA)>.35;B&&(X=1,J=0,ct=0,At=0);let Y=x?1:ei(f,5),nt=x?1:ei(f,7),ft=n.sit+n.lie+n.beg+n.bow+n.drop;n.sit=_e(n.sit,J,Y),n.lie=_e(n.lie,X,nt),n.sleep=_e(n.sleep,Ot,nt),n.beg=_e(n.beg,ct,nt),n.bow=_e(n.bow,At,nt),n.drop=_e(n.drop,mt,nt),n.sad=_e(n.sad,Nt,Y),Math.abs(n.sit+n.lie+n.beg+n.bow+n.drop-ft)>2e-4&&(y=!0);{let wt=x?1:ei(f,12),ee=n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side;Et!=null?n.rollA=Et:(Math.abs(n.rollA)>Math.PI&&(n.rollA-=Math.sign(n.rollA)*Math.PI*2),n.rollA=_e(n.rollA,Tt,x?1:ei(f,Tt?5:8)),Math.abs(n.rollA-Tt)<.002&&(n.rollA=Tt)),n.free=_e(n.free,Zt,nt),n.curl=_e(n.curl,Ft,nt),n.pawUp=_e(n.pawUp,L,wt),n.pawHigh=_e(n.pawHigh,E,wt),n.scr=_e(n.scr,Q,wt),n.tailUp=_e(n.tailUp,rt,nt),n.tailBack=_e(n.tailBack,j,nt),n.side=_e(n.side,q,wt);let Kt=n.groom+n.wipe;n.groom=_e(n.groom,xt,wt),n.wipe=_e(n.wipe,gt,x?1:ei(f,20)),(Math.abs(n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side-ee)>2e-4||Q||it||st||dt>0&&dt<1||Math.abs(n.groom+n.wipe-Kt)>2e-4||xt||yt)&&(y=!0)}let St=t.bed,Rt=Math.hypot(n.u-St.u,n.v-St.v)<.7,Ht=n.bedY;n.bedY=_e(n.bedY,Rt?.17:0,nt),Math.abs(n.bedY-Ht)>1e-4&&(y=!0);let $t=0,Se=0,ve=0;if(n.jumpWait>0)n.jumpWait-=f,n.jumpWait<=0&&(n.jumpWait=0,n.jump=0),y=!0;else if(n.jump>=0){n.jump+=f/n.jumpDur;let wt=n.jump;wt>=1?(n.jump=-1,n.land=1,n.spinning=!1):($t=(wt<.2?0:2*((wt-.2)/.8)*(1-(wt-.2)/.8))*n.jumpH,Se=x?0:wt<.2?Math.sin(wt/.2*Math.PI/2):Math.max(0,1-(wt-.2)*7),n.spinning&&(ve=Math.PI*2*Gr(mi((wt-.15)/.75)))),y=!0}n.land>0&&(n.land=Math.max(0,n.land-f/.3),y=!0),B&&($t=0,Se=0);let Me=ji(e.yawFrom(n.u,n.v),n.yaw),ze=!I&&n.lie<.5&&ut&&n.drop<.3,ae=x?1:ei(f,5);n.lookAt=_e(n.lookAt,ze&&Math.abs(Me)<2?Pe(Me,-.7,.7):0,ae);let ot=e.elevFrom(n.u,Yn*.8+n.bedY,n.v);n.pitch=_e(n.pitch,(Z??(ze&&Math.abs(Me)<1.6?-Pe(ot*.6,-.1,.34):0))+at,ae),n.tilt>=0&&(n.tilt+=f,n.tilt>=1?n.tilt=-1:(Mt+=.3*Math.sin(Math.PI*n.tilt)*(Math.sin(l*3.1)>=0,1),y=!0)),n.lean=_e(n.lean,n.leanTo,ae),l>n.earAt&&!x&&!Pt&&(n.ear=.001,n.earAt=l+4+Math.random()*6),n.ear>0&&(n.ear+=f/.7,n.ear>=1&&(n.ear=0),y=!0);let Lt=n.shake?Math.sin(l*46)*.06*n.shake:0;n.shake&&(y=!0);let Jt=Hh(g,n.rollA,n.lie,n.ro);return n.g.position.set(n.u,0,n.v),n.g.rotation.y=n.yaw+ve+Lt,g.position.set((Jt.x+n.side)*m,n.bedY+(Jt.y+st)*m,0),g.rotation.set(0,0,n.rollA+it+Lt*.8),g.scale.setScalar(m),Ha(g,l,f,{sit:n.sit,lie:n.lie,sleep:n.sleep,happy:vt,yaw:n.lookAt+N+.32*n.lean,pitch:n.pitch,roll:Mt+.1*n.lean,ear:n.ear,calm:x,dx:n.mv[0],dz:n.mv[1],dth:n.mv[2],air:$t/m,crouch:Se,land:x?0:n.land,beg:n.beg,paw:lt,bow:n.bow,headDrop:n.drop,chew:zt,mouth:Xt,eyes:jt,wag:pt,sad:n.sad,pant:ht,free:n.free,curl:n.curl,pawUp:n.pawUp,pawHigh:n.pawHigh,scratch:n.scr,tailUp:n.tailUp,tailBack:n.tailBack,lick:dt,tongue:_t,headOff:Jt.head,rolled:Math.abs(Math.sin(n.rollA/2)),groom:n.groom,wipe:n.wipe,nib:Dt,tailSway:yt}),u(f)&&(y=!0),(vt||pt||zt||lt&&n.beg>.3)&&(y=!0),n.air=$t,y};let d=new Ae;return n.points=f=>{f.feet.set(n.u,n.bedY,n.v),f.mid&&f.mid.set(n.u,Yn*.5+n.bedY,n.v);let l=n.m&&n.m.userData.rig3;if(!l)return f.head.set(n.u,Yn*.7,n.v),f.mouth.copy(f.head),f.top.set(n.u,Yn,n.v),f;l.head.updateWorldMatrix(!0,!1),l.head.getWorldPosition(f.head),l.head.getWorldQuaternion(d);{let p=n.m.userData.size.mouth||j_;f.mouth.set(p[0],p[1],p[2]).multiplyScalar(n.S).applyQuaternion(d).add(f.head)}return f.top.copy(f.head),f.top.y+=(n.m.userData.size.topY||.36)*n.S,f},n.petScene=n.g,n.dispose=()=>{n.m&&(Ga(n.m),n.g.remove(n.m),n.m=null),n.ball&&(i.remove(n.ball.m),n.ball.m.geometry.dispose(),n.ball.m.material.dispose(),n.ball=null),i.remove(n.g)},n}var qh=Wh;var Zd="r8";function sv(i){let t=i.canvas,e=new ea({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.outputColorSpace=$e,e.shadowMap.enabled=!0,e.shadowMap.type=Zl,e.toneMapping=Kl,e.toneMappingExposure=1,e.setClearColor(0,0);let n=Math.min(8,e.capabilities.getMaxAnisotropy()),s=new sr,r=Yf(s,n),o=$f(r),a=Xh(s,r,o),c=[],h=new Vn(4,4,{samples:0,minFilter:bn,magFilter:bn,generateMipmaps:!1}),u=new It,d=new C,f=Math.tan(Yr*Qi/2),l={feet:new C,mid:new C,head:new C,mouth:new C,top:new C},p=()=>({x:0,y:0,z:0}),x={feet:p(),mid:p(),head:p(),mouth:p(),top:p(),ppu:1,active:!1},g={u:0,v:0,y:0},m=0,M=!0,S=!1,y=!1,I=1,T=1,b=!0,w={version:Zd,lost:!1},_=P=>{P.preventDefault(),w.lost=!0,i.onLost&&i.onLost()};t.addEventListener("webglcontextlost",_);function v(){e.getDrawingBufferSize(u),A(a,h);for(let P of c)P&&P.P.m&&A(P.P,P.rt)}function A(P,O){if(!P.m)return;let k=o.cam;(O.width!==u.x||O.height!==u.y)&&O.setSize(u.x,u.y),d.set(P.u,Yn*.5+P.bedY+(P.air||0),P.v);let J=k.position.distanceTo(d),X=-d.applyMatrix4(k.matrixWorldInverse).z;qh.setPetView(P.m,O.texture,u.x,u.y,u.y/(2*f*J),.9,X-1.3,X+1.3),k.layers.set(qh.PET_ID_LAYER),e.setRenderTarget(O),e.setClearColor(0,1),e.render(P.petScene,k),e.setClearColor(0,0),e.setRenderTarget(null),k.layers.set(0)}function F(){e.setPixelRatio(Pe(Math.min(I,2)*T,.5,2)),e.setSize(o.W,o.H,!1)}function D(){S||!y||w.lost||(v(),e.render(s,o.cam))}w.resize=(P,O,k)=>{o.resize(Math.round(P),Math.round(O)),I=k>0?k:1,F()},w.setQuality=(P,O)=>{T=Pe(P||1,.5,1),F(),O!=null&&!!O!==b&&(b=!!O,r.lights.sun.castShadow=b,e.shadowMap.needsUpdate=!0,r.dirty=!0),D()},w.setRoom=P=>{let O=r.n,k=!r.room;r.set(P),a.light();for(let J of c)J&&J.P.light();(k||r.n!==O)&&(M=!0)},w.setTod=P=>{r.setTod(P),a.light();for(let O of c)O&&O.P.light()},w.setBowl=(P,O)=>r.setBowl(P,O),w.setPhoto=P=>r.setPhoto(P),w.setPet=(P,O)=>{a.mount(P,O),r.dirty=!0},w.moveTo=(P,O,k)=>a.moveTo(P,O,k),w.event=(P,O)=>a.event(P,O),w.toy=(P,O,k,J)=>a.toy(P,O,k,J),w.setLean=P=>a.setLean(P),w.orbit=(P,O)=>o.orbit(P,O),w.turn=P=>o.turn(P),w.setZoom=P=>{o.z=Pe(+P||0,0,1)},w.setView=(P,O)=>o.setView(P,O),w.setQuarter=P=>o.setQuarter(P),w.view=()=>({az:o.az,el:o.el,z:o.z,quarter:o.quarter(),turned:o.turned()}),w.snap=()=>{M=!0},w.pet=()=>({u:a.u,v:a.v,yaw:a.yaw,moving:!!a.move});let U=P=>(c[P]||(c[P]={P:Xh(s,r,o),rt:new Vn(4,4,{samples:0,minFilter:bn,magFilter:bn,generateMipmaps:!1})}),c[P]);w.setMate=(P,O,k)=>{U(P).P.mount(O,k),r.dirty=!0},w.dropMate=P=>{let O=c[P];if(O){for(O.P.dispose(),O.rt.dispose(),c[P]=null;c.length&&!c[c.length-1];)c.pop();r.dirty=!0}},w.mateTo=(P,O,k,J)=>{let X=c[P];X&&X.P.moveTo(O,k,J)},w.mateEvent=(P,O,k)=>{let J=c[P];J&&J.P.event(O,k)},w.swapMate=P=>{let O=c[P];if(!O||!O.P.m)return!1;let k=O.P;if(O.P=a,a=k,a.setLean(null),O.P.setLean(null),a.ball||O.P.ball){let J=O.P.ball;O.P.ball=a.ball,a.ball=J}return!0},w.mates=()=>c.map(P=>P&&P.P.m?{u:P.P.u,v:P.P.v,yaw:P.P.yaw,moving:!!P.P.move}:null);let G=p();return w.mateAt=(P,O)=>{let k=-1,J=1/0;return c.forEach((X,ct)=>{if(!X||!X.P.m)return;o.project(X.P.u,Yn*.5+X.P.bedY,X.P.v,G);let At=o.ppu(G.z)*Yn*.62,mt=Math.hypot(P-G.x,O-G.y);mt<At&&mt<J&&(J=mt,k=ct)}),k},w.frame=(P,O,k)=>{if(S)return x;O=O||{};let J=!!O.calm;P=Pe(+P||0,0,.1),m+=P;let X=!1;M&&(g.u=a.u,g.v=a.v,g.y=a.bedY,o.snap(),o.update(0,g,!0),r.update(0,m,o.cam,!0,!0),o.snap(),o.update(0,g,!0),M=!1,X=!0),a.update(P,m,O,J)&&(X=!0);for(let ct=0;ct<c.length;ct++){let At=c[ct];if(!At||!At.P.m)continue;let mt=O.mates&&O.mates[ct]||{};At.P.update(P,m,{pose:mt.pose,expr:mt.expr,sleeping:mt.sleeping,busy:!1,gest:mt.gest,wag:mt.wag,calm:J},J)&&(X=!0)}return g.u=a.u,g.v=a.v,g.y=a.bedY,o.update(P,g,J)&&(X=!0),r.update(P,m,o.cam,J,!1)&&(X=!0),a.points(l),o.project(l.feet.x,l.feet.y,l.feet.z,x.feet),o.project(l.head.x,l.head.y,l.head.z,x.head),o.project(l.mouth.x,l.mouth.y,l.mouth.z,x.mouth),o.project(l.top.x,l.top.y,l.top.z,x.top),o.project(l.mid.x,l.mid.y,l.mid.z,x.mid),x.ppu=o.ppu(x.mid.z),k!==!1&&(v(),e.render(s,o.cam),y=!0),x.active=X,x},w.dispose=()=>{if(!S){S=!0,t.removeEventListener("webglcontextlost",_);try{for(let P of c)P&&(P.P.dispose(),P.rt.dispose());a.dispose(),r.dispose(),h.dispose(),e.dispose(),e.getContext().isContextLost()||e.forceContextLoss()}catch{}}},w._={renderer:e,scene:s,R:r,C:o,get P(){return a},mates:c},w}return jd(rv);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
