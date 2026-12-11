/* うちのこ日和：3D の おへや（src/room3d/）と Three.js 0.170.0（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */
var UchinokoRoom3D=(()=>{var ka=Object.defineProperty;var Vf=Object.getOwnPropertyDescriptor;var Gf=Object.getOwnPropertyNames;var Hf=Object.prototype.hasOwnProperty;var Oh=(i,t)=>{for(var e in t)ka(i,e,{get:t[e],enumerable:!0})},Wf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Gf(t))!Hf.call(i,s)&&s!==e&&ka(i,s,{get:()=>t[s],enumerable:!(n=Vf(t,s))||n.enumerable});return i};var Xf=i=>Wf(ka({},"__esModule",{value:!0}),i);var $y={};Oh($y,{VERSION:()=>kf,create:()=>Jy,supports:()=>zf});var qf=0,kh=1,Yf=2;var ed=1,Gl=2,_i=3,ki=0,cn=1,We=2,Bi=0,Hs=1,Vh=2,Gh=3,Hh=4,Zf=5,cs=100,Kf=101,Jf=102,$f=103,Qf=104,jf=200,tp=201,ep=202,np=203,bc=204,Sc=205,ip=206,sp=207,rp=208,op=209,ap=210,cp=211,lp=212,hp=213,up=214,wc=0,Tc=1,Ac=2,Ys=3,Ec=4,Cc=5,Rc=6,Ic=7,nd=0,dp=1,fp=2,zi=0,pp=1,mp=2,gp=3,xp=4,_p=5,yp=6,Hl=7,Wh="attached",vp="detached",id=300,Zs=301,Ks=302,Pc=303,Dc=304,ha=306,wr=1e3,vi=1001,Fc=1002,Rn=1003,Mp=1004;var so=1005;var Cn=1006,Va=1007;var us=1008;var Si=1009,sd=1010,rd=1011,Tr=1012,Wl=1013,ds=1014,ii=1015,Br=1016,Xl=1017,ql=1018,Js=1020,od=35902,ad=1021,cd=1022,Un=1023,ld=1024,hd=1025,Ws=1026,$s=1027,ud=1028,Yl=1029,dd=1030,Zl=1031;var Kl=1033,Po=33776,Do=33777,Fo=33778,Lo=33779,Lc=35840,Uc=35841,Nc=35842,Bc=35843,zc=36196,Oc=37492,kc=37496,Vc=37808,Gc=37809,Hc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,Kc=37816,Jc=37817,$c=37818,Qc=37819,jc=37820,tl=37821,Uo=36492,el=36494,nl=36495,fd=36283,il=36284,sl=36285,rl=36286;var No=2300,ol=2301,Ga=2302,Xh=2400,qh=2401,Yh=2402;var bp=3200,Sp=3201;var Jl=0,wp=1,Ni="",Ze="srgb",sr="srgb-linear",ua="linear",De="srgb";var As=7680;var Zh=519,Tp=512,Ap=513,Ep=514,pd=515,Cp=516,Rp=517,Ip=518,Pp=519,Kh=35044;var Jh="300 es",Mi=2e3,Bo=2001,Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,yr=Math.PI/180,Ar=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function $l(i,t){return(i%t+t)%t}function Dp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fp(i,t,e){return i!==t?(e-i)/(t-i):0}function vr(i,t,e){return(1-e)*i+e*t}function Lp(i,t,e,n){return vr(i,t,1-Math.exp(-e*n))}function Up(i,t=1){return t-Math.abs($l(i,t*2)-t)}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Op(i,t){return i+Math.random()*(t-i)}function kp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&($h=i);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gp(i){return i*yr}function Hp(i){return i*Ar}function Wp(i){return(i&i-1)===0&&i!==0}function Xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),l=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*d,a*h);break;case"YZY":i.set(c*d,a*u,c*f,a*h);break;case"ZXZ":i.set(c*f,c*d,a*u,a*h);break;case"XZX":i.set(a*u,c*p,c*l,a*h);break;case"YXY":i.set(c*l,a*u,c*p,a*h);break;case"ZYZ":i.set(c*p,c*l,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var md={DEG2RAD:yr,RAD2DEG:Ar,generateUUID:Xi,clamp:an,euclideanModulo:$l,mapLinear:Dp,inverseLerp:Fp,lerp:vr,damp:Lp,pingpong:Up,smoothstep:Np,smootherstep:Bp,randInt:zp,randFloat:Op,randFloatSpread:kp,seededRandom:Vp,degToRad:Gp,radToDeg:Hp,isPowerOfTwo:Wp,ceilPowerOfTwo:Xp,floorPowerOfTwo:qp,setQuaternionFromProperEuler:Yp,normalize:_n,denormalize:ks},Rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],f=n[7],d=n[2],l=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],w=s[4],_=s[7],P=s[2],M=s[5],T=s[8];return r[0]=o*x+a*v+c*P,r[3]=o*g+a*w+c*M,r[6]=o*m+a*_+c*T,r[1]=h*x+u*v+f*P,r[4]=h*g+u*w+f*M,r[7]=h*m+u*_+f*T,r[2]=d*x+l*v+p*P,r[5]=d*g+l*w+p*M,r[8]=d*m+l*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=u*o-a*h,d=a*c-u*r,l=h*r-o*c,p=e*f+n*d+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*h-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=l*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new fe;function gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zp(){let i=zo("canvas");return i.style.display="block",i}var Qh={};function xr(i){i in Qh||(Qh[i]=!0,console.warn(i))}function Kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $p(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var we={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jh=[.64,.33,.3,.6,.15,.06],tu=[.2126,.7152,.0722],eu=[.3127,.329],nu=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[sr]:{primaries:jh,whitePoint:eu,transfer:ua,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:tu,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:jh,whitePoint:eu,transfer:De,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:tu,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});var Es,al=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=zo("canvas")),Es.width=t.width,Es.height=t.height;let n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,Oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jp=0,Sn=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Cn,o=us,a=Un,c=Si,h=i.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Xi(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wr:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wr:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=id;Sn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],d=c[1],l=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+l+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,_=(l+1)/2,P=(m+1)/2,M=(u+d)/4,T=(f+x)/4,b=(p+g)/4;return w>_&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=T/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=b/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((h+l+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Te=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],l=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=l,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==d||h!==l||u!==p){let g=1-a,m=c*d+h*l+u*p+f*x,v=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let P=Math.sqrt(w),M=Math.atan2(P,m*v);g=Math.sin(g*M)/P,a=Math.sin(a*M)/P}let _=a*v;if(c=c*g+d*_,h=h*g+l*_,u=u*g+p*_,f=f*g+x*_,g===1-a){let P=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=P,h*=P,u*=P,f*=P}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o],d=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+u*f+c*l-h*d,t[e+1]=c*p+u*d+h*f-a*l,t[e+2]=h*p+u*l+a*d-c*f,t[e+3]=u*p-a*f-c*d-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"YXZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"ZXY":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"ZYX":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"YZX":this._x=d*u*f+h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f-d*l*p;break;case"XZY":this._x=d*u*f-h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f+d*l*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(u-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(n>a&&n>f){let l=2*Math.sqrt(1+n-a-f);this._w=(u-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-n-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+u)/l}else{let l=2*Math.sqrt(1+f-n-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+u)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),f=Math.sin((1-e)*u)/h,d=Math.sin(e*u)/h;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*u,this.y=n+c*u+a*h-r*f,this.z=s+c*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new C,su=new Te,Gi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),oo.subVectors(this.max,dr),Cs.subVectors(t.a,dr),Rs.subVectors(t.b,dr),Is.subVectors(t.c,dr),Ii.subVectors(Rs,Cs),Pi.subVectors(Is,Rs),es.subVectors(Cs,Is);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-es.z,es.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,es.z,0,-es.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-es.y,es.x,0];return!qa(e,Cs,Rs,Is,oo)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,Cs,Rs,Is,oo))?!1:(ao.crossVectors(Ii,Pi),e=[ao.x,ao.y,ao.z],qa(e,Cs,Rs,Is,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fi=[new C,new C,new C,new C,new C,new C,new C,new C],Hn=new C,ro=new Gi,Cs=new C,Rs=new C,Is=new C,Ii=new C,Pi=new C,es=new C,dr=new C,oo=new C,ao=new C,ns=new C;function qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),h=e.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var tm=new Gi,fr=new C,Ya=new C,fs=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Ya)),this.expandByPoint(fr.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new C,Za=new C,co=new C,Di=new C,Ka=new C,lo=new C,Ja=new C,Vo=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Za.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(co),a=Di.dot(this.direction),c=-Di.dot(co),h=Di.lengthSq(),u=Math.abs(1-o*o),f,d,l,p;if(u>0)if(f=o*c-a,d=o*a-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let x=1/u;f*=x,d*=x,l=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),l=d*(d+2*c)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Za).addScaledVector(co,d),l}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){Ka.subVectors(e,t),lo.subVectors(n,t),Ja.crossVectors(Ka,lo);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let c=a*this.direction.dot(lo.crossVectors(Di,lo));if(c<0)return null;let h=a*this.direction.dot(Ka.cross(Di));if(h<0||c+h>o)return null;let u=-a*Di.dot(Ja);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,o,a,c,h,u,f,d,l,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,u,f,d,l,p,x,g)}set(t,e,n,s,r,o,a,c,h,u,f,d,l,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=u,m[10]=f,m[14]=d,m[3]=l,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,l=o*f,p=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=d-x*h,e[9]=-a*c,e[2]=x-d*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,l=c*f,p=h*u,x=h*f;e[0]=d+x*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=l*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,l=c*f,p=h*u,x=h*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,l=o*f,p=a*u,x=a*f;e[0]=c*u,e[4]=p*h-l,e[8]=d*h+x,e[1]=c*f,e[5]=x*h+d,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*u,e[4]=x-d*f,e[8]=p*f+l,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=l*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=d*f+x,e[5]=o*u,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Fi.crossVectors(n,An),Fi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Fi.crossVectors(n,An)),Fi.normalize(),ho.crossVectors(An,Fi),s[0]=Fi.x,s[4]=ho.x,s[8]=An.x,s[1]=Fi.y,s[5]=ho.y,s[9]=An.y,s[2]=Fi.z,s[6]=ho.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],f=n[5],d=n[9],l=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],w=n[7],_=n[11],P=n[15],M=s[0],T=s[4],b=s[8],S=s[12],y=s[1],A=s[5],I=s[9],D=s[13],L=s[2],q=s[6],k=s[10],$=s[14],K=s[3],at=s[7],Q=s[11],pt=s[15];return r[0]=o*M+a*y+c*L+h*K,r[4]=o*T+a*A+c*q+h*at,r[8]=o*b+a*I+c*k+h*Q,r[12]=o*S+a*D+c*$+h*pt,r[1]=u*M+f*y+d*L+l*K,r[5]=u*T+f*A+d*q+l*at,r[9]=u*b+f*I+d*k+l*Q,r[13]=u*S+f*D+d*$+l*pt,r[2]=p*M+x*y+g*L+m*K,r[6]=p*T+x*A+g*q+m*at,r[10]=p*b+x*I+g*k+m*Q,r[14]=p*S+x*D+g*$+m*pt,r[3]=v*M+w*y+_*L+P*K,r[7]=v*T+w*A+_*q+P*at,r[11]=v*b+w*I+_*k+P*Q,r[15]=v*S+w*D+_*$+P*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],u=t[2],f=t[6],d=t[10],l=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*h*f-r*a*d+n*h*d+s*a*l-n*c*l)+x*(+e*c*l-e*h*d+r*o*d-s*o*l+s*h*u-r*c*u)+g*(+e*h*f-e*a*l-r*o*f+n*o*l+r*a*u-n*h*u)+m*(-s*a*u-e*c*f+e*a*d+s*o*f-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=t[9],d=t[10],l=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=f*g*h-x*d*h+x*c*l-a*g*l-f*c*m+a*d*m,w=p*d*h-u*g*h-p*c*l+o*g*l+u*c*m-o*d*m,_=u*x*h-p*f*h+p*a*l-o*x*l-u*a*m+o*f*m,P=p*f*c-u*x*c-p*a*d+o*x*d+u*a*g-o*f*g,M=e*v+n*w+s*_+r*P;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=v*T,t[1]=(x*d*r-f*g*r-x*s*l+n*g*l+f*s*m-n*d*m)*T,t[2]=(a*g*r-x*c*r+x*s*h-n*g*h-a*s*m+n*c*m)*T,t[3]=(f*c*r-a*d*r-f*s*h+n*d*h+a*s*l-n*c*l)*T,t[4]=w*T,t[5]=(u*g*r-p*d*r+p*s*l-e*g*l-u*s*m+e*d*m)*T,t[6]=(p*c*r-o*g*r-p*s*h+e*g*h+o*s*m-e*c*m)*T,t[7]=(o*d*r-u*c*r+u*s*h-e*d*h-o*s*l+e*c*l)*T,t[8]=_*T,t[9]=(p*f*r-u*x*r-p*n*l+e*x*l+u*n*m-e*f*m)*T,t[10]=(o*x*r-p*a*r+p*n*h-e*x*h-o*n*m+e*a*m)*T,t[11]=(u*a*r-o*f*r-u*n*h+e*f*h+o*n*l-e*a*l)*T,t[12]=P*T,t[13]=(u*x*s-p*f*s+p*n*d-e*x*d-u*n*g+e*f*g)*T,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*T,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,u=o+o,f=a+a,d=r*h,l=r*u,p=r*f,x=o*u,g=o*f,m=a*f,v=c*h,w=c*u,_=c*f,P=n.x,M=n.y,T=n.z;return s[0]=(1-(x+m))*P,s[1]=(l+_)*P,s[2]=(p-w)*P,s[3]=0,s[4]=(l-_)*M,s[5]=(1-(d+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+w)*T,s[9]=(g-v)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let h=1/r,u=1/o,f=1/a;return Wn.elements[0]*=h,Wn.elements[1]*=h,Wn.elements[2]*=h,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mi){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),l,p;if(a===Mi)l=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Bo)l=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi){let c=this.elements,h=1/(e-t),u=1/(n-s),f=1/(o-r),d=(e+t)*h,l=(n+s)*u,p,x;if(a===Mi)p=(o+r)*f,x=-2*f;else if(a===Bo)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new C,Wn=new ue,em=new C(0,0,0),nm=new C(1,1,1),Fi=new C,ho=new C,An=new C,ru=new ue,ou=new Te,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],f=s[2],d=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,au=new C,Ds=new Te,mi=new ue,uo=new C,pr=new C,sm=new C,rm=new Te,cu=new C(1,0,0),lu=new C(0,1,0),hu=new C(0,0,1),uu={type:"added"},om={type:"removed"},Fs={type:"childadded",child:null},$a={type:"childremoved",child:null},fn=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Nn,n=new Te,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new fe}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(pr,uo,this.up):mi.lookAt(uo,pr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(mi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),l.length>0&&(n.animations=l),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};fn.DEFAULT_UP=new C(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new C,gi=new C,Qa=new C,xi=new C,Ls=new C,Us=new C,du=new C,ja=new C,tc=new C,ec=new C,nc=new Re,ic=new Re,sc=new Re,ls=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),gi.subVectors(n,e),Qa.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(gi),c=Xn.dot(Qa),h=gi.dot(gi),u=gi.dot(Qa),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,l=(h*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-l-p,p,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,n),sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nc,r.x),o.addScaledVector(ic,r.y),o.addScaledVector(sc,r.z),o}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),gi.subVectors(t,e),Xn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Xn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Us.subVectors(r,n),ja.subVectors(t,n);let c=Ls.dot(ja),h=Us.dot(ja);if(c<=0&&h<=0)return e.copy(n);tc.subVectors(t,s);let u=Ls.dot(tc),f=Us.dot(tc);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ls,o);ec.subVectors(t,r);let l=Ls.dot(ec),p=Us.dot(ec);if(p>=0&&l<=p)return e.copy(r);let x=l*h-c*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(Us,a);let g=u*p-l*f;if(g<=0&&f-u>=0&&l-p>=0)return du.subVectors(r,s),a=(f-u)/(f-u+(l-p)),e.copy(s).addScaledVector(du,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(Ls,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},fo={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=$l(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rc(o,r,t+1/3),this.g=rc(o,r,t),this.b=rc(o,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return we.fromWorkingColorSpace(dn.copy(this),t),Math.round(an(dn.r*255,0,255))*65536+Math.round(an(dn.g*255,0,255))*256+Math.round(an(dn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Ze){we.fromWorkingColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(fo);let n=vr(Li.h,fo.h,e),s=vr(Li.s,fo.s,e),r=vr(Li.l,fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new bt;bt.NAMES=xd;var am=0,Hi=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Xi(),this.name="",this.blending=Hs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Sc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Sc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},In=class extends Hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Je=new C,po=new Rt,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kh&&(t.usage=this.usage),t}};var Ho=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},cm=0,Ln=new ue,oc=new fn,Ns=new C,En=new Gi,mr=new Gi,on=new C,Ae=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?Wo:Ho)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(En.min,mr.min),En.expandByPoint(on),on.addVectors(En.max,mr.max),En.expandByPoint(on)):(En.expandByPoint(mr.min),En.expandByPoint(mr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)on.fromBufferAttribute(a,h),c&&(Ns.fromBufferAttribute(t,h),on.add(Ns)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let b=0;b<n.count;b++)a[b]=new C,c[b]=new C;let h=new C,u=new C,f=new C,d=new Rt,l=new Rt,p=new Rt,x=new C,g=new C;function m(b,S,y){h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,b),l.fromBufferAttribute(r,S),p.fromBufferAttribute(r,y),u.sub(h),f.sub(h),l.sub(d),p.sub(d);let A=1/(l.x*p.y-p.x*l.y);isFinite(A)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(A),g.copy(f).multiplyScalar(l.x).addScaledVector(u,-p.x).multiplyScalar(A),a[b].add(x),a[S].add(x),a[y].add(x),c[b].add(g),c[S].add(g),c[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let b=0,S=v.length;b<S;++b){let y=v[b],A=y.start,I=y.count;for(let D=A,L=A+I;D<L;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new C,_=new C,P=new C,M=new C;function T(b){P.fromBufferAttribute(s,b),M.copy(P);let S=a[b];w.copy(S),w.sub(P.multiplyScalar(P.dot(S))).normalize(),_.crossVectors(M,S);let A=_.dot(c[b])<0?-1:1;o.setXYZW(b,w.x,w.y,w.z,A)}for(let b=0,S=v.length;b<S;++b){let y=v[b],A=y.start,I=y.count;for(let D=A,L=A+I;D<L;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,l=n.count;d<l;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,h=new C,u=new C,f=new C;if(t)for(let d=0,l=t.count;d<l;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(u),c.add(u),h.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,l=e.count;d<l;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),l=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?l=c[x]*a.data.stride+a.offset:l=c[x]*u;for(let m=0;m<u;m++)d[p++]=h[l++]}return new Ie(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],l=t(d,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let l=h[f];u.push(l.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,l=f.length;d<l;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new ue,is=new Vo,mo=new fs,pu=new C,go=new C,xo=new C,_o=new C,ac=new C,yo=new C,mu=new C,vo=new C,Fe=class extends fn{constructor(t=new Ae,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){yo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],f=r[c];u!==0&&(ac.fromBufferAttribute(f,t),o?yo.addScaledVector(ac,u):yo.addScaledVector(ac.sub(e),u))}e.add(yo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(mo.containsPoint(is.origin)===!1&&(is.intersectSphere(mo,pu)===null||is.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),is.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),w=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,P=w;_<P;_+=3){let M=a.getX(_),T=a.getX(_+1),b=a.getX(_+2);s=Mo(this,m,t,n,h,u,f,M,T,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),w=a.getX(g+1),_=a.getX(g+2);s=Mo(this,o,t,n,h,u,f,v,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),w=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,P=w;_<P;_+=3){let M=_,T=_+1,b=_+2;s=Mo(this,m,t,n,h,u,f,M,T,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=g,w=g+1,_=g+2;s=Mo(this,o,t,n,h,u,f,v,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function lm(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ki,a),c===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(vo);return h<e.near||h>e.far?null:{distance:h,point:vo.clone(),object:i}}function Mo(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,go),i.getVertexPosition(c,xo),i.getVertexPosition(h,_o);let u=lm(i,t,e,n,go,xo,_o,mu);if(u){let f=new C;ls.getBarycoord(mu,go,xo,_o,f),s&&(u.uv=ls.getInterpolatedAttribute(s,a,c,h,f,new Rt)),r&&(u.uv1=ls.getInterpolatedAttribute(r,a,c,h,f,new Rt)),o&&(u.normal=ls.getInterpolatedAttribute(o,a,c,h,f,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new C,materialIndex:0};ls.getNormal(go,xo,_o,d.normal),u.face=d,u.barycoord=f}return u}var Yn=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,l=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function p(x,g,m,v,w,_,P,M,T,b,S){let y=_/T,A=P/b,I=_/2,D=P/2,L=M/2,q=T+1,k=b+1,$=0,K=0,at=new C;for(let Q=0;Q<k;Q++){let pt=Q*A-D;for(let It=0;It<q;It++){let et=It*y-I;at[x]=et*v,at[g]=pt*w,at[m]=L,h.push(at.x,at.y,at.z),at[x]=0,at[g]=0,at[m]=M>0?1:-1,u.push(at.x,at.y,at.z),f.push(It/T),f.push(1-Q/b),$+=1}}for(let Q=0;Q<b;Q++)for(let pt=0;pt<T;pt++){let It=d+pt+q*Q,et=d+pt+q*(Q+1),tt=d+(pt+1)+q*(Q+1),lt=d+(pt+1)+q*Q;c.push(It,et,lt),c.push(et,tt,lt),K+=6}a.addGroup(l,K,S),l+=K,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function hm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _d(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var um={clone:Qs,merge:yn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xo=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new C,gu=new Rt,xu=new Rt,ln=class extends Xo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,gu,xu),e.subVectors(xu,gu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,zs=1,hl=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new ln(Bs,zs,t,e);r.layers=this.layers,this.add(r);let o=new ln(Bs,zs,t,e);o.layers=this.layers,this.add(o);let a=new ln(Bs,zs,t,e);a.layers=this.layers,this.add(a);let c=new ln(Bs,zs,t,e);c.layers=this.layers,this.add(c);let h=new ln(Bs,zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,l),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qo=class extends Sn{constructor(t,e,n,s,r,o,a,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Zs,super(t,e,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ul=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Bi});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=Cn),new hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},cc=new C,pm=new C,mm=new fe,yi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mm.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new fs,bo=new C,Er=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],l=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],w=s[14],_=s[15];if(n[0].setComponents(c-r,d-h,g-l,_-m).normalize(),n[1].setComponents(c+r,d+h,g+l,_+m).normalize(),n[2].setComponents(c+o,d+u,g+p,_+v).normalize(),n[3].setComponents(c-o,d-u,g-p,_-v).normalize(),n[4].setComponents(c-a,d-f,g-x,_-w).normalize(),e===Mi)n[5].setComponents(c+a,d+f,g+x,_+w).normalize();else if(e===Bo)n[5].setComponents(a,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort((l,p)=>l.start-p.start);let d=0;for(let l=1;l<f.length;l++){let p=f[d],x=f[l];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let l=0,p=f.length;l<p;l++){let x=f[l];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var si=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,f=t/a,d=e/c,l=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*d-o;for(let w=0;w<h;w++){let _=w*f-r;p.push(_,-v,0),x.push(0,0,1),g.push(w/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let w=v+h*m,_=v+h*(m+1),P=v+1+h*(m+1),M=v+1+h*m;l.push(w,_,M),l.push(_,P,M)}this.setIndex(l),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`struct PhysicalMaterial {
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
}`,g0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:xm,alphahash_pars_fragment:_m,alphamap_fragment:ym,alphamap_pars_fragment:vm,alphatest_fragment:Mm,alphatest_pars_fragment:bm,aomap_fragment:Sm,aomap_pars_fragment:wm,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Em,beginnormal_vertex:Cm,bsdfs:Rm,iridescence_fragment:Im,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:Om,common:km,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:Km,envmap_common_pars_fragment:Jm,envmap_pars_fragment:$m,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:l0,envmap_vertex:jm,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:c0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:d0,lights_phong_pars_fragment:f0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:_0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:b0,map_fragment:S0,map_pars_fragment:w0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:C0,morphinstance_vertex:R0,morphcolor_vertex:I0,morphnormal_vertex:P0,morphtarget_pars_vertex:D0,morphtarget_vertex:F0,normal_fragment_begin:L0,normal_fragment_maps:U0,normal_pars_fragment:N0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:H0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:K0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:j0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:cg,tonemapping_pars_fragment:lg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:_g,backgroundCube_frag:yg,cube_vert:vg,cube_frag:Mg,depth_vert:bg,depth_frag:Sg,distanceRGBA_vert:wg,distanceRGBA_frag:Tg,equirect_vert:Ag,equirect_frag:Eg,linedashed_vert:Cg,linedashed_frag:Rg,meshbasic_vert:Ig,meshbasic_frag:Pg,meshlambert_vert:Dg,meshlambert_frag:Fg,meshmatcap_vert:Lg,meshmatcap_frag:Ug,meshnormal_vert:Ng,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:Og,meshphysical_vert:kg,meshphysical_frag:Vg,meshtoon_vert:Gg,meshtoon_frag:Hg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:Kg},kt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ni={basic:{uniforms:yn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:yn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new bt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:yn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:yn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:yn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new bt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:yn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:yn([kt.points,kt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:yn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:yn([kt.common,kt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:yn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:yn([kt.sprite,kt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:yn([kt.common,kt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:yn([kt.lights,kt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ni.physical={uniforms:yn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var So={r:0,b:0,g:0},rs=new Nn,Jg=new ue;function $g(i,t,e,n,s,r,o){let a=new bt(0),c=r===!0?0:1,h,u,f=null,d=0,l=null;function p(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?e:t).get(w)),w}function x(v){let w=!1,_=p(v);_===null?m(a,c):_&&_.isColor&&(m(_,1),w=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,w){let _=p(w);_&&(_.isCubeTexture||_.mapping===ha)?(u===void 0&&(u=new Fe(new Yn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Qs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rs.copy(w.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(rs)),u.material.toneMapped=we.getTransfer(_.colorSpace)!==De,(f!==_||d!==_.version||l!==i.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,l=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Fe(new si(2,2),new Pn({name:"BackgroundMaterial",uniforms:Qs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=we.getTransfer(_.colorSpace)!==De,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,l=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function m(v,w){v.getRGB(So,_d(i)),n.buffers.color.setClear(So.r,So.g,So.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,A,I,D,L){let q=!1,k=f(D,I,A);r!==k&&(r=k,h(r.object)),q=l(y,D,I,L),q&&p(y,D,I,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(y,A,I,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,A,I){let D=I.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let q=L[A.id];q===void 0&&(q={},L[A.id]=q);let k=q[D];return k===void 0&&(k=d(c()),q[D]=k),k}function d(y){let A=[],I=[],D=[];for(let L=0;L<e;L++)A[L]=0,I[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:D,object:y,attributes:{},index:null}}function l(y,A,I,D){let L=r.attributes,q=A.attributes,k=0,$=I.getAttributes();for(let K in $)if($[K].location>=0){let Q=L[K],pt=q[K];if(pt===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),Q===void 0||Q.attribute!==pt||pt&&Q.data!==pt.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function p(y,A,I,D){let L={},q=A.attributes,k=0,$=I.getAttributes();for(let K in $)if($[K].location>=0){let Q=q[K];Q===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));let pt={};pt.attribute=Q,Q&&Q.data&&(pt.data=Q.data),L[K]=pt,k++}r.attributes=L,r.attributesNum=k,r.index=D}function x(){let y=r.newAttributes;for(let A=0,I=y.length;A<I;A++)y[A]=0}function g(y){m(y,0)}function m(y,A){let I=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;I[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),L[y]!==A&&(i.vertexAttribDivisor(y,A),L[y]=A)}function v(){let y=r.newAttributes,A=r.enabledAttributes;for(let I=0,D=A.length;I<D;I++)A[I]!==y[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function w(y,A,I,D,L,q,k){k===!0?i.vertexAttribIPointer(y,A,I,L,q):i.vertexAttribPointer(y,A,I,D,L,q)}function _(y,A,I,D){x();let L=D.attributes,q=I.getAttributes(),k=A.defaultAttributeValues;for(let $ in q){let K=q[$];if(K.location>=0){let at=L[$];if(at===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){let Q=at.normalized,pt=at.itemSize,It=t.get(at);if(It===void 0)continue;let et=It.buffer,tt=It.type,lt=It.bytesPerElement,Mt=tt===i.INT||tt===i.UNSIGNED_INT||at.gpuType===Wl;if(at.isInterleavedBufferAttribute){let gt=at.data,zt=gt.stride,Nt=at.offset;if(gt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<K.locationSize;Wt++)m(K.location+Wt,gt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Wt=0;Wt<K.locationSize;Wt++)g(K.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Wt=0;Wt<K.locationSize;Wt++)w(K.location+Wt,pt/K.locationSize,tt,Q,zt*lt,(Nt+pt/K.locationSize*Wt)*lt,Mt)}else{if(at.isInstancedBufferAttribute){for(let gt=0;gt<K.locationSize;gt++)m(K.location+gt,at.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let gt=0;gt<K.locationSize;gt++)g(K.location+gt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let gt=0;gt<K.locationSize;gt++)w(K.location+gt,pt/K.locationSize,tt,Q,pt*lt,pt/K.locationSize*gt*lt,Mt)}}else if(k!==void 0){let Q=k[$];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(K.location,Q);break;case 3:i.vertexAttrib3fv(K.location,Q);break;case 4:i.vertexAttrib4fv(K.location,Q);break;default:i.vertexAttrib1fv(K.location,Q)}}}}v()}function P(){b();for(let y in n){let A=n[y];for(let I in A){let D=A[I];for(let L in D)u(D[L].object),delete D[L];delete A[I]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let I in A){let D=A[I];for(let L in D)u(D[L].object),delete D[L];delete A[I]}delete n[y.id]}function T(y){for(let A in n){let I=n[A];if(I[y.id]===void 0)continue;let D=I[y.id];for(let L in D)u(D[L].object),delete D[L];delete I[y.id]}}function b(){S(),o=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function jg(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function o(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function a(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let l=0;for(let p=0;p<f;p++)l+=u[p];e.update(l,n,1)}function c(h,u,f,d){if(f===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let p=0;p<h.length;p++)o(h[p],u[p],d[p]);else{l.multiDrawArraysInstancedWEBGL(n,h,0,u,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function t1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Un&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let b=T===Br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Si&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ii&&!b)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:l,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:P,maxSamples:M}}function e1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yi,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let l=f.length!==0||d||n!==0||s;return s=d,n=f.length,l},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,l){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):h();else{let v=r?0:n,w=v*4,_=m.clippingState||null;c.value=_,_=u(p,d,w,l);for(let P=0;P!==w;++P)_[P]=e[P];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,l,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=l+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,_=l;w!==x;++w,_+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function n1(i){let t=new WeakMap;function e(o,a){return a===Pc?o.mapping=Zs:a===Dc&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pc||a===Dc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new ul(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yo=class extends Xo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vs=4,_u=[.125,.215,.35,.446,.526,.582],hs=20,lc=new Yo,yu=new bt,hc=null,uc=0,dc=0,fc=!1,as=(1+Math.sqrt(5))/2,Os=1/as,vu=[new C(-as,Os,0),new C(as,Os,0),new C(-Os,0,as),new C(Os,0,as),new C(0,as,-Os),new C(0,as,Os),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Zo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,dc),this._renderer.xr.enabled=fc,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Br,format:Un,colorSpace:sr,depthBuffer:!1},s=Mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i1(r)),this._blurMaterial=s1(r,t,e)}return s}_compileMaterial(t){let e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s){let a=new ln(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(yu),u.toneMapping=zi,u.autoClear=!1;let l=new In({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),p=new Fe(new Yn,l),x=!1,g=t.background;g?g.isColor&&(l.color.copy(g),t.background=null,x=!0):(l.color.copy(yu),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let w=this._cubeSize;wo(s,v*w,m>2?w:0,w,w),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Zs||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;wo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vu[(s-r-1)%vu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Fe(this._lodPlanes[s],h),d=h.uniforms,l=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*hs-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let m=[],v=0;for(let T=0;T<hs;++T){let b=T/x,S=Math.exp(-b*b/2);m.push(S),T===0?v+=S:T<g&&(v+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=p,d.mipInt.value=w-n;let _=this._sizeLods[s],P=3*_*(s>w-Vs?s-w+Vs:0),M=4*(this._cubeSize-_);wo(e,P,M,3*_,2*_),c.setRenderTarget(e),c.render(f,lc)}};function i1(i){let t=[],e=[],n=[],s=i,r=i-Vs+1+_u.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Vs?c=_u[o-i+Vs-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],l=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*l),w=new Float32Array(g*p*l),_=new Float32Array(m*p*l);for(let M=0;M<l;M++){let T=M%3*2/3-1,b=M>2?0:-1,S=[T,b,0,T+2/3,b,0,T+2/3,b+1,0,T,b,0,T+2/3,b+1,0,T,b+1,0];v.set(S,x*p*M),w.set(d,g*p*M);let y=[M,M,M,M,M,M];_.set(y,m*p*M)}let P=new Ae;P.setAttribute("position",new Ie(v,x)),P.setAttribute("uv",new Ie(w,g)),P.setAttribute("faceIndex",new Ie(_,m)),t.push(P),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mu(i,t,e){let n=new qn(i,t,e);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function s1(i,t,e){let n=new Float32Array(hs),s=new C(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function bu(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Su(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function r1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Pc||c===Dc,u=c===Zs||c===Ks;if(h||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Zo(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let l=a.image;return h&&l&&l.height>0||u&&l&&s(l)?(e===null&&(e=new Zo(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function o1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a1(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let l=r.get(d);l&&(t.remove(l),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let l=f.morphAttributes;for(let p in l){let x=l[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(f){let d=[],l=f.index,p=f.attributes.position,x=0;if(l!==null){let v=l.array;x=l.version;for(let w=0,_=v.length;w<_;w+=3){let P=v[w+0],M=v[w+1],T=v[w+2];d.push(P,M,M,T,T,P)}}else if(p!==void 0){let v=p.array;x=p.version;for(let w=0,_=v.length/3-1;w<_;w+=3){let P=w+0,M=w+1,T=w+2;d.push(P,M,M,T,T,P)}}else return;let g=new(gd(d)?Wo:Ho)(d,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function u(f){let d=r.get(f);if(d){let l=f.index;l!==null&&d.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function c1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,l){i.drawElements(n,l,r,d*o),e.update(l,n,1)}function h(d,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,d*o,p),e.update(l,n,p))}function u(d,l,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=l[m];e.update(g,n,1)}function f(d,l,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/o,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=l[v]*x[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function l1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h1(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;l===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let _=a.attributes.position.count*w,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*P*4*f),T=new ko(M,_,P,f);T.type=ii,T.needsUpdate=!0;let b=w*4;for(let y=0;y<f;y++){let A=g[y],I=m[y],D=v[y],L=_*P*4*y;for(let q=0;q<A.count;q++){let k=q*b;l===!0&&(s.fromBufferAttribute(A,q),M[L+k+0]=s.x,M[L+k+1]=s.y,M[L+k+2]=s.z,M[L+k+3]=0),p===!0&&(s.fromBufferAttribute(I,q),M[L+k+4]=s.x,M[L+k+5]=s.y,M[L+k+6]=s.z,M[L+k+7]=0),x===!0&&(s.fromBufferAttribute(D,q),M[L+k+8]=s.x,M[L+k+9]=s.y,M[L+k+10]=s.z,M[L+k+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:T,size:new Rt(_,P)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let x=0;x<h.length;x++)l+=h[x];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function u1(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Ko=class extends Sn{constructor(t,e,n,s,r,o,a,c,h,u=Ws){if(u!==Ws&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ws&&(n=ds),n===void 0&&u===$s&&(n=Js),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Rn,this.minFilter=c!==void 0?c:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vd=new Sn,wu=new Ko(1,1),Md=new ko,bd=new ll,Sd=new qo,Tu=[],Au=[],Eu=new Float32Array(16),Cu=new Float32Array(9),Ru=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),tn(e,n)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Cu.set(n),i.uniformMatrix3fv(this.addr,!1,Cu),tn(e,n)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),tn(e,n)}}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function S1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wu.compareFunction=pd,r=wu):r=vd,e.setTexture2D(t||r,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sd,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Md,s)}function P1(i){switch(i){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return w1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return I1}}function D1(i,t){i.uniform1fv(this.addr,t)}function F1(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function L1(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function U1(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function N1(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B1(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z1(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O1(i,t){i.uniform1iv(this.addr,t)}function k1(i,t){i.uniform2iv(this.addr,t)}function V1(i,t){i.uniform3iv(this.addr,t)}function G1(i,t){i.uniform4iv(this.addr,t)}function H1(i,t){i.uniform1uiv(this.addr,t)}function W1(i,t){i.uniform2uiv(this.addr,t)}function X1(i,t){i.uniform3uiv(this.addr,t)}function q1(i,t){i.uniform4uiv(this.addr,t)}function Y1(i,t,e){let n=this.cache,s=t.length,r=da(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vd,r[o])}function Z1(i,t,e){let n=this.cache,s=t.length,r=da(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bd,r[o])}function K1(i,t,e){let n=this.cache,s=t.length,r=da(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sd,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=da(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Md,r[o])}function $1(i){switch(i){case 5126:return D1;case 35664:return F1;case 35665:return L1;case 35666:return U1;case 35674:return N1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return O1;case 35667:case 35671:return k1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return J1}}var dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P1(e.type)}},fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$1(e.type)}},pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Iu(i,t){i.seq.push(t),i.map[t.id]=t}function Q1(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),o=pc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Iu(e,h===void 0?new dl(a,i,t):new fl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new pl(a),Iu(e,f)),e=f}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j1=37297,tx=0;function ex(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Du=new fe;function nx(i){we._getMatrix(Du,we.workingColorSpace,i);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case ua:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ex(i.getShaderSource(t),o)}else return s}function ix(i,t){let e=nx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sx(i,t){let e;switch(t){case pp:e="Linear";break;case mp:e="Reinhard";break;case gp:e="Cineon";break;case xp:e="ACESFilmic";break;case yp:e="AgX";break;case Hl:e="Neutral";break;case _p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var To=new C;function rx(){we.getLuminanceCoefficients(To);let i=To.x.toFixed(4),t=To.y.toFixed(4),e=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _r(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(lx,ux)}var hx=new Map;function ux(i,t){let e=pe[t];if(e===void 0){let n=hx.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ml(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(dx,fx)}function fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function px(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function mx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zs:case Ks:t="ENVMAP_TYPE_CUBE";break;case ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function xx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nd:t="ENVMAP_BLENDING_MULTIPLY";break;case dp:t="ENVMAP_BLENDING_MIX";break;case fp:t="ENVMAP_BLENDING_ADD";break}return t}function _x(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=px(e),h=mx(e),u=gx(e),f=xx(e),d=_x(e),l=ox(e),p=ax(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_r).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_r).join(`
`),m.length>0&&(m+=`
`)):(g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?pe.tonemapping_pars_fragment:"",e.toneMapping!==zi?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),o=ml(o),o=Lu(o,e),o=Uu(o,e),a=ml(a),a=Lu(a,e),a=Uu(a,e),o=Nu(o),a=Nu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=v+g+o,_=v+m+a,P=Pu(s,s.VERTEX_SHADER,w),M=Pu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(P).trim(),L=s.getShaderInfoLog(M).trim(),q=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,M);else{let $=Fu(s,P,"vertex"),K=Fu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+$+`
`+K)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||L==="")&&(k=!1);k&&(A.diagnostics={runnable:q,programLog:I,vertexShader:{log:D,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(P),s.deleteShader(M),b=new qs(s,x),S=cx(s,x)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,j1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=M,this}var vx=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xl(t),e.set(t,n)),n}},xl=class{constructor(t){this.id=vx++,this.code=t,this.usedTimes=0}};function Mx(i,t,e,n,s,r,o){let a=new Go,c=new gl,h=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,l=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function g(S,y,A,I,D){let L=I.fog,q=D.geometry,k=S.isMeshStandardMaterial?I.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),K=$&&$.mapping===ha?$.image.height:null,at=p[S.type];S.precision!==null&&(l=s.getMaxPrecision(S.precision),l!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",l,"instead."));let Q=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pt=Q!==void 0?Q.length:0,It=0;q.morphAttributes.position!==void 0&&(It=1),q.morphAttributes.normal!==void 0&&(It=2),q.morphAttributes.color!==void 0&&(It=3);let et,tt,lt,Mt;if(at){let Ct=ni[at];et=Ct.vertexShader,tt=Ct.fragmentShader}else et=S.vertexShader,tt=S.fragmentShader,c.update(S),lt=c.getVertexShaderID(S),Mt=c.getFragmentShaderID(S);let gt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,Wt=D.isBatchedMesh===!0,Qt=!!S.map,ht=!!S.matcap,vt=!!$,U=!!S.aoMap,Bt=!!S.lightMap,ut=!!S.bumpMap,Tt=!!S.normalMap,At=!!S.displacementMap,Yt=!!S.emissiveMap,Dt=!!S.metalnessMap,F=!!S.roughnessMap,E=S.anisotropy>0,Y=S.clearcoat>0,rt=S.dispersion>0,Z=S.iridescence>0,G=S.sheen>0,it=S.transmission>0,st=E&&!!S.anisotropyMap,ft=Y&&!!S.clearcoatMap,yt=Y&&!!S.clearcoatNormalMap,ct=Y&&!!S.clearcoatRoughnessMap,xt=Z&&!!S.iridescenceMap,mt=Z&&!!S.iridescenceThicknessMap,Ft=G&&!!S.sheenColorMap,_t=G&&!!S.sheenRoughnessMap,Pt=!!S.specularMap,Xt=!!S.specularColorMap,jt=!!S.specularIntensityMap,z=it&&!!S.transmissionMap,V=it&&!!S.thicknessMap,B=!!S.gradientMap,O=!!S.alphaMap,N=S.alphaTest>0,H=!!S.alphaHash,nt=!!S.extensions,dt=zi;S.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let St={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:tt,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:Mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:l,batching:Wt,batchingColor:Wt&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:sr,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:ht,envMap:vt,envMapMode:vt&&$.mapping,envMapCubeUVHeight:K,aoMap:U,lightMap:Bt,bumpMap:ut,normalMap:Tt,displacementMap:d&&At,emissiveMap:Yt,normalMapObjectSpace:Tt&&S.normalMapType===wp,normalMapTangentSpace:Tt&&S.normalMapType===Jl,metalnessMap:Dt,roughnessMap:F,anisotropy:E,anisotropyMap:st,clearcoat:Y,clearcoatMap:ft,clearcoatNormalMap:yt,clearcoatRoughnessMap:ct,dispersion:rt,iridescence:Z,iridescenceMap:xt,iridescenceThicknessMap:mt,sheen:G,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:Pt,specularColorMap:Xt,specularIntensityMap:jt,transmission:it,transmissionMap:z,thicknessMap:V,gradientMap:B,opaque:S.transparent===!1&&S.blending===Hs&&S.alphaToCoverage===!1,alphaMap:O,alphaTest:N,alphaHash:H,combine:S.combine,mapUv:Qt&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:Bt&&x(S.lightMap.channel),bumpMapUv:ut&&x(S.bumpMap.channel),normalMapUv:Tt&&x(S.normalMap.channel),displacementMapUv:At&&x(S.displacementMap.channel),emissiveMapUv:Yt&&x(S.emissiveMap.channel),metalnessMapUv:Dt&&x(S.metalnessMap.channel),roughnessMapUv:F&&x(S.roughnessMap.channel),anisotropyMapUv:st&&x(S.anisotropyMap.channel),clearcoatMapUv:ft&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:yt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(S.sheenRoughnessMap.channel),specularMapUv:Pt&&x(S.specularMap.channel),specularColorMapUv:Xt&&x(S.specularColorMap.channel),specularIntensityMapUv:jt&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:V&&x(S.thicknessMap.channel),alphaMapUv:O&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Tt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(Qt||O),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:zt,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:It,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&we.getTransfer(S.map.colorSpace)===De,decodeVideoTextureEmissive:Yt&&S.emissiveMap.isVideoTexture===!0&&we.getTransfer(S.emissiveMap.colorSpace)===De,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===We,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:nt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&S.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return St.vertexUv1s=h.has(1),St.vertexUv2s=h.has(2),St.vertexUv3s=h.has(3),h.clear(),St}function m(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)y.push(A),y.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(v(y,S),w(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function w(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let y=p[S.type],A;if(y){let I=ni[y];A=um.clone(I.uniforms)}else A=S.uniforms;return A}function P(S,y){let A;for(let I=0,D=u.length;I<D;I++){let L=u[I];if(L.cacheKey===y){A=L,++A.usedTimes;break}}return A===void 0&&(A=new yx(i,y,S,r),u.push(A)),A}function M(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function b(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:P,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:b}}function bx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,l,p,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:l,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=l,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,d,l,p,x,g){let m=o(f,d,l,p,x,g);l.transmission>0?n.push(m):l.transparent===!0?s.push(m):e.push(m)}function c(f,d,l,p,x,g){let m=o(f,d,l,p,x,g);l.transmission>0?n.unshift(m):l.transparent===!0?s.unshift(m):e.unshift(m)}function h(f,d){e.length>1&&e.sort(f||Sx),n.length>1&&n.sort(d||zu),s.length>1&&s.sort(d||zu)}function u(){for(let f=t,d=i.length;f<d;f++){let l=i[f];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function wx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ou,i.set(n,[o])):s>=r.length?(o=new Ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new bt};break;case"SpotLight":e={position:new C,direction:new C,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ex=0;function Cx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rx(i){let t=new Tx,e=Ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new C);let s=new C,r=new ue,o=new ue;function a(h){let u=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let l=0,p=0,x=0,g=0,m=0,v=0,w=0,_=0,P=0,M=0,T=0;h.sort(Cx);for(let S=0,y=h.length;S<y;S++){let A=h[S],I=A.color,D=A.intensity,L=A.distance,q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=I.r*D,f+=I.g*D,d+=I.b*D;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],D);T++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let $=A.shadow,K=e.get(A);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.directionalShadow[l]=K,n.directionalShadowMap[l]=q,n.directionalShadowMatrix[l]=A.shadow.matrix,v++}n.directional[l]=k,l++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(I).multiplyScalar(D),k.distance=L,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[x]=k;let $=A.shadow;if(A.map&&(n.spotLightMap[P]=A.map,P++,$.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[x]=$.matrix,A.castShadow){let K=e.get(A);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=q,_++}x++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(I).multiplyScalar(D),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=k,g++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let $=A.shadow,K=e.get(A);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=A.shadow.matrix,w++}n.point[p]=k,p++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(D),k.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let b=n.hash;(b.directionalLength!==l||b.pointLength!==p||b.spotLength!==x||b.rectAreaLength!==g||b.hemiLength!==m||b.numDirectionalShadows!==v||b.numPointShadows!==w||b.numSpotShadows!==_||b.numSpotMaps!==P||b.numLightProbes!==T)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+P-M,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,b.directionalLength=l,b.pointLength=p,b.spotLength=x,b.rectAreaLength=g,b.hemiLength=m,b.numDirectionalShadows=v,b.numPointShadows=w,b.numSpotShadows=_,b.numSpotMaps=P,b.numLightProbes=T,n.version=Ex++)}function c(h,u){let f=0,d=0,l=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,v=h.length;m<v;m++){let w=h[m];if(w.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(w.isSpotLight){let _=n.spot[l];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),l++}else if(w.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(w.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function ku(i){let t=new Rx(i),e=[],n=[];function s(u){h.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ix(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ku(i),t.set(s,[a])):r>=o.length?(a=new ku(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _l=class extends Hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`;function Fx(i,t,e){let n=new Er,s=new Rt,r=new Rt,o=new Re,a=new _l({depthPacking:Sp}),c=new yl,h={},u=e.maxTextureSize,f={[ki]:cn,[cn]:ki,[We]:We},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Px,fragmentShader:Dx}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let m=this.type;this.render=function(M,T,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Bi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=m!==_i&&this.type===_i,L=m===_i&&this.type!==_i;for(let q=0,k=M.length;q<k;q++){let $=M[q],K=$.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let at=K.getFrameExtents();if(s.multiply(at),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/at.x),s.x=r.x*at.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/at.y),s.y=r.y*at.y,K.mapSize.y=r.y)),K.map===null||D===!0||L===!0){let pt=this.type!==_i?{minFilter:Rn,magFilter:Rn}:{};K.map!==null&&K.map.dispose(),K.map=new qn(s.x,s.y,pt),K.map.texture.name=$.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let Q=K.getViewportCount();for(let pt=0;pt<Q;pt++){let It=K.getViewport(pt);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),I.viewport(o),K.updateMatrices($,pt),n=K.getFrustum(),_(T,b,K.camera,$,this.type)}K.isPointLightShadow!==!0&&this.type===_i&&v(K,b),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,y,A)};function v(M,T){let b=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,l.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,b,d,x,null),l.uniforms.shadow_pass.value=M.mapPass.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,b,l,x,null)}function w(M,T,b,S){let y=null,A=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)y=A;else if(y=b.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let I=y.uuid,D=T.uuid,L=h[I];L===void 0&&(L={},h[I]=L);let q=L[D];q===void 0&&(q=y.clone(),L[D]=q,T.addEventListener("dispose",P)),y=q}if(y.visible=T.visible,y.wireframe=T.wireframe,S===_i?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=i.properties.get(y);I.light=b}return y}function _(M,T,b,S,y){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===_i)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let D=t.update(M),L=M.material;if(Array.isArray(L)){let q=D.groups;for(let k=0,$=q.length;k<$;k++){let K=q[k],at=L[K.materialIndex];if(at&&at.visible){let Q=w(M,at,S,y);M.onBeforeShadow(i,M,T,b,D,Q,K),i.renderBufferDirect(b,null,D,Q,M,K),M.onAfterShadow(i,M,T,b,D,Q,K)}}}else if(L.visible){let q=w(M,L,S,y);M.onBeforeShadow(i,M,T,b,D,q,null),i.renderBufferDirect(b,null,D,q,M,null),M.onAfterShadow(i,M,T,b,D,q,null)}}let I=M.children;for(let D=0,L=I.length;D<L;D++)_(I[D],T,b,S,y)}function P(M){M.target.removeEventListener("dispose",P);for(let b in h){let S=h[b],y=M.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var Lx={[wc]:Tc,[Ac]:Rc,[Ec]:Ic,[Ys]:Cc,[Tc]:wc,[Rc]:Ac,[Ic]:Ec,[Cc]:Ys};function Ux(i,t){function e(){let z=!1,V=new Re,B=null,O=new Re(0,0,0,0);return{setMask:function(N){B!==N&&!z&&(i.colorMask(N,N,N,N),B=N)},setLocked:function(N){z=N},setClear:function(N,H,nt,dt,St){St===!0&&(N*=dt,H*=dt,nt*=dt),V.set(N,H,nt,dt),O.equals(V)===!1&&(i.clearColor(N,H,nt,dt),O.copy(V))},reset:function(){z=!1,B=null,O.set(-1,0,0,0)}}}function n(){let z=!1,V=!1,B=null,O=null,N=null;return{setReversed:function(H){if(V!==H){let nt=t.get("EXT_clip_control");V?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let dt=N;N=null,this.setClear(dt)}V=H},getReversed:function(){return V},setTest:function(H){H?gt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(H){B!==H&&!z&&(i.depthMask(H),B=H)},setFunc:function(H){if(V&&(H=Lx[H]),O!==H){switch(H){case wc:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Cc:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=H}},setLocked:function(H){z=H},setClear:function(H){N!==H&&(V&&(H=1-H),i.clearDepth(H),N=H)},reset:function(){z=!1,B=null,O=null,N=null,V=!1}}}function s(){let z=!1,V=null,B=null,O=null,N=null,H=null,nt=null,dt=null,St=null;return{setTest:function(Ct){z||(Ct?gt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Ct){V!==Ct&&!z&&(i.stencilMask(Ct),V=Ct)},setFunc:function(Ct,Gt,Kt){(B!==Ct||O!==Gt||N!==Kt)&&(i.stencilFunc(Ct,Gt,Kt),B=Ct,O=Gt,N=Kt)},setOp:function(Ct,Gt,Kt){(H!==Ct||nt!==Gt||dt!==Kt)&&(i.stencilOp(Ct,Gt,Kt),H=Ct,nt=Gt,dt=Kt)},setLocked:function(Ct){z=Ct},setClear:function(Ct){St!==Ct&&(i.clearStencil(Ct),St=Ct)},reset:function(){z=!1,V=null,B=null,O=null,N=null,H=null,nt=null,dt=null,St=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},f={},d=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,w=null,_=null,P=null,M=null,T=new bt(0,0,0),b=0,S=!1,y=null,A=null,I=null,D=null,L=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=$>=2);let at=null,Q={},pt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),et=new Re().fromArray(pt),tt=new Re().fromArray(It);function lt(z,V,B,O){let N=new Uint8Array(4),H=i.createTexture();i.bindTexture(z,H),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<B;nt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(V,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(V+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return H}let Mt={};Mt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Ys),ut(!1),Tt(kh),gt(i.CULL_FACE),U(Bi);function gt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function zt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Nt(z,V){return f[z]!==V?(i.bindFramebuffer(z,V),f[z]=V,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=V),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=V),!0):!1}function Wt(z,V){let B=l,O=!1;if(z){B=d.get(V),B===void 0&&(B=[],d.set(V,B));let N=z.textures;if(B.length!==N.length||B[0]!==i.COLOR_ATTACHMENT0){for(let H=0,nt=N.length;H<nt;H++)B[H]=i.COLOR_ATTACHMENT0+H;B.length=N.length,O=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,O=!0);O&&i.drawBuffers(B)}function Qt(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let ht={[cs]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};ht[$f]=i.MIN,ht[Qf]=i.MAX;let vt={[jf]:i.ZERO,[tp]:i.ONE,[ep]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function U(z,V,B,O,N,H,nt,dt,St,Ct){if(z===Bi){x===!0&&(zt(i.BLEND),x=!1);return}if(x===!1&&(gt(i.BLEND),x=!0),z!==Zf){if(z!==g||Ct!==S){if((m!==cs||_!==cs)&&(i.blendEquation(i.FUNC_ADD),m=cs,_=cs),Ct)switch(z){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,w=null,P=null,M=null,T.set(0,0,0),b=0,g=z,S=Ct}return}N=N||V,H=H||B,nt=nt||O,(V!==m||N!==_)&&(i.blendEquationSeparate(ht[V],ht[N]),m=V,_=N),(B!==v||O!==w||H!==P||nt!==M)&&(i.blendFuncSeparate(vt[B],vt[O],vt[H],vt[nt]),v=B,w=O,P=H,M=nt),(dt.equals(T)===!1||St!==b)&&(i.blendColor(dt.r,dt.g,dt.b,St),T.copy(dt),b=St),g=z,S=!1}function Bt(z,V){z.side===We?zt(i.CULL_FACE):gt(i.CULL_FACE);let B=z.side===cn;V&&(B=!B),ut(B),z.blending===Hs&&z.transparent===!1?U(Bi):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let O=z.stencilWrite;a.setTest(O),O&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Yt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function Tt(z){z!==qf?(gt(i.CULL_FACE),z!==A&&(z===kh?i.cullFace(i.BACK):z===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),A=z}function At(z){z!==I&&(k&&i.lineWidth(z),I=z)}function Yt(z,V,B){z?(gt(i.POLYGON_OFFSET_FILL),(D!==V||L!==B)&&(i.polygonOffset(V,B),D=V,L=B)):zt(i.POLYGON_OFFSET_FILL)}function Dt(z){z?gt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function F(z){z===void 0&&(z=i.TEXTURE0+q-1),at!==z&&(i.activeTexture(z),at=z)}function E(z,V,B){B===void 0&&(at===null?B=i.TEXTURE0+q-1:B=at);let O=Q[B];O===void 0&&(O={type:void 0,texture:void 0},Q[B]=O),(O.type!==z||O.texture!==V)&&(at!==B&&(i.activeTexture(B),at=B),i.bindTexture(z,V||Mt[z]),O.type=z,O.texture=V)}function Y(){let z=Q[at];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(z){et.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),et.copy(z))}function _t(z){tt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),tt.copy(z))}function Pt(z,V){let B=h.get(V);B===void 0&&(B=new WeakMap,h.set(V,B));let O=B.get(z);O===void 0&&(O=i.getUniformBlockIndex(V,z.name),B.set(z,O))}function Xt(z,V){let O=h.get(V).get(z);c.get(V)!==O&&(i.uniformBlockBinding(V,O,z.__bindingPointIndex),c.set(V,O))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},at=null,Q={},f={},d=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,w=null,_=null,P=null,M=null,T=new bt(0,0,0),b=0,S=!1,y=null,A=null,I=null,D=null,L=null,et.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:zt,bindFramebuffer:Nt,drawBuffers:Wt,useProgram:Qt,setBlending:U,setMaterial:Bt,setFlipSided:ut,setCullFace:Tt,setLineWidth:At,setPolygonOffset:Yt,setScissorTest:Dt,activeTexture:F,bindTexture:E,unbindTexture:Y,compressedTexImage2D:rt,compressedTexImage3D:Z,texImage2D:xt,texImage3D:mt,updateUBOMapping:Pt,uniformBlockBinding:Xt,texStorage2D:yt,texStorage3D:ct,texSubImage2D:G,texSubImage3D:it,compressedTexSubImage2D:st,compressedTexSubImage3D:ft,scissor:Ft,viewport:_t,reset:jt}}function Vu(i,t,e,n){let s=Nx(n);switch(e){case ad:return i*t;case ld:return i*t;case hd:return i*t*2;case ud:return i*t/s.components*s.byteLength;case Yl:return i*t/s.components*s.byteLength;case dd:return i*t*2/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case cd:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case Kl:return i*t*4/s.components*s.byteLength;case Po:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case Lc:case Nc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uo:case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fd:case il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nx(i){switch(i){case Si:case sd:return{byteLength:1,components:1};case Tr:case rd:case Br:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case ds:case Wl:case ii:return{byteLength:4,components:1};case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Bx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Rt,u=new WeakMap,f,d=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,E){return l?new OffscreenCanvas(F,E):zo("canvas")}function x(F,E,Y){let rt=1,Z=Dt(F);if((Z.width>Y||Z.height>Y)&&(rt=Y/Math.max(Z.width,Z.height)),rt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let G=Math.floor(rt*Z.width),it=Math.floor(rt*Z.height);f===void 0&&(f=p(G,it));let st=E?p(G,it):f;return st.width=G,st.height=it,st.getContext("2d").drawImage(F,0,0,G,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+G+"x"+it+")."),st}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,E,Y,rt,Z=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let G=E;if(E===i.RED&&(Y===i.FLOAT&&(G=i.R32F),Y===i.HALF_FLOAT&&(G=i.R16F),Y===i.UNSIGNED_BYTE&&(G=i.R8)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(G=i.R8UI),Y===i.UNSIGNED_SHORT&&(G=i.R16UI),Y===i.UNSIGNED_INT&&(G=i.R32UI),Y===i.BYTE&&(G=i.R8I),Y===i.SHORT&&(G=i.R16I),Y===i.INT&&(G=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(G=i.RG32F),Y===i.HALF_FLOAT&&(G=i.RG16F),Y===i.UNSIGNED_BYTE&&(G=i.RG8)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(G=i.RG8UI),Y===i.UNSIGNED_SHORT&&(G=i.RG16UI),Y===i.UNSIGNED_INT&&(G=i.RG32UI),Y===i.BYTE&&(G=i.RG8I),Y===i.SHORT&&(G=i.RG16I),Y===i.INT&&(G=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(G=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(G=i.RGB16UI),Y===i.UNSIGNED_INT&&(G=i.RGB32UI),Y===i.BYTE&&(G=i.RGB8I),Y===i.SHORT&&(G=i.RGB16I),Y===i.INT&&(G=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),Y===i.UNSIGNED_INT&&(G=i.RGBA32UI),Y===i.BYTE&&(G=i.RGBA8I),Y===i.SHORT&&(G=i.RGBA16I),Y===i.INT&&(G=i.RGBA32I)),E===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),E===i.RGBA){let it=Z?ua:we.getTransfer(rt);Y===i.FLOAT&&(G=i.RGBA32F),Y===i.HALF_FLOAT&&(G=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(G=it===De?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function _(F,E){let Y;return F?E===null||E===ds||E===Js?Y=i.DEPTH24_STENCIL8:E===ii?Y=i.DEPTH32F_STENCIL8:E===Tr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ds||E===Js?Y=i.DEPTH_COMPONENT24:E===ii?Y=i.DEPTH_COMPONENT32F:E===Tr&&(Y=i.DEPTH_COMPONENT16),Y}function P(F,E){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==Rn&&F.minFilter!==Cn?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function M(F){let E=F.target;E.removeEventListener("dispose",M),b(E),E.isVideoTexture&&u.delete(E)}function T(F){let E=F.target;E.removeEventListener("dispose",T),y(E)}function b(F){let E=n.get(F);if(E.__webglInit===void 0)return;let Y=F.source,rt=d.get(Y);if(rt){let Z=rt[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(F),Object.keys(rt).length===0&&d.delete(Y)}n.remove(F)}function S(F){let E=n.get(F);i.deleteTexture(E.__webglTexture);let Y=F.source,rt=d.get(Y);delete rt[E.__cacheKey],o.memory.textures--}function y(F){let E=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let Z=0;Z<E.__webglFramebuffer[rt].length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[rt][Z]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=F.textures;for(let rt=0,Z=Y.length;rt<Z;rt++){let G=n.get(Y[rt]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(Y[rt])}n.remove(F)}let A=0;function I(){A=0}function D(){let F=A;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),A+=1,F}function L(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function q(F,E){let Y=n.get(F);if(F.isVideoTexture&&At(F),F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){let rt=F.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(Y,F,E);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function k(F,E){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){tt(Y,F,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function $(F,E){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){tt(Y,F,E);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function K(F,E){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){lt(Y,F,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let at={[wr]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Fc]:i.MIRRORED_REPEAT},Q={[Rn]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},pt={[Tp]:i.NEVER,[Pp]:i.ALWAYS,[Ap]:i.LESS,[pd]:i.LEQUAL,[Ep]:i.EQUAL,[Ip]:i.GEQUAL,[Cp]:i.GREATER,[Rp]:i.NOTEQUAL};function It(F,E){if(E.type===ii&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Cn||E.magFilter===Va||E.magFilter===so||E.magFilter===us||E.minFilter===Cn||E.minFilter===Va||E.minFilter===so||E.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,at[E.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,at[E.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,at[E.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Q[E.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rn||E.minFilter!==so&&E.minFilter!==us||E.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function et(F,E){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",M));let rt=E.source,Z=d.get(rt);Z===void 0&&(Z={},d.set(rt,Z));let G=L(E);if(G!==F.__cacheKey){Z[G]===void 0&&(Z[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),Z[G].usedTimes++;let it=Z[F.__cacheKey];it!==void 0&&(Z[F.__cacheKey].usedTimes--,it.usedTimes===0&&S(E)),F.__cacheKey=G,F.__webglTexture=Z[G].texture}return Y}function tt(F,E,Y){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let Z=et(F,E),G=E.source;e.bindTexture(rt,F.__webglTexture,i.TEXTURE0+Y);let it=n.get(G);if(G.version!==it.__version||Z===!0){e.activeTexture(i.TEXTURE0+Y);let st=we.getPrimaries(we.workingColorSpace),ft=E.colorSpace===Ni?null:we.getPrimaries(E.colorSpace),yt=E.colorSpace===Ni||st===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ct=x(E.image,!1,s.maxTextureSize);ct=Yt(E,ct);let xt=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),Ft=w(E.internalFormat,xt,mt,E.colorSpace,E.isVideoTexture);It(rt,E);let _t,Pt=E.mipmaps,Xt=E.isVideoTexture!==!0,jt=it.__version===void 0||Z===!0,z=G.dataReady,V=P(E,ct);if(E.isDepthTexture)Ft=_(E.format===$s,E.type),jt&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Ft,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ct.width,ct.height,0,xt,mt,null));else if(E.isDataTexture)if(Pt.length>0){Xt&&jt&&e.texStorage2D(i.TEXTURE_2D,V,Ft,Pt[0].width,Pt[0].height);for(let B=0,O=Pt.length;B<O;B++)_t=Pt[B],Xt?z&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,_t.width,_t.height,xt,mt,_t.data):e.texImage2D(i.TEXTURE_2D,B,Ft,_t.width,_t.height,0,xt,mt,_t.data);E.generateMipmaps=!1}else Xt?(jt&&e.texStorage2D(i.TEXTURE_2D,V,Ft,ct.width,ct.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,xt,mt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,ct.width,ct.height,0,xt,mt,ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Xt&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,V,Ft,Pt[0].width,Pt[0].height,ct.depth);for(let B=0,O=Pt.length;B<O;B++)if(_t=Pt[B],E.format!==Un)if(xt!==null)if(Xt){if(z)if(E.layerUpdates.size>0){let N=Vu(_t.width,_t.height,E.format,E.type);for(let H of E.layerUpdates){let nt=_t.data.subarray(H*N/_t.data.BYTES_PER_ELEMENT,(H+1)*N/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,H,_t.width,_t.height,1,xt,nt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,_t.width,_t.height,ct.depth,xt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,Ft,_t.width,_t.height,ct.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,_t.width,_t.height,ct.depth,xt,mt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,B,Ft,_t.width,_t.height,ct.depth,0,xt,mt,_t.data)}else{Xt&&jt&&e.texStorage2D(i.TEXTURE_2D,V,Ft,Pt[0].width,Pt[0].height);for(let B=0,O=Pt.length;B<O;B++)_t=Pt[B],E.format!==Un?xt!==null?Xt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,_t.width,_t.height,xt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,B,Ft,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?z&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,_t.width,_t.height,xt,mt,_t.data):e.texImage2D(i.TEXTURE_2D,B,Ft,_t.width,_t.height,0,xt,mt,_t.data)}else if(E.isDataArrayTexture)if(Xt){if(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,V,Ft,ct.width,ct.height,ct.depth),z)if(E.layerUpdates.size>0){let B=Vu(ct.width,ct.height,E.format,E.type);for(let O of E.layerUpdates){let N=ct.data.subarray(O*B/ct.data.BYTES_PER_ELEMENT,(O+1)*B/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,O,ct.width,ct.height,1,xt,mt,N)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,xt,mt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ct.width,ct.height,ct.depth,0,xt,mt,ct.data);else if(E.isData3DTexture)Xt?(jt&&e.texStorage3D(i.TEXTURE_3D,V,Ft,ct.width,ct.height,ct.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,xt,mt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ct.width,ct.height,ct.depth,0,xt,mt,ct.data);else if(E.isFramebufferTexture){if(jt)if(Xt)e.texStorage2D(i.TEXTURE_2D,V,Ft,ct.width,ct.height);else{let B=ct.width,O=ct.height;for(let N=0;N<V;N++)e.texImage2D(i.TEXTURE_2D,N,Ft,B,O,0,xt,mt,null),B>>=1,O>>=1}}else if(Pt.length>0){if(Xt&&jt){let B=Dt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,V,Ft,B.width,B.height)}for(let B=0,O=Pt.length;B<O;B++)_t=Pt[B],Xt?z&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,xt,mt,_t):e.texImage2D(i.TEXTURE_2D,B,Ft,xt,mt,_t);E.generateMipmaps=!1}else if(Xt){if(jt){let B=Dt(ct);e.texStorage2D(i.TEXTURE_2D,V,Ft,B.width,B.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,mt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ft,xt,mt,ct);g(E)&&m(rt),it.__version=G.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function lt(F,E,Y){if(E.image.length!==6)return;let rt=et(F,E),Z=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Y);let G=n.get(Z);if(Z.version!==G.__version||rt===!0){e.activeTexture(i.TEXTURE0+Y);let it=we.getPrimaries(we.workingColorSpace),st=E.colorSpace===Ni?null:we.getPrimaries(E.colorSpace),ft=E.colorSpace===Ni||it===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let yt=E.isCompressedTexture||E.image[0].isCompressedTexture,ct=E.image[0]&&E.image[0].isDataTexture,xt=[];for(let O=0;O<6;O++)!yt&&!ct?xt[O]=x(E.image[O],!0,s.maxCubemapSize):xt[O]=ct?E.image[O].image:E.image[O],xt[O]=Yt(E,xt[O]);let mt=xt[0],Ft=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),Pt=w(E.internalFormat,Ft,_t,E.colorSpace),Xt=E.isVideoTexture!==!0,jt=G.__version===void 0||rt===!0,z=Z.dataReady,V=P(E,mt);It(i.TEXTURE_CUBE_MAP,E);let B;if(yt){Xt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,V,Pt,mt.width,mt.height);for(let O=0;O<6;O++){B=xt[O].mipmaps;for(let N=0;N<B.length;N++){let H=B[N];E.format!==Un?Ft!==null?Xt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N,0,0,H.width,H.height,Ft,H.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N,Pt,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N,0,0,H.width,H.height,Ft,_t,H.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N,Pt,H.width,H.height,0,Ft,_t,H.data)}}}else{if(B=E.mipmaps,Xt&&jt){B.length>0&&V++;let O=Dt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,V,Pt,O.width,O.height)}for(let O=0;O<6;O++)if(ct){Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,xt[O].width,xt[O].height,Ft,_t,xt[O].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Pt,xt[O].width,xt[O].height,0,Ft,_t,xt[O].data);for(let N=0;N<B.length;N++){let nt=B[N].image[O].image;Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N+1,0,0,nt.width,nt.height,Ft,_t,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N+1,Pt,nt.width,nt.height,0,Ft,_t,nt.data)}}else{Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Ft,_t,xt[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Pt,Ft,_t,xt[O]);for(let N=0;N<B.length;N++){let H=B[N];Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N+1,0,0,Ft,_t,H.image[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N+1,Pt,Ft,_t,H.image[O])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),G.__version=Z.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function Mt(F,E,Y,rt,Z,G){let it=r.convert(Y.format,Y.colorSpace),st=r.convert(Y.type),ft=w(Y.internalFormat,it,st,Y.colorSpace),yt=n.get(E),ct=n.get(Y);if(ct.__renderTarget=E,!yt.__hasExternalTextures){let xt=Math.max(1,E.width>>G),mt=Math.max(1,E.height>>G);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,G,ft,xt,mt,E.depth,0,it,st,null):e.texImage2D(Z,G,ft,xt,mt,0,it,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Z,ct.__webglTexture,0,ut(E)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,Z,ct.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(F,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,F),E.depthBuffer){let rt=E.depthTexture,Z=rt&&rt.isDepthTexture?rt.type:null,G=_(E.stencilBuffer,Z),it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=ut(E);Tt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,G,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,G,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,G,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,F)}else{let rt=E.textures;for(let Z=0;Z<rt.length;Z++){let G=rt[Z],it=r.convert(G.format,G.colorSpace),st=r.convert(G.type),ft=w(G.internalFormat,it,st,G.colorSpace),yt=ut(E);Y&&Tt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ft,E.width,E.height):Tt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,ft,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ft,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(F,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(E.depthTexture);rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q(E.depthTexture,0);let Z=rt.__webglTexture,G=ut(E);if(E.depthTexture.format===Ws)Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(E.depthTexture.format===$s)Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Nt(F){let E=n.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let rt=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",Z)};rt.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=rt}if(F.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");zt(E.__webglFramebuffer,F)}else if(Y){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),gt(E.__webglDepthbuffer[rt],F,!1);else{let Z=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,G)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),gt(E.__webglDepthbuffer,F,!1);else{let rt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(F,E,Y){let rt=n.get(F);E!==void 0&&Mt(rt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Nt(F)}function Qt(F){let E=F.texture,Y=n.get(F),rt=n.get(E);F.addEventListener("dispose",T);let Z=F.textures,G=F.isWebGLCubeRenderTarget===!0,it=Z.length>1;if(it||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,o.memory.textures++),G){Y.__webglFramebuffer=[];for(let st=0;st<6;st++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[st]=[];for(let ft=0;ft<E.mipmaps.length;ft++)Y.__webglFramebuffer[st][ft]=i.createFramebuffer()}else Y.__webglFramebuffer[st]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let st=0;st<E.mipmaps.length;st++)Y.__webglFramebuffer[st]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(it)for(let st=0,ft=Z.length;st<ft;st++){let yt=n.get(Z[st]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Tt(F)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let st=0;st<Z.length;st++){let ft=Z[st];Y.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[st]);let yt=r.convert(ft.format,ft.colorSpace),ct=r.convert(ft.type),xt=w(ft.internalFormat,yt,ct,ft.colorSpace,F.isXRRenderTarget===!0),mt=ut(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,xt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Y.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),It(i.TEXTURE_CUBE_MAP,E);for(let st=0;st<6;st++)if(E.mipmaps&&E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)Mt(Y.__webglFramebuffer[st][ft],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft);else Mt(Y.__webglFramebuffer[st],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let st=0,ft=Z.length;st<ft;st++){let yt=Z[st],ct=n.get(yt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),It(i.TEXTURE_2D,yt),Mt(Y.__webglFramebuffer,F,yt,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),g(yt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(st=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,rt.__webglTexture),It(st,E),E.mipmaps&&E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)Mt(Y.__webglFramebuffer[ft],F,E,i.COLOR_ATTACHMENT0,st,ft);else Mt(Y.__webglFramebuffer,F,E,i.COLOR_ATTACHMENT0,st,0);g(E)&&m(st),e.unbindTexture()}F.depthBuffer&&Nt(F)}function ht(F){let E=F.textures;for(let Y=0,rt=E.length;Y<rt;Y++){let Z=E[Y];if(g(Z)){let G=v(F),it=n.get(Z).__webglTexture;e.bindTexture(G,it),m(G),e.unbindTexture()}}}let vt=[],U=[];function Bt(F){if(F.samples>0){if(Tt(F)===!1){let E=F.textures,Y=F.width,rt=F.height,Z=i.COLOR_BUFFER_BIT,G=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(F),st=E.length>1;if(st)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let yt=n.get(E[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,Y,rt,0,0,Y,rt,Z,i.NEAREST),c===!0&&(vt.length=0,U.length=0,vt.push(i.COLOR_ATTACHMENT0+ft),F.depthBuffer&&F.resolveDepthBuffer===!1&&(vt.push(G),U.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let yt=n.get(E[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let E=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ut(F){return Math.min(s.maxSamples,F.samples)}function Tt(F){let E=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function At(F){let E=o.render.frame;u.get(F)!==E&&(u.set(F,E),F.update())}function Yt(F,E){let Y=F.colorSpace,rt=F.format,Z=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==sr&&Y!==Ni&&(we.getTransfer(Y)===De?(rt!==Un||Z!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Dt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=K,this.rebindTextures=Wt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Tt}function zx(i,t){function e(n,s=Ni){let r,o=we.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Br)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===cd)return i.RGB;if(n===Un)return i.RGBA;if(n===ld)return i.LUMINANCE;if(n===hd)return i.LUMINANCE_ALPHA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===ud)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===dd)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===Po||n===Do||n===Fo||n===Lo)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Uc||n===Nc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Oc||n===kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===Oc)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===Jc||n===$c||n===Qc||n===jc||n===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===el||n===nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fd||n===il||n===sl||n===rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ye=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ox={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&d>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ox)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,Ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:kx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,l=null,p=null,x=new Ml,g=e.getContextAttributes(),m=null,v=null,w=[],_=[],P=new Rt,M=null,T=new ln;T.viewport=new Re;let b=new ln;b.viewport=new Re;let S=[T,b],y=new vl,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let lt=w[tt];return lt===void 0&&(lt=new Mr,w[tt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(tt){let lt=w[tt];return lt===void 0&&(lt=new Mr,w[tt]=lt),lt.getGripSpace()},this.getHand=function(tt){let lt=w[tt];return lt===void 0&&(lt=new Mr,w[tt]=lt),lt.getHandSpace()};function D(tt){let lt=_.indexOf(tt.inputSource);if(lt===-1)return;let Mt=w[lt];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,h||o),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",q);for(let tt=0;tt<w.length;tt++){let lt=_[tt];lt!==null&&(_[tt]=null,w[tt].disconnect(lt))}A=null,I=null,x.reset(),t.setRenderTarget(m),l=null,d=null,f=null,s=null,v=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let lt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new qn(l.framebufferWidth,l.framebufferHeight,{format:Un,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let lt=null,Mt=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=g.stencil?$s:Ws,Mt=g.stencil?Js:ds);let zt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new qn(d.textureWidth,d.textureHeight,{format:Un,type:Si,depthTexture:new Ko(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(tt){for(let lt=0;lt<tt.removed.length;lt++){let Mt=tt.removed[lt],gt=_.indexOf(Mt);gt>=0&&(_[gt]=null,w[gt].disconnect(Mt))}for(let lt=0;lt<tt.added.length;lt++){let Mt=tt.added[lt],gt=_.indexOf(Mt);if(gt===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=_.length){_.push(Mt),gt=Nt;break}else if(_[Nt]===null){_[Nt]=Mt,gt=Nt;break}if(gt===-1)break}let zt=w[gt];zt&&zt.connect(Mt)}}let k=new C,$=new C;function K(tt,lt,Mt){k.setFromMatrixPosition(lt.matrixWorld),$.setFromMatrixPosition(Mt.matrixWorld);let gt=k.distanceTo($),zt=lt.projectionMatrix.elements,Nt=Mt.projectionMatrix.elements,Wt=zt[14]/(zt[10]-1),Qt=zt[14]/(zt[10]+1),ht=(zt[9]+1)/zt[5],vt=(zt[9]-1)/zt[5],U=(zt[8]-1)/zt[0],Bt=(Nt[8]+1)/Nt[0],ut=Wt*U,Tt=Wt*Bt,At=gt/(-U+Bt),Yt=At*-U;if(lt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Yt),tt.translateZ(At),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),zt[10]===-1)tt.projectionMatrix.copy(lt.projectionMatrix),tt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Dt=Wt+At,F=Qt+At,E=ut-Yt,Y=Tt+(gt-Yt),rt=ht*Qt/F*Dt,Z=vt*Qt/F*Dt;tt.projectionMatrix.makePerspective(E,Y,rt,Z,Dt,F),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function at(tt,lt){lt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(lt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let lt=tt.near,Mt=tt.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),y.near=b.near=T.near=lt,y.far=b.far=T.far=Mt,(A!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,I=y.far),T.layers.mask=tt.layers.mask|2,b.layers.mask=tt.layers.mask|4,y.layers.mask=T.layers.mask|b.layers.mask;let gt=tt.parent,zt=y.cameras;at(y,gt);for(let Nt=0;Nt<zt.length;Nt++)at(zt[Nt],gt);zt.length===2?K(y,T,b):y.projectionMatrix.copy(T.projectionMatrix),Q(tt,y,gt)};function Q(tt,lt,Mt){Mt===null?tt.matrix.copy(lt.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(lt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(lt.projectionMatrix),tt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ar*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&l===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let pt=null;function It(tt,lt){if(u=lt.getViewerPose(h||o),p=lt,u!==null){let Mt=u.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let gt=!1;Mt.length!==y.cameras.length&&(y.cameras.length=0,gt=!0);for(let Nt=0;Nt<Mt.length;Nt++){let Wt=Mt[Nt],Qt=null;if(l!==null)Qt=l.getViewport(Wt);else{let vt=f.getViewSubImage(d,Wt);Qt=vt.viewport,Nt===0&&(t.setRenderTargetTextures(v,vt.colorTexture,d.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(v))}let ht=S[Nt];ht===void 0&&(ht=new ln,ht.layers.enable(Nt),ht.viewport=new Re,S[Nt]=ht),ht.matrix.fromArray(Wt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Wt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Nt===0&&(y.matrix.copy(ht.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),gt===!0&&y.cameras.push(ht)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Nt=f.getDepthInformation(Mt[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,s.renderState)}}for(let Mt=0;Mt<w.length;Mt++){let gt=_[Mt],zt=w[Mt];gt!==null&&zt!==void 0&&zt.update(gt,lt,h||o)}pt&&pt(tt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let et=new yd;et.setAnimationLoop(It),this.setAnimationLoop=function(tt){pt=tt},this.dispose=function(){}}},os=new Nn,Gx=new ue;function Hx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,_d(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&l(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,w):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,_=v.envMapRotation;w&&(g.envMap.value=w,os.copy(_),os.x*=-1,os.y*=-1,os.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(os)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let _=w.program;n.uniformBlockBinding(v,_)}function h(v,w){let _=s[v.id];_===void 0&&(p(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",g));let P=w.program;n.updateUBOMapping(v,P);let M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function u(v){let w=f();v.__bindingPointIndex=w;let _=i.createBuffer(),P=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],_=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,T=_.length;M<T;M++){let b=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,y=b.length;S<y;S++){let A=b[S];if(l(A,M,S,P)===!0){let I=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],L=0;for(let q=0;q<D.length;q++){let k=D[q],$=x(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+L,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(v,w,_,P){let M=v.value,T=w+"_"+_;if(P[T]===void 0)return typeof M=="number"||typeof M=="boolean"?P[T]=M:P[T]=M.clone(),!0;{let b=P[T];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return P[T]=M,!0}else if(b.equals(M)===!1)return b.copy(M),!0}return!1}function p(v){let w=v.uniforms,_=0,P=16;for(let T=0,b=w.length;T<b;T++){let S=Array.isArray(w[T])?w[T]:[w[T]];for(let y=0,A=S.length;y<A;y++){let I=S[y],D=Array.isArray(I.value)?I.value:[I.value];for(let L=0,q=D.length;L<q;L++){let k=D[L],$=x(k),K=_%P,at=K%$.boundary,Q=K+at;_+=at,Q!==0&&P-Q<$.storage&&(_+=P-Q),I.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=$.storage}}}let M=_%P;return M>0&&(_+=P-M),v.__size=_,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function g(v){let w=v.target;w.removeEventListener("dispose",g);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var Jo=class{constructor(t={}){let{canvas:e=Zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,P=!1,M=0,T=0,b=null,S=-1,y=null,A=new Re,I=new Re,D=null,L=new bt(0),q=0,k=e.width,$=e.height,K=1,at=null,Q=null,pt=new Re(0,0,k,$),It=new Re(0,0,k,$),et=!1,tt=new Er,lt=!1,Mt=!1,gt=new ue,zt=new ue,Nt=new C,Wt=new Re,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function vt(){return b===null?K:1}let U=n;function Bt(R,W){return e.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",O,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",H,!1),U===null){let W="webgl2";if(U=Bt(W,R),U===null)throw Bt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ut,Tt,At,Yt,Dt,F,E,Y,rt,Z,G,it,st,ft,yt,ct,xt,mt,Ft,_t,Pt,Xt,jt,z;function V(){ut=new o1(U),ut.init(),Xt=new zx(U,ut),Tt=new t1(U,ut,t,Xt),At=new Ux(U,ut),Tt.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),Yt=new l1(U),Dt=new bx,F=new Bx(U,ut,At,Dt,Tt,Xt,Yt),E=new n1(_),Y=new r1(_),rt=new gm(U),jt=new Qg(U,rt),Z=new a1(U,rt,Yt,jt),G=new u1(U,Z,rt,Yt),Ft=new h1(U,Tt,F),ct=new e1(Dt),it=new Mx(_,E,Y,ut,Tt,jt,ct),st=new Hx(_,Dt),ft=new wx,yt=new Ix(ut),mt=new $g(_,E,Y,At,G,l,c),xt=new Fx(_,G,Tt),z=new Wx(U,Yt,Tt,At),_t=new jg(U,ut,Yt),Pt=new c1(U,ut,Yt),Yt.programs=it.programs,_.capabilities=Tt,_.extensions=ut,_.properties=Dt,_.renderLists=ft,_.shadowMap=xt,_.state=At,_.info=Yt}V();let B=new bl(_,U);this.xr=B,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=ut.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ut.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(k,$,!1))},this.getSize=function(R){return R.set(k,$)},this.setSize=function(R,W,j=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,$=W,e.width=Math.floor(R*K),e.height=Math.floor(W*K),j===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(k*K,$*K).floor()},this.setDrawingBufferSize=function(R,W,j){k=R,$=W,K=j,e.width=Math.floor(R*j),e.height=Math.floor(W*j),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(pt)},this.setViewport=function(R,W,j,J){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,W,j,J),At.viewport(A.copy(pt).multiplyScalar(K).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,W,j,J){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,W,j,J),At.scissor(I.copy(It).multiplyScalar(K).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){At.setScissorTest(et=R)},this.setOpaqueSort=function(R){at=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(R=!0,W=!0,j=!0){let J=0;if(R){let X=!1;if(b!==null){let Et=b.texture.format;X=Et===Kl||Et===Zl||Et===Yl}if(X){let Et=b.texture.type,Ut=Et===Si||Et===ds||Et===Tr||Et===Js||Et===Xl||Et===ql,Ot=mt.getClearColor(),Ht=mt.getClearAlpha(),ie=Ot.r,ce=Ot.g,qt=Ot.b;Ut?(p[0]=ie,p[1]=ce,p[2]=qt,p[3]=Ht,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=ie,x[1]=ce,x[2]=qt,x[3]=Ht,U.clearBufferiv(U.COLOR,0,x))}else J|=U.COLOR_BUFFER_BIT}W&&(J|=U.DEPTH_BUFFER_BIT),j&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",H,!1),ft.dispose(),yt.dispose(),Dt.dispose(),E.dispose(),Y.dispose(),G.dispose(),jt.dispose(),z.dispose(),it.dispose(),B.dispose(),B.removeEventListener("sessionstart",be),B.removeEventListener("sessionend",_e),ve.stop()};function O(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let R=Yt.autoReset,W=xt.enabled,j=xt.autoUpdate,J=xt.needsUpdate,X=xt.type;V(),Yt.autoReset=R,xt.enabled=W,xt.autoUpdate=j,xt.needsUpdate=J,xt.type=X}function H(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){let W=R.target;W.removeEventListener("dispose",nt),dt(W)}function dt(R){St(R),Dt.remove(R)}function St(R){let W=Dt.get(R).programs;W!==void 0&&(W.forEach(function(j){it.releaseProgram(j)}),R.isShaderMaterial&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,j,J,X,Et){W===null&&(W=Qt);let Ut=X.isMesh&&X.matrixWorld.determinant()<0,Ot=ee(R,W,j,J,X);At.setMaterial(J,Ut);let Ht=j.index,ie=1;if(J.wireframe===!0){if(Ht=Z.getWireframeAttribute(j),Ht===void 0)return;ie=2}let ce=j.drawRange,qt=j.attributes.position,le=ce.start*ie,se=(ce.start+ce.count)*ie;Et!==null&&(le=Math.max(le,Et.start*ie),se=Math.min(se,(Et.start+Et.count)*ie)),Ht!==null?(le=Math.max(le,0),se=Math.min(se,Ht.count)):qt!=null&&(le=Math.max(le,0),se=Math.min(se,qt.count));let Se=se-le;if(Se<0||Se===1/0)return;jt.setup(X,J,Ot,j,Ht);let Ve,$t=_t;if(Ht!==null&&(Ve=rt.get(Ht),$t=Pt,$t.setIndex(Ve)),X.isMesh)J.wireframe===!0?(At.setLineWidth(J.wireframeLinewidth*vt()),$t.setMode(U.LINES)):$t.setMode(U.TRIANGLES);else if(X.isLine){let Vt=J.linewidth;Vt===void 0&&(Vt=1),At.setLineWidth(Vt*vt()),X.isLineSegments?$t.setMode(U.LINES):X.isLineLoop?$t.setMode(U.LINE_LOOP):$t.setMode(U.LINE_STRIP)}else X.isPoints?$t.setMode(U.POINTS):X.isSprite&&$t.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)$t.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))$t.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Vt=X._multiDrawStarts,Ye=X._multiDrawCounts,ge=X._multiDrawCount,nn=Ht?rt.get(Ht).bytesPerElement:1,bn=Dt.get(J).currentProgram.getUniforms();for(let xn=0;xn<ge;xn++)bn.setValue(U,"_gl_DrawID",xn),$t.render(Vt[xn]/nn,Ye[xn])}else if(X.isInstancedMesh)$t.renderInstances(le,Se,X.count);else if(j.isInstancedBufferGeometry){let Vt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ye=Math.min(j.instanceCount,Vt);$t.renderInstances(le,Se,Ye)}else $t.render(le,Se)};function Ct(R,W,j){R.transparent===!0&&R.side===We&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,wt(R,W,j),R.side=ki,R.needsUpdate=!0,wt(R,W,j),R.side=We):wt(R,W,j)}this.compile=function(R,W,j=null){j===null&&(j=R),m=yt.get(j),m.init(W),w.push(m),j.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),R!==j&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let J=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Et=X.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let Ot=Et[Ut];Ct(Ot,j,X),J.add(Ot)}else Ct(Et,j,X),J.add(Et)}),w.pop(),m=null,J},this.compileAsync=function(R,W,j=null){let J=this.compile(R,W,j);return new Promise(X=>{function Et(){if(J.forEach(function(Ut){Dt.get(Ut).currentProgram.isReady()&&J.delete(Ut)}),J.size===0){X(R);return}setTimeout(Et,10)}ut.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Gt=null;function Kt(R){Gt&&Gt(R)}function be(){ve.stop()}function _e(){ve.start()}let ve=new yd;ve.setAnimationLoop(Kt),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(R){Gt=R,B.setAnimationLoop(R),R===null?ve.stop():ve.start()},B.addEventListener("sessionstart",be),B.addEventListener("sessionend",_e),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(W),W=B.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,W,b),m=yt.get(R,w.length),m.init(W),w.push(m),zt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),tt.setFromProjectionMatrix(zt),Mt=this.localClippingEnabled,lt=ct.init(this.clippingPlanes,Mt),g=ft.get(R,v.length),g.init(),v.push(g),B.enabled===!0&&B.isPresenting===!0){let Et=_.xr.getDepthSensingMesh();Et!==null&&Be(Et,W,-1/0,_.sortObjects)}Be(R,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(at,Q),ht=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,ht&&mt.addToRenderList(g,R),this.info.render.frame++,lt===!0&&ct.beginShadows();let j=m.state.shadowsArray;xt.render(j,R,W),lt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,X=g.transmissive;if(m.setupLights(),W.isArrayCamera){let Et=W.cameras;if(X.length>0)for(let Ut=0,Ot=Et.length;Ut<Ot;Ut++){let Ht=Et[Ut];ot(J,X,R,Ht)}ht&&mt.render(R);for(let Ut=0,Ot=Et.length;Ut<Ot;Ut++){let Ht=Et[Ut];oe(g,R,Ht,Ht.viewport)}}else X.length>0&&ot(J,X,R,W),ht&&mt.render(R),oe(g,R,W);b!==null&&(F.updateMultisampleRenderTarget(b),F.updateRenderTargetMipmap(b)),R.isScene===!0&&R.onAfterRender(_,R,W),jt.resetDefaultState(),S=-1,y=null,w.pop(),w.length>0?(m=w[w.length-1],lt===!0&&ct.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Be(R,W,j,J){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||tt.intersectsSprite(R)){J&&Wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(zt);let Ut=G.update(R),Ot=R.material;Ot.visible&&g.push(R,Ut,Ot,j,Wt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||tt.intersectsObject(R))){let Ut=G.update(R),Ot=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Wt.copy(R.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Wt.copy(Ut.boundingSphere.center)),Wt.applyMatrix4(R.matrixWorld).applyMatrix4(zt)),Array.isArray(Ot)){let Ht=Ut.groups;for(let ie=0,ce=Ht.length;ie<ce;ie++){let qt=Ht[ie],le=Ot[qt.materialIndex];le&&le.visible&&g.push(R,Ut,le,j,Wt.z,qt)}}else Ot.visible&&g.push(R,Ut,Ot,j,Wt.z,null)}}let Et=R.children;for(let Ut=0,Ot=Et.length;Ut<Ot;Ut++)Be(Et[Ut],W,j,J)}function oe(R,W,j,J){let X=R.opaque,Et=R.transmissive,Ut=R.transparent;m.setupLightsView(j),lt===!0&&ct.setGlobalState(_.clippingPlanes,j),J&&At.viewport(A.copy(J)),X.length>0&&Lt(X,W,j),Et.length>0&&Lt(Et,W,j),Ut.length>0&&Lt(Ut,W,j),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ot(R,W,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new qn(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Br:Si,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let Et=m.state.transmissionRenderTarget[J.id],Ut=J.viewport||A;Et.setSize(Ut.z,Ut.w);let Ot=_.getRenderTarget();_.setRenderTarget(Et),_.getClearColor(L),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),ht&&mt.render(j);let Ht=_.toneMapping;_.toneMapping=zi;let ie=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),lt===!0&&ct.setGlobalState(_.clippingPlanes,J),Lt(R,j,J),F.updateMultisampleRenderTarget(Et),F.updateRenderTargetMipmap(Et),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let qt=0,le=W.length;qt<le;qt++){let se=W[qt],Se=se.object,Ve=se.geometry,$t=se.material,Vt=se.group;if($t.side===We&&Se.layers.test(J.layers)){let Ye=$t.side;$t.side=cn,$t.needsUpdate=!0,Jt(Se,j,J,Ve,$t,Vt),$t.side=Ye,$t.needsUpdate=!0,ce=!0}}ce===!0&&(F.updateMultisampleRenderTarget(Et),F.updateRenderTargetMipmap(Et))}_.setRenderTarget(Ot),_.setClearColor(L,q),ie!==void 0&&(J.viewport=ie),_.toneMapping=Ht}function Lt(R,W,j){let J=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Et=R.length;X<Et;X++){let Ut=R[X],Ot=Ut.object,Ht=Ut.geometry,ie=J===null?Ut.material:J,ce=Ut.group;Ot.layers.test(j.layers)&&Jt(Ot,W,j,Ht,ie,ce)}}function Jt(R,W,j,J,X,Et){R.onBeforeRender(_,W,j,J,X,Et),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(_,W,j,J,R,Et),X.transparent===!0&&X.side===We&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,_.renderBufferDirect(j,W,J,X,R,Et),X.side=ki,X.needsUpdate=!0,_.renderBufferDirect(j,W,J,X,R,Et),X.side=We):_.renderBufferDirect(j,W,J,X,R,Et),R.onAfterRender(_,W,j,J,X,Et)}function wt(R,W,j){W.isScene!==!0&&(W=Qt);let J=Dt.get(R),X=m.state.lights,Et=m.state.shadowsArray,Ut=X.state.version,Ot=it.getParameters(R,X.state,Et,W,j),Ht=it.getProgramCacheKey(Ot),ie=J.programs;J.environment=R.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(R.isMeshStandardMaterial?Y:E).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,ie===void 0&&(R.addEventListener("dispose",nt),ie=new Map,J.programs=ie);let ce=ie.get(Ht);if(ce!==void 0){if(J.currentProgram===ce&&J.lightsStateVersion===Ut)return Zt(R,Ot),ce}else Ot.uniforms=it.getUniforms(R),R.onBeforeCompile(Ot,_),ce=it.acquireProgram(Ot,Ht),ie.set(Ht,ce),J.uniforms=Ot.uniforms;let qt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qt.clippingPlanes=ct.uniform),Zt(R,Ot),J.needsLights=re(R),J.lightsStateVersion=Ut,J.needsLights&&(qt.ambientLightColor.value=X.state.ambient,qt.lightProbe.value=X.state.probe,qt.directionalLights.value=X.state.directional,qt.directionalLightShadows.value=X.state.directionalShadow,qt.spotLights.value=X.state.spot,qt.spotLightShadows.value=X.state.spotShadow,qt.rectAreaLights.value=X.state.rectArea,qt.ltc_1.value=X.state.rectAreaLTC1,qt.ltc_2.value=X.state.rectAreaLTC2,qt.pointLights.value=X.state.point,qt.pointLightShadows.value=X.state.pointShadow,qt.hemisphereLights.value=X.state.hemi,qt.directionalShadowMap.value=X.state.directionalShadowMap,qt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,qt.spotShadowMap.value=X.state.spotShadowMap,qt.spotLightMatrix.value=X.state.spotLightMatrix,qt.spotLightMap.value=X.state.spotLightMap,qt.pointShadowMap.value=X.state.pointShadowMap,qt.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=ce,J.uniformsList=null,ce}function te(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=qs.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Zt(R,W){let j=Dt.get(R);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function ee(R,W,j,J,X){W.isScene!==!0&&(W=Qt),F.resetTextureUnits();let Et=W.fog,Ut=J.isMeshStandardMaterial?W.environment:null,Ot=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:sr,Ht=(J.isMeshStandardMaterial?Y:E).get(J.envMap||Ut),ie=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ce=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qt=!!j.morphAttributes.position,le=!!j.morphAttributes.normal,se=!!j.morphAttributes.color,Se=zi;J.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Se=_.toneMapping);let Ve=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,$t=Ve!==void 0?Ve.length:0,Vt=Dt.get(J),Ye=m.state.lights;if(lt===!0&&(Mt===!0||R!==y)){let rn=R===y&&J.id===S;ct.setState(J,R,rn)}let ge=!1;J.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ye.state.version||Vt.outputColorSpace!==Ot||X.isBatchedMesh&&Vt.batching===!1||!X.isBatchedMesh&&Vt.batching===!0||X.isBatchedMesh&&Vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Vt.instancing===!1||!X.isInstancedMesh&&Vt.instancing===!0||X.isSkinnedMesh&&Vt.skinning===!1||!X.isSkinnedMesh&&Vt.skinning===!0||X.isInstancedMesh&&Vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Vt.instancingMorph===!1&&X.morphTexture!==null||Vt.envMap!==Ht||J.fog===!0&&Vt.fog!==Et||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ct.numPlanes||Vt.numIntersection!==ct.numIntersection)||Vt.vertexAlphas!==ie||Vt.vertexTangents!==ce||Vt.morphTargets!==qt||Vt.morphNormals!==le||Vt.morphColors!==se||Vt.toneMapping!==Se||Vt.morphTargetsCount!==$t)&&(ge=!0):(ge=!0,Vt.__version=J.version);let nn=Vt.currentProgram;ge===!0&&(nn=wt(J,W,X));let bn=!1,xn=!1,Ri=!1,he=nn.getUniforms(),ze=Vt.uniforms;if(At.useProgram(nn.program)&&(bn=!0,xn=!0,Ri=!0),J.id!==S&&(S=J.id,xn=!0),bn||y!==R){At.buffers.depth.getReversed()?(gt.copy(R.projectionMatrix),Jp(gt),$p(gt),he.setValue(U,"projectionMatrix",gt)):he.setValue(U,"projectionMatrix",R.projectionMatrix),he.setValue(U,"viewMatrix",R.matrixWorldInverse);let Fn=he.map.cameraPosition;Fn!==void 0&&Fn.setValue(U,Nt.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&he.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,xn=!0,Ri=!0)}if(X.isSkinnedMesh){he.setOptional(U,X,"bindMatrix"),he.setOptional(U,X,"bindMatrixInverse");let rn=X.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),he.setValue(U,"boneTexture",rn.boneTexture,F))}X.isBatchedMesh&&(he.setOptional(U,X,"batchingTexture"),he.setValue(U,"batchingTexture",X._matricesTexture,F),he.setOptional(U,X,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",X._indirectTexture,F),he.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",X._colorsTexture,F));let sn=j.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Ft.update(X,j,nn),(xn||Vt.receiveShadow!==X.receiveShadow)&&(Vt.receiveShadow=X.receiveShadow,he.setValue(U,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ze.envMap.value=Ht,ze.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(ze.envMapIntensity.value=W.environmentIntensity),xn&&(he.setValue(U,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Qe(ze,Ri),Et&&J.fog===!0&&st.refreshFogUniforms(ze,Et),st.refreshMaterialUniforms(ze,J,K,$,m.state.transmissionRenderTarget[R.id]),qs.upload(U,te(Vt),ze,F)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(qs.upload(U,te(Vt),ze,F),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&he.setValue(U,"center",X.center),he.setValue(U,"modelViewMatrix",X.modelViewMatrix),he.setValue(U,"normalMatrix",X.normalMatrix),he.setValue(U,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let rn=J.uniformsGroups;for(let Fn=0,Gn=rn.length;Fn<Gn;Fn++){let ur=rn[Fn];z.update(ur,nn),z.bind(ur,nn)}}return nn}function Qe(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function re(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(R,W,j){Dt.get(R.texture).__webglTexture=W,Dt.get(R.depthTexture).__webglTexture=j;let J=Dt.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){let j=Dt.get(R);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,j=0){b=R,M=W,T=j;let J=!0,X=null,Et=!1,Ut=!1;if(R){let Ht=Dt.get(R);if(Ht.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Ht.__webglFramebuffer===void 0)F.setupRenderTarget(R);else if(Ht.__hasExternalTextures)F.rebindTextures(R,Dt.get(R.texture).__webglTexture,Dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qt=R.depthTexture;if(Ht.__boundDepthTexture!==qt){if(qt!==null&&Dt.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(R)}}let ie=R.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Ut=!0);let ce=Dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ce[W])?X=ce[W][j]:X=ce[W],Et=!0):R.samples>0&&F.useMultisampledRTT(R)===!1?X=Dt.get(R).__webglMultisampledFramebuffer:Array.isArray(ce)?X=ce[j]:X=ce,A.copy(R.viewport),I.copy(R.scissor),D=R.scissorTest}else A.copy(pt).multiplyScalar(K).floor(),I.copy(It).multiplyScalar(K).floor(),D=et;if(At.bindFramebuffer(U.FRAMEBUFFER,X)&&J&&At.drawBuffers(R,X),At.viewport(A),At.scissor(I),At.setScissorTest(D),Et){let Ht=Dt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ht.__webglTexture,j)}else if(Ut){let Ht=Dt.get(R.texture),ie=W||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,j||0,ie)}S=-1},this.readRenderTargetPixels=function(R,W,j,J,X,Et,Ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){At.bindFramebuffer(U.FRAMEBUFFER,Ot);try{let Ht=R.texture,ie=Ht.format,ce=Ht.type;if(!Tt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-J&&j>=0&&j<=R.height-X&&U.readPixels(W,j,J,X,Xt.convert(ie),Xt.convert(ce),Et)}finally{let Ht=b!==null?Dt.get(b).__webglFramebuffer:null;At.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,W,j,J,X,Et,Ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){let Ht=R.texture,ie=Ht.format,ce=Ht.type;if(!Tt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-J&&j>=0&&j<=R.height-X){At.bindFramebuffer(U.FRAMEBUFFER,Ot);let qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,qt),U.bufferData(U.PIXEL_PACK_BUFFER,Et.byteLength,U.STREAM_READ),U.readPixels(W,j,J,X,Xt.convert(ie),Xt.convert(ce),0);let le=b!==null?Dt.get(b).__webglFramebuffer:null;At.bindFramebuffer(U.FRAMEBUFFER,le);let se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Kp(U,se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Et),U.deleteBuffer(qt),U.deleteSync(se),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,j=0){R.isTexture!==!0&&(xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);let J=Math.pow(2,-j),X=Math.floor(R.image.width*J),Et=Math.floor(R.image.height*J),Ut=W!==null?W.x:0,Ot=W!==null?W.y:0;F.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,Ut,Ot,X,Et),At.unbindTexture()},this.copyTextureToTexture=function(R,W,j=null,J=null,X=0){R.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],W=arguments[2],X=arguments[3]||0,j=null);let Et,Ut,Ot,Ht,ie,ce,qt,le,se,Se=R.isCompressedTexture?R.mipmaps[X]:R.image;j!==null?(Et=j.max.x-j.min.x,Ut=j.max.y-j.min.y,Ot=j.isBox3?j.max.z-j.min.z:1,Ht=j.min.x,ie=j.min.y,ce=j.isBox3?j.min.z:0):(Et=Se.width,Ut=Se.height,Ot=Se.depth||1,Ht=0,ie=0,ce=0),J!==null?(qt=J.x,le=J.y,se=J.z):(qt=0,le=0,se=0);let Ve=Xt.convert(W.format),$t=Xt.convert(W.type),Vt;W.isData3DTexture?(F.setTexture3D(W,0),Vt=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(F.setTexture2DArray(W,0),Vt=U.TEXTURE_2D_ARRAY):(F.setTexture2D(W,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let Ye=U.getParameter(U.UNPACK_ROW_LENGTH),ge=U.getParameter(U.UNPACK_IMAGE_HEIGHT),nn=U.getParameter(U.UNPACK_SKIP_PIXELS),bn=U.getParameter(U.UNPACK_SKIP_ROWS),xn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Se.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,ie),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ce);let Ri=R.isDataArrayTexture||R.isData3DTexture,he=W.isDataArrayTexture||W.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let ze=Dt.get(R),sn=Dt.get(W),rn=Dt.get(ze.__renderTarget),Fn=Dt.get(sn.__renderTarget);At.bindFramebuffer(U.READ_FRAMEBUFFER,rn.__webglFramebuffer),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let Gn=0;Gn<Ot;Gn++)Ri&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(R).__webglTexture,X,ce+Gn),R.isDepthTexture?(he&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(W).__webglTexture,X,se+Gn),U.blitFramebuffer(Ht,ie,Et,Ut,qt,le,Et,Ut,U.DEPTH_BUFFER_BIT,U.NEAREST)):he?U.copyTexSubImage3D(Vt,X,qt,le,se+Gn,Ht,ie,Et,Ut):U.copyTexSubImage2D(Vt,X,qt,le,se+Gn,Ht,ie,Et,Ut);At.bindFramebuffer(U.READ_FRAMEBUFFER,null),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else he?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Vt,X,qt,le,se,Et,Ut,Ot,Ve,$t,Se.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,X,qt,le,se,Et,Ut,Ot,Ve,Se.data):U.texSubImage3D(Vt,X,qt,le,se,Et,Ut,Ot,Ve,$t,Se):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,X,qt,le,Et,Ut,Ve,$t,Se.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,X,qt,le,Se.width,Se.height,Ve,Se.data):U.texSubImage2D(U.TEXTURE_2D,X,qt,le,Et,Ut,Ve,$t,Se);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ye),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ge),U.pixelStorei(U.UNPACK_SKIP_PIXELS,nn),U.pixelStorei(U.UNPACK_SKIP_ROWS,bn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,xn),X===0&&W.generateMipmaps&&U.generateMipmap(Vt),At.unbindTexture()},this.copyTextureToTexture3D=function(R,W,j=null,J=null,X=0){return R.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,R=arguments[2],W=arguments[3],X=arguments[4]||0),xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,W,j,J,X)},this.initRenderTarget=function(R){Dt.get(R).__webglFramebuffer===void 0&&F.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?F.setTextureCube(R,0):R.isData3DTexture?F.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?F.setTexture2DArray(R,0):F.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){M=0,T=0,b=null,At.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var js=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gu=new C,Hu=new Re,Wu=new Re,Xx=new C,Xu=new ue,Ao=new C,mc=new fs,qu=new ue,gc=new Vo,tr=class extends Fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new ue,this.bindMatrixInverse=new ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ao),this.boundingSphere.expandByPoint(Ao)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(s),t.ray.intersectsSphere(mc)!==!1&&(qu.copy(s).invert(),gc.copy(t.ray).applyMatrix4(qu),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,gc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Hu.fromBufferAttribute(s.attributes.skinIndex,t),Wu.fromBufferAttribute(s.attributes.skinWeight,t),Gu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Wu.getComponent(r);if(o!==0){let a=Hu.getComponent(r);Xu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Xx.copy(Gu).applyMatrix4(Xu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sl=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,c,h=Rn,u=Rn,f,d){super(null,o,a,c,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yu=new ue,qx=new ue,$o=class i{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ue)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ue;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:qx;Yu.multiplyMatrices(a,e[r]),Yu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Sl(e,t,t,Un,ii);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Cr),this.bones.push(o),this.boneInverses.push(new ue().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var wi=class extends Sn{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,l=(o-u)/d;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new ue;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(an(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(an(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Rr=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,l=h-this.aY;c=d*u-l*f+this.aX,h=d*f+l*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wl=class extends Rr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,f){let d=(o-r)/h-(a-r)/(h+u)+(a-o)/u,l=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,l*=u,s(o,a,d,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Eo=new C,xc=new jl,_c=new jl,yc=new jl,wn=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),h=Eo);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),x=Math.pow(f.distanceToSquared(d),l),g=Math.pow(d.distanceToSquared(u),l);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),xc.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,x,g),_c.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,x,g),yc.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),_c.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),yc.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return n.set(xc.calc(c),_c.calc(c),yc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Yx(i,t){let e=1-i;return e*e*t}function Zx(i,t){return 2*(1-i)*i*t}function Kx(i,t){return i*i*t}function br(i,t,e,n){return Yx(i,t)+Zx(i,e)+Kx(i,n)}function Jx(i,t){let e=1-i;return e*e*e*t}function $x(i,t){let e=1-i;return 3*e*e*i*t}function Qx(i,t){return 3*(1-i)*i*i*t}function jx(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return Jx(i,t)+$x(i,e)+Qx(i,n)+jx(i,s)}var Qo=class extends Bn{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends Bn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends Bn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Bn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Bn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},er=class extends Bn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,c.x,h.x,u.x,f.x),Zu(a,c.y,h.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},na=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:wn,CubicBezierCurve:Qo,CubicBezierCurve3:Tl,EllipseCurve:Rr,LineCurve:jo,LineCurve3:Al,QuadraticBezierCurve:ta,QuadraticBezierCurve3:er,SplineCurve:ea}),El=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new na[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new na[s.type]().fromJSON(s))}return this}},ia=class extends El{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ta(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qo(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new Rr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ri=class i extends Ae{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/e,f=new C,d=new Rt,l=new C,p=new C,x=new C,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,x.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,p.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),c.push(l.x,l.y,l.z),x.copy(p)}for(let v=0;v<=e;v++){let w=n+v*u*s,_=Math.sin(w),P=Math.cos(w);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*_,f.y=t[M].y,f.z=t[M].x*P,o.push(f.x,f.y,f.z),d.x=v/e,d.y=M/(t.length-1),a.push(d.x,d.y);let T=c[3*M+0]*_,b=c[3*M+1],S=c[3*M+0]*P;h.push(T,b,S)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let _=w+v*t.length,P=_,M=_+t.length,T=_+t.length+1,b=_+1;r.push(P,M,b),r.push(T,b,M)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var oi=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new C,u=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let l=n+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hn=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],l=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(l,2));function v(){let _=new C,P=new C,M=0,T=(e-t)/n;for(let b=0;b<=r;b++){let S=[],y=b/r,A=y*(e-t)+t;for(let I=0;I<=s;I++){let D=I/s,L=D*c+a,q=Math.sin(L),k=Math.cos(L);P.x=A*q,P.y=-y*n+g,P.z=A*k,f.push(P.x,P.y,P.z),_.set(q,T,k).normalize(),d.push(_.x,_.y,_.z),l.push(D,1-y),S.push(p++)}x.push(S)}for(let b=0;b<s;b++)for(let S=0;S<r;S++){let y=x[S][b],A=x[S+1][b],I=x[S+1][b+1],D=x[S][b+1];(t>0||S!==0)&&(u.push(y,A,D),M+=3),(e>0||S!==r-1)&&(u.push(A,I,D),M+=3)}h.addGroup(m,M,0),m+=M}function w(_){let P=p,M=new Rt,T=new C,b=0,S=_===!0?t:e,y=_===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*y,0),d.push(0,y,0),l.push(.5,.5),p++;let A=p;for(let I=0;I<=s;I++){let L=I/s*c+a,q=Math.cos(L),k=Math.sin(L);T.x=S*k,T.y=g*y,T.z=S*q,f.push(T.x,T.y,T.z),d.push(0,y,0),M.x=q*.5+.5,M.y=k*.5*y+.5,l.push(M.x,M.y),p++}for(let I=0;I<s;I++){let D=P+I,L=A+I;_===!0?u.push(L,L+1,D):u.push(L+1,L,D),b+=3}h.addGroup(m,b,_===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ai=class i extends hn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sa=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new C,_=new C,P=new C;for(let M=0;M<e.length;M+=3)l(e[M+0],w),l(e[M+1],_),l(e[M+2],P),c(w,_,P,v)}function c(v,w,_,P){let M=P+1,T=[];for(let b=0;b<=M;b++){T[b]=[];let S=v.clone().lerp(_,b/M),y=w.clone().lerp(_,b/M),A=M-b;for(let I=0;I<=A;I++)I===0&&b===M?T[b][I]=S:T[b][I]=S.clone().lerp(y,I/A)}for(let b=0;b<M;b++)for(let S=0;S<2*(M-b)-1;S++){let y=Math.floor(S/2);S%2===0?(d(T[b][y+1]),d(T[b+1][y]),d(T[b][y])):(d(T[b][y+1]),d(T[b+1][y+1]),d(T[b+1][y]))}}function h(v){let w=new C;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(v),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function u(){let v=new C;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let _=g(v)/2/Math.PI+.5,P=m(v)/Math.PI+.5;o.push(_,1-P)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let w=o[v+0],_=o[v+2],P=o[v+4],M=Math.max(w,_,P),T=Math.min(w,_,P);M>.9&&T<.1&&(w<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function l(v,w){let _=v*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function p(){let v=new C,w=new C,_=new C,P=new C,M=new Rt,T=new Rt,b=new Rt;for(let S=0,y=0;S<r.length;S+=9,y+=6){v.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),b.set(o[y+4],o[y+5]),P.copy(v).add(w).add(_).divideScalar(3);let A=g(P);x(M,y+0,v,A),x(T,y+2,w,A),x(b,y+4,_,A)}}function x(v,w,_,P){P<0&&v.x===1&&(o[w]=v.x-1),_.x===0&&_.z===0&&(o[w]=P/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var vn=class extends ia{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ia().fromJSON(s))}return this}},t_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,u,f,d,l;if(n&&(r=r_(i,t,r,e)),i.length>80*e){a=h=i[0],c=u=i[1];for(let p=e;p<s;p+=e)f=i[p],d=i[p+1],f<a&&(a=f),d<c&&(c=d),f>h&&(h=f),d>u&&(u=d);l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ir(r,o,e,a,c,l,0),o}};function wd(i,t,e,n,s){let r,o;if(s===g_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ku(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ku(r,i[r],i[r+1],o);return o&&fa(o,o.next)&&(Dr(o),o=o.next),o}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fa(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(i,t,e,n,s,r,o){if(!i)return;!o&&r&&h_(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?n_(i,n,s,r):e_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Dr(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=i_(ps(i),t,e),Ir(i,t,e,n,s,r,2)):o===2&&s_(i,t,e,n,s,r):Ir(ps(i),t,e,n,s,r,1);break}}}function e_(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<h?a:h:c<h?c:h,d=s>r?s>o?s:o:r>o?r:o,l=a>c?a>h?a:h:c>h?c:h,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=l&&Gs(s,a,r,c,o,h,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,u=s.y,f=r.y,d=o.y,l=a<c?a<h?a:h:c<h?c:h,p=u<f?u<d?u:d:f<d?f:d,x=a>c?a>h?a:h:c>h?c:h,g=u>f?u>d?u:d:f>d?f:d,m=Cl(l,p,t,e,n),v=Cl(x,g,t,e,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=m&&_&&_.z<=v;){if(w.x>=l&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Gs(a,u,c,f,h,d,w.x,w.y)&&Ge(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gs(a,u,c,f,h,d,_.x,_.y)&&Ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=m;){if(w.x>=l&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Gs(a,u,c,f,h,d,w.x,w.y)&&Ge(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=v;){if(_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gs(a,u,c,f,h,d,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function i_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!fa(s,r)&&Td(s,n,n.next,r)&&Pr(s,r)&&Pr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Dr(n),Dr(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function s_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&f_(o,a)){let c=Ad(o,a);o=ps(o,o.next),c=ps(c,c.next),Ir(o,t,e,n,s,r,0),Ir(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function r_(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=wd(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(d_(h));for(s.sort(o_),r=0;r<s.length;r++)e=a_(s[r],e);return e}function o_(i,t){return i.x-t.x}function a_(i,t){let e=c_(i,t);if(!e)return t;let n=Ad(e,i);return ps(n,n.next),ps(e,e.next)}function c_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gs(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Pr(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&l_(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function l_(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function h_(i,t,e,n){let s=i;do s.z===0&&(s.z=Cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,u_(s)}function u_(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function Cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function d_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function f_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!p_(i,t)&&(Pr(i,t)&&Pr(t,i)&&m_(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||fa(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fa(i,t){return i.x===t.x&&i.y===t.y}function Td(i,t,e,n){let s=Ro(Ge(i,t,e)),r=Ro(Ge(i,t,n)),o=Ro(Ge(e,n,i)),a=Ro(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Co(i,e,t)||r===0&&Co(i,n,t)||o===0&&Co(e,i,n)||a===0&&Co(e,t,n))}function Co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ro(i){return i>0?1:i<0?-1:0}function p_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Pr(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function m_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ad(i,t){let e=new Rl(i.i,i.x,i.y),n=new Rl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ku(i,t,e,n){let s=new Rl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function g_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ju(t),$u(n,t);let o=t.length;e.forEach(Ju);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,$u(n,e[c]);let a=t_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ms=class i extends Ae{constructor(t=new vn([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:x_,w,_=!1,P,M,T,b;m&&(w=m.getSpacedPoints(u),_=!0,d=!1,P=m.computeFrenetFrames(u,!1),M=new C,T=new C,b=new C),d||(g=0,l=0,p=0,x=0);let S=a.extractPoints(h),y=S.shape,A=S.holes;if(!Oi.isClockWise(y)){y=y.reverse();for(let ht=0,vt=A.length;ht<vt;ht++){let U=A[ht];Oi.isClockWise(U)&&(A[ht]=U.reverse())}}let D=Oi.triangulateShape(y,A),L=y;for(let ht=0,vt=A.length;ht<vt;ht++){let U=A[ht];y=y.concat(U)}function q(ht,vt,U){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(vt,U)}let k=y.length,$=D.length;function K(ht,vt,U){let Bt,ut,Tt,At=ht.x-vt.x,Yt=ht.y-vt.y,Dt=U.x-ht.x,F=U.y-ht.y,E=At*At+Yt*Yt,Y=At*F-Yt*Dt;if(Math.abs(Y)>Number.EPSILON){let rt=Math.sqrt(E),Z=Math.sqrt(Dt*Dt+F*F),G=vt.x-Yt/rt,it=vt.y+At/rt,st=U.x-F/Z,ft=U.y+Dt/Z,yt=((st-G)*F-(ft-it)*Dt)/(At*F-Yt*Dt);Bt=G+At*yt-ht.x,ut=it+Yt*yt-ht.y;let ct=Bt*Bt+ut*ut;if(ct<=2)return new Rt(Bt,ut);Tt=Math.sqrt(ct/2)}else{let rt=!1;At>Number.EPSILON?Dt>Number.EPSILON&&(rt=!0):At<-Number.EPSILON?Dt<-Number.EPSILON&&(rt=!0):Math.sign(Yt)===Math.sign(F)&&(rt=!0),rt?(Bt=-Yt,ut=At,Tt=Math.sqrt(E)):(Bt=At,ut=Yt,Tt=Math.sqrt(E/2))}return new Rt(Bt/Tt,ut/Tt)}let at=[];for(let ht=0,vt=L.length,U=vt-1,Bt=ht+1;ht<vt;ht++,U++,Bt++)U===vt&&(U=0),Bt===vt&&(Bt=0),at[ht]=K(L[ht],L[U],L[Bt]);let Q=[],pt,It=at.concat();for(let ht=0,vt=A.length;ht<vt;ht++){let U=A[ht];pt=[];for(let Bt=0,ut=U.length,Tt=ut-1,At=Bt+1;Bt<ut;Bt++,Tt++,At++)Tt===ut&&(Tt=0),At===ut&&(At=0),pt[Bt]=K(U[Bt],U[Tt],U[At]);Q.push(pt),It=It.concat(pt)}for(let ht=0;ht<g;ht++){let vt=ht/g,U=l*Math.cos(vt*Math.PI/2),Bt=p*Math.sin(vt*Math.PI/2)+x;for(let ut=0,Tt=L.length;ut<Tt;ut++){let At=q(L[ut],at[ut],Bt);gt(At.x,At.y,-U)}for(let ut=0,Tt=A.length;ut<Tt;ut++){let At=A[ut];pt=Q[ut];for(let Yt=0,Dt=At.length;Yt<Dt;Yt++){let F=q(At[Yt],pt[Yt],Bt);gt(F.x,F.y,-U)}}}let et=p+x;for(let ht=0;ht<k;ht++){let vt=d?q(y[ht],It[ht],et):y[ht];_?(T.copy(P.normals[0]).multiplyScalar(vt.x),M.copy(P.binormals[0]).multiplyScalar(vt.y),b.copy(w[0]).add(T).add(M),gt(b.x,b.y,b.z)):gt(vt.x,vt.y,0)}for(let ht=1;ht<=u;ht++)for(let vt=0;vt<k;vt++){let U=d?q(y[vt],It[vt],et):y[vt];_?(T.copy(P.normals[ht]).multiplyScalar(U.x),M.copy(P.binormals[ht]).multiplyScalar(U.y),b.copy(w[ht]).add(T).add(M),gt(b.x,b.y,b.z)):gt(U.x,U.y,f/u*ht)}for(let ht=g-1;ht>=0;ht--){let vt=ht/g,U=l*Math.cos(vt*Math.PI/2),Bt=p*Math.sin(vt*Math.PI/2)+x;for(let ut=0,Tt=L.length;ut<Tt;ut++){let At=q(L[ut],at[ut],Bt);gt(At.x,At.y,f+U)}for(let ut=0,Tt=A.length;ut<Tt;ut++){let At=A[ut];pt=Q[ut];for(let Yt=0,Dt=At.length;Yt<Dt;Yt++){let F=q(At[Yt],pt[Yt],Bt);_?gt(F.x,F.y+w[u-1].y,w[u-1].x+U):gt(F.x,F.y,f+U)}}}tt(),lt();function tt(){let ht=s.length/3;if(d){let vt=0,U=k*vt;for(let Bt=0;Bt<$;Bt++){let ut=D[Bt];zt(ut[2]+U,ut[1]+U,ut[0]+U)}vt=u+g*2,U=k*vt;for(let Bt=0;Bt<$;Bt++){let ut=D[Bt];zt(ut[0]+U,ut[1]+U,ut[2]+U)}}else{for(let vt=0;vt<$;vt++){let U=D[vt];zt(U[2],U[1],U[0])}for(let vt=0;vt<$;vt++){let U=D[vt];zt(U[0]+k*u,U[1]+k*u,U[2]+k*u)}}n.addGroup(ht,s.length/3-ht,0)}function lt(){let ht=s.length/3,vt=0;Mt(L,vt),vt+=L.length;for(let U=0,Bt=A.length;U<Bt;U++){let ut=A[U];Mt(ut,vt),vt+=ut.length}n.addGroup(ht,s.length/3-ht,1)}function Mt(ht,vt){let U=ht.length;for(;--U>=0;){let Bt=U,ut=U-1;ut<0&&(ut=ht.length-1);for(let Tt=0,At=u+g*2;Tt<At;Tt++){let Yt=k*Tt,Dt=k*(Tt+1),F=vt+Bt+Yt,E=vt+ut+Yt,Y=vt+ut+Dt,rt=vt+Bt+Dt;Nt(F,E,Y,rt)}}}function gt(ht,vt,U){c.push(ht),c.push(vt),c.push(U)}function zt(ht,vt,U){Wt(ht),Wt(vt),Wt(U);let Bt=s.length/3,ut=v.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);Qt(ut[0]),Qt(ut[1]),Qt(ut[2])}function Nt(ht,vt,U,Bt){Wt(ht),Wt(vt),Wt(Bt),Wt(vt),Wt(U),Wt(Bt);let ut=s.length/3,Tt=v.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);Qt(Tt[0]),Qt(Tt[1]),Qt(Tt[3]),Qt(Tt[1]),Qt(Tt[2]),Qt(Tt[3])}function Wt(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function Qt(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return __(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new na[s.type]().fromJSON(s)),new i(n,t.options)}},x_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new Rt(r,o),new Rt(a,c),new Rt(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],l=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new Rt(o,1-c),new Rt(h,1-f),new Rt(d,1-p),new Rt(x,1-m)]:[new Rt(a,1-c),new Rt(u,1-f),new Rt(l,1-p),new Rt(g,1-m)]}};function __(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fr=class i extends sa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ra=class i extends sa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var nr=class i extends Ae{constructor(t=new vn([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function h(u){let f=s.length/3,d=u.extractPoints(e),l=d.shape,p=d.holes;Oi.isClockWise(l)===!1&&(l=l.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Oi.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Oi.triangulateShape(l,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];l=l.concat(v)}for(let g=0,m=l.length;g<m;g++){let v=l[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],w=v[0]+f,_=v[1]+f,P=v[2]+f;n.push(w,_,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return y_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function y_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var He=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new C,d=new C,l=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],w=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let M=P/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+w*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(M+_,1-w),v.push(h++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let w=u[m][v+1],_=u[m][v],P=u[m+1][v],M=u[m+1][v+1];(m!==0||o>0)&&l.push(w,_,M),(m!==n-1||c<Math.PI)&&l.push(_,P,M)}this.setIndex(l),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zn=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],u=new C,f=new C,d=new C;for(let l=0;l<=n;l++)for(let p=0;p<=s;p++){let x=p/s*r,g=l/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),h.push(p/s),h.push(l/n)}for(let l=1;l<=n;l++)for(let p=1;p<=s;p++){let x=(s+1)*l+p-1,g=(s+1)*(l-1)+p-1,m=(s+1)*(l-1)+p,v=(s+1)*l+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ci=class i extends Ae{constructor(t=new er(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,h=new Rt,u=new C,f=[],d=[],l=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(l,2));function x(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),v(),m()}function g(w){u=t.getPointAt(w/e,u);let _=o.normals[w],P=o.binormals[w];for(let M=0;M<=s;M++){let T=M/s*Math.PI*2,b=Math.sin(T),S=-Math.cos(T);c.x=S*_.x+b*P.x,c.y=S*_.y+b*P.y,c.z=S*_.z+b*P.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let _=1;_<=s;_++){let P=(s+1)*(w-1)+(_-1),M=(s+1)*w+(_-1),T=(s+1)*w+_,b=(s+1)*(w-1)+_;p.push(P,M,b),p.push(M,T,b)}}function v(){for(let w=0;w<=e;w++)for(let _=0;_<=s;_++)h.x=w/e,h.y=_/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new na[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wi=class extends Hi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Lr=class extends Hi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function Io(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function v_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Il=class extends ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=t,a=2*e-n;break;case Yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qh:o=t,c=2*n-e;break;case Yh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,l=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-l)*g+(1.5+l)*x+.5*p,_=l*g-l*x;for(let P=0;P!==a;++P)r[P]=m*o[u+P]+v*o[h+P]+w*o[c+P]+_*o[f+P];return r}},Pl=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*f+o[c+d]*u;return r}},Dl=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case No:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&v_(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,l=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let l=0;l!==n;++l)e[d+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=ol;var gs=class extends Zn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=No;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Zn{};Fl.prototype.ValueTypeName="color";var Ll=class extends Zn{};Ll.prototype.ValueTypeName="number";var Ul=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Te.slerpFlat(r,0,o,h-a,o,h,c);return r}},oa=class extends Zn{InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Zn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=No;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Zn{};Nl.prototype.ValueTypeName="vector";var Bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(u))return p}return null}}},M_=new Bl,zl=class{constructor(t){this.manager=t!==void 0?t:M_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},aa=class extends Ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vc=new ue,Qu=new C,ju=new C,ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var td=new ue,gr=new C,Mc=new C,Ol=class extends ca{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(gr),Mc.copy(n.position),Mc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mc),n.updateMatrixWorld(),s.makeTranslation(-gr.x,-gr.y,-gr.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}},la=class extends Ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},kl=class extends ca{constructor(){super(new Yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new kl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var th="\\[\\]\\.:\\/",b_=new RegExp("["+th+"]","g"),eh="[^"+th+"]",S_="[^"+th.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",eh),T_=/(WCOD+)?/.source.replace("WCOD",S_),A_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),E_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),C_=new RegExp("^"+w_+T_+A_+E_+"$"),R_=["material","materials","bones","map"],Vl=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(b_,"")}static parseTrackName(t){let e=C_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Vl;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qi=Math.PI/180,Ue=(i,t,e)=>Math.min(e,Math.max(t,i)),li=i=>Math.min(1,Math.max(0,i)),xe=(i,t,e)=>i+(t-i)*e,zr=i=>i*i*(3-2*i),Yi=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},Kn=(i,t)=>1-Math.exp(-i*t);function _s(i,t,e,n=1,s=128){let r=document.createElement("canvas");r.width=Math.max(2,Math.round(i*s)),r.height=Math.max(2,Math.round(t*s));let o=r.getContext("2d");o.scale(s,s),e(o,i,t);let a=new wi(r);return a.colorSpace=Ze,a.wrapS=a.wrapT=wr,a.anisotropy=n,a.userData.size=[i,t],a}function pa(i,t){if(!i)return null;let e=new Image;return e.onload=()=>{try{t(e)}catch{}},e.onerror=()=>{},e.decoding="async",e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),e}var me=(i,t=.9,e)=>new Wi(Object.assign({color:i,roughness:t},e));function Ee(i,t,e,n=0,s=0,r=0,o=!0){let a=new Fe(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var en=(i,t,e,n,s,r,o,a,c)=>Ee(i,new Yn(e,n,s),t,r,o,a,c);function Ti(i,t){i&&(i.traverse(e=>{e.geometry&&e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:e.material?[e.material]:[])n.map&&!(t&&t.has(n.map))&&n.map.dispose(),n.dispose()}),i.removeFromParent())}function nh(i,t=6){let e=/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(i||"");if(!e)return null;let n=parseFloat(e[3]),s=parseFloat(e[4]);if(!(n>0&&s>0))return null;let r=i.replace(/<svg\b/,o=>o+` width="${Math.round(n*t)}" height="${Math.round(s*t)}"`);return r.indexOf("xmlns=")<0&&(r=r.replace(/<svg\b/,o=>o+' xmlns="http://www.w3.org/2000/svg"')),[r,n,s]}function Ed(i,t,e,n){let s=nh(i);if(!s)return null;let r=t*s[1]/s[2],o=new Wi({color:"#ffffff",roughness:1,alphaTest:.5,side:We}),a=new Fe(new si(r,t),o);return a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,pa(s[0],c=>{if(!a.parent)return;let h=document.createElement("canvas");h.width=Math.round(s[1]*6),h.height=Math.round(s[2]*6),h.getContext("2d").drawImage(c,0,0,h.width,h.height);let u=new wi(h);u.colorSpace=Ze,u.anisotropy=e,o.map=u,o.needsUpdate=!0,a.visible=!0,n()}),a.userData.w=r,a}var Dd=(i,t=.45)=>{let e=new vn;for(let n=0;n<10;n++){let s=n*Math.PI/5+Math.PI/2,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},Fd=[[0,-17],[3.2,-9.6],[9.6,-13],[7.8,-5.4],[15.4,-4.8],[10,.4],[14.6,4.8],[6.6,4.6],[5.8,13],[0,7.6],[-5.8,13],[-6.6,4.6],[-14.6,4.8],[-10,.4],[-15.4,-4.8],[-7.8,-5.4],[-9.6,-13],[-3.2,-9.6]];function I_(i){if(i==="ball")return new He(.075,14,10).translate(0,-.085,0);let t=new vn;if(i==="flag")t.moveTo(-.1,0),t.lineTo(.1,0),t.lineTo(0,-.2),t.closePath();else if(i==="heart")t.moveTo(0,-.2),t.bezierCurveTo(-.15,-.11,-.16,-.03,-.12,0),t.bezierCurveTo(-.08,.03,-.02,.02,0,-.03),t.bezierCurveTo(.02,.02,.08,.03,.12,0),t.bezierCurveTo(.16,-.03,.15,-.11,0,-.2);else{if(i==="star")return new nr(Dd(.1)).translate(0,-.1,0);if(i==="flower")return new oi(.085,20).translate(0,-.09,0);if(i==="leaf")Fd.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*.0075,-n*.0075-.13)),t.closePath();else return null}return new nr(t)}var P_=1.134/80,D_={tsuyu:.42/80,summer:.42/40};function $e(){let i=[],t=[],e=[],n=new bt,s=new ue,r=new ue,o=new fe,a=new C,c=new Te,h=new Nn(0,0,0,"YXZ"),u=new C,f=new C,d=new ue,l=[],p=m=>{m&&m.isQuaternion?c.copy(m):(h.set(m?m[0]:0,m?m[1]:0,m?m[2]:0),c.setFromEuler(h))},x=m=>{Array.isArray(m)?u.set(m[0],m[1],m[2]):u.setScalar(m??1)},g={add(m,v,w=0,_=0,P=0,M,T){let b=m.index?m.toNonIndexed():m;p(M),x(T),s.compose(f.set(w,_,P),c,u).premultiply(d),o.getNormalMatrix(s);let S=b.attributes.position,y=b.attributes.normal,A=typeof v=="function";A||n.set(v);for(let I=0;I<S.count;I++)a.fromBufferAttribute(S,I),A&&v(a,n),a.applyMatrix4(s),i.push(a.x,a.y,a.z),a.fromBufferAttribute(y,I).applyMatrix3(o).normalize(),t.push(a.x,a.y,a.z),e.push(n.r,n.g,n.b);return b!==m&&b.dispose(),m.dispose(),g},group(m,v,w,_,P,M){return l.push(d.clone()),p(_),x(P),d.multiply(r.compose(f.set(m,v,w),c,u)),M(),d.copy(l.pop()),g},count:()=>i.length/9,mesh(m=.85,v,w=!0){let _=new Ae;_.setAttribute("position",new ne(i,3)),_.setAttribute("normal",new ne(t,3)),_.setAttribute("color",new ne(e,3));let P=new Fe(_,me("#ffffff",m,Object.assign({vertexColors:!0},v)));return P.castShadow=w,P.receiveShadow=!0,P}};return g}var Me=(i=1,t=14,e=10)=>new He(i,t,e),Mn=(i,t,e,n=16,s=!1)=>new hn(i,t,e,n,1,s),pn=(i,t,e)=>new Yn(i,t,e),ys=i=>new C(i[0],i[1],i[2]||0),F_=(i,t,e=14,n=6)=>new ci(new wn(i.map(ys)),e,t,n,!1);function On(i,t,e,n,s,r){i.add(F_(t,e,s,r),n);let o=t[0],a=t[t.length-1];i.add(Me(e,8,6),n,o[0],o[1],o[2]||0),i.add(Me(e,8,6),n,a[0],a[1],a[2]||0)}function Or(i,t,e,n,s){let r=[[-i/2,s,-t/2],[i/2,s,-t/2],[i/2,s,t/2],[-i/2,s,t/2]],o=[[-e/2,0,-n/2],[e/2,0,-n/2],[e/2,0,n/2],[-e/2,0,n/2]],a=[[r[3],r[2],r[1],r[0]],[o[0],o[1],o[2],o[3]],[o[3],o[2],r[2],r[3]],[o[1],o[0],r[0],r[1]],[o[2],o[1],r[1],r[2]],[o[0],o[3],r[3],r[0]]],c=[];for(let[u,f,d,l]of a)c.push(...u,...f,...d,...u,...d,...l);let h=new Ae;return h.setAttribute("position",new ne(c,3)),h.computeVertexNormals(),h}function Ld(i,t){let e=new vn;return i.forEach(([n,s],r)=>e[r?"lineTo":"moveTo"](n,s)),e.closePath(),new ms(e,{depth:t,bevelEnabled:!1,curveSegments:6}).translate(0,0,-t/2)}function Jn(i,t,e,n,s,r=0,o=!1){let a=e*Math.sqrt(Math.max(0,1-(n/i)**2-(s/t)**2));o&&(a=-a);let c=n/(i*i),h=s/(t*t),u=a/(e*e),f=Math.hypot(c,h,u)||1;return{x:n+c/f*r,y:s+h/f*r,z:a+u/f*r,rx:-Math.asin(h/f),ry:Math.atan2(c,u)}}function Cd(i,t,e,n,s,r,o,a=0,c=[0,0,0]){let h=s.map(([u,f])=>{let d=Jn(t,e,n,u,f,a);return[d.x+c[0],d.y+c[1],d.z+c[2]]});On(i,h,r,o,Math.max(8,s.length*3),5)}var Vr=(i,t,e,n=8)=>Array.from({length:n+1},(s,r)=>{let o=r/n,a=1-o;return[a*a*i[0]+2*a*o*t[0]+o*o*e[0],a*a*i[1]+2*a*o*t[1]+o*o*e[1]]}),L_=new C(0,1,0),U_=new C(1,0,0),Rd=(i,t,e=L_)=>new Te().setFromUnitVectors(e,ys(t).sub(ys(i)).normalize()),Id=(i,t,e,n)=>i.set(t).lerp(N_.set(e),n),N_=new bt,Pd=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},kr=(i,t=.7)=>Ld(Fd.map(([e,n])=>[e*i,-n*i]),t),ih={halloween(){let i=$e(),t=22,e=16,n=20,s=16,r=(c,h)=>1+.06*Math.cos(c*8)*h,o=new He(1,32,16,-Math.PI/2);{let c=o.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),f=c.getY(h),d=c.getZ(h),l=Math.sqrt(Math.max(0,1-f*f)),p=r(Math.atan2(d,u),l);c.setXYZ(h,u*p,f*(.9+.1*l),d*p)}o.computeVertexNormals()}i.add(o,(c,h)=>{let u=Math.sqrt(Math.max(0,1-c.y*c.y));Id(h,"#F0A04B","#C97A30",Pd(.55,1,(1-Math.cos(Math.atan2(c.z,c.x)*8))/2)*u*.9)},0,s,0,null,[t,e,n]);let a=(c,h,u=0)=>{let f=Jn(t,e,n,c,h,u),d=c/t,l=h/e,p=Math.sqrt(Math.max(0,1-d*d-l*l)),x=r(Math.atan2(p,d),Math.sqrt(Math.max(0,1-l*l)));return f.x*=x,f.z*=x,f.y+=s,f};for(let c of[-1,1]){let h=a(c*8.33,1,.2);i.add(Ld([[c*1.67,3],[-c*3.33,-1],[c*1.67,-2]],1.4),"#5A3A24",h.x,h.y,h.z,[h.rx,h.ry,0])}{let c=Vr([-9,-7],[0,-13],[9,-7],10).map(([h,u])=>{let f=a(h,u,.3);return[f.x,f.y,f.z]});On(i,c,1.2,"#5A3A24",24,5)}return On(i,[[0,s+14.6,0],[.6,s+19,0],[3,s+22.5,0],[7,s+24.5,0]],1.7,"#5C8A3A",12,7),i.add(Me(7,16,12),"#9F8BD6",26,7,8),i.add(Me(6,16,12),"#F7A9C4",-26,6,6),{g:i.mesh(.8),r:.42}},newyear(){let i=$e();return i.add(Or(48,46,60,56,12),"#C9A97A"),i.add(Me(1,24,14),"#FFFFFF",0,21,0,null,[26,10,22]),i.add(Me(1,24,14),"#FFFFFF",0,37,0,null,[19,8,16]),i.add(Me(8,18,12),"#F5A43A",0,51.5,0,null,[1,.92,1]),i.add(Mn(.9,.9,2.6,8),"#5C8A3A",0,59.4,0),i.add(Me(1,10,8),"#5C8A3A",4.6,60.2,0,[0,0,.45],[5,1.1,2.6]),{g:i.mesh(.85),r:.46}},valentine(){let i=$e(),t="#FFFFFF";i.add(pn(48,32,42),"#F497B0",0,16,0),i.add(pn(56,12,50),"#F7A9C4",0,36,0),i.add(pn(5,30.6,43),t,0,15.3,0),i.add(pn(48.8,30.6,5),t,0,15.3,0),i.add(pn(5.4,12.8,50.8),t,0,36,0),i.add(pn(56.8,12.8,5.4),t,0,36,0);for(let e of[-1,1])i.add(Me(1,14,10),t,e*7.8,47.4,0,[0,0,e*.42],[7.6,4.6,4]);return i.add(Me(2.9,12,8),t,0,44.8,0),{g:i.mesh(.8),r:.44}},sakura(){let i=$e(),t="#8B5A3C";i.add(Mn(10,7,28,20),"#7EC4E8",0,14,0),i.add(new zn(10,1.1,8,20),"#7EC4E8",0,28,0,[Math.PI/2,0,0]);let e=[[-26,70,6],[28,68,-4],[2,74,-2],[-8,62,20],[10,60,-20]],n=[[-12,48,3],[12,46,-2],[2,50,-1],[-5,46,9],[6,45,-9]];return e.forEach((r,o)=>On(i,[[0,24,0],n[o],r],1.3,t,12,6)),[[-26,70,6],[-16,62,5],[28,68,-4],[16,58,-3],[2,74,-2],[-6,52,2],[10,46,0],[-8,62,20],[-4,50,12],[10,60,-20],[6,49,-11],[-20,52,-6],[20,50,8]].forEach(([r,o,a],c)=>{let h=Math.hypot(r,a),u=h<5?c*1.9:Math.atan2(r,a),f=h<5?-1.2:-.45;i.group(r,o,a,[f,u,c*.7],1,()=>{for(let d=0;d<5;d++){let l=d*Math.PI*2/5+Math.PI/2;i.add(Me(3.3,8,6),"#F9C6D3",Math.cos(l)*3.5,Math.sin(l)*3.5,0,null,[1,1,.5])}i.add(Me(1.9,8,6),"#E8869E",0,0,.9,null,[1,1,.8])})}),{g:i.mesh(.85),r:.34}},kodomo(){let i=new ye,t=$e(),e=-30;t.add(Mn(1.7,1.9,92,10),"#8B5A3C",e,46,0),t.add(Me(4,14,10),"#F5C843",e,93,0),t.add(Mn(5,6.6,3,14),"#8B5A3C",e,1.5,0),i.add(t.mesh(.85));let n=[[76,50,"#2E2A33"],[52,44,"#E8505A"],[28,36,"#5B8FD9"]].map(([s,r,o])=>{let a=$e(),c=[[5.4,0],[7.4,2.5],[8,r*.32],[6.8,r*.7],[4.4,r],[6.9,r+8]].map(([u,f])=>new Rt(u,f));a.group(0,0,0,null,[1,1,.62],()=>{a.add(new ri(c,18),o,0,0,0,[0,0,-Math.PI/2]),a.add(new zn(5.4,.9,6,18),"#FFFFFF",0,0,0,[0,Math.PI/2,0])});for(let u of[-1,1])a.add(Me(2.7,10,8),"#FFFFFF",8,1.6,u*4.9,null,[1,1,.35]),a.add(Me(1.3,8,6),"#2E2A33",8.3,1.6,u*5.6,null,[1,1,.4]);let h=a.mesh(.85,{side:We});return h.position.set(e+2,s,0),i.add(h),h});return{g:i,r:.45,tick(s){n.forEach((r,o)=>{r.rotation.y=Math.sin(s*1.5+o*1.3)*.15,r.rotation.z=Math.sin(s*1.1+o*.9)*.05-.05})}}},tanabata(){let i=$e(),t="#7CC26A",e=o=>-6*(o/92)**1.6;On(i,[1.7,30,62,92].map(o=>[e(o),o,0]),1.7,"#5C8A3A",16,7);let n=(o,a)=>{let c=[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],h=ys(a).sub(ys(o)).length();i.add(Me(1,10,6),t,c[0],c[1],c[2],Rd(o,a,U_),[h/2,2.1,2.1])},s=["#F0728E","#F5C843","#7EC4E8","#B8A6EC","#7CC26A","#F0A04B"];[[22,26,6],[52,22,-5],[18,48,-7],[58,46,7],[26,70,3],[56,70,-4]].forEach(([o,a,c],h)=>{let u=o-40,f=98-a,d=u<0?-1:1;n([e(f-2),f-2,0],[u,f,c]),i.add(pn(6,14,.7),s[h],u-d*1,f-9.5,c,[0,h*.9-1.6,0]),i.add(Mn(.3,.3,3,5),"#B9A79A",u-d*1,f-1.5,c)}),[[5,84,12],[-9,60,-14],[7,40,13],[-5,30,-12],[-11,87,-7],[3,91,3]].forEach(([o,a,c])=>n([e(a-3),a-3,0],[o+e(a),a,c]));let r=i.mesh(.85);return{g:r,r:.3,tick(o){r.rotation.z=Math.sin(o*.9)*.02,r.rotation.x=Math.sin(o*.7+1)*.012}}},summer(){let i=$e(),t=32,e=.5;i.add(new He(t,22,22,-e,e*2,0,Math.PI),(s,r)=>Id(r,"#3E8A45","#2C6A36",Pd(.2,.8,Math.abs(Math.sin(Math.atan2(s.z,-s.x)*9+Math.sin(s.y*.55)*.5)))),0,t,0,[0,0,Math.PI/2]);let n=(s,r)=>{let o=new vn;return o.moveTo(-s,0),o.absarc(0,0,s,Math.PI,Math.PI*2,!1),r>0&&(o.lineTo(r,0),o.absarc(0,0,r,Math.PI*2,Math.PI,!0)),o.closePath(),new nr(o,18)};for(let s of[1,-1]){let r=new C(0,Math.sin(e),s*Math.cos(e)),o=new C(0,Math.cos(e),-s*Math.sin(e)),a=new C().crossVectors(o,r),c=new Te().setFromRotationMatrix(new ue().makeBasis(a,o,r));i.group(0,t,0,c,1,()=>{i.add(n(t,t-1.4),"#3E8A45"),i.add(n(t-1.4,t-3.2),"#F2EFC9"),i.add(n(t-3.2,0),"#E8505A"),[[-14,8],[0,12],[14,8]].forEach(([h,u])=>i.add(Me(1,8,6),"#2E2A33",h,-u,.2,null,[1.6,2.6,.8]))})}return{g:i.mesh(.75),r:.4}},tsukimi(){let i=$e(),t="#B9A06A",e="#E7D9B0",n=-13;i.add(Mn(5.2,6.4,14,16),"#C9A97A",n,7,0);let s=[[[n,12,0],[n-1.5,30,0],[n-3,48,0]],[[n,12,0],[n-5,45,3],[n-17,66,5]],[[n+1,12,0],[n+7,45,-3],[n+25,62,-4]],[[n,12,1],[n+1,44,8],[n+5,60,18]],[[n,12,-1],[n-3,42,-8],[n-3,58,-16]]],r=[[[n-3,48,0],[n+1,64,0]],[[n-17,66,5],[n-15,52,6]],[[n+25,62,-4],[n+37,61,-5]],[[n+5,60,18],[n+8,47,23]],[[n-3,58,-16],[n-2,45,-21]]];s.forEach(a=>On(i,a,1.1,t,12,5)),r.forEach(([a,c])=>{let h=ys(c).sub(ys(a)).length();i.add(Me(1,10,8),e,(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2,Rd(a,c),[2.9,h/2+1.5,2.9])});let o=19;return i.add(Or(22,22,30,30,8),"#C9A97A",o,0,0),[[-6.4,3.7],[6.4,3.7],[0,-7.4]].forEach(([a,c])=>i.add(Me(6,14,10),"#FFFFFF",o+a,13.6,c)),i.add(Me(6,14,10),"#FFFFFF",o,23,0),{g:i.mesh(.85),r:.44}},momiji(){let i=new ye,t=$e(),e=32,n=22,s=26;t.add(new He(1,24,10,0,Math.PI*2,0,Math.PI/2),"#E7A05A",0,0,0,null,[e,n,s]);let r=[[20,56,"#E8505A",-20],[34,50,"#F5C843",10],[48,52,"#D9772E",-8],[60,58,"#E8505A",24],[28,62,"#F0A04B",0],[52,63,"#F5C843",-30]],o=f=>s*Math.sqrt(Math.max(0,1-(f/e)**2)),a=-Math.PI/2+.16,c=2.4,h=(f,d,l,p,x)=>{let g=p*Math.PI/180;if(d<7){t.add(kr(.42),l,f,c,x?-o(f)-1.5:o(f)+3,[a,x?Math.PI:0,x?g:-g]);return}let m=Jn(e,n,s,f,d,.5,x);t.add(kr(.42),l,m.x,m.y,m.z,[m.rx,m.ry,x?g:-g])};r.forEach(([f,d,l,p],x)=>{h(f-40,66-d,l,p,!1),h(40-f+(x%2?3:-3),66-d+x%3*2-1,r[(x+2)%6][2],p,!0)});{let f=Jn(e,n,s,-2,21.4,.5);t.add(kr(.4),"#F5C843",f.x,f.y,f.z,[f.rx,f.ry,2.2])}t.add(kr(.4),"#F0A04B",-e-2.5,c,5,[a,-Math.PI/2,.5]),t.add(kr(.4),"#D9772E",e+3,c,-4,[a,Math.PI/2,-.4]),t.group(6,27.5,3,[0,.25,.24],1,()=>{t.add(Me(1,18,12),"#9B5C9E",0,0,0,null,[15.5,6.8,6.8]),t.add(Me(1,14,10),"#F7D774",12.6,.2,0,null,[3.4,5,5])}),i.add(t.mesh(.85));let u=$e();return On(u,[[4,40,3],[1.5,45.5,3],[4,51,3]],1,"#BDB5C8",10,5),On(u,[[12,42,3],[9.5,47.5,3],[12,53,3]],1,"#BDB5C8",10,5),i.add(u.mesh(1,{transparent:!0,opacity:.7,depthWrite:!1},!1)),{g:i,r:.46}},toshikoshi(){let i=$e(),t=n=>34-6*n/26,e=n=>28-5*n/26;i.add(Or(56,46,68,56,26),"#E8505A");for(let n of[6,16]){for(let s=-t(n)+5;s<t(n)-3;s+=8)for(let r of[-1,1])i.add(pn(4,1.3,.7),"#F7C1C6",s+2,n,r*(e(n)+.12));for(let s=-e(n)+5;s<e(n)-3;s+=8)for(let r of[-1,1])i.add(pn(.7,1.3,4),"#F7C1C6",r*(t(n)+.12),n,s+2)}return i.add(pn(72,7,60),"#C9A97A",0,28.5,0),i.add(Mn(11.5,14,7,20),"#E6D2AE",0,35.5,0),[[-7,42.4,2.5],[7,42.4,2.5],[0,42.4,-8.5],[0,50.6,-1]].forEach(([n,s,r])=>{i.add(Me(6,16,12),"#F5A031",n,s,r,null,[1,.9,1]),i.add(Mn(.9,1.1,1.3,6),"#3E7A30",n+.4,s+5.6,r)}),{g:i.mesh(.85),r:.5}},setsubun(){let i=$e(),t=-14,e="#D9B886",n="#8B6A3E",s="#EED19A";i.add(Or(40,36,34,30,26),e,t,0,0);for(let a of[-1,1])i.add(pn(41.4,2,2),n,t,25.6,a*17.6),i.add(pn(2,2,37.2),n,t+a*19.7,25.6,0);let r=a=>Math.sin(a*12.9898)*43758.5453%1,o=0;return[[4,27.4,8.2],[3,31.8,8],[2,35.8,7.4]].forEach(([a,c,h])=>{for(let u=0;u<a;u++)for(let f=0;f<a;f++)o++,i.add(Me(3.6,9,7),s,t+(u-(a-1)/2)*h+r(o)*1.2,c+r(o+50)*.8,(f-(a-1)/2)*h+r(o+99)*1.2,null,[1,.86,1])}),i.group(23,18.2,7,[-.22,-.18,-.17],1,()=>{i.add(Me(1,26,16),"#E8505A",0,0,0,null,[16,18,5.5]);for(let u of[-1,1]){i.add(new ai(3.5,11.5,12),"#F5C843",u*9,19,0,[0,0,-u*.3]),Cd(i,16,18,5.5,Vr([u*10,4],[u*6,8],[u*2,4],6),1.15,"#2E2A33",.5),On(i,[[u*14,12,-1],[u*16.6,19.5,-1.5],[u*12.4,26,-1]],1.5,"#5A3A24",10,6);{let f=Jn(16,18,5.5,u*3.6,-9.2,.9);i.add(new ai(1.3,3.2,8),"#FFFFFF",f.x,f.y-1.2,f.z,[Math.PI,0,0])}}Cd(i,16,18,5.5,Vr([-7,-7],[0,-12],[7,-7],8),1.1,"#2E2A33",.5)}),{g:i.mesh(.85),r:.46}},hina(){let i=$e(),t="#2E2A33",e="#FBF3EA",n="#F5C843";i.add(Or(68,38,76,44,14),"#E8505A"),i.add(pn(69.8,1.6,39.8),n,0,12.2,0);let s=(r,o,a,c)=>{let h=f=>14-6*(f-14)/26;i.add(Mn(8,14,26,20),o,r,27,0),i.add(Me(1,16,8),o,r,40,0,null,[8,2.4,8]);for(let f of[-1,1]){let d=[[f*6,39.6],[f*3,27],[0,14.6]].map(([l,p])=>{let x=h(p)+.3;return[r+l,p,Math.sqrt(Math.max(0,x*x-l*l))]});On(i,d,.8,a,10,5)}c&&i.add(Mn(11.3,12,3,20,!0),n,r,26,0);let u=49;i.add(Me(9,20,14),e,r,u,0),i.add(new He(9.5,20,10,0,Math.PI*2,0,c?1.72:1.5),t,r,u,0,[-.55,0,0]),c?(i.add(Me(1,12,10),t,r,u-8,-7.4,null,[6.6,11,2.8]),i.add(new ai(4.6,6.4,6),n,r,u+11.2,-.6)):i.add(Mn(2.5,3,9,10),t,r,u+12.4,-1.4);{let f=Vr([-2.9,-3.3],[0,-5.6],[2.9,-3.3],6).map(([d,l])=>{let p=Jn(9,9,9,d,l,.25);return[r+p.x,u+p.y,p.z]});On(i,f,.55,"#3A2A33",10,5)}for(let f of[-1,1]){let d=Jn(9,9,9,f*4.4,-2.6,.05);i.add(Me(1,8,6),"#FF9DB2",r+d.x,u+d.y,d.z,[d.rx,d.ry,0],[2,2,.5]);let l=Jn(9,9,9,f*3.1,.2,.1);i.add(Me(1,8,6),"#3A2A33",r+l.x,u+l.y,l.z,[l.rx,l.ry,0],[.9,.9,.45])}};return s(-16,"#2E3A6E","#5B6FB0",!1),s(16,"#E8505A","#F7C1C6",!0),{g:i.mesh(.85),r:.5}}},sh={tsuyu(){let i=$e(),t=-24;i.add(Mn(.5,.5,14,5),"#9AA3B5",0,-7,0),i.add(Me(11,20,14),"#FFFFFF",0,t,0);let e=[[0,-52],[15.5,-52.6],[15.2,-51],[12.4,-44],[9,-37],[6.4,-32.5],[4.5,-31]].map(([s,r])=>new Rt(s,r));i.add(new ri(e,20),"#FFFFFF"),i.add(new zn(7.6,1.3,8,18),"#F0728E",0,-34.2,0,[Math.PI/2,0,0]);for(let s of[-1,1]){let r=Jn(11,11,11,s*4,1,.1);i.add(Me(1,8,6),"#3A3147",r.x,t+r.y,r.z,[r.rx,r.ry,0],[1.4,1.4,.6])}{let s=Vr([-3,-3],[0,-5.4],[3,-3],6).map(([r,o])=>{let a=Jn(11,11,11,r,o,.3);return[a.x,t+a.y,a.z]});On(i,s,.7,"#3A3147",10,5)}let n=i.mesh(.9,{side:We},!1);return{g:n,tick(s){n.rotation.z=Math.sin(s*1.7)*.09,n.rotation.x=Math.sin(s*1.1+.8)*.04}}},summer(){let i=new ye,t=$e(),e=$e(),n=$e();t.add(Mn(.45,.45,14,5),"#9AA3B5",0,-7,0),t.add(new zn(12,.7,6,24),"#6FA8C2",0,-26,0,[Math.PI/2,0,0]),t.add(Mn(.3,.3,12,5),"#9AA3B5",0,-27,0),t.add(Me(1.6,10,8),"#C9A44C",0,-29,0),[-.9,0,.9].forEach((r,o)=>{let a=Jn(12,12,12,Math.sin(r)*8,4.5+(o===1?1.4:0),.15);t.add(Me(1,8,6),"#F0728E",a.x,-26+a.y,a.z,[a.rx,a.ry,0],[2,1.5,.5])}),i.add(t.mesh(.8,null,!1)),e.add(new He(12,24,12,0,Math.PI*2,0,Math.PI/2),"#CDEEF7",0,-26,0),i.add(e.mesh(.25,{transparent:!0,opacity:.72,side:We,depthWrite:!1},!1)),n.add(Mn(.3,.3,4,5),"#9AA3B5",0,-2,0),n.add(pn(10,20,.5),"#FFF3C9",0,-14,0),n.add(pn(10.6,1,.6),"#C9A44C",0,-4.2,0),n.add(pn(10.6,1,.6),"#C9A44C",0,-23.8,0);let s=n.mesh(.9,{side:We},!1);return s.position.y=-32,i.add(s),{g:i,tick(r){i.rotation.z=Math.sin(r*2.1)*.07,s.rotation.z=Math.sin(r*2.1-.9)*.22,s.rotation.y=Math.sin(r*.8)*.5}}}},nv={item:Object.keys(ih).concat("christmas"),hang:Object.keys(sh)};function Ud(i,t,e){let n={solid:0,item:null,board:null,hang:null,strings:[],u:0,v:0,n:6,key:"",tick:null,hangTick:null,kind:""},s=new ye;i.add(s);function r(){for(let c of n.strings)Ti(c);n.strings=[],Ti(n.item),n.item=null,n.board=null,Ti(n.hang),n.hang=null,n.solid=0,n.tick=null,n.hangTick=null,n.kind=""}function o(){let c=new ye,h=$e(),u=$e();h.add(new hn(.08,.1,.24,12),"#8B5A3C",0,.12,0),[[.5,.62,.2],[.4,.56,.56],[.29,.5,.9]].forEach(([l,p,x],g)=>h.add(new ai(l,p,24),g%2?"#347A3C":"#3E8A45",0,x+p/2,0)),c.add(h.mesh(.9));let f=Ee(c,new ms(Dd(.12),{depth:.03,bevelEnabled:!1}),me("#F5C843",.5,{emissive:"#F5C843",emissiveIntensity:.25}),0,1.47,-.015,!1);f.name="star";let d=["#E8505A","#F5C843","#7EC4E8","#FFFFFF"];return[[.3,.42,.5],[-.34,.5,2.2],[.1,.5,3.9],[.27,.8,1.3],[-.24,.82,3.2],[.02,.86,5.2],[.16,1.12,2.6],[-.15,1.14,.4]].forEach(([l,p,x],g)=>{let m=Math.abs(l)+.02;u.add(new He(.052,12,8),d[g%4],Math.cos(x)*m,p,Math.sin(x)*m)}),c.add(u.mesh(.45,null,!1)),c}function a(){if(!n.item||n.board)return;let c=[n.v,n.u,n.n-n.v,n.n-n.u];n.item.rotation.y=[0,Math.PI/2,Math.PI,-Math.PI/2][c.indexOf(Math.min(c[0],c[1],c[2],c[3]))]}return n.set=(c,h,u,f)=>{if(r(),n.n=u,!!c){if(c.garland&&c.garland[0]){let[d,l]=c.garland,p=I_(d);p&&h.forEach(x=>{let g=new ye;g.position.z=.02,x.g.add(g),n.strings.push(g);let m=u*.05,v=u*.95,w=f-.1,_=.1+u*.03,P=new er(new C(m,w,.02),new C((m+v)/2,w-_*2,.02),new C(v,w,.02)),M=Ee(g,new ci(P,24,.008,5),me("#B9A79A",.9),0,0,0,!1);M.receiveShadow=!1;let T=l.map(b=>me(b,.8,{side:We}));for(let b=1;b<11;b++){let S=P.getPoint(b/11),y=Ee(g,p,T[b%T.length],S.x,S.y,d==="ball"?.06:.03,!1);if(y.receiveShadow=!1,d==="flower"){let A=Ee(g,new oi(.032,12),me("#F5C04A",.8),S.x,S.y-.09,.034,!1);A.receiveShadow=!1}}g.traverse(b=>{b.castShadow=!1})})}if(c.item){let d=n.item=new ye;s.add(d);let l=null;if(c.id==="christmas")d.add(o()),n.solid=.5,n.kind="solid";else{if(Object.prototype.hasOwnProperty.call(ih,c.id))try{l=ih[c.id]()}catch{l=null}if(l){let p=new ye;p.scale.setScalar(P_),p.add(l.g),d.add(p),n.solid=l.r||.42,n.tick=l.tick||null,n.kind="solid"}else{let p=nh(c.item),x=p?1.05*p[2]/p[1]*1.08:1.2,g=n.board=Ed(c.item,x,t,e);g&&(g.position.y=x/2-x*.04,d.add(g));let m=Ee(d,new oi(.42,24),new In({color:"#3A283C",transparent:!0,opacity:.16,depthWrite:!1}),0,.012,0,!1);m.rotation.x=-Math.PI/2,m.receiveShadow=!1,n.solid=.42,n.kind="board"}}d.position.set(n.u,0,n.v),a()}if(c.hang&&h[0]){let d=n.hang=new ye;h[0].g.add(d);let l=null;if(Object.prototype.hasOwnProperty.call(sh,c.id))try{l=sh[c.id]()}catch{l=null}if(l){d.position.set(h[0].at(u/2-1.25),f-.46-(n.strings.length?.16:0),.2);let x=new ye;x.scale.setScalar(D_[c.id]||.42/80),x.add(l.g),d.add(x);let g=Ee(d,new hn(.012,.012,.2,6),me("#B9A79A",.9),0,0,-.2/2,!1);g.rotation.x=Math.PI/2,g.receiveShadow=!1,g.name="peg",n.hangTick=l.tick||null}else{let p=nh(c.hang),x=p?.42*p[2]/p[1]:.63,g=Ed(c.hang,x,t,e);d.position.set(h[0].at(u/2-1.25),f-.46,.06),g&&(g.position.y=-x/2,d.add(g),n.hangTick=m=>{d.rotation.z=Math.sin(m*2.1)*.1})}}e()}},n.place=(c,h)=>{n.u=c,n.v=h,n.item&&(n.item.position.set(c,0,h),a())},n.update=(c,h,u,f)=>{if(n.board&&n.item){let d=Math.atan2(u.position.x-n.item.position.x,u.position.z-n.item.position.z);Math.abs(d-n.item.rotation.y)>.002&&(n.item.rotation.y=d)}return f||(n.tick&&n.tick(h),n.hangTick&&n.hangTick(h)),!1},n.dispose=()=>{r(),i.remove(s)},n}var Zi=3.35,rh=.14,Ce=.16,Ki={morning:{hemi:["#fff3e8","#f1e2d2",2.15],sun:["#ffd9b4",1.9,[.9,.62,.5]],fill:.45,lamp:0,glow:0},day:{hemi:["#ffffff","#f3ebdf",2.3],sun:["#fff6e6",1.9,[.5,.9,.75]],fill:.5,lamp:0,glow:0},evening:{hemi:["#ffd9bd","#d9a384",1.55],sun:["#ff9d5e",2.3,[-.95,.5,.5]],fill:.35,lamp:2.5,glow:.35},night:{hemi:["#98a4ea","#3a4078",1.4],sun:["#9db2ff",.7,[-.6,.9,.45]],fill:.15,lamp:13,glow:1}},Nd={morning:["#FFC4A3","#CFE9FF"],day:["#9ED2F4","#DDF2FF"],evening:["#F3906A","#F9D29C"],night:["#141A3A","#323A74"]};function B_(i,t){let e=i.pc,n=(s,r,o)=>_s(s,r,a=>{a.fillStyle=i.base,a.fillRect(0,0,s,r),a.fillStyle=e,o(a)},t);switch(i.pat){case"stripe":return n(.5,.5,s=>s.fillRect(.15,0,.2,.5));case"check":return n(1,1,s=>{s.fillRect(0,0,.5,1),s.fillRect(0,0,1,.5)});case"wood":return n(.7,.5,s=>s.fillRect(0,0,.035,.5));case"star":return n(1,1,s=>{for(let[r,o,a]of[[.25,.25,.05],[.75,.7,.034]]){s.beginPath();for(let c=0;c<10;c++){let h=c*Math.PI/5-Math.PI/2,u=c%2?a*.45:a;s.lineTo(r+Math.cos(h)*u,o+Math.sin(h)*u)}s.fill()}for(let[r,o]of[[.6,.2],[.2,.78]])s.beginPath(),s.arc(r,o,.018,0,7),s.fill()});case"heart":return n(.8,.8,s=>{for(let[r,o]of[[.22,.22],[.62,.62]])s.save(),s.translate(r,o),s.scale(.62,.62),s.beginPath(),s.moveTo(0,.1),s.bezierCurveTo(-.15,0,-.19,-.09,-.12,-.14),s.bezierCurveTo(-.07,-.175,-.02,-.14,0,-.1),s.bezierCurveTo(.02,-.14,.07,-.175,.12,-.14),s.bezierCurveTo(.19,-.09,.15,0,0,.1),s.fill(),s.restore()})}return n(.5,.5,s=>{s.beginPath(),s.arc(.25,.25,.06,0,7),s.fill()})}function z_(i,t){let e="rgba(120,80,40,.16)";return i.pat==="tile"?_s(1,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,1,1),n.fillStyle=i.c2,n.fillRect(0,0,.5,.5),n.fillRect(.5,.5,.5,.5)},t):i.pat==="tatami"?_s(2,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,2,1),n.fillStyle="rgba(90,110,50,.12)";for(let s of[.25,.5,.75])n.fillRect(0,s-.01,2,.02);n.fillStyle="rgba(90,110,50,.4)",n.fillRect(0,0,2,.023),n.fillRect(0,.977,2,.023),n.fillRect(0,0,.023,1),n.fillRect(1.977,0,.023,1)},t):i.pat==="plain"?_s(.5,.5,n=>{n.fillStyle=i.c1,n.fillRect(0,0,.5,.5),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(.25,.25,.028,0,7),n.fill()},t):_s(3,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,3,1),n.fillStyle=i.c2,n.globalAlpha=.28,n.fillRect(0,.5,1,.5),n.fillRect(1,0,2,.5),n.globalAlpha=1,n.fillStyle=e,n.fillRect(0,0,3,.018),n.fillRect(0,.982,3,.018),n.fillRect(0,.482,3,.036),n.fillRect(.982,0,.036,.5),n.fillRect(2.482,.5,.036,.5)},t)}function O_(i,t){return _s(2,2,e=>{if(i.stripe){e.fillStyle=i.stripe[1],e.fillRect(0,0,2,2),e.fillStyle=i.stripe[0];for(let s=0;s<2;s+=.25)e.fillRect(s,0,.15,2);return}let n=i.id==="tricolore"?[[1,"#1F4FA3"],[.86,"#D9272E"],[.76,"#FFFFFF"],[.68,"#1F4FA3"]]:[[1,i.rings[2]],[.63,i.rings[1]],[.58,i.rings[0]]];for(let[s,r]of n)e.fillStyle=r,e.beginPath(),e.arc(1,1,s,0,7),e.fill()},t)}function Bd(i,t){let e=new aa("#ffffff","#e9dccb",2),n=new Nr("#fff6e6",2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-4e-4,n.shadow.normalBias=.03;let s=new Nr("#ffffff",.6),r=new la("#ffd08a",0,11,1.6);i.add(e,n,n.target,s,s.target,r);let o=256,a=292,c=document.createElement("canvas");c.width=o,c.height=a;let h=document.createElement("canvas");h.width=o,h.height=a;let u=document.createElement("canvas");u.width=o,u.height=a;let f=new wi(c);f.colorSpace=Ze;let d=new Set([f]),l={n:5,tod:"day",room:null,shell:null,items:null,walls:[],posts:[],clock:null,lampShade:null,food:null,viewImg:null,weather:null,wAcc:0,frame:null,spots:{},obstacles:[],bed:{u:3.5,v:1.1,r:.9},season:null,dirty:!0,keys:{},lights:{hemi:e,sun:n,fill:s,lampLight:r}},p=l.season=Ud(i,t,()=>{l.dirty=!0});function x(){let M=h.getContext("2d"),T=Nd[l.tod]||Nd.day,b=M.createLinearGradient(0,0,0,a),S=l.tod==="night";b.addColorStop(0,T[0]),b.addColorStop(1,T[1]),M.globalAlpha=1,M.fillStyle=b,M.fillRect(0,0,o,a);let y=(A,I,D,L,q)=>{M.globalAlpha=q,M.fillStyle=L,M.beginPath(),M.arc(A,I,D,0,7),M.fill(),M.globalAlpha=1};if(S){for(let A=0;A<26;A++)y((A*97+31)%o,(A*61+17)%(a*.8),A%3?1.6:2.3,"#FFFFFF",.8);y(198,62,30,"#F6F0C8",1),M.fillStyle=T[0],M.beginPath(),M.arc(184,55,28,0,7),M.fill()}else y(198,62,44,"#FFE6A1",.35),y(198,62,34,"#FFE6A1",1);if(M.globalAlpha=S?.15:.9,M.fillStyle="#FFFFFF",M.beginPath(),M.ellipse(84,190,50,19,0,0,7),M.fill(),M.beginPath(),M.ellipse(80,176,26,22,0,0,7),M.fill(),M.globalAlpha=1,l.viewImg){let A=Math.max(o/100,a/128),I=100*A,D=128*A;if(S){let L=u.getContext("2d");L.globalCompositeOperation="source-over",L.clearRect(0,0,o,a),L.drawImage(l.viewImg,(o-I)/2,a-D,I,D),L.globalCompositeOperation="source-atop",L.fillStyle="rgba(8,10,30,.5)",L.fillRect(0,0,o,a),M.drawImage(u,0,0)}else M.drawImage(l.viewImg,(o-I)/2,a-D,I,D)}g(0,0)}function g(M){let T=c.getContext("2d");T.globalAlpha=1,T.drawImage(h,0,0);let b=l.weather;if(!b){f.needsUpdate=!0;return}if(b==="rain"){T.strokeStyle="rgba(255,255,255,.55)",T.lineWidth=2,T.beginPath();for(let S=0;S<26;S++){let y=S*53%(o+60)-30,A=(S*89+M*520)%(a+60)-30;T.moveTo(y,A),T.lineTo(y-7,A+26)}T.stroke()}else{let S=b==="snow"?["#FFFFFF","#FFFFFF"]:b==="petals"?["#F9C6D3","#F4B4C6"]:["#E8705A","#F0A04B"],y=b==="snow"?26:b==="petals"?16:20;for(let A=0;A<22;A++){let I=(A*71+23)%o+Math.sin(M*.9+A)*(b==="snow"?5:9),D=(A*131%a+M*y*(1+A%3*.25))%(a+16)-8;T.fillStyle=S[A%2],T.beginPath(),b==="snow"?T.arc(I,D,A%2?3:4,0,7):T.ellipse(I,D,6.5,4.2,M*.8+A,0,7),T.fill()}}f.needsUpdate=!0}function m(M){Ti(l.shell,d);let T=l.shell=new ye;i.add(T);let b=l.n,S=me("#FFFFFF",.8),y=me("#F3EDE4",.9),A=z_(M.floor,t);A.repeat.set(b/A.userData.size[0],b/A.userData.size[1]);let I=Ee(T,new si(b,b),me("#ffffff",.92,{map:A}),b/2,0,b/2,!1);I.rotation.x=-Math.PI/2;let D=new bt(M.floor.c2).lerp(new bt("#6A4A34"),.28);en(T,me(D,.95),b+Ce*2,rh,b+Ce*2,b/2,-rh/2-.002,b/2,!1);let L=B_(M.wall,t);L.repeat.set(b/L.userData.size[0],Zi/L.userData.size[1]);let q=me("#ffffff",.95,{map:L}),k=[{id:"A",pos:[0,0,b],ry:Math.PI/2,at:et=>b-et},{id:"B",pos:[0,0,0],ry:0,at:et=>et},{id:"C",pos:[b,0,0],ry:-Math.PI/2,at:et=>et},{id:"D",pos:[b,0,b],ry:Math.PI,at:et=>b-et}],$=l.walls;l.walls=k.map((et,tt)=>{let lt=new ye;return lt.position.set(...et.pos),lt.rotation.y=et.ry,T.add(lt),Ee(lt,new Yn(b,Zi,Ce),[y,y,y,y,q,y],b/2,Zi/2,-Ce/2,!1),en(lt,S,b,.1,Ce+.06,b/2,Zi+.05,-Ce/2,!1),en(lt,S,b,.17,.035,b/2,.085,.018,!1),{id:et.id,g:lt,at:et.at,k:$[tt]?$[tt].k:1,show:!0}});let[K,at,Q,pt]=l.walls;{let et=new ye;et.position.set(K.at(b/2),1.7,0),K.g.add(et),en(et,S,2.04,1.78,.07,0,0,.035),Ee(et,new si(1.78,1.52),new In({map:f,toneMapped:!1}),0,0,.074,!1),en(et,S,.07,1.52,.03,0,0,.08,!1),en(et,S,1.78,.07,.03,0,0,.08,!1),en(et,y,2.24,.1,.22,0,-.94,.11)}{let et=new ye;et.position.set(at.at(b*.26),2.2,.03),at.g.add(et);let tt=Ee(et,new hn(.36,.36,.05,40),me("#FFFFFF",.7),0,0,0);tt.rotation.x=Math.PI/2,Ee(et,new zn(.36,.042,10,48),me("#F2B8C6",.7),0,0,.01);let lt=me("#3A3147",.6),Mt=new ye,gt=new ye;Mt.position.z=gt.position.z=.034,et.add(Mt,gt),en(Mt,lt,.046,.18,.016,0,.08,0,!1),en(gt,lt,.032,.27,.016,0,.125,.006,!1),Ee(et,new He(.03,12,8),me("#EC6C8A",.6),0,0,.04,!1),l.clock={hour:Mt,min:gt}}{let et=new ye;et.position.set(at.at(b*.58),1.72,0),et.rotation.z=-.07,at.g.add(et),en(et,S,.95,.95,.06,0,0,.03);let tt=me("#ffffff",.9);Ee(et,new si(.78,.78),tt,0,0,.064,!1),en(et,me("#B9A79A",.8),.02,.2,.02,0,.57,.02,!1),l.frame={g:et,mat:tt,src:null},et.visible=!1}{let et=new ye;et.position.set(Q.at(Ue(b*.6,1,b-1)),0,0),Q.g.add(et),en(et,S,1.28,2.5,.05,0,1.25,.025),en(et,me("#E7C49A",.85),1.1,2.36,.05,0,1.18,.045);let tt=me("#F2DBB9",.85);en(et,tt,.7,.74,.02,0,1.78,.075,!1),en(et,tt,.7,.8,.02,0,.72,.075,!1),Ee(et,new He(.06,14,10),me("#F2B544",.35,{metalness:.5}),.4,1.22,.1)}{let et=new ye;et.position.set(pt.at(Ue(b*.58,1.2,b-1.2)),1.55,0),pt.g.add(et),en(et,me("#FFFFFF",.85),1.6,.07,.36,0,0,.18),[["#EC6C8A",.36],["#6FABE3",.43],["#EFB443",.31]].forEach(([lt,Mt],gt)=>en(et,me(lt,.8),.12,Mt,.25,-.6+gt*.14,.035+Mt/2,.17)),Ee(et,new hn(.11,.085,.18,16),me("#E08D6D",.85),.42,.125,.18);let tt=me("#7CC28F",.85);for(let lt of[-1,1]){let Mt=Ee(et,new He(.12,14,10),tt,.42+lt*.07,.33,.18);Mt.scale.set(.7,1.25,.5),Mt.rotation.z=-lt*.45}}for(let et of l.walls)et.g.traverse(tt=>{tt.castShadow=!1});l.posts=[[0,0,0,1],[b,0,1,2],[b,b,2,3],[0,b,3,0]].map(([et,tt,lt,Mt])=>{let gt=en(T,y,Ce+.03,Zi+.1,Ce+.03,et+(et?Ce/2:-Ce/2),0,tt+(tt?Ce/2:-Ce/2),!1);return gt.geometry.translate(0,(Zi+.1)/2,0),{m:gt,a:l.walls[lt],b:l.walls[Mt]}});let It=b*.75+1.6;Object.assign(n.shadow.camera,{left:-It,right:It,top:It,bottom:-It,near:1,far:60}),n.shadow.camera.updateProjectionMatrix(),n.target.position.set(b/2,0,b/2),s.target.position.set(b/2,1,b/2),l.keys.frame=null,l.keys.season=null}function v(M){Ti(l.items,d);let T=l.items=new ye;i.add(T);let b=y=>{let A=new ye;return A.userData.id=y,T.add(A),A},S=l.it={};if(!M.rug.none){let y=S.rug=b("rug"),A=O_(M.rug,t);A.wrapS=A.wrapT=vi;let I=Ee(y,new oi(1.9,64),me("#ffffff",1,{map:A}),0,.014,0,!1);I.rotation.x=-Math.PI/2,Ee(y,new hn(1.9,1.9,.012,64,1,!0),me(M.rug.stripe?M.rug.stripe[0]:M.rug.id==="tricolore"?"#1F4FA3":M.rug.rings[2],1),0,.008,0,!1)}{let y=S.bed=b("bed"),A=M.bed,I=Ee(y,new zn(.62,.25,18,44),me(A.c,.95),0,.2,0);I.rotation.x=Math.PI/2,I.scale.z=.8;let D=Ee(y,new He(.64,32,16),me(A.i,1),0,.14,0,!1);D.scale.y=.26}{let y=S.bowl=b("bowl"),A=[[0,0],[.27,0],[.31,.04],[.37,.26],[.39,.29],[.36,.3],[.33,.27],[.3,.2],[0,.2]].map(D=>new Rt(D[0],D[1]));Ee(y,new ri(A,36),me("#6FC3AE",.55));let I=l.food=new ye;y.add(I),[[-.13,.02,"#C98A48"],[-.04,-.1,"#B57638"],[.09,-.08,"#C98A48"],[.15,.05,"#B57638"],[.02,.08,"#D39A5A"],[-.06,.14,"#B57638"]].forEach(([D,L,q])=>{let k=Ee(I,new He(.085,14,10),me(q,1),D,.215,L,!1);k.scale.y=.7}),I.visible=!!l.filled}{let y=S.plant=b("plant");Ee(y,new hn(.2,.14,.42,24),me("#F1A889",.85),0,.21,0),Ee(y,new hn(.225,.225,.07,24),me("#E08F70",.85),0,.42,0),Ee(y,new hn(.18,.18,.02,20),me("#7A5A44",1),0,.45,0,!1);let A=me("#7CC28F",.8),I=me("#5FAE78",.8);[[0,.08,1.02,.34],[1.2,.5,.78,.3],[2.5,.42,.86,.3],[3.8,.55,.7,.28],[5,.3,.92,.3]].forEach(([D,L,q,k],$)=>{let K=new ye;K.position.y=.44,K.rotation.y=D,y.add(K);let at=new ye;at.rotation.z=-L,K.add(at),Ee(at,new He(.5,14,12),$%2?I:A,0,q/2,0).scale.set(k,q,.12)})}{let y=S.lamp=b("lamp"),A=me("#8C7A86",.6);Ee(y,new hn(.2,.22,.05,24),A,0,.025,0),Ee(y,new hn(.025,.025,1.2,10),A,0,.62,0),l.lampShade=me("#FFF3D6",.9,{emissive:"#FFD890",emissiveIntensity:0,side:We}),Ee(y,new hn(.11,.25,.44,28,1,!0),l.lampShade,0,1.42,0)}}function w(M){let T=l.n,b=l.it,S={rug:[T/2,T/2],bed:[T-1.5,1.1],bowl:[1,T-1.5],plant:[.5,T-.5],lamp:[T-.5,.5],deco:[T*.4,.55]},y={};for(let A in S){let I=M&&M[A];y[A]=I&&isFinite(I.u)&&isFinite(I.v)?[Ue(I.u,0,T),Ue(I.v,0,T)]:S[A]}l.spots=y;for(let A of["rug","bed","bowl","plant","lamp"])b[A]&&(b[A].position.x=y[A][0],b[A].position.z=y[A][1]);r.position.set(y.lamp[0],1.42,y.lamp[1]),l.bed={u:y.bed[0],v:y.bed[1],r:.9},l.obstacles=[{id:"bowl",u:y.bowl[0],v:y.bowl[1],r:.42},{id:"plant",u:y.plant[0],v:y.plant[1],r:.3},{id:"lamp",u:y.lamp[0],v:y.lamp[1],r:.26}],p.place(y.deco[0],y.deco[1]),p.solid&&l.obstacles.push({id:"deco",u:y.deco[0],v:y.deco[1],r:p.solid})}function _(){let M=Ki[l.tod]||Ki.day,T=l.n;e.color.set(M.hemi[0]),e.groundColor.set(M.hemi[1]),e.intensity=M.hemi[2],n.color.set(M.sun[0]),n.intensity=M.sun[1];let b=new C(...M.sun[2]).normalize();n.position.set(T/2,0,T/2).addScaledVector(b,24),s.position.set(T/2,1,T/2).add(new C(-b.x,.5,-b.z).multiplyScalar(10)),s.intensity=M.fill,r.intensity=M.lamp,l.lampShade&&(l.lampShade.emissiveIntensity=M.glow),x()}l.tint=()=>{let M=y=>{let A=new bt(y.hemi[0]),I=new bt(y.hemi[1]),D=new bt(y.sun[0]);return L=>(A[L]+I[L])*.5*y.hemi[2]+D[L]*y.sun[1]*.3},T=M(Ki[l.tod]||Ki.day),b=M(Ki.day),S=y=>Math.min(1,T(y)/b(y));return new bt(S("r"),S("g"),S("b"))},l.set=M=>{l.room=M;let T=Ue(Math.round(M.n)||5,3,12),b=l.keys,S=JSON.stringify,y=S([T,M.wall,M.floor]),A=S([M.rug,M.bed]),I=S([M.view||""]),D=S([T,M.season||null]),L=!1;if(b.shell!==y&&(l.n=T,m(M),b.shell=y,L=!0),(b.items!==A||!l.items)&&(v(M),b.items=A,L=!0),b.view!==I){b.view=I,l.viewImg=null,L=!0;let q=I;M.view&&pa(M.view,k=>{b.view===q&&(l.viewImg=k,x(),l.dirty=!0)})}b.season!==D&&(b.season=D,p.set(M.season||null,l.walls,l.n,Zi)),l.weather=M.season&&M.season.weather||null,w(M.spots),M.tod&&M.tod!==l.tod&&(l.tod=M.tod,L=!0),L&&_(),l.setPhoto(M.photo||null),l.dirty=!0},l.setTod=M=>{M&&M!==l.tod&&Ki[M]&&(l.tod=M,_(),l.dirty=!0)},l.setBowl=M=>{l.filled=!!M,l.food&&(l.food.visible=l.filled),l.dirty=!0},l.setPhoto=M=>{let T=l.frame;if(!T||l.keys.frame===M||(l.keys.frame=M,T.mat.map&&(T.mat.map.dispose(),T.mat.map=null,T.mat.needsUpdate=!0),T.g.visible=!1,!M))return;let b=new Image;b.onload=()=>{if(l.keys.frame!==M||l.frame!==T)return;let S=document.createElement("canvas"),y=Math.min(b.naturalWidth,b.naturalHeight)||1;S.width=S.height=256;try{S.getContext("2d").drawImage(b,(b.naturalWidth-y)/2,(b.naturalHeight-y)/2,y,y,0,0,256,256)}catch{return}let A=new wi(S);A.colorSpace=Ze,T.mat.map=A,T.mat.needsUpdate=!0,T.g.visible=!0,l.dirty=!0},b.onerror=()=>{},b.src=M};let P=-1;return l.update=(M,T,b,S,y)=>{let A=l.n,I=b.position,D=.35,L=!1;l.walls.forEach(($,K)=>{$.show=K===0?I.x>D:K===1?I.z>D:K===2?I.x<A-D:I.z<A-D;let at=$.show?1:0;Math.abs($.k-at)>.002?($.k=y||S?at:xe($.k,at,Kn(M,12)),L=!0):$.k=at,$.g.scale.y=Math.max(.001,$.k),$.g.visible=$.k>.01});for(let $ of l.posts){let K=Math.max($.a.k,$.b.k);$.m.scale.y=Math.max(.001,K),$.m.visible=K>.01}let q=new Date,k=q.getMinutes();if(l.clock&&k!==P){P=k;let $=q.getHours()%12+k/60;l.clock.min.rotation.z=-k/60*Math.PI*2,l.clock.hour.rotation.z=-$/12*Math.PI*2,L=!0}return l.weather&&!S&&(l.wAcc+=M,l.wAcc>.06&&(l.wAcc=0,g(T))),p.update(M,T,b,S)&&(L=!0),l.dirty&&(l.dirty=!1,L=!0),L},l.framePts=()=>{let M=l.n,T=[],b=Zi+.12;for(let D of[-Ce,M+Ce])for(let L of[-Ce,M+Ce])T.push(new C(D,-rh,L));let[S,y,A,I]=l.walls;return S&&S.show&&T.push(new C(-Ce,b,-Ce),new C(-Ce,b,M+Ce)),y&&y.show&&T.push(new C(-Ce,b,-Ce),new C(M+Ce,b,-Ce)),A&&A.show&&T.push(new C(M+Ce,b,-Ce),new C(M+Ce,b,M+Ce)),I&&I.show&&T.push(new C(-Ce,b,M+Ce),new C(M+Ce,b,M+Ce)),T},l.dispose=()=>{Ti(l.shell,d),Ti(l.items,d),p.dispose(),l.frame&&l.frame.mat.map&&l.frame.mat.map.dispose(),f.dispose(),i.remove(e,n,n.target,s,s.target,r),n.shadow.map&&n.shadow.map.dispose()},l}var Gr=24,vs=45*qi,ma=30*qi,zd=6*qi,Od=80*qi,hi=1.6,k_=.7;function kd(i){let t=new ln(Gr,1,1,160),e=new ln(Gr,1,1,400),n=new C,s=new C,r=new C,o=new C,a=Math.tan(Gr*qi/2),c={cam:t,az:vs,el:ma,z:0,W:1,H:1,cur:{az:vs,el:ma,d:30,t:new C(2.5,1.2,2.5),ready:!1},fit:{c:new C,d:30},pad:{x:12,top:16,bottom:22}},h=(d,l,p)=>p.set(Math.sin(d)*Math.cos(l),Math.sin(l),Math.cos(d)*Math.cos(l));c.resize=(d,l)=>{c.W=Math.max(1,d),c.H=Math.max(1,l),t.aspect=c.W/c.H,t.updateProjectionMatrix()},c.orbit=(d,l)=>{c.az+=d,c.el=Ue(c.el+l,zd,Od)},c.turn=d=>{let l=Math.round((c.az-vs)/(Math.PI/2));c.az=vs+(l+(d>0?1:-1))*Math.PI/2},c.setView=(d,l)=>{d!=null&&(c.az=d),l!=null&&(c.el=Ue(l,zd,Od))},c.snap=()=>{c.cur.ready=!1},c.quarter=()=>(Math.round((vs-c.az)/(Math.PI/2))%4+4)%4,c.setQuarter=d=>{c.az+=Yi(vs-(Math.round(+d||0)%4+4)%4*Math.PI/2,c.az),c.el=ma};function u(d,l){let p=i.framePts(),x=i.n,g=c.fit.c.set(x/2,3.35*.3,x/2),m=1-2*c.pad.x/c.W,v=1-2*c.pad.top/c.H,w=1-2*c.pad.bottom/c.H;e.aspect=c.W/c.H,e.updateProjectionMatrix(),h(d,l,o);let _=30;for(let P=0;P<3;P++){let M=2,T=300,b=0,S=0,y=0,A=0,I=D=>{e.position.copy(g).addScaledVector(o,D),e.lookAt(g),e.updateMatrixWorld(),b=y=9,S=A=-9;for(let L of p)n.copy(L).project(e),b=Math.min(b,n.x),S=Math.max(S,n.x),y=Math.min(y,n.y),A=Math.max(A,n.y);return b>=-m&&S<=m&&y>=-w&&A<=v};for(let D=0;D<18;D++){let L=(M+T)/2;I(L)?T=L:M=L}_=T,I(_),s.setFromMatrixColumn(e.matrixWorld,0),r.setFromMatrixColumn(e.matrixWorld,1),g.addScaledVector(s,(b+S)/2*_*a*e.aspect).addScaledVector(r,((y+A)/2-(v-w)/2)*_*a)}return c.fit.d=_,c.fit}let f=new C;return c.update=(d,l,p)=>{let x=u(c.az,c.el),g=Math.min(x.d,hi*1.05/(2*a*(c.W/c.H)*.54)),m=Ue(c.z,0,1),v=c.cur,w=Math.exp(xe(Math.log(x.d),Math.log(g),m));f.copy(x.c).lerp(n.set(l.u,hi*k_+(l.y||0),l.v),m);let _=v.ready&&!p?Kn(d,9):1,P=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;v.az=xe(v.az,c.az,_),v.el=xe(v.el,c.el,_),v.d=xe(v.d,w,_),v.t.lerp(f,_),v.ready=!0,h(v.az,v.el,o),t.position.copy(v.t).addScaledVector(o,v.d),t.lookAt(v.t),t.updateMatrixWorld();let M=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;return Math.abs(M-P)>1e-4||Math.abs(c.az-v.az)>.001||Math.abs(w-v.d)>.001},c.yawFrom=(d,l)=>Math.atan2(t.position.x-d,t.position.z-l),c.elevFrom=(d,l,p)=>Math.atan2(t.position.y-l,Math.hypot(t.position.x-d,t.position.z-p)),c.project=(d,l,p,x)=>{n.set(d,l,p).applyMatrix4(t.matrixWorldInverse);let g=-n.z;return n.applyMatrix4(t.projectionMatrix),x.x=(n.x+1)/2*c.W,x.y=(1-n.y)/2*c.H,x.z=g,x},c.ppu=d=>c.H/(2*a*Math.max(.5,d)),c.depthOf=(d,l,p)=>-n.set(d,l,p).applyMatrix4(t.matrixWorldInverse).z,c.turned=()=>Math.abs(Yi(c.az,vs))>.05||Math.abs(c.el-ma)>.05,c}var Bh={};Oh(Bh,{PET_ID_LAYER:()=>xa,__dbg:()=>Wy,disposePet3D:()=>Na,makePet3D:()=>Uh,petGain:()=>Fh,petIdMaterial:()=>qr,posePet:()=>Ba,rollOffset:()=>Nh,setPetGain:()=>Lh,setPetTint:()=>Dh,setPetView:()=>rf});function Gd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ae,h=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,u),h+=l}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let l=i[d].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+u);u+=i[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Vd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let l=[];for(let x=0;x<o[u].length;++x)l.push(o[u][x][d]);let p=Vd(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Vd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ie(o,e,n),c=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let f=c/e;for(let d=0,l=u.count;d<l;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);a.setComponent(d+f,p,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var ga=md.smoothstep,Wd="#3A2A3A",V_=.0085,ah=.42,G_=.05,ch=.3,Hr=.7,Xd=(i,t,e)=>Math.min(e,Math.max(t,i)),H_=i=>Xd(i||0,0,1),qd=(()=>{let i=Wr(Wd);return`vec3( ${(i[0]/255).toFixed(4)}, ${(i[1]/255).toFixed(4)}, ${(i[2]/255).toFixed(4)} )`})(),W_=`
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
`.replace("__LIT__",ah.toFixed(3)).replace("__SHADE__",G_.toFixed(3)).replace("__FILL__",ch.toFixed(3)).replace("__VIEW__","0.7");var X_=`
{
	float inkK = petInk();
	if ( inkK > 0. ){
		vec3 inkC = pow( max( diffuseColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) );
		inkC = pow( mix( inkC, ${qd}, .5 ), vec3( 2.2 ) );
		outgoingLight = mix( outgoingLight, inkC * uTint, inkK );
	}
}
`,q_=`
{
	vec3 petL = outgoingLight * uGain / max( diffuseColor.rgb, vec3( .003 ) );
	outgoingLight = diffuseColor.rgb * pow( petL, vec3( ${Hr.toFixed(3)} ) );
}
`;var xa=2;function Wr(i){i=String(i).replace("#",""),i.length===3&&(i=i.split("").map(e=>e+e).join(""));let t=parseInt(i,16);return[t>>16&255,t>>8&255,t&255]}function Yd(i,t,e){return"#"+[i,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}function Zd(i,t,e){let n=Wr(i),s=Wr(t);return Yd(n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e,n[2]+(s[2]-n[2])*e)}function Y_(i){let[t,e,n]=Wr(i).map(s=>(s/=255,s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)));return .2126*t+.7152*e+.0722*n}var Z_=(i,t)=>Zd(i,"#ffffff",t);function K_(i,t,e){let n=i.attributes.normal,s=new C,r=new C;for(let o=0;o<=e;o++){let a=o*(t+1),c=a+t;if(o===0||o===e){for(let h=a;h<=c;h++)n.setXYZ(h,0,o===0?1:-1,0);continue}s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z)}}function J_(i,t,e,n){let s=new He(1,i,t),r=s.attributes.position,o=new C,a=new bt,c=n?new Float32Array(r.count*3):null;for(let h=0;h<r.count;h++)if(o.fromBufferAttribute(r,h).normalize(),n&&(n(o.x,o.y,o.z,a),a.toArray(c,h*3)),e){let u=e(o.x,o.y,o.z);r.setXYZ(h,o.x*u,o.y*u,o.z*u)}return n&&s.setAttribute("color",new Ie(c,3)),s}function $_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=Math.sqrt(1-r*r),a=s*n+t+.3*Math.sin(s*7.3+t);e.push([o*Math.cos(a),r,o*Math.sin(a)])}return e}function Q_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let o=0;o<i;o++){let a=1-2*(o+.5)/i,c=Math.sqrt(1-a*a),h=o*n+t;e.push([c*Math.cos(h),a,c*Math.sin(h)])}let s=Math.sqrt(4*Math.PI/(.866*i))*.62,r=Math.cos(Math.min(3,s));return(o,a,c)=>{let h=.3;for(let u of e){let f=o*u[0]+a*u[1]+c*u[2];if(f>r){let d=Math.acos(Math.min(1,f))/s,l=1-d*d;l>h&&(h=l)}}return Math.sqrt(h)}}function j_(i){let t=i?54:73,e=Math.PI*(3-Math.sqrt(5)),n=[];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*e+.13*Math.sin(r*5.1),h=new C(a*Math.cos(c),o,a*Math.sin(c)),u=new C(-Math.sin(c),0,Math.cos(c));n.push({center:h,east:u,north:new C().crossVectors(u,h),phase:r*e})}let s=new C;return(r,o,a)=>{s.set(r,o,a);let c=0,h=0;for(let{center:u,east:f,north:d,phase:l}of n){let p=1-s.dot(u);if(p>=.12)continue;c+=Math.exp(-p*(i?70:89));let x=Math.atan2(s.dot(d),s.dot(f))+l,g=Math.sqrt(2*p)-(.123+.036*Math.cos(x));h=Math.max(h,Math.exp(-g*g/.0017)*(.5+.5*Math.sin(x)))}return{r:1+.088*c-.021*h,v:.93+.07*Math.min(1,c)-.07*h}}}function ty(i,t,e,n,s,r,o=.18){let a=(i-e)/s,c=(t-n)/r;return 1-ga(a*a+c*c,1-o,1+o)}function ey(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,h=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)),u=i-e-o*h,f=t-n-a*h;return Math.sqrt(u*u+f*f)}function Kd(i,t,e,n,s){let r=new wn(e.map(a=>new C(...a))),o=new Fe(new ci(r,8,n,5,!1),s);return t.add(o),o}function ny(i,t,e,n,s){Kd(i,t,e,n,s);for(let r of[e[0],e[e.length-1]])i.dot(t,s,r[0],r[1],r[2],n,n,n)}function iy(i,t,e){let n=i.geometry=i.geometry.clone(),s=n.attributes.position,r=n.attributes.normal,o=i.position,a=i.scale,c=new C,h=new C;for(let u=0;u<s.count;u++)c.set((o.x+s.getX(u)*a.x)/t[0]**2,(o.y+s.getY(u)*a.y)/t[1]**2,(o.z+s.getZ(u)*a.z)/t[2]**2).normalize(),h.set(r.getX(u)/a.x,r.getY(u)/a.y,r.getZ(u)/a.z).normalize().lerp(c,e).normalize(),r.setXYZ(u,h.x*a.x,h.y*a.y,h.z*a.z);return i}function sy(i,t,e,n,s){let r=new wn(i.map(f=>new C(...f))),o=new ci(r,t,1,e,!1),a=o.attributes.position,c=o.attributes.normal,h=[],u=new bt;for(let f=0;f<=t;f++){let d=f/t,l=r.getPointAt(d);for(let p=0;p<=e;p++){let x=f*(e+1)+p,g=n(d,p/e);a.setXYZ(x,l.x+c.getX(x)*g,l.y+c.getY(x)*g,l.z+c.getZ(x)*g),s(d,p/e,u),u.toArray(h,x*3)}}o.setAttribute("color",new ne(h,3)),o.computeVertexNormals();for(let f=0;f<=t;f++){let d=f*(e+1),l=d+e,p=c.getX(d)+c.getX(l),x=c.getY(d)+c.getY(l),g=c.getZ(d)+c.getZ(l),m=Math.hypot(p,x,g)||1;c.setXYZ(d,p/m,x/m,g/m),c.setXYZ(l,p/m,x/m,g/m)}return o}function ry(i,t,e){i.updateMatrixWorld(!0);let n=new ue,s=new ue,r=new Set;for(let c of t){s.copy(c.matrixWorld).invert();let h=new Map,u=[],f=d=>{for(let l of d.children)if(!(t.has(l)||e.has(l))){if(l.isMesh){let p=l.geometry.clone();r.add(l.geometry),p.applyMatrix4(n.multiplyMatrices(s,l.matrixWorld)),p.deleteAttribute("uv"),oh(p,l.userData.pid);let x=l.material.uuid+(p.attributes.color?"|c":"");h.has(x)||h.set(x,{mat:l.material,geos:[]}),h.get(x).geos.push(p.index?p:p.setIndex([...Array(p.attributes.position.count).keys()])),u.push(l)}f(l)}};f(c);for(let d of u)d.removeFromParent();for(let{mat:d,geos:l}of h.values()){let p=l.length===1?l[0]:Gd(l,!1);l.length>1&&l.forEach(g=>g.dispose());let x=new Fe(p,d);x.castShadow=!d.transparent,x.receiveShadow=!1,c.add(x)}}let o=[];i.traverse(c=>{c!==i&&!c.isMesh&&!t.has(c)&&c.children.length===0&&o.push(c)}),o.forEach(c=>c.removeFromParent());for(let c of e)c.traverse(h=>{h.isMesh&&(r.add(h.geometry),h.geometry=oh(h.geometry.clone(),h.userData.pid))});let a=new Set;i.traverse(c=>{c.geometry&&a.add(c.geometry)});for(let c of r)a.has(c)||c.dispose()}function Jd(i){let t=new Set;i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose());let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n)t.has(s)||(t.add(s),s.dispose())}),i.removeFromParent()}function oy(i){let t=(e,n)=>{n=e.userData.pid??n,e.isMesh&&(e.userData.pid=n);for(let s of e.children)t(s,n)};t(i,1)}function oh(i,t){return i.setAttribute("pid",new Ie(new Float32Array(i.attributes.position.count).fill(t||1),1)),i}function ay(i,t){let e=new C,n=new C,s=new C;for(let r of i.children){if(!r.isMesh||!r.material.isMeshToonMaterial)continue;let o=r.geometry,a=o.attributes.position,c=o.attributes.normal;o.setAttribute("normal0",c.clone());for(let h=0;h<a.count;h++){e.set(a.getX(h)/t[0],a.getY(h)/t[1],a.getZ(h)/t[2]).normalize();let u=.9*ga(e.z,0,.45)*(1-ga(e.y,.55,.9));u<=0||(n.fromBufferAttribute(c,h).lerp(s.set(e.x*.4,.3,1).normalize(),u).normalize(),c.setXYZ(h,n.x,n.y,n.z))}}}var Hd=new bt;function $d(i,t){let e=i.userData.ink;if(e){e.uTint.value.copy(t),Hd.setRGB(Math.pow(t.r,Hr),Math.pow(t.g,Hr),Math.pow(t.b,Hr));for(let n of i.userData.flats||[])n.mat.color.copy(n.base).multiply(Hd)}}function Qd(i,t,e,n,s,r=0){let o=a=>Math.PI/Math.max(.001,(i[a]+t[a])*.5*e+ah*n[a]*s+ch*r);return new bt(o("r"),o("g"),o("b"))}function jd(i,t){let e=i.userData.ink;e&&e.uGain.value.copy(t)}var kn={TOON_PARS:W_,SOFT_MAIN:q_,INK_MAIN:X_,INK_GLSL:qd,INK:Wd,LINE_W:V_,SOFT:Hr,LIT:ah,FILL:ch,SS:ga,clamp:Xd,clamp01:H_,rgb:Wr,hex:Yd,mixHex:Zd,lumHex:Y_,lightenHex:Z_,fixSeam:K_,ball:J_,sphereDots:$_,puffField:Q_,fleeceField:j_,ell:ty,seg:ey,stroke:Kd,arc:ny,faceNormals:iy,tube:sy,bake:ry,stampPids:oy,pidAttr:oh,flattenFace:ay};var{TOON_PARS:cy,SOFT_MAIN:ly,INK_MAIN:hy,INK_GLSL:uy,INK:dy,LINE_W:ef,mixHex:fy}=kn;var py=`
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
`;function _a(i,t,e,n){let s=new Lr(Object.assign({toneMapped:!1},i));return s.userData.line=!!e,n&&(s.defines=Object.assign(s.defines||{},{PET_DEPTH_INK:""})),s.onBeforeCompile=r=>{r.uniforms.uGain=t.uGain,r.fragmentShader=r.fragmentShader.replace("#include <lights_toon_pars_fragment>",cy).replace("#include <opaque_fragment>",ly+(e?hy:"")+"#include <opaque_fragment>"),e&&(Object.assign(r.uniforms,{tId:t.tId,uInv:t.uInv,uR:t.uR,uTint:t.uTint,uZk:t.uZk}),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>"+py))},s.customProgramCacheKey=()=>"uchinoko3-toon"+(e?"-ink":"")+(n?"-z":""),s}var tf=null;function qr(){return tf||(tf=new Pn({side:We,uniforms:{uZ:{value:new Rt(0,1)}},vertexShader:`attribute float pid;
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
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }`}))}function nf(i=1){let t={tId:{value:null},uInv:{value:new Rt(1,1)},uR:{value:0},uTint:{value:new bt(1,1,1)},uThick:{value:ef},uGain:{value:new bt(1,1,1)},uZk:{value:.02}},e=[],n=new Map,s=new He(1,16,12),r=new He(1,10,8),o={ink:t,flats:e,sphere:s,tiny:r,seg:a=>Math.max(8,Math.round(a*i/2)*2),std(a,c=.9,h=0,u=!0){let f=a+"|"+u;return n.has(f)||n.set(f,_a({color:a},t,u)),n.get(f)},plain(a){return o.std(a,.9,0,!1)},flat(a,c=1){let h="flat|"+a+"|"+c;if(!n.has(h)){let u=new In({color:a,transparent:c<1,opacity:c,depthWrite:c>=1,toneMapped:!1});n.set(h,u),e.push({mat:u,base:u.color.clone()})}return n.get(h)},paint:_a({vertexColors:!0},t,!0),cloth:_a({vertexColors:!0,side:We},t,!0),skin:_a({vertexColors:!0},t,!0,!0),add(a,c,h,u=0,f=0,d=0,l=1,p=l,x=l){let g=new Fe(c,h);return g.position.set(u,f,d),g.scale.set(l,p,x),g.castShadow=!0,g.receiveShadow=!1,a.add(g),g},oval(a,c,h,u,f,d,l,p){return o.add(a,s,c,h,u,f,d,l,p)},dot(a,c,h,u,f,d,l,p){return o.add(a,r,c,h,u,f,d,l,p)},group(a,c=0,h=0,u=0,f){let d=new ye;return d.position.set(c,h,u),f&&(d.name=f),a.add(d),d}};return o}function sf(i,t){let e=new Map,n=(o,a)=>(o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uThick:t.uThick,uTint:t.uTint,tId:t.tId,uInv:t.uInv,uR:t.uR}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ vec3 c = pow( max( vColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) ); diffuseColor.rgb *= pow( mix( c, ${uy}, .5 ), vec3( 2.2 ) ); }
#endif
diffuseColor.rgb *= uTint;`)},o.customProgramCacheKey=()=>a?"uchinoko3-hull-n0":"uchinoko3-hull",o),s=(o,a)=>{let c=(o.vertexColors?"paint":o.color.getHexString())+(a?"|n0":"");return e.has(c)||e.set(c,n(o.vertexColors?new In({vertexColors:!0,side:cn,toneMapped:!1}):new In({color:fy("#"+o.color.getHexString(),dy,.5),side:cn,toneMapped:!1}),a)),e.get(c)},r=[];i.traverse(o=>{!o.isMesh||!o.material.isMeshToonMaterial||(o.layers.enable(xa),o.material.userData.line&&r.push(o))});for(let o of r){let a=s(o.material,!!o.geometry.attributes.normal0),c;o.isSkinnedMesh?(c=new tr(o.geometry,a),c.bind(o.skeleton,o.bindMatrix),c.frustumCulled=!1):c=new Fe(o.geometry,a),c.name="line",c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},o.add(c)}}function rf(i,t,e,n,s,r=.9,o=0,a=1,c=.034){let h=i.userData.ink;if(!h)return;let u=Math.max(ef*i.scale.x,r/Math.max(1e-6,s));h.uThick.value=u,h.uR.value=t?1.25*u*s:0,h.tId.value=t,h.uInv.value.set(1/Math.max(1,e),1/Math.max(1,n));let f=Math.max(.001,a-o);qr().uniforms.uZ.value.set(o,1/f),h.uZk.value=Math.max(3.6/255,c*i.scale.x/f)}var mn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function $n(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,h=Math.sqrt(o*o+a*a+c*c);if(h<1e-5)return-Math.min(n,s,r);let u=o/n,f=a/s,d=c/r;return h*(h-1)/Math.sqrt(u*u+f*f+d*d)}function lh(i,t,e,n,s,r,o){let a=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],u=a*a+c*c+h*h,f=r-o,d=u-f*f,l=1/u,p=i-n[0],x=t-n[1],g=e-n[2],m=p*a+x*c+g*h,v=m-u,w=p*u-a*m,_=x*u-c*m,P=g*u-h*m,M=w*w+_*_+P*P,T=m*m*u,b=v*v*u,S=Math.sign(f)*f*f*M;return Math.sign(v)*d*b>S?Math.sqrt(M+b)*l-o:Math.sign(m)*d*T<S?Math.sqrt(M+T)*l-r:(Math.sqrt(M*d*l)+m*f)*l-r}function Ji(i,t,e,n,s,r){let o=i(t+s,e-s,n-s),a=i(t-s,e-s,n+s),c=i(t-s,e+s,n-s),h=i(t+s,e+s,n+s),u=o-a-c+h,f=-o-a+c+h,d=-o+a-c+h,l=Math.sqrt(u*u+f*f+d*d)||1;return r[0]=u/l,r[1]=f/l,r[2]=d/l,r[3]=l/(4*s),r[4]=(o+a+c+h)*.25,r}function of(i,t,e,n,s=4){let r=[0,1,2].map(I=>Math.max(s,Math.ceil((e[I]-t[I])/n/s)*s)),o=r[0]+1,a=r[1]+1,c=o*a,h=r[2]+1,u=new Float32Array(c*h).fill(NaN),f=(I,D,L)=>{let q=I+D*o+L*c,k=u[q];return k!==k&&(k=u[q]=i(t[0]+I*n,t[1]+D*n,t[2]+L*n)),k},d=r[0],l=r[1],p=r[2],x=d*l,g=new Int32Array(x*p).fill(-1),m=[],v=(I,D,L)=>{I>=0&&D>=0&&L>=0&&I<d&&D<l&&L<p&&g[I+D*d+L*x]===-1&&m.push(I,D,L)};for(let I=0;I<=p;I+=s)for(let D=0;D<=l;D+=s)for(let L=0;L<=d;L+=s){let q=f(L,D,I)<0;if(L<d&&f(L+s,D,I)<0!==q){for(let k=L;k<L+s;k++)if(f(k+1,D,I)<0!==q){v(k,Math.min(D,l-1),Math.min(I,p-1));break}}if(D<l&&f(L,D+s,I)<0!==q){for(let k=D;k<D+s;k++)if(f(L,k+1,I)<0!==q){v(Math.min(L,d-1),k,Math.min(I,p-1));break}}if(I<p&&f(L,D,I+s)<0!==q){for(let k=I;k<I+s;k++)if(f(L,D,k+1)<0!==q){v(Math.min(L,d-1),Math.min(D,l-1),k);break}}}let w=[],_=new Float64Array(8),P=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],M=[[85,-1,0,0],[170,1,0,0],[51,0,-1,0],[204,0,1,0],[15,0,0,-1],[240,0,0,1]];for(;m.length;){let I=m.pop(),D=m.pop(),L=m.pop(),q=L+D*d+I*x;if(g[q]!==-1)continue;let k=0;for(let pt=0;pt<8;pt++)(_[pt]=f(L+(pt&1),D+(pt>>1&1),I+(pt>>2)))<0&&(k|=1<<pt);if(k===0||k===255){g[q]=-2;continue}let $=0,K=0,at=0,Q=0;for(let[pt,It]of P){if((k>>pt&1)===(k>>It&1))continue;let et=_[pt]/(_[pt]-_[It]);$+=(pt&1)+((It&1)-(pt&1))*et,K+=(pt>>1&1)+((It>>1&1)-(pt>>1&1))*et,at+=(pt>>2)+((It>>2)-(pt>>2))*et,Q++}g[q]=w.length/3,w.push(t[0]+(L+$/Q)*n,t[1]+(D+K/Q)*n,t[2]+(I+at/Q)*n);for(let[pt,It,et,tt]of M){let lt=k&pt;lt!==0&&lt!==pt&&v(L+It,D+et,I+tt)}}let T=[],b=0,S=new Float32Array(w),y=(I,D,L,q,k)=>{if(I<0||D<0||L<0||q<0){b++;return}if(k){let at=D;D=q,q=at}let $=(S[I*3]-S[L*3])**2+(S[I*3+1]-S[L*3+1])**2+(S[I*3+2]-S[L*3+2])**2,K=(S[D*3]-S[q*3])**2+(S[D*3+1]-S[q*3+1])**2+(S[D*3+2]-S[q*3+2])**2;$<=K?T.push(I,D,L,I,L,q):T.push(I,D,q,D,L,q)},A=(I,D,L)=>I<0||D<0||L<0||I>=d||D>=l||L>=p?-1:g[I+D*d+L*x];for(let I=0;I<p;I++)for(let D=0;D<l;D++)for(let L=0;L<d;L++){if(g[L+D*d+I*x]<0)continue;let q=u[L+D*o+I*c],k=u[L+1+D*o+I*c],$=u[L+(D+1)*o+I*c],K=u[L+D*o+(I+1)*c];q<0!=k<0&&y(A(L,D-1,I-1),A(L,D,I-1),A(L,D,I),A(L,D-1,I),!(q<0)),q<0!=$<0&&y(A(L-1,D,I-1),A(L-1,D,I),A(L,D,I),A(L,D,I-1),!(q<0)),q<0!=K<0&&y(A(L-1,D-1,I),A(L,D-1,I),A(L,D,I),A(L-1,D,I),!(q<0))}return b&&console.warn("meshSDF: \u3042\u306A\u304C \u3042\u308A\u307E\u3059",b),{pos:S,idx:new Uint32Array(T),holes:b}}function af(i,t,e,n=1){let s=[0,0,0,0,0];for(let r=0;r<n;r++)for(let o=0;o<i.length;o+=3){let a=i[o],c=i[o+1],h=i[o+2];Ji(t,a,c,h,e,s);let u=Math.max(-e*2,Math.min(e*2,s[4]/Math.max(.35,s[3])));i[o]=a-s[0]*u,i[o+1]=c-s[1]*u,i[o+2]=h-s[2]*u}}function cf(i,t,e,n){let{pos:s,idx:r}=i,o=s.length/3,a=new Float32Array(s.length),c=n?new Float32Array(s.length):null,h=[0,0,0,0,0],u=new bt;for(let d=0;d<o;d++){let l=s[d*3],p=s[d*3+1],x=s[d*3+2];Ji(t,l,p,x,e,h),a[d*3]=h[0],a[d*3+1]=h[1],a[d*3+2]=h[2],n&&(n(l,p,x,h[0],h[1],h[2],u),u.toArray(c,d*3))}let f=new Ae;return f.setAttribute("position",new Ie(s,3)),f.setAttribute("normal",new Ie(a,3)),c&&f.setAttribute("color",new Ie(c,3)),f.setIndex(new Ie(r,1)),f}var{SS:lf,mixHex:Ms,ball:Yr,puffField:ya,stroke:va}=kn,Tn=1/150,Xe=Math.PI*2,Pe=(i,t,e)=>new C(i,t,e),mf=Pe(0,1,0),gh=Pe(0,0,1),fh=i=>Ms(i,"#2A1E2A",.42),my=new ue,$i=[0,0,0,0,0];function Vn(i,t,e=mf){let n=t.clone().normalize(),s=new C().crossVectors(e,n);return s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),i.quaternion.setFromRotationMatrix(my.makeBasis(s,new C().crossVectors(n,s),n)),i}function $r(i){let t=i.index.array,e=i.attributes.normal.array;for(let n=0;n<t.length;n+=3){let s=t[n+1];t[n+1]=t[n+2],t[n+2]=s}for(let n=0;n<e.length;n++)e[n]=-e[n];return i}function Qn(i,t=0,e=0,n=0){let s=i.attributes.position,r=i.attributes.normal,o=0;for(let a=0;a<s.count;a++)o+=r.getX(a)*(s.getX(a)-t)+r.getY(a)*(s.getY(a)-e)+r.getZ(a)*(s.getZ(a)-n);return o<0?$r(i):i}function bs(i,t,e,n,s,r=24){let o=new Fe(new ci(new wn(e),r,n,8,!1),s);o.castShadow=!0,o.receiveShadow=!1,t.add(o);for(let a of[e[0],e[e.length-1]])i.dot(t,s,a.x,a.y,a.z,n,n,n);return o}function Ss(i,t,e=.004){let n=Math.max(.001,t-2*e),s=new ms(i,{depth:n,steps:1,curveSegments:10,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3});return s.translate(0,0,-n/2),s}function xh(i,t){let e=new vn,n=i/2,s=t/2;return e.moveTo(0,-s),e.bezierCurveTo(-n*.45,-s*.55,-n,-s*.15,-n,s*.35),e.bezierCurveTo(-n,s*.9,-n*.18,s*1.15,0,s*.52),e.bezierCurveTo(n*.18,s*1.15,n,s*.9,n,s*.35),e.bezierCurveTo(n,-s*.15,n*.45,-s*.55,0,-s),e}function gy(i,t=.42){let e=new vn;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](r*Math.cos(s),r*Math.sin(s))}return e.closePath(),e}function xy(i,t,e){let n=new vn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}function hf(i){let t=new vn;return i.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e,n)),t.closePath(),t}var Ma=i=>{let t=i/2;return[1-6*t*t+4*t*t*t,4*t*(1-t)]},hh=[0,.11,.22,.33,.4,.476,.57,.66,.75,.84,.92,1];function uf(i,t){let[e,n,s]=i.HR,r=i.kit,o=(c,h=new C)=>h.set(c.x/(e*e),c.y/(n*n),c.z/(s*s)).normalize(),a=(c,h)=>{let u=o(c);return{p:c.addScaledVector(u,h),n:u}};return{kit:r,g:t,a:e,b:n,c:s,Q:r.seg,sheet:i.sheet,eyes:i.eyes,nrm:o,toward:(c,h,u,f=0)=>{let d=Pe(c,h,u).normalize();return a(Pe(d.x*e,d.y*n,d.z*s),f)},arcAt:(c,h,u=0)=>{let f=Math.sqrt(1-(h/s)**2);return a(Pe(e*f*Math.sin(c),n*f*Math.cos(c),h),u)},girth:c=>{let h=Math.sqrt(Math.max(.02,1-(c/n)**2));return[e*h,s*h]}}}var Jr=(i,t,e,n,s,r)=>Array.from({length:r},(o,a)=>i.arcAt(t+(e-t)*a/(r-1),n,s).p);function or(i,t,e,n,s,r,o,a={}){let c=t.length-1,h=i.sheet(c,e,(u,f)=>{let d=f*Xe,[l,p]=r(t[Math.round(u*c)],d);return Pe(n*l*Math.sin(d),p,s*l*Math.cos(d))},(u,f,d)=>o(a.hard?Math.floor(u*c+1e-6):t[Math.round(u*c)],f*Xe,d),!0,{hard:!!a.hard});return Qn(h,0,a.cy??r(.3,0)[1],0)}function df(i,t,e,n,s,r,o=72,a={}){let c=[-1,-1,-.72,-.38,0,.38,.72,1,1],h=c.length-1,u=i.sheet(h,o,(f,d)=>{let l=Math.round(f*h),p=c[l],x=l===0||l===h,g=d*Xe,m=t+p*e,[v,w]=i.girth(m),_=x?-.012:n+s*Math.sqrt(1-p*p)+(a.bump?a.bump(g,p):0);return Pe((v+_)*Math.sin(g),m,(w+_)*Math.cos(g))},(f,d,l)=>r(c[Math.min(h,Math.round(f*h))],d*Xe,l,Math.floor(d*o+1e-6)),!0,{hard:!!a.hard});return Qn(u,0,t,0)}function Zr(i,t,e,n,s,r,o={}){let a=n.length-1,c=[],h=[],u=[],f=.001,d=Pe(0,0,0);for(let p of n){let x=t(p),g=t(Math.min(1,p+f)).sub(t(Math.max(0,p-f))).normalize(),m=new C().crossVectors(g,o.depth||gh).normalize(),v=new C().crossVectors(m,g).normalize();c.push(x),h.push(m),u.push(v),d.addScaledVector(x,1/n.length)}let l=i.sheet(a,s,(p,x)=>{let g=Math.round(p*a),[m,v]=e(n[g]),w=x*Xe;return c[g].clone().addScaledVector(h[g],m*Math.sin(w)).addScaledVector(u[g],v*Math.cos(w))},(p,x,g)=>r(o.hard?Math.floor(p*a+1e-6):n[Math.round(p*a)],x*Xe,g),!0,{hard:!!o.hard});return Qn(l,d.x,d.y,d.z)}var ba=i=>t=>{let e=1-t,n=e*e*e,s=3*e*e*t,r=3*e*t*t,o=t*t*t;return Pe(n*i[0][0]+s*i[1][0]+r*i[2][0]+o*i[3][0],n*i[0][1]+s*i[1][1]+r*i[2][1]+o*i[3][1],n*i[0][2]+s*i[1][2]+r*i[2][2]+o*i[3][2])};function ph(i,t,e,n,s,r={}){let o=i.kit,a=r.n||5,c=o.std(n),h=r.long||1,u=e*(r.dist||1.1);for(let f=0;f<a;f++){let d=Math.PI/2+f/a*Xe,l=o.dot(t,c,Math.cos(d)*u,Math.sin(d)*u,0,e,e*h,e*.45);h!==1&&(l.rotation.z=d-Math.PI/2)}o.dot(t,o.plain(s),0,0,e*.3,e*(r.core||.72),e*(r.core||.72),e*.4)}function mh(i,t,e){let n=i.kit,s=6,r=12,o=new bt(e.c),a=e.stripes?e.stripes.map(l=>new bt(l)):null,c=e.fat||1,h=l=>l<=.87?.014+(e.h-.014)*(l/.87):e.h*Math.sqrt(Math.max(0,1-((l-.87)/.13)**2)),u=l=>(.011+.021*Math.sin(Math.PI*Math.min(1,l/.92)**.8))*c,f=(l,p)=>{if(!a)return-Math.cos(l*Math.PI);let x=Math.min(.027/p,.8);return[-1,-(1+x)/2,-x,0,x,(1+x)/2,1][Math.round(l*s)]},d=i.sheet(r,2*s,(l,p)=>{let x=Math.round(p*2*s)%(2*s),g=x>s,m=f((g?2*s-x:x)/s,h(l));return Pe(l*e.len,m*h(l),(g?-1:1)*u(l)*Math.sqrt(Math.max(0,1-m*m)))},(l,p,x)=>{if(!a)return x.copy(o);let g=Math.floor(p*2*s+1e-6)%(2*s);return x.copy(a[Math.floor((g>=s?2*s-1-g:g)/2)])},!0,{hard:!!a});Qn(d,e.len*.5,0,0);for(let l of[1,-1]){let p=n.add(t,d,a?n.paint:n.std(e.c));l<0&&(p.rotation.y=Math.PI)}if(n.oval(t,n.std(e.knotC),0,0,.012*c,e.knot,e.knot,e.knot*.8),e.knotDot&&n.dot(t,n.plain(e.knotDot),0,0,.012*c+e.knot*.78,e.knot*.4,e.knot*.4,.005),e.dots)for(let l of[1,-1])for(let[p,x,g]of[[.08,.02,.0133],[.093,-.033,.012]]){let m=p/e.len,v=h(m),w=u(m)*Math.sqrt(Math.max(0,1-(x/v)**2));n.dot(t,n.plain(e.dots),l*p,x,w+.001,g,g,.004)}}function uh(i,t){let e=i.toward(.47,.78,.41,t),n=i.kit.group(i.g,e.p.x,e.p.y,e.p.z);return Vn(n,e.n.clone().multiplyScalar(.55).add(Pe(0,.1,.75))),n}function ff(i,t,e){let{kit:n}=i,s=.19;bs(n,i.g,Jr(i,-1.15,1.15,s,.008,30),.0145,n.std(t),40);for(let r of[-1,1]){let o=i.arcAt(r*.494,s,.01),a=n.group(i.g,o.p.x,o.p.y+.094,o.p.z-.012);a.rotation.set(-.14,0,-r*.1),a.userData.pid=5,e==="heart"?n.add(a,Ss(xh(.19,.175),.05,.016),n.std("#F0728E")):n.add(a,Ss(gy(.094),.042,.011),n.std("#FFE08A"))}}var gf={ribbon(i,t){let e=uh(i,.03);e.rotateZ(-.24),mh(i,e,{len:.13,h:.067,c:t.c,dots:t.d,knot:.037,knotC:Ms(t.c,"#FFFFFF",.25)})},hishi(i){let t=uh(i,.03);t.rotateZ(-.24),mh(i,t,{len:.137,h:.073,c:"#FFFFFF",stripes:["#8CC26A","#FFFFFF","#F497B0"],knot:.037,knotC:"#FFFFFF",knotDot:"#F497B0"})},flowerpin(i){let t=uh(i,.022);ph(i,t,.04,"#F9C6D3","#E8869E",{long:1.42,dist:1.33,core:.67})},flower(i,t){let e=i.kit,n=.19,s={mix:{petals:["#F7A9C4","#FFFFFF","#C9B6F2","#FFD27A"],center:"#F5C04A",r:.0293},sun:{petals:["#F7C843"],center:"#8B5A2B",r:.032},sakura:{petals:["#F9C6D3","#FBD9E2"],center:"#E8869E",r:.0293}}[t.set]||{petals:["#F7A9C4"],center:"#F5C04A",r:.0293};bs(e,i.g,Jr(i,-1.36,1.36,n,.008,28),.009,e.plain("#6FB583"),36);for(let r=-3;r<=3;r++){let o=i.arcAt(r*.4,n,.02),a=e.group(i.g,o.p.x,o.p.y,o.p.z);Vn(a,o.n.clone().add(Pe(0,0,.35))),a.userData.pid=(r+3)%2?5:4,ph(i,a,s.r*(Math.abs(r)===3?.88:1),s.petals[(r+3)%s.petals.length],s.center)}for(let r=-2.5;r<=2.5;r++){let o=i.arcAt(r*.4,n-.04,.012),a=e.dot(i.g,e.std("#7CC28F"),o.p.x,o.p.y,o.p.z,.034,.017,.012);Vn(a,o.n),a.rotateZ(r>0?-.5:.5)}},heartband(i){ff(i,"#F7A9C4","heart")},starband(i){ff(i,"#7EC4E8","star")},oni(i){let t=i.kit,e=.19,n=new bt("#F5C843"),s=new bt("#C98A2A");bs(t,i.g,Jr(i,-1.15,1.15,e,.008,30),.0165,t.std("#E8505A"),40);let r=[0,.1,.21,.29,.39,.49,.57,.68,.8,.9,1];for(let o of[-1,1]){let a=Zr(i,u=>Pe(-o*.045*u*u,.245*u,0),u=>{let f=.058*(1-u)**.8;return[f,f*.86]},r,14,(u,f,d)=>d.copy(u===2||u===5?s:n),{hard:!0}),c=i.arcAt(o*.45,e,.004),h=t.group(i.g,c.p.x,c.p.y-.012,c.p.z);h.rotation.x=-.1,h.userData.pid=5,t.add(h,a,t.paint)}},usagi(i){let t=i.kit,e=.19,n=Yr(i.Q(28),i.Q(20));bs(t,i.g,Jr(i,-1.08,1.08,e,.008,28),.0165,t.std("#FFFFFF"),36);for(let s of[-1,1]){let r=i.arcAt(s*.28,e,0),o=t.group(i.g,r.p.x,r.p.y-.01,r.p.z-.005);o.rotation.set(-.1,0,-s*.21),o.userData.pid=5,t.add(o,n,t.std("#FFFFFF"),0,.21,0,.078,.213,.036),t.oval(o,t.plain("#F9C6D3"),0,.22,.027,.04,.147,.014)}},tiara(i){let t=i.kit,e=.17,n="#E4E8F2";bs(t,i.g,Jr(i,-.92,.92,e,.008,24),.0165,t.std(n),32);let s=i.arcAt(0,e,.006),r=t.group(i.g,0,s.p.y-.014,s.p.z+.004);r.rotation.x=-.12,r.userData.pid=5,t.add(r,Ss(hf([[-.067,0],[.067,0],[.04,.094],[0,.03],[-.04,.094]]),.018,.004),t.std(n));let o=t.add(r,new ra(1,0),t.std("#C9B6F2"),0,.118,.004,.032,.046,.02);o.userData.pid=4;for(let a of[-1,1]){let c=i.arcAt(a*.39,e,.016).p;t.dot(i.g,t.std("#F7A9C4"),c.x,c.y,c.z,.017,.017,.017).userData.pid=5}},hachimaki(i){let{kit:t,a:e,b:n,c:s}=i,r=.173,o=.2326,a=.04,c=new bt("#FFFFFF"),h=new bt("#E0969B"),u=P=>{let M=Math.sin(P),T=Math.cos(P),b=M*M/(e*e)+T*T/(s*s)+o*o*T*T/(n*n),S=2*r*o*T/(n*n),y=r*r/(n*n)-1,A=(-S+Math.sqrt(S*S-4*b*y))/(2*b);return Pe(A*M,r+o*A*T,A*T)},f=[[1,0],[.78,0],[.4,0],[0,0],[-.4,0],[-.78,0],[-1,0],[-1,1],[1,1]],d=f.length,l=new C,p=new C,x=i.sheet(d,72,(P,M)=>{let[T,b]=f[Math.round(P*d)%d],S=u(M*Xe);return i.nrm(S,l),p.copy(mf).addScaledVector(l,-l.y).normalize(),S.addScaledVector(l,b?.004:.02+.006*(1-T*T)).addScaledVector(p,T*a)},(P,M,T)=>{let b=Math.floor(P*d+1e-6);return T.copy(b===0||b===5?h:c)},!0,{loop:!0,hard:!0});t.add(i.g,Qn(x,0,r,0),t.paint);let g=u(0),m=i.nrm(g);Vn(t.dot(i.g,t.plain("#E0474C"),g.x+m.x*.0262,g.y+m.y*.0262,g.z+m.z*.0262,.037,.037,.004),m);let v=u(1.85),w=i.nrm(v),_=v.clone().addScaledVector(w,.032);t.oval(i.g,t.std("#FFFFFF"),_.x,_.y,_.z,.03,.03,.026).userData.pid=5;for(let[P,M,T]of[[.22,-.5,.125],[-.38,-.55,.11]]){let b=w.clone().multiplyScalar(.85).add(Pe(0,P,M)).normalize(),S=new C().crossVectors(gh,b).normalize(),y=new C().crossVectors(b,S).normalize(),A=i.sheet(6,4,(I,D)=>{let L=Math.round(D*4)%4,q=_.clone().addScaledVector(b,I*T);return q.y-=.03*I*I,q.addScaledVector(S,(L===0||L===3?1:-1)*.02).addScaledVector(y,(L<2?1:-1)*.0045)},(I,D,L)=>L.copy(c),!0);t.add(i.g,Qn(A,_.x+b.x*T*.5,_.y+b.y*T*.5,_.z+b.z*T*.5),t.cloth).userData.pid=5}},crown(i,t){let e=i.kit,n=e.group(i.g,0,.283,.05),s=.15,r=.05,o=.1,a=.185,c=.16,h=.014,u=5,f=60,d=t.gem==="heart";n.rotation.x=.1;let l=_=>{let P=(_*u%1+1)%1,M=(_%1+1)%1;return o+((M<.1||M>.9?a*1.14:a)-o)*Math.abs(1-2*P)},p=new bt("#F5C843"),x=new bt("#F7D774"),g=new bt("#D9A92F"),m=(_,P,M)=>{let T=_.length-1;return i.sheet(T,f,(b,S)=>{let y=Math.round(b*T),A=_[y](S),I=s+c*Math.max(0,A)+P[y],D=S*Xe;return Pe(I*Math.sin(D),A,I*Math.cos(D))},(b,S,y)=>M(Math.floor(b*T+1e-6),y),!0,{hard:!0})};e.add(n,Qn(m([()=>-.03,()=>r,l],[0,0,0],(_,P)=>P.copy(_?p:x)),0,.05,0),e.paint),e.add(n,$r(Qn(m([l,()=>-.03],[-h,-h],(_,P)=>P.copy(g)),0,.05,0)),e.paint);let v=m([l,l],[0,-h],(_,P)=>P.copy(p));v.attributes.normal.getY(0)<0&&$r(v),e.add(n,v,e.paint);for(let _=0;_<u;_++){let P=_/u,M=l(P),T=s+c*M-h/2,b=P*Xe;e.dot(n,e.std(d&&!_?"#F0728E":"#FFFFFF"),T*Math.sin(b),M+.014,T*Math.cos(b),.021,.021,.021).userData.pid=5}let w=_=>s+c*_;if(d){let _=e.add(n,Ss(xh(.086,.08),.022,.007),e.std("#F0728E"),0,.096,w(.096)+.004);_.rotation.x=c,_.userData.pid=5}else{e.dot(n,e.std(t.gem||"#E8505A"),0,.096,w(.096)+.002,.03,.03,.013).userData.pid=5;for(let _ of[-1,1]){let P=_*.68;e.dot(n,e.plain("#6FABE3"),w(.025)*Math.sin(P),.025,w(.025)*Math.cos(P),.0165,.0165,.007).rotation.y=P}}},beret(i,t){let e=i.kit,n=e.group(i.g,-.035,.33,.085);n.rotation.set(.14,0,.21),e.add(n,Yr(i.Q(36),i.Q(20),(s,r)=>r<0?1-.3*r*r:1),e.std(t.c),0,0,0,.215,.07,.19),va(e,n,[[0,.062,0],[.006,.086,0],[.022,.1,0]],.009,e.plain(fh(t.c)))},beanie(i,t){let e=i.kit,n=new bt(t.c),s=t.s?new bt(t.s):null,r=.2,o=.4,[a,c]=i.girth(r),h=ya(26,1.7);e.add(i.g,or(i,hh,48,a+.02,c+.02,d=>{let[l,p]=Ma(d);return[l,r+(o-r)*p]},(d,l,p)=>p.copy(s&&(d===3||d===4||d===7||d===8)?s:n),{hard:!0}),e.paint);let u=new bt(Ms(t.c,"#2A1E2A",.1)),f=new bt(Ms(Ms(t.c,"#2A1E2A",.1),fh(t.c),.35));e.add(i.g,df(i,.197,.044,.02,.02,(d,l,p,x)=>p.copy(x%6===0?f:u),144,{hard:!0}),e.paint).userData.pid=5,e.add(i.g,Yr(i.Q(24),i.Q(16),(d,l,p)=>1+.16*(h(d,l,p)-.8)),e.std(t.s||t.c),0,o+.046,0,.067).userData.pid=5},straw(i,t,e){e.hideEars=!0;let n=i.kit,s=n.group(i.g,0,.272,.02),r=.2,o=.46,a=.93,c=[0,.3,.6,.85,1],h=new bt("#F2D488");s.rotation.x=.09;let u=l=>l>.23?-.045*((l-.23)/.23)**1.6:0,f=i.sheet(10,64,(l,p)=>{let x=Math.round(l*10)%10,g=x>=5,m=r+(o-r)*c[g?9-x:x],v=p*Xe;return Pe(m*Math.sin(v),u(m)-(g?.016:0),m*a*Math.cos(v))},(l,p,x)=>x.copy(h),!0,{loop:!0});f.attributes.normal.getY(64)<0&&$r(f),n.add(s,f,n.paint),n.add(s,or(i,hh,44,.232,.216,l=>{let[p,x]=Ma(l);return[p,.178*x]},(l,p,x)=>x.set("#EBC774")),n.paint).userData.pid=5;let d=new bt("#D9534F");n.add(s,or(i,[0,.5,1],44,.24,.224,l=>l<.75?[1,.004+.1*l]:[.955,.056],(l,p,x)=>x.copy(d),{cy:.03}),n.paint),n.oval(s,n.std("#D9534F"),0,.03,-.232,.024,.022,.018);for(let l of[-1,1])n.oval(s,n.std("#D9534F"),l*.034,.004,-.3,.017,.006,.056).rotation.set(-.1,l*.5,0)},pumpkin(i){let t=i.kit,e=.17,n=.115,s=.16,r=t.group(i.g,0,.385,.045),o=t.plain("#5A3A24"),a=new bt("#F0A04B"),c=new bt("#C97A30");r.rotation.x=.08;let h=(d,l)=>Math.cos(12*Math.atan2(d,l));t.add(r,Yr(i.Q(48),i.Q(28),(d,l,p)=>1+.035*h(d,p)*Math.sqrt(Math.max(0,1-l*l)),(d,l,p,x)=>x.copy(a).lerp(c,.75*lf(-h(d,p),.5,.95)*(1-l*l*l*l))),t.paint,0,0,0,e,n,s);let u=(d,l,p)=>{let x=s*Math.sqrt(Math.max(0,1-(d/e)**2-(l/n)**2)),g=Pe(d/(e*e),l/(n*n),x/(s*s)).normalize();return{p:Pe(d,l,x).addScaledVector(g,p),n:g}};for(let d of[-1,1]){let l=u(d*.047,.016,.006),p=t.add(r,Ss(hf([[-.034,-.016],[.034,-.016],[0,.026]]),.006,0),o,l.p.x,l.p.y,l.p.z);Vn(p,l.n)}va(t,r,[-.067,-.036,0,.036,.067].map(d=>u(d,-.062-.022*(1-(d/.067)**2),.007).p.toArray()),.009,o),t.add(r,Zr(i,ba([[0,.1,0],[0,.135,0],[.012,.165,0],[.052,.185,0]]),d=>{let l=.02-.006*d;return[l,l]},[0,.2,.4,.6,.8,1],8,(d,l,p)=>p.set("#5C8A3A")),t.std("#5C8A3A")).userData.pid=5;let f=t.dot(r,t.std("#7CC26A"),.095,.176,0,.046,.007,.024);f.rotation.z=-.2,f.userData.pid=5},santa(i){let t=i.kit,e=.267,n=ya(60,4.1),s=ya(22,.6),r=new bt("#FFFFFF"),o=new bt("#E8505A"),[a,c]=i.girth(.29),h=ba([[0,.29,0],[.02,.5,.005],[.2,.6,-.02],[.3,.465,-.03]]);t.add(i.g,Zr(i,h,f=>{let d=1-.87*f**.85;return[(a+.012)*d,(c+.012)*d]},[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],28,(f,d,l)=>l.copy(o)),t.paint),t.add(i.g,df(i,e,.053,.028,.03,(f,d,l)=>l.copy(r),72,{bump:(f,d)=>{let l=Math.sqrt(1-.36*d*d);return .022*(n(Math.sin(f)*l,.6*d,Math.cos(f)*l)-.8)}}),t.paint).userData.pid=5;let u=h(1);t.add(i.g,Yr(i.Q(24),i.Q(16),(f,d,l)=>1+.15*(s(f,d,l)-.8)),t.std("#FFFFFF"),u.x+.012,u.y-.03,u.z,.062).userData.pid=5},kabuto(i){let t=i.kit,e=.24,n=.41,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new bt("#3E5FA8"),h=new bt("#5B7FC9");t.add(i.g,or(i,hh,48,o,a,T=>{let[b,S]=Ma(T);return[b,e+(n-e)*S]},(T,b,S)=>S.copy(c)),t.paint);let u=(o+a)/2,f=[.975*u,.045],d=[1.145*u,-.04],l=.0075,p=Math.hypot(d[0]-f[0],d[1]-f[1]),x=(d[0]-f[0])/p,g=(d[1]-f[1])/p,m=-g,v=x,w=[[f[0]+l*m,f[1]+l*v],[d[0]+l*m,d[1]+l*v],[d[0]+l*x,d[1]+l*g],[d[0]-l*m,d[1]-l*v],[f[0]-l*m,f[1]-l*v],[f[0]-l*x,f[1]-l*g]],_=i.sheet(6,48,(T,b)=>{let[S,y]=w[Math.round(T*6)%6],A=S/u,I=b*Xe;return Pe(o*A*Math.sin(I),e+y,a*A*Math.cos(I))},(T,b,S)=>S.copy(h),!0,{loop:!0});t.add(i.g,Qn(_,0,e,0),t.paint).userData.pid=5;for(let T of[-1,1]){let b=new vn;b.moveTo(T*16*Tn,18*Tn),b.bezierCurveTo(T*24*Tn,44*Tn,T*12*Tn,52*Tn,T*8*Tn,52*Tn),b.bezierCurveTo(T*10*Tn,40*Tn,T*8*Tn,28*Tn,T*4*Tn,20*Tn),b.closePath();let S=t.add(i.g,Ss(b,.014,.004),t.std("#F5C843"),0,.262,.125);S.rotation.x=-.1,S.userData.pid=5}let[P]=Ma(.33),M=a*P;Vn(t.dot(i.g,t.std("#F5C843"),0,.333,M+.004,.04,.04,.012),Pe(0,.35,1)).userData.pid=5},rainhat(i){let t=i.kit,e=.335,n=.3,s=.457,r=[1,.93,.82,.68,.52,.35,.18,0],o=new bt("#7EC4E8"),a=t.plain("#3E7FA8"),c=(u,f)=>Pe(e*u*Math.sin(f),s-.23*u**1.9+.03*Math.sin(4*f)**2*u**4,n*u*Math.cos(f)),h=i.sheet(r.length-1,64,(u,f)=>c(r[Math.round(u*(r.length-1))],f*Xe),(u,f,d)=>d.copy(o),!0);t.add(i.g,Qn(h,0,.28,0),t.cloth);for(let u=0;u<8;u++)va(t,i.g,[.04,.25,.5,.75,1].map(f=>{let d=c(f,u*Xe/8);return d.y+=.003,d.toArray()}),.0055,a);va(t,i.g,[[0,s-.005,0],[0,s+.05,0]],.011,a),t.dot(i.g,a,0,s+.05,0,.011,.011,.011)},acorn(i){let t=i.kit,e=t.group(i.g,0,0,0),n=.275,s=.48,[r,o]=i.girth(n),a=ya(70,3.3),c=new bt("#9A6A43"),h=new bt("#C99466");e.rotation.set(.1,0,.14);let u=p=>{let x=1-p;return[(120-(82*x*x*x+240*x*x*p+294*x*p*p+120*p*p*p))/38,(84*x*x*p+114*x*p*p+38*p*p*p)/38]},f=(p,x,g)=>{let m=Math.hypot(p,x*.9)||1;return a(p*Math.sin(g)/m,x*.9/m,p*Math.cos(g)/m)},d=Array.from({length:19},(p,x)=>x/18);t.add(e,or(i,d,56,r+.024,o+.024,(p,x)=>{let[g,m]=u(p),v=1+.045*(f(g,m,x)-.8)*Math.min(1,p*6);return[g*v,n+(s-n)*m*v-.03*Math.sin(4*x)**2*(1-p)**4]},(p,x,g)=>{let[m,v]=u(p);return g.copy(c).lerp(h,.85*(1-lf(f(m,v,x),.6,.78)))}),t.paint),t.add(e,Zr(i,ba([[0,s-.012,0],[.002,s+.03,0],[.012,s+.06,0],[.04,s+.082,0]]),p=>{let x=.019-.003*p;return[x,x]},[0,.25,.5,.75,1],8,(p,x,g)=>g.set("#8B5A3C")),t.std("#8B5A3C")).userData.pid=5;let l=t.dot(e,t.std("#8B5A3C"),.04,s+.082,0,.016,.016,.016);l.userData.pid=5},mikanhat(i){let t=i.kit,e=.265,n=.445,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new bt("#F5A031"),h=d=>{let l=d*Math.PI/2,p=Math.cos(l);return[p,e+(n-e)*(Math.sin(l)**.85-.07*Math.exp(-((p/.16)**2)))]};t.add(i.g,or(i,Array.from({length:13},(d,l)=>l/12),48,o,a,h,(d,l,p)=>p.copy(c)),t.paint);for(let d=0;d<14;d++){let l=.12+.7*(d+.5)/14,p=d*2.39996,[x,g]=h(l),m=Pe(o*x*Math.sin(p),g,a*x*Math.cos(p)),v=Pe(m.x/(o*o),(m.y-e)/(n-e)**2,m.z/(a*a)).normalize();Vn(t.dot(i.g,t.plain("#F7BE5E"),m.x+v.x*.002,m.y+v.y*.002,m.z+v.z*.002,.011,.011,.003),v)}let u=h(1)[1];t.add(i.g,Zr(i,ba([[0,u-.008,0],[0,u+.02,0],[.008,u+.04,0],[.03,u+.052,0]]),d=>[.014,.014],[0,.25,.5,.75,1],8,(d,l,p)=>p.set("#5C7A2E")),t.std("#5C7A2E")).userData.pid=5;let f=t.dot(i.g,t.std("#6DB35A"),.1,u+.06,0,.07,.007,.033);f.rotation.z=.16,f.userData.pid=5}};function pf(i,t,e){let n=i.kit,s=n.std(t.c),r=e==="round"?.087:e==="heart"?.088:.1,o=[],a=[];i.eyes.forEach((h,u)=>{let f=u?1:-1,d=gh.clone().applyQuaternion(h.quaternion),l=n.group(i.g,0,0,0);if(l.position.copy(h.position).addScaledVector(d,.05),l.quaternion.copy(h.quaternion),e==="round")n.add(l,new zn(r,.0105,8,32),s),n.add(l,new oi(r-.006,24),n.flat("#ffffff",.2));else{n.add(l,Ss(e==="heart"?xh(.185,.165):xy(.2,.147,.062),.014,.004),s);let x=n.dot(l,n.flat("#ffffff",.7),-.037,.043,.009,.02,.006,.003);x.rotation.z=.54}let p=(x,g)=>l.position.clone().add(Pe(x,g,0).applyQuaternion(l.quaternion));o.push(p(-f*r*.93,.03)),a.push(p(f*r*.98,.02)),bs(n,i.g,[a[u],i.toward(f*.9,.12,.42,.02).p,i.toward(f,.14,.1,.014).p,i.toward(f*.98,.16,-.22,.014).p],.0095,s,20)});let c=o[0].clone().add(o[1]).multiplyScalar(.5);c.y+=.028,c.z+=.012,bs(n,i.g,[o[0],c,o[1]],.0095,s,12)}var xf={glasses(i,t){pf(i,t,"round")},shades(i,t){pf(i,t,t.heart?"heart":"rect")}};function _y(i,t){return{kit:i.kit,g:t,Q:i.kit.seg,sheet:i.sheet,ringPt:i.ringPt,ringOut:i.ringOut,ringTan:i.ringTan,RU:i.RU,RING:i.RING,mane:i.maneSmooth,hang:!!i.hang}}function Kr(i,t,e,n=6){for(let s=0;s<n;s++){let r=i.mane(t.x,t.y,t.z)-e;if(r>=0)break;Ji(i.mane,t.x,t.y,t.z,.008,$i),t.x-=$i[0]*r,t.y-=$i[1]*r,t.z-=$i[2]*r}return t}var yy=(i,t)=>(Ji(i.mane,t.x,t.y,t.z,.02,$i),Pe($i[0],$i[1],$i[2]));function dh(i,t,e,n={}){let s=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],r=s.length,o=new C,a=new C,c=i.sheet(r,n.cols||96,(h,u)=>{let[f,d]=s[Math.round(h*r)%r],l=u*Xe,p=(d?-.014:.011+.005*(1-f*f))-.1*f*t;return i.ringPt(l,a).addScaledVector(i.ringOut(l,o),p).addScaledVector(i.RU,f*t).clone()},(h,u,f)=>{let[d,l]=s[Math.round(h*r)%r];return e(u*Xe,d,l,f)},!0,{loop:!0});return i.kit.add(i.g,c,i.kit.cloth)}var _f={bandana(i,t,e){let n=i.kit,s=new bt(t.c),r=.78,o=.27,a=16,c=10;dh(i,.022,(w,_,P,M)=>M.copy(s).multiplyScalar(Math.abs(_)>.9?.88:1));let h=i.hang?i.ringPt(.47):null,u=h?n.group(i.g,0,h.y,h.z,"wear-hang"):i.g,f=h?h.y:0,d=h?h.z:0;h&&(e.pivots.push(u),e.hang.push(u));let l=(w,_)=>{let P=i.ringOut(w),M=i.ringPt(w).addScaledVector(P,.02).addScaledVector(i.RU,-.012),T=Pe(0,-1,0).addScaledVector(P,.35).normalize(),b=[];for(let S=0;S<=c;S++)S&&(M.addScaledVector(T,_/c),T.lerp(Pe(0,-1,0),.25).normalize()),Kr(i,M,.024),b.push({p:M.clone(),n:yy(i,M)});return b},p=Array.from({length:a+1},(w,_)=>{let P=_/a*2-1;return l(P*r,Math.max(.004,o*(1-Math.abs(P)**1.15)))}),x=i.sheet(c,2*a,(w,_)=>{let P=Math.round(_*2*a)%(2*a),M=P>a,T=p[M?2*a-P:P][Math.round(w*c)],b=T.p.clone().addScaledVector(T.n,M?-.007:.007);return h&&(b.y-=f,b.z-=d),b},(w,_,P)=>P.copy(s).multiplyScalar(w>.93?.88:1),!0),g=(c>>1)*2*a+a/2,m=p[a/2][c>>1].n,v=x.attributes.normal;if(v.getX(g)*m.x+v.getY(g)*m.y+v.getZ(g)*m.z<0&&$r(x),n.add(u,x,n.cloth),t.d)for(let[w,_]of[[-.47,.035],[0,.06],[.47,.035],[0,.153]]){let P=l(w*r,_),M=P[c];Vn(n.dot(u,n.plain(t.d),M.p.x+M.n.x*.0085,M.p.y+M.n.y*.0085-f,M.p.z+M.n.z*.0085-d,.016,.016,.003),M.n)}},bell(i,t){let e=i.kit,n=t.c==="rainbow",s=new bt(n?"#FFFFFF":t.c),r=["#F27B7B","#F5C562","#8CC26A","#6FABE3","#B8A6EC"].map(u=>new bt(u));dh(i,.027,(u,f,d,l)=>{if(n){let p=(Math.sin(u)+1)/2*(r.length-1),x=Math.min(r.length-2,Math.floor(p));l.copy(r[x]).lerp(r[x+1],p-x)}else l.copy(s);(Math.abs(f)>.9||d)&&l.multiplyScalar(.84)});for(let u=0;u<8;u++){let f=(u+.5)/8*Xe,d=i.ringOut(f),l=i.ringPt(f).addScaledVector(d,.0175),p=e.dot(i.g,e.flat("#ffffff",.7),l.x,l.y,l.z,.012,.0035,.002);Vn(p,d,i.RU)}let o=i.ringOut(0),a=Kr(i,i.ringPt(0).addScaledVector(o,.045).addScaledVector(i.RU,-.064),.03),c=e.group(i.g,a.x,a.y,a.z),h=e.plain(fh(t.b));Vn(c,o.clone().add(Pe(0,.2,0))),c.userData.pid=7,e.oval(c,e.std(t.b),0,0,0,.056,.056,.056),e.oval(c,h,0,-.012,.05,.032,.0045,.012),e.oval(c,h,0,-.03,.044,.0065,.014,.009),e.dot(c,e.flat("#ffffff",.75),-.02,.022,.047,.012,.012,.005)},bowtie(i,t){let e=i.kit,n=new bt(Ms(t.c,"#2A1E2A",.12)),s=i.ringOut(0),r=Kr(i,i.ringPt(0).addScaledVector(s,.04),.02),o=e.group(i.g,r.x,r.y,r.z);dh(i,.018,(a,c,h,u)=>u.copy(n)),Vn(o,s.clone().add(Pe(0,.25,0))),o.userData.pid=7,mh(i,o,{len:.14,h:.067,c:t.c,knot:.04,knotC:Ms(t.c,"#FFFFFF",.18),fat:1.1})},pearls(i){let t=i.kit,e=30,n=t.std("#FBF7F2");for(let r=0;r<e;r++){let o=(r+.5)/e*Xe,a=Math.max(0,Math.cos(o)),c=i.ringPt(o).addScaledVector(i.ringOut(o),.028).addScaledVector(i.RU,-.03*a*a);t.oval(i.g,n,c.x,c.y,c.z,.029,.029,.029)}let s=Kr(i,i.ringPt(0).addScaledVector(i.ringOut(0),.04).addScaledVector(i.RU,-.082),.022);t.oval(i.g,t.std("#F7C9D6"),s.x,s.y,s.z,.035,.035,.035).userData.pid=7},lei(i){let t=i.kit,e=["#F7A9C4","#FFD27A","#FFFFFF","#C9B6F2","#F28C8C"],n=15;for(let s=0;s<n;s++){let r=s/n*Xe,o=i.ringOut(r),a=i.ringPt(r).addScaledVector(o,.04).addScaledVector(i.RU,-.012),c=t.group(i.g,a.x,a.y,a.z);Vn(c,o.clone().addScaledVector(i.RU,.45)),c.userData.pid=s%2?7:4,ph(i,c,.028,e[s%e.length],"#F5C04A")}},ukiwa(i){let t=i.kit,e=.068,n=96,s=12,r=new bt("#F27B7B"),o=new bt("#FFFFFF"),a=[],c=[];for(let u=0;u<n;u++){let f=u/n*Xe,d=i.ringOut(f);a.push(Kr(i,i.ringPt(f).addScaledVector(d,.05).addScaledVector(i.RU,-.012),.034)),c.push(d)}let h=i.sheet(s,n,(u,f)=>{let d=Math.round(f*n)%n,l=u*Xe;return a[d].clone().addScaledVector(c[d],e*Math.cos(l)).addScaledVector(i.RU,e*Math.sin(l))},(u,f,d)=>d.copy(Math.floor((f*Xe+Math.PI/6)/(Math.PI/3))%2?r:o),!0,{loop:!0,hard:!0});t.add(i.g,Qn(h,i.RING.c[0],i.RING.c[1],i.RING.c[2]),t.paint)}},Mv={head:Object.keys(gf),face:Object.keys(xf),neck:Object.keys(_f)};function yf(i,t){let e={pivots:[],hang:[],hideEars:!1};if(!t)return e;let n=(s,r,o,a,c,h)=>{if(!r||typeof r.kind!="string"||!Object.prototype.hasOwnProperty.call(s,r.kind))return;let u=i.kit.group(o,0,0,0,a),f=e.hideEars,d=e.pivots.length,l=e.hang.length;u.userData.pid=c;try{s[r.kind](h(i,u),r.p&&typeof r.p=="object"?r.p:{},e),e.pivots.push(u)}catch{e.hideEars=f,e.pivots.length=d,e.hang.length=l,u.traverse(x=>{x.geometry&&x.geometry.dispose()}),o.remove(u)}};return n(gf,t.head,i.head,"wear-head",4,uf),n(xf,t.face,i.head,"wear-face",7,uf),n(_f,t.neck,i.neckG,"wear-neck",4,_y),e}var{SS:Qr,clamp:vh,puffField:Sa,fleeceField:vf}=kn,Qi=.056,cr={torso:.016,mane:.0215,tail:.02},gn={head:1,earL:2,earR:3,band:4,mane:5,torso:6,tail:7,knot:2,endA:3,endB:7},ar=.07,Mh=i=>!!i&&i.species==="dog"&&i.breedId==="pomeranian",Mf=i=>Mh(i)&&(i.ear!=="small"||i.coat!=="fluffy"||i.tail!=="plume"||i.legs!=="normal")?Object.assign({},i,{ear:"small",coat:"fluffy",tail:"plume",legs:"normal"}):i,_h=i=>new C(i[0],i[1],i[2]),Ai=new C,jr=new C;function bh(i,t,e,n,s,r){Ai.subVectors(t,i);let o=Ai.length()||1e-6;Ai.multiplyScalar(1/o);let a=vh(o,Math.abs(e-n)+.012,(e+n)*.992),c=vh((e*e+a*a-n*n)/(2*e*a),-1,1),h=Math.sqrt(1-c*c);return jr.copy(s).addScaledVector(Ai,-s.dot(Ai)),jr.lengthSq()<1e-8&&jr.set(0,0,1).addScaledVector(Ai,-Ai.z),jr.normalize(),r.copy(i).addScaledVector(Ai,e*c).addScaledVector(jr,e*h),t.copy(i).addScaledVector(Ai,a),r}function yh(i,t,e){let n=t[0]-i[0],s=t[1]-i[1],r=t[2]-i[2],o=Math.hypot(n,r),a=Math.sqrt(Math.max(0,e*e-s*s));if(o<=a)return t;let c=a/(o||1);return[i[0]+n*c,t[1],i[2]+r*c]}function Sh(i){let t=i.species==="cat",e=i.legs==="short",n=i.coat,s=n==="smooth"?"none":i.ear==="small"&&n!=="curly"?"big":"mid",r=e?-.03:ar,o=t?[.41,.335,.35]:[.4,.34,.355],a=[0,.835+r,.31],c=t?.92:1,h=t?.92:1,u=(t?.95:1)*(e?1.1:1),f=t?.9:1,d=t?.92:1,l=[.285*c,.245*h,.385*u],p=l[2]-.385,x=-2*p,g=[0,.385+r,-.05-p],m=new C(0,.33+r,.19),v=new C(0,.4+r,-.03-p),w=[.115*c,.15,.145],_=[0,.405+r,.09],P=[s==="big"?.4*c:l[0]+(s==="mid"?.05:.012),.24*h,.25],M=e?[.135,.113,.142,.12]:[.19,.16,.2,.17],T=e?.71:1,b=[0,1,2,3].map(V=>{let B=V%2?-1:1,O=V>=2,N=O?{j0:[B*.15*c,.33+r,-.24+x],foot:[B*.14*c,Qi,-.25+x],a:M[2],b:M[3],r:[.1*f,.072*f,.054*f],pole:[0,0,-1],pawR:[.074*d,.047*d,.086*d]}:{j0:[B*.125*c,.33+r,.19],foot:[B*.12*c,Qi,.205],a:M[0],b:M[1],r:[.088*f,.068*f,.054*f],pole:[0,0,1],pawR:[.078*d,.048*d,.09*d]},H=new C,nt=_h(N.foot);return bh(_h(N.j0),nt,N.a,N.b,_h(N.pole),H),N.j1=H.toArray(),N.j2=nt.toArray(),N.paw=[N.j2[0],N.pawR[1],N.j2[2]+.03],N.s=B,N.hind=O,N.hn=O?[B*.18*c,.3+r,-.215+x]:null,N}),S=(V,B,O)=>{let N=$n(V-g[0],B-g[1],O-g[2],l[0],l[1],l[2]);if(O>-.2&&(N=mn(N,$n(V-_[0],B-_[1],O-_[2],P[0],P[1],P[2]),.07)),O<.05)for(let H of b)H.hn&&(N=mn(N,$n(V-H.hn[0],B-H.hn[1],O-H.hn[2],w[0],w[1],w[2]),.06));return N},y=(V,B,O,N,H)=>(H[0]=lh(B,O,N,V.j0,V.j1,V.r[0],V.r[1]),H[1]=lh(B,O,N,V.j1,V.j2,V.r[1],V.r[2]),H[2]=$n(B-V.paw[0],O-V.paw[1],N-V.paw[2],V.pawR[0],V.pawR[1],V.pawR[2]),H),A=[0,0,0],I=.52+r,D=(V,B,O,N)=>O>I||B>0!=V.s>0&&Math.abs(B)>.12||Math.abs(N-V.j0[2])>.34?1:(y(V,B,O,N,A),mn(mn(A[0],A[1],.02),A[2],.03)),L=(V,B,O)=>{let N=S(V,B,O);for(let H of b)N=mn(N,D(H,V,B,O),.05);return N},q=n==="fluffy"?Sa(44,.4):n==="long"?Sa(30,1.1):null,k=n==="fluffy"?.062:.046,$=n==="curly"?vf(!1):null,K=(V,B,O)=>{let N=S(V,B,O),H=1,nt=N;for(let _e of b){let ve=D(_e,V,B,O);ve<H&&(H=ve),nt=mn(nt,ve,.05)}if(!q&&!$||nt>.09||nt<-.09)return nt;let dt=Qr(H-N,-.01,.05);if(dt<=0)return nt;let St=(V-g[0])/l[0],Ct=(B-g[1])/l[1],Gt=(O-g[2])/l[2],Kt=Math.sqrt(St*St+Ct*Ct+Gt*Gt)||1;if($)return nt-.3*dt*($(St/Kt,Ct/Kt,Gt/Kt).r-1);let be=k*dt*(1-.55*Qr(-Ct/Kt,.3,.8));return nt-be*(q(St/Kt,Ct/Kt,Gt/Kt)-.8)},at=$?(V,B,O)=>{let N=(V-g[0])/l[0],H=(B-g[1])/l[1],nt=(O-g[2])/l[2],dt=Math.sqrt(N*N+H*H+nt*nt)||1;return $(N/dt,H/dt,nt/dt).v}:null,Q=s==="big"?{c:[0,.56+r,.24],a:.325,b:.285,tau:.27}:s==="mid"?{c:[0,.56+r,.24],a:.279,b:.25,tau:.27}:{c:[0,.635+r,.175],a:.24,b:.2,tau:.478},pt=V=>{let B={c:V.c,a:V.a,b:V.b,hb:.048,U:[0,Math.cos(V.tau),Math.sin(V.tau)],F:[0,-Math.sin(V.tau),Math.cos(V.tau)]};return{RING:B,RU:new C(...B.U),ringPt:(O,N=new C)=>{let H=B.b*Math.cos(O);return N.set(B.a*Math.sin(O),B.c[1]+H*B.F[1],B.c[2]+H*B.F[2])},ringOut:(O,N=new C)=>{let H=B.b*Math.sin(O),nt=B.a*Math.cos(O),dt=Math.hypot(H,nt);return N.set(H/dt,nt/dt*B.F[1],nt/dt*B.F[2])},ringTan:(O,N=new C)=>{let H=B.a*Math.cos(O),nt=-B.b*Math.sin(O),dt=Math.hypot(H,nt);return N.set(H/dt,nt/dt*B.F[1],nt/dt*B.F[2])}}},It=pt(Q),{RING:et,ringPt:tt,ringOut:lt,ringTan:Mt,RU:gt}=It,zt=s!=="none"?It:pt(t?{c:[0,.54+r,.15],a:.24,b:.24,tau:.45}:{c:[0,.55+r,.16],a:.25,b:.24,tau:.5}),Nt=s==="big"?{rx:.318,rz:.295,cz:.155,cy:.435,dy:.115,d2:.035,bk:.03,tr:.097,t2:.004,st:1.3,sb:.65,amp:.085}:s==="mid"?{rx:.272,rz:.262,cz:.16,cy:.45,dy:.1,d2:.03,bk:.03,tr:.08,t2:.003,st:1.3,sb:.5,amp:.065}:null,Wt={kf:1.8,ks:2.4,kb:1.9,lf:.26,ls:.26,lb:.65,inq:.92,thin:.06},Qt=(V,B,O)=>((V-a[0])/o[0])**2+((B-a[1])/o[1])**2+((O-a[2])/o[2])**2,ht=[0,et.c[1]+et.U[1]*.07,et.c[2]+et.U[2]*.07],vt=[];if(Nt)for(let V=0,B=32;V<B;V++){let O=V/B*Math.PI*2,N=Qr(-Math.cos(O),.15,.95),H=Math.max(0,Math.cos(O))**2,nt=Math.max(0,-Math.cos(O))**2,dt=Math.sin(O)**2,St=Wt.lf*H+Wt.ls*dt+Wt.lb*nt,Ct=Math.hypot(Nt.rx*Math.sin(O),Nt.rz*Math.cos(O)),Gt=Nt.rx*Math.sin(O),Kt=Nt.cy+r-Nt.dy*Math.cos(O)+Nt.d2*Math.cos(2*O)-Nt.bk*N,be=Nt.cz+Nt.rz*Math.cos(O),_e=Nt.tr-Nt.t2*Math.cos(2*O),ve=1+(Wt.kf-1)*H+(Wt.ks-1)*dt+(Wt.kb-1)*nt,Be=St*Nt.rx*Math.sin(O)/Ct,oe=St*Nt.rz*Math.cos(O)/Ct,ot=_e*ve,Lt=ot*ot/(ot+.06),Jt=Gt-Be*Lt,wt=Kt+ot,te=be-oe*Lt;if(Qt(Jt,wt,te)>Wt.inq){let Zt=0,ee=1;for(let W=0;W<24;W++){let j=(Zt+ee)/2;Qt(Jt+(ht[0]-Jt)*j,wt+(ht[1]-wt)*j,te+(ht[2]-te)*j)>Wt.inq?Zt=j:ee=j}let Qe=Jt+(ht[0]-Jt)*ee,re=wt+(ht[1]-wt)*ee,R=te+(ht[2]-te)*ee;re-Kt>_e*.8&&(ot=re-Kt,ve=ot/_e,Lt=ot*ot/(ot+.06),Be=(Gt-Qe)/Lt,oe=(be-R)/Lt)}vt.push([Gt,Kt,be,_e,Nt.st+Nt.sb*N,ve,Be,oe])}function U(V,B,O,N){let H=vt.length,nt=Math.round(Math.atan2(V/Nt.rx,(O-Nt.cz)/Nt.rz)/(Math.PI*2)*H),dt=1e9;for(let St=nt-3;St<nt+3;St++){let Ct=vt[(St%H+H)%H],Gt=vt[((St+1)%H+H)%H],Kt=Gt[0]-Ct[0],be=Gt[1]-Ct[1],_e=Gt[2]-Ct[2],ve=V-Ct[0],Be=B-Ct[1],oe=O-Ct[2],ot=vh((ve*Kt+Be*be+oe*_e)/(Kt*Kt+be*be+_e*_e),0,1),Lt=Be-be*ot;Lt<0&&(Lt/=Ct[4]+(Gt[4]-Ct[4])*ot);let Jt=ve-Kt*ot,wt=oe-_e*ot;if(N&&Lt>0){let Zt=Lt*Lt/(Lt+.06);Jt+=(Ct[6]+(Gt[6]-Ct[6])*ot)*Zt,wt+=(Ct[7]+(Gt[7]-Ct[7])*ot)*Zt,Lt/=Ct[5]+(Gt[5]-Ct[5])*ot}let te=Math.sqrt(Jt*Jt+Lt*Lt+wt*wt)-(Ct[3]+(Gt[3]-Ct[3])*ot);te<dt&&(dt=te)}return dt}let Bt=.03,ut=.1;function Tt(V,B,O,N){let H=B-et.c[1],nt=O-et.c[2],dt=H*et.U[1]+nt*et.U[2],St=H*et.F[1]+nt*et.F[2],Ct=et.a-.037-(N||0),Gt=et.b-.037-(N||0),Kt=V/Ct,be=St/Gt,_e=Math.sqrt(Kt*Kt+be*be),ve=Math.sqrt(Kt*Kt/(Ct*Ct)+be*be/(Gt*Gt))||1e-6,Be=_e*(_e-1)/ve,oe=Math.abs(dt+Bt)-ut,ot=Math.max(Be,0),Lt=Math.max(oe,0);return Math.min(Math.max(Be,oe),0)+Math.sqrt(ot*ot+Lt*Lt)-.02}let At=Nt?(V,B,O)=>mn(U(V,B,O),Tt(V,B,O),.05):Tt,Yt=Nt?Sa(n==="long"?34:46,.9):null,Dt=Nt&&n==="curly"?vf(!1):null,F=(V,B,O)=>{let N=B-et.c[1],H=O-et.c[2],nt=N*et.U[1]+H*et.U[2],dt=N*et.F[1]+H*et.F[2],St=Math.atan2(V/et.a,dt/et.b),Ct=V-et.a*Math.sin(St),Gt=dt-et.b*Math.cos(St);return Math.sqrt(Ct*Ct+nt*nt+Gt*Gt)},E=(V,B,O,N)=>{let H=V/.45,nt=(B-.45-r)/.3,dt=(O-.15)/.4,St=Math.sqrt(H*H+nt*nt+dt*dt)||1;return N[0]=H/St,N[1]=nt/St,N[2]=dt/St,N},Y=[0,0,0],rt=Nt?(V,B,O)=>{let N=At(V,B,O);if(N>.09||N<-.09)return N;let H=Qr(F(V,B,O),.06,.125);return H<=0?N:(E(V,B,O,Y),Dt?N-.3*H*(Dt(Y[0],Y[1],Y[2]).r-1):N-Nt.amp*H*(Yt(Y[0],Y[1],Y[2])-.8))}:Tt,Z=Nt?(V,B,O)=>mn(U(V,B,O,!0),Tt(V,B,O,Wt.thin),.05):null,G=Nt?(V,B,O)=>{let N=U(V,B,O,!0);return N<.09&&N>-.09&&(E(V,B,O,Y),N-=Dt?.3*(Dt(Y[0],Y[1],Y[2]).r-1):Nt.amp*(Yt(Y[0],Y[1],Y[2])-.8)),mn(N,Tt(V,B,O,Wt.thin),.05)}:null,it=Dt?(V,B,O)=>(E(V,B,O,Y),Dt(Y[0],Y[1],Y[2]).v):null,st=Nt?At:(V,B,O)=>mn(Tt(V,B,O),S(V,B,O),.03),ft=[0,.47+ar,-.4],yt=[0,.47+r,-.4+x],ct=(V,B,O)=>(B-=ar,mn(mn($n(V,B-.52,O+.42,.085,.1,.085),$n(V,B-.64,O+.4,.165,.16,.16),.08),$n(V,B-.72,O+.3,.15,.13,.15),.08)),xt=Sa(24,5.2),mt=(V,B,O)=>{let N=ct(V,B,O);if(N>.08||N<-.08)return N;let H=V/.2,nt=(B-ar-.64)/.22,dt=(O+.37)/.22,St=Math.sqrt(H*H+nt*nt+dt*dt)||1;return N-.07*Qr(B-ar,.5,.58)*(xt(H/St,nt/St,dt/St)-.8)},Ft=.13+r+(.245-l[1]),_t=(V,B)=>V+(B-V)*T,Pt=(M[0]+M[1])*.992,Xt=(M[2]+M[3])*.992,jt=b.map(V=>{let B=[V.j0[0],V.j0[1]-Ft,V.j0[2]];return V.hind?yh(B,[V.s*(.15*c+.11*T),.045,_t(-.24,.07)+x],Xt):yh(B,[V.s*.12*c,.045,_t(.19,.5)],Pt)});return{cat:t,short:e,coat:n,ruff:s,UP:r,HR:o,HEAD:a,BC:g,BR:l,back:p,zb:x,kx:c,kleg:T,S0:m,MID:v,HN_R:w,SH:_,SH_R:P,LEGS:b,RING:et,RU:gt,WEAR:zt,COL:Nt,TAIL_PIVOT:yt,TAIL_PIVOT0:ft,UP0:ar,coreD:S,legParts:y,legD:D,torsoSmooth:L,torsoPuff:K,coatV:at,ringPt:tt,ringOut:lt,ringTan:Mt,collarD:U,plugD:Tt,maneSmooth:At,manePuff:rt,maneSmoothBare:Z,manePuffBare:G,maneV:it,drapeD:st,tailSmooth:ct,tailPuff:mt,lieDrop:Ft,LIE_FOOT:jt,lenF:Pt,lenH:Xt,reach:yh,fit:a[1]-r+.34+.1,BEG_PAW:s==="big"?[.105*c,_t(.33,.22),_t(.19,.47)]:[.1*c,_t(.33,.13),_t(.19,.29)],BEG_POLE:s==="big"?[.55,-.5,.65]:[.3,.25,1],STRIDE:.33*T,FAR:.14*T,LEAD:.11*T,FMAX:e?4.4:3.6,LIFT:e?.8:1,bowDrop:Math.min(.17,g[1]-l[1]-.04+1e-9),scrBig:e?.7:.5,scrAt:[et.a+.175,et.c[1]-.13,et.c[2]-.16],groomNod:e?.55:.3,groomDip:e?.08:.03,RC:new C(...et.c),HEAD_RC:new C(a[0]-et.c[0],a[1]-et.c[1],a[2]-et.c[2])}}var{SS:Ke,mixHex:wh,lumHex:wa,ball:Th,puffField:bf,fleeceField:Sf,ell:Ei,seg:vy,stroke:Ta,arc:Aa,faceNormals:Ah}=kn,wf=new C(0,0,1);function My(i,t,e,n,s,r,o,a){let c=new wn(i),h=[],u=[],f=[],d=new bt,l=new C,p=new C,x=new C,g=new C;for(let P=0;P<=t;P++){let M=P/t;c.getPointAt(M,g),c.getTangentAt(M,l),p.copy(n).addScaledVector(l,-n.dot(l)).normalize(),x.crossVectors(l,p).normalize();let T=s(M),b=r(M);for(let S=0;S<e;S++){let y=S/e*Math.PI*2,A=o?o(M,y):1,I=Math.cos(y)*T*A,D=Math.sin(y)*b*A;if(h.push(g.x+x.x*I+p.x*D,g.y+x.y*I+p.y*D,g.z+x.z*I+p.z*D),a(M,y,d),u.push(d.r,d.g,d.b),P){let L=(P-1)*e+S,q=(P-1)*e+(S+1)%e,k=L+e,$=q+e;f.push(L,q,k,k,q,$)}}}let m=new Ae;m.setAttribute("position",new ne(h,3)),m.setAttribute("color",new ne(u,3)),m.setIndex(f),m.computeVertexNormals();let v=m.attributes.position,w=m.attributes.normal,_=Math.floor(t/2)*e+Math.floor(e/4);if(c.getPointAt(.5,g),(v.getX(_)-g.x)*w.getX(_)+(v.getY(_)-g.y)*w.getY(_)+(v.getZ(_)-g.z)*w.getZ(_)<0){let P=m.index.array;for(let T=0;T<P.length;T+=3){let b=P[T+1];P[T+1]=P[T+2],P[T+2]=b}let M=w.array;for(let T=0;T<M.length;T++)M[T]=-M[T]}return m}function Tf(i){let{kit:t,root:e,L:n,Z:s,col:r,hex:o,M:a}=i,c=n.colors,h=n.marks||{},u=s.cat,f=s.HR,d=t.seg,l=n.coat,p=l==="fluffy",x=l==="long",g=l==="curly",m=l!=="smooth",v=h.patchL&&c.ear===c.main?h.patchL:c.ear,w=h.patchR&&c.ear===c.main?h.patchR:c.ear,_=Z=>u?wh(Z,"#F4AEBB",.7):wh(Z,"#F3C2C9",.55),P=n.face==="mask"?c.face:h.patchL||c.main,M=wa(P)<.12,T=wa(h.mask||o.muzzle)<.12?"#F4E6EA":"#3A2A33",b=t.group(e,s.HEAD[0],s.HEAD[1],s.HEAD[2],"head");b.userData.pid=gn.head;let S=t.group(b,0,0,0,"mouth-w"),y=t.group(b,0,0,0,"mouth-o"),A=t.group(b,0,0,0,"blush");y.visible=A.visible=!1;let I=u?.4:.383,D=u?.06:.04,L=(u?{short:109,medium:111,long:113}:{short:112,medium:116,long:119})[n.muzzle]||(u?111:112),q=(100-(L+2))/51,k=u?.6:.58,$=a.spots?[[100,64,4],[140,60,5],[124,72,3.5],[70,94,4],[170,90,4.5]].map(([Z,G,it])=>[(Z-120)/60,(100-G)/51,it/55]):[],K=u?(100-(L-4))/51:(100-(L+2))/51,at=u?[.63,.63]:[.52,.51],Q=(Z,G,it,st)=>{let ft=Z,yt=G,ct=Ke(it,-.3,.12);st.copy(r.main),a.patchL&&st.lerp(a.patchL,Ei(ft,yt,-.5,.27,.64,.74,.22)),a.patchR&&st.lerp(a.patchR,Ei(ft,yt,.5,.27,.64,.74,.22));let xt=0;if(n.face==="lower")xt=Math.max(Ei(ft,yt,0,-.59,u?.83:.8,.59,.09),Ke(-yt,.78,.92));else if(n.face==="mask"){xt=Math.max(Ei(ft,yt,0,-.39,.97,.67),Ei(ft,yt,-.38,.04,.27,.25),Ei(ft,yt,.38,.04,.27,.25),Ke(-yt,.75,.9));let mt=.133-.07*(1.06-yt)/.9;yt>.12&&(xt*=Ke(Math.abs(ft),mt-.03,mt+.03))}else if(n.face==="hachiware"){let mt=Math.max(-.25,.71-2.6*Math.abs(ft));xt=1-Ke(yt-mt,-.05,.05)}else if(n.face==="blaze"){let mt=yt>.39?.085:.085+(.39-yt)*.62;xt=(1-Ke(Math.abs(ft)-mt,-.03,.03))*(1-Ke(yt,1,1.1)),xt=Math.max(xt,Ke(-yt,.8,.95))}if(xt>0&&st.lerp(r.face,xt*ct),a.stripes){let mt=0;for(let[Ft,_t]of[[-.133,.63],[0,.67],[.133,.63]]){let Pt=Ft*(.75+.25*Ke(yt,.63,.86));mt=Math.max(mt,1-Ke(yt>=_t?Math.abs(ft-Pt):Math.hypot(ft-Ft*.75,yt-_t),.03,.05))}for(let Ft of[[-1,-.04,-.77,-.1],[-.97,-.24,-.77,-.24],[1,-.04,.77,-.1],[.97,-.24,.77,-.24]])mt=Math.max(mt,1-Ke(vy(ft,yt,...Ft),.03,.05));it<0&&Math.abs(ft)<.42&&(mt=Math.max(mt,(1-Ke(Math.abs(yt+.667+.088*(1-(ft/.367)**2)),.03,.05))*(1-Ke(Math.abs(ft),.34,.4))*(1-Ke(it,-.4,-.05)))),st.lerp(a.stripes,mt)}if(a.spots){let mt=0;for(let[Ft,_t,Pt]of $)mt=Math.max(mt,Ei(ft,yt,Ft,_t,Pt,Pt*1.15,.3));st.lerp(a.spots,mt)}a.brows&&st.lerp(a.brows,Math.max(Ei(ft,yt,-I,.35,.092,.078,.3),Ei(ft,yt,I,.35,.092,.078,.3))*ct),a.mask&&st.lerp(a.mask,.92*(1-Ke((ft/at[0])**2+((yt-K)/at[1])**2,.25,1.05))*ct)},pt=p||x?bf(56,2.1):null,It=g?Sf(!1):null,et=(Z,G)=>Ke(G,.2,.6)*(1-Ke(Z,.4,.75)),tt=It?(Z,G,it)=>1+(It(Z,G,it).r-1)*(1-et(G,it))*1.1:pt?(Z,G,it)=>1+.2*(pt(Z,G,it)-.8)*(1-et(G,it)):null,lt=Th(d(88),d(64),tt,(Z,G,it,st)=>{Q(Z,G,it,st),It&&st.multiplyScalar(1-(1-It(Z,G,it).v)*(1-et(G,it)))});t.add(b,lt,t.paint,0,0,0,f[0],f[1],f[2]).name="skull";let Mt=(Z,G,it,st=0)=>{let ft=new C(Z,G,it??Math.sqrt(Math.max(0,1-Z*Z-G*G))).normalize(),yt=new C(ft.x*f[0],ft.y*f[1],ft.z*f[2]),ct=new C(yt.x/f[0]**2,yt.y/f[1]**2,yt.z/f[2]**2).normalize();return{p:yt.addScaledVector(ct,-st),n:ct}},gt=[],zt=u?[.068,.076,.03]:[.06,.07,.03],Nt=wa(c.eye)>.06,Wt=t.plain(M?"#FFF2EA":"#2E2430");for(let Z of[-1,1]){let{p:G,n:it}=Mt(Z*I,D,null,.012),st=t.group(b,G.x,G.y,G.z);st.quaternion.setFromUnitVectors(wf,it.clone().add(new C(0,0,.7)).normalize());let ft=t.group(st,0,0,0,"eye-open"),yt=t.group(st,0,0,.012,"eye-happy"),ct=t.group(st,0,0,.012,"eye-closed");M&&t.oval(ft,t.plain(wh(P,"#ffffff",.42)),0,0,-.004,zt[0]*1.24,zt[1]*1.22,zt[2]*.7),t.oval(ft,t.plain(c.eye),0,0,0,...zt),Nt&&t.oval(ft,t.plain("#1E1620"),0,-.002,zt[2]*.72,u?.024:.029,u?.056:.04,.012),t.dot(ft,t.flat("#ffffff"),.022,.028,zt[2]*.92,.021,.021,.01),t.dot(ft,t.flat("#ffffff",.85),-.022,-.03,zt[2]*.85,.01,.01,.006),Aa(t,yt,[[-.06,-.013,0],[-.032,.012,.006],[0,.021,.008],[.032,.012,.006],[.06,-.013,0]],.0125,Wt),Aa(t,ct,[[-.06,.002,0],[-.03,-.0175,.006],[0,-.0233,.008],[.03,-.0175,.006],[.06,.002,0]],.0115,Wt),yt.visible=ct.visible=!1,st.userData.parts={open:ft,happy:yt,closed:ct},gt.push(st)}let Qt,ht,vt=1;if(u){let Z=-f[1]*(L-100+6)/51,G=Math.sqrt(1-(Z/f[1])**2)*f[2]-.035;for(let xt of[-1,1])Ah(t.oval(b,t.std(o.muzzle),xt*.052,Z,G,.068,.055,.06),f,.85);Ah(t.oval(b,t.std(o.muzzle),0,Z-.04,G-.01,.05,.035,.045),f,.85);let it=-f[1]*(L-100)/51,st=Math.sqrt(1-(it/f[1])**2)*f[2]+.022,ft=t.add(b,new ai(.034,.036,3),t.plain(c.nose),0,it+.004,st);ft.rotation.set(-Math.PI/2+.25,0,Math.PI),ft.scale.set(1,1,.55);let yt=t.plain(T);Ta(t,b,[[0,it-.014,st-.002],[0,it-.03,st+.004]],.006,yt);for(let xt of[-1,1])Aa(t,S,[[0,it-.03,st+.004],[xt*.02,it-.045,st+.006],[xt*.045,it-.033,st+.002]],.006,yt);t.oval(y,t.plain("#7A2F43"),0,it-.05,st-.012,.044,.026,.02),t.oval(y,t.plain("#F38BA0"),0,it-.064,st-.004,.024,.017,.014);let ct=wa(c.main)<.2?t.flat("#ffffff",.65):t.flat("#3C2837",.45);for(let xt of[-1,1])for(let mt of[-1,0,1])Ta(t,b,[[xt*.07,Z+mt*.012,G+.04],[xt*.2,Z+mt*.03+.006,G+.005],[xt*.3,Z+mt*.05,G-.05]],.0035,ct);Qt=t.oval(b,t.plain("#F38BA0"),0,Z-.055,G+.03,.026,.014,.03),ht=[0,it-.04,st+.01],vt=.6}else{let Z={short:.085,medium:.095,long:.145}[n.muzzle]??.085,G={short:[.17,.115,.135],medium:[.18,.125,.16],long:[.185,.13,.21]}[n.muzzle]||[.17,.115,.135],it=-f[1]*({short:.4,medium:.43,long:.46}[n.muzzle]??.4),st=Math.sqrt(1-(it/f[1])**2)*f[2]+Z-G[2],ft=Th(d(32),d(24),null,(Ft,_t,Pt,Xt)=>{Xt.copy(r.muzzle),a.mask&&Xt.lerp(a.mask,.9*Ke(Pt,-.4,.35))});Ah(t.add(b,ft,t.paint,0,it,st,...G),f,.85).name="muzzle";let yt=(Ft,_t,Pt)=>[Ft*G[0],it+_t*G[1],st+Math.sqrt(Math.max(0,1-Ft*Ft-_t*_t))*G[2]+Pt],ct=yt(0,.5,-.01),xt=n.muzzle==="short"?.9:1;t.add(b,Th(d(24),d(16),(Ft,_t)=>1+.13*Math.sin(3*Math.atan2(_t,Ft))*(Ft*Ft+_t*_t)),t.plain(c.nose),ct[0],ct[1]+.003,ct[2],.0585*xt,.0445*xt,.042*xt),t.dot(b,t.flat("#ffffff",.6),-.018*xt,ct[1]+.017,ct[2]+.031,.014,.008,.005);let mt=t.plain(T);Ta(t,b,[yt(0,.18,.002),yt(0,-.08,.002)],.007,mt);for(let Ft of[-1,1])Aa(t,S,[yt(0,-.08,.002),yt(Ft*.2,-.24,.002),yt(Ft*.42,-.06,.002)],.007,mt);{let Ft=[],_t=[];for(let V=0;V<=5;V++)for(let B=0;B<=12;B++){let O=B/12*2-1,N=-.06-.116*(1-O*O),H=-.06-.52*(1-O*O);if(Ft.push(...yt(.39*O,N+(H-N)*V/5,.005)),V&&B){let nt=V*13+B,dt=nt-1,St=nt-13,Ct=St-1;_t.push(Ct,dt,St,St,dt,nt)}}let jt=new Ae;jt.setAttribute("position",new ne(Ft,3)),jt.setIndex(_t),jt.computeVertexNormals(),t.add(y,jt,t.plain("#7A2F43"));let z=yt(0,-.6,0);t.oval(y,t.plain("#F38BA0"),z[0],z[1],z[2],.037,.028,.014)}Qt=t.oval(b,t.plain("#F38BA0"),0,it-G[1]*.72,st+G[2]*.62,.042,.022,.05),ht=n.muzzle==="short"||!n.muzzle?[0,-.14,.42]:[0,it-.08*G[1]+.005,st+G[2]+.01]}Qt.rotation.x=.45,Qt.visible=!1;for(let Z of[-1,1]){let G=Mt(Z*k,q,null,-.003),it=new Te().setFromUnitVectors(wf,G.n);t.dot(b,t.flat("#FF9DB2",.45),G.p.x,G.p.y,G.p.z,.0567,.0333,.005).quaternion.copy(it),t.dot(A,t.flat("#FF8FA8",.42),G.p.x+G.n.x*.002,G.p.y+G.n.y*.002,G.p.z+G.n.z*.002,.058,.036,.005).quaternion.copy(it)}let U=t.group(b,0,0,0,"brow-sad");U.visible=!1;for(let Z of[-1,1]){let G=[0,.5,1].map(it=>Mt(Z*(I+.134-.234*it),D+.254+.098*it,null,-.004).p.toArray());Ta(t,U,G,.0095,Wt)}let Bt=[],ut=0,Tt=g?Sf(!0):null,At=p||x?bf(16,3.3):null,Yt=[[1,0],[.94,.2],[.74,.45],[.46,.72],[.16,.94],[.01,1]],Dt=u||n.ear==="small"?Yt:[[.67,0],[.97,.17],[1,.32],[.85,.52],[.54,.78],[.15,.96],[.005,1]],F=Z=>{for(let G=1;G<Dt.length;G++)if(Z<=Dt[G][1]){let it=Dt[G-1],st=Dt[G];return it[0]+(st[0]-it[0])*(Z-it[1])/(st[1]-it[1])}return 0},E=(Z,G,it)=>{let yt=[],ct=[];for(let mt=0;mt<=10;mt++){let Ft=mt/10,_t=.16+.64*Ft,Pt=F(_t)*Z,Xt=.66*(1-Math.pow(Ft,2.2))*Pt;for(let jt=0;jt<=8;jt++){let z=(jt/8*2-1)*Xt;if(yt.push(z,_t*G,Math.sqrt(Math.max(0,Pt*Pt-z*z))*it+.004),mt&&jt){let V=mt*9+jt,B=V-1,O=V-9,N=O-1;ct.push(N,O,B,B,O,V)}}}let xt=new Ae;return xt.setAttribute("position",new ne(yt,3)),xt.setIndex(ct),xt.computeVertexNormals(),xt},Y=(Z,G,it,st,ft=.55,yt="patch")=>{let ct=Dt[0][0],xt=[[ct*.92,-.6],[ct*1.02,-.28],...Dt],mt=t.add(Z,new ri(xt.map(([Ft,_t])=>new Rt(Ft*G,_t*it)),22),t.std(st),0,0,0);mt.scale.z=ft,yt==="oval"?t.oval(Z,t.plain(_(st)),0,it*.4,G*ft*.52,G*.5,it*.32,G*.1):yt==="patch"&&t.add(Z,E(G,it,ft),t.plain(_(st)))},rt=n.ear;for(let Z of[-1,1]){let G=Z<0?v:w,it,st,ft=0,yt=0,ct=0,xt=!1;if(rt==="pointy"||rt==="big"||rt==="small"){let mt=u?{pointy:[.16,.37,.58,.72,.1,.28],big:[.185,.46,.6,.7,.06,.38],small:[.12,m?.19:.23,.55,.76,.12,.27]}[rt]:{pointy:[.155,.36,.56,.74,.06,.33],big:[.19,.455,.6,.7,.02,.41],small:[.102,.19,.52,.79,.1,.3]}[rt];it=Mt(Z*mt[2],mt[3],mt[4],rt==="small"&&m?0:.045),st=t.group(b,it.p.x,it.p.y,it.p.z),ct=-Z*mt[5],yt=Z*.28,Y(st,mt[0],mt[1],G,rt==="small"&&!u?.68:.55,rt==="small"&&!u?"oval":"patch"),ut=Math.max(ut,it.p.y+mt[1]*Math.cos(mt[5]))}else if(rt==="semi"){it=Mt(Z*.6,.72,.04,.04),st=t.group(b,it.p.x,it.p.y,it.p.z),ct=-Z*.3,yt=Z*.2,Y(st,.13,.16,G,.55,null);let mt=t.group(st,0,.13,.01);mt.rotation.x=2.05,t.oval(mt,t.std(G),0,.06,.012,.105,.075,.028)}else if(rt==="fold")it=Mt(Z*.45,.84,.25,.01),st=t.group(b,it.p.x,it.p.y,it.p.z),ft=1.2,ct=-Z*.25,t.oval(st,t.std(G),0,.035,0,.1,.065,.035);else{let mt=rt==="long",Ft=mt&&m,_t=Mt(Z*.8,.58,-.03,-.012).p,Pt=[Mt(Z*.5,.86,-.05,.012).p,_t.clone(),Mt(Z,.12,0,-.03).p,new C(Z*(f[0]+.042),mt?-.2:-.13,.002),new C(Z*(f[0]+(mt?.036:.022)),mt?-.4:-.255,.008)];mt&&Pt.push(new C(Z*(f[0]+.016),-.475,.014)),st=t.group(b,_t.x,_t.y,_t.z),xt=!0;for(let H of Pt)H.sub(_t);let Xt=mt?Ft?.15:.125:.118,jt=mt?Ft?.058:.04:.034,z=H=>Math.pow(Ke(H,0,.34),.7)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(H-.7)/.3),2.2))),V=(H,nt)=>[Math.cos(nt)*.8,1-2*H,Math.sin(nt)*.8],B=Tt?(H,nt)=>{let dt=V(H,nt),St=Math.hypot(dt[0],dt[1],dt[2]);return 1+1.6*(Tt(dt[0]/St,dt[1]/St,dt[2]/St).r-1)*Ke(H,.1,.3)}:At&&mt?(H,nt)=>{let dt=V(H,nt),St=Math.hypot(dt[0],dt[1],dt[2]);return 1+.5*(At(dt[0]/St,dt[1]/St,dt[2]/St)-.8)*Ke(H,.1,.3)}:null,O=new bt(G),N=My(Pt,d(30),d(16),new C(Z,.12,0).normalize(),H=>.012+Xt*z(H),H=>.01+jt*z(H),B,Tt?(H,nt,dt)=>{let St=V(H,nt),Ct=Math.hypot(St[0],St[1],St[2]);dt.copy(O).multiplyScalar(Tt(St[0]/Ct,St[1]/Ct,St[2]/Ct).v)}:(H,nt,dt)=>dt.copy(O));t.add(st,N,t.paint)}st.rotation.set(ft,yt,ct),st.userData.pid=Z<0?gn.earL:gn.earR,Bt.push({g:st,rx:ft,ry:yt,rz:ct,floppy:xt})}return{head:b,eyes:gt,ears:Bt,tongue:Qt,mouthW:S,mouthO:y,blush:A,brow:U,mouthAt:ht,lickK:vt,onHead:Mt,earTop:ut}}var{SS:ws,clamp:by,ball:Af,puffField:Sy,fleeceField:wy,tube:Ef,pidAttr:Ty}=kn,Ea=new C(1,0,0),Ay=new C(0,1,0),Ey=(i,t,e)=>i+(t-i)*e;function Ia(i,t){return new wn(i.map(n=>new C(n[0],n[1],n[2]))).getSpacedPoints(t-1)}function If(i){let{kit:t,root:e,pelvisG:n,L:s,Z:r,col:o,M:a,sdfMesh:c}=i,h=t.seg,u=s.colors,f=s.coat,d=r.cat,l=t.group(n,...r.TAIL_PIVOT,"tail");l.userData.pid=gn.tail,l.rotation.order="YXZ";let p=u.tailTip?new bt(u.tailTip):null,x=s.tail,g=f==="fluffy"||f==="long",m={tailG:l,kind:x,dyn:null,kit:t,root:e,pelvisG:n,Z:r,cat:d,hz:x==="plume"?1:x==="curl"?1.1:x==="stub"?1.4:x==="straight"?1:.5,amp:x==="straight"?.5:.28},v=_=>a.stripes?1-ws(Math.abs(_/.15%1-.5),.16,.24):0,w=(_,P)=>(M,T,b)=>{b.copy(o.tail),P&&a.stripes&&b.lerp(a.stripes,v(M)*(1-ws(M,.86,.9))*ws(M,.08,.12)),p&&b.lerp(p,ws(M,_,_+.08))};if(x==="plume")if(f==="curly"){t.add(l,Ef([[0,-.03,.03],[0,.08,-.03],[0,.17,-.05]],10,8,()=>.036,w(2,!1)),t.paint);let _=wy(!1),P=p||o.tail;t.add(l,Af(h(32),h(24),(M,T,b)=>_(M,T,b).r,(M,T,b,S)=>S.copy(P).multiplyScalar(_(M,T,b).v)),t.paint,0,.25,-.05,.118,.118,.118),m.pom=!0}else{let _=c(r.tailPuff,r.tailSmooth,[-.26,.38+r.UP0,-.64],[.26,.92+r.UP0,-.1],cr.tail,p?(P,M,T,b,S,y,A)=>A.copy(o.tail).lerp(p,ws(M-r.UP0,.66,.76)):(P,M,T,b,S,y,A)=>A.copy(o.tail));_.translate(-r.TAIL_PIVOT0[0],-r.TAIL_PIVOT0[1],-r.TAIL_PIVOT0[2]),t.add(l,_,t.paint).name="plume"}else if(x==="curl"){let _=[[0,-.04,.05],[0,0,0],[-.08,.12,-.1],[-.065,.27,-.14],[.044,.35,-.13],[.17,.32,-.11],[.21,.22,-.11],[.16,.17,-.14],[.12,.19,-.156]],P=f==="fluffy"?1.3:f==="long"?1.2:1;t.add(l,Ef(_,h(46),h(14),M=>P*(.062+.05*Math.pow(Math.sin(Math.PI*M),.55)-.06*ws(M,.79,1)),w(.8,!1)),t.paint).name="curl"}else if(x==="stub"){let _=g?Sy(12,4.4):null;t.add(l,Af(h(20),h(16),_?(P,M,T)=>1+.2*(_(P,M,T)-.8):null,(P,M,T,b)=>b.copy(p||o.tail)),t.paint,0,.03,-.02,.075,.07,.075).name="stub"}else{let _=x==="straight",P=x==="fluffy",M=_?6:8,T=_?[[0,0,0],[0,.08,-.12],[0,.2,-.2],[0,.33,-.24]]:[[0,0,0],[0,.02,-.15],[0,.12,-.27],[0,.3,-.31],[0,.45,-.25],[0,.5,-.17]],b=_?[[0,0,0],[0,.13,-.05],[0,.27,-.07],[0,.4,-.06]]:[[0,0,0],[0,.15,-.07],[0,.32,-.09],[0,.48,-.09],[0,.62,-.06],[0,.68,.01]],S=_?[[0,0,0],[0,0,-.13],[0,-.01,-.27],[0,-.02,-.4]]:[[0,0,0],[0,0,-.17],[0,-.01,-.34],[0,-.02,-.5],[0,-.02,-.66]],y=_?[[0,0,0],[.1,.08,-.07],[.24,.055,-.05],[.36,.085,.05]]:[[0,0,0],[.14,.075,-.1],[.31,.06,0],[.4,.06,.17],[.41,.1,.33],[.37,.26,.4]],A=_?[[0,0,0],[.05,.12,-.1],[.15,.055,-.19],[.28,.055,-.2]]:[[0,0,0],[.09,.11,-.12],[.25,.055,-.15],[.39,.055,-.02],[.43,.055,.17],[.39,.07,.33]],I=_?g?.068:.052:P?.085:.044,D=_?L=>I*(1-.55*ws(L,.3,1))*(L>.94?Math.sqrt(Math.max(.04,1-((L-.94)/.06)**2)):1):L=>I*(P?1+.25*Math.sin(Math.PI*L):1)*(L>.9?Math.sqrt(Math.max(.03,1-((L-.9)/.1)**2)):1);m.dyn={N:M,dog:_,fat:P,rows:h(_?22:40),radial:h(_?12:14),radius:D,paint:w(_?.78:.82,!_),S:Ia(T,M),U:Ia(b,M),K:Ia(S,M),Ts:y,Ls:A}}return m}function Pf(i,t,e){let n=i.dyn;if(!n)return;let{rows:s,radial:r,N:o}=n,a=(s+1)*r,c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),f=[],d=new bt;n.rad=new Float32Array(s+1);for(let g=0;g<=s;g++){let m=g/s;n.rad[g]=n.radius(m);for(let v=0;v<r;v++)if(n.paint(m,v/r,d),d.toArray(u,(g*r+v)*3),g){let w=(g-1)*r+v,_=(g-1)*r+(v+1)%r,P=w+r,M=_+r;f.push(w,_,P,P,_,M)}}n.rad[s]=.001;let l=new Ae;l.setAttribute("position",new Ie(c,3)),l.setAttribute("normal",new Ie(h,3)),l.setAttribute("color",new Ie(u,3)),l.setIndex(f),Ty(l,gn.tail);let p=i.kit.add(i.root,l,i.kit.paint);p.name="tail-tube",p.frustumCulled=!1,p.userData.pid=gn.tail,n.mesh=p,n.geo=l;let x=(g,m)=>Ia(g.map((v,w)=>w?[m.x+v[0],v[1],m.z+v[2]]:[m.x,m.y,m.z]),o);n.T=x(n.Ts,t),n.Lz=x(n.Ls,e),n.B=Array.from({length:o},()=>new C),n.C=Array.from({length:o},()=>new C),n.P=Array.from({length:s+1},()=>new C)}var Cf=new C,to=new C,Eh=new C,lr=new C,ji=new C,ui=new C,Ca=new C,Ch=new Te,Ra=new Te,Rf=new Te,Rh=new C;function Cy(i,t,e){let n=i.length,s=Math.min(n-2,Math.floor(t)),r=t-s,o=i[Math.max(0,s-1)],a=i[s],c=i[s+1],h=i[Math.min(n-1,s+2)],u=r*r,f=u*r,d=-.5*f+u-.5*r,l=1.5*f-2.5*u+1,p=-1.5*f+2*u+.5*r,x=.5*f-.5*u;return e.set(d*o.x+l*a.x+p*c.x+x*h.x,d*o.y+l*a.y+p*c.y+x*h.y,d*o.z+l*a.z+p*c.z+x*h.z)}function Df(i,t){let e=i.tailG,n=i.kind,{thP:s,sit:r,lie:o,wAir:a,bounce:c,sad:h,bow:u,tailUp:f,tailBack:d,wave:l,calm:p,tt:x}=t,g=f*(1-r),m=p?0:.06*f*Math.sin(x*40);if(n==="plume"){e.rotation.set(s*.8+.25*o-.2*a+c*1.2-.35*h-.12*u-.32*g-1.25*d,(l*.3*(1-f)+.5*r)*(1-.6*g),(l*.3*(1-f)-(.95-.22*f)*r-.3*o)*(1-.6*g)*(1-.5*d)+m),e.scale.setScalar(1+.22*f);return}if(n==="curl"){e.rotation.set(s*.85+.2*o-.15*a+c*.9-.4*h-.1*u-.15*g-1.1*d,(l*.22*(1-f)+.45*r)*(1-.5*g),(l*.34*(1-f)-.55*r-.25*o)*(1-.5*d)+m),e.scale.setScalar(1+.1*f);return}if(n==="stub"){e.rotation.set(s*.6+c*.8-.25*h-.3*g,l*.55*(1-f),l*.25*(1-f)+m),e.scale.setScalar(1+.15*f);return}let v=i.dyn;if(!v||!v.mesh)return;let w=Math.max(d,t.roll||0),_=v.N,P=i.pelvisG,M=r,T=o*(1-w),b=w*(1-r),S=g*(1-T)*(1-b),y=Math.max(0,1-M-T-b),A=by(M+T,0,1);Rh.set(i.Z.TAIL_PIVOT[0],i.Z.TAIL_PIVOT[1],i.Z.TAIL_PIVOT[2]);for(let Q=0;Q<_;Q++)Cf.copy(v.S[Q]).lerp(v.U[Q],S),to.copy(Cf).multiplyScalar(y).addScaledVector(v.K[Q],b).multiplyScalar(1/Math.max(1e-6,y+b)),to.add(Rh).applyQuaternion(P.quaternion).add(P.position),v.B[Q].copy(to).multiplyScalar(y+b).addScaledVector(v.T[Q],M).addScaledVector(v.Lz[Q],T).multiplyScalar(1/Math.max(1e-6,y+b+M+T));to.copy(Rh).applyQuaternion(P.quaternion).add(P.position).sub(v.B[0]);for(let Q=0;Q<_;Q++)v.B[Q].addScaledVector(to,1-Q/(_-1)*A);let I=t.amp,D=v.dog?.55:.85,L=1-A;v.C[0].copy(v.B[0]),Ch.identity();for(let Q=0;Q<_-1;Q++){Eh.subVectors(v.B[Q+1],v.B[Q]),lr.crossVectors(Eh,Ea);let pt=lr.length();pt>1e-5?lr.multiplyScalar(1/pt):lr.set(0,0,0),lr.multiplyScalar(L).addScaledVector(Ay,A).normalize();let It=v.dog?Q===0?1:.32:.42,et=Q/(_-2),tt=I*It*Ey(1,.25+.9*et,A)*Math.sin(t.phase-Q*D)+(Q===0?m*2:0);Ra.setFromAxisAngle(lr,tt),Q===0?Ra.premultiply(Rf.setFromAxisAngle(Ea,L*(c*1.2-.5*h-.25*a-.12*u))):Q<3&&Ra.premultiply(Rf.setFromAxisAngle(Ea,L*(-.12*h+c*.3))),Ch.multiply(Ra),v.C[Q+1].copy(Eh).applyQuaternion(Ch).add(v.C[Q])}for(let Q=1;Q<_;Q++){let pt=v.rad[Math.round(Q/(_-1)*v.rows)]+.004;v.C[Q].y<pt&&(v.C[Q].y=pt)}let q=v.rows,k=v.radial,$=v.P,K=v.geo.attributes.position.array,at=v.geo.attributes.normal.array;for(let Q=0;Q<=q;Q++)Cy(v.C,Q/q*(_-1),$[Q]);for(let Q=0;Q<=q;Q++){ji.subVectors($[Math.min(q,Q+1)],$[Math.max(0,Q-1)]).normalize(),Q===0?(ui.copy(Ea).addScaledVector(ji,-ji.x),ui.lengthSq()<1e-4&&ui.set(0,1,0).addScaledVector(ji,-ji.y),ui.normalize()):ui.addScaledVector(ji,-ui.dot(ji)).normalize(),Ca.crossVectors(ji,ui);let pt=v.rad[Q],It=Q*k*3;for(let et=0;et<k;et++){let tt=et/k*Math.PI*2,lt=Math.cos(tt),Mt=Math.sin(tt),gt=ui.x*lt+Ca.x*Mt,zt=ui.y*lt+Ca.y*Mt,Nt=ui.z*lt+Ca.z*Mt;K[It+et*3]=$[Q].x+gt*pt,K[It+et*3+1]=$[Q].y+zt*pt,K[It+et*3+2]=$[Q].z+Nt*pt,at[It+et*3]=gt,at[It+et*3+1]=zt,at[It+et*3+2]=Nt}}v.geo.attributes.position.needsUpdate=!0,v.geo.attributes.normal.needsUpdate=!0}var{SS:ae,clamp:ts,clamp01:Ne,rgb:Ry,mixHex:Ih,lumHex:Ff,lightenHex:Lf,INK:Iy,sphereDots:Py,stroke:Uf,bake:Dy,stampPids:Fy,pidAttr:Ly,flattenFace:Uy}=kn;var Dh=$d,Fh=Qd,Lh=jd,jn=i=>new C(i[0],i[1],i[2]),eo=new C,Ny=new C,Lv=new Te,di=new C(1,0,0),Pa=new C(0,1,0);function Ua(i,t,e,n,s,r,o){let a=of(i,e,n,s);if(af(a.pos,i,s*.3,1),o!=null)for(let c=1;c<a.pos.length;c+=3)a.pos[c]<o&&(a.pos[c]=o);return cf(a,t,s*.6,r)}function Ph(i,t,e,n,s,r={}){let o=[],a=[],c=[],h=new bt,u=t+(s?0:1),f=r.loop?i:i+1;for(let l=0;l<f;l++)for(let p=0;p<u;p++)e(l/i,p/t).toArray(o,o.length),n(l/i,p/t,h),c.push(h.r,h.g,h.b);for(let l=0;l<i;l++)for(let p=0;p<(s?u:u-1);p++)a.push([l*u+p,(l+1)%f*u+p,l*u+(p+1)%u,(l+1)%f*u+(p+1)%u,l,p]);let d=new Ae;if(d.setAttribute("position",new ne(o,3)),d.setAttribute("color",new ne(c,3)),d.setIndex(a.flatMap(([l,p,x,g])=>[l,p,x,x,p,g])),d.computeVertexNormals(),r.hard){let l=d.attributes.normal.array,p=[],x=[],g=[],m=[];a.forEach(([v,w,_,P,M,T],b)=>{n((M+.5)/i,(T+.5)/t,h);for(let S of[v,w,_,P])p.push(o[S*3],o[S*3+1],o[S*3+2]),x.push(l[S*3],l[S*3+1],l[S*3+2]),g.push(h.r,h.g,h.b);m.push(b*4,b*4+1,b*4+2,b*4+2,b*4+1,b*4+3)}),d.dispose(),d=new Ae,d.setAttribute("position",new ne(p,3)),d.setAttribute("normal",new ne(x,3)),d.setAttribute("color",new ne(g,3)),d.setIndex(m)}return d}function Uh(i,t){let e=t&&t.kind?{neck:t}:t||{},n=e.neck||null,s=Mf(i),r=s.colors,o=s.marks||{},a=nf(1),c=ot=>new bt(ot),h=Mh(s),u=Sh(s),{UP:f,HR:d,HEAD:l,BC:p,BR:x,S0:g,MID:m,HN_R:v,LEGS:w}=u,{RING:_,RU:P,ringPt:M,ringOut:T,ringTan:b}=u.WEAR,S=u.drapeD,y=new ye;y.name="uchinoko3d";let A=r.chest===r.body?Lf(r.body,Ff(r.body)>.7?0:.1):r.chest,I=r.face===r.main?Lf(r.main,Ff(r.main)>.7?0:.16):r.face,D=r.chest!==r.body?Ih(r.body,r.chest,.5):r.body,L=r.body!==r.main&&r.chest!==r.body&&r.paws!==r.body,q=L?r.main:r.body,k={main:c(r.main),body:c(r.body),face:c(r.face),chest:c(A),paws:c(r.paws),muzzle:c(I),ruff:c(D),tail:c(r.tail)},$={};for(let ot of["stripes","spots","patchL","patchR","brows","mask","saddle"])o[ot]&&($[ot]=c(o[ot]));let K=a.group(y,0,0,0,"chest"),at=a.group(y,0,0,0,"pelvis"),Q=a.group(y,0,0,0,"neck"),pt=w.map((ot,Lt)=>a.group(y,0,0,0,"paw"+Lt)),It=u.ruff==="none"?K:Q,et=Tf({kit:a,root:y,L:s,Z:u,col:k,hex:{chest:A,muzzle:I},M:$}),{head:tt,eyes:lt,ears:Mt,tongue:gt,mouthW:zt,mouthO:Nt,blush:Wt,brow:Qt}=et,ht=!n&&!!u.COL,vt=Ua(ht?u.manePuffBare:u.manePuff,ht?u.maneSmoothBare:u.maneSmooth,[-.52,.2+f,-.32],[.52,.8+f,.62],cr.mane,u.COL?(ot,Lt,Jt,wt,te,Zt,ee)=>{ee.copy(k.body).lerp(k.ruff,(u.ruff==="big"?0:.7)+(u.ruff==="big"?1:.3)*ae(Jt,-.05,.25)),u.maneV&&ee.multiplyScalar(u.maneV(ot,Lt,Jt))}:(ot,Lt,Jt,wt,te,Zt,ee)=>{ee.copy(L?k.main:k.body).lerp(k.chest,.9*ae(Zt,.45,.85)*(1-ae(Math.abs(ot),.11,.2)))}),U=a.add(Q,vt,a.skin);U.name="mane",U.userData.pid=gn.torso;let Bt=n&&n.kind==="scarf"?n.p||{}:null,ut=[];if(Bt){let ot=(Bt.tri||[Bt.c,Bt.c,Bt.c]).map(X=>new bt(X)),Lt=51,Jt=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],wt=new C,te=new C,Zt=Ph(Jt.length,Lt*3,(X,Et)=>{let[Ut,Ot]=Jt[Math.round(X*Jt.length)%Jt.length],Ht=Et*Math.PI*2,ie=(Ot?-.014:.011+.006*(1-Ut*Ut))-.1*Ut*_.hb;return M(Ht,te).addScaledVector(T(Ht,wt),ie).addScaledVector(P,Ut*_.hb).clone()},(X,Et,Ut)=>Ut.copy(ot[Math.floor(Et*Lt+1e-6)%3]),!0,{loop:!0,hard:!0}),ee=a.add(It,Zt,a.cloth);ee.name="band",ee.userData.pid=gn.band;let Qe=.52,re=M(Qe).addScaledVector(T(Qe),.034).addScaledVector(P,-.012),R=b(Qe),W=T(Qe),j=a.add(It,a.sphere,a.std(Bt.c||"#ffffff"),re.x,re.y,re.z,.052,.047,.04);j.quaternion.setFromRotationMatrix(new ue().makeBasis(R,P,W)),j.userData.pid=gn.knot;let J=[0,0,0,0,0];[[.25,.25,.085,gn.endA,.012],[-.32,.19,.078,gn.endB,0]].forEach(([X,Et,Ut,Ot,Ht],ie)=>{let qt=[],le=[],se=re.clone().addScaledVector(P,-.02).addScaledVector(W,.012),Se=new C(0,-1,0).addScaledVector(W,.5).addScaledVector(R,X).normalize();for(let he=0;he<=14;he++){he&&(se.addScaledVector(Se,Et/14),Se.lerp(eo.set(0,-1,0).addScaledVector(R,X*.35),.3).normalize());for(let ze=0;ze<4;ze++){let sn=S(se.x,se.y,se.z)-(.03+Ht);Ji(S,se.x,se.y,se.z,.008,J),sn<0&&se.addScaledVector(eo.set(J[0],J[1],J[2]),-sn)}Ji(S,se.x,se.y,se.z,.02,J),qt.push(se.clone()),le.push(new C(J[0],J[1],J[2]))}let Ve=a.group(It,re.x,re.y,re.z,"scarf-end"+ie),$t=he=>Ny.subVectors(qt[Math.min(14,he+1)],qt[Math.max(0,he-1)]).normalize(),Vt=he=>{let ze=$t(he).clone(),sn=new C().crossVectors(ze,le[he]).normalize(),rn=new C().crossVectors(sn,ze).normalize();return{t:ze,w:sn,n:rn}},Ye=qt.map((he,ze)=>Vt(ze)),ge=he=>Ut*(.6+.4*ae(he,0,.3))*.5,nn=Ph(14,8,(he,ze)=>{let sn=Math.round(he*14),rn=Math.round(ze*8)%8,Fn=rn>=4,Gn=Fn?(7-rn)/3:rn/3,ur=Ye[sn];return qt[sn].clone().sub(re).addScaledVector(ur.w,(Gn*2-1)*ge(he)).addScaledVector(ur.n,(Fn?-.006:.006)+.008*Math.sin(Gn*Math.PI)*(Fn?0:1))},(he,ze,sn)=>sn.copy(ot[[1,2,0][Math.floor(he*Et/.04)%3]]),!0,{hard:!0}),bn=a.add(Ve,nn,a.cloth);bn.userData.pid=Ot;let xn=a.plain(Bt.tri?Bt.tri[0]:Ih(Bt.c,"#2A1E2A",.3)),Ri=Ye[14];for(let he of[-.6,0,.6]){let ze=qt[14].clone().sub(re).addScaledVector(Ri.w,he*ge(1)),sn=ze.clone().addScaledVector(Ri.t,.034);Uf(a,Ve,[ze.toArray(),sn.toArray()],.008,xn).userData.pid=Ot}Ve.userData.pid=Ot,ut.push({g:Ve,ax:0,az:0,vx:0,vz:0,len:Et})})}let Tt=yf({kit:a,head:tt,neckG:It,HR:d,eyes:lt,sheet:Ph,ringPt:M,ringOut:T,ringTan:b,RU:P,RING:_,maneSmooth:S,hang:It===K},{head:e.head,face:e.face,neck:n&&n.kind!=="scarf"?n:null});if(Tt.hideEars&&s.ear!=="pointy"&&s.ear!=="big")for(let ot of Mt)ot.floppy||(ot.g.visible=!1);let At=If({kit:a,root:y,pelvisG:at,L:s,Z:u,col:k,M:$,sdfMesh:Ua}),Yt=At.tailG,Dt=a.plain(Ih(r.paws,Iy,.36));w.forEach((ot,Lt)=>{if(pt[Lt].userData.pid=gn.torso,!ot.hind)for(let Jt of[-1,1]){let wt=[.62,.3,-.02,-.3].map(te=>{let Zt=Jt*.34,ee=Math.sqrt(Math.max(0,1-Zt*Zt-te*te));return[ot.paw[0]+Zt*ot.pawR[0],ot.paw[1]+te*ot.pawR[1],ot.paw[2]+ee*ot.pawR[2]+.0015]});Uf(a,pt[Lt],wt,.0048,Dt)}}),Fy(y),Dy(y,new Set([y,K,Q,at,Yt,tt,zt,Nt,Wt,Qt,...pt,...lt,...lt.flatMap(ot=>Object.values(ot.userData.parts)),...Mt.map(ot=>ot.g),...ut.map(ot=>ot.g),...Tt.pivots]),new Set([gt])),Uy(tt,d);let F=u.ruff==="none"?[.5,.62]:[.36,.52],E=$.spots?Py(34,1.7).filter(ot=>ot[1]>-.4):[],Y=!!($.saddle||o.bodyPatch||$.stripes||$.spots),rt=h&&!Y||!L&&!Y&&r.paws===q&&!u.coatV&&(u.ruff==="big"||A===r.body),Z=[0,0,0],G=(ot,Lt,Jt,wt)=>((Lt-ot.j0[0])*(ot.j1[0]-ot.j0[0])+(Jt-ot.j0[1])*(ot.j1[1]-ot.j0[1])+(wt-ot.j0[2])*(ot.j1[2]-ot.j0[2]))/(ot.a*ot.a),it=(ot,Lt,Jt,wt)=>ot.hind||u.ruff==="big"?1:ae(G(ot,Lt,Jt,wt),.1,.6),st=(ot,Lt,Jt,wt)=>ae(G(ot,Lt,Jt,wt),-.08,.1),ft=(ot,Lt,Jt,wt,te,Zt,ee)=>{let Qe=1-ae(Math.abs(ot),.11,.2),re=Lt-f,R=Math.max(ae(-te,.45,.85)*ae(re,.1,.17)*Qe,ae(Zt,.45,.85)*(1-ae(re,F[0],F[1]))*ae(re,.16,.22)*Qe);if(rt){ee.copy(k.body).lerp(k.chest,.9*R);return}let W=u.coreD(ot,Lt,Jt),j=1,J=0;for(let $t=0;$t<4;$t++){let Vt=u.legD(w[$t],ot,Lt,Jt);Vt<j&&(j=Vt,J=$t)}let X=ae(W-j,-.035,.03),Et=J<2&&u.ruff!=="big"?(1-ae(j-W,.035,.08))*st(w[J],ot,Lt,Jt):0,Ut=(1-X)*(1-Et),Ot=(ot-p[0])/x[0],Ht=(Lt-p[1])/x[1],ie=(Jt-p[2])/x[2],ce=Math.sqrt(Ot*Ot+Ht*Ht+ie*ie)||1,qt=Ot/ce,le=Ht/ce,se=ie/ce;ee.copy(k.body);let Se=0,Ve=0;if(L||$.saddle){for(let $t of w)$t.hn&&(Se=Math.max(Se,1-ae($n(ot-$t.hn[0],Lt-$t.hn[1],Jt-$t.hn[2],v[0],v[1],v[2]),.02,.09)));X>0&&w[J].hind&&(u.legParts(w[J],ot,Lt,Jt,Z),Ve=X*(1-ae(Z[0]-Z[1],-.03,.03)))}if(L){let $t=se-.15,Vt=.07-($t<0?.58:.46)*$t*$t,Ye=ae(le-Vt,-.1,.1)*(1-ae(se,.45,.75)*(1-ae(Math.abs(qt),.3,.55)))*Ut;ee.lerp(k.main,1-Math.max(Ye,Se,Ve))}if($.saddle){let $t=Math.max(0,-se-.2),Vt=.25-.8*$t*$t;ee.lerp($.saddle,Math.max(ae(le-Vt,-.13,.13)*(1-ae(se,.62,.9))*Ut,Se,Ve))}if(o.bodyPatch){let $t=(Vt,Ye,ge,nn)=>{let bn=Math.cos(nn*Math.PI/180);return ae((qt*Vt+le*Ye+se*ge)/Math.hypot(Vt,Ye,ge),bn-.05,bn+.05)*Ut};$.patchR&&(ee.lerp($.patchR,$t(.8,.3,.1,36)),ee.lerp($.patchR,$t(-.45,.65,-.6,22))),$.patchL&&(ee.lerp($.patchL,$t(-.8,-.12,-.5,27)),ee.lerp($.patchL,$t(-.75,-.3,.45,18)))}if(ee.lerp(k.chest,.9*R*(1-Et)),$.stripes){let $t=ae(le,-.3,-.05)*(1-ae(se,.42,.62))*(1-ae(-se,.72,.9)*(1-ae(le,.35,.6))),Vt=se*3.1-.28*(1-le)*(1-le),Ye=1-ae(Math.abs((Vt%1+1)%1-.5),.16,.24),ge=(1-ae(Math.abs(qt),.07,.12))*ae(le,.8,.88)*(1-ae(se,.5,.7));if(ee.lerp($.stripes,Math.max(Ye*$t,ge)*Ut),!u.short&&X>0){let nn=w[J],bn=(nn.j0[1]-Lt)/(nn.j0[1]-Qi);ee.lerp($.stripes,Math.max(1-ae(Math.abs(bn-.6),.035,.06),1-ae(Math.abs(bn-.76),.035,.06))*X)}}if($.spots){let $t=0;for(let Vt of E){let Ye=1-(qt*Vt[0]+le*Vt[1]+se*Vt[2]);$t=Math.max($t,1-ae(Ye,.008,.016))}ee.lerp($.spots,$t*(1-ae(se,.5,.7))*Ut)}r.paws!==q&&X>0&&(u.legParts(w[J],ot,Lt,Jt,Z),ee.lerp(k.paws,X*ae(Z[1]-Z[2],-.02,.025))),u.coatV&&ee.multiplyScalar(1-(1-u.coatV(ot,Lt,Jt))*Ut)},yt=Ua(u.torsoPuff,u.torsoSmooth,[-.46,-.03,-.54+Math.min(0,u.zb)],[.46,.72+f,.46],cr.torso,ft,.0015),ct=yt.attributes.position.count,xt=yt.attributes.position.array,mt=new Uint16Array(ct*4),Ft=new Float32Array(ct*4),_t=16,Pt=new Float32Array(_t),Xt=[0,0,0],jt=[9,9,9,9];for(let ot=0;ot<ct;ot++){let Lt=xt[ot*3],Jt=xt[ot*3+1],wt=xt[ot*3+2];Pt.fill(0);let te=u.coreD(Lt,Jt,wt),Zt=0;for(let re=0;re<4;re++)jt[re]=Lt>0!=w[re].s>0&&Math.abs(Lt)>.1?9:(u.legParts(w[re],Lt,Jt,wt,Xt),mn(mn(Xt[0],Xt[1],.02),Xt[2],.03));if(w.forEach((re,R)=>{if(jt[R]>8)return;u.legParts(re,Lt,Jt,wt,Xt);let W=jt[R],j=1;for(let Ht=0;Ht<4;Ht++)Ht!==R&&(j*=ae(jt[Ht]-W,-.02,.02));let J=ae(te-W,-.035,.03)*j,X=0;J*=it(re,Lt,Jt,wt),re.hn&&(X=1-ae($n(Lt-re.hn[0],Jt-re.hn[1],wt-re.hn[2],v[0],v[1],v[2]),-.03,.05));let Et=ae(Xt[0]-Xt[1],-.03,.03),Ut=ae(Xt[1]-Xt[2],-.02,.025),Ot=2+R*3;Pt[Ot]=J*(1-Et),Pt[Ot+1]=J*Et*(1-Ut),Pt[Ot+2]=J*Et*Ut,Zt+=Pt[Ot]+Pt[Ot+1]+Pt[Ot+2],re.hn&&(Pt[12+R]=X*(1-J),Zt+=Pt[12+R])}),Zt>1){for(let re=2;re<_t;re++)Pt[re]/=Zt;Zt=1}let ee=1-ae(wt+u.back,-.17,.06);Pt[0]=(1-Zt)*(1-ee),Pt[1]=(1-Zt)*ee;let Qe=0;for(let re=0;re<4;re++){let R=0;for(let W=1;W<_t;W++)Pt[W]>Pt[R]&&(R=W);mt[ot*4+re]=R,Ft[ot*4+re]=Pt[R],Qe+=Pt[R],Pt[R]=-1}for(let re=0;re<4;re++)Ft[ot*4+re]=Math.max(0,Ft[ot*4+re])/Qe}yt.setAttribute("skinIndex",new Ie(mt,4)),yt.setAttribute("skinWeight",new Ie(Ft,4)),Ly(yt,gn.torso);let z=[],V=ot=>{let Lt=new Cr;return Lt.name=ot,y.add(Lt),z.push(Lt),Lt},B=V("b-chest"),O=V("b-pelvis"),N=w.map((ot,Lt)=>({L:ot,upper:V("b-up"+Lt),lower:V("b-low"+Lt),paw:V("b-paw"+Lt),j0:jn(ot.j0),j1:jn(ot.j1),j2:jn(ot.j2),dirU:jn(ot.j1).sub(jn(ot.j0)).normalize(),dirL:jn(ot.j2).sub(jn(ot.j1)).normalize(),pole:jn(ot.pole),home:jn(ot.j2)})),H=[V("b-hn2"),V("b-hn3")];y.updateMatrixWorld(!0);let nt=new $o(z),dt=new tr(yt,a.skin);dt.name="torso",dt.castShadow=!0,dt.receiveShadow=!1,dt.frustumCulled=!1,y.add(dt),dt.bind(nt,new ue);let St=[];for(let ot=0;ot<ct;ot++){let Lt=xt[ot*3],Jt=xt[ot*3+1],wt=xt[ot*3+2];wt<p[2]&&u.coreD(Lt,Jt,wt)<.015&&St.push(Lt,Jt,wt)}let Ct=.1,Gt=ot=>{let Lt=new Te().setFromAxisAngle(di,-ot),Jt=new Te().setFromAxisAngle(di,-(ot+Ct)),wt=m.clone().sub(g).applyQuaternion(Lt).add(g),te=9;for(let Zt=0;Zt<St.length;Zt+=3)eo.set(St[Zt],St[Zt+1],St[Zt+2]).sub(m).applyQuaternion(Jt).add(wt),eo.y<te&&(te=eo.y);return te},Kt=0,be=1.2;for(let ot=0;ot<22;ot++){let Lt=(Kt+be)/2;Gt(Lt)>.012?Kt=Lt:be=Lt}let _e=Kt,ve=.4,Be=Math.max(0,.012-Gt(_e+ve)),oe=w.map(ot=>{if(!ot.hind)return[ot.s*.09*u.kx,Qi,ot.foot[2]-.005];let Lt=new Te().setFromAxisAngle(di,-_e),Jt=new Te().setFromAxisAngle(di,-(_e+Ct)),wt=m.clone().sub(g).applyQuaternion(Lt).add(g),te=jn(ot.j0).sub(m).applyQuaternion(Jt).add(wt);return u.reach(te.toArray(),[ot.s*(Math.abs(te.x)+.155*u.kleg),Qi,te.z+.17*u.kleg],u.lenH)});{let ot=new Te().setFromAxisAngle(di,-_e),Lt=new Te().setFromAxisAngle(di,-(_e+Ct)),Jt=m.clone().sub(g).applyQuaternion(ot).add(g);Pf(At,jn(u.TAIL_PIVOT).sub(m).applyQuaternion(Lt).add(Jt),new C(u.TAIL_PIVOT[0],u.TAIL_PIVOT[1]-u.lieDrop,u.TAIL_PIVOT[2]))}return sf(y,a.ink),y.userData.height=.33+f,y.userData.ink=a.ink,y.userData.flats=a.flats,y.userData.size={H:.33+f,BW:x[0],BH:x[1],BL:x[2],HR:d,headY:l[1],headZ:l[2],top:l[1]+d[1]+.2,fit:u.fit,mouth:et.mouthAt,topY:Math.max(.36,et.earTop-.11)},y.userData.rig3={Z:u,head:tt,eyes:lt,ears:Mt,tongue:gt,tongue0:gt.position.clone(),lickK:et.lickK,mouthAt:et.mouthAt,mouthW:zt,mouthO:Nt,blush:Wt,brow:Qt,chestG:K,pelvisG:at,neckG:Q,pawG:pt,tailG:Yt,tail:At,ends:ut,hang:Tt.hang,hangK:It===K?Vy:0,bChest:B,bPelvis:O,legRig:N,hnBones:H,skeleton:nt,skin:dt,sitC:_e,sitP:Ct,sitFoot:oe,begA:ve,begLift:Be,lieDrop:u.lieDrop,seed:Ry(r.main)[0]%17/10,st:null},Ba(y,0,0,{sit:0}),y}function Na(i){let t=i.userData.rig3;t&&t.skeleton&&t.skeleton.dispose(),Jd(i)}var hr=.58,By=[0,.5,.56,.06],qe=new C,Le=new C,Da=new C,ti=new C,ei=new C,no=new C,de=new C,Ci=new Te,Ts=new Te,Fa=new Te,La=new Te,io=new C,zy=new C,Oy=new C,ky=.5,Vy=.5,Oe=(i,t,e)=>i+(t-i)*e;function Gy(i){return{phi:0,v:0,dropF:0,dropH:0,legs:i.legRig.map(t=>({p:t.home.clone(),sw:null,cyc:-1,lift:0,pitch:0})),bounce:0,bounceV:0,lastBy:0,wagT:0}}function Hy(i,t,e,n,s,r,o){let a=Math.max(1,Math.ceil(o/.012)),c=o/a;for(let h=0;h<a;h++)i[e]+=(-s*s*(i[t]-n)-2*r*s*i[e])*c,i[t]+=i[e]*c}function Ba(i,t,e,n={}){let s=i.userData.rig3;if(!s)return;let r=s.Z,o=r.S0,a=r.MID,c=r.kleg,h=s.st||(s.st=Gy(s)),u=!!n.calm,f=u?0:t;e=ts(e||0,0,.1);let d=Ne(n.lie),l=Ne(n.sit)*(1-d),p=Ne(n.sleep),x=n.happy||0,g=Math.max(0,n.air||0),m=ae(g,.03,.14),v=Ne(n.crouch),w=Ne(n.land),_=(1-l)*(1-d),P=Ne(n.beg)*l,M=Ne(n.bow)*_*(1-m),T=Ne(n.headDrop)*(1-m),b=Ne(n.sad),S=Ne(n.wag),y=Ne(n.free),A=Ne(n.curl),I=Ne(n.pawUp),D=Ne(n.pawHigh),L=n.pawSide?1:0,q=Ne(n.scratch)*l,k=Ne(n.tailUp),$=Ne(n.tailBack),K=Ne(n.groom)*l,at=ts(n.wipe||0,0,1.2),Q=Ne(n.nib),pt=n.dx||0,It=n.dz||0,et=n.dth||0,tt=Math.cos(et),lt=Math.sin(et),Mt=e>0?pt/e:0,gt=e>0?It/e:0,zt=e>0?et/e:0,Nt=Math.hypot(Mt,gt),Wt=Nt+Math.abs(zt)*.2;h.v+=(Nt-h.v)*(1-Math.exp(-e*10));let Qt=_<.5||m>.5||y>.5,ht=Wt>.05&&!Qt,vt=ts(Wt/r.STRIDE,1.5,r.FMAX);ht&&(h.phi+=vt*e);let U=0;for(let N of h.legs)N.sw&&U++;let Bt=N=>{let H=N.x-pt,nt=N.z-It;N.x=H*tt-nt*lt,N.z=H*lt+nt*tt};h.legs.forEach((N,H)=>{let nt=s.legRig[H].home;N.sw?Bt(N.sw.from):Bt(N.p);let dt=h.phi+By[H],St=Math.floor(dt),Ct=dt-St;if(!N.sw){let Gt=Math.hypot(N.p.x-nt.x,N.p.z-nt.z);(ht?Ct>=hr&&N.cyc!==St||Gt>r.FAR:Gt>.02&&U===0)?(N.sw={t:0,dur:ht?Math.max(.1,(1-(Ct>=hr?Ct:hr))/vt):.15,from:N.p.clone(),lift:(ht?.034+.04*Ne(h.v/.8):.026)*r.LIFT},N.cyc=St,U++):(N.pitch=ht?.3*ae(Ct,hr-.1,hr):0,N.lift=0)}if(N.sw){let Gt=N.sw;Gt.t+=e/Gt.dur;let Kt=Ne(Gt.t),be=Kt*Kt*(3-2*Kt),_e=0,ve=0;if(ht){let Be=hr/(2*vt);_e=(Mt+zt*nt.z)*Be,ve=(gt-zt*nt.x)*Be;let oe=Math.hypot(_e,ve);oe>r.LEAD&&(_e*=r.LEAD/oe,ve*=r.LEAD/oe)}N.p.x=Gt.from.x+(nt.x+_e-Gt.from.x)*be,N.p.z=Gt.from.z+(nt.z+ve-Gt.from.z)*be,N.lift=Gt.lift*Math.pow(Math.sin(Math.PI*Math.pow(Kt,.85)),.9),N.pitch=.55*(1-Kt)*Math.sin(Math.PI*Math.pow(Kt,.6))+.3*(1-ae(Kt,0,.25))-.2*ae(Kt,.5,.85)*(1-ae(Kt,.88,1)),Gt.t>=1&&(N.sw=null,N.lift=0,N.pitch=0)}});let ut=ae(h.v,.04,.35)*_*(1-m),Tt=h.phi*Math.PI*2,At=u?0:Math.sin(f*(p>.5?1.5:2.3)),Yt=s.sitC*l+s.begA*P,Dt=(s.sitC+s.sitP)*l+s.begA*P,F=Math.cos(Tt-.44*Math.PI*2),E=ut*(.012+.014*(1+Math.cos(2*Tt-1.04*Math.PI)))*c,Y=-s.lieDrop*d+g-.05*v-.05*Math.sin(Math.PI*w)+.003*At*(1-m)-E+s.begLift*P-r.bowDrop*M-.035*T*_;Ci.setFromAxisAngle(di,-Yt-.04*v+.05*m+.46*M+.1*T*_).premultiply(Fa.setFromAxisAngle(Pa,.03*ut*F)),Ts.setFromAxisAngle(di,-Dt+.06*v-.08*m+.12*M).premultiply(Fa.setFromAxisAngle(Pa,-.075*ut*F)),ei.copy(o),ei.x+=.006*ut*Math.sin(Tt-.3),ei.y+=Y,ei.z+=-.012*l,no.copy(a).sub(o).applyQuaternion(Ci).add(ei);let rt=0,Z=0;Qt||s.legRig.forEach((N,H)=>{let nt=h.legs[H];if(nt.sw)return;let dt=!N.L.hind,St=(N.L.a+N.L.b)*.985;dt?qe.copy(N.j0).sub(o).applyQuaternion(Ci).add(ei):qe.copy(N.j0).sub(a).applyQuaternion(Ts).add(no);let Ct=(qe.x-nt.p.x)**2+(qe.z-nt.p.z)**2,Gt=qe.y-(Qi+Math.sqrt(Math.max(0,St*St-Ct)));dt?rt=Math.max(rt,Gt):Z=Math.max(Z,Gt)});let G=1-Math.exp(-e*28);h.dropF+=(Math.min(.06,rt)-h.dropF)*G,h.dropH+=(Math.min(.06,Z)-h.dropH)*G,ei.y-=h.dropF,no.y-=h.dropH,s.bChest.quaternion.copy(Ci),s.bChest.position.copy(ei).sub(de.copy(o).applyQuaternion(Ci)),s.bPelvis.quaternion.copy(Ts),s.bPelvis.position.copy(no).sub(de.copy(a).applyQuaternion(Ts)),s.chestG.position.copy(s.bChest.position),s.chestG.quaternion.copy(Ci),s.pelvisG.position.copy(s.bPelvis.position),s.pelvisG.quaternion.copy(Ts);let it=s.head,st=.13*p;La.setFromAxisAngle(di,-ky*Yt-.04*v+.05*m+.2*M+.3*T).premultiply(Fa.setFromAxisAngle(Pa,.03*ut*F)),io.copy(r.RC).sub(o).applyQuaternion(Ci).add(ei),io.y-=.07*p+.07*T,io.z+=.02*p+.03*T,s.neckG.quaternion.copy(La),s.neckG.position.copy(io).sub(de.copy(r.RC).applyQuaternion(La)),de.copy(r.HEAD_RC).applyQuaternion(La).add(io);let ft=Ne(n.chew),yt=Math.sin(f*19);it.position.set(de.x*.5,de.y-(st-.07*p)+.004*At-.15*T+.008*ft*yt,de.z+.03*p+.07*T),n.headOff&&(it.position.x+=n.headOff[0],it.position.y+=n.headOff[1],it.position.z+=n.headOff[2]),it.rotation.set((n.pitch||0)+.028*ut*Math.sin(Tt*2+.6)+.1*p+.05*v-.06*m+.62*T+.1*b+.03*ft*yt+(ut>.1?0:.012*Math.sin(f*1.65)),n.yaw||0,(n.roll||0)+(ut>.1||p>.1?0:.03*Math.sin(f*1.34))),K>0&&(it.position.y-=r.groomDip*K,it.rotation.x+=r.groomNod*K),s.legRig.forEach((N,H)=>{let nt=h.legs[H],dt=N.L,St=!dt.hind;St?qe.copy(N.j0).sub(o).applyQuaternion(Ci).add(ei):qe.copy(N.j0).sub(a).applyQuaternion(Ts).add(no);let Ct=nt.pitch;if(Le.set(nt.p.x,Qi+nt.lift+Math.max(0,.1*Math.sin(nt.pitch)),nt.p.z),ti.copy(N.pole),l>0){let oe=s.sitFoot[H];Le.x=Oe(Le.x,oe[0],l),Le.z=Oe(Le.z,oe[2],l),Le.y=Oe(Le.y,oe[1],l)+.03*Math.sin(Math.PI*l),St||ti.lerp(de.set(dt.s*.6,.7,.2),l)}if(d>0){let oe=r.LIE_FOOT[H];Le.x=Oe(Le.x,oe[0],d),Le.z=Oe(Le.z,oe[2],d),Le.y=Oe(Le.y,oe[1],d),St?ti.lerp(de.set(dt.s*.3,.9,.3),d):ti.lerp(de.set(dt.s*.9,.35,0),d)}if(St&&P>0&&(de.set(dt.s*r.BEG_PAW[0],r.BEG_PAW[1]+r.UP,r.BEG_PAW[2]).sub(o).applyQuaternion(Ci).add(ei),de.y+=.03*Math.sin(f*9+(dt.s>0?0:Math.PI))*ts(n.paw||0,0,3),Le.lerp(de,P),Ct=Oe(Ct,1.05,P),ti.lerp(de.set(dt.s*r.BEG_POLE[0],r.BEG_POLE[1],r.BEG_POLE[2]),P)),St&&M>0&&(Le.z+=.15*c*M,Le.x+=dt.s*.02*M),y>0){let oe=A*Ne(n.paw)*Math.sin(f*7+(dt.s>0?0:Math.PI)+(St?0:1.3));St?de.set(qe.x+dt.s*.03*A,qe.y-Oe(.33,.2,A)*c+.03*oe,qe.z+Oe(.07,.14,A)*c+.025*oe):de.set(qe.x+dt.s*.09*A,qe.y-Oe(.35,.21,A)*c+.015*oe,qe.z+Oe(-.06,.1,A)*c+.01*oe),Le.lerp(de,y),Ct=Oe(Ct,Oe(.3,.95,A),y),St?ti.lerp(de.set(dt.s*.2,-.2,1),y):ti.lerp(de.set(dt.s*.3,.1,-1),y)}let Gt=1;if(!St&&dt.s>0&&q>0){let oe=u?0:Math.sin(f*30);Gt=1+r.scrBig*q,de.set(r.scrAt[0],r.scrAt[1]+.05*oe,r.scrAt[2]+.03*Math.cos(f*30)),Le.lerp(de,q),Ct=Oe(Ct,-.5,q),ti.lerp(de.set(.6,-.3,-.6),q)}m>0&&(de.copy(qe),de.y-=(St?.25:.24)*c,de.z+=(St?.11:-.12)*c,Le.lerp(de,m),Ct=Oe(Ct,St?.5:.65,m)),St&&H===L&&I>0&&(de.set(qe.x+dt.s*Oe(.07,.2,D)*c,qe.y+Oe(-.02,.25,D)*c,qe.z+Oe(.33,.14,D)*c),Le.lerp(de,I),Ct=Oe(Ct,Oe(.15,-1.1,D),I),ti.lerp(de.set(dt.s*.5,-.8,.3),I));let Kt=1,be=N.dirU,_e=N.dirL,ve=1,Be=1;if(St&&H===0&&K>0){let oe=r.HR,ot=s.mouthAt,Lt=Math.min(1,at),Jt=Oe(.03,.11,Lt)+.02*Math.max(0,at-1),wt=Oe(ot[1]-.035,-.01,Lt)+.05*Math.max(0,at-1),te=oe[2]*Math.sqrt(Math.max(.05,1-(Jt/oe[0])**2-(wt/oe[1])**2));de.set(Jt,wt+.02*Q,Oe(ot[2]+.03,te+.045,Lt)+.03*Math.sin(Math.PI*Lt)).applyQuaternion(it.quaternion).add(it.position),Le.lerp(de,K),Ct=Oe(Ct,-1.4+it.rotation.x,K),ti.lerp(de.set(.7,-.6,.25),K),Kt=ts(qe.distanceTo(Le)/((dt.a+dt.b)*.94),1,2.2),Kt>1&&(be=zy.set(N.dirU.x,N.dirU.y*Kt,N.dirU.z),ve=be.length(),be.multiplyScalar(1/ve),_e=Oy.set(N.dirL.x,N.dirL.y*Kt,N.dirL.z),Be=_e.length(),_e.multiplyScalar(1/Be))}if(de.copy(Le),bh(qe,Le,dt.a*Gt*ve,dt.b*Gt*Be,ti,Da),nt.err=de.distanceTo(Le),N.upper.scale.set(Gt,Gt*Kt,Gt),N.lower.scale.set(Gt,Gt*Kt,Gt),N.paw.scale.setScalar(Gt),N.upper.quaternion.setFromUnitVectors(be,de.subVectors(Da,qe).normalize()),de.copy(N.j0).multiplyScalar(Gt),de.y*=Kt,N.upper.position.copy(qe).sub(de.applyQuaternion(N.upper.quaternion)),!St){let oe=s.hnBones[H-2],ot=1+.36*l;oe.quaternion.copy(Ts).slerp(N.upper.quaternion,.35),oe.scale.setScalar(ot),oe.position.copy(qe).sub(de.copy(N.j0).multiplyScalar(ot).applyQuaternion(oe.quaternion)),oe.position.x+=dt.s*.07*r.kx*l}N.lower.quaternion.setFromUnitVectors(_e,de.subVectors(Le,Da).normalize()),de.copy(N.j1).multiplyScalar(Gt),de.y*=Kt,N.lower.position.copy(Da).sub(de.applyQuaternion(N.lower.quaternion)),N.paw.quaternion.setFromAxisAngle(di,Ct),!St&&l>0&&N.paw.quaternion.premultiply(Fa.setFromAxisAngle(Pa,dt.s*.32*l)),N.paw.position.copy(Le).sub(de.copy(N.j2).multiplyScalar(Gt).applyQuaternion(N.paw.quaternion)),s.pawG[H].position.copy(N.paw.position),s.pawG[H].quaternion.copy(N.paw.quaternion),s.pawG[H].scale.setScalar(Gt)});let ct=Y-h.dropF,xt=e>0?ts((ct-h.lastBy)/e,-3,3):0;h.lastBy=ct,Hy(h,"bounce","bounceV",u?0:-xt*.05,16,.32,e);let mt=s.tail,Ft=x>.3||S>.3,_t=Ne(n.tailSway),Pt=(Ft?7.4:ut>.5?6:3.4)*mt.hz;h.wagT+=e*(_t>0?Oe(Pt,Math.max(Pt,2.6),_t):Pt)*(u?0:1);let Xt=(1-.9*p)*(1-.7*b),jt=_t>0?Math.sin(h.wagT)*Math.max((Ft?1:.55)*Xt,_t):Math.sin(h.wagT)*(Ft?1:.55)*(1-.9*p)*(1-.7*b);Df(mt,{thP:Dt,sit:l,lie:d,wAir:m,bounce:h.bounce,sad:b,bow:M,tailUp:k,tailBack:$,roll:Ne(n.rolled),wave:jt,calm:u,tt:f,phase:h.wagT,amp:Math.max(mt.amp*(Ft?1:.55)*Xt,.5*_t)*(1-k)}),s.ears.forEach((N,H)=>{let nt=H?1:-1,dt=n.ear?Math.sin(n.ear*Math.PI*5)*.24*(1-n.ear):0;if(N.floppy){let St=ts(h.bounce*2.6+ut*.05*(1+Math.sin(Tt*2+H*1.3))+.3*m,-.02,.7);N.g.rotation.set(N.rx+ut*.07*Math.sin(Tt*2+.5+H)-.05*b,N.ry,N.rz+nt*St+(H===0?dt*.5:0)+nt*.012*(1+Math.sin(f*1.1+H)))}else N.g.rotation.set(N.rx-h.bounce*2.2-.22*b,N.ry,N.rz+(H===0?dt:0)-nt*(x>.5?.07:0)-nt*.3*b+nt*.02*Math.sin(f*1.1+H))});let z=s.hangK*Yt;s.ends.forEach((N,H)=>{let nt=ts(h.bounce*3.2+ut*.05*Math.sin(Tt*2+H)+.5*m,-.03,.9);N.g.rotation.set(-nt*.8+z,0,nt*.5+ut*.04*Math.sin(Tt+H*1.3))});for(let N of s.hang)N.rotation.x=z;let V=u?0:Math.max(0,1-Math.abs((f+s.seed)%4.3-3.6)/.11),B=p>.5||n.eyes==="closed"?"closed":x>.5||n.eyes==="happy"||n.eyes==="smile"?"happy":"open",O=p>.5?!1:ft>.5?yt>.1:(n.mouth||0)>.5||B==="happy"&&(x>.5||n.eyes==="happy");for(let N of s.eyes){let H=N.userData.parts;H.open.visible=B==="open",H.happy.visible=B==="happy",H.closed.visible=B==="closed",H.open.scale.y=1-.92*V}if(s.mouthW.visible=!O,s.mouthO.visible=O,s.blush.visible=B==="happy",s.brow&&(s.brow.visible=b>.5&&B==="open"),s.tongue){let N=Ne(n.lick),H=s.tongue,nt=s.tongue0,dt=s.lickK||1;if(H.visible=N>0&&N<1?!0:(!!n.pant&&B!=="closed"||!!n.tongue)&&!O,N>0&&N<1){let St=Math.pow(Math.sin(Math.PI*N),.6),Ct=Math.sin((N-.5)*Math.PI*1.15);H.position.set(nt.x+.055*Ct*St*dt,nt.y+.042*St*dt,nt.z+.03*St*dt),H.rotation.set(.45-.85*St,0,-.7*Ct*St)}else K>0&&n.tongue?(H.position.set(nt.x+.012,nt.y-.006-.016*(1-Q),nt.z+.014),H.rotation.set(.8,0,0)):(H.position.copy(nt),H.rotation.set(.45,0,0))}}function Nh(i,t,e,n){let s=i.userData.rig3.Z,r=s.BC[1]-s.lieDrop*e,o=Math.sin(t),a=Math.cos(t),c=(1-a)/2,h=r+(.06*o*o+.075*c*c)*e;return n.x=r*o,n.y=h-r*a,n.head[0]=.06*o*e,n.head[1]=-.5*c*e,n.head[2]=.2*c*e,n}var Wy={makeShape:Sh,sdfMesh:Ua,CELL:cr};var zf=i=>!!i&&typeof i=="object",za={bsit:1,bup:1,bdown:1},Nf={sit:1,down:1,sleep:1,side:1,beg:1,cheer:1,lean:1},Xy=[0,-.14,.42],Bf=.5,Oa=.62,qy=.6,Yy={sit:1.1,paw:1.6,down:1.5,spin:1,bigjump:.9,high:1.6,roll:1.3,bow:1.4,dance:1.8,bang:2.2,stretch:1.6,punch:1.5},Zy=-(Math.PI-.28),Ky=-1.66;function Of(i,t,e){let n={g:new js,m:null,S:1,u:2.5,v:2.5,yaw:0,want:0,move:null,pose:null,sit:1,lie:0,sleep:0,beg:0,bow:0,drop:0,sad:0,jump:-1,jumpDur:.62,jumpH:1,land:0,spin:0,spinning:!1,lookAt:0,pitch:0,roll:0,ear:0,earAt:5,bedY:0,mv:[0,0,0],tilt:-1,lean:0,leanTo:0,req:null,air:0,gest:null,gestT:0,trick:null,trickT:0,eatT:0,ball:null,shake:0,faceCam:0,first:!0,tint:null,wasBusy:!1,wasHappy:!1,rollA:0,free:0,curl:0,pawUp:0,pawHigh:0,scr:0,tailUp:0,tailBack:0,side:0,groom:0,wipe:0,ro:{x:0,y:0,head:[0,0,0]}};i.add(n.g);let s=new C,r=new C;n.mount=(d,l)=>{n.m&&(Na(n.m),n.g.remove(n.m),n.m=null),n.g.overrideMaterial=qr();let p=n.m=Uh(d,l),x=p.userData.size;n.S=hi/(x.fit||x.headY+x.HR[1]+.1),p.scale.setScalar(n.S),n.g.add(p),n.light()},n.light=()=>{if(!n.m)return;let d=Ki.day;Lh(n.m,Fh(new bt(d.hemi[0]),new bt(d.hemi[1]),d.hemi[2],new bt(d.sun[0]),d.sun[1],d.fill)),Dh(n.m,t.tint())};function o(d,l){let p=t.n;for(let x=0;x<2;x++){for(let g of t.obstacles){let m=g.r+Bf,v=d-g.u,w=l-g.v,_=Math.hypot(v,w);if(!(_>=m)){if(_<.35){let P=g.id==="bowl",M=P?g.u-e.cam.position.x:p/2-g.u,T=P?g.v-e.cam.position.z:p/2-g.v,b=Math.hypot(M,T)||1,S=P?1:1-_/.35;v=xe(v/(_||1),M/b,S),w=xe(w/(_||1),T/b,S),_=Math.hypot(v,w)||1}d=g.u+v/_*m,l=g.v+w/_*m}}d=Ue(d,Oa,p-Oa),l=Ue(l,Oa,p-Oa)}return[d,l]}function a(d,l){for(let p of t.obstacles){let x=p.r+Bf,g=d-p.u,m=l-p.v,v=Math.hypot(g,m);v<x&&v>.001&&(d=p.u+g/v*x,l=p.v+m/v*x)}return[d,l]}n.moveTo=(d,l,p)=>{let x=n.req&&Math.hypot(d-n.req[0],l-n.req[1])<.05;if(n.req=[d,l],x&&!n.first&&!(p>0))return;let[g,m]=o(d,l),v=Math.hypot(g-n.u,m-n.v);if(n.first||!(p>0)){n.first=!1,n.move=null,v>.02&&(n.u=g,n.v=m,n.m&&n.m.userData.rig3&&(n.m.userData.rig3.st=null));return}if(v<.02){n.move=null;return}let w=p/1e3,_=Math.abs(Yi(Math.atan2(g-n.u,m-n.v),n.yaw)),P=v<.3,M=P?0:Math.min(w*.35,_/7+(n.sit>.5||n.lie>.5?.18:0));n.move={fu:n.u,fv:n.v,tu:g,tv:m,t:0,dur:w,wait:M,small:P,turn:_}},n.event=(d,l)=>{d==="jump"?(c(.62,1),!n.move&&!za[n.pose]&&(n.faceCam=1)):d==="tilt"?(n.tilt=0,!n.move&&!za[n.pose]&&(n.faceCam=1)):d==="pounce"?c(.42,.45):d==="spin"?(c(1,.7),n.spinning=!0):d==="trick"?(n.trick=l,n.trickT=0,l==="bigjump"?c(.9,1.9):l==="spin"?(c(1,.7),n.spinning=!0):l==="high"&&c(.5,.5,.25),n.faceCam=1):d==="trickEnd"?n.trick===l&&(n.trick=null):d==="face"&&n.lie<.5&&(n.faceCam=1)};function c(d,l,p){n.jump=-(p||0)/d-1e-6,p||(n.jump=0),n.jumpDur=d,n.jumpH=l,n.jumpWait=p||0}n.setLean=d=>{n.leanTo=d==null?0:Ue(d,-1,1)};function h(d){let p=new Fr(.19,3),x=p.attributes.position,g=new Float32Array(x.count*3),m=new bt,v=new Fr(1,0),w=v.attributes.position,_=d?"#F497B0":"#FFFFFF",P=d?"#B5577A":"#2E2A33";for(let T=0;T<x.count;T++){s.fromBufferAttribute(x,T).normalize();let b=0;for(let S=0;S<w.count;S++){let y=s.dot(r.fromBufferAttribute(w,S).normalize());y>b&&(b=y)}m.set(d?Math.sin(s.y*16+s.x*5)>.55?P:_:b>.935?P:_),g[T*3]=m.r,g[T*3+1]=m.g,g[T*3+2]=m.b}v.dispose(),p.setAttribute("color",new Ie(g,3));let M=new Fe(p,new Wi({vertexColors:!0,roughness:.6}));return M.castShadow=!0,M.receiveShadow=!1,M}n.toy=(d,l,p,x)=>{let g=t.n;if(d==="add"){n.ball&&n.toy("remove");let m=h(!!x),v=e.yawFrom(n.u,n.v),w=Ue(n.u+Math.sin(v)*1.1,.3,g-.3),_=Ue(n.v+Math.cos(v)*1.1,.3,g-.3);i.add(m),m.position.set(w,2.4,_),n.ball={m,fx:w,fz:_,tx:w,tz:_,fy:2.4,t:0,dur:.55,out:-1,roll:0}}else if(d==="to"&&n.ball){let m=n.ball,v=e.yawFrom(l,p);m.fx=m.m.position.x,m.fz=m.m.position.z,m.fy=m.m.position.y,m.tx=Ue(l+Math.sin(v)*.66,.3,g-.3),m.tz=Ue(p+Math.cos(v)*.66,.3,g-.3),m.t=0,m.dur=.8}else d==="remove"&&n.ball&&n.ball.out<0&&(n.ball.out=0)};function u(d){let l=n.ball;if(!l)return!1;if(l.out>=0)return l.out+=d/.3,l.m.scale.setScalar(Math.max(.001,1-l.out)),l.out>=1&&(i.remove(l.m),l.m.geometry.dispose(),l.m.material.dispose(),n.ball=null),!0;if(l.t>=l.dur)return!1;l.t=Math.min(l.dur,l.t+d);let p=l.t/l.dur,x=1-Math.pow(1-p,2.4),g=xe(l.fx,l.tx,x),m=xe(l.fz,l.tz,x),v=Math.abs(Math.sin(p*Math.PI*2.5))*.75*(1-p)*(1-p),w=Math.hypot(g-l.m.position.x,m-l.m.position.z);return l.m.position.set(g,.19+xe(Math.max(0,l.fy-.19),0,Math.min(1,p*3))+v,m),w>1e-4&&Math.hypot(l.tx-l.fx,l.tz-l.fz)>.001&&l.m.rotateOnWorldAxis(s.set(l.tz-l.fz,0,-(l.tx-l.fx)).normalize(),w/.19),!0}n.update=(d,l,p,x)=>{let g=n.m;if(!g)return!1;let m=n.S,v=t.n,w=p.pose||"sit",_=!1,P=!1,M=n.u,T=n.v,b=n.yaw,S=!1;if(w!==n.pose){let wt=n.pose;n.pose=w,S=!0,za[w]?n.want=-Math.PI/2:Nf[w]&&(!wt||!Nf[wt])&&(n.faceCam=w==="sleep"?2:1)}n.gest!==(p.gest||null)&&(n.gest=p.gest||null,n.gestT=0,n.gest==="ear"&&(n.ear=.001)),n.gest&&(n.gestT+=d),n.trick&&(n.trickT+=d,n.trickT>(Yy[n.trick]||1.5)+.4&&(n.trick=null));let y=n.move;if(y){y.t+=d;let wt=li((y.t-y.wait)/Math.max(.05,y.dur-y.wait)),te=xe(wt,zr(wt),.65),Zt=a(xe(y.fu,y.tu,te),xe(y.fv,y.tv,te));n.u=Zt[0],n.v=Zt[1];let ee=y.tu-n.u,Qe=y.tv-n.v;!y.small&&Math.hypot(ee,Qe)>.1&&(n.want=Math.atan2(ee,Qe)),y.t>=y.dur&&(n.u=y.tu,n.v=y.tv,n.move=null),P=!y.small,_=!0}let A=t.obstacles[0],I=p.expr==="eat"&&A&&Math.hypot(n.u-A.u,n.v-A.v)<1.4,D=e.yawFrom(n.u,n.v),L=p.expr==="happy";L&&!n.wasHappy&&!p.busy&&(n.faceCam=n.faceCam||1),n.move||(I?n.want=Math.atan2(A.u-n.u,A.v-n.v):n.ball&&(w==="bow"||w==="stand")&&p.busy?n.want=Math.atan2(n.ball.tx-n.u,n.ball.tz-n.v):!za[w]&&(n.sleep<.5||n.faceCam===2)&&(p.busy&&!n.faceCam&&(!n.wasBusy||y||S||Math.abs(Yi(D,n.want))>.9)&&(n.faceCam=1),n.faceCam&&(n.want=D+(n.faceCam===2?Math.sin(l*7.3)>0?.5:-.5:0))),n.faceCam=0),n.wasBusy=!!p.busy,n.wasHappy=L;let q=Yi(n.want,n.yaw),k=!y||y.small,$=k&&Math.abs(q)>qy,K=k?3.8*($?1-.85*Math.max(n.sit,n.lie):1):Math.max(4.2,y.turn/Math.max(.12,y.wait)*1.25);n.yaw+=x?q:Ue(q*8,-K,K)*d,Math.abs(q)>.01&&(_=!0);{let wt=n.u-M,te=n.v-T,Zt=Math.cos(n.yaw),ee=Math.sin(n.yaw);n.mv[0]=(wt*Zt-te*ee)/m,n.mv[1]=(wt*ee+te*Zt)/m,n.mv[2]=n.yaw-b}let at=0,Q=0,pt=0,It=0,et=0,tt=null,lt=0,Mt=p.expr==="happy"?1:0,gt=p.wag?1:0,zt=p.expr==="eat"?1:0,Nt=p.expr==="sad"?1:0,Wt=0,Qt=null,ht=0,vt=0,U=0,Bt=0,ut=!0,Tt=0,At=null,Yt=0,Dt=0,F=0,E=0,Y=0,rt=0,Z=0,G=0,it=0,st=0,ft=0,yt=0,ct=0,xt=0,mt=0,Ft=0,_t=0;switch(w){case"sit":case"lean":at=1;break;case"down":Q=1;break;case"bdown":Q=1,ut=!1;break;case"sleep":Q=1,Bt=1;break;case"side":Q=1,Tt=Zy,Yt=1,Dt=1,lt=1,Z=1,Mt=1,gt=1,tt=.4,ut=!1;break;case"beg":at=1,pt=1,lt=1;break;case"cheer":at=1,pt=1,lt=2,Mt=1;break;case"bow":It=1,gt=1;break;case"bsit":at=1,ut=!1;break;case"bup":at=1,ut=!1,tt=-.4;break}(p.sleeping||p.expr==="sleep")&&(Bt=Q?1:Bt),I?(n.eatT+=d,at=0,pt=0,et=n.eatT%1.8<.95?1:0,_=!0):n.eatT=0;let Pt=n.gest,Xt=n.gestT,jt=wt=>Math.sin(Math.PI*li(Xt/wt));if(Pt==="look")U=Math.sin(Xt/1.8*Math.PI*2)*.6,ut=!1;else if(Pt==="yawn"){let wt=jt(1.6);Wt=wt>.35?1:0,Qt=wt>.5?"closed":null,tt=-.3*wt}else if(Pt==="shake")n.shake=jt(.8),Qt=n.shake>.3?"closed":null;else if(Pt==="scratch"){let wt=jt(1.7);Y=wt>.1?1:0,vt=-.32*wt,ct=.12*wt,U=.1*wt+.02*Math.sin(Xt*30)*wt,Qt=wt>.3?"smile":null,it=.06*wt,ut=!1}else if(Pt==="tailup")rt=1;else if(Pt==="pant")ht=1,gt=1;else if(Pt==="lick")ft=li(Xt/.9);else if(Pt==="stretch"){let wt=jt(1.9);It=wt>.25?1:0,Qt=wt>.45?"closed":null}else if(Pt==="sniff")et=jt(1.6)>.2?.9:0,U=.1*Math.sin(Xt*8),ut=!1;else if(Pt==="lookup")tt=-.45*jt(1.3),ut=!1;else if(Pt==="groom"){let wt=Xt/2.4,te=(Zt,ee)=>zr(li((wt-Zt)/(ee-Zt)));xt=te(0,.12)*(1-te(.88,1)),wt>.17&&wt<.47&&(Ft=.5-.5*Math.cos((wt-.17)/.1*Math.PI*2),yt=1),mt=wt<.5?0:wt<.56?te(.5,.56):wt<.66?1-.85*te(.56,.66):wt<.76?.15+.93*te(.66,.76):1.08*(1-te(.76,.88)),vt=-(.09*te(0,.12)*(1-te(.5,.6))+.16*te(.5,.6)*(1-te(.8,1))),Qt=n.groom>.3?"closed":null,ut=!1}else Pt==="sway"&&(_t=jt(2.4));Pt!=="shake"&&(n.shake=0);let z=n.trick,V=n.trickT;if(z){let wt=(Zt,ee)=>zr(li((V-Zt)/(ee-Zt))),te=(Zt,ee,Qe,re)=>wt(Zt,ee)*(1-wt(Qe,re));if(Mt=1,Tt=0,Yt=0,Z=0,z==="sit")at=1,Q=0,V>=.3&&V-d<.3&&(n.land=1);else if(z==="paw")at=1,Q=0,F=te(.05,.32,1.2,1.5);else if(z==="punch")at=1,Q=0,F=V<1.4?Math.abs(Math.sin(V/.35*Math.PI/2)):0,E=.4;else if(z==="down")Q=1,at=0;else if(z==="high")at=1,Q=0,F=te(.05,.38,1.12,1.45),E=1;else if(z==="roll"){let Zt=wt(.14,1.16),ee=Math.sin(Math.PI*Zt);Q=1,at=0,At=-2*Math.PI*Zt,Yt=Dt=ee>.2?1:0,G=.3*ee,lt=1,gt=1}else if(z==="bow")It=1,at=0,Q=0,et=.5*te(.3,.5,.9,1.1);else if(z==="stretch")It=1,at=0,Q=0,Qt="closed";else if(z==="dance"){let Zt=wt(0,.18)*(1-wt(1.44,1.62)),ee=Math.sin(V/.72*Math.PI*2);at=1,Q=0,pt=1,lt=2.6,it=-.175*ee*Zt,st=.05*Math.abs(ee)*Zt,vt=.09*ee*Zt,U=-.2*ee*Zt}else if(z==="bang"){let Zt=Math.pow(li((V-.33)/.42),2.4)*(1-wt(1.62,2.08));it=.14*Math.sin(Math.PI*li(V/.4))*(1-li((V-.3)/.12)),At=Ky*Zt,Q=Zt>.1?1:0,at=Q?0:1,Yt=Zt>.25?1:0,Dt=0,Zt>.5&&(Bt=1,Mt=0,Qt="closed",yt=1),V>=.75&&V-d<.75&&(n.land=1)}else(z==="bigjump"||z==="spin")&&(at=0,Q=0);_=!0}let B=n.jump>=0||n.jumpWait>0;(P||B&&!z)&&(at=0,Q=0,pt=0,It=B?0:It),Math.abs(q)>.3&&!P&&z!=="roll"&&z!=="bang"&&((n.sit<.5||$)&&(at=0),(n.lie<.5||$)&&(Q=0),pt=0),At==null&&Tt!==0&&!(Q===1&&n.lie>.55)&&(Tt=0,Yt=0,Dt=0,Z=0);let N=At==null&&Tt===0&&Math.abs(n.rollA)>.35;N&&(Q=1,at=0,pt=0,It=0);let H=x?1:Kn(d,5),nt=x?1:Kn(d,7),dt=n.sit+n.lie+n.beg+n.bow+n.drop;n.sit=xe(n.sit,at,H),n.lie=xe(n.lie,Q,nt),n.sleep=xe(n.sleep,Bt,nt),n.beg=xe(n.beg,pt,nt),n.bow=xe(n.bow,It,nt),n.drop=xe(n.drop,et,nt),n.sad=xe(n.sad,Nt,H),Math.abs(n.sit+n.lie+n.beg+n.bow+n.drop-dt)>2e-4&&(_=!0);{let wt=x?1:Kn(d,12),te=n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side;At!=null?n.rollA=At:(Math.abs(n.rollA)>Math.PI&&(n.rollA-=Math.sign(n.rollA)*Math.PI*2),n.rollA=xe(n.rollA,Tt,x?1:Kn(d,Tt?5:8)),Math.abs(n.rollA-Tt)<.002&&(n.rollA=Tt)),n.free=xe(n.free,Yt,nt),n.curl=xe(n.curl,Dt,nt),n.pawUp=xe(n.pawUp,F,wt),n.pawHigh=xe(n.pawHigh,E,wt),n.scr=xe(n.scr,Y,wt),n.tailUp=xe(n.tailUp,rt,nt),n.tailBack=xe(n.tailBack,Z,nt),n.side=xe(n.side,G,wt);let Zt=n.groom+n.wipe;n.groom=xe(n.groom,xt,wt),n.wipe=xe(n.wipe,mt,x?1:Kn(d,20)),(Math.abs(n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side-te)>2e-4||Y||it||st||ft>0&&ft<1||Math.abs(n.groom+n.wipe-Zt)>2e-4||xt||_t)&&(_=!0)}let St=t.bed,Ct=Math.hypot(n.u-St.u,n.v-St.v)<.7,Gt=n.bedY;n.bedY=xe(n.bedY,Ct?.17:0,nt),Math.abs(n.bedY-Gt)>1e-4&&(_=!0);let Kt=0,be=0,_e=0;if(n.jumpWait>0)n.jumpWait-=d,n.jumpWait<=0&&(n.jumpWait=0,n.jump=0),_=!0;else if(n.jump>=0){n.jump+=d/n.jumpDur;let wt=n.jump;wt>=1?(n.jump=-1,n.land=1,n.spinning=!1):(Kt=(wt<.2?0:2*((wt-.2)/.8)*(1-(wt-.2)/.8))*n.jumpH,be=x?0:wt<.2?Math.sin(wt/.2*Math.PI/2):Math.max(0,1-(wt-.2)*7),n.spinning&&(_e=Math.PI*2*zr(li((wt-.15)/.75)))),_=!0}n.land>0&&(n.land=Math.max(0,n.land-d/.3),_=!0),N&&(Kt=0,be=0);let ve=Yi(e.yawFrom(n.u,n.v),n.yaw),Be=!P&&n.lie<.5&&ut&&n.drop<.3,oe=x?1:Kn(d,5);n.lookAt=xe(n.lookAt,Be&&Math.abs(ve)<2?Ue(ve,-.7,.7):0,oe);let ot=e.elevFrom(n.u,hi*.8+n.bedY,n.v);n.pitch=xe(n.pitch,(tt??(Be&&Math.abs(ve)<1.6?-Ue(ot*.6,-.1,.34):0))+ct,oe),n.tilt>=0&&(n.tilt+=d,n.tilt>=1?n.tilt=-1:(vt+=.3*Math.sin(Math.PI*n.tilt)*(Math.sin(l*3.1)>=0,1),_=!0)),n.lean=xe(n.lean,n.leanTo,oe),l>n.earAt&&!x&&!Pt&&(n.ear=.001,n.earAt=l+4+Math.random()*6),n.ear>0&&(n.ear+=d/.7,n.ear>=1&&(n.ear=0),_=!0);let Lt=n.shake?Math.sin(l*46)*.06*n.shake:0;n.shake&&(_=!0);let Jt=Nh(g,n.rollA,n.lie,n.ro);return n.g.position.set(n.u,0,n.v),n.g.rotation.y=n.yaw+_e+Lt,g.position.set((Jt.x+n.side)*m,n.bedY+(Jt.y+st)*m,0),g.rotation.set(0,0,n.rollA+it+Lt*.8),g.scale.setScalar(m),Ba(g,l,d,{sit:n.sit,lie:n.lie,sleep:n.sleep,happy:Mt,yaw:n.lookAt+U+.32*n.lean,pitch:n.pitch,roll:vt+.1*n.lean,ear:n.ear,calm:x,dx:n.mv[0],dz:n.mv[1],dth:n.mv[2],air:Kt/m,crouch:be,land:x?0:n.land,beg:n.beg,paw:lt,bow:n.bow,headDrop:n.drop,chew:zt,mouth:Wt,eyes:Qt,wag:gt,sad:n.sad,pant:ht,free:n.free,curl:n.curl,pawUp:n.pawUp,pawHigh:n.pawHigh,scratch:n.scr,tailUp:n.tailUp,tailBack:n.tailBack,lick:ft,tongue:yt,headOff:Jt.head,rolled:Math.abs(Math.sin(n.rollA/2)),groom:n.groom,wipe:n.wipe,nib:Ft,tailSway:_t}),u(d)&&(_=!0),(Mt||gt||zt||lt&&n.beg>.3)&&(_=!0),n.air=Kt,_};let f=new Te;return n.points=d=>{d.feet.set(n.u,n.bedY,n.v),d.mid&&d.mid.set(n.u,hi*.5+n.bedY,n.v);let l=n.m&&n.m.userData.rig3;if(!l)return d.head.set(n.u,hi*.7,n.v),d.mouth.copy(d.head),d.top.set(n.u,hi,n.v),d;l.head.updateWorldMatrix(!0,!1),l.head.getWorldPosition(d.head),l.head.getWorldQuaternion(f);{let p=n.m.userData.size.mouth||Xy;d.mouth.set(p[0],p[1],p[2]).multiplyScalar(n.S).applyQuaternion(f).add(d.head)}return d.top.copy(d.head),d.top.y+=(n.m.userData.size.topY||.36)*n.S,d},n.petScene=n.g,n.dispose=()=>{n.m&&(Na(n.m),n.g.remove(n.m),n.m=null),n.ball&&(i.remove(n.ball.m),n.ball.m.geometry.dispose(),n.ball.m.material.dispose(),n.ball=null),i.remove(n.g)},n}var zh=Bh;var kf="r7";function Jy(i){let t=i.canvas,e=new Jo({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.outputColorSpace=Ze,e.shadowMap.enabled=!0,e.shadowMap.type=Gl,e.toneMapping=Hl,e.toneMappingExposure=1,e.setClearColor(0,0);let n=Math.min(8,e.capabilities.getMaxAnisotropy()),s=new js,r=Bd(s,n),o=kd(r),a=Of(s,r,o),c=new qn(4,4,{samples:0,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),h=new Rt,u=new C,f=Math.tan(Gr*qi/2),d={feet:new C,mid:new C,head:new C,mouth:new C,top:new C},l=()=>({x:0,y:0,z:0}),p={feet:l(),mid:l(),head:l(),mouth:l(),top:l(),ppu:1,active:!1},x={u:0,v:0,y:0},g=0,m=!0,v=!1,w=!1,_=1,P=1,M=!0,T={version:kf,lost:!1},b=I=>{I.preventDefault(),T.lost=!0,i.onLost&&i.onLost()};t.addEventListener("webglcontextlost",b);function S(){if(!a.m)return;let I=o.cam;e.getDrawingBufferSize(h),(c.width!==h.x||c.height!==h.y)&&c.setSize(h.x,h.y),u.set(a.u,hi*.5+a.bedY+(a.air||0),a.v);let D=I.position.distanceTo(u),L=-u.applyMatrix4(I.matrixWorldInverse).z;zh.setPetView(a.m,c.texture,h.x,h.y,h.y/(2*f*D),.9,L-1.3,L+1.3),I.layers.set(zh.PET_ID_LAYER),e.setRenderTarget(c),e.setClearColor(0,1),e.render(a.petScene,I),e.setClearColor(0,0),e.setRenderTarget(null),I.layers.set(0)}function y(){e.setPixelRatio(Ue(Math.min(_,2)*P,.5,2)),e.setSize(o.W,o.H,!1)}function A(){v||!w||T.lost||(S(),e.render(s,o.cam))}return T.resize=(I,D,L)=>{o.resize(Math.round(I),Math.round(D)),_=L>0?L:1,y()},T.setQuality=(I,D)=>{P=Ue(I||1,.5,1),y(),D!=null&&!!D!==M&&(M=!!D,r.lights.sun.castShadow=M,e.shadowMap.needsUpdate=!0,r.dirty=!0),A()},T.setRoom=I=>{let D=r.n,L=!r.room;r.set(I),a.light(),(L||r.n!==D)&&(m=!0)},T.setTod=I=>{r.setTod(I),a.light()},T.setBowl=I=>r.setBowl(I),T.setPhoto=I=>r.setPhoto(I),T.setPet=(I,D)=>{a.mount(I,D),r.dirty=!0},T.moveTo=(I,D,L)=>a.moveTo(I,D,L),T.event=(I,D)=>a.event(I,D),T.toy=(I,D,L,q)=>a.toy(I,D,L,q),T.setLean=I=>a.setLean(I),T.orbit=(I,D)=>o.orbit(I,D),T.turn=I=>o.turn(I),T.setZoom=I=>{o.z=Ue(+I||0,0,1)},T.setView=(I,D)=>o.setView(I,D),T.setQuarter=I=>o.setQuarter(I),T.view=()=>({az:o.az,el:o.el,z:o.z,quarter:o.quarter(),turned:o.turned()}),T.snap=()=>{m=!0},T.pet=()=>({u:a.u,v:a.v,yaw:a.yaw,moving:!!a.move}),T.frame=(I,D,L)=>{if(v)return p;D=D||{};let q=!!D.calm;I=Ue(+I||0,0,.1),g+=I;let k=!1;return m&&(x.u=a.u,x.v=a.v,x.y=a.bedY,o.snap(),o.update(0,x,!0),r.update(0,g,o.cam,!0,!0),o.snap(),o.update(0,x,!0),m=!1,k=!0),a.update(I,g,D,q)&&(k=!0),x.u=a.u,x.v=a.v,x.y=a.bedY,o.update(I,x,q)&&(k=!0),r.update(I,g,o.cam,q,!1)&&(k=!0),a.points(d),o.project(d.feet.x,d.feet.y,d.feet.z,p.feet),o.project(d.head.x,d.head.y,d.head.z,p.head),o.project(d.mouth.x,d.mouth.y,d.mouth.z,p.mouth),o.project(d.top.x,d.top.y,d.top.z,p.top),o.project(d.mid.x,d.mid.y,d.mid.z,p.mid),p.ppu=o.ppu(p.mid.z),L!==!1&&(S(),e.render(s,o.cam),w=!0),p.active=k,p},T.dispose=()=>{if(!v){v=!0,t.removeEventListener("webglcontextlost",b);try{a.dispose(),r.dispose(),c.dispose(),e.dispose(),e.getContext().isContextLost()||e.forceContextLoss()}catch{}}},T._={renderer:e,scene:s,R:r,C:o,P:a},T}return Xf($y);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
