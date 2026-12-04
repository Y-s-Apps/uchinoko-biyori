/* うちのこ日和：3D の おへや（src/room3d/）と Three.js 0.170.0（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */
var UchinokoRoom3D=(()=>{var ka=Object.defineProperty;var Uf=Object.getOwnPropertyDescriptor;var Nf=Object.getOwnPropertyNames;var Bf=Object.prototype.hasOwnProperty;var Nh=(i,t)=>{for(var e in t)ka(i,e,{get:t[e],enumerable:!0})},zf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Nf(t))!Bf.call(i,s)&&s!==e&&ka(i,s,{get:()=>t[s],enumerable:!(n=Uf(t,s))||n.enumerable});return i};var Of=i=>zf(ka({},"__esModule",{value:!0}),i);var z1={};Nh(z1,{VERSION:()=>Lf,create:()=>B1,supports:()=>Df});var kf=0,Bh=1,Vf=2;var Qu=1,Gl=2,mi=3,Oi=0,je=1,Oe=2,Ni=0,Ws=1,zh=2,Oh=3,kh=4,Gf=5,cs=100,Hf=101,Wf=102,Xf=103,qf=104,Yf=200,Zf=201,$f=202,Jf=203,bc=204,Sc=205,Kf=206,Qf=207,jf=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,wc=0,Tc=1,Ac=2,Zs=3,Ec=4,Cc=5,Rc=6,Ic=7,ju=0,op=1,ap=2,Bi=0,cp=1,lp=2,hp=3,up=4,dp=5,fp=6,Hl=7,Vh="attached",pp="detached",td=300,$s=301,Js=302,Pc=303,Dc=304,ua=306,Er=1e3,xi=1001,Fc=1002,Tn=1003,mp=1004;var ro=1005;var wn=1006,Va=1007;var us=1008;var vi=1009,ed=1010,nd=1011,Cr=1012,Wl=1013,ds=1014,Qn=1015,kr=1016,Xl=1017,ql=1018,Ks=1020,id=35902,sd=1021,rd=1022,Pn=1023,od=1024,ad=1025,Xs=1026,Qs=1027,cd=1028,Yl=1029,ld=1030,Zl=1031;var $l=1033,Do=33776,Fo=33777,Lo=33778,Uo=33779,Lc=35840,Uc=35841,Nc=35842,Bc=35843,zc=36196,Oc=37492,kc=37496,Vc=37808,Gc=37809,Hc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,$c=37816,Jc=37817,Kc=37818,Qc=37819,jc=37820,tl=37821,No=36492,el=36494,nl=36495,hd=36283,il=36284,sl=36285,rl=36286;var Bo=2300,ol=2301,Ga=2302,Gh=2400,Hh=2401,Wh=2402;var gp=3200,xp=3201;var Jl=0,_p=1,Ui="",He="srgb",rr="srgb-linear",da="linear",Se="srgb";var Es=7680;var Xh=519,yp=512,vp=513,Mp=514,ud=515,bp=516,Sp=517,wp=518,Tp=519,qh=35044;var Yh="300 es",_i=2e3,zo=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,br=Math.PI/180,Rr=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function Kl(i,t){return(i%t+t)%t}function Ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ep(i,t,e){return i!==t?(e-i)/(t-i):0}function Sr(i,t,e){return(1-e)*i+e*t}function Cp(i,t,e,n){return Sr(i,t,1-Math.exp(-e*n))}function Rp(i,t=1){return t-Math.abs(Kl(i,t*2)-t)}function Ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fp(i,t){return i+Math.random()*(t-i)}function Lp(i){return i*(.5-Math.random())}function Up(i){i!==void 0&&(Zh=i);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Np(i){return i*br}function Bp(i){return i*Rr}function zp(i){return(i&i-1)===0&&i!==0}function Op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),d=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),l=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*f,c*u,a*h);break;case"YZY":i.set(c*u,a*d,c*f,a*h);break;case"ZXZ":i.set(c*f,c*u,a*d,a*h);break;case"XZX":i.set(a*d,c*p,c*l,a*h);break;case"YXY":i.set(c*l,a*d,c*p,a*h);break;case"ZYZ":i.set(c*p,c*l,a*d,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dd={DEG2RAD:br,RAD2DEG:Rr,generateUUID:Xi,clamp:Qe,euclideanModulo:Kl,mapLinear:Ap,inverseLerp:Ep,lerp:Sr,damp:Cp,pingpong:Rp,smoothstep:Ip,smootherstep:Pp,randInt:Dp,randFloat:Fp,randFloatSpread:Lp,seededRandom:Up,degToRad:Np,radToDeg:Bp,isPowerOfTwo:zp,ceilPowerOfTwo:Op,floorPowerOfTwo:kp,setQuaternionFromProperEuler:Vp,normalize:fn,denormalize:Vs},dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],d=n[4],f=n[7],u=n[2],l=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],b=s[4],_=s[7],F=s[2],S=s[5],T=s[8];return r[0]=o*x+a*v+c*F,r[3]=o*g+a*b+c*S,r[6]=o*m+a*_+c*T,r[1]=h*x+d*v+f*F,r[4]=h*g+d*b+f*S,r[7]=h*m+d*_+f*T,r[2]=u*x+l*v+p*F,r[5]=u*g+l*b+p*S,r[8]=u*m+l*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8];return e*o*d-e*a*h-n*r*d+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],f=d*o-a*h,u=a*c-d*r,l=h*r-o*c,p=e*f+n*u+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*h-d*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(d*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=l*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new ie;function fd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){let i=Oo("canvas");return i.style.display="block",i}var $h={};function vr(i){i in $h||($h[i]=!0,console.warn(i))}function Hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Wp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?da:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jh=[.64,.33,.3,.6,.15,.06],Kh=[.2126,.7152,.0722],Qh=[.3127,.329],jh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[rr]:{primaries:Jh,whitePoint:Qh,transfer:da,toXYZ:jh,fromXYZ:tu,luminanceCoefficients:Kh,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:Jh,whitePoint:Qh,transfer:Se,toXYZ:jh,fromXYZ:tu,luminanceCoefficients:Kh,outputColorSpaceConfig:{drawingBufferColorSpace:He}}});var Cs,al=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cs===void 0&&(Cs=Oo("canvas")),Cs.width=t.width,Cs.height=t.height;let n=Cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yp=0,_n=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=wn,o=us,a=Pn,c=vi,h=i.DEFAULT_ANISOTROPY,d=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Xi(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Er:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Er:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=td;_n.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],d=c[4],f=c[8],u=c[1],l=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+l+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,_=(l+1)/2,F=(m+1)/2,S=(d+u)/4,T=(f+x)/4,w=(p+g)/4;return b>_&&b>F?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=T/n):_>F?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=w/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=T/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(u-d)/v,this.w=Math.acos((h+l+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vo=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Re=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],d=n[s+2],f=n[s+3],u=r[o+0],l=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=l,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==u||h!==l||d!==p){let g=1-a,m=c*u+h*l+d*p+f*x,v=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let F=Math.sqrt(b),S=Math.atan2(F,m*v);g=Math.sin(g*S)/F,a=Math.sin(a*S)/F}let _=a*v;if(c=c*g+u*_,h=h*g+l*_,d=d*g+p*_,f=f*g+x*_,g===1-a){let F=1/Math.sqrt(c*c+h*h+d*d+f*f);c*=F,h*=F,d*=F,f*=F}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o],u=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+d*f+c*l-h*u,t[e+1]=c*p+d*u+h*f-a*l,t[e+2]=h*p+d*l+a*u-c*f,t[e+3]=d*p-a*f-c*u-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),d=a(s/2),f=a(r/2),u=c(n/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*d*f+h*l*p,this._y=h*l*f-u*d*p,this._z=h*d*p+u*l*f,this._w=h*d*f-u*l*p;break;case"YXZ":this._x=u*d*f+h*l*p,this._y=h*l*f-u*d*p,this._z=h*d*p-u*l*f,this._w=h*d*f+u*l*p;break;case"ZXY":this._x=u*d*f-h*l*p,this._y=h*l*f+u*d*p,this._z=h*d*p+u*l*f,this._w=h*d*f-u*l*p;break;case"ZYX":this._x=u*d*f-h*l*p,this._y=h*l*f+u*d*p,this._z=h*d*p-u*l*f,this._w=h*d*f+u*l*p;break;case"YZX":this._x=u*d*f+h*l*p,this._y=h*l*f+u*d*p,this._z=h*d*p-u*l*f,this._w=h*d*f-u*l*p;break;case"XZY":this._x=u*d*f-h*l*p,this._y=h*l*f-u*d*p,this._z=h*d*p+u*l*f,this._w=h*d*f+u*l*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],d=e[6],f=e[10],u=n+a+f;if(u>0){let l=.5/Math.sqrt(u+1);this._w=.25/l,this._x=(d-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(n>a&&n>f){let l=2*Math.sqrt(1+n-a-f);this._w=(d-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-n-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+d)/l}else{let l=2*Math.sqrt(1+f-n-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+d)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+o*a+s*h-r*c,this._y=s*d+o*c+r*a-n*h,this._z=r*d+o*h+n*c-s*a,this._w=o*d-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,a),f=Math.sin((1-e)*d)/h,u=Math.sin(e*d)/h;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*d,this.y=n+c*d+a*h-r*f,this.z=s+c*f+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new I,eu=new Re,Vi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),ao.subVectors(this.max,mr),Rs.subVectors(t.a,mr),Is.subVectors(t.b,mr),Ps.subVectors(t.c,mr),Ri.subVectors(Is,Rs),Ii.subVectors(Ps,Is),es.subVectors(Rs,Ps);let e=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-es.z,es.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,es.z,0,-es.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-es.y,es.x,0];return!qa(e,Rs,Is,Ps,ao)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,Rs,Is,Ps,ao))?!1:(co.crossVectors(Ri,Ii),e=[co.x,co.y,co.z],qa(e,Rs,Is,Ps,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new I,new I,new I,new I,new I,new I,new I,new I],zn=new I,oo=new Vi,Rs=new I,Is=new I,Ps=new I,Ri=new I,Ii=new I,es=new I,mr=new I,ao=new I,co=new I,ns=new I;function qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),h=e.dot(ns),d=n.dot(ns);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}var Zp=new Vi,gr=new I,Ya=new I,fs=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Ya)),this.expandByPoint(gr.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new I,Za=new I,lo=new I,Pi=new I,$a=new I,ho=new I,Ja=new I,Go=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Za.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lo),a=Pi.dot(this.direction),c=-Pi.dot(lo),h=Pi.lengthSq(),d=Math.abs(1-o*o),f,u,l,p;if(d>0)if(f=o*c-a,u=o*a-c,p=r*d,f>=0)if(u>=-p)if(u<=p){let x=1/d;f*=x,u*=x,l=f*(f+o*u+2*a)+u*(o*f+u+2*c)+h}else u=r,f=Math.max(0,-(o*u+a)),l=-f*f+u*(u+2*c)+h;else u=-r,f=Math.max(0,-(o*u+a)),l=-f*f+u*(u+2*c)+h;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+u*(u+2*c)+h):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),l=u*(u+2*c)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+u*(u+2*c)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),l=-f*f+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Za).addScaledVector(lo,u),l}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){$a.subVectors(e,t),ho.subVectors(n,t),Ja.crossVectors($a,ho);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let c=a*this.direction.dot(ho.crossVectors(Pi,ho));if(c<0)return null;let h=a*this.direction.dot($a.cross(Pi));if(h<0||c+h>o)return null;let d=-a*Pi.dot(Ja);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class i{constructor(t,e,n,s,r,o,a,c,h,d,f,u,l,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,d,f,u,l,p,x,g)}set(t,e,n,s,r,o,a,c,h,d,f,u,l,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=d,m[10]=f,m[14]=u,m[3]=l,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*d,l=o*f,p=a*d,x=a*f;e[0]=c*d,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=u-x*h,e[9]=-a*c,e[2]=x-u*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let u=c*d,l=c*f,p=h*d,x=h*f;e[0]=u+x*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=l*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*d,l=c*f,p=h*d,x=h*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*d,e[9]=x-u*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*d,l=o*f,p=a*d,x=a*f;e[0]=c*d,e[4]=p*h-l,e[8]=u*h+x,e[1]=c*f,e[5]=x*h+u,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*d,e[4]=x-u*f,e[8]=p*f+l,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-h*d,e[6]=l*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*d,e[4]=-f,e[8]=h*d,e[1]=u*f+x,e[5]=o*d,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*d,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Jp)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Di.crossVectors(n,bn),Di.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Di.crossVectors(n,bn)),Di.normalize(),uo.crossVectors(bn,Di),s[0]=Di.x,s[4]=uo.x,s[8]=bn.x,s[1]=Di.y,s[5]=uo.y,s[9]=bn.y,s[2]=Di.z,s[6]=uo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],d=n[1],f=n[5],u=n[9],l=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],b=n[7],_=n[11],F=n[15],S=s[0],T=s[4],w=s[8],M=s[12],y=s[1],E=s[5],R=s[9],P=s[13],L=s[2],k=s[6],B=s[10],$=s[14],G=s[3],K=s[7],ct=s[11],lt=s[15];return r[0]=o*S+a*y+c*L+h*G,r[4]=o*T+a*E+c*k+h*K,r[8]=o*w+a*R+c*B+h*ct,r[12]=o*M+a*P+c*$+h*lt,r[1]=d*S+f*y+u*L+l*G,r[5]=d*T+f*E+u*k+l*K,r[9]=d*w+f*R+u*B+l*ct,r[13]=d*M+f*P+u*$+l*lt,r[2]=p*S+x*y+g*L+m*G,r[6]=p*T+x*E+g*k+m*K,r[10]=p*w+x*R+g*B+m*ct,r[14]=p*M+x*P+g*$+m*lt,r[3]=v*S+b*y+_*L+F*G,r[7]=v*T+b*E+_*k+F*K,r[11]=v*w+b*R+_*B+F*ct,r[15]=v*M+b*P+_*$+F*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],d=t[2],f=t[6],u=t[10],l=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*h*f-r*a*u+n*h*u+s*a*l-n*c*l)+x*(+e*c*l-e*h*u+r*o*u-s*o*l+s*h*d-r*c*d)+g*(+e*h*f-e*a*l-r*o*f+n*o*l+r*a*d-n*h*d)+m*(-s*a*d-e*c*f+e*a*u+s*o*f-n*o*u+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],f=t[9],u=t[10],l=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=f*g*h-x*u*h+x*c*l-a*g*l-f*c*m+a*u*m,b=p*u*h-d*g*h-p*c*l+o*g*l+d*c*m-o*u*m,_=d*x*h-p*f*h+p*a*l-o*x*l-d*a*m+o*f*m,F=p*f*c-d*x*c-p*a*u+o*x*u+d*a*g-o*f*g,S=e*v+n*b+s*_+r*F;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=v*T,t[1]=(x*u*r-f*g*r-x*s*l+n*g*l+f*s*m-n*u*m)*T,t[2]=(a*g*r-x*c*r+x*s*h-n*g*h-a*s*m+n*c*m)*T,t[3]=(f*c*r-a*u*r-f*s*h+n*u*h+a*s*l-n*c*l)*T,t[4]=b*T,t[5]=(d*g*r-p*u*r+p*s*l-e*g*l-d*s*m+e*u*m)*T,t[6]=(p*c*r-o*g*r-p*s*h+e*g*h+o*s*m-e*c*m)*T,t[7]=(o*u*r-d*c*r+d*s*h-e*u*h-o*s*l+e*c*l)*T,t[8]=_*T,t[9]=(p*f*r-d*x*r-p*n*l+e*x*l+d*n*m-e*f*m)*T,t[10]=(o*x*r-p*a*r+p*n*h-e*x*h-o*n*m+e*a*m)*T,t[11]=(d*a*r-o*f*r-d*n*h+e*f*h+o*n*l-e*a*l)*T,t[12]=F*T,t[13]=(d*x*s-p*f*s+p*n*u-e*x*u-d*n*g+e*f*g)*T,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*T,t[15]=(o*f*s-d*a*s+d*n*c-e*f*c-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,d*a+n,d*c-s*o,0,h*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,d=o+o,f=a+a,u=r*h,l=r*d,p=r*f,x=o*d,g=o*f,m=a*f,v=c*h,b=c*d,_=c*f,F=n.x,S=n.y,T=n.z;return s[0]=(1-(x+m))*F,s[1]=(l+_)*F,s[2]=(p-b)*F,s[3]=0,s[4]=(l-_)*S,s[5]=(1-(u+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+b)*T,s[9]=(g-v)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let h=1/r,d=1/o,f=1/a;return On.elements[0]*=h,On.elements[1]*=h,On.elements[2]*=h,On.elements[4]*=d,On.elements[5]*=d,On.elements[6]*=d,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_i){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),l,p;if(a===_i)l=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===zo)l=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i){let c=this.elements,h=1/(e-t),d=1/(n-s),f=1/(o-r),u=(e+t)*h,l=(n+s)*d,p,x;if(a===_i)p=(o+r)*f,x=-2*f;else if(a===zo)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new I,On=new te,$p=new I(0,0,0),Jp=new I(1,1,1),Di=new I,uo=new I,bn=new I,nu=new te,iu=new Re,Dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],d=s[9],f=s[2],u=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,su=new I,Fs=new Re,di=new te,fo=new I,xr=new I,Qp=new I,jp=new Re,ru=new I(1,0,0),ou=new I(0,1,0),au=new I(0,0,1),cu={type:"added"},tm={type:"removed"},Ls={type:"childadded",child:null},Ka={type:"childremoved",child:null},ln=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Dn,n=new Re,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new ie}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fo.copy(t):fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(xr,fo,this.up):di.lookAt(fo,xr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(di),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tm),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),d=o(t.images),f=o(t.shapes),u=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),l.length>0&&(n.animations=l),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let d=a[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new I(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new I,fi=new I,Qa=new I,pi=new I,Us=new I,Ns=new I,lu=new I,ja=new I,tc=new I,ec=new I,nc=new _e,ic=new _e,sc=new _e,ls=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),fi.subVectors(n,e),Qa.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(fi),c=kn.dot(Qa),h=fi.dot(fi),d=fi.dot(Qa),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,l=(h*c-a*d)*u,p=(o*d-a*c)*u;return r.set(1-l-p,p,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,n),sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nc,r.x),o.addScaledVector(ic,r.y),o.addScaledVector(sc,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),fi.subVectors(t,e),kn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),kn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Ns.subVectors(r,n),ja.subVectors(t,n);let c=Us.dot(ja),h=Ns.dot(ja);if(c<=0&&h<=0)return e.copy(n);tc.subVectors(t,s);let d=Us.dot(tc),f=Ns.dot(tc);if(d>=0&&f<=d)return e.copy(s);let u=c*f-d*h;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Us,o);ec.subVectors(t,r);let l=Us.dot(ec),p=Ns.dot(ec);if(p>=0&&l<=p)return e.copy(r);let x=l*h-c*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(Ns,a);let g=d*p-l*f;if(g<=0&&f-d>=0&&l-p>=0)return lu.subVectors(r,s),a=(f-d)/(f-d+(l-p)),e.copy(s).addScaledVector(lu,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},po={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Kl(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rc(o,r,t+1/3),this.g=rc(o,r,t),this.b=rc(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return me.fromWorkingColorSpace(cn.copy(this),t),Math.round(Qe(cn.r*255,0,255))*65536+Math.round(Qe(cn.g*255,0,255))*256+Math.round(Qe(cn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,d=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=d<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=He){me.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(po);let n=Sr(Fi.h,po.h,e),s=Sr(Fi.s,po.s,e),r=Sr(Fi.l,po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new mt;mt.NAMES=pd;var em=0,Gi=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Xi(),this.name="",this.blending=Ws,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Sc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Sc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},An=class extends Gi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new I,mo=new dt,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qh&&(t.usage=this.usage),t}};var Wo=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xo=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},nm=0,In=new te,oc=new ln,Bs=new I,Sn=new Vi,_r=new Vi,Ke=new I,we=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fd(t)?Xo:Wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Sn.min,_r.min),Sn.expandByPoint(Ke),Ke.addVectors(Sn.max,_r.max),Sn.expandByPoint(Ke)):(Sn.expandByPoint(_r.min),Sn.expandByPoint(_r.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)Ke.fromBufferAttribute(a,h),c&&(Bs.fromBufferAttribute(t,h),Ke.add(Bs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new I,c[w]=new I;let h=new I,d=new I,f=new I,u=new dt,l=new dt,p=new dt,x=new I,g=new I;function m(w,M,y){h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,M),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,w),l.fromBufferAttribute(r,M),p.fromBufferAttribute(r,y),d.sub(h),f.sub(h),l.sub(u),p.sub(u);let E=1/(l.x*p.y-p.x*l.y);isFinite(E)&&(x.copy(d).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(E),g.copy(f).multiplyScalar(l.x).addScaledVector(d,-p.x).multiplyScalar(E),a[w].add(x),a[M].add(x),a[y].add(x),c[w].add(g),c[M].add(g),c[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,M=v.length;w<M;++w){let y=v[w],E=y.start,R=y.count;for(let P=E,L=E+R;P<L;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new I,_=new I,F=new I,S=new I;function T(w){F.fromBufferAttribute(s,w),S.copy(F);let M=a[w];b.copy(M),b.sub(F.multiplyScalar(F.dot(M))).normalize(),_.crossVectors(S,M);let E=_.dot(c[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,E)}for(let w=0,M=v.length;w<M;++w){let y=v[w],E=y.start,R=y.count;for(let P=E,L=E+R;P<L;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,l=n.count;u<l;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,h=new I,d=new I,f=new I;if(t)for(let u=0,l=t.count;u<l;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(d),c.add(d),h.add(d),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,l=e.count;u<l;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){let h=a.array,d=a.itemSize,f=a.normalized,u=new h.constructor(c.length*d),l=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?l=c[x]*a.data.stride+a.offset:l=c[x]*d;for(let m=0;m<d;m++)u[p++]=h[l++]}return new Ce(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let d=0,f=h.length;d<f;d++){let u=h[d],l=t(u,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let f=0,u=h.length;f<u;f++){let l=h[f];d.push(l.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],f=r[h];for(let u=0,l=f.length;u<l;u++)d.push(f[u].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,d=o.length;h<d;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new te,is=new Go,go=new fs,uu=new I,xo=new I,_o=new I,yo=new I,ac=new I,vo=new I,du=new I,Mo=new I,Ee=class extends ln{constructor(t=new we,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let d=a[c],f=r[c];d!==0&&(ac.fromBufferAttribute(f,t),o?vo.addScaledVector(ac,d):vo.addScaledVector(ac.sub(e),d))}e.add(vo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(go.containsPoint(is.origin)===!1&&(is.intersectSphere(go,uu)===null||is.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),is.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),b=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,F=b;_<F;_+=3){let S=a.getX(_),T=a.getX(_+1),w=a.getX(_+2);s=bo(this,m,t,n,h,d,f,S,T,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);s=bo(this,o,t,n,h,d,f,v,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),b=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,F=b;_<F;_+=3){let S=_,T=_+1,w=_+2;s=bo(this,m,t,n,h,d,f,S,T,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=g,b=g+1,_=g+2;s=bo(this,o,t,n,h,d,f,v,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function im(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Oi,a),c===null)return null;Mo.copy(a),Mo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Mo);return h<e.near||h>e.far?null:{distance:h,point:Mo.clone(),object:i}}function bo(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,xo),i.getVertexPosition(c,_o),i.getVertexPosition(h,yo);let d=im(i,t,e,n,xo,_o,yo,du);if(d){let f=new I;ls.getBarycoord(du,xo,_o,yo,f),s&&(d.uv=ls.getInterpolatedAttribute(s,a,c,h,f,new dt)),r&&(d.uv1=ls.getInterpolatedAttribute(r,a,c,h,f,new dt)),o&&(d.normal=ls.getInterpolatedAttribute(o,a,c,h,f,new I),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new I,materialIndex:0};ls.getNormal(xo,_o,yo,u.normal),d.face=u,d.barycoord=f}return d}var Gn=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],d=[],f=[],u=0,l=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function p(x,g,m,v,b,_,F,S,T,w,M){let y=_/T,E=F/w,R=_/2,P=F/2,L=S/2,k=T+1,B=w+1,$=0,G=0,K=new I;for(let ct=0;ct<B;ct++){let lt=ct*E-P;for(let Ft=0;Ft<k;Ft++){let rt=Ft*y-R;K[x]=rt*v,K[g]=lt*b,K[m]=L,h.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[m]=S>0?1:-1,d.push(K.x,K.y,K.z),f.push(Ft/T),f.push(1-ct/w),$+=1}}for(let ct=0;ct<w;ct++)for(let lt=0;lt<T;lt++){let Ft=u+lt+k*ct,rt=u+lt+k*(ct+1),H=u+(lt+1)+k*(ct+1),j=u+(lt+1)+k*ct;c.push(Ft,rt,j),c.push(rt,H,j),G+=6}a.addGroup(l,G,M),l+=G,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function sm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function md(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var rm={clone:js,merge:pn},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Gi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new I,fu=new dt,pu=new dt,sn=class extends qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,fu,pu),e.subVectors(pu,fu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(br*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Os=1,hl=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(zs,Os,t,e);s.layers=this.layers,this.add(s);let r=new sn(zs,Os,t,e);r.layers=this.layers,this.add(r);let o=new sn(zs,Os,t,e);o.layers=this.layers,this.add(o);let a=new sn(zs,Os,t,e);a.layers=this.layers,this.add(a);let c=new sn(zs,Os,t,e);c.layers=this.layers,this.add(c);let h=new sn(zs,Os,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,d]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(f,u,l),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yo=class extends _n{constructor(t,e,n,s,r,o,a,c,h,d){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,n,s,r,o,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ul=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ni});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=wn),new hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},cc=new I,cm=new I,lm=new ie,gi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lm.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new fs,So=new I,Ir=class{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],l=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],b=s[14],_=s[15];if(n[0].setComponents(c-r,u-h,g-l,_-m).normalize(),n[1].setComponents(c+r,u+h,g+l,_+m).normalize(),n[2].setComponents(c+o,u+d,g+p,_+v).normalize(),n[3].setComponents(c-o,u-d,g-p,_-v).normalize(),n[4].setComponents(c-a,u-f,g-x,_-b).normalize(),e===_i)n[5].setComponents(c+a,u+f,g+x,_+b).normalize();else if(e===zo)n[5].setComponents(a,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hm(i){let t=new WeakMap;function e(a,c){let h=a.array,d=a.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,d);else{f.sort((l,p)=>l.start-p.start);let u=0;for(let l=1;l<f.length;l++){let p=f[u],x=f[l];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let l=0,p=f.length;l<p;l++){let x=f[l];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var jn=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,d=c+1,f=t/a,u=e/c,l=[],p=[],x=[],g=[];for(let m=0;m<d;m++){let v=m*u-o;for(let b=0;b<h;b++){let _=b*f-r;p.push(_,-v,0),x.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let b=v+h*m,_=v+h*(m+1),F=v+1+h*(m+1),S=v+1+h*m;l.push(b,_,S),l.push(_,F,S)}this.setIndex(l),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,l0=`struct PhysicalMaterial {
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Dg=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:um,alphahash_pars_fragment:dm,alphamap_fragment:fm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:ym,batching_vertex:vm,begin_vertex:Mm,beginnormal_vertex:bm,bsdfs:Sm,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Rm,color_fragment:Im,color_pars_fragment:Pm,color_pars_vertex:Dm,color_vertex:Fm,common:Lm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Bm,displacementmap_vertex:zm,emissivemap_fragment:Om,emissivemap_pars_fragment:km,colorspace_fragment:Vm,colorspace_pars_fragment:Gm,envmap_fragment:Hm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:i0,envmap_vertex:Ym,fog_vertex:Zm,fog_pars_vertex:$m,fog_fragment:Jm,fog_pars_fragment:Km,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:jm,lights_lambert_fragment:t0,lights_lambert_pars_fragment:e0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:c0,lights_physical_pars_fragment:l0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:d0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:y0,map_particle_pars_fragment:v0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:b0,morphinstance_vertex:S0,morphcolor_vertex:w0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:E0,normal_fragment_begin:C0,normal_fragment_maps:R0,normal_pars_fragment:I0,normal_pars_vertex:P0,normal_vertex:D0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:O0,premultiplied_alpha_fragment:k0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:$0,skinbase_vertex:J0,skinning_pars_vertex:K0,skinning_vertex:Q0,skinnormal_vertex:j0,specularmap_fragment:tg,specularmap_pars_fragment:eg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:og,uv_pars_vertex:ag,uv_vertex:cg,worldpos_vertex:lg,background_vert:hg,background_frag:ug,backgroundCube_vert:dg,backgroundCube_frag:fg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distanceRGBA_vert:_g,distanceRGBA_frag:yg,equirect_vert:vg,equirect_frag:Mg,linedashed_vert:bg,linedashed_frag:Sg,meshbasic_vert:wg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Eg,meshmatcap_vert:Cg,meshmatcap_frag:Rg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Dg,meshphong_frag:Fg,meshphysical_vert:Lg,meshphysical_frag:Ug,meshtoon_vert:Ng,meshtoon_frag:Bg,points_vert:zg,points_frag:Og,shadow_vert:kg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Hg},Ct={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Kn={basic:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new mt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:pn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:pn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new mt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:pn([Ct.points,Ct.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:pn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:pn([Ct.common,Ct.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:pn([Ct.sprite,Ct.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:pn([Ct.common,Ct.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:pn([Ct.lights,Ct.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Kn.physical={uniforms:pn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var wo={r:0,b:0,g:0},rs=new Dn,Wg=new te;function Xg(i,t,e,n,s,r,o){let a=new mt(0),c=r===!0?0:1,h,d,f=null,u=0,l=null;function p(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function x(v){let b=!1,_=p(v);_===null?m(a,c):_&&_.isColor&&(m(_,1),b=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,b){let _=p(b);_&&(_.isCubeTexture||_.mapping===ua)?(d===void 0&&(d=new Ee(new Gn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:js(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),rs.copy(b.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(rs)),d.material.toneMapped=me.getTransfer(_.colorSpace)!==Se,(f!==_||u!==_.version||l!==i.toneMapping)&&(d.material.needsUpdate=!0,f=_,u=_.version,l=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Ee(new jn(2,2),new En({name:"BackgroundMaterial",uniforms:js(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=me.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,l=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function m(v,b){v.getRGB(wo,md(i)),n.buffers.color.setClear(wo.r,wo.g,wo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g}}function qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,E,R,P,L){let k=!1,B=f(P,R,E);r!==B&&(r=B,h(r.object)),k=l(y,P,R,L),k&&p(y,P,R,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(y,E,R,P),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function f(y,E,R){let P=R.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let k=L[E.id];k===void 0&&(k={},L[E.id]=k);let B=k[P];return B===void 0&&(B=u(c()),k[P]=B),B}function u(y){let E=[],R=[],P=[];for(let L=0;L<e;L++)E[L]=0,R[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:P,object:y,attributes:{},index:null}}function l(y,E,R,P){let L=r.attributes,k=E.attributes,B=0,$=R.getAttributes();for(let G in $)if($[G].location>=0){let ct=L[G],lt=k[G];if(lt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),ct===void 0||ct.attribute!==lt||lt&&ct.data!==lt.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function p(y,E,R,P){let L={},k=E.attributes,B=0,$=R.getAttributes();for(let G in $)if($[G].location>=0){let ct=k[G];ct===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let lt={};lt.attribute=ct,ct&&ct.data&&(lt.data=ct.data),L[G]=lt,B++}r.attributes=L,r.attributesNum=B,r.index=P}function x(){let y=r.newAttributes;for(let E=0,R=y.length;E<R;E++)y[E]=0}function g(y){m(y,0)}function m(y,E){let R=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;R[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),L[y]!==E&&(i.vertexAttribDivisor(y,E),L[y]=E)}function v(){let y=r.newAttributes,E=r.enabledAttributes;for(let R=0,P=E.length;R<P;R++)E[R]!==y[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function b(y,E,R,P,L,k,B){B===!0?i.vertexAttribIPointer(y,E,R,L,k):i.vertexAttribPointer(y,E,R,P,L,k)}function _(y,E,R,P){x();let L=P.attributes,k=R.getAttributes(),B=E.defaultAttributeValues;for(let $ in k){let G=k[$];if(G.location>=0){let K=L[$];if(K===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let ct=K.normalized,lt=K.itemSize,Ft=t.get(K);if(Ft===void 0)continue;let rt=Ft.buffer,H=Ft.type,j=Ft.bytesPerElement,_t=H===i.INT||H===i.UNSIGNED_INT||K.gpuType===Wl;if(K.isInterleavedBufferAttribute){let at=K.data,Ut=at.stride,Ot=K.offset;if(at.isInstancedInterleavedBuffer){for(let Nt=0;Nt<G.locationSize;Nt++)m(G.location+Nt,at.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Nt=0;Nt<G.locationSize;Nt++)g(G.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Nt=0;Nt<G.locationSize;Nt++)b(G.location+Nt,lt/G.locationSize,H,ct,Ut*j,(Ot+lt/G.locationSize*Nt)*j,_t)}else{if(K.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)m(G.location+at,K.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let at=0;at<G.locationSize;at++)g(G.location+at);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let at=0;at<G.locationSize;at++)b(G.location+at,lt/G.locationSize,H,ct,lt*j,lt/G.locationSize*at*j,_t)}}else if(B!==void 0){let ct=B[$];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(G.location,ct);break;case 3:i.vertexAttrib3fv(G.location,ct);break;case 4:i.vertexAttrib4fv(G.location,ct);break;default:i.vertexAttrib1fv(G.location,ct)}}}}v()}function F(){w();for(let y in n){let E=n[y];for(let R in E){let P=E[R];for(let L in P)d(P[L].object),delete P[L];delete E[R]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let R in E){let P=E[R];for(let L in P)d(P[L].object),delete P[L];delete E[R]}delete n[y.id]}function T(y){for(let E in n){let R=n[E];if(R[y.id]===void 0)continue;let P=R[y.id];for(let L in P)d(P[L].object),delete P[L];delete R[y.id]}}function w(){M(),o=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:F,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Yg(i,t,e){let n;function s(h){n=h}function r(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function o(h,d,f){f!==0&&(i.drawArraysInstanced(n,h,d,f),e.update(d,n,f))}function a(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,f);let l=0;for(let p=0;p<f;p++)l+=d[p];e.update(l,n,1)}function c(h,d,f,u){if(f===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let p=0;p<h.length;p++)o(h[p],d[p],u[p]);else{l.multiDrawArraysInstancedWEBGL(n,h,0,d,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=d[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Zg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Pn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let w=T===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==vi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Qn&&!w)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:l,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:F,maxSamples:S}}function $g(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gi,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let l=f.length!==0||u||n!==0||s;return s=u,n=f.length,l},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=d(f,u,0)},this.setState=function(f,u,l){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?d(null):h();else{let v=r?0:n,b=v*4,_=m.clippingState||null;c.value=_,_=d(p,u,b,l);for(let F=0;F!==b;++F)_[F]=e[F];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,u,l,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=l+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=l;b!==x;++b,_+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Jg(i){let t=new WeakMap;function e(o,a){return a===Pc?o.mapping=$s:a===Dc&&(o.mapping=Js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pc||a===Dc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new ul(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zo=class extends qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,mu=[.125,.215,.35,.446,.526,.582],hs=20,lc=new Zo,gu=new mt,hc=null,uc=0,dc=0,fc=!1,as=(1+Math.sqrt(5))/2,ks=1/as,xu=[new I(-as,ks,0),new I(as,ks,0),new I(-ks,0,as),new I(ks,0,as),new I(0,as,-ks),new I(0,as,ks),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],$o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,dc),this._renderer.xr.enabled=fc,t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:kr,format:Pn,colorSpace:rr,depthBuffer:!1},s=_u(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_u(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(r)),this._blurMaterial=Qg(r,t,e)}return s}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s){let a=new sn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(gu),d.toneMapping=Bi,d.autoClear=!1;let l=new An({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),p=new Ee(new Gn,l),x=!1,g=t.background;g?g.isColor&&(l.color.copy(g),t.background=null,x=!0):(l.color.copy(gu),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let b=this._cubeSize;To(s,v*b,m>2?b:0,b,b),d.setRenderTarget(s),x&&d.render(p,a),d.render(t,a)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===$s||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;To(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xu[(s-r-1)%xu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new Ee(this._lodPlanes[s],h),u=h.uniforms,l=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*hs-1),x=r/p,g=isFinite(r)?1+Math.floor(d*x):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let m=[],v=0;for(let T=0;T<hs;++T){let w=T/x,M=Math.exp(-w*w/2);m.push(M),T===0?v+=M:T<g&&(v+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;let _=this._sizeLods[s],F=3*_*(s>b-Gs?s-b+Gs:0),S=4*(this._cubeSize-_);To(e,F,S,3*_,2*_),c.setRenderTarget(e),c.render(f,lc)}};function Kg(i){let t=[],e=[],n=[],s=i,r=i-Gs+1+mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Gs?c=mu[o-i+Gs-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),d=-h,f=1+h,u=[d,d,f,d,f,f,d,d,f,f,d,f],l=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*l),b=new Float32Array(g*p*l),_=new Float32Array(m*p*l);for(let S=0;S<l;S++){let T=S%3*2/3-1,w=S>2?0:-1,M=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];v.set(M,x*p*S),b.set(u,g*p*S);let y=[S,S,S,S,S,S];_.set(y,m*p*S)}let F=new we;F.setAttribute("position",new Ce(v,x)),F.setAttribute("uv",new Ce(b,g)),F.setAttribute("faceIndex",new Ce(_,m)),t.push(F),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _u(i,t,e){let n=new Vn(i,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function To(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qg(i,t,e){let n=new Float32Array(hs),s=new I(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function yu(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function vu(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function jg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Pc||c===Dc,d=c===$s||c===Js;if(h||d){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new $o(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let l=a.image;return h&&l&&l.height>0||d&&l&&s(l)?(e===null&&(e=new $o(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,h=6;for(let d=0;d<h;d++)a[d]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function tx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ex(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let l=r.get(u);l&&(t.remove(l),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let l=f.morphAttributes;for(let p in l){let x=l[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(f){let u=[],l=f.index,p=f.attributes.position,x=0;if(l!==null){let v=l.array;x=l.version;for(let b=0,_=v.length;b<_;b+=3){let F=v[b+0],S=v[b+1],T=v[b+2];u.push(F,S,S,T,T,F)}}else if(p!==void 0){let v=p.array;x=p.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let F=b+0,S=b+1,T=b+2;u.push(F,S,S,T,T,F)}}else return;let g=new(fd(u)?Xo:Wo)(u,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function d(f){let u=r.get(f);if(u){let l=f.index;l!==null&&u.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function nx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,l){i.drawElements(n,l,r,u*o),e.update(l,n,1)}function h(u,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,u*o,p),e.update(l,n,p))}function d(u,l,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=l[m];e.update(g,n,1)}function f(u,l,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)h(u[m]/o,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,r,u,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=l[v]*x[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function ix(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sx(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,c){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,u=n.get(a);if(u===void 0||u.count!==f){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;l===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,F=1;_>t.maxTextureSize&&(F=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*F*4*f),T=new Vo(S,_,F,f);T.type=Qn,T.needsUpdate=!0;let w=b*4;for(let y=0;y<f;y++){let E=g[y],R=m[y],P=v[y],L=_*F*4*y;for(let k=0;k<E.count;k++){let B=k*w;l===!0&&(s.fromBufferAttribute(E,k),S[L+B+0]=s.x,S[L+B+1]=s.y,S[L+B+2]=s.z,S[L+B+3]=0),p===!0&&(s.fromBufferAttribute(R,k),S[L+B+4]=s.x,S[L+B+5]=s.y,S[L+B+6]=s.z,S[L+B+7]=0),x===!0&&(s.fromBufferAttribute(P,k),S[L+B+8]=s.x,S[L+B+9]=s.y,S[L+B+10]=s.z,S[L+B+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new dt(_,F)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let x=0;x<h.length;x++)l+=h[x];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rx(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Jo=class extends _n{constructor(t,e,n,s,r,o,a,c,h,d=Xs){if(d!==Xs&&d!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Xs&&(n=ds),n===void 0&&d===Qs&&(n=Ks),super(null,s,r,o,a,c,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xd=new _n,Mu=new Jo(1,1),_d=new Vo,yd=new ll,vd=new Yo,bu=[],Su=[],wu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fa(i,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),$e(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),$e(e,n)}}function dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),$e(e,n)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mu.compareFunction=ud,r=Mu):r=xd,e.setTexture2D(t||r,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yd,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vd,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_d,s)}function Tx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return cx;case 35666:return lx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return yx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ax(i,t){i.uniform1fv(this.addr,t)}function Ex(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function Cx(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function Rx(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function Ix(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Px(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dx(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fx(i,t){i.uniform1iv(this.addr,t)}function Lx(i,t){i.uniform2iv(this.addr,t)}function Ux(i,t){i.uniform3iv(this.addr,t)}function Nx(i,t){i.uniform4iv(this.addr,t)}function Bx(i,t){i.uniform1uiv(this.addr,t)}function zx(i,t){i.uniform2uiv(this.addr,t)}function Ox(i,t){i.uniform3uiv(this.addr,t)}function kx(i,t){i.uniform4uiv(this.addr,t)}function Vx(i,t,e){let n=this.cache,s=t.length,r=fa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xd,r[o])}function Gx(i,t,e){let n=this.cache,s=t.length,r=fa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yd,r[o])}function Hx(i,t,e){let n=this.cache,s=t.length,r=fa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vd,r[o])}function Wx(i,t,e){let n=this.cache,s=t.length,r=fa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_d,r[o])}function Xx(i){switch(i){case 5126:return Ax;case 35664:return Ex;case 35665:return Cx;case 35666:return Rx;case 35674:return Ix;case 35675:return Px;case 35676:return Dx;case 5124:case 35670:return Fx;case 35667:case 35671:return Lx;case 35668:case 35672:return Ux;case 35669:case 35673:return Nx;case 5125:return Bx;case 36294:return zx;case 36295:return Ox;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}var dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}},fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Eu(i,t){i.seq.push(t),i.map[t.id]=t}function qx(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),o=pc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Eu(e,h===void 0?new dl(a,i,t):new fl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new pl(a),Eu(e,f)),e=f}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);qx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yx=37297,Zx=0;function $x(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ru=new ie;function Jx(i){me._getMatrix(Ru,me.workingColorSpace,i);let t=`mat3( ${Ru.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case da:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$x(i.getShaderSource(t),o)}else return s}function Kx(i,t){let e=Jx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qx(i,t){let e;switch(t){case cp:e="Linear";break;case lp:e="Reinhard";break;case hp:e="Cineon";break;case up:e="ACESFilmic";break;case fp:e="AgX";break;case Hl:e="Neutral";break;case dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ao=new I;function jx(){me.getLuminanceCoefficients(Ao);let i=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function e_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Mr(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(i_,r_)}var s_=new Map;function r_(i,t){let e=oe[t];if(e===void 0){let n=s_.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ml(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(i){return i.replace(o_,a_)}function a_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function c_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function l_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case Js:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Js&&(t="ENVMAP_MODE_REFRACTION"),t}function u_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ju:t="ENVMAP_BLENDING_MULTIPLY";break;case op:t="ENVMAP_BLENDING_MIX";break;case ap:t="ENVMAP_BLENDING_ADD";break}return t}function d_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function f_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=c_(e),h=l_(e),d=h_(e),f=u_(e),u=d_(e),l=t_(e),p=e_(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Mr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Mr).join(`
`),m.length>0&&(m+=`
`)):(g=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Kx("linearToOutputTexel",e.outputColorSpace),jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),o=ml(o),o=Pu(o,e),o=Du(o,e),a=ml(a),a=Pu(a,e),a=Du(a,e),o=Fu(o),a=Fu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+g+o,_=v+m+a,F=Cu(s,s.VERTEX_SHADER,b),S=Cu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,F),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(F).trim(),L=s.getShaderInfoLog(S).trim(),k=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,F,S);else{let $=Iu(s,F,"vertex"),G=Iu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+$+`
`+G)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(P===""||L==="")&&(B=!1);B&&(E.diagnostics={runnable:k,programLog:R,vertexShader:{log:P,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(F),s.deleteShader(S),w=new Ys(s,x),M=n_(s,x)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Yx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=S,this}var p_=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xl(t),e.set(t,n)),n}},xl=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(i,t,e,n,s,r,o){let a=new Ho,c=new gl,h=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,l=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return h.add(M),M===0?"uv":`uv${M}`}function g(M,y,E,R,P){let L=R.fog,k=P.geometry,B=M.isMeshStandardMaterial?R.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),G=$&&$.mapping===ua?$.image.height:null,K=p[M.type];M.precision!==null&&(l=s.getMaxPrecision(M.precision),l!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",l,"instead."));let ct=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=ct!==void 0?ct.length:0,Ft=0;k.morphAttributes.position!==void 0&&(Ft=1),k.morphAttributes.normal!==void 0&&(Ft=2),k.morphAttributes.color!==void 0&&(Ft=3);let rt,H,j,_t;if(K){let Z=Kn[K];rt=Z.vertexShader,H=Z.fragmentShader}else rt=M.vertexShader,H=M.fragmentShader,c.update(M),j=c.getVertexShaderID(M),_t=c.getFragmentShaderID(M);let at=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,Nt=P.isBatchedMesh===!0,Jt=!!M.map,et=!!M.matcap,gt=!!$,U=!!M.aoMap,Et=!!M.lightMap,ot=!!M.bumpMap,St=!!M.normalMap,xt=!!M.displacementMap,kt=!!M.emissiveMap,At=!!M.metalnessMap,D=!!M.roughnessMap,A=M.anisotropy>0,V=M.clearcoat>0,J=M.dispersion>0,it=M.iridescence>0,Q=M.sheen>0,Pt=M.transmission>0,ft=A&&!!M.anisotropyMap,Mt=V&&!!M.clearcoatMap,Kt=V&&!!M.clearcoatNormalMap,ht=V&&!!M.clearcoatRoughnessMap,vt=it&&!!M.iridescenceMap,Y=it&&!!M.iridescenceThicknessMap,yt=Q&&!!M.sheenColorMap,nt=Q&&!!M.sheenRoughnessMap,bt=!!M.specularMap,It=!!M.specularColorMap,Wt=!!M.specularIntensityMap,N=Pt&&!!M.transmissionMap,st=Pt&&!!M.thicknessMap,X=!!M.gradientMap,tt=!!M.alphaMap,wt=M.alphaTest>0,Tt=!!M.alphaHash,Yt=!!M.extensions,ve=Bi;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Be={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:rt,fragmentShader:H,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:_t,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:l,batching:Nt,batchingColor:Nt&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:rr,alphaToCoverage:!!M.alphaToCoverage,map:Jt,matcap:et,envMap:gt,envMapMode:gt&&$.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:Et,bumpMap:ot,normalMap:St,displacementMap:u&&xt,emissiveMap:kt,normalMapObjectSpace:St&&M.normalMapType===_p,normalMapTangentSpace:St&&M.normalMapType===Jl,metalnessMap:At,roughnessMap:D,anisotropy:A,anisotropyMap:ft,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ht,dispersion:J,iridescence:it,iridescenceMap:vt,iridescenceThicknessMap:Y,sheen:Q,sheenColorMap:yt,sheenRoughnessMap:nt,specularMap:bt,specularColorMap:It,specularIntensityMap:Wt,transmission:Pt,transmissionMap:N,thicknessMap:st,gradientMap:X,opaque:M.transparent===!1&&M.blending===Ws&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:wt,alphaHash:Tt,combine:M.combine,mapUv:Jt&&x(M.map.channel),aoMapUv:U&&x(M.aoMap.channel),lightMapUv:Et&&x(M.lightMap.channel),bumpMapUv:ot&&x(M.bumpMap.channel),normalMapUv:St&&x(M.normalMap.channel),displacementMapUv:xt&&x(M.displacementMap.channel),emissiveMapUv:kt&&x(M.emissiveMap.channel),metalnessMapUv:At&&x(M.metalnessMap.channel),roughnessMapUv:D&&x(M.roughnessMap.channel),anisotropyMapUv:ft&&x(M.anisotropyMap.channel),clearcoatMapUv:Mt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:nt&&x(M.sheenRoughnessMap.channel),specularMapUv:bt&&x(M.specularMap.channel),specularColorMapUv:It&&x(M.specularColorMap.channel),specularIntensityMapUv:Wt&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:st&&x(M.thicknessMap.channel),alphaMapUv:tt&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(St||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Jt||tt),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ut,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Jt&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===Se,decodeVideoTextureEmissive:kt&&M.emissiveMap.isVideoTexture===!0&&me.getTransfer(M.emissiveMap.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Oe,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Yt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&M.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Be.vertexUv1s=h.has(1),Be.vertexUv2s=h.has(2),Be.vertexUv3s=h.has(3),h.clear(),Be}function m(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)y.push(E),y.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(v(y,M),b(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function v(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=p[M.type],E;if(y){let R=Kn[y];E=rm.clone(R.uniforms)}else E=M.uniforms;return E}function F(M,y){let E;for(let R=0,P=d.length;R<P;R++){let L=d[R];if(L.cacheKey===y){E=L,++E.usedTimes;break}}return E===void 0&&(E=new f_(i,y,M,r),d.push(E)),E}function S(M){if(--M.usedTimes===0){let y=d.indexOf(M);d[y]=d[d.length-1],d.pop(),M.destroy()}}function T(M){c.remove(M)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:F,releaseProgram:S,releaseShaderCache:T,programs:d,dispose:w}}function g_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function x_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,l,p,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:l,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=l,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,u,l,p,x,g){let m=o(f,u,l,p,x,g);l.transmission>0?n.push(m):l.transparent===!0?s.push(m):e.push(m)}function c(f,u,l,p,x,g){let m=o(f,u,l,p,x,g);l.transmission>0?n.unshift(m):l.transparent===!0?s.unshift(m):e.unshift(m)}function h(f,u){e.length>1&&e.sort(f||x_),n.length>1&&n.sort(u||Uu),s.length>1&&s.sort(u||Uu)}function d(){for(let f=t,u=i.length;f<u;f++){let l=i[f];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function __(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nu,i.set(n,[o])):s>=r.length?(o=new Nu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new mt};break;case"SpotLight":e={position:new I,direction:new I,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function v_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var M_=0;function b_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function S_(i){let t=new y_,e=v_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new I);let s=new I,r=new te,o=new te;function a(h){let d=0,f=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let l=0,p=0,x=0,g=0,m=0,v=0,b=0,_=0,F=0,S=0,T=0;h.sort(b_);for(let M=0,y=h.length;M<y;M++){let E=h[M],R=E.color,P=E.intensity,L=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=R.r*P,f+=R.g*P,u+=R.b*P;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],P);T++}else if(E.isDirectionalLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let $=E.shadow,G=e.get(E);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[l]=G,n.directionalShadowMap[l]=k,n.directionalShadowMatrix[l]=E.shadow.matrix,v++}n.directional[l]=B,l++}else if(E.isSpotLight){let B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(R).multiplyScalar(P),B.distance=L,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[x]=B;let $=E.shadow;if(E.map&&(n.spotLightMap[F]=E.map,F++,$.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[x]=$.matrix,E.castShadow){let G=e.get(E);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=k,_++}x++}else if(E.isRectAreaLight){let B=t.get(E);B.color.copy(R).multiplyScalar(P),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=B,g++}else if(E.isPointLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let $=E.shadow,G=e.get(E);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=E.shadow.matrix,b++}n.point[p]=B,p++}else if(E.isHemisphereLight){let B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(P),B.groundColor.copy(E.groundColor).multiplyScalar(P),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.directionalLength!==l||w.pointLength!==p||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==m||w.numDirectionalShadows!==v||w.numPointShadows!==b||w.numSpotShadows!==_||w.numSpotMaps!==F||w.numLightProbes!==T)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+F-S,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,w.directionalLength=l,w.pointLength=p,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=m,w.numDirectionalShadows=v,w.numPointShadows=b,w.numSpotShadows=_,w.numSpotMaps=F,w.numLightProbes=T,n.version=M_++)}function c(h,d){let f=0,u=0,l=0,p=0,x=0,g=d.matrixWorldInverse;for(let m=0,v=h.length;m<v;m++){let b=h[m];if(b.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(b.isSpotLight){let _=n.spot[l];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),l++}else if(b.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Bu(i){let t=new S_(i),e=[],n=[];function s(d){h.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function w_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bu(i),t.set(s,[a])):r>=o.length?(a=new Bu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _l=class extends Gi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends Gi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`;function E_(i,t,e){let n=new Ir,s=new dt,r=new dt,o=new _e,a=new _l({depthPacking:xp}),c=new yl,h={},d=e.maxTextureSize,f={[Oi]:je,[je]:Oi,[Oe]:Oe},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),l=u.clone();l.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let m=this.type;this.render=function(S,T,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ni),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=m!==mi&&this.type===mi,L=m===mi&&this.type!==mi;for(let k=0,B=S.length;k<B;k++){let $=S[k],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();if(s.multiply(K),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/K.x),s.x=r.x*K.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/K.y),s.y=r.y*K.y,G.mapSize.y=r.y)),G.map===null||P===!0||L===!0){let lt=this.type!==mi?{minFilter:Tn,magFilter:Tn}:{};G.map!==null&&G.map.dispose(),G.map=new Vn(s.x,s.y,lt),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let ct=G.getViewportCount();for(let lt=0;lt<ct;lt++){let Ft=G.getViewport(lt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),R.viewport(o),G.updateMatrices($,lt),n=G.getFrustum(),_(T,w,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===mi&&v(G,w),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,y,E)};function v(S,T){let w=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,l.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,l.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Vn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,w,u,x,null),l.uniforms.shadow_pass.value=S.mapPass.texture,l.uniforms.resolution.value=S.mapSize,l.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,w,l,x,null)}function b(S,T,w,M){let y=null,E=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)y=E;else if(y=w.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let R=y.uuid,P=T.uuid,L=h[R];L===void 0&&(L={},h[R]=L);let k=L[P];k===void 0&&(k=y.clone(),L[P]=k,T.addEventListener("dispose",F)),y=k}if(y.visible=T.visible,y.wireframe=T.wireframe,M===mi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let R=i.properties.get(y);R.light=w}return y}function _(S,T,w,M,y){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===mi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let P=t.update(S),L=S.material;if(Array.isArray(L)){let k=P.groups;for(let B=0,$=k.length;B<$;B++){let G=k[B],K=L[G.materialIndex];if(K&&K.visible){let ct=b(S,K,M,y);S.onBeforeShadow(i,S,T,w,P,ct,G),i.renderBufferDirect(w,null,P,ct,S,G),S.onAfterShadow(i,S,T,w,P,ct,G)}}}else if(L.visible){let k=b(S,L,M,y);S.onBeforeShadow(i,S,T,w,P,k,null),i.renderBufferDirect(w,null,P,k,S,null),S.onAfterShadow(i,S,T,w,P,k,null)}}let R=S.children;for(let P=0,L=R.length;P<L;P++)_(R[P],T,w,M,y)}function F(S){S.target.removeEventListener("dispose",F);for(let w in h){let M=h[w],y=S.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var C_={[wc]:Tc,[Ac]:Rc,[Ec]:Ic,[Zs]:Cc,[Tc]:wc,[Rc]:Ac,[Ic]:Ec,[Cc]:Zs};function R_(i,t){function e(){let N=!1,st=new _e,X=null,tt=new _e(0,0,0,0);return{setMask:function(wt){X!==wt&&!N&&(i.colorMask(wt,wt,wt,wt),X=wt)},setLocked:function(wt){N=wt},setClear:function(wt,Tt,Yt,ve,Be){Be===!0&&(wt*=ve,Tt*=ve,Yt*=ve),st.set(wt,Tt,Yt,ve),tt.equals(st)===!1&&(i.clearColor(wt,Tt,Yt,ve),tt.copy(st))},reset:function(){N=!1,X=null,tt.set(-1,0,0,0)}}}function n(){let N=!1,st=!1,X=null,tt=null,wt=null;return{setReversed:function(Tt){if(st!==Tt){let Yt=t.get("EXT_clip_control");st?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let ve=wt;wt=null,this.setClear(ve)}st=Tt},getReversed:function(){return st},setTest:function(Tt){Tt?at(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Tt){X!==Tt&&!N&&(i.depthMask(Tt),X=Tt)},setFunc:function(Tt){if(st&&(Tt=C_[Tt]),tt!==Tt){switch(Tt){case wc:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Cc:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){wt!==Tt&&(st&&(Tt=1-Tt),i.clearDepth(Tt),wt=Tt)},reset:function(){N=!1,X=null,tt=null,wt=null,st=!1}}}function s(){let N=!1,st=null,X=null,tt=null,wt=null,Tt=null,Yt=null,ve=null,Be=null;return{setTest:function(Z){N||(Z?at(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Z){st!==Z&&!N&&(i.stencilMask(Z),st=Z)},setFunc:function(Z,ut,Ht){(X!==Z||tt!==ut||wt!==Ht)&&(i.stencilFunc(Z,ut,Ht),X=Z,tt=ut,wt=Ht)},setOp:function(Z,ut,Ht){(Tt!==Z||Yt!==ut||ve!==Ht)&&(i.stencilOp(Z,ut,Ht),Tt=Z,Yt=ut,ve=Ht)},setLocked:function(Z){N=Z},setClear:function(Z){Be!==Z&&(i.clearStencil(Z),Be=Z)},reset:function(){N=!1,st=null,X=null,tt=null,wt=null,Tt=null,Yt=null,ve=null,Be=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,d={},f={},u=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,b=null,_=null,F=null,S=null,T=new mt(0,0,0),w=0,M=!1,y=null,E=null,R=null,P=null,L=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=$>=2);let K=null,ct={},lt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),rt=new _e().fromArray(lt),H=new _e().fromArray(Ft);function j(N,st,X,tt){let wt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(N,Tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<X;Yt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(st+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Tt}let _t={};_t[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(Zs),ot(!1),St(Bh),at(i.CULL_FACE),U(Ni);function at(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function Ut(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function Ot(N,st){return f[N]!==st?(i.bindFramebuffer(N,st),f[N]=st,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=st),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Nt(N,st){let X=l,tt=!1;if(N){X=u.get(st),X===void 0&&(X=[],u.set(st,X));let wt=N.textures;if(X.length!==wt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Yt=wt.length;Tt<Yt;Tt++)X[Tt]=i.COLOR_ATTACHMENT0+Tt;X.length=wt.length,tt=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,tt=!0);tt&&i.drawBuffers(X)}function Jt(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let et={[cs]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};et[Xf]=i.MIN,et[qf]=i.MAX;let gt={[Yf]:i.ZERO,[Zf]:i.ONE,[$f]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Kf]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[tp]:i.ONE_MINUS_DST_COLOR,[Qf]:i.ONE_MINUS_DST_ALPHA,[np]:i.CONSTANT_COLOR,[ip]:i.ONE_MINUS_CONSTANT_COLOR,[sp]:i.CONSTANT_ALPHA,[rp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(N,st,X,tt,wt,Tt,Yt,ve,Be,Z){if(N===Ni){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),N!==Gf){if(N!==g||Z!==M){if((m!==cs||_!==cs)&&(i.blendEquation(i.FUNC_ADD),m=cs,_=cs),Z)switch(N){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zh:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,b=null,F=null,S=null,T.set(0,0,0),w=0,g=N,M=Z}return}wt=wt||st,Tt=Tt||X,Yt=Yt||tt,(st!==m||wt!==_)&&(i.blendEquationSeparate(et[st],et[wt]),m=st,_=wt),(X!==v||tt!==b||Tt!==F||Yt!==S)&&(i.blendFuncSeparate(gt[X],gt[tt],gt[Tt],gt[Yt]),v=X,b=tt,F=Tt,S=Yt),(ve.equals(T)===!1||Be!==w)&&(i.blendColor(ve.r,ve.g,ve.b,Be),T.copy(ve),w=Be),g=N,M=!1}function Et(N,st){N.side===Oe?Ut(i.CULL_FACE):at(i.CULL_FACE);let X=N.side===je;st&&(X=!X),ot(X),N.blending===Ws&&N.transparent===!1?U(Ni):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let tt=N.stencilWrite;a.setTest(tt),tt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function St(N){N!==kf?(at(i.CULL_FACE),N!==E&&(N===Bh?i.cullFace(i.BACK):N===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),E=N}function xt(N){N!==R&&(B&&i.lineWidth(N),R=N)}function kt(N,st,X){N?(at(i.POLYGON_OFFSET_FILL),(P!==st||L!==X)&&(i.polygonOffset(st,X),P=st,L=X)):Ut(i.POLYGON_OFFSET_FILL)}function At(N){N?at(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function D(N){N===void 0&&(N=i.TEXTURE0+k-1),K!==N&&(i.activeTexture(N),K=N)}function A(N,st,X){X===void 0&&(K===null?X=i.TEXTURE0+k-1:X=K);let tt=ct[X];tt===void 0&&(tt={type:void 0,texture:void 0},ct[X]=tt),(tt.type!==N||tt.texture!==st)&&(K!==X&&(i.activeTexture(X),K=X),i.bindTexture(N,st||_t[N]),tt.type=N,tt.texture=st)}function V(){let N=ct[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(N){rt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),rt.copy(N))}function nt(N){H.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),H.copy(N))}function bt(N,st){let X=h.get(st);X===void 0&&(X=new WeakMap,h.set(st,X));let tt=X.get(N);tt===void 0&&(tt=i.getUniformBlockIndex(st,N.name),X.set(N,tt))}function It(N,st){let tt=h.get(st).get(N);c.get(st)!==tt&&(i.uniformBlockBinding(st,tt,N.__bindingPointIndex),c.set(st,tt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},K=null,ct={},f={},u=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,b=null,_=null,F=null,S=null,T=new mt(0,0,0),w=0,M=!1,y=null,E=null,R=null,P=null,L=null,rt.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Ut,bindFramebuffer:Ot,drawBuffers:Nt,useProgram:Jt,setBlending:U,setMaterial:Et,setFlipSided:ot,setCullFace:St,setLineWidth:xt,setPolygonOffset:kt,setScissorTest:At,activeTexture:D,bindTexture:A,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:vt,texImage3D:Y,updateUBOMapping:bt,uniformBlockBinding:It,texStorage2D:Kt,texStorage3D:ht,texSubImage2D:Q,texSubImage3D:Pt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Mt,scissor:yt,viewport:nt,reset:Wt}}function zu(i,t,e,n){let s=I_(n);switch(e){case sd:return i*t;case od:return i*t;case ad:return i*t*2;case cd:return i*t/s.components*s.byteLength;case Yl:return i*t/s.components*s.byteLength;case ld:return i*t*2/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case rd:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case $l:return i*t*4/s.components*s.byteLength;case Do:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case Lc:case Nc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case No:case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hd:case il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I_(i){switch(i){case vi:case ed:return{byteLength:1,components:1};case Cr:case nd:case kr:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case ds:case Wl:case Qn:return{byteLength:4,components:1};case id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function P_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new dt,d=new WeakMap,f,u=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return l?new OffscreenCanvas(D,A):Oo("canvas")}function x(D,A,V){let J=1,it=At(D);if((it.width>V||it.height>V)&&(J=V/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Q=Math.floor(J*it.width),Pt=Math.floor(J*it.height);f===void 0&&(f=p(Q,Pt));let ft=A?p(Q,Pt):f;return ft.width=Q,ft.height=Pt,ft.getContext("2d").drawImage(D,0,0,Q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Pt+")."),ft}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,A,V,J,it=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=A;if(A===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),A===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),A===i.RGBA){let Pt=it?da:me.getTransfer(J);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Pt===Se?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(D,A){let V;return D?A===null||A===ds||A===Ks?V=i.DEPTH24_STENCIL8:A===Qn?V=i.DEPTH32F_STENCIL8:A===Cr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ds||A===Ks?V=i.DEPTH_COMPONENT24:A===Qn?V=i.DEPTH_COMPONENT32F:A===Cr&&(V=i.DEPTH_COMPONENT16),V}function F(D,A){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Tn&&D.minFilter!==wn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function S(D){let A=D.target;A.removeEventListener("dispose",S),w(A),A.isVideoTexture&&d.delete(A)}function T(D){let A=D.target;A.removeEventListener("dispose",T),y(A)}function w(D){let A=n.get(D);if(A.__webglInit===void 0)return;let V=D.source,J=u.get(V);if(J){let it=J[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&M(D),Object.keys(J).length===0&&u.delete(V)}n.remove(D)}function M(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let V=D.source,J=u.get(V);delete J[A.__cacheKey],o.memory.textures--}function y(D){let A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let it=0;it<A.__webglFramebuffer[J].length;it++)i.deleteFramebuffer(A.__webglFramebuffer[J][it]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=D.textures;for(let J=0,it=V.length;J<it;J++){let Q=n.get(V[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(D)}let E=0;function R(){E=0}function P(){let D=E;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),E+=1,D}function L(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function k(D,A){let V=n.get(D);if(D.isVideoTexture&&xt(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){let J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(V,D,A);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function B(D,A){let V=n.get(D);if(D.version>0&&V.__version!==D.version){H(V,D,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function $(D,A){let V=n.get(D);if(D.version>0&&V.__version!==D.version){H(V,D,A);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function G(D,A){let V=n.get(D);if(D.version>0&&V.__version!==D.version){j(V,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}let K={[Er]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Fc]:i.MIRRORED_REPEAT},ct={[Tn]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},lt={[yp]:i.NEVER,[Tp]:i.ALWAYS,[vp]:i.LESS,[ud]:i.LEQUAL,[Mp]:i.EQUAL,[wp]:i.GEQUAL,[bp]:i.GREATER,[Sp]:i.NOTEQUAL};function Ft(D,A){if(A.type===Qn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===wn||A.magFilter===Va||A.magFilter===ro||A.magFilter===us||A.minFilter===wn||A.minFilter===Va||A.minFilter===ro||A.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,K[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,K[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,K[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ct[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ct[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tn||A.minFilter!==ro&&A.minFilter!==us||A.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function rt(D,A){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",S));let J=A.source,it=u.get(J);it===void 0&&(it={},u.set(J,it));let Q=L(A);if(Q!==D.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[Q].usedTimes++;let Pt=it[D.__cacheKey];Pt!==void 0&&(it[D.__cacheKey].usedTimes--,Pt.usedTimes===0&&M(A)),D.__cacheKey=Q,D.__webglTexture=it[Q].texture}return V}function H(D,A,V){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);let it=rt(D,A),Q=A.source;e.bindTexture(J,D.__webglTexture,i.TEXTURE0+V);let Pt=n.get(Q);if(Q.version!==Pt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);let ft=me.getPrimaries(me.workingColorSpace),Mt=A.colorSpace===Ui?null:me.getPrimaries(A.colorSpace),Kt=A.colorSpace===Ui||ft===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ht=x(A.image,!1,s.maxTextureSize);ht=kt(A,ht);let vt=r.convert(A.format,A.colorSpace),Y=r.convert(A.type),yt=b(A.internalFormat,vt,Y,A.colorSpace,A.isVideoTexture);Ft(J,A);let nt,bt=A.mipmaps,It=A.isVideoTexture!==!0,Wt=Pt.__version===void 0||it===!0,N=Q.dataReady,st=F(A,ht);if(A.isDepthTexture)yt=_(A.format===Qs,A.type),Wt&&(It?e.texStorage2D(i.TEXTURE_2D,1,yt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,yt,ht.width,ht.height,0,vt,Y,null));else if(A.isDataTexture)if(bt.length>0){It&&Wt&&e.texStorage2D(i.TEXTURE_2D,st,yt,bt[0].width,bt[0].height);for(let X=0,tt=bt.length;X<tt;X++)nt=bt[X],It?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,nt.width,nt.height,vt,Y,nt.data):e.texImage2D(i.TEXTURE_2D,X,yt,nt.width,nt.height,0,vt,Y,nt.data);A.generateMipmaps=!1}else It?(Wt&&e.texStorage2D(i.TEXTURE_2D,st,yt,ht.width,ht.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,vt,Y,ht.data)):e.texImage2D(i.TEXTURE_2D,0,yt,ht.width,ht.height,0,vt,Y,ht.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){It&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,yt,bt[0].width,bt[0].height,ht.depth);for(let X=0,tt=bt.length;X<tt;X++)if(nt=bt[X],A.format!==Pn)if(vt!==null)if(It){if(N)if(A.layerUpdates.size>0){let wt=zu(nt.width,nt.height,A.format,A.type);for(let Tt of A.layerUpdates){let Yt=nt.data.subarray(Tt*wt/nt.data.BYTES_PER_ELEMENT,(Tt+1)*wt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,Tt,nt.width,nt.height,1,vt,Yt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,nt.width,nt.height,ht.depth,vt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,yt,nt.width,nt.height,ht.depth,0,nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,nt.width,nt.height,ht.depth,vt,Y,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,yt,nt.width,nt.height,ht.depth,0,vt,Y,nt.data)}else{It&&Wt&&e.texStorage2D(i.TEXTURE_2D,st,yt,bt[0].width,bt[0].height);for(let X=0,tt=bt.length;X<tt;X++)nt=bt[X],A.format!==Pn?vt!==null?It?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,nt.width,nt.height,vt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,yt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,nt.width,nt.height,vt,Y,nt.data):e.texImage2D(i.TEXTURE_2D,X,yt,nt.width,nt.height,0,vt,Y,nt.data)}else if(A.isDataArrayTexture)if(It){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,yt,ht.width,ht.height,ht.depth),N)if(A.layerUpdates.size>0){let X=zu(ht.width,ht.height,A.format,A.type);for(let tt of A.layerUpdates){let wt=ht.data.subarray(tt*X/ht.data.BYTES_PER_ELEMENT,(tt+1)*X/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ht.width,ht.height,1,vt,Y,wt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,vt,Y,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,ht.width,ht.height,ht.depth,0,vt,Y,ht.data);else if(A.isData3DTexture)It?(Wt&&e.texStorage3D(i.TEXTURE_3D,st,yt,ht.width,ht.height,ht.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,vt,Y,ht.data)):e.texImage3D(i.TEXTURE_3D,0,yt,ht.width,ht.height,ht.depth,0,vt,Y,ht.data);else if(A.isFramebufferTexture){if(Wt)if(It)e.texStorage2D(i.TEXTURE_2D,st,yt,ht.width,ht.height);else{let X=ht.width,tt=ht.height;for(let wt=0;wt<st;wt++)e.texImage2D(i.TEXTURE_2D,wt,yt,X,tt,0,vt,Y,null),X>>=1,tt>>=1}}else if(bt.length>0){if(It&&Wt){let X=At(bt[0]);e.texStorage2D(i.TEXTURE_2D,st,yt,X.width,X.height)}for(let X=0,tt=bt.length;X<tt;X++)nt=bt[X],It?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,vt,Y,nt):e.texImage2D(i.TEXTURE_2D,X,yt,vt,Y,nt);A.generateMipmaps=!1}else if(It){if(Wt){let X=At(ht);e.texStorage2D(i.TEXTURE_2D,st,yt,X.width,X.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Y,ht)}else e.texImage2D(i.TEXTURE_2D,0,yt,vt,Y,ht);g(A)&&m(J),Pt.__version=Q.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function j(D,A,V){if(A.image.length!==6)return;let J=rt(D,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);let Q=n.get(it);if(it.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let Pt=me.getPrimaries(me.workingColorSpace),ft=A.colorSpace===Ui?null:me.getPrimaries(A.colorSpace),Mt=A.colorSpace===Ui||Pt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Kt=A.isCompressedTexture||A.image[0].isCompressedTexture,ht=A.image[0]&&A.image[0].isDataTexture,vt=[];for(let tt=0;tt<6;tt++)!Kt&&!ht?vt[tt]=x(A.image[tt],!0,s.maxCubemapSize):vt[tt]=ht?A.image[tt].image:A.image[tt],vt[tt]=kt(A,vt[tt]);let Y=vt[0],yt=r.convert(A.format,A.colorSpace),nt=r.convert(A.type),bt=b(A.internalFormat,yt,nt,A.colorSpace),It=A.isVideoTexture!==!0,Wt=Q.__version===void 0||J===!0,N=it.dataReady,st=F(A,Y);Ft(i.TEXTURE_CUBE_MAP,A);let X;if(Kt){It&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,st,bt,Y.width,Y.height);for(let tt=0;tt<6;tt++){X=vt[tt].mipmaps;for(let wt=0;wt<X.length;wt++){let Tt=X[wt];A.format!==Pn?yt!==null?It?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,Tt.width,Tt.height,yt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,Tt.width,Tt.height,yt,nt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,bt,Tt.width,Tt.height,0,yt,nt,Tt.data)}}}else{if(X=A.mipmaps,It&&Wt){X.length>0&&st++;let tt=At(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,st,bt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ht){It?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,vt[tt].width,vt[tt].height,yt,nt,vt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,bt,vt[tt].width,vt[tt].height,0,yt,nt,vt[tt].data);for(let wt=0;wt<X.length;wt++){let Yt=X[wt].image[tt].image;It?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,Yt.width,Yt.height,yt,nt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,bt,Yt.width,Yt.height,0,yt,nt,Yt.data)}}else{It?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt,nt,vt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,bt,yt,nt,vt[tt]);for(let wt=0;wt<X.length;wt++){let Tt=X[wt];It?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,yt,nt,Tt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,bt,yt,nt,Tt.image[tt])}}}g(A)&&m(i.TEXTURE_CUBE_MAP),Q.__version=it.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function _t(D,A,V,J,it,Q){let Pt=r.convert(V.format,V.colorSpace),ft=r.convert(V.type),Mt=b(V.internalFormat,Pt,ft,V.colorSpace),Kt=n.get(A),ht=n.get(V);if(ht.__renderTarget=A,!Kt.__hasExternalTextures){let vt=Math.max(1,A.width>>Q),Y=Math.max(1,A.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,Mt,vt,Y,A.depth,0,Pt,ft,null):e.texImage2D(it,Q,Mt,vt,Y,0,Pt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),St(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,it,ht.__webglTexture,0,ot(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,it,ht.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(D,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let J=A.depthTexture,it=J&&J.isDepthTexture?J.type:null,Q=_(A.stencilBuffer,it),Pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=ot(A);St(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Q,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,D)}else{let J=A.textures;for(let it=0;it<J.length;it++){let Q=J[it],Pt=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),Mt=b(Q.internalFormat,Pt,ft,Q.colorSpace),Kt=ot(A);V&&St(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Mt,A.width,A.height):St(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Mt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let it=J.__webglTexture,Q=ot(A);if(A.depthTexture.format===Xs)St(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(A.depthTexture.format===Qs)St(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ot(D){let A=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=J}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ut(A.__webglFramebuffer,D)}else if(V){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),at(A.__webglDepthbuffer[J],D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),at(A.__webglDepthbuffer,D,!1);else{let J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(D,A,V){let J=n.get(D);A!==void 0&&_t(J.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ot(D)}function Jt(D){let A=D.texture,V=n.get(D),J=n.get(A);D.addEventListener("dispose",T);let it=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let Mt=0;Mt<A.mipmaps.length;Mt++)V.__webglFramebuffer[ft][Mt]=i.createFramebuffer()}else V.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)V.__webglFramebuffer[ft]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ft=0,Mt=it.length;ft<Mt;ft++){let Kt=n.get(it[ft]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&St(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){let Mt=it[ft];V.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);let Kt=r.convert(Mt.format,Mt.colorSpace),ht=r.convert(Mt.type),vt=b(Mt.internalFormat,Kt,ht,Mt.colorSpace,D.isXRRenderTarget===!0),Y=ot(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,vt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),at(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)_t(V.__webglFramebuffer[ft][Mt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Mt);else _t(V.__webglFramebuffer[ft],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ft=0,Mt=it.length;ft<Mt;ft++){let Kt=it[ft],ht=n.get(Kt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),Ft(i.TEXTURE_2D,Kt),_t(V.__webglFramebuffer,D,Kt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),g(Kt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),Ft(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)_t(V.__webglFramebuffer[Mt],D,A,i.COLOR_ATTACHMENT0,ft,Mt);else _t(V.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,ft,0);g(A)&&m(ft),e.unbindTexture()}D.depthBuffer&&Ot(D)}function et(D){let A=D.textures;for(let V=0,J=A.length;V<J;V++){let it=A[V];if(g(it)){let Q=v(D),Pt=n.get(it).__webglTexture;e.bindTexture(Q,Pt),m(Q),e.unbindTexture()}}}let gt=[],U=[];function Et(D){if(D.samples>0){if(St(D)===!1){let A=D.textures,V=D.width,J=D.height,it=i.COLOR_BUFFER_BIT,Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(D),ft=A.length>1;if(ft)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Mt]);let Kt=n.get(A[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,it,i.NEAREST),c===!0&&(gt.length=0,U.length=0,gt.push(i.COLOR_ATTACHMENT0+Mt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(gt.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Mt]);let Kt=n.get(A[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ot(D){return Math.min(s.maxSamples,D.samples)}function St(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xt(D){let A=o.render.frame;d.get(D)!==A&&(d.set(D,A),D.update())}function kt(D,A){let V=D.colorSpace,J=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==rr&&V!==Ui&&(me.getTransfer(V)===Se?(J!==Pn||it!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function At(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Nt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=St}function D_(i,t){function e(n,s=Ui){let r,o=me.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return i.BYTE;if(n===nd)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===sd)return i.ALPHA;if(n===rd)return i.RGB;if(n===Pn)return i.RGBA;if(n===od)return i.LUMINANCE;if(n===ad)return i.LUMINANCE_ALPHA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===Qs)return i.DEPTH_STENCIL;if(n===cd)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===ld)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===Do||n===Fo||n===Lo||n===Uo)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Uc||n===Nc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Oc||n===kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===Oc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c||n===Jc||n===Kc||n===Qc||n===jc||n===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===el||n===nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===il||n===sl||n===rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},le=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},F_={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=d.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&u>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},L_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,Ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new _n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:L_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,d=null,f=null,u=null,l=null,p=null,x=new Ml,g=e.getContextAttributes(),m=null,v=null,b=[],_=[],F=new dt,S=null,T=new sn;T.viewport=new _e;let w=new sn;w.viewport=new _e;let M=[T,w],y=new vl,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=b[H];return j===void 0&&(j=new wr,b[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=b[H];return j===void 0&&(j=new wr,b[H]=j),j.getGripSpace()},this.getHand=function(H){let j=b[H];return j===void 0&&(j=new wr,b[H]=j),j.getHandSpace()};function P(H){let j=_.indexOf(H.inputSource);if(j===-1)return;let _t=b[j];_t!==void 0&&(_t.update(H.inputSource,H.frame,h||o),_t.dispatchEvent({type:H.type,data:H.inputSource}))}function L(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",k);for(let H=0;H<b.length;H++){let j=_[H];j!==null&&(_[H]=null,b[H].disconnect(j))}E=null,R=null,x.reset(),t.setRenderTarget(m),l=null,u=null,f=null,s=null,v=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return u!==null?u:l},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",L),s.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let j={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new Vn(l.framebufferWidth,l.framebufferHeight,{format:Pn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,_t=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=g.stencil?Qs:Xs,_t=g.stencil?Ks:ds);let Ut={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Vn(u.textureWidth,u.textureHeight,{format:Pn,type:vi,depthTexture:new Jo(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(H){for(let j=0;j<H.removed.length;j++){let _t=H.removed[j],at=_.indexOf(_t);at>=0&&(_[at]=null,b[at].disconnect(_t))}for(let j=0;j<H.added.length;j++){let _t=H.added[j],at=_.indexOf(_t);if(at===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=_.length){_.push(_t),at=Ot;break}else if(_[Ot]===null){_[Ot]=_t,at=Ot;break}if(at===-1)break}let Ut=b[at];Ut&&Ut.connect(_t)}}let B=new I,$=new I;function G(H,j,_t){B.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(_t.matrixWorld);let at=B.distanceTo($),Ut=j.projectionMatrix.elements,Ot=_t.projectionMatrix.elements,Nt=Ut[14]/(Ut[10]-1),Jt=Ut[14]/(Ut[10]+1),et=(Ut[9]+1)/Ut[5],gt=(Ut[9]-1)/Ut[5],U=(Ut[8]-1)/Ut[0],Et=(Ot[8]+1)/Ot[0],ot=Nt*U,St=Nt*Et,xt=at/(-U+Et),kt=xt*-U;if(j.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(kt),H.translateZ(xt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Ut[10]===-1)H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let At=Nt+xt,D=Jt+xt,A=ot-kt,V=St+(at-kt),J=et*Jt/D*At,it=gt*Jt/D*At;H.projectionMatrix.makePerspective(A,V,J,it,At,D),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function K(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let j=H.near,_t=H.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),y.near=w.near=T.near=j,y.far=w.far=T.far=_t,(E!==y.near||R!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,R=y.far),T.layers.mask=H.layers.mask|2,w.layers.mask=H.layers.mask|4,y.layers.mask=T.layers.mask|w.layers.mask;let at=H.parent,Ut=y.cameras;K(y,at);for(let Ot=0;Ot<Ut.length;Ot++)K(Ut[Ot],at);Ut.length===2?G(y,T,w):y.projectionMatrix.copy(T.projectionMatrix),ct(H,y,at)};function ct(H,j,_t){_t===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(_t.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Rr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&l===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let lt=null;function Ft(H,j){if(d=j.getViewerPose(h||o),p=j,d!==null){let _t=d.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let at=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let Ot=0;Ot<_t.length;Ot++){let Nt=_t[Ot],Jt=null;if(l!==null)Jt=l.getViewport(Nt);else{let gt=f.getViewSubImage(u,Nt);Jt=gt.viewport,Ot===0&&(t.setRenderTargetTextures(v,gt.colorTexture,u.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(v))}let et=M[Ot];et===void 0&&(et=new sn,et.layers.enable(Ot),et.viewport=new _e,M[Ot]=et),et.matrix.fromArray(Nt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Nt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Ot===0&&(y.matrix.copy(et.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push(et)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let Ot=f.getDepthInformation(_t[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let _t=0;_t<b.length;_t++){let at=_[_t],Ut=b[_t];at!==null&&Ut!==void 0&&Ut.update(at,j,h||o)}lt&&lt(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let rt=new gd;rt.setAnimationLoop(Ft),this.setAnimationLoop=function(H){lt=H},this.dispose=function(){}}},os=new Dn,N_=new te;function B_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,md(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&l(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,b):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,_=v.envMapRotation;b&&(g.envMap.value=b,os.copy(_),os.x*=-1,os.y*=-1,os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(os)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let _=b.program;n.uniformBlockBinding(v,_)}function h(v,b){let _=s[v.id];_===void 0&&(p(v),_=d(v),s[v.id]=_,v.addEventListener("dispose",g));let F=b.program;n.updateUBOMapping(v,F);let S=t.render.frame;r[v.id]!==S&&(u(v),r[v.id]=S)}function d(v){let b=f();v.__bindingPointIndex=b;let _=i.createBuffer(),F=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,F,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let b=s[v.id],_=v.uniforms,F=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,T=_.length;S<T;S++){let w=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,y=w.length;M<y;M++){let E=w[M];if(l(E,S,M,F)===!0){let R=E.__offset,P=Array.isArray(E.value)?E.value:[E.value],L=0;for(let k=0;k<P.length;k++){let B=P[k],$=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,R+L,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(v,b,_,F){let S=v.value,T=b+"_"+_;if(F[T]===void 0)return typeof S=="number"||typeof S=="boolean"?F[T]=S:F[T]=S.clone(),!0;{let w=F[T];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return F[T]=S,!0}else if(w.equals(S)===!1)return w.copy(S),!0}return!1}function p(v){let b=v.uniforms,_=0,F=16;for(let T=0,w=b.length;T<w;T++){let M=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,E=M.length;y<E;y++){let R=M[y],P=Array.isArray(R.value)?R.value:[R.value];for(let L=0,k=P.length;L<k;L++){let B=P[L],$=x(B),G=_%F,K=G%$.boundary,ct=G+K;_+=K,ct!==0&&F-ct<$.storage&&(_+=F-ct),R.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=$.storage}}}let S=_%F;return S>0&&(_+=F-S),v.__size=_,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var Ko=class{constructor(t={}){let{canvas:e=Gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=He,this.toneMapping=Bi,this.toneMappingExposure=1;let _=this,F=!1,S=0,T=0,w=null,M=-1,y=null,E=new _e,R=new _e,P=null,L=new mt(0),k=0,B=e.width,$=e.height,G=1,K=null,ct=null,lt=new _e(0,0,B,$),Ft=new _e(0,0,B,$),rt=!1,H=new Ir,j=!1,_t=!1,at=new te,Ut=new te,Ot=new I,Nt=new _e,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function gt(){return w===null?G:1}let U=n;function Et(C,z){return e.getContext(C,z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let z="webgl2";if(U=Et(z,C),U===null)throw Et(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ot,St,xt,kt,At,D,A,V,J,it,Q,Pt,ft,Mt,Kt,ht,vt,Y,yt,nt,bt,It,Wt,N;function st(){ot=new tx(U),ot.init(),It=new D_(U,ot),St=new Zg(U,ot,t,It),xt=new R_(U,ot),St.reverseDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),kt=new ix(U),At=new g_,D=new P_(U,ot,xt,At,St,It,kt),A=new Jg(_),V=new jg(_),J=new hm(U),Wt=new qg(U,J),it=new ex(U,J,kt,Wt),Q=new rx(U,it,J,kt),yt=new sx(U,St,D),ht=new $g(At),Pt=new m_(_,A,V,ot,St,Wt,ht),ft=new B_(_,At),Mt=new __,Kt=new w_(ot),Y=new Xg(_,A,V,xt,Q,l,c),vt=new E_(_,Q,St),N=new z_(U,kt,St,xt),nt=new Yg(U,ot,kt),bt=new nx(U,ot,kt),kt.programs=Pt.programs,_.capabilities=St,_.extensions=ot,_.properties=At,_.renderLists=Mt,_.shadowMap=vt,_.state=xt,_.info=kt}st();let X=new bl(_,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=ot.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ot.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(B,$,!1))},this.getSize=function(C){return C.set(B,$)},this.setSize=function(C,z,q=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,$=z,e.width=Math.floor(C*G),e.height=Math.floor(z*G),q===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(B*G,$*G).floor()},this.setDrawingBufferSize=function(C,z,q){B=C,$=z,G=q,e.width=Math.floor(C*q),e.height=Math.floor(z*q),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,z,q,W){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,z,q,W),xt.viewport(E.copy(lt).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(Ft)},this.setScissor=function(C,z,q,W){C.isVector4?Ft.set(C.x,C.y,C.z,C.w):Ft.set(C,z,q,W),xt.scissor(R.copy(Ft).multiplyScalar(G).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(C){xt.setScissorTest(rt=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor.apply(Y,arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha.apply(Y,arguments)},this.clear=function(C=!0,z=!0,q=!0){let W=0;if(C){let O=!1;if(w!==null){let pt=w.texture.format;O=pt===$l||pt===Zl||pt===Yl}if(O){let pt=w.texture.type,Rt=pt===vi||pt===ds||pt===Cr||pt===Ks||pt===Xl||pt===ql,zt=Y.getClearColor(),Gt=Y.getClearAlpha(),Qt=zt.r,ne=zt.g,Vt=zt.b;Rt?(p[0]=Qt,p[1]=ne,p[2]=Vt,p[3]=Gt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Qt,x[1]=ne,x[2]=Vt,x[3]=Gt,U.clearBufferiv(U.COLOR,0,x))}else W|=U.COLOR_BUFFER_BIT}z&&(W|=U.DEPTH_BUFFER_BIT),q&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Mt.dispose(),Kt.dispose(),At.dispose(),A.dispose(),V.dispose(),Q.dispose(),Wt.dispose(),N.dispose(),Pt.dispose(),X.dispose(),X.removeEventListener("sessionstart",jt),X.removeEventListener("sessionend",ee),qt.stop()};function tt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let C=kt.autoReset,z=vt.enabled,q=vt.autoUpdate,W=vt.needsUpdate,O=vt.type;st(),kt.autoReset=C,vt.enabled=z,vt.autoUpdate=q,vt.needsUpdate=W,vt.type=O}function Tt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Yt(C){let z=C.target;z.removeEventListener("dispose",Yt),ve(z)}function ve(C){Be(C),At.remove(C)}function Be(C){let z=At.get(C).programs;z!==void 0&&(z.forEach(function(q){Pt.releaseProgram(q)}),C.isShaderMaterial&&Pt.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,q,W,O,pt){z===null&&(z=Jt);let Rt=O.isMesh&&O.matrixWorld.determinant()<0,zt=un(C,z,q,W,O);xt.setMaterial(W,Rt);let Gt=q.index,Qt=1;if(W.wireframe===!0){if(Gt=it.getWireframeAttribute(q),Gt===void 0)return;Qt=2}let ne=q.drawRange,Vt=q.attributes.position,fe=ne.start*Qt,be=(ne.start+ne.count)*Qt;pt!==null&&(fe=Math.max(fe,pt.start*Qt),be=Math.min(be,(pt.start+pt.count)*Qt)),Gt!==null?(fe=Math.max(fe,0),be=Math.min(be,Gt.count)):Vt!=null&&(fe=Math.max(fe,0),be=Math.min(be,Vt.count));let Ae=be-fe;if(Ae<0||Ae===1/0)return;Wt.setup(O,W,zt,q,Gt);let nn,Zt=nt;if(Gt!==null&&(nn=J.get(Gt),Zt=bt,Zt.setIndex(nn)),O.isMesh)W.wireframe===!0?(xt.setLineWidth(W.wireframeLinewidth*gt()),Zt.setMode(U.LINES)):Zt.setMode(U.TRIANGLES);else if(O.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),xt.setLineWidth(Dt*gt()),O.isLineSegments?Zt.setMode(U.LINES):O.isLineLoop?Zt.setMode(U.LINE_LOOP):Zt.setMode(U.LINE_STRIP)}else O.isPoints?Zt.setMode(U.POINTS):O.isSprite&&Zt.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Zt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Zt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Dt=O._multiDrawStarts,ze=O._multiDrawCounts,ue=O._multiDrawCount,dn=Gt?J.get(Gt).bytesPerElement:1,li=At.get(W).currentProgram.getUniforms();for(let on=0;on<ue;on++)li.setValue(U,"_gl_DrawID",on),Zt.render(Dt[on]/dn,ze[on])}else if(O.isInstancedMesh)Zt.renderInstances(fe,Ae,O.count);else if(q.isInstancedBufferGeometry){let Dt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ze=Math.min(q.instanceCount,Dt);Zt.renderInstances(fe,Ae,ze)}else Zt.render(fe,Ae)};function Z(C,z,q){C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=je,C.needsUpdate=!0,Ge(C,z,q),C.side=Oi,C.needsUpdate=!0,Ge(C,z,q),C.side=Oe):Ge(C,z,q)}this.compile=function(C,z,q=null){q===null&&(q=C),m=Kt.get(q),m.init(z),b.push(m),q.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),C!==q&&C.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();let W=new Set;return C.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let pt=O.material;if(pt)if(Array.isArray(pt))for(let Rt=0;Rt<pt.length;Rt++){let zt=pt[Rt];Z(zt,q,O),W.add(zt)}else Z(pt,q,O),W.add(pt)}),b.pop(),m=null,W},this.compileAsync=function(C,z,q=null){let W=this.compile(C,z,q);return new Promise(O=>{function pt(){if(W.forEach(function(Rt){At.get(Rt).currentProgram.isReady()&&W.delete(Rt)}),W.size===0){O(C);return}setTimeout(pt,10)}ot.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ut=null;function Ht(C){ut&&ut(C)}function jt(){qt.stop()}function ee(){qt.start()}let qt=new gd;qt.setAnimationLoop(Ht),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(C){ut=C,X.setAnimationLoop(C),C===null?qt.stop():qt.start()},X.addEventListener("sessionstart",jt),X.addEventListener("sessionend",ee),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(z),z=X.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,z,w),m=Kt.get(C,b.length),m.init(z),b.push(m),Ut.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H.setFromProjectionMatrix(Ut),_t=this.localClippingEnabled,j=ht.init(this.clippingPlanes,_t),g=Mt.get(C,v.length),g.init(),v.push(g),X.enabled===!0&&X.isPresenting===!0){let pt=_.xr.getDepthSensingMesh();pt!==null&&re(pt,z,-1/0,_.sortObjects)}re(C,z,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(K,ct),et=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,et&&Y.addToRenderList(g,C),this.info.render.frame++,j===!0&&ht.beginShadows();let q=m.state.shadowsArray;vt.render(q,C,z),j===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,O=g.transmissive;if(m.setupLights(),z.isArrayCamera){let pt=z.cameras;if(O.length>0)for(let Rt=0,zt=pt.length;Rt<zt;Rt++){let Gt=pt[Rt];Bt(W,O,C,Gt)}et&&Y.render(C);for(let Rt=0,zt=pt.length;Rt<zt;Rt++){let Gt=pt[Rt];Lt(g,C,Gt,Gt.viewport)}}else O.length>0&&Bt(W,O,C,z),et&&Y.render(C),Lt(g,C,z);w!==null&&(D.updateMultisampleRenderTarget(w),D.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(_,C,z),Wt.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(m=b[b.length-1],j===!0&&ht.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function re(C,z,q,W){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){W&&Nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ut);let Rt=Q.update(C),zt=C.material;zt.visible&&g.push(C,Rt,zt,q,Nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){let Rt=Q.update(C),zt=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Nt.copy(C.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Nt.copy(Rt.boundingSphere.center)),Nt.applyMatrix4(C.matrixWorld).applyMatrix4(Ut)),Array.isArray(zt)){let Gt=Rt.groups;for(let Qt=0,ne=Gt.length;Qt<ne;Qt++){let Vt=Gt[Qt],fe=zt[Vt.materialIndex];fe&&fe.visible&&g.push(C,Rt,fe,q,Nt.z,Vt)}}else zt.visible&&g.push(C,Rt,zt,q,Nt.z,null)}}let pt=C.children;for(let Rt=0,zt=pt.length;Rt<zt;Rt++)re(pt[Rt],z,q,W)}function Lt(C,z,q,W){let O=C.opaque,pt=C.transmissive,Rt=C.transparent;m.setupLightsView(q),j===!0&&ht.setGlobalState(_.clippingPlanes,q),W&&xt.viewport(E.copy(W)),O.length>0&&Xt(O,z,q),pt.length>0&&Xt(pt,z,q),Rt.length>0&&Xt(Rt,z,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Bt(C,z,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new Vn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?kr:vi,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let pt=m.state.transmissionRenderTarget[W.id],Rt=W.viewport||E;pt.setSize(Rt.z,Rt.w);let zt=_.getRenderTarget();_.setRenderTarget(pt),_.getClearColor(L),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),et&&Y.render(q);let Gt=_.toneMapping;_.toneMapping=Bi;let Qt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),j===!0&&ht.setGlobalState(_.clippingPlanes,W),Xt(C,q,W),D.updateMultisampleRenderTarget(pt),D.updateRenderTargetMipmap(pt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Vt=0,fe=z.length;Vt<fe;Vt++){let be=z[Vt],Ae=be.object,nn=be.geometry,Zt=be.material,Dt=be.group;if(Zt.side===Oe&&Ae.layers.test(W.layers)){let ze=Zt.side;Zt.side=je,Zt.needsUpdate=!0,ce(Ae,q,W,nn,Zt,Dt),Zt.side=ze,Zt.needsUpdate=!0,ne=!0}}ne===!0&&(D.updateMultisampleRenderTarget(pt),D.updateRenderTargetMipmap(pt))}_.setRenderTarget(zt),_.setClearColor(L,k),Qt!==void 0&&(W.viewport=Qt),_.toneMapping=Gt}function Xt(C,z,q){let W=z.isScene===!0?z.overrideMaterial:null;for(let O=0,pt=C.length;O<pt;O++){let Rt=C[O],zt=Rt.object,Gt=Rt.geometry,Qt=W===null?Rt.material:W,ne=Rt.group;zt.layers.test(q.layers)&&ce(zt,z,q,Gt,Qt,ne)}}function ce(C,z,q,W,O,pt){C.onBeforeRender(_,z,q,W,O,pt),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),O.onBeforeRender(_,z,q,W,C,pt),O.transparent===!0&&O.side===Oe&&O.forceSinglePass===!1?(O.side=je,O.needsUpdate=!0,_.renderBufferDirect(q,z,W,O,C,pt),O.side=Oi,O.needsUpdate=!0,_.renderBufferDirect(q,z,W,O,C,pt),O.side=Oe):_.renderBufferDirect(q,z,W,O,C,pt),C.onAfterRender(_,z,q,W,O,pt)}function Ge(C,z,q){z.isScene!==!0&&(z=Jt);let W=At.get(C),O=m.state.lights,pt=m.state.shadowsArray,Rt=O.state.version,zt=Pt.getParameters(C,O.state,pt,z,q),Gt=Pt.getProgramCacheKey(zt),Qt=W.programs;W.environment=C.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(C.isMeshStandardMaterial?V:A).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Qt===void 0&&(C.addEventListener("dispose",Yt),Qt=new Map,W.programs=Qt);let ne=Qt.get(Gt);if(ne!==void 0){if(W.currentProgram===ne&&W.lightsStateVersion===Rt)return en(C,zt),ne}else zt.uniforms=Pt.getUniforms(C),C.onBeforeCompile(zt,_),ne=Pt.acquireProgram(zt,Gt),Qt.set(Gt,ne),W.uniforms=zt.uniforms;let Vt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Vt.clippingPlanes=ht.uniform),en(C,zt),W.needsLights=xn(C),W.lightsStateVersion=Rt,W.needsLights&&(Vt.ambientLightColor.value=O.state.ambient,Vt.lightProbe.value=O.state.probe,Vt.directionalLights.value=O.state.directional,Vt.directionalLightShadows.value=O.state.directionalShadow,Vt.spotLights.value=O.state.spot,Vt.spotLightShadows.value=O.state.spotShadow,Vt.rectAreaLights.value=O.state.rectArea,Vt.ltc_1.value=O.state.rectAreaLTC1,Vt.ltc_2.value=O.state.rectAreaLTC2,Vt.pointLights.value=O.state.point,Vt.pointLightShadows.value=O.state.pointShadow,Vt.hemisphereLights.value=O.state.hemi,Vt.directionalShadowMap.value=O.state.directionalShadowMap,Vt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Vt.spotShadowMap.value=O.state.spotShadowMap,Vt.spotLightMatrix.value=O.state.spotLightMatrix,Vt.spotLightMap.value=O.state.spotLightMap,Vt.pointShadowMap.value=O.state.pointShadowMap,Vt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=ne,W.uniformsList=null,ne}function Le(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Ys.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function en(C,z){let q=At.get(C);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function un(C,z,q,W,O){z.isScene!==!0&&(z=Jt),D.resetTextureUnits();let pt=z.fog,Rt=W.isMeshStandardMaterial?z.environment:null,zt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:rr,Gt=(W.isMeshStandardMaterial?V:A).get(W.envMap||Rt),Qt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ne=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Vt=!!q.morphAttributes.position,fe=!!q.morphAttributes.normal,be=!!q.morphAttributes.color,Ae=Bi;W.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let nn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Zt=nn!==void 0?nn.length:0,Dt=At.get(W),ze=m.state.lights;if(j===!0&&(_t===!0||C!==y)){let Rn=C===y&&W.id===M;ht.setState(W,C,Rn)}let ue=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==ze.state.version||Dt.outputColorSpace!==zt||O.isBatchedMesh&&Dt.batching===!1||!O.isBatchedMesh&&Dt.batching===!0||O.isBatchedMesh&&Dt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Dt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Dt.instancing===!1||!O.isInstancedMesh&&Dt.instancing===!0||O.isSkinnedMesh&&Dt.skinning===!1||!O.isSkinnedMesh&&Dt.skinning===!0||O.isInstancedMesh&&Dt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Dt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Dt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Dt.instancingMorph===!1&&O.morphTexture!==null||Dt.envMap!==Gt||W.fog===!0&&Dt.fog!==pt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ht.numPlanes||Dt.numIntersection!==ht.numIntersection)||Dt.vertexAlphas!==Qt||Dt.vertexTangents!==ne||Dt.morphTargets!==Vt||Dt.morphNormals!==fe||Dt.morphColors!==be||Dt.toneMapping!==Ae||Dt.morphTargetsCount!==Zt)&&(ue=!0):(ue=!0,Dt.__version=W.version);let dn=Dt.currentProgram;ue===!0&&(dn=Ge(W,z,O));let li=!1,on=!1,fr=!1,Pe=dn.getUniforms(),Jn=Dt.uniforms;if(xt.useProgram(dn.program)&&(li=!0,on=!0,fr=!0),W.id!==M&&(M=W.id,on=!0),li||y!==C){xt.buffers.depth.getReversed()?(at.copy(C.projectionMatrix),Wp(at),Xp(at),Pe.setValue(U,"projectionMatrix",at)):Pe.setValue(U,"projectionMatrix",C.projectionMatrix),Pe.setValue(U,"viewMatrix",C.matrixWorldInverse);let Ei=Pe.map.cameraPosition;Ei!==void 0&&Ei.setValue(U,Ot.setFromMatrixPosition(C.matrixWorld)),St.logarithmicDepthBuffer&&Pe.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pe.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,on=!0,fr=!0)}if(O.isSkinnedMesh){Pe.setOptional(U,O,"bindMatrix"),Pe.setOptional(U,O,"bindMatrixInverse");let Rn=O.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Pe.setValue(U,"boneTexture",Rn.boneTexture,D))}O.isBatchedMesh&&(Pe.setOptional(U,O,"batchingTexture"),Pe.setValue(U,"batchingTexture",O._matricesTexture,D),Pe.setOptional(U,O,"batchingIdTexture"),Pe.setValue(U,"batchingIdTexture",O._indirectTexture,D),Pe.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&Pe.setValue(U,"batchingColorTexture",O._colorsTexture,D));let pr=q.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&yt.update(O,q,dn),(on||Dt.receiveShadow!==O.receiveShadow)&&(Dt.receiveShadow=O.receiveShadow,Pe.setValue(U,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Jn.envMap.value=Gt,Jn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(Jn.envMapIntensity.value=z.environmentIntensity),on&&(Pe.setValue(U,"toneMappingExposure",_.toneMappingExposure),Dt.needsLights&&Mn(Jn,fr),pt&&W.fog===!0&&ft.refreshFogUniforms(Jn,pt),ft.refreshMaterialUniforms(Jn,W,G,$,m.state.transmissionRenderTarget[C.id]),Ys.upload(U,Le(Dt),Jn,D)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ys.upload(U,Le(Dt),Jn,D),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pe.setValue(U,"center",O.center),Pe.setValue(U,"modelViewMatrix",O.modelViewMatrix),Pe.setValue(U,"normalMatrix",O.normalMatrix),Pe.setValue(U,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Rn=W.uniformsGroups;for(let Ei=0,Ci=Rn.length;Ei<Ci;Ei++){let Uh=Rn[Ei];N.update(Uh,dn),N.bind(Uh,dn)}}return dn}function Mn(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function xn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,z,q){At.get(C.texture).__webglTexture=z,At.get(C.depthTexture).__webglTexture=q;let W=At.get(C);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=q===void 0,W.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,z){let q=At.get(C);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,q=0){w=C,S=z,T=q;let W=!0,O=null,pt=!1,Rt=!1;if(C){let Gt=At.get(C);if(Gt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(U.FRAMEBUFFER,null),W=!1;else if(Gt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Gt.__hasExternalTextures)D.rebindTextures(C,At.get(C.texture).__webglTexture,At.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Vt=C.depthTexture;if(Gt.__boundDepthTexture!==Vt){if(Vt!==null&&At.has(Vt)&&(C.width!==Vt.image.width||C.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}let Qt=C.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Rt=!0);let ne=At.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[z])?O=ne[z][q]:O=ne[z],pt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?O=At.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?O=ne[q]:O=ne,E.copy(C.viewport),R.copy(C.scissor),P=C.scissorTest}else E.copy(lt).multiplyScalar(G).floor(),R.copy(Ft).multiplyScalar(G).floor(),P=rt;if(xt.bindFramebuffer(U.FRAMEBUFFER,O)&&W&&xt.drawBuffers(C,O),xt.viewport(E),xt.scissor(R),xt.setScissorTest(P),pt){let Gt=At.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Gt.__webglTexture,q)}else if(Rt){let Gt=At.get(C.texture),Qt=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.__webglTexture,q||0,Qt)}M=-1},this.readRenderTargetPixels=function(C,z,q,W,O,pt,Rt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(zt=zt[Rt]),zt){xt.bindFramebuffer(U.FRAMEBUFFER,zt);try{let Gt=C.texture,Qt=Gt.format,ne=Gt.type;if(!St.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-W&&q>=0&&q<=C.height-O&&U.readPixels(z,q,W,O,It.convert(Qt),It.convert(ne),pt)}finally{let Gt=w!==null?At.get(w).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,z,q,W,O,pt,Rt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(zt=zt[Rt]),zt){let Gt=C.texture,Qt=Gt.format,ne=Gt.type;if(!St.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=C.width-W&&q>=0&&q<=C.height-O){xt.bindFramebuffer(U.FRAMEBUFFER,zt);let Vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(z,q,W,O,It.convert(Qt),It.convert(ne),0);let fe=w!==null?At.get(w).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,fe);let be=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hp(U,be,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer(Vt),U.deleteSync(be),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,z=null,q=0){C.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,C=arguments[1]);let W=Math.pow(2,-q),O=Math.floor(C.image.width*W),pt=Math.floor(C.image.height*W),Rt=z!==null?z.x:0,zt=z!==null?z.y:0;D.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Rt,zt,O,pt),xt.unbindTexture()},this.copyTextureToTexture=function(C,z,q=null,W=null,O=0){C.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1],z=arguments[2],O=arguments[3]||0,q=null);let pt,Rt,zt,Gt,Qt,ne,Vt,fe,be,Ae=C.isCompressedTexture?C.mipmaps[O]:C.image;q!==null?(pt=q.max.x-q.min.x,Rt=q.max.y-q.min.y,zt=q.isBox3?q.max.z-q.min.z:1,Gt=q.min.x,Qt=q.min.y,ne=q.isBox3?q.min.z:0):(pt=Ae.width,Rt=Ae.height,zt=Ae.depth||1,Gt=0,Qt=0,ne=0),W!==null?(Vt=W.x,fe=W.y,be=W.z):(Vt=0,fe=0,be=0);let nn=It.convert(z.format),Zt=It.convert(z.type),Dt;z.isData3DTexture?(D.setTexture3D(z,0),Dt=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(D.setTexture2DArray(z,0),Dt=U.TEXTURE_2D_ARRAY):(D.setTexture2D(z,0),Dt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let ze=U.getParameter(U.UNPACK_ROW_LENGTH),ue=U.getParameter(U.UNPACK_IMAGE_HEIGHT),dn=U.getParameter(U.UNPACK_SKIP_PIXELS),li=U.getParameter(U.UNPACK_SKIP_ROWS),on=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Gt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ne);let fr=C.isDataArrayTexture||C.isData3DTexture,Pe=z.isDataArrayTexture||z.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Jn=At.get(C),pr=At.get(z),Rn=At.get(Jn.__renderTarget),Ei=At.get(pr.__renderTarget);xt.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ci=0;Ci<zt;Ci++)fr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(C).__webglTexture,O,ne+Ci),C.isDepthTexture?(Pe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(z).__webglTexture,O,be+Ci),U.blitFramebuffer(Gt,Qt,pt,Rt,Vt,fe,pt,Rt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Pe?U.copyTexSubImage3D(Dt,O,Vt,fe,be+Ci,Gt,Qt,pt,Rt):U.copyTexSubImage2D(Dt,O,Vt,fe,be+Ci,Gt,Qt,pt,Rt);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pe?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Dt,O,Vt,fe,be,pt,Rt,zt,nn,Zt,Ae.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,O,Vt,fe,be,pt,Rt,zt,nn,Ae.data):U.texSubImage3D(Dt,O,Vt,fe,be,pt,Rt,zt,nn,Zt,Ae):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,O,Vt,fe,pt,Rt,nn,Zt,Ae.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,O,Vt,fe,Ae.width,Ae.height,nn,Ae.data):U.texSubImage2D(U.TEXTURE_2D,O,Vt,fe,pt,Rt,nn,Zt,Ae);U.pixelStorei(U.UNPACK_ROW_LENGTH,ze),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue),U.pixelStorei(U.UNPACK_SKIP_PIXELS,dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,li),U.pixelStorei(U.UNPACK_SKIP_IMAGES,on),O===0&&z.generateMipmaps&&U.generateMipmap(Dt),xt.unbindTexture()},this.copyTextureToTexture3D=function(C,z,q=null,W=null,O=0){return C.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,W=arguments[1]||null,C=arguments[2],z=arguments[3],O=arguments[4]||0),vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,z,q,W,O)},this.initRenderTarget=function(C){At.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){S=0,T=0,w=null,xt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var tr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ou=new I,ku=new _e,Vu=new _e,O_=new I,Gu=new te,Eo=new I,mc=new fs,Hu=new te,gc=new Go,er=class extends Ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vh,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Eo),this.boundingBox.expandByPoint(Eo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Eo),this.boundingSphere.expandByPoint(Eo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(s),t.ray.intersectsSphere(mc)!==!1&&(Hu.copy(s).invert(),gc.copy(t.ray).applyMatrix4(Hu),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,gc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ku.fromBufferAttribute(s.attributes.skinIndex,t),Vu.fromBufferAttribute(s.attributes.skinWeight,t),Ou.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Vu.getComponent(r);if(o!==0){let a=ku.getComponent(r);Gu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(O_.copy(Ou).applyMatrix4(Gu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Pr=class extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sl=class extends _n{constructor(t=null,e=1,n=1,s,r,o,a,c,h=Tn,d=Tn,f,u){super(null,o,a,c,h,d,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wu=new te,k_=new te,Qo=class i{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:k_;Wu.multiplyMatrices(a,e[r]),Wu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Sl(e,t,t,Pn,Qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Pr),this.bones.push(o),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var Mi=class extends _n{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let d=n[s],u=n[s+1]-d,l=(o-d)/u;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,c=new te;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qe(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(Qe(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dr=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,l=h-this.aY;c=u*d-l*f+this.aX,h=u*f+l*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wl=class extends Dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,d,f){let u=(o-r)/h-(a-r)/(h+d)+(a-o)/d,l=(a-o)/d-(c-o)/(d+f)+(c-a)/f;u*=d,l*=d,s(o,a,u,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Co=new I,xc=new jl,_c=new jl,yc=new jl,ti=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,d;this.closed||a>0?h=s[(a-1)%r]:(Co.subVectors(s[0],s[1]).add(s[0]),h=Co);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Co.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Co),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),x=Math.pow(f.distanceToSquared(u),l),g=Math.pow(u.distanceToSquared(d),l);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),xc.initNonuniformCatmullRom(h.x,f.x,u.x,d.x,p,x,g),_c.initNonuniformCatmullRom(h.y,f.y,u.y,d.y,p,x,g),yc.initNonuniformCatmullRom(h.z,f.z,u.z,d.z,p,x,g)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(h.x,f.x,u.x,d.x,this.tension),_c.initCatmullRom(h.y,f.y,u.y,d.y,this.tension),yc.initCatmullRom(h.z,f.z,u.z,d.z,this.tension));return n.set(xc.calc(c),_c.calc(c),yc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function V_(i,t){let e=1-i;return e*e*t}function G_(i,t){return 2*(1-i)*i*t}function H_(i,t){return i*i*t}function Tr(i,t,e,n){return V_(i,t)+G_(i,e)+H_(i,n)}function W_(i,t){let e=1-i;return e*e*e*t}function X_(i,t){let e=1-i;return 3*e*e*i*t}function q_(i,t){return 3*(1-i)*i*i*t}function Y_(i,t){return i*i*i*t}function Ar(i,t,e,n,s){return W_(i,t)+X_(i,e)+q_(i,n)+Y_(i,s)}var jo=class extends Fn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends Fn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y),Ar(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends Fn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Fn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Fn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nr=class extends Fn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y),Tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Xu(a,c.x,h.x,d.x,f.x),Xu(a,c.y,h.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},ia=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:ti,CubicBezierCurve:jo,CubicBezierCurve3:Tl,EllipseCurve:Dr,LineCurve:ta,LineCurve3:Al,QuadraticBezierCurve:ea,QuadraticBezierCurve3:nr,SplineCurve:na}),El=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ia[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ia[s.type]().fromJSON(s))}return this}},sa=class extends El{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ea(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new jo(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new Dr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ei=class i extends we{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],d=1/e,f=new I,u=new dt,l=new I,p=new I,x=new I,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,x.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,p.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),c.push(l.x,l.y,l.z),x.copy(p)}for(let v=0;v<=e;v++){let b=n+v*d*s,_=Math.sin(b),F=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*_,f.y=t[S].y,f.z=t[S].x*F,o.push(f.x,f.y,f.z),u.x=v/e,u.y=S/(t.length-1),a.push(u.x,u.y);let T=c[3*S+0]*_,w=c[3*S+1],M=c[3*S+0]*F;h.push(T,w,M)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let _=b+v*t.length,F=_,S=_+t.length,T=_+t.length+1,w=_+1;r.push(F,S,w),r.push(T,w,S)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ni=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new I,d=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let l=n+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rn=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],u=[],l=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(l,2));function v(){let _=new I,F=new I,S=0,T=(e-t)/n;for(let w=0;w<=r;w++){let M=[],y=w/r,E=y*(e-t)+t;for(let R=0;R<=s;R++){let P=R/s,L=P*c+a,k=Math.sin(L),B=Math.cos(L);F.x=E*k,F.y=-y*n+g,F.z=E*B,f.push(F.x,F.y,F.z),_.set(k,T,B).normalize(),u.push(_.x,_.y,_.z),l.push(P,1-y),M.push(p++)}x.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){let y=x[M][w],E=x[M+1][w],R=x[M+1][w+1],P=x[M][w+1];(t>0||M!==0)&&(d.push(y,E,P),S+=3),(e>0||M!==r-1)&&(d.push(E,R,P),S+=3)}h.addGroup(m,S,0),m+=S}function b(_){let F=p,S=new dt,T=new I,w=0,M=_===!0?t:e,y=_===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,g*y,0),u.push(0,y,0),l.push(.5,.5),p++;let E=p;for(let R=0;R<=s;R++){let L=R/s*c+a,k=Math.cos(L),B=Math.sin(L);T.x=M*B,T.y=g*y,T.z=M*k,f.push(T.x,T.y,T.z),u.push(0,y,0),S.x=k*.5+.5,S.y=B*.5*y+.5,l.push(S.x,S.y),p++}for(let R=0;R<s;R++){let P=F+R,L=E+R;_===!0?d.push(L,L+1,P):d.push(L+1,L,P),w+=3}h.addGroup(m,w,_===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hi=class i extends rn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),d(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new I,_=new I,F=new I;for(let S=0;S<e.length;S+=3)l(e[S+0],b),l(e[S+1],_),l(e[S+2],F),c(b,_,F,v)}function c(v,b,_,F){let S=F+1,T=[];for(let w=0;w<=S;w++){T[w]=[];let M=v.clone().lerp(_,w/S),y=b.clone().lerp(_,w/S),E=S-w;for(let R=0;R<=E;R++)R===0&&w===S?T[w][R]=M:T[w][R]=M.clone().lerp(y,R/E)}for(let w=0;w<S;w++)for(let M=0;M<2*(S-w)-1;M++){let y=Math.floor(M/2);M%2===0?(u(T[w][y+1]),u(T[w+1][y]),u(T[w][y])):(u(T[w][y+1]),u(T[w+1][y+1]),u(T[w+1][y]))}}function h(v){let b=new I;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(v),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function d(){let v=new I;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let _=g(v)/2/Math.PI+.5,F=m(v)/Math.PI+.5;o.push(_,1-F)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],_=o[v+2],F=o[v+4],S=Math.max(b,_,F),T=Math.min(b,_,F);S>.9&&T<.1&&(b<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),F<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function l(v,b){let _=v*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function p(){let v=new I,b=new I,_=new I,F=new I,S=new dt,T=new dt,w=new dt;for(let M=0,y=0;M<r.length;M+=9,y+=6){v.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),S.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),w.set(o[y+4],o[y+5]),F.copy(v).add(b).add(_).divideScalar(3);let E=g(F);x(S,y+0,v,E),x(T,y+2,b,E),x(w,y+4,_,E)}}function x(v,b,_,F){F<0&&v.x===1&&(o[b]=v.x-1),_.x===0&&_.z===0&&(o[b]=F/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var mn=class extends sa{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new sa().fromJSON(s))}return this}},Z_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Md(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,d,f,u,l;if(n&&(r=j_(i,t,r,e)),i.length>80*e){a=h=i[0],c=d=i[1];for(let p=e;p<s;p+=e)f=i[p],u=i[p+1],f<a&&(a=f),u<c&&(c=u),f>h&&(h=f),u>d&&(d=u);l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Fr(r,o,e,a,c,l,0),o}};function Md(i,t,e,n,s){let r,o;if(s===hy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=qu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=qu(r,i[r],i[r+1],o);return o&&pa(o,o.next)&&(Ur(o),o=o.next),o}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pa(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&sy(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?J_(i,n,s,r):$_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Ur(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=K_(ps(i),t,e),Fr(i,t,e,n,s,r,2)):o===2&&Q_(i,t,e,n,s,r):Fr(ps(i),t,e,n,s,r,1);break}}}function $_(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,d=s<r?s<o?s:o:r<o?r:o,f=a<c?a<h?a:h:c<h?c:h,u=s>r?s>o?s:o:r>o?r:o,l=a>c?a>h?a:h:c>h?c:h,p=n.next;for(;p!==t;){if(p.x>=d&&p.x<=u&&p.y>=f&&p.y<=l&&Hs(s,a,r,c,o,h,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function J_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,d=s.y,f=r.y,u=o.y,l=a<c?a<h?a:h:c<h?c:h,p=d<f?d<u?d:u:f<u?f:u,x=a>c?a>h?a:h:c>h?c:h,g=d>f?d>u?d:u:f>u?f:u,m=Cl(l,p,t,e,n),v=Cl(x,g,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=v;){if(b.x>=l&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Hs(a,d,c,f,h,u,b.x,b.y)&&Ue(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Hs(a,d,c,f,h,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=l&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Hs(a,d,c,f,h,u,b.x,b.y)&&Ue(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Hs(a,d,c,f,h,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function K_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!pa(s,r)&&bd(s,n,n.next,r)&&Lr(s,r)&&Lr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ur(n),Ur(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function Q_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ay(o,a)){let c=Sd(o,a);o=ps(o,o.next),c=ps(c,c.next),Fr(o,t,e,n,s,r,0),Fr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function j_(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=Md(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(oy(h));for(s.sort(ty),r=0;r<s.length;r++)e=ey(s[r],e);return e}function ty(i,t){return i.x-t.x}function ey(i,t){let e=ny(i,t);if(!e)return t;let n=Sd(e,i);return ps(n,n.next),ps(e,e.next)}function ny(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,d=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Hs(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Lr(e,i)&&(f<d||f===d&&(e.x>s.x||e.x===s.x&&iy(s,e)))&&(s=e,d=f)),e=e.next;while(e!==a);return s}function iy(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function sy(i,t,e,n){let s=i;do s.z===0&&(s.z=Cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ry(s)}function ry(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function Cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function oy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ay(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cy(i,t)&&(Lr(i,t)&&Lr(t,i)&&ly(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||pa(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pa(i,t){return i.x===t.x&&i.y===t.y}function bd(i,t,e,n){let s=Io(Ue(i,t,e)),r=Io(Ue(i,t,n)),o=Io(Ue(e,n,i)),a=Io(Ue(e,n,t));return!!(s!==r&&o!==a||s===0&&Ro(i,e,t)||r===0&&Ro(i,n,t)||o===0&&Ro(e,i,n)||a===0&&Ro(e,t,n))}function Ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function cy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lr(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function ly(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sd(i,t){let e=new Rl(i.i,i.x,i.y),n=new Rl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qu(i,t,e,n){let s=new Rl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yu(t),Zu(n,t);let o=t.length;e.forEach(Yu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Zu(n,e[c]);let a=Z_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ms=class i extends we{constructor(t=new mn([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:uy,b,_=!1,F,S,T,w;m&&(b=m.getSpacedPoints(d),_=!0,u=!1,F=m.computeFrenetFrames(d,!1),S=new I,T=new I,w=new I),u||(g=0,l=0,p=0,x=0);let M=a.extractPoints(h),y=M.shape,E=M.holes;if(!zi.isClockWise(y)){y=y.reverse();for(let et=0,gt=E.length;et<gt;et++){let U=E[et];zi.isClockWise(U)&&(E[et]=U.reverse())}}let P=zi.triangulateShape(y,E),L=y;for(let et=0,gt=E.length;et<gt;et++){let U=E[et];y=y.concat(U)}function k(et,gt,U){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(gt,U)}let B=y.length,$=P.length;function G(et,gt,U){let Et,ot,St,xt=et.x-gt.x,kt=et.y-gt.y,At=U.x-et.x,D=U.y-et.y,A=xt*xt+kt*kt,V=xt*D-kt*At;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(A),it=Math.sqrt(At*At+D*D),Q=gt.x-kt/J,Pt=gt.y+xt/J,ft=U.x-D/it,Mt=U.y+At/it,Kt=((ft-Q)*D-(Mt-Pt)*At)/(xt*D-kt*At);Et=Q+xt*Kt-et.x,ot=Pt+kt*Kt-et.y;let ht=Et*Et+ot*ot;if(ht<=2)return new dt(Et,ot);St=Math.sqrt(ht/2)}else{let J=!1;xt>Number.EPSILON?At>Number.EPSILON&&(J=!0):xt<-Number.EPSILON?At<-Number.EPSILON&&(J=!0):Math.sign(kt)===Math.sign(D)&&(J=!0),J?(Et=-kt,ot=xt,St=Math.sqrt(A)):(Et=xt,ot=kt,St=Math.sqrt(A/2))}return new dt(Et/St,ot/St)}let K=[];for(let et=0,gt=L.length,U=gt-1,Et=et+1;et<gt;et++,U++,Et++)U===gt&&(U=0),Et===gt&&(Et=0),K[et]=G(L[et],L[U],L[Et]);let ct=[],lt,Ft=K.concat();for(let et=0,gt=E.length;et<gt;et++){let U=E[et];lt=[];for(let Et=0,ot=U.length,St=ot-1,xt=Et+1;Et<ot;Et++,St++,xt++)St===ot&&(St=0),xt===ot&&(xt=0),lt[Et]=G(U[Et],U[St],U[xt]);ct.push(lt),Ft=Ft.concat(lt)}for(let et=0;et<g;et++){let gt=et/g,U=l*Math.cos(gt*Math.PI/2),Et=p*Math.sin(gt*Math.PI/2)+x;for(let ot=0,St=L.length;ot<St;ot++){let xt=k(L[ot],K[ot],Et);at(xt.x,xt.y,-U)}for(let ot=0,St=E.length;ot<St;ot++){let xt=E[ot];lt=ct[ot];for(let kt=0,At=xt.length;kt<At;kt++){let D=k(xt[kt],lt[kt],Et);at(D.x,D.y,-U)}}}let rt=p+x;for(let et=0;et<B;et++){let gt=u?k(y[et],Ft[et],rt):y[et];_?(T.copy(F.normals[0]).multiplyScalar(gt.x),S.copy(F.binormals[0]).multiplyScalar(gt.y),w.copy(b[0]).add(T).add(S),at(w.x,w.y,w.z)):at(gt.x,gt.y,0)}for(let et=1;et<=d;et++)for(let gt=0;gt<B;gt++){let U=u?k(y[gt],Ft[gt],rt):y[gt];_?(T.copy(F.normals[et]).multiplyScalar(U.x),S.copy(F.binormals[et]).multiplyScalar(U.y),w.copy(b[et]).add(T).add(S),at(w.x,w.y,w.z)):at(U.x,U.y,f/d*et)}for(let et=g-1;et>=0;et--){let gt=et/g,U=l*Math.cos(gt*Math.PI/2),Et=p*Math.sin(gt*Math.PI/2)+x;for(let ot=0,St=L.length;ot<St;ot++){let xt=k(L[ot],K[ot],Et);at(xt.x,xt.y,f+U)}for(let ot=0,St=E.length;ot<St;ot++){let xt=E[ot];lt=ct[ot];for(let kt=0,At=xt.length;kt<At;kt++){let D=k(xt[kt],lt[kt],Et);_?at(D.x,D.y+b[d-1].y,b[d-1].x+U):at(D.x,D.y,f+U)}}}H(),j();function H(){let et=s.length/3;if(u){let gt=0,U=B*gt;for(let Et=0;Et<$;Et++){let ot=P[Et];Ut(ot[2]+U,ot[1]+U,ot[0]+U)}gt=d+g*2,U=B*gt;for(let Et=0;Et<$;Et++){let ot=P[Et];Ut(ot[0]+U,ot[1]+U,ot[2]+U)}}else{for(let gt=0;gt<$;gt++){let U=P[gt];Ut(U[2],U[1],U[0])}for(let gt=0;gt<$;gt++){let U=P[gt];Ut(U[0]+B*d,U[1]+B*d,U[2]+B*d)}}n.addGroup(et,s.length/3-et,0)}function j(){let et=s.length/3,gt=0;_t(L,gt),gt+=L.length;for(let U=0,Et=E.length;U<Et;U++){let ot=E[U];_t(ot,gt),gt+=ot.length}n.addGroup(et,s.length/3-et,1)}function _t(et,gt){let U=et.length;for(;--U>=0;){let Et=U,ot=U-1;ot<0&&(ot=et.length-1);for(let St=0,xt=d+g*2;St<xt;St++){let kt=B*St,At=B*(St+1),D=gt+Et+kt,A=gt+ot+kt,V=gt+ot+At,J=gt+Et+At;Ot(D,A,V,J)}}}function at(et,gt,U){c.push(et),c.push(gt),c.push(U)}function Ut(et,gt,U){Nt(et),Nt(gt),Nt(U);let Et=s.length/3,ot=v.generateTopUV(n,s,Et-3,Et-2,Et-1);Jt(ot[0]),Jt(ot[1]),Jt(ot[2])}function Ot(et,gt,U,Et){Nt(et),Nt(gt),Nt(Et),Nt(gt),Nt(U),Nt(Et);let ot=s.length/3,St=v.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Jt(St[0]),Jt(St[1]),Jt(St[3]),Jt(St[1]),Jt(St[2]),Jt(St[3])}function Nt(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function Jt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ia[s.type]().fromJSON(s)),new i(n,t.options)}},uy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(h,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],d=t[n*3+1],f=t[n*3+2],u=t[s*3],l=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-h)?[new dt(o,1-c),new dt(h,1-f),new dt(u,1-p),new dt(x,1-m)]:[new dt(a,1-c),new dt(d,1-f),new dt(l,1-p),new dt(g,1-m)]}};function dy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nr=class i extends ra{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oa=class i extends ra{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ir=class i extends we{constructor(t=new mn([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function h(d){let f=s.length/3,u=d.extractPoints(e),l=u.shape,p=u.holes;zi.isClockWise(l)===!1&&(l=l.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];zi.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=zi.triangulateShape(l,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];l=l.concat(v)}for(let g=0,m=l.length;g<m;g++){let v=l[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],b=v[0]+f,_=v[1]+f,F=v[2]+f;n.push(b,_,F),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return fy(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function fy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ne=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,d=[],f=new I,u=new I,l=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let F=0;F<=e;F++){let S=F/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+b*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(S+_,1-b),v.push(h++)}d.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let b=d[m][v+1],_=d[m][v],F=d[m+1][v],S=d[m+1][v+1];(m!==0||o>0)&&l.push(b,_,S),(m!==n-1||c<Math.PI)&&l.push(_,F,S)}this.setIndex(l),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ln=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],d=new I,f=new I,u=new I;for(let l=0;l<=n;l++)for(let p=0;p<=s;p++){let x=p/s*r,g=l/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(p/s),h.push(l/n)}for(let l=1;l<=n;l++)for(let p=1;p<=s;p++){let x=(s+1)*l+p-1,g=(s+1)*(l-1)+p-1,m=(s+1)*(l-1)+p,v=(s+1)*l+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ii=class i extends we{constructor(t=new nr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,h=new dt,d=new I,f=[],u=[],l=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(l,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),v(),m()}function g(b){d=t.getPointAt(b/e,d);let _=o.normals[b],F=o.binormals[b];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,w=Math.sin(T),M=-Math.cos(T);c.x=M*_.x+w*F.x,c.y=M*_.y+w*F.y,c.z=M*_.z+w*F.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=d.x+n*c.x,a.y=d.y+n*c.y,a.z=d.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let F=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),T=(s+1)*b+_,w=(s+1)*(b-1)+_;p.push(F,S,w),p.push(S,T,w)}}function v(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)h.x=b/e,h.y=_/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ia[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wi=class extends Gi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Br=class extends Gi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new mt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function Po(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function py(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Il=class extends sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hh:r=t,a=2*e-n;break;case Wh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hh:o=t,c=2*n-e;break;case Wh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,l=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-l)*g+(1.5+l)*x+.5*p,_=l*g-l*x;for(let F=0;F!==a;++F)r[F]=m*o[d+F]+v*o[h+F]+b*o[c+F]+_*o[f+F];return r}},Pl=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=(n-e)/(s-e),f=1-d;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[c+u]*d;return r}},Dl=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&py(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],d=t[a+1];if(h!==d&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,l=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let l=0;l!==n;++l)e[u+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=ol;var gs=class extends Hn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Bo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Hn{};Fl.prototype.ValueTypeName="color";var Ll=class extends Hn{};Ll.prototype.ValueTypeName="number";var Ul=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let d=h+a;h!==d;h+=4)Re.slerpFlat(r,0,o,h-a,o,h,c);return r}},aa=class extends Hn{InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Hn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Bo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Hn{};Nl.prototype.ValueTypeName="vector";var Bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return h.push(d,f),this},this.removeHandler=function(d){let f=h.indexOf(d);return f!==-1&&h.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=h.length;f<u;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(d))return p}return null}}},my=new Bl,zl=class{constructor(t){this.manager=t!==void 0?t:my,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ca=class extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vc=new te,$u=new I,Ju=new I,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$u.setFromMatrixPosition(t.matrixWorld),e.position.copy($u),Ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ju),e.updateMatrixWorld(),vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ku=new te,yr=new I,Mc=new I,Ol=class extends la{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),yr.setFromMatrixPosition(t.matrixWorld),n.position.copy(yr),Mc.copy(n.position),Mc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mc),n.updateMatrixWorld(),s.makeTranslation(-yr.x,-yr.y,-yr.z),Ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku)}},ha=class extends zr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},kl=class extends la{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new kl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var th="\\[\\]\\.:\\/",gy=new RegExp("["+th+"]","g"),eh="[^"+th+"]",xy="[^"+th.replace("\\.","")+"]",_y=/((?:WC+[\/:])*)/.source.replace("WC",eh),yy=/(WCOD+)?/.source.replace("WCOD",xy),vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),My=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),by=new RegExp("^"+_y+yy+vy+My+"$"),Sy=["material","materials","bones","map"],Vl=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gy,"")}static parseTrackName(t){let e=by.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Vl;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qi=Math.PI/180,Ie=(i,t,e)=>Math.min(e,Math.max(t,i)),bi=i=>Math.min(1,Math.max(0,i)),de=(i,t,e)=>i+(t-i)*e,ma=i=>i*i*(3-2*i),Yi=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},ri=(i,t)=>1-Math.exp(-i*t);function _s(i,t,e,n=1,s=128){let r=document.createElement("canvas");r.width=Math.max(2,Math.round(i*s)),r.height=Math.max(2,Math.round(t*s));let o=r.getContext("2d");o.scale(s,s),e(o,i,t);let a=new Mi(r);return a.colorSpace=He,a.wrapS=a.wrapT=Er,a.anisotropy=n,a.userData.size=[i,t],a}function ga(i,t){if(!i)return null;let e=new Image;return e.onload=()=>{try{t(e)}catch{}},e.onerror=()=>{},e.decoding="async",e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),e}var ae=(i,t=.9,e)=>new Wi(Object.assign({color:i,roughness:t},e));function ge(i,t,e,n=0,s=0,r=0,o=!0){let a=new Ee(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var Je=(i,t,e,n,s,r,o,a,c)=>ge(i,new Gn(e,n,s),t,r,o,a,c);function Si(i,t){i&&(i.traverse(e=>{e.geometry&&e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:e.material?[e.material]:[])n.map&&!(t&&t.has(n.map))&&n.map.dispose(),n.dispose()}),i.removeFromParent())}function nh(i,t=6){let e=/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(i||"");if(!e)return null;let n=parseFloat(e[3]),s=parseFloat(e[4]);if(!(n>0&&s>0))return null;let r=i.replace(/<svg\b/,o=>o+` width="${Math.round(n*t)}" height="${Math.round(s*t)}"`);return r.indexOf("xmlns=")<0&&(r=r.replace(/<svg\b/,o=>o+' xmlns="http://www.w3.org/2000/svg"')),[r,n,s]}function wd(i,t,e,n){let s=nh(i);if(!s)return null;let r=t*s[1]/s[2],o=new Wi({color:"#ffffff",roughness:1,alphaTest:.5,side:Oe}),a=new Ee(new jn(r,t),o);return a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,ga(s[0],c=>{if(!a.parent)return;let h=document.createElement("canvas");h.width=Math.round(s[1]*6),h.height=Math.round(s[2]*6),h.getContext("2d").drawImage(c,0,0,h.width,h.height);let d=new Mi(h);d.colorSpace=He,d.anisotropy=e,o.map=d,o.needsUpdate=!0,a.visible=!0,n()}),a.userData.w=r,a}var Rd=(i,t=.45)=>{let e=new mn;for(let n=0;n<10;n++){let s=n*Math.PI/5+Math.PI/2,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},Id=[[0,-17],[3.2,-9.6],[9.6,-13],[7.8,-5.4],[15.4,-4.8],[10,.4],[14.6,4.8],[6.6,4.6],[5.8,13],[0,7.6],[-5.8,13],[-6.6,4.6],[-14.6,4.8],[-10,.4],[-15.4,-4.8],[-7.8,-5.4],[-9.6,-13],[-3.2,-9.6]];function wy(i){if(i==="ball")return new Ne(.075,14,10).translate(0,-.085,0);let t=new mn;if(i==="flag")t.moveTo(-.1,0),t.lineTo(.1,0),t.lineTo(0,-.2),t.closePath();else if(i==="heart")t.moveTo(0,-.2),t.bezierCurveTo(-.15,-.11,-.16,-.03,-.12,0),t.bezierCurveTo(-.08,.03,-.02,.02,0,-.03),t.bezierCurveTo(.02,.02,.08,.03,.12,0),t.bezierCurveTo(.16,-.03,.15,-.11,0,-.2);else{if(i==="star")return new ir(Rd(.1)).translate(0,-.1,0);if(i==="flower")return new ni(.085,20).translate(0,-.09,0);if(i==="leaf")Id.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*.0075,-n*.0075-.13)),t.closePath();else return null}return new ir(t)}var Ty=1.134/80,Ay={tsuyu:.42/80,summer:.42/40};function qe(){let i=[],t=[],e=[],n=new mt,s=new te,r=new te,o=new ie,a=new I,c=new Re,h=new Dn(0,0,0,"YXZ"),d=new I,f=new I,u=new te,l=[],p=m=>{m&&m.isQuaternion?c.copy(m):(h.set(m?m[0]:0,m?m[1]:0,m?m[2]:0),c.setFromEuler(h))},x=m=>{Array.isArray(m)?d.set(m[0],m[1],m[2]):d.setScalar(m??1)},g={add(m,v,b=0,_=0,F=0,S,T){let w=m.index?m.toNonIndexed():m;p(S),x(T),s.compose(f.set(b,_,F),c,d).premultiply(u),o.getNormalMatrix(s);let M=w.attributes.position,y=w.attributes.normal,E=typeof v=="function";E||n.set(v);for(let R=0;R<M.count;R++)a.fromBufferAttribute(M,R),E&&v(a,n),a.applyMatrix4(s),i.push(a.x,a.y,a.z),a.fromBufferAttribute(y,R).applyMatrix3(o).normalize(),t.push(a.x,a.y,a.z),e.push(n.r,n.g,n.b);return w!==m&&w.dispose(),m.dispose(),g},group(m,v,b,_,F,S){return l.push(u.clone()),p(_),x(F),u.multiply(r.compose(f.set(m,v,b),c,d)),S(),u.copy(l.pop()),g},count:()=>i.length/9,mesh(m=.85,v,b=!0){let _=new we;_.setAttribute("position",new $t(i,3)),_.setAttribute("normal",new $t(t,3)),_.setAttribute("color",new $t(e,3));let F=new Ee(_,ae("#ffffff",m,Object.assign({vertexColors:!0},v)));return F.castShadow=b,F.receiveShadow=!0,F}};return g}var pe=(i=1,t=14,e=10)=>new Ne(i,t,e),gn=(i,t,e,n=16,s=!1)=>new rn(i,t,e,n,1,s),hn=(i,t,e)=>new Gn(i,t,e),ys=i=>new I(i[0],i[1],i[2]||0),Ey=(i,t,e=14,n=6)=>new ii(new ti(i.map(ys)),e,t,n,!1);function Un(i,t,e,n,s,r){i.add(Ey(t,e,s,r),n);let o=t[0],a=t[t.length-1];i.add(pe(e,8,6),n,o[0],o[1],o[2]||0),i.add(pe(e,8,6),n,a[0],a[1],a[2]||0)}function Vr(i,t,e,n,s){let r=[[-i/2,s,-t/2],[i/2,s,-t/2],[i/2,s,t/2],[-i/2,s,t/2]],o=[[-e/2,0,-n/2],[e/2,0,-n/2],[e/2,0,n/2],[-e/2,0,n/2]],a=[[r[3],r[2],r[1],r[0]],[o[0],o[1],o[2],o[3]],[o[3],o[2],r[2],r[3]],[o[1],o[0],r[0],r[1]],[o[2],o[1],r[1],r[2]],[o[0],o[3],r[3],r[0]]],c=[];for(let[d,f,u,l]of a)c.push(...d,...f,...u,...d,...u,...l);let h=new we;return h.setAttribute("position",new $t(c,3)),h.computeVertexNormals(),h}function Pd(i,t){let e=new mn;return i.forEach(([n,s],r)=>e[r?"lineTo":"moveTo"](n,s)),e.closePath(),new ms(e,{depth:t,bevelEnabled:!1,curveSegments:6}).translate(0,0,-t/2)}function Wn(i,t,e,n,s,r=0,o=!1){let a=e*Math.sqrt(Math.max(0,1-(n/i)**2-(s/t)**2));o&&(a=-a);let c=n/(i*i),h=s/(t*t),d=a/(e*e),f=Math.hypot(c,h,d)||1;return{x:n+c/f*r,y:s+h/f*r,z:a+d/f*r,rx:-Math.asin(h/f),ry:Math.atan2(c,d)}}function Td(i,t,e,n,s,r,o,a=0,c=[0,0,0]){let h=s.map(([d,f])=>{let u=Wn(t,e,n,d,f,a);return[u.x+c[0],u.y+c[1],u.z+c[2]]});Un(i,h,r,o,Math.max(8,s.length*3),5)}var Hr=(i,t,e,n=8)=>Array.from({length:n+1},(s,r)=>{let o=r/n,a=1-o;return[a*a*i[0]+2*a*o*t[0]+o*o*e[0],a*a*i[1]+2*a*o*t[1]+o*o*e[1]]}),Cy=new I(0,1,0),Ry=new I(1,0,0),Ad=(i,t,e=Cy)=>new Re().setFromUnitVectors(e,ys(t).sub(ys(i)).normalize()),Ed=(i,t,e,n)=>i.set(t).lerp(Iy.set(e),n),Iy=new mt,Cd=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Gr=(i,t=.7)=>Pd(Id.map(([e,n])=>[e*i,-n*i]),t),ih={halloween(){let i=qe(),t=22,e=16,n=20,s=16,r=(c,h)=>1+.06*Math.cos(c*8)*h,o=new Ne(1,32,16,-Math.PI/2);{let c=o.attributes.position;for(let h=0;h<c.count;h++){let d=c.getX(h),f=c.getY(h),u=c.getZ(h),l=Math.sqrt(Math.max(0,1-f*f)),p=r(Math.atan2(u,d),l);c.setXYZ(h,d*p,f*(.9+.1*l),u*p)}o.computeVertexNormals()}i.add(o,(c,h)=>{let d=Math.sqrt(Math.max(0,1-c.y*c.y));Ed(h,"#F0A04B","#C97A30",Cd(.55,1,(1-Math.cos(Math.atan2(c.z,c.x)*8))/2)*d*.9)},0,s,0,null,[t,e,n]);let a=(c,h,d=0)=>{let f=Wn(t,e,n,c,h,d),u=c/t,l=h/e,p=Math.sqrt(Math.max(0,1-u*u-l*l)),x=r(Math.atan2(p,u),Math.sqrt(Math.max(0,1-l*l)));return f.x*=x,f.z*=x,f.y+=s,f};for(let c of[-1,1]){let h=a(c*8.33,1,.2);i.add(Pd([[c*1.67,3],[-c*3.33,-1],[c*1.67,-2]],1.4),"#5A3A24",h.x,h.y,h.z,[h.rx,h.ry,0])}{let c=Hr([-9,-7],[0,-13],[9,-7],10).map(([h,d])=>{let f=a(h,d,.3);return[f.x,f.y,f.z]});Un(i,c,1.2,"#5A3A24",24,5)}return Un(i,[[0,s+14.6,0],[.6,s+19,0],[3,s+22.5,0],[7,s+24.5,0]],1.7,"#5C8A3A",12,7),i.add(pe(7,16,12),"#9F8BD6",26,7,8),i.add(pe(6,16,12),"#F7A9C4",-26,6,6),{g:i.mesh(.8),r:.42}},newyear(){let i=qe();return i.add(Vr(48,46,60,56,12),"#C9A97A"),i.add(pe(1,24,14),"#FFFFFF",0,21,0,null,[26,10,22]),i.add(pe(1,24,14),"#FFFFFF",0,37,0,null,[19,8,16]),i.add(pe(8,18,12),"#F5A43A",0,51.5,0,null,[1,.92,1]),i.add(gn(.9,.9,2.6,8),"#5C8A3A",0,59.4,0),i.add(pe(1,10,8),"#5C8A3A",4.6,60.2,0,[0,0,.45],[5,1.1,2.6]),{g:i.mesh(.85),r:.46}},valentine(){let i=qe(),t="#FFFFFF";i.add(hn(48,32,42),"#F497B0",0,16,0),i.add(hn(56,12,50),"#F7A9C4",0,36,0),i.add(hn(5,30.6,43),t,0,15.3,0),i.add(hn(48.8,30.6,5),t,0,15.3,0),i.add(hn(5.4,12.8,50.8),t,0,36,0),i.add(hn(56.8,12.8,5.4),t,0,36,0);for(let e of[-1,1])i.add(pe(1,14,10),t,e*7.8,47.4,0,[0,0,e*.42],[7.6,4.6,4]);return i.add(pe(2.9,12,8),t,0,44.8,0),{g:i.mesh(.8),r:.44}},sakura(){let i=qe(),t="#8B5A3C";i.add(gn(10,7,28,20),"#7EC4E8",0,14,0),i.add(new Ln(10,1.1,8,20),"#7EC4E8",0,28,0,[Math.PI/2,0,0]);let e=[[-26,70,6],[28,68,-4],[2,74,-2],[-8,62,20],[10,60,-20]],n=[[-12,48,3],[12,46,-2],[2,50,-1],[-5,46,9],[6,45,-9]];return e.forEach((r,o)=>Un(i,[[0,24,0],n[o],r],1.3,t,12,6)),[[-26,70,6],[-16,62,5],[28,68,-4],[16,58,-3],[2,74,-2],[-6,52,2],[10,46,0],[-8,62,20],[-4,50,12],[10,60,-20],[6,49,-11],[-20,52,-6],[20,50,8]].forEach(([r,o,a],c)=>{let h=Math.hypot(r,a),d=h<5?c*1.9:Math.atan2(r,a),f=h<5?-1.2:-.45;i.group(r,o,a,[f,d,c*.7],1,()=>{for(let u=0;u<5;u++){let l=u*Math.PI*2/5+Math.PI/2;i.add(pe(3.3,8,6),"#F9C6D3",Math.cos(l)*3.5,Math.sin(l)*3.5,0,null,[1,1,.5])}i.add(pe(1.9,8,6),"#E8869E",0,0,.9,null,[1,1,.8])})}),{g:i.mesh(.85),r:.34}},kodomo(){let i=new le,t=qe(),e=-30;t.add(gn(1.7,1.9,92,10),"#8B5A3C",e,46,0),t.add(pe(4,14,10),"#F5C843",e,93,0),t.add(gn(5,6.6,3,14),"#8B5A3C",e,1.5,0),i.add(t.mesh(.85));let n=[[76,50,"#2E2A33"],[52,44,"#E8505A"],[28,36,"#5B8FD9"]].map(([s,r,o])=>{let a=qe(),c=[[5.4,0],[7.4,2.5],[8,r*.32],[6.8,r*.7],[4.4,r],[6.9,r+8]].map(([d,f])=>new dt(d,f));a.group(0,0,0,null,[1,1,.62],()=>{a.add(new ei(c,18),o,0,0,0,[0,0,-Math.PI/2]),a.add(new Ln(5.4,.9,6,18),"#FFFFFF",0,0,0,[0,Math.PI/2,0])});for(let d of[-1,1])a.add(pe(2.7,10,8),"#FFFFFF",8,1.6,d*4.9,null,[1,1,.35]),a.add(pe(1.3,8,6),"#2E2A33",8.3,1.6,d*5.6,null,[1,1,.4]);let h=a.mesh(.85,{side:Oe});return h.position.set(e+2,s,0),i.add(h),h});return{g:i,r:.45,tick(s){n.forEach((r,o)=>{r.rotation.y=Math.sin(s*1.5+o*1.3)*.15,r.rotation.z=Math.sin(s*1.1+o*.9)*.05-.05})}}},tanabata(){let i=qe(),t="#7CC26A",e=o=>-6*(o/92)**1.6;Un(i,[1.7,30,62,92].map(o=>[e(o),o,0]),1.7,"#5C8A3A",16,7);let n=(o,a)=>{let c=[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],h=ys(a).sub(ys(o)).length();i.add(pe(1,10,6),t,c[0],c[1],c[2],Ad(o,a,Ry),[h/2,2.1,2.1])},s=["#F0728E","#F5C843","#7EC4E8","#B8A6EC","#7CC26A","#F0A04B"];[[22,26,6],[52,22,-5],[18,48,-7],[58,46,7],[26,70,3],[56,70,-4]].forEach(([o,a,c],h)=>{let d=o-40,f=98-a,u=d<0?-1:1;n([e(f-2),f-2,0],[d,f,c]),i.add(hn(6,14,.7),s[h],d-u*1,f-9.5,c,[0,h*.9-1.6,0]),i.add(gn(.3,.3,3,5),"#B9A79A",d-u*1,f-1.5,c)}),[[5,84,12],[-9,60,-14],[7,40,13],[-5,30,-12],[-11,87,-7],[3,91,3]].forEach(([o,a,c])=>n([e(a-3),a-3,0],[o+e(a),a,c]));let r=i.mesh(.85);return{g:r,r:.3,tick(o){r.rotation.z=Math.sin(o*.9)*.02,r.rotation.x=Math.sin(o*.7+1)*.012}}},summer(){let i=qe(),t=32,e=.5;i.add(new Ne(t,22,22,-e,e*2,0,Math.PI),(s,r)=>Ed(r,"#3E8A45","#2C6A36",Cd(.2,.8,Math.abs(Math.sin(Math.atan2(s.z,-s.x)*9+Math.sin(s.y*.55)*.5)))),0,t,0,[0,0,Math.PI/2]);let n=(s,r)=>{let o=new mn;return o.moveTo(-s,0),o.absarc(0,0,s,Math.PI,Math.PI*2,!1),r>0&&(o.lineTo(r,0),o.absarc(0,0,r,Math.PI*2,Math.PI,!0)),o.closePath(),new ir(o,18)};for(let s of[1,-1]){let r=new I(0,Math.sin(e),s*Math.cos(e)),o=new I(0,Math.cos(e),-s*Math.sin(e)),a=new I().crossVectors(o,r),c=new Re().setFromRotationMatrix(new te().makeBasis(a,o,r));i.group(0,t,0,c,1,()=>{i.add(n(t,t-1.4),"#3E8A45"),i.add(n(t-1.4,t-3.2),"#F2EFC9"),i.add(n(t-3.2,0),"#E8505A"),[[-14,8],[0,12],[14,8]].forEach(([h,d])=>i.add(pe(1,8,6),"#2E2A33",h,-d,.2,null,[1.6,2.6,.8]))})}return{g:i.mesh(.75),r:.4}},tsukimi(){let i=qe(),t="#B9A06A",e="#E7D9B0",n=-13;i.add(gn(5.2,6.4,14,16),"#C9A97A",n,7,0);let s=[[[n,12,0],[n-1.5,30,0],[n-3,48,0]],[[n,12,0],[n-5,45,3],[n-17,66,5]],[[n+1,12,0],[n+7,45,-3],[n+25,62,-4]],[[n,12,1],[n+1,44,8],[n+5,60,18]],[[n,12,-1],[n-3,42,-8],[n-3,58,-16]]],r=[[[n-3,48,0],[n+1,64,0]],[[n-17,66,5],[n-15,52,6]],[[n+25,62,-4],[n+37,61,-5]],[[n+5,60,18],[n+8,47,23]],[[n-3,58,-16],[n-2,45,-21]]];s.forEach(a=>Un(i,a,1.1,t,12,5)),r.forEach(([a,c])=>{let h=ys(c).sub(ys(a)).length();i.add(pe(1,10,8),e,(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2,Ad(a,c),[2.9,h/2+1.5,2.9])});let o=19;return i.add(Vr(22,22,30,30,8),"#C9A97A",o,0,0),[[-6.4,3.7],[6.4,3.7],[0,-7.4]].forEach(([a,c])=>i.add(pe(6,14,10),"#FFFFFF",o+a,13.6,c)),i.add(pe(6,14,10),"#FFFFFF",o,23,0),{g:i.mesh(.85),r:.44}},momiji(){let i=new le,t=qe(),e=32,n=22,s=26;t.add(new Ne(1,24,10,0,Math.PI*2,0,Math.PI/2),"#E7A05A",0,0,0,null,[e,n,s]);let r=[[20,56,"#E8505A",-20],[34,50,"#F5C843",10],[48,52,"#D9772E",-8],[60,58,"#E8505A",24],[28,62,"#F0A04B",0],[52,63,"#F5C843",-30]],o=f=>s*Math.sqrt(Math.max(0,1-(f/e)**2)),a=-Math.PI/2+.16,c=2.4,h=(f,u,l,p,x)=>{let g=p*Math.PI/180;if(u<7){t.add(Gr(.42),l,f,c,x?-o(f)-1.5:o(f)+3,[a,x?Math.PI:0,x?g:-g]);return}let m=Wn(e,n,s,f,u,.5,x);t.add(Gr(.42),l,m.x,m.y,m.z,[m.rx,m.ry,x?g:-g])};r.forEach(([f,u,l,p],x)=>{h(f-40,66-u,l,p,!1),h(40-f+(x%2?3:-3),66-u+x%3*2-1,r[(x+2)%6][2],p,!0)});{let f=Wn(e,n,s,-2,21.4,.5);t.add(Gr(.4),"#F5C843",f.x,f.y,f.z,[f.rx,f.ry,2.2])}t.add(Gr(.4),"#F0A04B",-e-2.5,c,5,[a,-Math.PI/2,.5]),t.add(Gr(.4),"#D9772E",e+3,c,-4,[a,Math.PI/2,-.4]),t.group(6,27.5,3,[0,.25,.24],1,()=>{t.add(pe(1,18,12),"#9B5C9E",0,0,0,null,[15.5,6.8,6.8]),t.add(pe(1,14,10),"#F7D774",12.6,.2,0,null,[3.4,5,5])}),i.add(t.mesh(.85));let d=qe();return Un(d,[[4,40,3],[1.5,45.5,3],[4,51,3]],1,"#BDB5C8",10,5),Un(d,[[12,42,3],[9.5,47.5,3],[12,53,3]],1,"#BDB5C8",10,5),i.add(d.mesh(1,{transparent:!0,opacity:.7,depthWrite:!1},!1)),{g:i,r:.46}},toshikoshi(){let i=qe(),t=n=>34-6*n/26,e=n=>28-5*n/26;i.add(Vr(56,46,68,56,26),"#E8505A");for(let n of[6,16]){for(let s=-t(n)+5;s<t(n)-3;s+=8)for(let r of[-1,1])i.add(hn(4,1.3,.7),"#F7C1C6",s+2,n,r*(e(n)+.12));for(let s=-e(n)+5;s<e(n)-3;s+=8)for(let r of[-1,1])i.add(hn(.7,1.3,4),"#F7C1C6",r*(t(n)+.12),n,s+2)}return i.add(hn(72,7,60),"#C9A97A",0,28.5,0),i.add(gn(11.5,14,7,20),"#E6D2AE",0,35.5,0),[[-7,42.4,2.5],[7,42.4,2.5],[0,42.4,-8.5],[0,50.6,-1]].forEach(([n,s,r])=>{i.add(pe(6,16,12),"#F5A031",n,s,r,null,[1,.9,1]),i.add(gn(.9,1.1,1.3,6),"#3E7A30",n+.4,s+5.6,r)}),{g:i.mesh(.85),r:.5}},setsubun(){let i=qe(),t=-14,e="#D9B886",n="#8B6A3E",s="#EED19A";i.add(Vr(40,36,34,30,26),e,t,0,0);for(let a of[-1,1])i.add(hn(41.4,2,2),n,t,25.6,a*17.6),i.add(hn(2,2,37.2),n,t+a*19.7,25.6,0);let r=a=>Math.sin(a*12.9898)*43758.5453%1,o=0;return[[4,27.4,8.2],[3,31.8,8],[2,35.8,7.4]].forEach(([a,c,h])=>{for(let d=0;d<a;d++)for(let f=0;f<a;f++)o++,i.add(pe(3.6,9,7),s,t+(d-(a-1)/2)*h+r(o)*1.2,c+r(o+50)*.8,(f-(a-1)/2)*h+r(o+99)*1.2,null,[1,.86,1])}),i.group(23,18.2,7,[-.22,-.18,-.17],1,()=>{i.add(pe(1,26,16),"#E8505A",0,0,0,null,[16,18,5.5]);for(let d of[-1,1]){i.add(new Hi(3.5,11.5,12),"#F5C843",d*9,19,0,[0,0,-d*.3]),Td(i,16,18,5.5,Hr([d*10,4],[d*6,8],[d*2,4],6),1.15,"#2E2A33",.5),Un(i,[[d*14,12,-1],[d*16.6,19.5,-1.5],[d*12.4,26,-1]],1.5,"#5A3A24",10,6);{let f=Wn(16,18,5.5,d*3.6,-9.2,.9);i.add(new Hi(1.3,3.2,8),"#FFFFFF",f.x,f.y-1.2,f.z,[Math.PI,0,0])}}Td(i,16,18,5.5,Hr([-7,-7],[0,-12],[7,-7],8),1.1,"#2E2A33",.5)}),{g:i.mesh(.85),r:.46}},hina(){let i=qe(),t="#2E2A33",e="#FBF3EA",n="#F5C843";i.add(Vr(68,38,76,44,14),"#E8505A"),i.add(hn(69.8,1.6,39.8),n,0,12.2,0);let s=(r,o,a,c)=>{let h=f=>14-6*(f-14)/26;i.add(gn(8,14,26,20),o,r,27,0),i.add(pe(1,16,8),o,r,40,0,null,[8,2.4,8]);for(let f of[-1,1]){let u=[[f*6,39.6],[f*3,27],[0,14.6]].map(([l,p])=>{let x=h(p)+.3;return[r+l,p,Math.sqrt(Math.max(0,x*x-l*l))]});Un(i,u,.8,a,10,5)}c&&i.add(gn(11.3,12,3,20,!0),n,r,26,0);let d=49;i.add(pe(9,20,14),e,r,d,0),i.add(new Ne(9.5,20,10,0,Math.PI*2,0,c?1.72:1.5),t,r,d,0,[-.55,0,0]),c?(i.add(pe(1,12,10),t,r,d-8,-7.4,null,[6.6,11,2.8]),i.add(new Hi(4.6,6.4,6),n,r,d+11.2,-.6)):i.add(gn(2.5,3,9,10),t,r,d+12.4,-1.4);{let f=Hr([-2.9,-3.3],[0,-5.6],[2.9,-3.3],6).map(([u,l])=>{let p=Wn(9,9,9,u,l,.25);return[r+p.x,d+p.y,p.z]});Un(i,f,.55,"#3A2A33",10,5)}for(let f of[-1,1]){let u=Wn(9,9,9,f*4.4,-2.6,.05);i.add(pe(1,8,6),"#FF9DB2",r+u.x,d+u.y,u.z,[u.rx,u.ry,0],[2,2,.5]);let l=Wn(9,9,9,f*3.1,.2,.1);i.add(pe(1,8,6),"#3A2A33",r+l.x,d+l.y,l.z,[l.rx,l.ry,0],[.9,.9,.45])}};return s(-16,"#2E3A6E","#5B6FB0",!1),s(16,"#E8505A","#F7C1C6",!0),{g:i.mesh(.85),r:.5}}},sh={tsuyu(){let i=qe(),t=-24;i.add(gn(.5,.5,14,5),"#9AA3B5",0,-7,0),i.add(pe(11,20,14),"#FFFFFF",0,t,0);let e=[[0,-52],[15.5,-52.6],[15.2,-51],[12.4,-44],[9,-37],[6.4,-32.5],[4.5,-31]].map(([s,r])=>new dt(s,r));i.add(new ei(e,20),"#FFFFFF"),i.add(new Ln(7.6,1.3,8,18),"#F0728E",0,-34.2,0,[Math.PI/2,0,0]);for(let s of[-1,1]){let r=Wn(11,11,11,s*4,1,.1);i.add(pe(1,8,6),"#3A3147",r.x,t+r.y,r.z,[r.rx,r.ry,0],[1.4,1.4,.6])}{let s=Hr([-3,-3],[0,-5.4],[3,-3],6).map(([r,o])=>{let a=Wn(11,11,11,r,o,.3);return[a.x,t+a.y,a.z]});Un(i,s,.7,"#3A3147",10,5)}let n=i.mesh(.9,{side:Oe},!1);return{g:n,tick(s){n.rotation.z=Math.sin(s*1.7)*.09,n.rotation.x=Math.sin(s*1.1+.8)*.04}}},summer(){let i=new le,t=qe(),e=qe(),n=qe();t.add(gn(.45,.45,14,5),"#9AA3B5",0,-7,0),t.add(new Ln(12,.7,6,24),"#6FA8C2",0,-26,0,[Math.PI/2,0,0]),t.add(gn(.3,.3,12,5),"#9AA3B5",0,-27,0),t.add(pe(1.6,10,8),"#C9A44C",0,-29,0),[-.9,0,.9].forEach((r,o)=>{let a=Wn(12,12,12,Math.sin(r)*8,4.5+(o===1?1.4:0),.15);t.add(pe(1,8,6),"#F0728E",a.x,-26+a.y,a.z,[a.rx,a.ry,0],[2,1.5,.5])}),i.add(t.mesh(.8,null,!1)),e.add(new Ne(12,24,12,0,Math.PI*2,0,Math.PI/2),"#CDEEF7",0,-26,0),i.add(e.mesh(.25,{transparent:!0,opacity:.72,side:Oe,depthWrite:!1},!1)),n.add(gn(.3,.3,4,5),"#9AA3B5",0,-2,0),n.add(hn(10,20,.5),"#FFF3C9",0,-14,0),n.add(hn(10.6,1,.6),"#C9A44C",0,-4.2,0),n.add(hn(10.6,1,.6),"#C9A44C",0,-23.8,0);let s=n.mesh(.9,{side:Oe},!1);return s.position.y=-32,i.add(s),{g:i,tick(r){i.rotation.z=Math.sin(r*2.1)*.07,s.rotation.z=Math.sin(r*2.1-.9)*.22,s.rotation.y=Math.sin(r*.8)*.5}}}},H1={item:Object.keys(ih).concat("christmas"),hang:Object.keys(sh)};function Dd(i,t,e){let n={solid:0,item:null,board:null,hang:null,strings:[],u:0,v:0,n:6,key:"",tick:null,hangTick:null,kind:""},s=new le;i.add(s);function r(){for(let c of n.strings)Si(c);n.strings=[],Si(n.item),n.item=null,n.board=null,Si(n.hang),n.hang=null,n.solid=0,n.tick=null,n.hangTick=null,n.kind=""}function o(){let c=new le,h=qe(),d=qe();h.add(new rn(.08,.1,.24,12),"#8B5A3C",0,.12,0),[[.5,.62,.2],[.4,.56,.56],[.29,.5,.9]].forEach(([l,p,x],g)=>h.add(new Hi(l,p,24),g%2?"#347A3C":"#3E8A45",0,x+p/2,0)),c.add(h.mesh(.9));let f=ge(c,new ms(Rd(.12),{depth:.03,bevelEnabled:!1}),ae("#F5C843",.5,{emissive:"#F5C843",emissiveIntensity:.25}),0,1.47,-.015,!1);f.name="star";let u=["#E8505A","#F5C843","#7EC4E8","#FFFFFF"];return[[.3,.42,.5],[-.34,.5,2.2],[.1,.5,3.9],[.27,.8,1.3],[-.24,.82,3.2],[.02,.86,5.2],[.16,1.12,2.6],[-.15,1.14,.4]].forEach(([l,p,x],g)=>{let m=Math.abs(l)+.02;d.add(new Ne(.052,12,8),u[g%4],Math.cos(x)*m,p,Math.sin(x)*m)}),c.add(d.mesh(.45,null,!1)),c}function a(){if(!n.item||n.board)return;let c=[n.v,n.u,n.n-n.v,n.n-n.u];n.item.rotation.y=[0,Math.PI/2,Math.PI,-Math.PI/2][c.indexOf(Math.min(c[0],c[1],c[2],c[3]))]}return n.set=(c,h,d,f)=>{if(r(),n.n=d,!!c){if(c.garland&&c.garland[0]){let[u,l]=c.garland,p=wy(u);p&&h.forEach(x=>{let g=new le;g.position.z=.02,x.g.add(g),n.strings.push(g);let m=d*.05,v=d*.95,b=f-.1,_=.1+d*.03,F=new nr(new I(m,b,.02),new I((m+v)/2,b-_*2,.02),new I(v,b,.02)),S=ge(g,new ii(F,24,.008,5),ae("#B9A79A",.9),0,0,0,!1);S.receiveShadow=!1;let T=l.map(w=>ae(w,.8,{side:Oe}));for(let w=1;w<11;w++){let M=F.getPoint(w/11),y=ge(g,p,T[w%T.length],M.x,M.y,u==="ball"?.06:.03,!1);if(y.receiveShadow=!1,u==="flower"){let E=ge(g,new ni(.032,12),ae("#F5C04A",.8),M.x,M.y-.09,.034,!1);E.receiveShadow=!1}}g.traverse(w=>{w.castShadow=!1})})}if(c.item){let u=n.item=new le;s.add(u);let l=null;if(c.id==="christmas")u.add(o()),n.solid=.5,n.kind="solid";else{if(Object.prototype.hasOwnProperty.call(ih,c.id))try{l=ih[c.id]()}catch{l=null}if(l){let p=new le;p.scale.setScalar(Ty),p.add(l.g),u.add(p),n.solid=l.r||.42,n.tick=l.tick||null,n.kind="solid"}else{let p=nh(c.item),x=p?1.05*p[2]/p[1]*1.08:1.2,g=n.board=wd(c.item,x,t,e);g&&(g.position.y=x/2-x*.04,u.add(g));let m=ge(u,new ni(.42,24),new An({color:"#3A283C",transparent:!0,opacity:.16,depthWrite:!1}),0,.012,0,!1);m.rotation.x=-Math.PI/2,m.receiveShadow=!1,n.solid=.42,n.kind="board"}}u.position.set(n.u,0,n.v),a()}if(c.hang&&h[0]){let u=n.hang=new le;h[0].g.add(u);let l=null;if(Object.prototype.hasOwnProperty.call(sh,c.id))try{l=sh[c.id]()}catch{l=null}if(l){u.position.set(h[0].at(d/2-1.25),f-.46-(n.strings.length?.16:0),.2);let x=new le;x.scale.setScalar(Ay[c.id]||.42/80),x.add(l.g),u.add(x);let g=ge(u,new rn(.012,.012,.2,6),ae("#B9A79A",.9),0,0,-.2/2,!1);g.rotation.x=Math.PI/2,g.receiveShadow=!1,g.name="peg",n.hangTick=l.tick||null}else{let p=nh(c.hang),x=p?.42*p[2]/p[1]:.63,g=wd(c.hang,x,t,e);u.position.set(h[0].at(d/2-1.25),f-.46,.06),g&&(g.position.y=-x/2,u.add(g),n.hangTick=m=>{u.rotation.z=Math.sin(m*2.1)*.1})}}e()}},n.place=(c,h)=>{n.u=c,n.v=h,n.item&&(n.item.position.set(c,0,h),a())},n.update=(c,h,d,f)=>{if(n.board&&n.item){let u=Math.atan2(d.position.x-n.item.position.x,d.position.z-n.item.position.z);Math.abs(u-n.item.rotation.y)>.002&&(n.item.rotation.y=u)}return f||(n.tick&&n.tick(h),n.hangTick&&n.hangTick(h)),!1},n.dispose=()=>{r(),i.remove(s)},n}var Zi=3.35,rh=.14,xe=.16,$i={morning:{hemi:["#fff3e8","#f1e2d2",2.15],sun:["#ffd9b4",1.9,[.9,.62,.5]],fill:.45,lamp:0,glow:0},day:{hemi:["#ffffff","#f3ebdf",2.3],sun:["#fff6e6",1.9,[.5,.9,.75]],fill:.5,lamp:0,glow:0},evening:{hemi:["#ffd9bd","#d9a384",1.55],sun:["#ff9d5e",2.3,[-.95,.5,.5]],fill:.35,lamp:2.5,glow:.35},night:{hemi:["#98a4ea","#3a4078",1.4],sun:["#9db2ff",.7,[-.6,.9,.45]],fill:.15,lamp:13,glow:1}},Fd={morning:["#FFC4A3","#CFE9FF"],day:["#9ED2F4","#DDF2FF"],evening:["#F3906A","#F9D29C"],night:["#141A3A","#323A74"]};function Py(i,t){let e=i.pc,n=(s,r,o)=>_s(s,r,a=>{a.fillStyle=i.base,a.fillRect(0,0,s,r),a.fillStyle=e,o(a)},t);switch(i.pat){case"stripe":return n(.5,.5,s=>s.fillRect(.15,0,.2,.5));case"check":return n(1,1,s=>{s.fillRect(0,0,.5,1),s.fillRect(0,0,1,.5)});case"wood":return n(.7,.5,s=>s.fillRect(0,0,.035,.5));case"star":return n(1,1,s=>{for(let[r,o,a]of[[.25,.25,.05],[.75,.7,.034]]){s.beginPath();for(let c=0;c<10;c++){let h=c*Math.PI/5-Math.PI/2,d=c%2?a*.45:a;s.lineTo(r+Math.cos(h)*d,o+Math.sin(h)*d)}s.fill()}for(let[r,o]of[[.6,.2],[.2,.78]])s.beginPath(),s.arc(r,o,.018,0,7),s.fill()});case"heart":return n(.8,.8,s=>{for(let[r,o]of[[.22,.22],[.62,.62]])s.save(),s.translate(r,o),s.scale(.62,.62),s.beginPath(),s.moveTo(0,.1),s.bezierCurveTo(-.15,0,-.19,-.09,-.12,-.14),s.bezierCurveTo(-.07,-.175,-.02,-.14,0,-.1),s.bezierCurveTo(.02,-.14,.07,-.175,.12,-.14),s.bezierCurveTo(.19,-.09,.15,0,0,.1),s.fill(),s.restore()})}return n(.5,.5,s=>{s.beginPath(),s.arc(.25,.25,.06,0,7),s.fill()})}function Dy(i,t){let e="rgba(120,80,40,.16)";return i.pat==="tile"?_s(1,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,1,1),n.fillStyle=i.c2,n.fillRect(0,0,.5,.5),n.fillRect(.5,.5,.5,.5)},t):i.pat==="tatami"?_s(2,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,2,1),n.fillStyle="rgba(90,110,50,.12)";for(let s of[.25,.5,.75])n.fillRect(0,s-.01,2,.02);n.fillStyle="rgba(90,110,50,.4)",n.fillRect(0,0,2,.023),n.fillRect(0,.977,2,.023),n.fillRect(0,0,.023,1),n.fillRect(1.977,0,.023,1)},t):i.pat==="plain"?_s(.5,.5,n=>{n.fillStyle=i.c1,n.fillRect(0,0,.5,.5),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(.25,.25,.028,0,7),n.fill()},t):_s(3,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,3,1),n.fillStyle=i.c2,n.globalAlpha=.28,n.fillRect(0,.5,1,.5),n.fillRect(1,0,2,.5),n.globalAlpha=1,n.fillStyle=e,n.fillRect(0,0,3,.018),n.fillRect(0,.982,3,.018),n.fillRect(0,.482,3,.036),n.fillRect(.982,0,.036,.5),n.fillRect(2.482,.5,.036,.5)},t)}function Fy(i,t){return _s(2,2,e=>{if(i.stripe){e.fillStyle=i.stripe[1],e.fillRect(0,0,2,2),e.fillStyle=i.stripe[0];for(let s=0;s<2;s+=.25)e.fillRect(s,0,.15,2);return}let n=i.id==="tricolore"?[[1,"#1F4FA3"],[.86,"#D9272E"],[.76,"#FFFFFF"],[.68,"#1F4FA3"]]:[[1,i.rings[2]],[.63,i.rings[1]],[.58,i.rings[0]]];for(let[s,r]of n)e.fillStyle=r,e.beginPath(),e.arc(1,1,s,0,7),e.fill()},t)}function Ld(i,t){let e=new ca("#ffffff","#e9dccb",2),n=new Or("#fff6e6",2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-4e-4,n.shadow.normalBias=.03;let s=new Or("#ffffff",.6),r=new ha("#ffd08a",0,11,1.6);i.add(e,n,n.target,s,s.target,r);let o=256,a=292,c=document.createElement("canvas");c.width=o,c.height=a;let h=document.createElement("canvas");h.width=o,h.height=a;let d=document.createElement("canvas");d.width=o,d.height=a;let f=new Mi(c);f.colorSpace=He;let u=new Set([f]),l={n:5,tod:"day",room:null,shell:null,items:null,walls:[],posts:[],clock:null,lampShade:null,food:null,viewImg:null,weather:null,wAcc:0,frame:null,spots:{},obstacles:[],bed:{u:3.5,v:1.1,r:.9},season:null,dirty:!0,keys:{},lights:{hemi:e,sun:n,fill:s,lampLight:r}},p=l.season=Dd(i,t,()=>{l.dirty=!0});function x(){let S=h.getContext("2d"),T=Fd[l.tod]||Fd.day,w=S.createLinearGradient(0,0,0,a),M=l.tod==="night";w.addColorStop(0,T[0]),w.addColorStop(1,T[1]),S.globalAlpha=1,S.fillStyle=w,S.fillRect(0,0,o,a);let y=(E,R,P,L,k)=>{S.globalAlpha=k,S.fillStyle=L,S.beginPath(),S.arc(E,R,P,0,7),S.fill(),S.globalAlpha=1};if(M){for(let E=0;E<26;E++)y((E*97+31)%o,(E*61+17)%(a*.8),E%3?1.6:2.3,"#FFFFFF",.8);y(198,62,30,"#F6F0C8",1),S.fillStyle=T[0],S.beginPath(),S.arc(184,55,28,0,7),S.fill()}else y(198,62,44,"#FFE6A1",.35),y(198,62,34,"#FFE6A1",1);if(S.globalAlpha=M?.15:.9,S.fillStyle="#FFFFFF",S.beginPath(),S.ellipse(84,190,50,19,0,0,7),S.fill(),S.beginPath(),S.ellipse(80,176,26,22,0,0,7),S.fill(),S.globalAlpha=1,l.viewImg){let E=Math.max(o/100,a/128),R=100*E,P=128*E;if(M){let L=d.getContext("2d");L.globalCompositeOperation="source-over",L.clearRect(0,0,o,a),L.drawImage(l.viewImg,(o-R)/2,a-P,R,P),L.globalCompositeOperation="source-atop",L.fillStyle="rgba(8,10,30,.5)",L.fillRect(0,0,o,a),S.drawImage(d,0,0)}else S.drawImage(l.viewImg,(o-R)/2,a-P,R,P)}g(0,0)}function g(S){let T=c.getContext("2d");T.globalAlpha=1,T.drawImage(h,0,0);let w=l.weather;if(!w){f.needsUpdate=!0;return}if(w==="rain"){T.strokeStyle="rgba(255,255,255,.55)",T.lineWidth=2,T.beginPath();for(let M=0;M<26;M++){let y=M*53%(o+60)-30,E=(M*89+S*520)%(a+60)-30;T.moveTo(y,E),T.lineTo(y-7,E+26)}T.stroke()}else{let M=w==="snow"?["#FFFFFF","#FFFFFF"]:w==="petals"?["#F9C6D3","#F4B4C6"]:["#E8705A","#F0A04B"],y=w==="snow"?26:w==="petals"?16:20;for(let E=0;E<22;E++){let R=(E*71+23)%o+Math.sin(S*.9+E)*(w==="snow"?5:9),P=(E*131%a+S*y*(1+E%3*.25))%(a+16)-8;T.fillStyle=M[E%2],T.beginPath(),w==="snow"?T.arc(R,P,E%2?3:4,0,7):T.ellipse(R,P,6.5,4.2,S*.8+E,0,7),T.fill()}}f.needsUpdate=!0}function m(S){Si(l.shell,u);let T=l.shell=new le;i.add(T);let w=l.n,M=ae("#FFFFFF",.8),y=ae("#F3EDE4",.9),E=Dy(S.floor,t);E.repeat.set(w/E.userData.size[0],w/E.userData.size[1]);let R=ge(T,new jn(w,w),ae("#ffffff",.92,{map:E}),w/2,0,w/2,!1);R.rotation.x=-Math.PI/2;let P=new mt(S.floor.c2).lerp(new mt("#6A4A34"),.28);Je(T,ae(P,.95),w+xe*2,rh,w+xe*2,w/2,-rh/2-.002,w/2,!1);let L=Py(S.wall,t);L.repeat.set(w/L.userData.size[0],Zi/L.userData.size[1]);let k=ae("#ffffff",.95,{map:L}),B=[{id:"A",pos:[0,0,w],ry:Math.PI/2,at:rt=>w-rt},{id:"B",pos:[0,0,0],ry:0,at:rt=>rt},{id:"C",pos:[w,0,0],ry:-Math.PI/2,at:rt=>rt},{id:"D",pos:[w,0,w],ry:Math.PI,at:rt=>w-rt}],$=l.walls;l.walls=B.map((rt,H)=>{let j=new le;return j.position.set(...rt.pos),j.rotation.y=rt.ry,T.add(j),ge(j,new Gn(w,Zi,xe),[y,y,y,y,k,y],w/2,Zi/2,-xe/2,!1),Je(j,M,w,.1,xe+.06,w/2,Zi+.05,-xe/2,!1),Je(j,M,w,.17,.035,w/2,.085,.018,!1),{id:rt.id,g:j,at:rt.at,k:$[H]?$[H].k:1,show:!0}});let[G,K,ct,lt]=l.walls;{let rt=new le;rt.position.set(G.at(w/2),1.7,0),G.g.add(rt),Je(rt,M,2.04,1.78,.07,0,0,.035),ge(rt,new jn(1.78,1.52),new An({map:f,toneMapped:!1}),0,0,.074,!1),Je(rt,M,.07,1.52,.03,0,0,.08,!1),Je(rt,M,1.78,.07,.03,0,0,.08,!1),Je(rt,y,2.24,.1,.22,0,-.94,.11)}{let rt=new le;rt.position.set(K.at(w*.26),2.2,.03),K.g.add(rt);let H=ge(rt,new rn(.36,.36,.05,40),ae("#FFFFFF",.7),0,0,0);H.rotation.x=Math.PI/2,ge(rt,new Ln(.36,.042,10,48),ae("#F2B8C6",.7),0,0,.01);let j=ae("#3A3147",.6),_t=new le,at=new le;_t.position.z=at.position.z=.034,rt.add(_t,at),Je(_t,j,.046,.18,.016,0,.08,0,!1),Je(at,j,.032,.27,.016,0,.125,.006,!1),ge(rt,new Ne(.03,12,8),ae("#EC6C8A",.6),0,0,.04,!1),l.clock={hour:_t,min:at}}{let rt=new le;rt.position.set(K.at(w*.58),1.72,0),rt.rotation.z=-.07,K.g.add(rt),Je(rt,M,.95,.95,.06,0,0,.03);let H=ae("#ffffff",.9);ge(rt,new jn(.78,.78),H,0,0,.064,!1),Je(rt,ae("#B9A79A",.8),.02,.2,.02,0,.57,.02,!1),l.frame={g:rt,mat:H,src:null},rt.visible=!1}{let rt=new le;rt.position.set(ct.at(Ie(w*.6,1,w-1)),0,0),ct.g.add(rt),Je(rt,M,1.28,2.5,.05,0,1.25,.025),Je(rt,ae("#E7C49A",.85),1.1,2.36,.05,0,1.18,.045);let H=ae("#F2DBB9",.85);Je(rt,H,.7,.74,.02,0,1.78,.075,!1),Je(rt,H,.7,.8,.02,0,.72,.075,!1),ge(rt,new Ne(.06,14,10),ae("#F2B544",.35,{metalness:.5}),.4,1.22,.1)}{let rt=new le;rt.position.set(lt.at(Ie(w*.58,1.2,w-1.2)),1.55,0),lt.g.add(rt),Je(rt,ae("#FFFFFF",.85),1.6,.07,.36,0,0,.18),[["#EC6C8A",.36],["#6FABE3",.43],["#EFB443",.31]].forEach(([j,_t],at)=>Je(rt,ae(j,.8),.12,_t,.25,-.6+at*.14,.035+_t/2,.17)),ge(rt,new rn(.11,.085,.18,16),ae("#E08D6D",.85),.42,.125,.18);let H=ae("#7CC28F",.85);for(let j of[-1,1]){let _t=ge(rt,new Ne(.12,14,10),H,.42+j*.07,.33,.18);_t.scale.set(.7,1.25,.5),_t.rotation.z=-j*.45}}for(let rt of l.walls)rt.g.traverse(H=>{H.castShadow=!1});l.posts=[[0,0,0,1],[w,0,1,2],[w,w,2,3],[0,w,3,0]].map(([rt,H,j,_t])=>{let at=Je(T,y,xe+.03,Zi+.1,xe+.03,rt+(rt?xe/2:-xe/2),0,H+(H?xe/2:-xe/2),!1);return at.geometry.translate(0,(Zi+.1)/2,0),{m:at,a:l.walls[j],b:l.walls[_t]}});let Ft=w*.75+1.6;Object.assign(n.shadow.camera,{left:-Ft,right:Ft,top:Ft,bottom:-Ft,near:1,far:60}),n.shadow.camera.updateProjectionMatrix(),n.target.position.set(w/2,0,w/2),s.target.position.set(w/2,1,w/2),l.keys.frame=null,l.keys.season=null}function v(S){Si(l.items,u);let T=l.items=new le;i.add(T);let w=y=>{let E=new le;return E.userData.id=y,T.add(E),E},M=l.it={};if(!S.rug.none){let y=M.rug=w("rug"),E=Fy(S.rug,t);E.wrapS=E.wrapT=xi;let R=ge(y,new ni(1.9,64),ae("#ffffff",1,{map:E}),0,.014,0,!1);R.rotation.x=-Math.PI/2,ge(y,new rn(1.9,1.9,.012,64,1,!0),ae(S.rug.stripe?S.rug.stripe[0]:S.rug.id==="tricolore"?"#1F4FA3":S.rug.rings[2],1),0,.008,0,!1)}{let y=M.bed=w("bed"),E=S.bed,R=ge(y,new Ln(.62,.25,18,44),ae(E.c,.95),0,.2,0);R.rotation.x=Math.PI/2,R.scale.z=.8;let P=ge(y,new Ne(.64,32,16),ae(E.i,1),0,.14,0,!1);P.scale.y=.26}{let y=M.bowl=w("bowl"),E=[[0,0],[.27,0],[.31,.04],[.37,.26],[.39,.29],[.36,.3],[.33,.27],[.3,.2],[0,.2]].map(P=>new dt(P[0],P[1]));ge(y,new ei(E,36),ae("#6FC3AE",.55));let R=l.food=new le;y.add(R),[[-.13,.02,"#C98A48"],[-.04,-.1,"#B57638"],[.09,-.08,"#C98A48"],[.15,.05,"#B57638"],[.02,.08,"#D39A5A"],[-.06,.14,"#B57638"]].forEach(([P,L,k])=>{let B=ge(R,new Ne(.085,14,10),ae(k,1),P,.215,L,!1);B.scale.y=.7}),R.visible=!!l.filled}{let y=M.plant=w("plant");ge(y,new rn(.2,.14,.42,24),ae("#F1A889",.85),0,.21,0),ge(y,new rn(.225,.225,.07,24),ae("#E08F70",.85),0,.42,0),ge(y,new rn(.18,.18,.02,20),ae("#7A5A44",1),0,.45,0,!1);let E=ae("#7CC28F",.8),R=ae("#5FAE78",.8);[[0,.08,1.02,.34],[1.2,.5,.78,.3],[2.5,.42,.86,.3],[3.8,.55,.7,.28],[5,.3,.92,.3]].forEach(([P,L,k,B],$)=>{let G=new le;G.position.y=.44,G.rotation.y=P,y.add(G);let K=new le;K.rotation.z=-L,G.add(K),ge(K,new Ne(.5,14,12),$%2?R:E,0,k/2,0).scale.set(B,k,.12)})}{let y=M.lamp=w("lamp"),E=ae("#8C7A86",.6);ge(y,new rn(.2,.22,.05,24),E,0,.025,0),ge(y,new rn(.025,.025,1.2,10),E,0,.62,0),l.lampShade=ae("#FFF3D6",.9,{emissive:"#FFD890",emissiveIntensity:0,side:Oe}),ge(y,new rn(.11,.25,.44,28,1,!0),l.lampShade,0,1.42,0)}}function b(S){let T=l.n,w=l.it,M={rug:[T/2,T/2],bed:[T-1.5,1.1],bowl:[1,T-1.5],plant:[.5,T-.5],lamp:[T-.5,.5],deco:[T*.4,.55]},y={};for(let E in M){let R=S&&S[E];y[E]=R&&isFinite(R.u)&&isFinite(R.v)?[Ie(R.u,0,T),Ie(R.v,0,T)]:M[E]}l.spots=y;for(let E of["rug","bed","bowl","plant","lamp"])w[E]&&(w[E].position.x=y[E][0],w[E].position.z=y[E][1]);r.position.set(y.lamp[0],1.42,y.lamp[1]),l.bed={u:y.bed[0],v:y.bed[1],r:.9},l.obstacles=[{id:"bowl",u:y.bowl[0],v:y.bowl[1],r:.42},{id:"plant",u:y.plant[0],v:y.plant[1],r:.3},{id:"lamp",u:y.lamp[0],v:y.lamp[1],r:.26}],p.place(y.deco[0],y.deco[1]),p.solid&&l.obstacles.push({id:"deco",u:y.deco[0],v:y.deco[1],r:p.solid})}function _(){let S=$i[l.tod]||$i.day,T=l.n;e.color.set(S.hemi[0]),e.groundColor.set(S.hemi[1]),e.intensity=S.hemi[2],n.color.set(S.sun[0]),n.intensity=S.sun[1];let w=new I(...S.sun[2]).normalize();n.position.set(T/2,0,T/2).addScaledVector(w,24),s.position.set(T/2,1,T/2).add(new I(-w.x,.5,-w.z).multiplyScalar(10)),s.intensity=S.fill,r.intensity=S.lamp,l.lampShade&&(l.lampShade.emissiveIntensity=S.glow),x()}l.tint=()=>{let S=y=>{let E=new mt(y.hemi[0]),R=new mt(y.hemi[1]),P=new mt(y.sun[0]);return L=>(E[L]+R[L])*.5*y.hemi[2]+P[L]*y.sun[1]*.3},T=S($i[l.tod]||$i.day),w=S($i.day),M=y=>Math.min(1,T(y)/w(y));return new mt(M("r"),M("g"),M("b"))},l.set=S=>{l.room=S;let T=Ie(Math.round(S.n)||5,3,12),w=l.keys,M=JSON.stringify,y=M([T,S.wall,S.floor]),E=M([S.rug,S.bed]),R=M([S.view||""]),P=M([T,S.season||null]),L=!1;if(w.shell!==y&&(l.n=T,m(S),w.shell=y,L=!0),(w.items!==E||!l.items)&&(v(S),w.items=E,L=!0),w.view!==R){w.view=R,l.viewImg=null,L=!0;let k=R;S.view&&ga(S.view,B=>{w.view===k&&(l.viewImg=B,x(),l.dirty=!0)})}w.season!==P&&(w.season=P,p.set(S.season||null,l.walls,l.n,Zi)),l.weather=S.season&&S.season.weather||null,b(S.spots),S.tod&&S.tod!==l.tod&&(l.tod=S.tod,L=!0),L&&_(),l.setPhoto(S.photo||null),l.dirty=!0},l.setTod=S=>{S&&S!==l.tod&&$i[S]&&(l.tod=S,_(),l.dirty=!0)},l.setBowl=S=>{l.filled=!!S,l.food&&(l.food.visible=l.filled),l.dirty=!0},l.setPhoto=S=>{let T=l.frame;if(!T||l.keys.frame===S||(l.keys.frame=S,T.mat.map&&(T.mat.map.dispose(),T.mat.map=null,T.mat.needsUpdate=!0),T.g.visible=!1,!S))return;let w=new Image;w.onload=()=>{if(l.keys.frame!==S||l.frame!==T)return;let M=document.createElement("canvas"),y=Math.min(w.naturalWidth,w.naturalHeight)||1;M.width=M.height=256;try{M.getContext("2d").drawImage(w,(w.naturalWidth-y)/2,(w.naturalHeight-y)/2,y,y,0,0,256,256)}catch{return}let E=new Mi(M);E.colorSpace=He,T.mat.map=E,T.mat.needsUpdate=!0,T.g.visible=!0,l.dirty=!0},w.onerror=()=>{},w.src=S};let F=-1;return l.update=(S,T,w,M,y)=>{let E=l.n,R=w.position,P=.35,L=!1;l.walls.forEach(($,G)=>{$.show=G===0?R.x>P:G===1?R.z>P:G===2?R.x<E-P:R.z<E-P;let K=$.show?1:0;Math.abs($.k-K)>.002?($.k=y||M?K:de($.k,K,ri(S,12)),L=!0):$.k=K,$.g.scale.y=Math.max(.001,$.k),$.g.visible=$.k>.01});for(let $ of l.posts){let G=Math.max($.a.k,$.b.k);$.m.scale.y=Math.max(.001,G),$.m.visible=G>.01}let k=new Date,B=k.getMinutes();if(l.clock&&B!==F){F=B;let $=k.getHours()%12+B/60;l.clock.min.rotation.z=-B/60*Math.PI*2,l.clock.hour.rotation.z=-$/12*Math.PI*2,L=!0}return l.weather&&!M&&(l.wAcc+=S,l.wAcc>.066&&(l.wAcc=0,g(T),L=!0)),p.update(S,T,w,M)&&(L=!0),l.dirty&&(l.dirty=!1,L=!0),L},l.framePts=()=>{let S=l.n,T=[],w=Zi+.12;for(let P of[-xe,S+xe])for(let L of[-xe,S+xe])T.push(new I(P,-rh,L));let[M,y,E,R]=l.walls;return M&&M.show&&T.push(new I(-xe,w,-xe),new I(-xe,w,S+xe)),y&&y.show&&T.push(new I(-xe,w,-xe),new I(S+xe,w,-xe)),E&&E.show&&T.push(new I(S+xe,w,-xe),new I(S+xe,w,S+xe)),R&&R.show&&T.push(new I(-xe,w,S+xe),new I(S+xe,w,S+xe)),T},l.dispose=()=>{Si(l.shell,u),Si(l.items,u),p.dispose(),l.frame&&l.frame.mat.map&&l.frame.mat.map.dispose(),f.dispose(),i.remove(e,n,n.target,s,s.target,r),n.shadow.map&&n.shadow.map.dispose()},l}var Wr=24,vs=45*qi,xa=30*qi,Ud=6*qi,Nd=80*qi,oi=1.6,Ly=.7;function Bd(i){let t=new sn(Wr,1,1,160),e=new sn(Wr,1,1,400),n=new I,s=new I,r=new I,o=new I,a=Math.tan(Wr*qi/2),c={cam:t,az:vs,el:xa,z:0,W:1,H:1,cur:{az:vs,el:xa,d:30,t:new I(2.5,1.2,2.5),ready:!1},fit:{c:new I,d:30},pad:{x:12,top:16,bottom:22}},h=(u,l,p)=>p.set(Math.sin(u)*Math.cos(l),Math.sin(l),Math.cos(u)*Math.cos(l));c.resize=(u,l)=>{c.W=Math.max(1,u),c.H=Math.max(1,l),t.aspect=c.W/c.H,t.updateProjectionMatrix()},c.orbit=(u,l)=>{c.az+=u,c.el=Ie(c.el+l,Ud,Nd)},c.turn=u=>{let l=Math.round((c.az-vs)/(Math.PI/2));c.az=vs+(l+(u>0?1:-1))*Math.PI/2},c.setView=(u,l)=>{u!=null&&(c.az=u),l!=null&&(c.el=Ie(l,Ud,Nd))},c.snap=()=>{c.cur.ready=!1},c.quarter=()=>(Math.round((vs-c.az)/(Math.PI/2))%4+4)%4,c.setQuarter=u=>{c.az+=Yi(vs-(Math.round(+u||0)%4+4)%4*Math.PI/2,c.az),c.el=xa};function d(u,l){let p=i.framePts(),x=i.n,g=c.fit.c.set(x/2,3.35*.3,x/2),m=1-2*c.pad.x/c.W,v=1-2*c.pad.top/c.H,b=1-2*c.pad.bottom/c.H;e.aspect=c.W/c.H,e.updateProjectionMatrix(),h(u,l,o);let _=30;for(let F=0;F<3;F++){let S=2,T=300,w=0,M=0,y=0,E=0,R=P=>{e.position.copy(g).addScaledVector(o,P),e.lookAt(g),e.updateMatrixWorld(),w=y=9,M=E=-9;for(let L of p)n.copy(L).project(e),w=Math.min(w,n.x),M=Math.max(M,n.x),y=Math.min(y,n.y),E=Math.max(E,n.y);return w>=-m&&M<=m&&y>=-b&&E<=v};for(let P=0;P<18;P++){let L=(S+T)/2;R(L)?T=L:S=L}_=T,R(_),s.setFromMatrixColumn(e.matrixWorld,0),r.setFromMatrixColumn(e.matrixWorld,1),g.addScaledVector(s,(w+M)/2*_*a*e.aspect).addScaledVector(r,((y+E)/2-(v-b)/2)*_*a)}return c.fit.d=_,c.fit}let f=new I;return c.update=(u,l,p)=>{let x=d(c.az,c.el),g=Math.min(x.d,oi*1.05/(2*a*(c.W/c.H)*.54)),m=Ie(c.z,0,1),v=c.cur,b=Math.exp(de(Math.log(x.d),Math.log(g),m));f.copy(x.c).lerp(n.set(l.u,oi*Ly+(l.y||0),l.v),m);let _=v.ready&&!p?ri(u,9):1,F=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;v.az=de(v.az,c.az,_),v.el=de(v.el,c.el,_),v.d=de(v.d,b,_),v.t.lerp(f,_),v.ready=!0,h(v.az,v.el,o),t.position.copy(v.t).addScaledVector(o,v.d),t.lookAt(v.t),t.updateMatrixWorld();let S=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;return Math.abs(S-F)>1e-4||Math.abs(c.az-v.az)>.001||Math.abs(b-v.d)>.001},c.yawFrom=(u,l)=>Math.atan2(t.position.x-u,t.position.z-l),c.elevFrom=(u,l,p)=>Math.atan2(t.position.y-l,Math.hypot(t.position.x-u,t.position.z-p)),c.project=(u,l,p,x)=>{n.set(u,l,p).applyMatrix4(t.matrixWorldInverse);let g=-n.z;return n.applyMatrix4(t.projectionMatrix),x.x=(n.x+1)/2*c.W,x.y=(1-n.y)/2*c.H,x.z=g,x},c.ppu=u=>c.H/(2*a*Math.max(.5,u)),c.depthOf=(u,l,p)=>-n.set(u,l,p).applyMatrix4(t.matrixWorldInverse).z,c.turned=()=>Math.abs(Yi(c.az,vs))>.05||Math.abs(c.el-xa)>.05,c}var Fh={};Nh(Fh,{PET_ID_LAYER:()=>ya,__dbg:()=>D1,disposePet3D:()=>Na,makePet3D:()=>Ph,petGain:()=>Ch,petIdMaterial:()=>Yr,poseDaizu:()=>Ba,rollOffset:()=>Dh,setPetGain:()=>Rh,setPetTint:()=>Eh,setPetView:()=>nf});function Od(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new we,h=0;for(let d=0;d<i.length;++d){let f=i[d],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,d),h+=l}}if(e){let d=0,f=[];for(let u=0;u<i.length;++u){let l=i[u].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+d);d+=i[u].attributes.position.count}c.setIndex(f)}for(let d in r){let f=zd(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,f)}for(let d in o){let f=o[d][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<f;++u){let l=[];for(let x=0;x<o[d].length;++x)l.push(o[d][x][u]);let p=zd(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(p)}}return c}function zd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let d=i[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let o=new t(r),a=new Ce(o,e,n),c=0;for(let h=0;h<i.length;++h){let d=i[h];if(d.isInterleavedBufferAttribute){let f=c/e;for(let u=0,l=d.count;u<l;u++)for(let p=0;p<e;p++){let x=d.getComponent(u,p);a.setComponent(u+f,p,x)}}else o.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}var _a=dd.smoothstep,Vd="#3A2A3A",Uy=.0085,ah=.42,Ny=.05,ch=.3,Xr=.7,Gd=(i,t,e)=>Math.min(e,Math.max(t,i)),By=i=>Gd(i||0,0,1),Hd=(()=>{let i=qr(Vd);return`vec3( ${(i[0]/255).toFixed(4)}, ${(i[1]/255).toFixed(4)}, ${(i[2]/255).toFixed(4)} )`})(),zy=`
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
`.replace("__LIT__",ah.toFixed(3)).replace("__SHADE__",Ny.toFixed(3)).replace("__FILL__",ch.toFixed(3)).replace("__VIEW__","0.7");var Oy=`
{
	float inkK = petInk();
	if ( inkK > 0. ){
		vec3 inkC = pow( max( diffuseColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) );
		inkC = pow( mix( inkC, ${Hd}, .5 ), vec3( 2.2 ) );
		outgoingLight = mix( outgoingLight, inkC * uTint, inkK );
	}
}
`,ky=`
{
	vec3 petL = outgoingLight * uGain / max( diffuseColor.rgb, vec3( .003 ) );
	outgoingLight = diffuseColor.rgb * pow( petL, vec3( ${Xr.toFixed(3)} ) );
}
`;var ya=2;function qr(i){i=String(i).replace("#",""),i.length===3&&(i=i.split("").map(e=>e+e).join(""));let t=parseInt(i,16);return[t>>16&255,t>>8&255,t&255]}function Wd(i,t,e){return"#"+[i,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}function Xd(i,t,e){let n=qr(i),s=qr(t);return Wd(n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e,n[2]+(s[2]-n[2])*e)}function Vy(i){let[t,e,n]=qr(i).map(s=>(s/=255,s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)));return .2126*t+.7152*e+.0722*n}var Gy=(i,t)=>Xd(i,"#ffffff",t);function Hy(i,t,e){let n=i.attributes.normal,s=new I,r=new I;for(let o=0;o<=e;o++){let a=o*(t+1),c=a+t;if(o===0||o===e){for(let h=a;h<=c;h++)n.setXYZ(h,0,o===0?1:-1,0);continue}s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z)}}function Wy(i,t,e,n){let s=new Ne(1,i,t),r=s.attributes.position,o=new I,a=new mt,c=n?new Float32Array(r.count*3):null;for(let h=0;h<r.count;h++)if(o.fromBufferAttribute(r,h).normalize(),n&&(n(o.x,o.y,o.z,a),a.toArray(c,h*3)),e){let d=e(o.x,o.y,o.z);r.setXYZ(h,o.x*d,o.y*d,o.z*d)}return n&&s.setAttribute("color",new Ce(c,3)),s}function Xy(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=Math.sqrt(1-r*r),a=s*n+t+.3*Math.sin(s*7.3+t);e.push([o*Math.cos(a),r,o*Math.sin(a)])}return e}function qy(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let o=0;o<i;o++){let a=1-2*(o+.5)/i,c=Math.sqrt(1-a*a),h=o*n+t;e.push([c*Math.cos(h),a,c*Math.sin(h)])}let s=Math.sqrt(4*Math.PI/(.866*i))*.62,r=Math.cos(Math.min(3,s));return(o,a,c)=>{let h=.3;for(let d of e){let f=o*d[0]+a*d[1]+c*d[2];if(f>r){let u=Math.acos(Math.min(1,f))/s,l=1-u*u;l>h&&(h=l)}}return Math.sqrt(h)}}function Yy(i,t,e,n,s,r,o=.18){let a=(i-e)/s,c=(t-n)/r;return 1-_a(a*a+c*c,1-o,1+o)}function Zy(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,h=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)),d=i-e-o*h,f=t-n-a*h;return Math.sqrt(d*d+f*f)}function qd(i,t,e,n,s){let r=new ti(e.map(a=>new I(...a))),o=new Ee(new ii(r,8,n,5,!1),s);return t.add(o),o}function $y(i,t,e,n,s){qd(i,t,e,n,s);for(let r of[e[0],e[e.length-1]])i.dot(t,s,r[0],r[1],r[2],n,n,n)}function Jy(i,t,e){let n=i.geometry=i.geometry.clone(),s=n.attributes.position,r=n.attributes.normal,o=i.position,a=i.scale,c=new I,h=new I;for(let d=0;d<s.count;d++)c.set((o.x+s.getX(d)*a.x)/t[0]**2,(o.y+s.getY(d)*a.y)/t[1]**2,(o.z+s.getZ(d)*a.z)/t[2]**2).normalize(),h.set(r.getX(d)/a.x,r.getY(d)/a.y,r.getZ(d)/a.z).normalize().lerp(c,e).normalize(),r.setXYZ(d,h.x*a.x,h.y*a.y,h.z*a.z);return i}function Ky(i,t,e,n,s){let r=new ti(i.map(f=>new I(...f))),o=new ii(r,t,1,e,!1),a=o.attributes.position,c=o.attributes.normal,h=[],d=new mt;for(let f=0;f<=t;f++){let u=f/t,l=r.getPointAt(u);for(let p=0;p<=e;p++){let x=f*(e+1)+p,g=n(u,p/e);a.setXYZ(x,l.x+c.getX(x)*g,l.y+c.getY(x)*g,l.z+c.getZ(x)*g),s(u,p/e,d),d.toArray(h,x*3)}}o.setAttribute("color",new $t(h,3)),o.computeVertexNormals();for(let f=0;f<=t;f++){let u=f*(e+1),l=u+e,p=c.getX(u)+c.getX(l),x=c.getY(u)+c.getY(l),g=c.getZ(u)+c.getZ(l),m=Math.hypot(p,x,g)||1;c.setXYZ(u,p/m,x/m,g/m),c.setXYZ(l,p/m,x/m,g/m)}return o}function Qy(i,t,e){i.updateMatrixWorld(!0);let n=new te,s=new te,r=new Set;for(let c of t){s.copy(c.matrixWorld).invert();let h=new Map,d=[],f=u=>{for(let l of u.children)if(!(t.has(l)||e.has(l))){if(l.isMesh){let p=l.geometry.clone();r.add(l.geometry),p.applyMatrix4(n.multiplyMatrices(s,l.matrixWorld)),p.deleteAttribute("uv"),oh(p,l.userData.pid);let x=l.material.uuid+(p.attributes.color?"|c":"");h.has(x)||h.set(x,{mat:l.material,geos:[]}),h.get(x).geos.push(p.index?p:p.setIndex([...Array(p.attributes.position.count).keys()])),d.push(l)}f(l)}};f(c);for(let u of d)u.removeFromParent();for(let{mat:u,geos:l}of h.values()){let p=l.length===1?l[0]:Od(l,!1);l.length>1&&l.forEach(g=>g.dispose());let x=new Ee(p,u);x.castShadow=!u.transparent,x.receiveShadow=!1,c.add(x)}}let o=[];i.traverse(c=>{c!==i&&!c.isMesh&&!t.has(c)&&c.children.length===0&&o.push(c)}),o.forEach(c=>c.removeFromParent());for(let c of e)c.traverse(h=>{h.isMesh&&(r.add(h.geometry),h.geometry=oh(h.geometry.clone(),h.userData.pid))});let a=new Set;i.traverse(c=>{c.geometry&&a.add(c.geometry)});for(let c of r)a.has(c)||c.dispose()}function Yd(i){let t=new Set;i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose());let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n)t.has(s)||(t.add(s),s.dispose())}),i.removeFromParent()}function jy(i){let t=(e,n)=>{n=e.userData.pid??n,e.isMesh&&(e.userData.pid=n);for(let s of e.children)t(s,n)};t(i,1)}function oh(i,t){return i.setAttribute("pid",new Ce(new Float32Array(i.attributes.position.count).fill(t||1),1)),i}function t1(i,t){let e=new I,n=new I,s=new I;for(let r of i.children){if(!r.isMesh||!r.material.isMeshToonMaterial)continue;let o=r.geometry,a=o.attributes.position,c=o.attributes.normal;o.setAttribute("normal0",c.clone());for(let h=0;h<a.count;h++){e.set(a.getX(h)/t[0],a.getY(h)/t[1],a.getZ(h)/t[2]).normalize();let d=.9*_a(e.z,0,.45)*(1-_a(e.y,.55,.9));d<=0||(n.fromBufferAttribute(c,h).lerp(s.set(e.x*.4,.3,1).normalize(),d).normalize(),c.setXYZ(h,n.x,n.y,n.z))}}}var kd=new mt;function Zd(i,t){let e=i.userData.ink;if(e){e.uTint.value.copy(t),kd.setRGB(Math.pow(t.r,Xr),Math.pow(t.g,Xr),Math.pow(t.b,Xr));for(let n of i.userData.flats||[])n.mat.color.copy(n.base).multiply(kd)}}function $d(i,t,e,n,s,r=0){let o=a=>Math.PI/Math.max(.001,(i[a]+t[a])*.5*e+ah*n[a]*s+ch*r);return new mt(o("r"),o("g"),o("b"))}function Jd(i,t){let e=i.userData.ink;e&&e.uGain.value.copy(t)}var ar={TOON_PARS:zy,SOFT_MAIN:ky,INK_MAIN:Oy,INK_GLSL:Hd,INK:Vd,LINE_W:Uy,SOFT:Xr,LIT:ah,FILL:ch,SS:_a,clamp:Gd,clamp01:By,rgb:qr,hex:Wd,mixHex:Xd,lumHex:Vy,lightenHex:Gy,fixSeam:Hy,ball:Wy,sphereDots:Xy,puffField:qy,ell:Yy,seg:Zy,stroke:qd,arc:$y,faceNormals:Jy,tube:Ky,bake:Qy,stampPids:jy,pidAttr:oh,flattenFace:t1};var{TOON_PARS:e1,SOFT_MAIN:n1,INK_MAIN:i1,INK_GLSL:s1,INK:r1,LINE_W:jd,mixHex:o1}=ar;var a1=`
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
`;function va(i,t,e,n){let s=new Br(Object.assign({toneMapped:!1},i));return s.userData.line=!!e,n&&(s.defines=Object.assign(s.defines||{},{PET_DEPTH_INK:""})),s.onBeforeCompile=r=>{r.uniforms.uGain=t.uGain,r.fragmentShader=r.fragmentShader.replace("#include <lights_toon_pars_fragment>",e1).replace("#include <opaque_fragment>",n1+(e?i1:"")+"#include <opaque_fragment>"),e&&(Object.assign(r.uniforms,{tId:t.tId,uInv:t.uInv,uR:t.uR,uTint:t.uTint,uZk:t.uZk}),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>"+a1))},s.customProgramCacheKey=()=>"uchinoko3-toon"+(e?"-ink":"")+(n?"-z":""),s}var Qd=null;function Yr(){return Qd||(Qd=new En({side:Oe,uniforms:{uZ:{value:new dt(0,1)}},vertexShader:`attribute float pid;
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
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }`}))}function tf(i=1){let t={tId:{value:null},uInv:{value:new dt(1,1)},uR:{value:0},uTint:{value:new mt(1,1,1)},uThick:{value:jd},uGain:{value:new mt(1,1,1)},uZk:{value:.02}},e=[],n=new Map,s=new Ne(1,16,12),r=new Ne(1,10,8),o={ink:t,flats:e,sphere:s,tiny:r,seg:a=>Math.max(8,Math.round(a*i/2)*2),std(a,c=.9,h=0,d=!0){let f=a+"|"+d;return n.has(f)||n.set(f,va({color:a},t,d)),n.get(f)},plain(a){return o.std(a,.9,0,!1)},flat(a,c=1){let h="flat|"+a+"|"+c;if(!n.has(h)){let d=new An({color:a,transparent:c<1,opacity:c,depthWrite:c>=1,toneMapped:!1});n.set(h,d),e.push({mat:d,base:d.color.clone()})}return n.get(h)},paint:va({vertexColors:!0},t,!0),cloth:va({vertexColors:!0,side:Oe},t,!0),skin:va({vertexColors:!0},t,!0,!0),add(a,c,h,d=0,f=0,u=0,l=1,p=l,x=l){let g=new Ee(c,h);return g.position.set(d,f,u),g.scale.set(l,p,x),g.castShadow=!0,g.receiveShadow=!1,a.add(g),g},oval(a,c,h,d,f,u,l,p){return o.add(a,s,c,h,d,f,u,l,p)},dot(a,c,h,d,f,u,l,p){return o.add(a,r,c,h,d,f,u,l,p)},group(a,c=0,h=0,d=0,f){let u=new le;return u.position.set(c,h,d),f&&(u.name=f),a.add(u),u}};return o}function ef(i,t){let e=new Map,n=(o,a)=>(o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uThick:t.uThick,uTint:t.uTint,tId:t.tId,uInv:t.uInv,uR:t.uR}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ vec3 c = pow( max( vColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) ); diffuseColor.rgb *= pow( mix( c, ${s1}, .5 ), vec3( 2.2 ) ); }
#endif
diffuseColor.rgb *= uTint;`)},o.customProgramCacheKey=()=>a?"uchinoko3-hull-n0":"uchinoko3-hull",o),s=(o,a)=>{let c=(o.vertexColors?"paint":o.color.getHexString())+(a?"|n0":"");return e.has(c)||e.set(c,n(o.vertexColors?new An({vertexColors:!0,side:je,toneMapped:!1}):new An({color:o1("#"+o.color.getHexString(),r1,.5),side:je,toneMapped:!1}),a)),e.get(c)},r=[];i.traverse(o=>{!o.isMesh||!o.material.isMeshToonMaterial||(o.layers.enable(ya),o.material.userData.line&&r.push(o))});for(let o of r){let a=s(o.material,!!o.geometry.attributes.normal0),c;o.isSkinnedMesh?(c=new er(o.geometry,a),c.bind(o.skeleton,o.bindMatrix),c.frustumCulled=!1):c=new Ee(o.geometry,a),c.name="line",c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},o.add(c)}}function nf(i,t,e,n,s,r=.9,o=0,a=1,c=.034){let h=i.userData.ink;if(!h)return;let d=Math.max(jd*i.scale.x,r/Math.max(1e-6,s));h.uThick.value=d,h.uR.value=t?1.25*d*s:0,h.tId.value=t,h.uInv.value.set(1/Math.max(1,e),1/Math.max(1,n));let f=Math.max(.001,a-o);Yr().uniforms.uZ.value.set(o,1/f),h.uZk.value=Math.max(3.6/255,c*i.scale.x/f)}var Nn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function wi(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,h=Math.sqrt(o*o+a*a+c*c);if(h<1e-5)return-Math.min(n,s,r);let d=o/n,f=a/s,u=c/r;return h*(h-1)/Math.sqrt(d*d+f*f+u*u)}function lh(i,t,e,n,s,r,o){let a=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],d=a*a+c*c+h*h,f=r-o,u=d-f*f,l=1/d,p=i-n[0],x=t-n[1],g=e-n[2],m=p*a+x*c+g*h,v=m-d,b=p*d-a*m,_=x*d-c*m,F=g*d-h*m,S=b*b+_*_+F*F,T=m*m*d,w=v*v*d,M=Math.sign(f)*f*f*S;return Math.sign(v)*u*w>M?Math.sqrt(S+w)*l-o:Math.sign(m)*u*T<M?Math.sqrt(S+T)*l-r:(Math.sqrt(S*u*l)+m*f)*l-r}function Ji(i,t,e,n,s,r){let o=i(t+s,e-s,n-s),a=i(t-s,e-s,n+s),c=i(t-s,e+s,n-s),h=i(t+s,e+s,n+s),d=o-a-c+h,f=-o-a+c+h,u=-o+a-c+h,l=Math.sqrt(d*d+f*f+u*u)||1;return r[0]=d/l,r[1]=f/l,r[2]=u/l,r[3]=l/(4*s),r[4]=(o+a+c+h)*.25,r}function sf(i,t,e,n,s=4){let r=[0,1,2].map(R=>Math.max(s,Math.ceil((e[R]-t[R])/n/s)*s)),o=r[0]+1,a=r[1]+1,c=o*a,h=r[2]+1,d=new Float32Array(c*h).fill(NaN),f=(R,P,L)=>{let k=R+P*o+L*c,B=d[k];return B!==B&&(B=d[k]=i(t[0]+R*n,t[1]+P*n,t[2]+L*n)),B},u=r[0],l=r[1],p=r[2],x=u*l,g=new Int32Array(x*p).fill(-1),m=[],v=(R,P,L)=>{R>=0&&P>=0&&L>=0&&R<u&&P<l&&L<p&&g[R+P*u+L*x]===-1&&m.push(R,P,L)};for(let R=0;R<=p;R+=s)for(let P=0;P<=l;P+=s)for(let L=0;L<=u;L+=s){let k=f(L,P,R)<0;if(L<u&&f(L+s,P,R)<0!==k){for(let B=L;B<L+s;B++)if(f(B+1,P,R)<0!==k){v(B,Math.min(P,l-1),Math.min(R,p-1));break}}if(P<l&&f(L,P+s,R)<0!==k){for(let B=P;B<P+s;B++)if(f(L,B+1,R)<0!==k){v(Math.min(L,u-1),B,Math.min(R,p-1));break}}if(R<p&&f(L,P,R+s)<0!==k){for(let B=R;B<R+s;B++)if(f(L,P,B+1)<0!==k){v(Math.min(L,u-1),Math.min(P,l-1),B);break}}}let b=[],_=new Float64Array(8),F=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],S=[[85,-1,0,0],[170,1,0,0],[51,0,-1,0],[204,0,1,0],[15,0,0,-1],[240,0,0,1]];for(;m.length;){let R=m.pop(),P=m.pop(),L=m.pop(),k=L+P*u+R*x;if(g[k]!==-1)continue;let B=0;for(let lt=0;lt<8;lt++)(_[lt]=f(L+(lt&1),P+(lt>>1&1),R+(lt>>2)))<0&&(B|=1<<lt);if(B===0||B===255){g[k]=-2;continue}let $=0,G=0,K=0,ct=0;for(let[lt,Ft]of F){if((B>>lt&1)===(B>>Ft&1))continue;let rt=_[lt]/(_[lt]-_[Ft]);$+=(lt&1)+((Ft&1)-(lt&1))*rt,G+=(lt>>1&1)+((Ft>>1&1)-(lt>>1&1))*rt,K+=(lt>>2)+((Ft>>2)-(lt>>2))*rt,ct++}g[k]=b.length/3,b.push(t[0]+(L+$/ct)*n,t[1]+(P+G/ct)*n,t[2]+(R+K/ct)*n);for(let[lt,Ft,rt,H]of S){let j=B&lt;j!==0&&j!==lt&&v(L+Ft,P+rt,R+H)}}let T=[],w=0,M=new Float32Array(b),y=(R,P,L,k,B)=>{if(R<0||P<0||L<0||k<0){w++;return}if(B){let K=P;P=k,k=K}let $=(M[R*3]-M[L*3])**2+(M[R*3+1]-M[L*3+1])**2+(M[R*3+2]-M[L*3+2])**2,G=(M[P*3]-M[k*3])**2+(M[P*3+1]-M[k*3+1])**2+(M[P*3+2]-M[k*3+2])**2;$<=G?T.push(R,P,L,R,L,k):T.push(R,P,k,P,L,k)},E=(R,P,L)=>R<0||P<0||L<0||R>=u||P>=l||L>=p?-1:g[R+P*u+L*x];for(let R=0;R<p;R++)for(let P=0;P<l;P++)for(let L=0;L<u;L++){if(g[L+P*u+R*x]<0)continue;let k=d[L+P*o+R*c],B=d[L+1+P*o+R*c],$=d[L+(P+1)*o+R*c],G=d[L+P*o+(R+1)*c];k<0!=B<0&&y(E(L,P-1,R-1),E(L,P,R-1),E(L,P,R),E(L,P-1,R),!(k<0)),k<0!=$<0&&y(E(L-1,P,R-1),E(L-1,P,R),E(L,P,R),E(L,P,R-1),!(k<0)),k<0!=G<0&&y(E(L-1,P-1,R),E(L,P-1,R),E(L,P,R),E(L-1,P,R),!(k<0))}return w&&console.warn("meshSDF: \u3042\u306A\u304C \u3042\u308A\u307E\u3059",w),{pos:M,idx:new Uint32Array(T),holes:w}}function rf(i,t,e,n=1){let s=[0,0,0,0,0];for(let r=0;r<n;r++)for(let o=0;o<i.length;o+=3){let a=i[o],c=i[o+1],h=i[o+2];Ji(t,a,c,h,e,s);let d=Math.max(-e*2,Math.min(e*2,s[4]/Math.max(.35,s[3])));i[o]=a-s[0]*d,i[o+1]=c-s[1]*d,i[o+2]=h-s[2]*d}}function of(i,t,e,n){let{pos:s,idx:r}=i,o=s.length/3,a=new Float32Array(s.length),c=n?new Float32Array(s.length):null,h=[0,0,0,0,0],d=new mt;for(let u=0;u<o;u++){let l=s[u*3],p=s[u*3+1],x=s[u*3+2];Ji(t,l,p,x,e,h),a[u*3]=h[0],a[u*3+1]=h[1],a[u*3+2]=h[2],n&&(n(l,p,x,h[0],h[1],h[2],d),d.toArray(c,u*3))}let f=new we;return f.setAttribute("position",new Ce(s,3)),f.setAttribute("normal",new Ce(a,3)),c&&f.setAttribute("color",new Ce(c,3)),f.setIndex(new Ce(r,1)),f}var{SS:af,mixHex:Ms,ball:Zr,puffField:Ma,stroke:ba}=ar,yn=1/150,ke=Math.PI*2,ye=(i,t,e)=>new I(i,t,e),ff=ye(0,1,0),gh=ye(0,0,1),fh=i=>Ms(i,"#2A1E2A",.42),c1=new te,Ki=[0,0,0,0,0];function Bn(i,t,e=ff){let n=t.clone().normalize(),s=new I().crossVectors(e,n);return s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),i.quaternion.setFromRotationMatrix(c1.makeBasis(s,new I().crossVectors(n,s),n)),i}function Qr(i){let t=i.index.array,e=i.attributes.normal.array;for(let n=0;n<t.length;n+=3){let s=t[n+1];t[n+1]=t[n+2],t[n+2]=s}for(let n=0;n<e.length;n++)e[n]=-e[n];return i}function Xn(i,t=0,e=0,n=0){let s=i.attributes.position,r=i.attributes.normal,o=0;for(let a=0;a<s.count;a++)o+=r.getX(a)*(s.getX(a)-t)+r.getY(a)*(s.getY(a)-e)+r.getZ(a)*(s.getZ(a)-n);return o<0?Qr(i):i}function bs(i,t,e,n,s,r=24){let o=new Ee(new ii(new ti(e),r,n,8,!1),s);o.castShadow=!0,o.receiveShadow=!1,t.add(o);for(let a of[e[0],e[e.length-1]])i.dot(t,s,a.x,a.y,a.z,n,n,n);return o}function Ss(i,t,e=.004){let n=Math.max(.001,t-2*e),s=new ms(i,{depth:n,steps:1,curveSegments:10,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3});return s.translate(0,0,-n/2),s}function xh(i,t){let e=new mn,n=i/2,s=t/2;return e.moveTo(0,-s),e.bezierCurveTo(-n*.45,-s*.55,-n,-s*.15,-n,s*.35),e.bezierCurveTo(-n,s*.9,-n*.18,s*1.15,0,s*.52),e.bezierCurveTo(n*.18,s*1.15,n,s*.9,n,s*.35),e.bezierCurveTo(n,-s*.15,n*.45,-s*.55,0,-s),e}function l1(i,t=.42){let e=new mn;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](r*Math.cos(s),r*Math.sin(s))}return e.closePath(),e}function h1(i,t,e){let n=new mn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}function cf(i){let t=new mn;return i.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e,n)),t.closePath(),t}var Sa=i=>{let t=i/2;return[1-6*t*t+4*t*t*t,4*t*(1-t)]},hh=[0,.11,.22,.33,.4,.476,.57,.66,.75,.84,.92,1];function lf(i,t){let[e,n,s]=i.HR,r=i.kit,o=(c,h=new I)=>h.set(c.x/(e*e),c.y/(n*n),c.z/(s*s)).normalize(),a=(c,h)=>{let d=o(c);return{p:c.addScaledVector(d,h),n:d}};return{kit:r,g:t,a:e,b:n,c:s,Q:r.seg,sheet:i.sheet,eyes:i.eyes,nrm:o,toward:(c,h,d,f=0)=>{let u=ye(c,h,d).normalize();return a(ye(u.x*e,u.y*n,u.z*s),f)},arcAt:(c,h,d=0)=>{let f=Math.sqrt(1-(h/s)**2);return a(ye(e*f*Math.sin(c),n*f*Math.cos(c),h),d)},girth:c=>{let h=Math.sqrt(Math.max(.02,1-(c/n)**2));return[e*h,s*h]}}}var Kr=(i,t,e,n,s,r)=>Array.from({length:r},(o,a)=>i.arcAt(t+(e-t)*a/(r-1),n,s).p);function cr(i,t,e,n,s,r,o,a={}){let c=t.length-1,h=i.sheet(c,e,(d,f)=>{let u=f*ke,[l,p]=r(t[Math.round(d*c)],u);return ye(n*l*Math.sin(u),p,s*l*Math.cos(u))},(d,f,u)=>o(a.hard?Math.floor(d*c+1e-6):t[Math.round(d*c)],f*ke,u),!0,{hard:!!a.hard});return Xn(h,0,a.cy??r(.3,0)[1],0)}function hf(i,t,e,n,s,r,o=72,a={}){let c=[-1,-1,-.72,-.38,0,.38,.72,1,1],h=c.length-1,d=i.sheet(h,o,(f,u)=>{let l=Math.round(f*h),p=c[l],x=l===0||l===h,g=u*ke,m=t+p*e,[v,b]=i.girth(m),_=x?-.012:n+s*Math.sqrt(1-p*p)+(a.bump?a.bump(g,p):0);return ye((v+_)*Math.sin(g),m,(b+_)*Math.cos(g))},(f,u,l)=>r(c[Math.min(h,Math.round(f*h))],u*ke,l,Math.floor(u*o+1e-6)),!0,{hard:!!a.hard});return Xn(d,0,t,0)}function $r(i,t,e,n,s,r,o={}){let a=n.length-1,c=[],h=[],d=[],f=.001,u=ye(0,0,0);for(let p of n){let x=t(p),g=t(Math.min(1,p+f)).sub(t(Math.max(0,p-f))).normalize(),m=new I().crossVectors(g,o.depth||gh).normalize(),v=new I().crossVectors(m,g).normalize();c.push(x),h.push(m),d.push(v),u.addScaledVector(x,1/n.length)}let l=i.sheet(a,s,(p,x)=>{let g=Math.round(p*a),[m,v]=e(n[g]),b=x*ke;return c[g].clone().addScaledVector(h[g],m*Math.sin(b)).addScaledVector(d[g],v*Math.cos(b))},(p,x,g)=>r(o.hard?Math.floor(p*a+1e-6):n[Math.round(p*a)],x*ke,g),!0,{hard:!!o.hard});return Xn(l,u.x,u.y,u.z)}var wa=i=>t=>{let e=1-t,n=e*e*e,s=3*e*e*t,r=3*e*t*t,o=t*t*t;return ye(n*i[0][0]+s*i[1][0]+r*i[2][0]+o*i[3][0],n*i[0][1]+s*i[1][1]+r*i[2][1]+o*i[3][1],n*i[0][2]+s*i[1][2]+r*i[2][2]+o*i[3][2])};function ph(i,t,e,n,s,r={}){let o=i.kit,a=r.n||5,c=o.std(n),h=r.long||1,d=e*(r.dist||1.1);for(let f=0;f<a;f++){let u=Math.PI/2+f/a*ke,l=o.dot(t,c,Math.cos(u)*d,Math.sin(u)*d,0,e,e*h,e*.45);h!==1&&(l.rotation.z=u-Math.PI/2)}o.dot(t,o.plain(s),0,0,e*.3,e*(r.core||.72),e*(r.core||.72),e*.4)}function mh(i,t,e){let n=i.kit,s=6,r=12,o=new mt(e.c),a=e.stripes?e.stripes.map(l=>new mt(l)):null,c=e.fat||1,h=l=>l<=.87?.014+(e.h-.014)*(l/.87):e.h*Math.sqrt(Math.max(0,1-((l-.87)/.13)**2)),d=l=>(.011+.021*Math.sin(Math.PI*Math.min(1,l/.92)**.8))*c,f=(l,p)=>{if(!a)return-Math.cos(l*Math.PI);let x=Math.min(.027/p,.8);return[-1,-(1+x)/2,-x,0,x,(1+x)/2,1][Math.round(l*s)]},u=i.sheet(r,2*s,(l,p)=>{let x=Math.round(p*2*s)%(2*s),g=x>s,m=f((g?2*s-x:x)/s,h(l));return ye(l*e.len,m*h(l),(g?-1:1)*d(l)*Math.sqrt(Math.max(0,1-m*m)))},(l,p,x)=>{if(!a)return x.copy(o);let g=Math.floor(p*2*s+1e-6)%(2*s);return x.copy(a[Math.floor((g>=s?2*s-1-g:g)/2)])},!0,{hard:!!a});Xn(u,e.len*.5,0,0);for(let l of[1,-1]){let p=n.add(t,u,a?n.paint:n.std(e.c));l<0&&(p.rotation.y=Math.PI)}if(n.oval(t,n.std(e.knotC),0,0,.012*c,e.knot,e.knot,e.knot*.8),e.knotDot&&n.dot(t,n.plain(e.knotDot),0,0,.012*c+e.knot*.78,e.knot*.4,e.knot*.4,.005),e.dots)for(let l of[1,-1])for(let[p,x,g]of[[.08,.02,.0133],[.093,-.033,.012]]){let m=p/e.len,v=h(m),b=d(m)*Math.sqrt(Math.max(0,1-(x/v)**2));n.dot(t,n.plain(e.dots),l*p,x,b+.001,g,g,.004)}}function uh(i,t){let e=i.toward(.47,.78,.41,t),n=i.kit.group(i.g,e.p.x,e.p.y,e.p.z);return Bn(n,e.n.clone().multiplyScalar(.55).add(ye(0,.1,.75))),n}function uf(i,t,e){let{kit:n}=i,s=.19;bs(n,i.g,Kr(i,-1.15,1.15,s,.008,30),.0145,n.std(t),40);for(let r of[-1,1]){let o=i.arcAt(r*.494,s,.01),a=n.group(i.g,o.p.x,o.p.y+.094,o.p.z-.012);a.rotation.set(-.14,0,-r*.1),a.userData.pid=5,e==="heart"?n.add(a,Ss(xh(.19,.175),.05,.016),n.std("#F0728E")):n.add(a,Ss(l1(.094),.042,.011),n.std("#FFE08A"))}}var pf={ribbon(i,t){let e=uh(i,.03);e.rotateZ(-.24),mh(i,e,{len:.13,h:.067,c:t.c,dots:t.d,knot:.037,knotC:Ms(t.c,"#FFFFFF",.25)})},hishi(i){let t=uh(i,.03);t.rotateZ(-.24),mh(i,t,{len:.137,h:.073,c:"#FFFFFF",stripes:["#8CC26A","#FFFFFF","#F497B0"],knot:.037,knotC:"#FFFFFF",knotDot:"#F497B0"})},flowerpin(i){let t=uh(i,.022);ph(i,t,.04,"#F9C6D3","#E8869E",{long:1.42,dist:1.33,core:.67})},flower(i,t){let e=i.kit,n=.19,s={mix:{petals:["#F7A9C4","#FFFFFF","#C9B6F2","#FFD27A"],center:"#F5C04A",r:.0293},sun:{petals:["#F7C843"],center:"#8B5A2B",r:.032},sakura:{petals:["#F9C6D3","#FBD9E2"],center:"#E8869E",r:.0293}}[t.set]||{petals:["#F7A9C4"],center:"#F5C04A",r:.0293};bs(e,i.g,Kr(i,-1.36,1.36,n,.008,28),.009,e.plain("#6FB583"),36);for(let r=-3;r<=3;r++){let o=i.arcAt(r*.4,n,.02),a=e.group(i.g,o.p.x,o.p.y,o.p.z);Bn(a,o.n.clone().add(ye(0,0,.35))),a.userData.pid=(r+3)%2?5:4,ph(i,a,s.r*(Math.abs(r)===3?.88:1),s.petals[(r+3)%s.petals.length],s.center)}for(let r=-2.5;r<=2.5;r++){let o=i.arcAt(r*.4,n-.04,.012),a=e.dot(i.g,e.std("#7CC28F"),o.p.x,o.p.y,o.p.z,.034,.017,.012);Bn(a,o.n),a.rotateZ(r>0?-.5:.5)}},heartband(i){uf(i,"#F7A9C4","heart")},starband(i){uf(i,"#7EC4E8","star")},oni(i){let t=i.kit,e=.19,n=new mt("#F5C843"),s=new mt("#C98A2A");bs(t,i.g,Kr(i,-1.15,1.15,e,.008,30),.0165,t.std("#E8505A"),40);let r=[0,.1,.21,.29,.39,.49,.57,.68,.8,.9,1];for(let o of[-1,1]){let a=$r(i,d=>ye(-o*.045*d*d,.245*d,0),d=>{let f=.058*(1-d)**.8;return[f,f*.86]},r,14,(d,f,u)=>u.copy(d===2||d===5?s:n),{hard:!0}),c=i.arcAt(o*.45,e,.004),h=t.group(i.g,c.p.x,c.p.y-.012,c.p.z);h.rotation.x=-.1,h.userData.pid=5,t.add(h,a,t.paint)}},usagi(i){let t=i.kit,e=.19,n=Zr(i.Q(28),i.Q(20));bs(t,i.g,Kr(i,-1.08,1.08,e,.008,28),.0165,t.std("#FFFFFF"),36);for(let s of[-1,1]){let r=i.arcAt(s*.28,e,0),o=t.group(i.g,r.p.x,r.p.y-.01,r.p.z-.005);o.rotation.set(-.1,0,-s*.21),o.userData.pid=5,t.add(o,n,t.std("#FFFFFF"),0,.21,0,.078,.213,.036),t.oval(o,t.plain("#F9C6D3"),0,.22,.027,.04,.147,.014)}},tiara(i){let t=i.kit,e=.17,n="#E4E8F2";bs(t,i.g,Kr(i,-.92,.92,e,.008,24),.0165,t.std(n),32);let s=i.arcAt(0,e,.006),r=t.group(i.g,0,s.p.y-.014,s.p.z+.004);r.rotation.x=-.12,r.userData.pid=5,t.add(r,Ss(cf([[-.067,0],[.067,0],[.04,.094],[0,.03],[-.04,.094]]),.018,.004),t.std(n));let o=t.add(r,new oa(1,0),t.std("#C9B6F2"),0,.118,.004,.032,.046,.02);o.userData.pid=4;for(let a of[-1,1]){let c=i.arcAt(a*.39,e,.016).p;t.dot(i.g,t.std("#F7A9C4"),c.x,c.y,c.z,.017,.017,.017).userData.pid=5}},hachimaki(i){let{kit:t,a:e,b:n,c:s}=i,r=.173,o=.2326,a=.04,c=new mt("#FFFFFF"),h=new mt("#E0969B"),d=F=>{let S=Math.sin(F),T=Math.cos(F),w=S*S/(e*e)+T*T/(s*s)+o*o*T*T/(n*n),M=2*r*o*T/(n*n),y=r*r/(n*n)-1,E=(-M+Math.sqrt(M*M-4*w*y))/(2*w);return ye(E*S,r+o*E*T,E*T)},f=[[1,0],[.78,0],[.4,0],[0,0],[-.4,0],[-.78,0],[-1,0],[-1,1],[1,1]],u=f.length,l=new I,p=new I,x=i.sheet(u,72,(F,S)=>{let[T,w]=f[Math.round(F*u)%u],M=d(S*ke);return i.nrm(M,l),p.copy(ff).addScaledVector(l,-l.y).normalize(),M.addScaledVector(l,w?.004:.02+.006*(1-T*T)).addScaledVector(p,T*a)},(F,S,T)=>{let w=Math.floor(F*u+1e-6);return T.copy(w===0||w===5?h:c)},!0,{loop:!0,hard:!0});t.add(i.g,Xn(x,0,r,0),t.paint);let g=d(0),m=i.nrm(g);Bn(t.dot(i.g,t.plain("#E0474C"),g.x+m.x*.0262,g.y+m.y*.0262,g.z+m.z*.0262,.037,.037,.004),m);let v=d(1.85),b=i.nrm(v),_=v.clone().addScaledVector(b,.032);t.oval(i.g,t.std("#FFFFFF"),_.x,_.y,_.z,.03,.03,.026).userData.pid=5;for(let[F,S,T]of[[.22,-.5,.125],[-.38,-.55,.11]]){let w=b.clone().multiplyScalar(.85).add(ye(0,F,S)).normalize(),M=new I().crossVectors(gh,w).normalize(),y=new I().crossVectors(w,M).normalize(),E=i.sheet(6,4,(R,P)=>{let L=Math.round(P*4)%4,k=_.clone().addScaledVector(w,R*T);return k.y-=.03*R*R,k.addScaledVector(M,(L===0||L===3?1:-1)*.02).addScaledVector(y,(L<2?1:-1)*.0045)},(R,P,L)=>L.copy(c),!0);t.add(i.g,Xn(E,_.x+w.x*T*.5,_.y+w.y*T*.5,_.z+w.z*T*.5),t.cloth).userData.pid=5}},crown(i,t){let e=i.kit,n=e.group(i.g,0,.283,.05),s=.15,r=.05,o=.1,a=.185,c=.16,h=.014,d=5,f=60,u=t.gem==="heart";n.rotation.x=.1;let l=_=>{let F=(_*d%1+1)%1,S=(_%1+1)%1;return o+((S<.1||S>.9?a*1.14:a)-o)*Math.abs(1-2*F)},p=new mt("#F5C843"),x=new mt("#F7D774"),g=new mt("#D9A92F"),m=(_,F,S)=>{let T=_.length-1;return i.sheet(T,f,(w,M)=>{let y=Math.round(w*T),E=_[y](M),R=s+c*Math.max(0,E)+F[y],P=M*ke;return ye(R*Math.sin(P),E,R*Math.cos(P))},(w,M,y)=>S(Math.floor(w*T+1e-6),y),!0,{hard:!0})};e.add(n,Xn(m([()=>-.03,()=>r,l],[0,0,0],(_,F)=>F.copy(_?p:x)),0,.05,0),e.paint),e.add(n,Qr(Xn(m([l,()=>-.03],[-h,-h],(_,F)=>F.copy(g)),0,.05,0)),e.paint);let v=m([l,l],[0,-h],(_,F)=>F.copy(p));v.attributes.normal.getY(0)<0&&Qr(v),e.add(n,v,e.paint);for(let _=0;_<d;_++){let F=_/d,S=l(F),T=s+c*S-h/2,w=F*ke;e.dot(n,e.std(u&&!_?"#F0728E":"#FFFFFF"),T*Math.sin(w),S+.014,T*Math.cos(w),.021,.021,.021).userData.pid=5}let b=_=>s+c*_;if(u){let _=e.add(n,Ss(xh(.086,.08),.022,.007),e.std("#F0728E"),0,.096,b(.096)+.004);_.rotation.x=c,_.userData.pid=5}else{e.dot(n,e.std(t.gem||"#E8505A"),0,.096,b(.096)+.002,.03,.03,.013).userData.pid=5;for(let _ of[-1,1]){let F=_*.68;e.dot(n,e.plain("#6FABE3"),b(.025)*Math.sin(F),.025,b(.025)*Math.cos(F),.0165,.0165,.007).rotation.y=F}}},beret(i,t){let e=i.kit,n=e.group(i.g,-.035,.33,.085);n.rotation.set(.14,0,.21),e.add(n,Zr(i.Q(36),i.Q(20),(s,r)=>r<0?1-.3*r*r:1),e.std(t.c),0,0,0,.215,.07,.19),ba(e,n,[[0,.062,0],[.006,.086,0],[.022,.1,0]],.009,e.plain(fh(t.c)))},beanie(i,t){let e=i.kit,n=new mt(t.c),s=t.s?new mt(t.s):null,r=.2,o=.4,[a,c]=i.girth(r),h=Ma(26,1.7);e.add(i.g,cr(i,hh,48,a+.02,c+.02,u=>{let[l,p]=Sa(u);return[l,r+(o-r)*p]},(u,l,p)=>p.copy(s&&(u===3||u===4||u===7||u===8)?s:n),{hard:!0}),e.paint);let d=new mt(Ms(t.c,"#2A1E2A",.1)),f=new mt(Ms(Ms(t.c,"#2A1E2A",.1),fh(t.c),.35));e.add(i.g,hf(i,.197,.044,.02,.02,(u,l,p,x)=>p.copy(x%6===0?f:d),144,{hard:!0}),e.paint).userData.pid=5,e.add(i.g,Zr(i.Q(24),i.Q(16),(u,l,p)=>1+.16*(h(u,l,p)-.8)),e.std(t.s||t.c),0,o+.046,0,.067).userData.pid=5},straw(i,t,e){e.hideEars=!0;let n=i.kit,s=n.group(i.g,0,.272,.02),r=.2,o=.46,a=.93,c=[0,.3,.6,.85,1],h=new mt("#F2D488");s.rotation.x=.09;let d=l=>l>.23?-.045*((l-.23)/.23)**1.6:0,f=i.sheet(10,64,(l,p)=>{let x=Math.round(l*10)%10,g=x>=5,m=r+(o-r)*c[g?9-x:x],v=p*ke;return ye(m*Math.sin(v),d(m)-(g?.016:0),m*a*Math.cos(v))},(l,p,x)=>x.copy(h),!0,{loop:!0});f.attributes.normal.getY(64)<0&&Qr(f),n.add(s,f,n.paint),n.add(s,cr(i,hh,44,.232,.216,l=>{let[p,x]=Sa(l);return[p,.178*x]},(l,p,x)=>x.set("#EBC774")),n.paint).userData.pid=5;let u=new mt("#D9534F");n.add(s,cr(i,[0,.5,1],44,.24,.224,l=>l<.75?[1,.004+.1*l]:[.955,.056],(l,p,x)=>x.copy(u),{cy:.03}),n.paint),n.oval(s,n.std("#D9534F"),0,.03,-.232,.024,.022,.018);for(let l of[-1,1])n.oval(s,n.std("#D9534F"),l*.034,.004,-.3,.017,.006,.056).rotation.set(-.1,l*.5,0)},pumpkin(i){let t=i.kit,e=.17,n=.115,s=.16,r=t.group(i.g,0,.385,.045),o=t.plain("#5A3A24"),a=new mt("#F0A04B"),c=new mt("#C97A30");r.rotation.x=.08;let h=(u,l)=>Math.cos(12*Math.atan2(u,l));t.add(r,Zr(i.Q(48),i.Q(28),(u,l,p)=>1+.035*h(u,p)*Math.sqrt(Math.max(0,1-l*l)),(u,l,p,x)=>x.copy(a).lerp(c,.75*af(-h(u,p),.5,.95)*(1-l*l*l*l))),t.paint,0,0,0,e,n,s);let d=(u,l,p)=>{let x=s*Math.sqrt(Math.max(0,1-(u/e)**2-(l/n)**2)),g=ye(u/(e*e),l/(n*n),x/(s*s)).normalize();return{p:ye(u,l,x).addScaledVector(g,p),n:g}};for(let u of[-1,1]){let l=d(u*.047,.016,.006),p=t.add(r,Ss(cf([[-.034,-.016],[.034,-.016],[0,.026]]),.006,0),o,l.p.x,l.p.y,l.p.z);Bn(p,l.n)}ba(t,r,[-.067,-.036,0,.036,.067].map(u=>d(u,-.062-.022*(1-(u/.067)**2),.007).p.toArray()),.009,o),t.add(r,$r(i,wa([[0,.1,0],[0,.135,0],[.012,.165,0],[.052,.185,0]]),u=>{let l=.02-.006*u;return[l,l]},[0,.2,.4,.6,.8,1],8,(u,l,p)=>p.set("#5C8A3A")),t.std("#5C8A3A")).userData.pid=5;let f=t.dot(r,t.std("#7CC26A"),.095,.176,0,.046,.007,.024);f.rotation.z=-.2,f.userData.pid=5},santa(i){let t=i.kit,e=.267,n=Ma(60,4.1),s=Ma(22,.6),r=new mt("#FFFFFF"),o=new mt("#E8505A"),[a,c]=i.girth(.29),h=wa([[0,.29,0],[.02,.5,.005],[.2,.6,-.02],[.3,.465,-.03]]);t.add(i.g,$r(i,h,f=>{let u=1-.87*f**.85;return[(a+.012)*u,(c+.012)*u]},[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],28,(f,u,l)=>l.copy(o)),t.paint),t.add(i.g,hf(i,e,.053,.028,.03,(f,u,l)=>l.copy(r),72,{bump:(f,u)=>{let l=Math.sqrt(1-.36*u*u);return .022*(n(Math.sin(f)*l,.6*u,Math.cos(f)*l)-.8)}}),t.paint).userData.pid=5;let d=h(1);t.add(i.g,Zr(i.Q(24),i.Q(16),(f,u,l)=>1+.15*(s(f,u,l)-.8)),t.std("#FFFFFF"),d.x+.012,d.y-.03,d.z,.062).userData.pid=5},kabuto(i){let t=i.kit,e=.24,n=.41,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new mt("#3E5FA8"),h=new mt("#5B7FC9");t.add(i.g,cr(i,hh,48,o,a,T=>{let[w,M]=Sa(T);return[w,e+(n-e)*M]},(T,w,M)=>M.copy(c)),t.paint);let d=(o+a)/2,f=[.975*d,.045],u=[1.145*d,-.04],l=.0075,p=Math.hypot(u[0]-f[0],u[1]-f[1]),x=(u[0]-f[0])/p,g=(u[1]-f[1])/p,m=-g,v=x,b=[[f[0]+l*m,f[1]+l*v],[u[0]+l*m,u[1]+l*v],[u[0]+l*x,u[1]+l*g],[u[0]-l*m,u[1]-l*v],[f[0]-l*m,f[1]-l*v],[f[0]-l*x,f[1]-l*g]],_=i.sheet(6,48,(T,w)=>{let[M,y]=b[Math.round(T*6)%6],E=M/d,R=w*ke;return ye(o*E*Math.sin(R),e+y,a*E*Math.cos(R))},(T,w,M)=>M.copy(h),!0,{loop:!0});t.add(i.g,Xn(_,0,e,0),t.paint).userData.pid=5;for(let T of[-1,1]){let w=new mn;w.moveTo(T*16*yn,18*yn),w.bezierCurveTo(T*24*yn,44*yn,T*12*yn,52*yn,T*8*yn,52*yn),w.bezierCurveTo(T*10*yn,40*yn,T*8*yn,28*yn,T*4*yn,20*yn),w.closePath();let M=t.add(i.g,Ss(w,.014,.004),t.std("#F5C843"),0,.262,.125);M.rotation.x=-.1,M.userData.pid=5}let[F]=Sa(.33),S=a*F;Bn(t.dot(i.g,t.std("#F5C843"),0,.333,S+.004,.04,.04,.012),ye(0,.35,1)).userData.pid=5},rainhat(i){let t=i.kit,e=.335,n=.3,s=.457,r=[1,.93,.82,.68,.52,.35,.18,0],o=new mt("#7EC4E8"),a=t.plain("#3E7FA8"),c=(d,f)=>ye(e*d*Math.sin(f),s-.23*d**1.9+.03*Math.sin(4*f)**2*d**4,n*d*Math.cos(f)),h=i.sheet(r.length-1,64,(d,f)=>c(r[Math.round(d*(r.length-1))],f*ke),(d,f,u)=>u.copy(o),!0);t.add(i.g,Xn(h,0,.28,0),t.cloth);for(let d=0;d<8;d++)ba(t,i.g,[.04,.25,.5,.75,1].map(f=>{let u=c(f,d*ke/8);return u.y+=.003,u.toArray()}),.0055,a);ba(t,i.g,[[0,s-.005,0],[0,s+.05,0]],.011,a),t.dot(i.g,a,0,s+.05,0,.011,.011,.011)},acorn(i){let t=i.kit,e=t.group(i.g,0,0,0),n=.275,s=.48,[r,o]=i.girth(n),a=Ma(70,3.3),c=new mt("#9A6A43"),h=new mt("#C99466");e.rotation.set(.1,0,.14);let d=p=>{let x=1-p;return[(120-(82*x*x*x+240*x*x*p+294*x*p*p+120*p*p*p))/38,(84*x*x*p+114*x*p*p+38*p*p*p)/38]},f=(p,x,g)=>{let m=Math.hypot(p,x*.9)||1;return a(p*Math.sin(g)/m,x*.9/m,p*Math.cos(g)/m)},u=Array.from({length:19},(p,x)=>x/18);t.add(e,cr(i,u,56,r+.024,o+.024,(p,x)=>{let[g,m]=d(p),v=1+.045*(f(g,m,x)-.8)*Math.min(1,p*6);return[g*v,n+(s-n)*m*v-.03*Math.sin(4*x)**2*(1-p)**4]},(p,x,g)=>{let[m,v]=d(p);return g.copy(c).lerp(h,.85*(1-af(f(m,v,x),.6,.78)))}),t.paint),t.add(e,$r(i,wa([[0,s-.012,0],[.002,s+.03,0],[.012,s+.06,0],[.04,s+.082,0]]),p=>{let x=.019-.003*p;return[x,x]},[0,.25,.5,.75,1],8,(p,x,g)=>g.set("#8B5A3C")),t.std("#8B5A3C")).userData.pid=5;let l=t.dot(e,t.std("#8B5A3C"),.04,s+.082,0,.016,.016,.016);l.userData.pid=5},mikanhat(i){let t=i.kit,e=.265,n=.445,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new mt("#F5A031"),h=u=>{let l=u*Math.PI/2,p=Math.cos(l);return[p,e+(n-e)*(Math.sin(l)**.85-.07*Math.exp(-((p/.16)**2)))]};t.add(i.g,cr(i,Array.from({length:13},(u,l)=>l/12),48,o,a,h,(u,l,p)=>p.copy(c)),t.paint);for(let u=0;u<14;u++){let l=.12+.7*(u+.5)/14,p=u*2.39996,[x,g]=h(l),m=ye(o*x*Math.sin(p),g,a*x*Math.cos(p)),v=ye(m.x/(o*o),(m.y-e)/(n-e)**2,m.z/(a*a)).normalize();Bn(t.dot(i.g,t.plain("#F7BE5E"),m.x+v.x*.002,m.y+v.y*.002,m.z+v.z*.002,.011,.011,.003),v)}let d=h(1)[1];t.add(i.g,$r(i,wa([[0,d-.008,0],[0,d+.02,0],[.008,d+.04,0],[.03,d+.052,0]]),u=>[.014,.014],[0,.25,.5,.75,1],8,(u,l,p)=>p.set("#5C7A2E")),t.std("#5C7A2E")).userData.pid=5;let f=t.dot(i.g,t.std("#6DB35A"),.1,d+.06,0,.07,.007,.033);f.rotation.z=.16,f.userData.pid=5}};function df(i,t,e){let n=i.kit,s=n.std(t.c),r=e==="round"?.087:e==="heart"?.088:.1,o=[],a=[];i.eyes.forEach((h,d)=>{let f=d?1:-1,u=gh.clone().applyQuaternion(h.quaternion),l=n.group(i.g,0,0,0);if(l.position.copy(h.position).addScaledVector(u,.05),l.quaternion.copy(h.quaternion),e==="round")n.add(l,new Ln(r,.0105,8,32),s),n.add(l,new ni(r-.006,24),n.flat("#ffffff",.2));else{n.add(l,Ss(e==="heart"?xh(.185,.165):h1(.2,.147,.062),.014,.004),s);let x=n.dot(l,n.flat("#ffffff",.7),-.037,.043,.009,.02,.006,.003);x.rotation.z=.54}let p=(x,g)=>l.position.clone().add(ye(x,g,0).applyQuaternion(l.quaternion));o.push(p(-f*r*.93,.03)),a.push(p(f*r*.98,.02)),bs(n,i.g,[a[d],i.toward(f*.9,.12,.42,.02).p,i.toward(f,.14,.1,.014).p,i.toward(f*.98,.16,-.22,.014).p],.0095,s,20)});let c=o[0].clone().add(o[1]).multiplyScalar(.5);c.y+=.028,c.z+=.012,bs(n,i.g,[o[0],c,o[1]],.0095,s,12)}var mf={glasses(i,t){df(i,t,"round")},shades(i,t){df(i,t,t.heart?"heart":"rect")}};function u1(i,t){return{kit:i.kit,g:t,Q:i.kit.seg,sheet:i.sheet,ringPt:i.ringPt,ringOut:i.ringOut,ringTan:i.ringTan,RU:i.RU,RING:i.RING,mane:i.maneSmooth}}function Jr(i,t,e,n=6){for(let s=0;s<n;s++){let r=i.mane(t.x,t.y,t.z)-e;if(r>=0)break;Ji(i.mane,t.x,t.y,t.z,.008,Ki),t.x-=Ki[0]*r,t.y-=Ki[1]*r,t.z-=Ki[2]*r}return t}var d1=(i,t)=>(Ji(i.mane,t.x,t.y,t.z,.02,Ki),ye(Ki[0],Ki[1],Ki[2]));function dh(i,t,e,n={}){let s=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],r=s.length,o=new I,a=new I,c=i.sheet(r,n.cols||96,(h,d)=>{let[f,u]=s[Math.round(h*r)%r],l=d*ke,p=(u?-.014:.011+.005*(1-f*f))-.1*f*t;return i.ringPt(l,a).addScaledVector(i.ringOut(l,o),p).addScaledVector(i.RU,f*t).clone()},(h,d,f)=>{let[u,l]=s[Math.round(h*r)%r];return e(d*ke,u,l,f)},!0,{loop:!0});return i.kit.add(i.g,c,i.kit.cloth)}var gf={bandana(i,t){let e=i.kit,n=new mt(t.c),s=.78,r=.27,o=16,a=10;dh(i,.022,(p,x,g,m)=>m.copy(n).multiplyScalar(Math.abs(x)>.9?.88:1));let c=(p,x)=>{let g=i.ringOut(p),m=i.ringPt(p).addScaledVector(g,.02).addScaledVector(i.RU,-.012),v=ye(0,-1,0).addScaledVector(g,.35).normalize(),b=[];for(let _=0;_<=a;_++)_&&(m.addScaledVector(v,x/a),v.lerp(ye(0,-1,0),.25).normalize()),Jr(i,m,.024),b.push({p:m.clone(),n:d1(i,m)});return b},h=Array.from({length:o+1},(p,x)=>{let g=x/o*2-1;return c(g*s,Math.max(.004,r*(1-Math.abs(g)**1.15)))}),d=i.sheet(a,2*o,(p,x)=>{let g=Math.round(x*2*o)%(2*o),m=g>o,v=h[m?2*o-g:g][Math.round(p*a)];return v.p.clone().addScaledVector(v.n,m?-.007:.007)},(p,x,g)=>g.copy(n).multiplyScalar(p>.93?.88:1),!0),f=(a>>1)*2*o+o/2,u=h[o/2][a>>1].n,l=d.attributes.normal;if(l.getX(f)*u.x+l.getY(f)*u.y+l.getZ(f)*u.z<0&&Qr(d),e.add(i.g,d,e.cloth),t.d)for(let[p,x]of[[-.47,.035],[0,.06],[.47,.035],[0,.153]]){let g=c(p*s,x),m=g[a];Bn(e.dot(i.g,e.plain(t.d),m.p.x+m.n.x*.0085,m.p.y+m.n.y*.0085,m.p.z+m.n.z*.0085,.016,.016,.003),m.n)}},bell(i,t){let e=i.kit,n=t.c==="rainbow",s=new mt(n?"#FFFFFF":t.c),r=["#F27B7B","#F5C562","#8CC26A","#6FABE3","#B8A6EC"].map(d=>new mt(d));dh(i,.027,(d,f,u,l)=>{if(n){let p=(Math.sin(d)+1)/2*(r.length-1),x=Math.min(r.length-2,Math.floor(p));l.copy(r[x]).lerp(r[x+1],p-x)}else l.copy(s);(Math.abs(f)>.9||u)&&l.multiplyScalar(.84)});for(let d=0;d<8;d++){let f=(d+.5)/8*ke,u=i.ringOut(f),l=i.ringPt(f).addScaledVector(u,.0175),p=e.dot(i.g,e.flat("#ffffff",.7),l.x,l.y,l.z,.012,.0035,.002);Bn(p,u,i.RU)}let o=i.ringOut(0),a=Jr(i,i.ringPt(0).addScaledVector(o,.045).addScaledVector(i.RU,-.064),.03),c=e.group(i.g,a.x,a.y,a.z),h=e.plain(fh(t.b));Bn(c,o.clone().add(ye(0,.2,0))),c.userData.pid=7,e.oval(c,e.std(t.b),0,0,0,.056,.056,.056),e.oval(c,h,0,-.012,.05,.032,.0045,.012),e.oval(c,h,0,-.03,.044,.0065,.014,.009),e.dot(c,e.flat("#ffffff",.75),-.02,.022,.047,.012,.012,.005)},bowtie(i,t){let e=i.kit,n=new mt(Ms(t.c,"#2A1E2A",.12)),s=i.ringOut(0),r=Jr(i,i.ringPt(0).addScaledVector(s,.04),.02),o=e.group(i.g,r.x,r.y,r.z);dh(i,.018,(a,c,h,d)=>d.copy(n)),Bn(o,s.clone().add(ye(0,.25,0))),o.userData.pid=7,mh(i,o,{len:.14,h:.067,c:t.c,knot:.04,knotC:Ms(t.c,"#FFFFFF",.18),fat:1.1})},pearls(i){let t=i.kit,e=30,n=t.std("#FBF7F2");for(let r=0;r<e;r++){let o=(r+.5)/e*ke,a=Math.max(0,Math.cos(o)),c=i.ringPt(o).addScaledVector(i.ringOut(o),.028).addScaledVector(i.RU,-.03*a*a);t.oval(i.g,n,c.x,c.y,c.z,.029,.029,.029)}let s=Jr(i,i.ringPt(0).addScaledVector(i.ringOut(0),.04).addScaledVector(i.RU,-.082),.022);t.oval(i.g,t.std("#F7C9D6"),s.x,s.y,s.z,.035,.035,.035).userData.pid=7},lei(i){let t=i.kit,e=["#F7A9C4","#FFD27A","#FFFFFF","#C9B6F2","#F28C8C"],n=15;for(let s=0;s<n;s++){let r=s/n*ke,o=i.ringOut(r),a=i.ringPt(r).addScaledVector(o,.04).addScaledVector(i.RU,-.012),c=t.group(i.g,a.x,a.y,a.z);Bn(c,o.clone().addScaledVector(i.RU,.45)),c.userData.pid=s%2?7:4,ph(i,c,.028,e[s%e.length],"#F5C04A")}},ukiwa(i){let t=i.kit,e=.068,n=96,s=12,r=new mt("#F27B7B"),o=new mt("#FFFFFF"),a=[],c=[];for(let d=0;d<n;d++){let f=d/n*ke,u=i.ringOut(f);a.push(Jr(i,i.ringPt(f).addScaledVector(u,.05).addScaledVector(i.RU,-.012),.034)),c.push(u)}let h=i.sheet(s,n,(d,f)=>{let u=Math.round(f*n)%n,l=d*ke;return a[u].clone().addScaledVector(c[u],e*Math.cos(l)).addScaledVector(i.RU,e*Math.sin(l))},(d,f,u)=>u.copy(Math.floor((f*ke+Math.PI/6)/(Math.PI/3))%2?r:o),!0,{loop:!0,hard:!0});t.add(i.g,Xn(h,i.RING.c[0],i.RING.c[1],i.RING.c[2]),t.paint)}},cv={head:Object.keys(pf),face:Object.keys(mf),neck:Object.keys(gf)};function xf(i,t){let e={pivots:[],hideEars:!1};if(!t)return e;let n=(s,r,o,a,c,h)=>{if(!r||typeof r.kind!="string"||!Object.prototype.hasOwnProperty.call(s,r.kind))return;let d=i.kit.group(o,0,0,0,a),f=e.hideEars;d.userData.pid=c;try{s[r.kind](h(i,d),r.p&&typeof r.p=="object"?r.p:{},e),e.pivots.push(d)}catch{e.hideEars=f,d.traverse(l=>{l.geometry&&l.geometry.dispose()}),o.remove(d)}};return n(pf,t.head,i.head,"wear-head",4,lf),n(mf,t.face,i.head,"wear-face",7,lf),n(gf,t.neck,i.neckG,"wear-neck",4,u1),e}var{SS:Me,clamp:Qi,clamp01:Ve,rgb:f1,mixHex:jr,lumHex:to,lightenHex:_f,INK:p1,ball:_h,puffField:Ua,ell:m1,stroke:Ta,arc:yh,faceNormals:g1,bake:x1,stampPids:_1,pidAttr:y1,flattenFace:v1}=ar;var Eh=Zd,Ch=$d,Rh=Jd,Te=.07,tn=[.4,.34,.355],ci=[0,.835+Te,.31],As=[0,.385+Te,-.05],Ai=[.285,.245,.385],dr=.056,Fa={torso:.016,mane:.0215,tail:.02},Zn=new I(0,.33+Te,.19),ji=new I(0,.4+Te,-.03),ur=[.115,.15,.145],vh=[0,.405+Te,.09],Mh=[.4,.24,.25],qn={head:1,earL:2,earR:3,band:4,mane:5,torso:6,tail:7,knot:2,endA:3,endB:7},Cn=i=>new I(i[0],i[1],i[2]),vn=new I,hr=new I,dv=new I,fv=new I,pv=new Re,mv=new Re,ts=new I(1,0,0),Aa=new I(0,1,0),yf=new I(0,0,1);function bf(i,t,e,n,s,r){vn.subVectors(t,i);let o=vn.length()||1e-6;vn.multiplyScalar(1/o);let a=Qi(o,Math.abs(e-n)+.012,(e+n)*.992),c=Qi((e*e+a*a-n*n)/(2*e*a),-1,1),h=Math.sqrt(1-c*c);return hr.copy(s).addScaledVector(vn,-s.dot(vn)),hr.lengthSq()<1e-8&&hr.set(0,0,1).addScaledVector(vn,-vn.z),hr.normalize(),r.copy(i).addScaledVector(vn,e*c).addScaledVector(hr,e*h),t.copy(i).addScaledVector(vn,a),r}var $n=[0,1,2,3].map(i=>{let t=i%2?-1:1,e=i>=2,n=e?{j0:[t*.15,.33+Te,-.24],foot:[t*.14,dr,-.25],a:.2,b:.17,r:[.1,.072,.054],pole:[0,0,-1],pawR:[.074,.047,.086]}:{j0:[t*.125,.33+Te,.19],foot:[t*.12,dr,.205],a:.19,b:.16,r:[.088,.068,.054],pole:[0,0,1],pawR:[.078,.048,.09]},s=new I,r=Cn(n.foot);return bf(Cn(n.j0),r,n.a,n.b,Cn(n.pole),s),n.j1=s.toArray(),n.j2=r.toArray(),n.paw=[n.j2[0],n.pawR[1],n.j2[2]+.03],n.s=t,n.hind=e,n.hn=e?[t*.18,.3+Te,-.215]:null,n}),so=(i,t,e)=>{let n=wi(i-As[0],t-As[1],e-As[2],Ai[0],Ai[1],Ai[2]);if(e>-.2&&(n=Nn(n,wi(i-vh[0],t-vh[1],e-vh[2],Mh[0],Mh[1],Mh[2]),.07)),e<.05)for(let s of $n)s.hn&&(n=Nn(n,wi(i-s.hn[0],t-s.hn[1],e-s.hn[2],ur[0],ur[1],ur[2]),.06));return n},Ah=(i,t,e,n,s)=>(s[0]=lh(t,e,n,i.j0,i.j1,i.r[0],i.r[1]),s[1]=lh(t,e,n,i.j1,i.j2,i.r[1],i.r[2]),s[2]=wi(t-i.paw[0],e-i.paw[1],n-i.paw[2],i.pawR[0],i.pawR[1],i.pawR[2]),s),Ea=[0,0,0],Sf=(i,t,e,n)=>e>.52+Te||t>0!=i.s>0&&Math.abs(t)>.12||Math.abs(n-i.j0[2])>.34?1:(Ah(i,t,e,n,Ea),Nn(Nn(Ea[0],Ea[1],.02),Ea[2],.03)),wf=(i,t,e)=>{let n=so(i,t,e);for(let s of $n)n=Nn(n,Sf(s,i,t,e),.05);return n},M1=Ua(44,.4),Tf=(i,t,e)=>{let n=so(i,t,e),s=1,r=n;for(let u of $n){let l=Sf(u,i,t,e);l<s&&(s=l),r=Nn(r,l,.05)}if(r>.09||r<-.09)return r;let o=Me(s-n,-.01,.05);if(o<=0)return r;let a=(i-As[0])/Ai[0],c=(t-As[1])/Ai[1],h=(e-As[2])/Ai[2],d=Math.sqrt(a*a+c*c+h*h)||1,f=.062*o*(1-.55*Me(-c/d,.3,.8));return r-f*(M1(a/d,c/d,h/d)-.8)},se={c:[0,.56+Te,.24],a:.325,b:.285,hb:.048,U:[0,Math.cos(.27),Math.sin(.27)],F:[0,-Math.sin(.27),Math.cos(.27)]},bh=(i,t=new I)=>{let e=se.b*Math.cos(i);return t.set(se.a*Math.sin(i),se.c[1]+e*se.F[1],se.c[2]+e*se.F[2])},Ca=(i,t=new I)=>{let e=se.b*Math.sin(i),n=se.a*Math.cos(i),s=Math.hypot(e,n);return t.set(e/s,n/s*se.F[1],n/s*se.F[2])},vf=(i,t=new I)=>{let e=se.a*Math.cos(i),n=-se.b*Math.sin(i),s=Math.hypot(e,n);return t.set(e/s,n/s*se.F[1],n/s*se.F[2])},eo=new I(...se.U),Sh=(()=>{let t=[];for(let e=0;e<32;e++){let n=e/32*Math.PI*2,s=Me(-Math.cos(n),.15,.95);t.push([.318*Math.sin(n),.435+Te-.115*Math.cos(n)+.035*Math.cos(2*n)-.03*s,.155+.295*Math.cos(n),.097-.004*Math.cos(2*n),1.3+.65*s])}return t})();function Af(i,t,e){let n=Sh.length,s=Math.round(Math.atan2(i/.318,(e-.155)/.295)/(Math.PI*2)*n),r=1e9;for(let o=s-3;o<s+3;o++){let a=Sh[(o%n+n)%n],c=Sh[((o+1)%n+n)%n],h=c[0]-a[0],d=c[1]-a[1],f=c[2]-a[2],u=i-a[0],l=t-a[1],p=e-a[2],x=Qi((u*h+l*d+p*f)/(h*h+d*d+f*f),0,1),g=l-d*x;g<0&&(g/=a[4]+(c[4]-a[4])*x);let m=u-h*x,v=p-f*x,b=Math.sqrt(m*m+g*g+v*v)-(a[3]+(c[3]-a[3])*x);b<r&&(r=b)}return r}function Ef(i,t,e){let n=t-se.c[1],s=e-se.c[2],r=n*se.U[1]+s*se.U[2],o=n*se.F[1]+s*se.F[2],a=se.a-.037,c=se.b-.037,h=i/a,d=o/c,f=Math.sqrt(h*h+d*d),u=Math.sqrt(h*h/(a*a)+d*d/(c*c))||1e-6,l=f*(f-1)/u,p=Math.abs(r+.03)-.1,x=Math.max(l,0),g=Math.max(p,0);return Math.min(Math.max(l,p),0)+Math.sqrt(x*x+g*g)-.02}var Ts=(i,t,e)=>Nn(Af(i,t,e),Ef(i,t,e),.05),b1=Ua(46,.9),S1=(i,t,e)=>{let n=t-se.c[1],s=e-se.c[2],r=n*se.U[1]+s*se.U[2],o=n*se.F[1]+s*se.F[2],a=Math.atan2(i/se.a,o/se.b),c=i-se.a*Math.sin(a),h=o-se.b*Math.cos(a);return Math.sqrt(c*c+r*r+h*h)},Cf=(i,t,e)=>{let n=Ts(i,t,e);if(n>.09||n<-.09)return n;let s=Me(S1(i,t,e),.06,.125);if(s<=0)return n;let r=i/.45,o=(t-.45-Te)/.3,a=(e-.15)/.4,c=Math.sqrt(r*r+o*o+a*a)||1;return n-.085*s*(b1(r/c,o/c,a/c)-.8)},Ra=[0,.47+Te,-.4],Ih=(i,t,e)=>(t-=Te,Nn(Nn(wi(i,t-.52,e+.42,.085,.1,.085),wi(i,t-.64,e+.4,.165,.16,.16),.08),wi(i,t-.72,e+.3,.15,.13,.15),.08)),w1=Ua(24,5.2),Rf=(i,t,e)=>{let n=Ih(i,t,e);if(n>.08||n<-.08)return n;let s=i/.2,r=(t-Te-.64)/.22,o=(e+.37)/.22,a=Math.sqrt(s*s+r*r+o*o)||1;return n-.07*Me(t-Te,.5,.58)*(w1(s/a,r/a,o/a)-.8)};function La(i,t,e,n,s,r,o){let a=sf(i,e,n,s);if(rf(a.pos,i,s*.3,1),o!=null)for(let c=1;c<a.pos.length;c+=3)a.pos[c]<o&&(a.pos[c]=o);return of(a,t,s*.6,r)}function wh(i,t,e,n,s,r={}){let o=[],a=[],c=[],h=new mt,d=t+(s?0:1),f=r.loop?i:i+1;for(let l=0;l<f;l++)for(let p=0;p<d;p++)e(l/i,p/t).toArray(o,o.length),n(l/i,p/t,h),c.push(h.r,h.g,h.b);for(let l=0;l<i;l++)for(let p=0;p<(s?d:d-1);p++)a.push([l*d+p,(l+1)%f*d+p,l*d+(p+1)%d,(l+1)%f*d+(p+1)%d,l,p]);let u=new we;if(u.setAttribute("position",new $t(o,3)),u.setAttribute("color",new $t(c,3)),u.setIndex(a.flatMap(([l,p,x,g])=>[l,p,x,x,p,g])),u.computeVertexNormals(),r.hard){let l=u.attributes.normal.array,p=[],x=[],g=[],m=[];a.forEach(([v,b,_,F,S,T],w)=>{n((S+.5)/i,(T+.5)/t,h);for(let M of[v,b,_,F])p.push(o[M*3],o[M*3+1],o[M*3+2]),x.push(l[M*3],l[M*3+1],l[M*3+2]),g.push(h.r,h.g,h.b);m.push(w*4,w*4+1,w*4+2,w*4+2,w*4+1,w*4+3)}),u.dispose(),u=new we,u.setAttribute("position",new $t(p,3)),u.setAttribute("normal",new $t(x,3)),u.setAttribute("color",new $t(g,3)),u.setIndex(m)}return u}function Ph(i,t){let e=t&&t.kind?{neck:t}:t||{},n=e.neck||null,s=i,r=s.colors,o=tf(1),a=Z=>new mt(Z),c=o.seg,h=new le;h.name="daizu3d";let d=r.chest===r.body?_f(r.body,to(r.body)>.7?0:.1):r.chest,f=r.face===r.main?_f(r.main,to(r.main)>.7?0:.16):r.face,u=r.chest!==r.body?jr(r.body,r.chest,.5):r.body,l=Z=>jr(Z,"#F3C2C9",.55),p=to(r.main)<.12,x=to(f)<.12?"#F4E6EA":"#3A2A33",g={main:a(r.main),body:a(r.body),face:a(r.face),chest:a(d),paws:a(r.paws),muzzle:a(f),ruff:a(u),tail:a(r.tail)},m=o.group(h,0,0,0,"chest"),v=o.group(h,0,0,0,"pelvis"),b=o.group(h,0,0,0,"neck"),_=$n.map((Z,ut)=>o.group(h,0,0,0,"paw"+ut)),F=o.group(h,ci[0],ci[1],ci[2],"head");F.userData.pid=qn.head;let S=o.group(F,0,0,0,"mouth-w"),T=o.group(F,0,0,0,"mouth-o"),w=o.group(F,0,0,0,"blush");T.visible=w.visible=!1;let M=.383,y=.04,E={short:112,medium:116,long:119}[s.muzzle]||112,R=(100-(E+2))/51,P=.58,L=Ua(56,2.1),k=(Z,ut)=>Me(ut,.2,.6)*(1-Me(Z,.4,.75)),B=_h(c(88),c(64),(Z,ut,Ht)=>1+.2*(L(Z,ut,Ht)-.8)*(1-k(ut,Ht)),(Z,ut,Ht,jt)=>{jt.copy(g.main),s.face==="lower"&&jt.lerp(g.face,Math.max(m1(Z,ut,0,-.59,.8,.59,.09),Me(-ut,.78,.92))*Me(Ht,-.3,.12))});o.add(F,B,o.paint,0,0,0,tn[0],tn[1],tn[2]).name="skull";let $=(Z,ut,Ht,jt=0)=>{let ee=new I(Z,ut,Ht??Math.sqrt(Math.max(0,1-Z*Z-ut*ut))).normalize(),qt=new I(ee.x*tn[0],ee.y*tn[1],ee.z*tn[2]),re=new I(qt.x/tn[0]**2,qt.y/tn[1]**2,qt.z/tn[2]**2).normalize();return{p:qt.addScaledVector(re,-jt),n:re}},G=[],K=[.06,.07,.03],ct=to(r.eye)>.06,lt=o.plain(p?"#FFF2EA":"#2E2430");for(let Z of[-1,1]){let{p:ut,n:Ht}=$(Z*M,y,null,.012),jt=o.group(F,ut.x,ut.y,ut.z);jt.quaternion.setFromUnitVectors(yf,Ht.clone().add(new I(0,0,.7)).normalize());let ee=o.group(jt,0,0,0,"eye-open"),qt=o.group(jt,0,0,.012,"eye-happy"),re=o.group(jt,0,0,.012,"eye-closed");p&&o.oval(ee,o.plain(jr(r.main,"#ffffff",.42)),0,0,-.004,K[0]*1.24,K[1]*1.22,K[2]*.7),o.oval(ee,o.plain(r.eye),0,0,0,...K),ct&&o.oval(ee,o.plain("#1E1620"),0,-.002,K[2]*.72,.029,.04,.012),o.dot(ee,o.flat("#ffffff"),.022,.028,K[2]*.92,.021,.021,.01),o.dot(ee,o.flat("#ffffff",.85),-.022,-.03,K[2]*.85,.01,.01,.006),yh(o,qt,[[-.06,-.013,0],[-.032,.012,.006],[0,.021,.008],[.032,.012,.006],[.06,-.013,0]],.0125,lt),yh(o,re,[[-.06,.002,0],[-.03,-.0175,.006],[0,-.0233,.008],[.03,-.0175,.006],[.06,.002,0]],.0115,lt),qt.visible=re.visible=!1,jt.userData.parts={open:ee,happy:qt,closed:re},G.push(jt)}let Ft={short:.085,medium:.095,long:.145}[s.muzzle]??.085,rt={short:[.17,.115,.135],medium:[.18,.125,.16],long:[.185,.13,.21]}[s.muzzle]||[.17,.115,.135],H=-tn[1]*({short:.4,medium:.43,long:.46}[s.muzzle]??.4),j=Math.sqrt(1-(H/tn[1])**2)*tn[2]+Ft-rt[2];g1(o.add(F,_h(c(32),c(24),null,(Z,ut,Ht,jt)=>jt.copy(g.muzzle)),o.paint,0,H,j,...rt),tn,.85).name="muzzle";let _t=(Z,ut,Ht)=>[Z*rt[0],H+ut*rt[1],j+Math.sqrt(Math.max(0,1-Z*Z-ut*ut))*rt[2]+Ht],at=_t(0,.5,-.01),Ut=s.muzzle==="short"?.9:1;o.add(F,_h(c(24),c(16),(Z,ut)=>1+.13*Math.sin(3*Math.atan2(ut,Z))*(Z*Z+ut*ut)),o.plain(r.nose),at[0],at[1]+.003,at[2],.0585*Ut,.0445*Ut,.042*Ut),o.dot(F,o.flat("#ffffff",.6),-.018*Ut,at[1]+.017,at[2]+.031,.014,.008,.005);let Ot=o.plain(x);Ta(o,F,[_t(0,.18,.002),_t(0,-.08,.002)],.007,Ot);for(let Z of[-1,1])yh(o,S,[_t(0,-.08,.002),_t(Z*.2,-.24,.002),_t(Z*.42,-.06,.002)],.007,Ot);{let Z=[],ut=[];for(let re=0;re<=5;re++)for(let Lt=0;Lt<=12;Lt++){let Bt=Lt/12*2-1,Xt=-.06-.116*(1-Bt*Bt),ce=-.06-.52*(1-Bt*Bt);if(Z.push(..._t(.39*Bt,Xt+(ce-Xt)*re/5,.005)),re&&Lt){let Ge=re*13+Lt,Le=Ge-1,en=Ge-13,un=en-1;ut.push(un,Le,en,en,Le,Ge)}}let ee=new we;ee.setAttribute("position",new $t(Z,3)),ee.setIndex(ut),ee.computeVertexNormals(),o.add(T,ee,o.plain("#7A2F43"));let qt=_t(0,-.6,0);o.oval(T,o.plain("#F38BA0"),qt[0],qt[1],qt[2],.037,.028,.014)}let Nt=o.oval(F,o.plain("#F38BA0"),0,H-rt[1]*.72,j+rt[2]*.62,.042,.022,.05);Nt.rotation.x=.45,Nt.visible=!1;for(let Z of[-1,1]){let ut=$(Z*P,R,null,-.003),Ht=new Re().setFromUnitVectors(yf,ut.n);o.dot(F,o.flat("#FF9DB2",.45),ut.p.x,ut.p.y,ut.p.z,.0567,.0333,.005).quaternion.copy(Ht),o.dot(w,o.flat("#FF8FA8",.42),ut.p.x+ut.n.x*.002,ut.p.y+ut.n.y*.002,ut.p.z+ut.n.z*.002,.058,.036,.005).quaternion.copy(Ht)}let Jt=o.group(F,0,0,0,"brow-sad");Jt.visible=!1;for(let Z of[-1,1]){let ut=[0,.5,1].map(Ht=>$(Z*(.517-.234*Ht),.294+.098*Ht,null,-.004).p.toArray());Ta(o,Jt,ut,.0095,lt)}let et=[];{let Z=[[1,0],[.94,.2],[.74,.45],[.46,.72],[.16,.94],[.01,1]],ut=.102,Ht=.19,jt=[[.92,-.6],[1.02,-.28],...Z];for(let ee of[-1,1]){let qt=$(ee*.52,.79,.1,0),re=o.group(F,qt.p.x,qt.p.y,qt.p.z),Lt=r.ear,Bt=o.add(re,new ei(jt.map(([Ge,Le])=>new dt(Ge*ut,Le*Ht)),22),o.std(Lt),0,0,0);Bt.scale.z=.68,o.oval(re,o.plain(l(Lt)),0,Ht*.4,ut*.68*.52,ut*.5,Ht*.32,ut*.1);let Xt=-ee*.3,ce=ee*.28;re.rotation.set(0,ce,Xt),re.userData.pid=ee<0?qn.earL:qn.earR,et.push({g:re,rx:0,ry:ce,rz:Xt,x:0,vx:0})}}let gt=La(Cf,Ts,[-.52,.2+Te,-.32],[.52,.8+Te,.62],Fa.mane,(Z,ut,Ht,jt,ee,qt,re)=>{re.copy(g.body).lerp(g.ruff,Me(Ht,-.05,.25))}),U=o.add(b,gt,o.skin);U.name="mane",U.userData.pid=qn.torso;let Et=n&&n.kind==="scarf"?n.p||{}:null,ot=[];if(Et){let Z=(Et.tri||[Et.c,Et.c,Et.c]).map(en=>new mt(en)),ut=51,Ht=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],jt=new I,ee=new I,qt=wh(Ht.length,ut*3,(en,un)=>{let[Mn,xn]=Ht[Math.round(en*Ht.length)%Ht.length],C=un*Math.PI*2,z=(xn?-.014:.011+.006*(1-Mn*Mn))-.1*Mn*se.hb;return bh(C,ee).addScaledVector(Ca(C,jt),z).addScaledVector(eo,Mn*se.hb).clone()},(en,un,Mn)=>Mn.copy(Z[Math.floor(un*ut+1e-6)%3]),!0,{loop:!0,hard:!0}),re=o.add(b,qt,o.cloth);re.name="band",re.userData.pid=qn.band;let Lt=.52,Bt=bh(Lt).addScaledVector(Ca(Lt),.034).addScaledVector(eo,-.012),Xt=vf(Lt),ce=Ca(Lt),Ge=o.add(b,o.sphere,o.std(Et.c||"#ffffff"),Bt.x,Bt.y,Bt.z,.052,.047,.04);Ge.quaternion.setFromRotationMatrix(new te().makeBasis(Xt,eo,ce)),Ge.userData.pid=qn.knot;let Le=[0,0,0,0,0];[[.25,.25,.085,qn.endA,.012],[-.32,.19,.078,qn.endB,0]].forEach(([en,un,Mn,xn,C],z)=>{let W=[],O=[],pt=Bt.clone().addScaledVector(eo,-.02).addScaledVector(ce,.012),Rt=new I(0,-1,0).addScaledVector(ce,.5).addScaledVector(Xt,en).normalize();for(let Zt=0;Zt<=14;Zt++){Zt&&(pt.addScaledVector(Rt,un/14),Rt.lerp(vn.set(0,-1,0).addScaledVector(Xt,en*.35),.3).normalize());for(let Dt=0;Dt<4;Dt++){let ze=Ts(pt.x,pt.y,pt.z)-(.03+C);Ji(Ts,pt.x,pt.y,pt.z,.008,Le),ze<0&&pt.addScaledVector(vn.set(Le[0],Le[1],Le[2]),-ze)}Ji(Ts,pt.x,pt.y,pt.z,.02,Le),W.push(pt.clone()),O.push(new I(Le[0],Le[1],Le[2]))}let zt=o.group(b,Bt.x,Bt.y,Bt.z,"scarf-end"+z),Gt=Zt=>hr.subVectors(W[Math.min(14,Zt+1)],W[Math.max(0,Zt-1)]).normalize(),Qt=Zt=>{let Dt=Gt(Zt).clone(),ze=new I().crossVectors(Dt,O[Zt]).normalize(),ue=new I().crossVectors(ze,Dt).normalize();return{t:Dt,w:ze,n:ue}},ne=W.map((Zt,Dt)=>Qt(Dt)),Vt=Zt=>Mn*(.6+.4*Me(Zt,0,.3))*.5,fe=wh(14,8,(Zt,Dt)=>{let ze=Math.round(Zt*14),ue=Math.round(Dt*8)%8,dn=ue>=4,li=dn?(7-ue)/3:ue/3,on=ne[ze];return W[ze].clone().sub(Bt).addScaledVector(on.w,(li*2-1)*Vt(Zt)).addScaledVector(on.n,(dn?-.006:.006)+.008*Math.sin(li*Math.PI)*(dn?0:1))},(Zt,Dt,ze)=>ze.copy(Z[[1,2,0][Math.floor(Zt*un/.04)%3]]),!0,{hard:!0}),be=o.add(zt,fe,o.cloth);be.userData.pid=xn;let Ae=o.plain(Et.tri?Et.tri[0]:jr(Et.c,"#2A1E2A",.3)),nn=ne[14];for(let Zt of[-.6,0,.6]){let Dt=W[14].clone().sub(Bt).addScaledVector(nn.w,Zt*Vt(1)),ze=Dt.clone().addScaledVector(nn.t,.034);Ta(o,zt,[Dt.toArray(),ze.toArray()],.008,Ae).userData.pid=xn}zt.userData.pid=xn,ot.push({g:zt,ax:0,az:0,vx:0,vz:0,len:un})})}let St=xf({kit:o,head:F,neckG:b,HR:tn,eyes:G,sheet:wh,ringPt:bh,ringOut:Ca,ringTan:vf,RU:eo,RING:se,maneSmooth:Ts},{head:e.head,face:e.face,neck:n&&n.kind!=="scarf"?n:null});if(St.hideEars)for(let Z of et)Z.g.visible=!1;let xt=o.group(v,...Ra,"tail");xt.userData.pid=qn.tail,xt.rotation.order="YXZ";let kt=La(Rf,Ih,[-.26,.38+Te,-.64],[.26,.92+Te,-.1],Fa.tail,(Z,ut,Ht,jt,ee,qt,re)=>re.copy(g.tail));kt.translate(-Ra[0],-Ra[1],-Ra[2]),o.add(xt,kt,o.paint).name="plume";let At=o.plain(jr(r.paws,p1,.36));$n.forEach((Z,ut)=>{if(_[ut].userData.pid=qn.torso,!Z.hind)for(let Ht of[-1,1]){let jt=[.62,.3,-.02,-.3].map(ee=>{let qt=Ht*.34,re=Math.sqrt(Math.max(0,1-qt*qt-ee*ee));return[Z.paw[0]+qt*Z.pawR[0],Z.paw[1]+ee*Z.pawR[1],Z.paw[2]+re*Z.pawR[2]+.0015]});Ta(o,_[ut],jt,.0048,At)}}),_1(h),x1(h,new Set([h,m,b,v,xt,F,S,T,w,Jt,..._,...G,...G.flatMap(Z=>Object.values(Z.userData.parts)),...et.map(Z=>Z.g),...ot.map(Z=>Z.g),...St.pivots]),new Set([Nt])),v1(F,tn);let D=new mt,A=La(Tf,wf,[-.46,-.03,-.54],[.46,.72+Te,.46],Fa.torso,(Z,ut,Ht,jt,ee,qt,re)=>{let Lt=1-Me(Math.abs(Z),.11,.2),Bt=ut-Te,Xt=Math.max(Me(-ee,.45,.85)*Me(Bt,.1,.17)*Lt,Me(qt,.45,.85)*(1-Me(Bt,.36,.52))*Me(Bt,.16,.22)*Lt);re.copy(g.body).lerp(g.chest,.9*Xt)},.0015),V=A.attributes.position.count,J=A.attributes.position.array,it=new Uint16Array(V*4),Q=new Float32Array(V*4),Pt=16,ft=new Float32Array(Pt),Mt=[0,0,0],Kt=[9,9,9,9];for(let Z=0;Z<V;Z++){let ut=J[Z*3],Ht=J[Z*3+1],jt=J[Z*3+2];ft.fill(0);let ee=so(ut,Ht,jt),qt=0;for(let Bt=0;Bt<4;Bt++)Kt[Bt]=ut>0!=$n[Bt].s>0&&Math.abs(ut)>.1?9:(Ah($n[Bt],ut,Ht,jt,Mt),Nn(Nn(Mt[0],Mt[1],.02),Mt[2],.03));if($n.forEach((Bt,Xt)=>{if(Kt[Xt]>8)return;Ah(Bt,ut,Ht,jt,Mt);let ce=Kt[Xt],Ge=1;for(let C=0;C<4;C++)C!==Xt&&(Ge*=Me(Kt[C]-ce,-.02,.02));let Le=Me(ee-ce,-.035,.03)*Ge,en=0;Bt.hn&&(en=1-Me(wi(ut-Bt.hn[0],Ht-Bt.hn[1],jt-Bt.hn[2],ur[0],ur[1],ur[2]),-.03,.05));let un=Me(Mt[0]-Mt[1],-.03,.03),Mn=Me(Mt[1]-Mt[2],-.02,.025),xn=2+Xt*3;ft[xn]=Le*(1-un),ft[xn+1]=Le*un*(1-Mn),ft[xn+2]=Le*un*Mn,qt+=ft[xn]+ft[xn+1]+ft[xn+2],Bt.hn&&(ft[12+Xt]=en*(1-Le),qt+=ft[12+Xt])}),qt>1){for(let Bt=2;Bt<Pt;Bt++)ft[Bt]/=qt;qt=1}let re=1-Me(jt,-.17,.06);ft[0]=(1-qt)*(1-re),ft[1]=(1-qt)*re;let Lt=0;for(let Bt=0;Bt<4;Bt++){let Xt=0;for(let ce=1;ce<Pt;ce++)ft[ce]>ft[Xt]&&(Xt=ce);it[Z*4+Bt]=Xt,Q[Z*4+Bt]=ft[Xt],Lt+=ft[Xt],ft[Xt]=-1}for(let Bt=0;Bt<4;Bt++)Q[Z*4+Bt]=Math.max(0,Q[Z*4+Bt])/Lt}A.setAttribute("skinIndex",new Ce(it,4)),A.setAttribute("skinWeight",new Ce(Q,4)),y1(A,qn.torso);let ht=[],vt=Z=>{let ut=new Pr;return ut.name=Z,h.add(ut),ht.push(ut),ut},Y=vt("b-chest"),yt=vt("b-pelvis"),nt=$n.map((Z,ut)=>({L:Z,upper:vt("b-up"+ut),lower:vt("b-low"+ut),paw:vt("b-paw"+ut),j0:Cn(Z.j0),j1:Cn(Z.j1),j2:Cn(Z.j2),dirU:Cn(Z.j1).sub(Cn(Z.j0)).normalize(),dirL:Cn(Z.j2).sub(Cn(Z.j1)).normalize(),pole:Cn(Z.pole),home:Cn(Z.j2)})),bt=[vt("b-hn2"),vt("b-hn3")];h.updateMatrixWorld(!0);let It=new Qo(ht),Wt=new er(A,o.skin);Wt.name="torso",Wt.castShadow=!0,Wt.receiveShadow=!1,Wt.frustumCulled=!1,h.add(Wt),Wt.bind(It,new te),ef(h,o.ink);let N=[];for(let Z=0;Z<V;Z++){let ut=J[Z*3],Ht=J[Z*3+1],jt=J[Z*3+2];jt<-.05&&so(ut,Ht,jt)<.015&&N.push(ut,Ht,jt)}let st=.1,X=Z=>{let ut=new Re().setFromAxisAngle(ts,-Z),Ht=new Re().setFromAxisAngle(ts,-(Z+st)),jt=ji.clone().sub(Zn).applyQuaternion(ut).add(Zn),ee=9;for(let qt=0;qt<N.length;qt+=3)vn.set(N[qt],N[qt+1],N[qt+2]).sub(ji).applyQuaternion(Ht).add(jt),vn.y<ee&&(ee=vn.y);return ee},tt=0,wt=1.2;for(let Z=0;Z<22;Z++){let ut=(tt+wt)/2;X(ut)>.012?tt=ut:wt=ut}let Tt=tt,Yt=.4,ve=Math.max(0,.012-X(Tt+Yt)),Be=$n.map(Z=>{if(!Z.hind)return[Z.s*.09,dr,Z.foot[2]-.005];let ut=new Re().setFromAxisAngle(ts,-Tt),Ht=new Re().setFromAxisAngle(ts,-(Tt+st)),jt=ji.clone().sub(Zn).applyQuaternion(ut).add(Zn),ee=Cn(Z.j0).sub(ji).applyQuaternion(Ht).add(jt);return[Z.s*(Math.abs(ee.x)+.155),dr,ee.z+.17]});return h.userData.height=.33+Te,h.userData.ink=o.ink,h.userData.flats=o.flats,h.userData.size={H:.33+Te,BW:Ai[0],BH:Ai[1],BL:Ai[2],HR:tn,headY:ci[1],headZ:ci[2],top:ci[1]+tn[1]+.2,fit:ci[1]-Te+tn[1]+.1},h.userData.rig3={head:F,eyes:G,ears:et,tongue:Nt,tongue0:Nt.position.clone(),mouthW:S,mouthO:T,blush:w,brow:Jt,chestG:m,pelvisG:v,neckG:b,pawG:_,tailG:xt,ends:ot,bChest:Y,bPelvis:yt,legRig:nt,hnBones:bt,skeleton:It,skin:Wt,sitC:Tt,sitP:st,sitFoot:Be,begA:Yt,begLift:ve,lieDrop:.13+Te,seed:f1(r.main)[0]%17/10,st:null},Ba(h,0,0,{sit:0}),h}function Na(i){let t=i.userData.rig3;t&&t.skeleton&&t.skeleton.dispose(),Yd(i)}var Th=[.105,.22,.47],lr=.58,T1=.33,A1=[0,.5,.56,.06],E1=[[.12,.045,.5],[-.12,.045,.5],[.26,.045,.07],[-.26,.045,.07]],We=new I,De=new I,Ia=new I,ai=new I,Yn=new I,no=new I,he=new I,Ti=new Re,ws=new Re,Pa=new Re,Da=new Re,io=new I,Mf=new I(...se.c),C1=new I(ci[0]-se.c[0],ci[1]-se.c[1],ci[2]-se.c[2]),R1=.5,Ye=(i,t,e)=>i+(t-i)*e;function I1(i){return{phi:0,v:0,dropF:0,dropH:0,legs:i.legRig.map(t=>({p:t.home.clone(),sw:null,cyc:-1,lift:0,pitch:0})),bounce:0,bounceV:0,lastBy:0,wagT:0}}function P1(i,t,e,n,s,r,o){let a=Math.max(1,Math.ceil(o/.012)),c=o/a;for(let h=0;h<a;h++)i[e]+=(-s*s*(i[t]-n)-2*r*s*i[e])*c,i[t]+=i[e]*c}function Ba(i,t,e,n={}){let s=i.userData.rig3;if(!s)return;let r=s.st||(s.st=I1(s)),o=!!n.calm,a=o?0:t;e=Qi(e||0,0,.1);let c=Ve(n.lie),h=Ve(n.sit)*(1-c),d=Ve(n.sleep),f=n.happy||0,u=Math.max(0,n.air||0),l=Me(u,.03,.14),p=Ve(n.crouch),x=Ve(n.land),g=(1-h)*(1-c),m=Ve(n.beg)*h,v=Ve(n.bow)*g*(1-l),b=Ve(n.headDrop)*(1-l),_=Ve(n.sad),F=Ve(n.wag),S=Ve(n.free),T=Ve(n.curl),w=Ve(n.pawUp),M=Ve(n.pawHigh),y=n.pawSide?1:0,E=Ve(n.scratch)*h,R=Ve(n.tailUp),P=Ve(n.tailBack),L=n.dx||0,k=n.dz||0,B=n.dth||0,$=Math.cos(B),G=Math.sin(B),K=e>0?L/e:0,ct=e>0?k/e:0,lt=e>0?B/e:0,Ft=Math.hypot(K,ct),rt=Ft+Math.abs(lt)*.2;r.v+=(Ft-r.v)*(1-Math.exp(-e*10));let H=g<.5||l>.5||S>.5,j=rt>.05&&!H,_t=Qi(rt/T1,1.5,3.6);j&&(r.phi+=_t*e);let at=0;for(let Y of r.legs)Y.sw&&at++;let Ut=Y=>{let yt=Y.x-L,nt=Y.z-k;Y.x=yt*$-nt*G,Y.z=yt*G+nt*$};r.legs.forEach((Y,yt)=>{let nt=s.legRig[yt].home;Y.sw?Ut(Y.sw.from):Ut(Y.p);let bt=r.phi+A1[yt],It=Math.floor(bt),Wt=bt-It;if(!Y.sw){let N=Math.hypot(Y.p.x-nt.x,Y.p.z-nt.z);(j?Wt>=lr&&Y.cyc!==It||N>.14:N>.02&&at===0)?(Y.sw={t:0,dur:j?Math.max(.1,(1-(Wt>=lr?Wt:lr))/_t):.15,from:Y.p.clone(),lift:j?.034+.04*Ve(r.v/.8):.026},Y.cyc=It,at++):(Y.pitch=j?.3*Me(Wt,lr-.1,lr):0,Y.lift=0)}if(Y.sw){let N=Y.sw;N.t+=e/N.dur;let st=Ve(N.t),X=st*st*(3-2*st),tt=0,wt=0;if(j){let Tt=lr/(2*_t);tt=(K+lt*nt.z)*Tt,wt=(ct-lt*nt.x)*Tt;let Yt=Math.hypot(tt,wt);Yt>.11&&(tt*=.11/Yt,wt*=.11/Yt)}Y.p.x=N.from.x+(nt.x+tt-N.from.x)*X,Y.p.z=N.from.z+(nt.z+wt-N.from.z)*X,Y.lift=N.lift*Math.pow(Math.sin(Math.PI*Math.pow(st,.85)),.9),Y.pitch=.55*(1-st)*Math.sin(Math.PI*Math.pow(st,.6))+.3*(1-Me(st,0,.25))-.2*Me(st,.5,.85)*(1-Me(st,.88,1)),N.t>=1&&(Y.sw=null,Y.lift=0,Y.pitch=0)}});let Ot=Me(r.v,.04,.35)*g*(1-l),Nt=r.phi*Math.PI*2,Jt=o?0:Math.sin(a*(d>.5?1.5:2.3)),et=s.sitC*h+s.begA*m,gt=(s.sitC+s.sitP)*h+s.begA*m,U=Math.cos(Nt-.44*Math.PI*2),Et=Ot*(.012+.014*(1+Math.cos(2*Nt-1.04*Math.PI))),ot=-s.lieDrop*c+u-.05*p-.05*Math.sin(Math.PI*x)+.003*Jt*(1-l)-Et+s.begLift*m-.17*v-.035*b*g;Ti.setFromAxisAngle(ts,-et-.04*p+.05*l+.46*v+.1*b*g).premultiply(Pa.setFromAxisAngle(Aa,.03*Ot*U)),ws.setFromAxisAngle(ts,-gt+.06*p-.08*l+.12*v).premultiply(Pa.setFromAxisAngle(Aa,-.075*Ot*U)),Yn.copy(Zn),Yn.x+=.006*Ot*Math.sin(Nt-.3),Yn.y+=ot,Yn.z+=-.012*h,no.copy(ji).sub(Zn).applyQuaternion(Ti).add(Yn);let St=0,xt=0;H||s.legRig.forEach((Y,yt)=>{let nt=r.legs[yt];if(nt.sw)return;let bt=!Y.L.hind,It=(Y.L.a+Y.L.b)*.985;bt?We.copy(Y.j0).sub(Zn).applyQuaternion(Ti).add(Yn):We.copy(Y.j0).sub(ji).applyQuaternion(ws).add(no);let Wt=(We.x-nt.p.x)**2+(We.z-nt.p.z)**2,N=We.y-(dr+Math.sqrt(Math.max(0,It*It-Wt)));bt?St=Math.max(St,N):xt=Math.max(xt,N)});let kt=1-Math.exp(-e*28);r.dropF+=(Math.min(.06,St)-r.dropF)*kt,r.dropH+=(Math.min(.06,xt)-r.dropH)*kt,Yn.y-=r.dropF,no.y-=r.dropH,s.bChest.quaternion.copy(Ti),s.bChest.position.copy(Yn).sub(he.copy(Zn).applyQuaternion(Ti)),s.bPelvis.quaternion.copy(ws),s.bPelvis.position.copy(no).sub(he.copy(ji).applyQuaternion(ws)),s.chestG.position.copy(s.bChest.position),s.chestG.quaternion.copy(Ti),s.pelvisG.position.copy(s.bPelvis.position),s.pelvisG.quaternion.copy(ws),s.legRig.forEach((Y,yt)=>{let nt=r.legs[yt],bt=Y.L,It=!bt.hind;It?We.copy(Y.j0).sub(Zn).applyQuaternion(Ti).add(Yn):We.copy(Y.j0).sub(ji).applyQuaternion(ws).add(no);let Wt=nt.pitch;if(De.set(nt.p.x,dr+nt.lift+Math.max(0,.1*Math.sin(nt.pitch)),nt.p.z),ai.copy(Y.pole),h>0){let st=s.sitFoot[yt];De.x=Ye(De.x,st[0],h),De.z=Ye(De.z,st[2],h),De.y=Ye(De.y,st[1],h)+.03*Math.sin(Math.PI*h),It||ai.lerp(he.set(bt.s*.6,.7,.2),h)}if(c>0){let st=E1[yt];De.x=Ye(De.x,st[0],c),De.z=Ye(De.z,st[2],c),De.y=Ye(De.y,st[1],c),It?ai.lerp(he.set(bt.s*.3,.9,.3),c):ai.lerp(he.set(bt.s*.9,.35,0),c)}if(It&&m>0&&(he.set(bt.s*Th[0],Th[1]+Te,Th[2]).sub(Zn).applyQuaternion(Ti).add(Yn),he.y+=.03*Math.sin(a*9+(bt.s>0?0:Math.PI))*Qi(n.paw||0,0,3),De.lerp(he,m),Wt=Ye(Wt,1.05,m),ai.lerp(he.set(bt.s*.55,-.5,.65),m)),It&&v>0&&(De.z+=.15*v,De.x+=bt.s*.02*v),S>0){let st=T*Ve(n.paw)*Math.sin(a*7+(bt.s>0?0:Math.PI)+(It?0:1.3));It?he.set(We.x+bt.s*.03*T,We.y-Ye(.33,.2,T)+.03*st,We.z+Ye(.07,.14,T)+.025*st):he.set(We.x+bt.s*.09*T,We.y-Ye(.35,.21,T)+.015*st,We.z+Ye(-.06,.1,T)+.01*st),De.lerp(he,S),Wt=Ye(Wt,Ye(.3,.95,T),S),It?ai.lerp(he.set(bt.s*.2,-.2,1),S):ai.lerp(he.set(bt.s*.3,.1,-1),S)}let N=1;if(!It&&bt.s>0&&E>0){let st=o?0:Math.sin(a*30);N=1+.5*E,he.set(.5,.5+.05*st,.08+.03*Math.cos(a*30)),De.lerp(he,E),Wt=Ye(Wt,-.5,E),ai.lerp(he.set(.6,-.3,-.6),E)}if(l>0&&(he.copy(We),he.y-=It?.25:.24,he.z+=It?.11:-.12,De.lerp(he,l),Wt=Ye(Wt,It?.5:.65,l)),It&&yt===y&&w>0&&(he.set(We.x+bt.s*Ye(.07,.2,M),We.y+Ye(-.02,.25,M),We.z+Ye(.33,.14,M)),De.lerp(he,w),Wt=Ye(Wt,Ye(.15,-1.1,M),w),ai.lerp(he.set(bt.s*.5,-.8,.3),w)),he.copy(De),bf(We,De,bt.a*N,bt.b*N,ai,Ia),nt.err=he.distanceTo(De),Y.upper.scale.setScalar(N),Y.lower.scale.setScalar(N),Y.paw.scale.setScalar(N),Y.upper.quaternion.setFromUnitVectors(Y.dirU,he.subVectors(Ia,We).normalize()),Y.upper.position.copy(We).sub(he.copy(Y.j0).multiplyScalar(N).applyQuaternion(Y.upper.quaternion)),!It){let st=s.hnBones[yt-2],X=1+.36*h;st.quaternion.copy(ws).slerp(Y.upper.quaternion,.35),st.scale.setScalar(X),st.position.copy(We).sub(he.copy(Y.j0).multiplyScalar(X).applyQuaternion(st.quaternion)),st.position.x+=bt.s*.07*h}Y.lower.quaternion.setFromUnitVectors(Y.dirL,he.subVectors(De,Ia).normalize()),Y.lower.position.copy(Ia).sub(he.copy(Y.j1).multiplyScalar(N).applyQuaternion(Y.lower.quaternion)),Y.paw.quaternion.setFromAxisAngle(ts,Wt),!It&&h>0&&Y.paw.quaternion.premultiply(Pa.setFromAxisAngle(Aa,bt.s*.32*h)),Y.paw.position.copy(De).sub(he.copy(Y.j2).multiplyScalar(N).applyQuaternion(Y.paw.quaternion)),s.pawG[yt].position.copy(Y.paw.position),s.pawG[yt].quaternion.copy(Y.paw.quaternion),s.pawG[yt].scale.setScalar(N)});let At=ot-r.dropF,D=e>0?Qi((At-r.lastBy)/e,-3,3):0;r.lastBy=At,P1(r,"bounce","bounceV",o?0:-D*.05,16,.32,e);let A=s.head,V=.13*d;Da.setFromAxisAngle(ts,-R1*et-.04*p+.05*l+.2*v+.3*b).premultiply(Pa.setFromAxisAngle(Aa,.03*Ot*U)),io.copy(Mf).sub(Zn).applyQuaternion(Ti).add(Yn),io.y-=.07*d+.07*b,io.z+=.02*d+.03*b,s.neckG.quaternion.copy(Da),s.neckG.position.copy(io).sub(he.copy(Mf).applyQuaternion(Da)),he.copy(C1).applyQuaternion(Da).add(io);let J=Ve(n.chew),it=Math.sin(a*19);A.position.set(he.x*.5,he.y-(V-.07*d)+.004*Jt-.15*b+.008*J*it,he.z+.03*d+.07*b),n.headOff&&(A.position.x+=n.headOff[0],A.position.y+=n.headOff[1],A.position.z+=n.headOff[2]),A.rotation.set((n.pitch||0)+.028*Ot*Math.sin(Nt*2+.6)+.1*d+.05*p-.06*l+.62*b+.1*_+.03*J*it+(Ot>.1?0:.012*Math.sin(a*1.65)),n.yaw||0,(n.roll||0)+(Ot>.1||d>.1?0:.03*Math.sin(a*1.34)));let Q=f>.3||F>.3,Pt=Q?7.4:Ot>.5?6:3.4;r.wagT+=e*Pt*(o?0:1);let ft=Math.sin(r.wagT)*(Q?1:.55)*(1-.9*d)*(1-.7*_),Mt=R*(1-h);s.tailG.rotation.set(gt*.8+.25*c-.2*l+r.bounce*1.2-.35*_-.12*v-.32*Mt-1.25*P,(ft*.3*(1-R)+.5*h)*(1-.6*Mt),(ft*.3*(1-R)-(.95-.22*R)*h-.3*c)*(1-.6*Mt)*(1-.5*P)+(o?0:.06*R*Math.sin(a*40))),s.tailG.scale.setScalar(1+.22*R),s.ears.forEach((Y,yt)=>{let nt=yt?1:-1,bt=n.ear?Math.sin(n.ear*Math.PI*5)*.24*(1-n.ear):0;Y.g.rotation.set(Y.rx-r.bounce*2.2-.22*_,Y.ry,Y.rz+(yt===0?bt:0)-nt*(f>.5?.07:0)-nt*.3*_+nt*.02*Math.sin(a*1.1+yt))}),s.ends.forEach((Y,yt)=>{let nt=Qi(r.bounce*3.2+Ot*.05*Math.sin(Nt*2+yt)+.5*l,-.03,.9);Y.g.rotation.set(-nt*.8,0,nt*.5+Ot*.04*Math.sin(Nt+yt*1.3))});let Kt=o?0:Math.max(0,1-Math.abs((a+s.seed)%4.3-3.6)/.11),ht=d>.5||n.eyes==="closed"?"closed":f>.5||n.eyes==="happy"||n.eyes==="smile"?"happy":"open",vt=d>.5?!1:J>.5?it>.1:(n.mouth||0)>.5||ht==="happy"&&(f>.5||n.eyes==="happy");for(let Y of s.eyes){let yt=Y.userData.parts;yt.open.visible=ht==="open",yt.happy.visible=ht==="happy",yt.closed.visible=ht==="closed",yt.open.scale.y=1-.92*Kt}if(s.mouthW.visible=!vt,s.mouthO.visible=vt,s.blush.visible=ht==="happy",s.brow&&(s.brow.visible=_>.5&&ht==="open"),s.tongue){let Y=Ve(n.lick),yt=s.tongue,nt=s.tongue0;if(yt.visible=Y>0&&Y<1?!0:(!!n.pant&&ht!=="closed"||!!n.tongue)&&!vt,Y>0&&Y<1){let bt=Math.pow(Math.sin(Math.PI*Y),.6),It=Math.sin((Y-.5)*Math.PI*1.15);yt.position.set(nt.x+.055*It*bt,nt.y+.042*bt,nt.z+.03*bt),yt.rotation.set(.45-.85*bt,0,-.7*It*bt)}else yt.position.copy(nt),yt.rotation.set(.45,0,0)}}function Dh(i,t,e){let n=As[1]-(.13+Te)*t,s=Math.sin(i),r=Math.cos(i),o=(1-r)/2,a=n+(.06*s*s+.075*o*o)*t;return e.x=n*s,e.y=a-n*r,e.head[0]=.06*s*t,e.head[1]=-.5*o*t,e.head[2]=.2*o*t,e}var D1={torsoPuff:Tf,torsoSmooth:wf,manePuff:Cf,maneSmooth:Ts,tailPuff:Rf,tailSmooth:Ih,sdfMesh:La,collarD:Af,plugD:Ef,coreD:so,LEGS:$n,RING:se,CELL:Fa};var Df=i=>!!i&&i.breedId==="pomeranian",za={bsit:1,bup:1,bdown:1},If={sit:1,down:1,sleep:1,side:1,beg:1,cheer:1,lean:1},Pf=.5,Oa=.62,F1=.6,L1={sit:1.1,paw:1.6,down:1.5,spin:1,bigjump:.9,high:1.6,roll:1.3,bow:1.4,dance:1.8,bang:2.2,stretch:1.6,punch:1.5},U1=-(Math.PI-.28),N1=-1.66;function Ff(i,t,e){let n={g:new tr,m:null,S:1,u:2.5,v:2.5,yaw:0,want:0,move:null,pose:null,sit:1,lie:0,sleep:0,beg:0,bow:0,drop:0,sad:0,jump:-1,jumpDur:.62,jumpH:1,land:0,spin:0,spinning:!1,lookAt:0,pitch:0,roll:0,ear:0,earAt:5,bedY:0,mv:[0,0,0],tilt:-1,lean:0,leanTo:0,req:null,air:0,gest:null,gestT:0,trick:null,trickT:0,eatT:0,ball:null,shake:0,faceCam:0,first:!0,tint:null,wasBusy:!1,wasHappy:!1,rollA:0,free:0,curl:0,pawUp:0,pawHigh:0,scr:0,tailUp:0,tailBack:0,side:0,ro:{x:0,y:0,head:[0,0,0]}};i.add(n.g);let s=new I,r=new I;n.mount=(u,l)=>{n.m&&(Na(n.m),n.g.remove(n.m),n.m=null),n.g.overrideMaterial=Yr();let p=n.m=Ph(u,l),x=p.userData.size;n.S=oi/(x.fit||x.headY+x.HR[1]+.1),p.scale.setScalar(n.S),n.g.add(p),n.light()},n.light=()=>{if(!n.m)return;let u=$i.day;Rh(n.m,Ch(new mt(u.hemi[0]),new mt(u.hemi[1]),u.hemi[2],new mt(u.sun[0]),u.sun[1],u.fill)),Eh(n.m,t.tint())};function o(u,l){let p=t.n;for(let x=0;x<2;x++){for(let g of t.obstacles){let m=g.r+Pf,v=u-g.u,b=l-g.v,_=Math.hypot(v,b);if(!(_>=m)){if(_<.35){let F=g.id==="bowl",S=F?g.u-e.cam.position.x:p/2-g.u,T=F?g.v-e.cam.position.z:p/2-g.v,w=Math.hypot(S,T)||1,M=F?1:1-_/.35;v=de(v/(_||1),S/w,M),b=de(b/(_||1),T/w,M),_=Math.hypot(v,b)||1}u=g.u+v/_*m,l=g.v+b/_*m}}u=Ie(u,Oa,p-Oa),l=Ie(l,Oa,p-Oa)}return[u,l]}function a(u,l){for(let p of t.obstacles){let x=p.r+Pf,g=u-p.u,m=l-p.v,v=Math.hypot(g,m);v<x&&v>.001&&(u=p.u+g/v*x,l=p.v+m/v*x)}return[u,l]}n.moveTo=(u,l,p)=>{let x=n.req&&Math.hypot(u-n.req[0],l-n.req[1])<.05;if(n.req=[u,l],x&&!n.first&&!(p>0))return;let[g,m]=o(u,l),v=Math.hypot(g-n.u,m-n.v);if(n.first||!(p>0)){n.first=!1,n.move=null,v>.02&&(n.u=g,n.v=m,n.m&&n.m.userData.rig3&&(n.m.userData.rig3.st=null));return}if(v<.02){n.move=null;return}let b=p/1e3,_=Math.abs(Yi(Math.atan2(g-n.u,m-n.v),n.yaw)),F=v<.3,S=F?0:Math.min(b*.35,_/7+(n.sit>.5||n.lie>.5?.18:0));n.move={fu:n.u,fv:n.v,tu:g,tv:m,t:0,dur:b,wait:S,small:F,turn:_}},n.event=(u,l)=>{u==="jump"?(c(.62,1),!n.move&&!za[n.pose]&&(n.faceCam=1)):u==="tilt"?(n.tilt=0,!n.move&&!za[n.pose]&&(n.faceCam=1)):u==="pounce"?c(.42,.45):u==="spin"?(c(1,.7),n.spinning=!0):u==="trick"?(n.trick=l,n.trickT=0,l==="bigjump"?c(.9,1.9):l==="spin"?(c(1,.7),n.spinning=!0):l==="high"&&c(.5,.5,.25),n.faceCam=1):u==="trickEnd"?n.trick===l&&(n.trick=null):u==="face"&&n.lie<.5&&(n.faceCam=1)};function c(u,l,p){n.jump=-(p||0)/u-1e-6,p||(n.jump=0),n.jumpDur=u,n.jumpH=l,n.jumpWait=p||0}n.setLean=u=>{n.leanTo=u==null?0:Ie(u,-1,1)};function h(u){let p=new Nr(.19,3),x=p.attributes.position,g=new Float32Array(x.count*3),m=new mt,v=new Nr(1,0),b=v.attributes.position,_=u?"#F497B0":"#FFFFFF",F=u?"#B5577A":"#2E2A33";for(let T=0;T<x.count;T++){s.fromBufferAttribute(x,T).normalize();let w=0;for(let M=0;M<b.count;M++){let y=s.dot(r.fromBufferAttribute(b,M).normalize());y>w&&(w=y)}m.set(u?Math.sin(s.y*16+s.x*5)>.55?F:_:w>.935?F:_),g[T*3]=m.r,g[T*3+1]=m.g,g[T*3+2]=m.b}v.dispose(),p.setAttribute("color",new Ce(g,3));let S=new Ee(p,new Wi({vertexColors:!0,roughness:.6}));return S.castShadow=!0,S.receiveShadow=!1,S}n.toy=(u,l,p,x)=>{let g=t.n;if(u==="add"){n.ball&&n.toy("remove");let m=h(!!x),v=e.yawFrom(n.u,n.v),b=Ie(n.u+Math.sin(v)*1.1,.3,g-.3),_=Ie(n.v+Math.cos(v)*1.1,.3,g-.3);i.add(m),m.position.set(b,2.4,_),n.ball={m,fx:b,fz:_,tx:b,tz:_,fy:2.4,t:0,dur:.55,out:-1,roll:0}}else if(u==="to"&&n.ball){let m=n.ball,v=e.yawFrom(l,p);m.fx=m.m.position.x,m.fz=m.m.position.z,m.fy=m.m.position.y,m.tx=Ie(l+Math.sin(v)*.66,.3,g-.3),m.tz=Ie(p+Math.cos(v)*.66,.3,g-.3),m.t=0,m.dur=.8}else u==="remove"&&n.ball&&n.ball.out<0&&(n.ball.out=0)};function d(u){let l=n.ball;if(!l)return!1;if(l.out>=0)return l.out+=u/.3,l.m.scale.setScalar(Math.max(.001,1-l.out)),l.out>=1&&(i.remove(l.m),l.m.geometry.dispose(),l.m.material.dispose(),n.ball=null),!0;if(l.t>=l.dur)return!1;l.t=Math.min(l.dur,l.t+u);let p=l.t/l.dur,x=1-Math.pow(1-p,2.4),g=de(l.fx,l.tx,x),m=de(l.fz,l.tz,x),v=Math.abs(Math.sin(p*Math.PI*2.5))*.75*(1-p)*(1-p),b=Math.hypot(g-l.m.position.x,m-l.m.position.z);return l.m.position.set(g,.19+de(Math.max(0,l.fy-.19),0,Math.min(1,p*3))+v,m),b>1e-4&&Math.hypot(l.tx-l.fx,l.tz-l.fz)>.001&&l.m.rotateOnWorldAxis(s.set(l.tz-l.fz,0,-(l.tx-l.fx)).normalize(),b/.19),!0}n.update=(u,l,p,x)=>{let g=n.m;if(!g)return!1;let m=n.S,v=t.n,b=p.pose||"sit",_=!1,F=!1,S=n.u,T=n.v,w=n.yaw,M=!1;if(b!==n.pose){let Lt=n.pose;n.pose=b,M=!0,za[b]?n.want=-Math.PI/2:If[b]&&(!Lt||!If[Lt])&&(n.faceCam=b==="sleep"?2:1)}n.gest!==(p.gest||null)&&(n.gest=p.gest||null,n.gestT=0,n.gest==="ear"&&(n.ear=.001)),n.gest&&(n.gestT+=u),n.trick&&(n.trickT+=u,n.trickT>(L1[n.trick]||1.5)+.4&&(n.trick=null));let y=n.move;if(y){y.t+=u;let Lt=bi((y.t-y.wait)/Math.max(.05,y.dur-y.wait)),Bt=de(Lt,ma(Lt),.65),Xt=a(de(y.fu,y.tu,Bt),de(y.fv,y.tv,Bt));n.u=Xt[0],n.v=Xt[1];let ce=y.tu-n.u,Ge=y.tv-n.v;!y.small&&Math.hypot(ce,Ge)>.1&&(n.want=Math.atan2(ce,Ge)),y.t>=y.dur&&(n.u=y.tu,n.v=y.tv,n.move=null),F=!y.small,_=!0}let E=t.obstacles[0],R=p.expr==="eat"&&E&&Math.hypot(n.u-E.u,n.v-E.v)<1.4,P=e.yawFrom(n.u,n.v),L=p.expr==="happy";L&&!n.wasHappy&&!p.busy&&(n.faceCam=n.faceCam||1),n.move||(R?n.want=Math.atan2(E.u-n.u,E.v-n.v):n.ball&&(b==="bow"||b==="stand")&&p.busy?n.want=Math.atan2(n.ball.tx-n.u,n.ball.tz-n.v):!za[b]&&(n.sleep<.5||n.faceCam===2)&&(p.busy&&!n.faceCam&&(!n.wasBusy||y||M||Math.abs(Yi(P,n.want))>.9)&&(n.faceCam=1),n.faceCam&&(n.want=P+(n.faceCam===2?Math.sin(l*7.3)>0?.5:-.5:0))),n.faceCam=0),n.wasBusy=!!p.busy,n.wasHappy=L;let k=Yi(n.want,n.yaw),B=!y||y.small,$=B&&Math.abs(k)>F1,G=B?3.8*($?1-.85*Math.max(n.sit,n.lie):1):Math.max(4.2,y.turn/Math.max(.12,y.wait)*1.25);n.yaw+=x?k:Ie(k*8,-G,G)*u,Math.abs(k)>.01&&(_=!0);{let Lt=n.u-S,Bt=n.v-T,Xt=Math.cos(n.yaw),ce=Math.sin(n.yaw);n.mv[0]=(Lt*Xt-Bt*ce)/m,n.mv[1]=(Lt*ce+Bt*Xt)/m,n.mv[2]=n.yaw-w}let K=0,ct=0,lt=0,Ft=0,rt=0,H=null,j=0,_t=p.expr==="happy"?1:0,at=p.wag?1:0,Ut=p.expr==="eat"?1:0,Ot=p.expr==="sad"?1:0,Nt=0,Jt=null,et=0,gt=0,U=0,Et=0,ot=!0,St=0,xt=null,kt=0,At=0,D=0,A=0,V=0,J=0,it=0,Q=0,Pt=0,ft=0,Mt=0,Kt=0,ht=0;switch(b){case"sit":case"lean":K=1;break;case"down":ct=1;break;case"bdown":ct=1,ot=!1;break;case"sleep":ct=1,Et=1;break;case"side":ct=1,St=U1,kt=1,At=1,j=1,it=1,_t=1,at=1,H=.4,ot=!1;break;case"beg":K=1,lt=1,j=1;break;case"cheer":K=1,lt=1,j=2,_t=1;break;case"bow":Ft=1,at=1;break;case"bsit":K=1,ot=!1;break;case"bup":K=1,ot=!1,H=-.4;break}(p.sleeping||p.expr==="sleep")&&(Et=ct?1:Et),R?(n.eatT+=u,K=0,lt=0,rt=n.eatT%1.8<.95?1:0,_=!0):n.eatT=0;let vt=n.gest,Y=n.gestT,yt=Lt=>Math.sin(Math.PI*bi(Y/Lt));if(vt==="look")U=Math.sin(Y/1.8*Math.PI*2)*.6,ot=!1;else if(vt==="yawn"){let Lt=yt(1.6);Nt=Lt>.35?1:0,Jt=Lt>.5?"closed":null,H=-.3*Lt}else if(vt==="shake")n.shake=yt(.8),Jt=n.shake>.3?"closed":null;else if(vt==="scratch"){let Lt=yt(1.7);V=Lt>.1?1:0,gt=-.32*Lt,ht=.12*Lt,U=.1*Lt+.02*Math.sin(Y*30)*Lt,Jt=Lt>.3?"smile":null,Pt=.06*Lt,ot=!1}else if(vt==="tailup")J=1;else if(vt==="pant")et=1,at=1;else if(vt==="lick")Mt=bi(Y/.9);else if(vt==="stretch"){let Lt=yt(1.9);Ft=Lt>.25?1:0,Jt=Lt>.45?"closed":null}else vt==="sniff"?(rt=yt(1.6)>.2?.9:0,U=.1*Math.sin(Y*8),ot=!1):vt==="lookup"&&(H=-.45*yt(1.3),ot=!1);vt!=="shake"&&(n.shake=0);let nt=n.trick,bt=n.trickT;if(nt){let Lt=(Xt,ce)=>ma(bi((bt-Xt)/(ce-Xt))),Bt=(Xt,ce,Ge,Le)=>Lt(Xt,ce)*(1-Lt(Ge,Le));if(_t=1,St=0,kt=0,it=0,nt==="sit")K=1,ct=0,bt>=.3&&bt-u<.3&&(n.land=1);else if(nt==="paw")K=1,ct=0,D=Bt(.05,.32,1.2,1.5);else if(nt==="punch")K=1,ct=0,D=bt<1.4?Math.abs(Math.sin(bt/.35*Math.PI/2)):0,A=.4;else if(nt==="down")ct=1,K=0;else if(nt==="high")K=1,ct=0,D=Bt(.05,.38,1.12,1.45),A=1;else if(nt==="roll"){let Xt=Lt(.14,1.16),ce=Math.sin(Math.PI*Xt);ct=1,K=0,xt=-2*Math.PI*Xt,kt=At=ce>.2?1:0,Q=.3*ce,j=1,at=1}else if(nt==="bow")Ft=1,K=0,ct=0,rt=.5*Bt(.3,.5,.9,1.1);else if(nt==="stretch")Ft=1,K=0,ct=0,Jt="closed";else if(nt==="dance"){let Xt=Lt(0,.18)*(1-Lt(1.44,1.62)),ce=Math.sin(bt/.72*Math.PI*2);K=1,ct=0,lt=1,j=2.6,Pt=-.175*ce*Xt,ft=.05*Math.abs(ce)*Xt,gt=.09*ce*Xt,U=-.2*ce*Xt}else if(nt==="bang"){let Xt=Math.pow(bi((bt-.33)/.42),2.4)*(1-Lt(1.62,2.08));Pt=.14*Math.sin(Math.PI*bi(bt/.4))*(1-bi((bt-.3)/.12)),xt=N1*Xt,ct=Xt>.1?1:0,K=ct?0:1,kt=Xt>.25?1:0,At=0,Xt>.5&&(Et=1,_t=0,Jt="closed",Kt=1),bt>=.75&&bt-u<.75&&(n.land=1)}else(nt==="bigjump"||nt==="spin")&&(K=0,ct=0);_=!0}let It=n.jump>=0||n.jumpWait>0;(F||It&&!nt)&&(K=0,ct=0,lt=0,Ft=It?0:Ft),Math.abs(k)>.3&&!F&&nt!=="roll"&&nt!=="bang"&&((n.sit<.5||$)&&(K=0),(n.lie<.5||$)&&(ct=0),lt=0),xt==null&&St!==0&&!(ct===1&&n.lie>.55)&&(St=0,kt=0,At=0,it=0);let N=xt==null&&St===0&&Math.abs(n.rollA)>.35;N&&(ct=1,K=0,lt=0,Ft=0);let st=x?1:ri(u,5),X=x?1:ri(u,7),tt=n.sit+n.lie+n.beg+n.bow+n.drop;n.sit=de(n.sit,K,st),n.lie=de(n.lie,ct,X),n.sleep=de(n.sleep,Et,X),n.beg=de(n.beg,lt,X),n.bow=de(n.bow,Ft,X),n.drop=de(n.drop,rt,X),n.sad=de(n.sad,Ot,st),Math.abs(n.sit+n.lie+n.beg+n.bow+n.drop-tt)>2e-4&&(_=!0);{let Lt=x?1:ri(u,12),Bt=n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side;xt!=null?n.rollA=xt:(Math.abs(n.rollA)>Math.PI&&(n.rollA-=Math.sign(n.rollA)*Math.PI*2),n.rollA=de(n.rollA,St,x?1:ri(u,St?5:8)),Math.abs(n.rollA-St)<.002&&(n.rollA=St)),n.free=de(n.free,kt,X),n.curl=de(n.curl,At,X),n.pawUp=de(n.pawUp,D,Lt),n.pawHigh=de(n.pawHigh,A,Lt),n.scr=de(n.scr,V,Lt),n.tailUp=de(n.tailUp,J,X),n.tailBack=de(n.tailBack,it,X),n.side=de(n.side,Q,Lt),(Math.abs(n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side-Bt)>2e-4||V||Pt||ft||Mt>0&&Mt<1)&&(_=!0)}let wt=t.bed,Tt=Math.hypot(n.u-wt.u,n.v-wt.v)<.7,Yt=n.bedY;n.bedY=de(n.bedY,Tt?.17:0,X),Math.abs(n.bedY-Yt)>1e-4&&(_=!0);let ve=0,Be=0,Z=0;if(n.jumpWait>0)n.jumpWait-=u,n.jumpWait<=0&&(n.jumpWait=0,n.jump=0),_=!0;else if(n.jump>=0){n.jump+=u/n.jumpDur;let Lt=n.jump;Lt>=1?(n.jump=-1,n.land=1,n.spinning=!1):(ve=(Lt<.2?0:2*((Lt-.2)/.8)*(1-(Lt-.2)/.8))*n.jumpH,Be=x?0:Lt<.2?Math.sin(Lt/.2*Math.PI/2):Math.max(0,1-(Lt-.2)*7),n.spinning&&(Z=Math.PI*2*ma(bi((Lt-.15)/.75)))),_=!0}n.land>0&&(n.land=Math.max(0,n.land-u/.3),_=!0),N&&(ve=0,Be=0);let ut=Yi(e.yawFrom(n.u,n.v),n.yaw),Ht=!F&&n.lie<.5&&ot&&n.drop<.3,jt=x?1:ri(u,5);n.lookAt=de(n.lookAt,Ht&&Math.abs(ut)<2?Ie(ut,-.7,.7):0,jt);let ee=e.elevFrom(n.u,oi*.8+n.bedY,n.v);n.pitch=de(n.pitch,(H??(Ht&&Math.abs(ut)<1.6?-Ie(ee*.6,-.1,.34):0))+ht,jt),n.tilt>=0&&(n.tilt+=u,n.tilt>=1?n.tilt=-1:(gt+=.3*Math.sin(Math.PI*n.tilt)*(Math.sin(l*3.1)>=0,1),_=!0)),n.lean=de(n.lean,n.leanTo,jt),l>n.earAt&&!x&&!vt&&(n.ear=.001,n.earAt=l+4+Math.random()*6),n.ear>0&&(n.ear+=u/.7,n.ear>=1&&(n.ear=0),_=!0);let qt=n.shake?Math.sin(l*46)*.06*n.shake:0;n.shake&&(_=!0);let re=Dh(n.rollA,n.lie,n.ro);return n.g.position.set(n.u,0,n.v),n.g.rotation.y=n.yaw+Z+qt,g.position.set((re.x+n.side)*m,n.bedY+(re.y+ft)*m,0),g.rotation.set(0,0,n.rollA+Pt+qt*.8),g.scale.setScalar(m),Ba(g,l,u,{sit:n.sit,lie:n.lie,sleep:n.sleep,happy:_t,yaw:n.lookAt+U+.32*n.lean,pitch:n.pitch,roll:gt+.1*n.lean,ear:n.ear,calm:x,dx:n.mv[0],dz:n.mv[1],dth:n.mv[2],air:ve/m,crouch:Be,land:x?0:n.land,beg:n.beg,paw:j,bow:n.bow,headDrop:n.drop,chew:Ut,mouth:Nt,eyes:Jt,wag:at,sad:n.sad,pant:et,free:n.free,curl:n.curl,pawUp:n.pawUp,pawHigh:n.pawHigh,scratch:n.scr,tailUp:n.tailUp,tailBack:n.tailBack,lick:Mt,tongue:Kt,headOff:re.head}),d(u)&&(_=!0),(_t||at||Ut||j&&n.beg>.3)&&(_=!0),n.air=ve,_};let f=new Re;return n.points=u=>{u.feet.set(n.u,n.bedY,n.v),u.mid&&u.mid.set(n.u,oi*.5+n.bedY,n.v);let l=n.m&&n.m.userData.rig3;return l?(l.head.updateWorldMatrix(!0,!1),l.head.getWorldPosition(u.head),l.head.getWorldQuaternion(f),u.mouth.set(0,-.14,.42).multiplyScalar(n.S).applyQuaternion(f).add(u.head),u.top.copy(u.head),u.top.y+=.36*n.S,u):(u.head.set(n.u,oi*.7,n.v),u.mouth.copy(u.head),u.top.set(n.u,oi,n.v),u)},n.petScene=n.g,n.dispose=()=>{n.m&&(Na(n.m),n.g.remove(n.m),n.m=null),n.ball&&(i.remove(n.ball.m),n.ball.m.geometry.dispose(),n.ball.m.material.dispose(),n.ball=null),i.remove(n.g)},n}var Lh=Fh;var Lf="r4";function B1(i){let t=i.canvas,e=new Ko({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.outputColorSpace=He,e.shadowMap.enabled=!0,e.shadowMap.type=Gl,e.toneMapping=Hl,e.toneMappingExposure=1,e.setClearColor(0,0);let n=Math.min(8,e.capabilities.getMaxAnisotropy()),s=new tr,r=Ld(s,n),o=Bd(r),a=Ff(s,r,o),c=new Vn(4,4,{samples:0,minFilter:wn,magFilter:wn,generateMipmaps:!1}),h=new dt,d=new I,f=Math.tan(Wr*qi/2),u={feet:new I,mid:new I,head:new I,mouth:new I,top:new I},l=()=>({x:0,y:0,z:0}),p={feet:l(),mid:l(),head:l(),mouth:l(),top:l(),ppu:1,active:!1},x={u:0,v:0,y:0},g=0,m=!0,v=!1,b=!1,_=1,F=1,S=!0,T={version:Lf,lost:!1},w=R=>{R.preventDefault(),T.lost=!0,i.onLost&&i.onLost()};t.addEventListener("webglcontextlost",w);function M(){if(!a.m)return;let R=o.cam;e.getDrawingBufferSize(h),(c.width!==h.x||c.height!==h.y)&&c.setSize(h.x,h.y),d.set(a.u,oi*.5+a.bedY+(a.air||0),a.v);let P=R.position.distanceTo(d),L=-d.applyMatrix4(R.matrixWorldInverse).z;Lh.setPetView(a.m,c.texture,h.x,h.y,h.y/(2*f*P),.9,L-1.3,L+1.3),R.layers.set(Lh.PET_ID_LAYER),e.setRenderTarget(c),e.setClearColor(0,1),e.render(a.petScene,R),e.setClearColor(0,0),e.setRenderTarget(null),R.layers.set(0)}function y(){e.setPixelRatio(Ie(Math.min(_,2)*F,.5,2)),e.setSize(o.W,o.H,!1)}function E(){v||!b||T.lost||(M(),e.render(s,o.cam))}return T.resize=(R,P,L)=>{o.resize(Math.round(R),Math.round(P)),_=L>0?L:1,y()},T.setQuality=(R,P)=>{F=Ie(R||1,.5,1),y(),P!=null&&!!P!==S&&(S=!!P,r.lights.sun.castShadow=S,e.shadowMap.needsUpdate=!0,r.dirty=!0),E()},T.setRoom=R=>{let P=r.n,L=!r.room;r.set(R),a.light(),(L||r.n!==P)&&(m=!0)},T.setTod=R=>{r.setTod(R),a.light()},T.setBowl=R=>r.setBowl(R),T.setPhoto=R=>r.setPhoto(R),T.setPet=(R,P)=>{a.mount(R,P),r.dirty=!0},T.moveTo=(R,P,L)=>a.moveTo(R,P,L),T.event=(R,P)=>a.event(R,P),T.toy=(R,P,L,k)=>a.toy(R,P,L,k),T.setLean=R=>a.setLean(R),T.orbit=(R,P)=>o.orbit(R,P),T.turn=R=>o.turn(R),T.setZoom=R=>{o.z=Ie(+R||0,0,1)},T.setView=(R,P)=>o.setView(R,P),T.setQuarter=R=>o.setQuarter(R),T.view=()=>({az:o.az,el:o.el,z:o.z,quarter:o.quarter(),turned:o.turned()}),T.snap=()=>{m=!0},T.pet=()=>({u:a.u,v:a.v,yaw:a.yaw,moving:!!a.move}),T.frame=(R,P,L)=>{if(v)return p;P=P||{};let k=!!P.calm;R=Ie(+R||0,0,.1),g+=R;let B=!1;return m&&(x.u=a.u,x.v=a.v,x.y=a.bedY,o.snap(),o.update(0,x,!0),r.update(0,g,o.cam,!0,!0),o.snap(),o.update(0,x,!0),m=!1,B=!0),a.update(R,g,P,k)&&(B=!0),x.u=a.u,x.v=a.v,x.y=a.bedY,o.update(R,x,k)&&(B=!0),r.update(R,g,o.cam,k,!1)&&(B=!0),a.points(u),o.project(u.feet.x,u.feet.y,u.feet.z,p.feet),o.project(u.head.x,u.head.y,u.head.z,p.head),o.project(u.mouth.x,u.mouth.y,u.mouth.z,p.mouth),o.project(u.top.x,u.top.y,u.top.z,p.top),o.project(u.mid.x,u.mid.y,u.mid.z,p.mid),p.ppu=o.ppu(p.mid.z),L!==!1&&(M(),e.render(s,o.cam),b=!0),p.active=B,p},T.dispose=()=>{if(!v){v=!0,t.removeEventListener("webglcontextlost",w);try{a.dispose(),r.dispose(),c.dispose(),e.dispose(),e.getContext().isContextLost()||e.forceContextLoss()}catch{}}},T._={renderer:e,scene:s,R:r,C:o,P:a},T}return Of(z1);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
