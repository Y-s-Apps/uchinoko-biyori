/* うちのこ日和：3D の おへや（src/room3d/）と Three.js 0.170.0（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */
var UchinokoRoom3D=(()=>{var Ca=Object.defineProperty;var gf=Object.getOwnPropertyDescriptor;var xf=Object.getOwnPropertyNames;var _f=Object.prototype.hasOwnProperty;var Sh=(i,t)=>{for(var e in t)Ca(i,e,{get:t[e],enumerable:!0})},yf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of xf(t))!_f.call(i,s)&&s!==e&&Ca(i,s,{get:()=>t[s],enumerable:!(n=gf(t,s))||n.enumerable});return i};var vf=i=>yf(Ca({},"__esModule",{value:!0}),i);var dv={};Sh(dv,{VERSION:()=>mf,create:()=>uv,supports:()=>ff});var Mf=0,wh=1,bf=2;var Ou=1,Il=2,ei=3,Ai=0,Xe=1,We=2,Si=0,Ds=1,Th=2,Ah=3,Eh=4,Sf=5,Ji=100,wf=101,Tf=102,Af=103,Ef=104,Cf=200,Rf=201,If=202,Pf=203,hc=204,uc=205,Df=206,Ff=207,Lf=208,Uf=209,Nf=210,Bf=211,zf=212,Of=213,kf=214,dc=0,fc=1,pc=2,Ns=3,mc=4,gc=5,xc=6,_c=7,ku=0,Vf=1,Gf=2,wi=0,Hf=1,Wf=2,Xf=3,qf=4,Yf=5,Zf=6,Pl=7,Ch="attached",$f="detached",Vu=300,Bs=301,zs=302,yc=303,vc=304,ta=306,xr=1e3,ii=1001,Mc=1002,xn=1003,Jf=1004;var Zr=1005;var gn=1006,Ra=1007;var ji=1008;var oi=1009,Gu=1010,Hu=1011,_r=1012,Dl=1013,ts=1014,Gn=1015,Dr=1016,Fl=1017,Ll=1018,Os=1020,Wu=35902,Xu=1021,qu=1022,wn=1023,Yu=1024,Zu=1025,Fs=1026,ks=1027,$u=1028,Ul=1029,Ju=1030,Nl=1031;var Bl=1033,Mo=33776,bo=33777,So=33778,wo=33779,bc=35840,Sc=35841,wc=35842,Tc=35843,Ac=36196,Ec=37492,Cc=37496,Rc=37808,Ic=37809,Pc=37810,Dc=37811,Fc=37812,Lc=37813,Uc=37814,Nc=37815,Bc=37816,zc=37817,Oc=37818,kc=37819,Vc=37820,Gc=37821,To=36492,Hc=36494,Wc=36495,Ku=36283,Xc=36284,qc=36285,Yc=36286;var Ao=2300,Zc=2301,Ia=2302,Rh=2400,Ih=2401,Ph=2402;var Kf=3200,Qf=3201;var zl=0,jf=1,bi="",Be="srgb",Ys="srgb-linear",ea="linear",ye="srgb";var ms=7680;var Dh=519,tp=512,ep=513,np=514,Qu=515,ip=516,sp=517,rp=518,op=519,Fh=35044;var Lh="300 es",si=2e3,Eo=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,dr=Math.PI/180,yr=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function Ol(i,t){return(i%t+t)%t}function ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cp(i,t,e){return i!==t?(e-i)/(t-i):0}function fr(i,t,e){return(1-e)*i+e*t}function lp(i,t,e,n){return fr(i,t,1-Math.exp(-e*n))}function hp(i,t=1){return t-Math.abs(Ol(i,t*2)-t)}function up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function pp(i,t){return i+Math.random()*(t-i)}function mp(i){return i*(.5-Math.random())}function gp(i){i!==void 0&&(Uh=i);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xp(i){return i*dr}function _p(i){return i*yr}function yp(i){return(i&i-1)===0&&i!==0}function vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),d=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),l=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*f,c*u,a*h);break;case"YZY":i.set(c*u,a*d,c*f,a*h);break;case"ZXZ":i.set(c*f,c*u,a*d,a*h);break;case"XZX":i.set(a*d,c*p,c*l,a*h);break;case"YXY":i.set(c*l,a*d,c*p,a*h);break;case"ZYZ":i.set(c*p,c*l,a*d,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ju={DEG2RAD:dr,RAD2DEG:yr,generateUUID:Di,clamp:He,euclideanModulo:Ol,mapLinear:ap,inverseLerp:cp,lerp:fr,damp:lp,pingpong:hp,smoothstep:up,smootherstep:dp,randInt:fp,randFloat:pp,randFloatSpread:mp,seededRandom:gp,degToRad:xp,radToDeg:_p,isPowerOfTwo:yp,ceilPowerOfTwo:vp,floorPowerOfTwo:Mp,setQuaternionFromProperEuler:bp,normalize:en,denormalize:Rs},ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],d=n[4],f=n[7],u=n[2],l=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],b=s[4],_=s[7],F=s[2],S=s[5],w=s[8];return r[0]=o*x+a*v+c*F,r[3]=o*g+a*b+c*S,r[6]=o*m+a*_+c*w,r[1]=h*x+d*v+f*F,r[4]=h*g+d*b+f*S,r[7]=h*m+d*_+f*w,r[2]=u*x+l*v+p*F,r[5]=u*g+l*b+p*S,r[8]=u*m+l*_+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8];return e*o*d-e*a*h-n*r*d+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],f=d*o-a*h,u=a*c-d*r,l=h*r-o*c,p=e*f+n*u+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*h-d*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(d*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=l*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new te;function td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=Co("canvas");return i.style.display="block",i}var Nh={};function hr(i){i in Nh||(Nh[i]=!0,console.warn(i))}function wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ap(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?ea:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bh=[.64,.33,.3,.6,.15,.06],zh=[.2126,.7152,.0722],Oh=[.3127,.329],kh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[Ys]:{primaries:Bh,whitePoint:Oh,transfer:ea,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:zh,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:Bh,whitePoint:Oh,transfer:ye,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:zh,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});var gs,$c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=Co("canvas")),gs.width=t.width,gs.height=t.height;let n=gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Da(s[o].image)):r.push(Da(s[o]))}else r=Da(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cp=0,cn=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=gn,o=ji,a=wn,c=oi,h=i.DEFAULT_ANISOTROPY,d=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Di(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Vu;cn.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],d=c[4],f=c[8],u=c[1],l=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+l+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,_=(l+1)/2,F=(m+1)/2,S=(d+u)/4,w=(f+x)/4,T=(p+g)/4;return b>_&&b>F?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=w/n):_>F?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=T/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=w/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(u-d)/v,this.w=Math.acos((h+l+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ro(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Jc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Io=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],d=n[s+2],f=n[s+3],u=r[o+0],l=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=l,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==u||h!==l||d!==p){let g=1-a,m=c*u+h*l+d*p+f*x,v=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let F=Math.sqrt(b),S=Math.atan2(F,m*v);g=Math.sin(g*S)/F,a=Math.sin(a*S)/F}let _=a*v;if(c=c*g+u*_,h=h*g+l*_,d=d*g+p*_,f=f*g+x*_,g===1-a){let F=1/Math.sqrt(c*c+h*h+d*d+f*f);c*=F,h*=F,d*=F,f*=F}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o],u=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+d*f+c*l-h*u,t[e+1]=c*p+d*u+h*f-a*l,t[e+2]=h*p+d*l+a*u-c*f,t[e+3]=d*p-a*f-c*u-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),d=a(s/2),f=a(r/2),u=c(n/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*d*f+h*l*p,this._y=h*l*f-u*d*p,this._z=h*d*p+u*l*f,this._w=h*d*f-u*l*p;break;case"YXZ":this._x=u*d*f+h*l*p,this._y=h*l*f-u*d*p,this._z=h*d*p-u*l*f,this._w=h*d*f+u*l*p;break;case"ZXY":this._x=u*d*f-h*l*p,this._y=h*l*f+u*d*p,this._z=h*d*p+u*l*f,this._w=h*d*f-u*l*p;break;case"ZYX":this._x=u*d*f-h*l*p,this._y=h*l*f+u*d*p,this._z=h*d*p-u*l*f,this._w=h*d*f+u*l*p;break;case"YZX":this._x=u*d*f+h*l*p,this._y=h*l*f+u*d*p,this._z=h*d*p-u*l*f,this._w=h*d*f-u*l*p;break;case"XZY":this._x=u*d*f-h*l*p,this._y=h*l*f-u*d*p,this._z=h*d*p+u*l*f,this._w=h*d*f+u*l*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],d=e[6],f=e[10],u=n+a+f;if(u>0){let l=.5/Math.sqrt(u+1);this._w=.25/l,this._x=(d-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(n>a&&n>f){let l=2*Math.sqrt(1+n-a-f);this._w=(d-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-n-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+d)/l}else{let l=2*Math.sqrt(1+f-n-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+d)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+o*a+s*h-r*c,this._y=s*d+o*c+r*a-n*h,this._z=r*d+o*h+n*c-s*a,this._w=o*d-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,a),f=Math.sin((1-e)*d)/h,u=Math.sin(e*d)/h;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*d,this.y=n+c*d+a*h-r*f,this.z=s+c*f+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new I,Gh=new Fe,Ci=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Jr.subVectors(this.max,rr),xs.subVectors(t.a,rr),_s.subVectors(t.b,rr),ys.subVectors(t.c,rr),gi.subVectors(_s,xs),xi.subVectors(ys,_s),Hi.subVectors(xs,ys);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Hi.z,Hi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Hi.z,0,-Hi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Hi.y,Hi.x,0];return!La(e,xs,_s,ys,Jr)||(e=[1,0,0,0,1,0,0,0,1],!La(e,xs,_s,ys,Jr))?!1:(Kr.crossVectors(gi,xi),e=[Kr.x,Kr.y,Kr.z],La(e,xs,_s,ys,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new I,new I,new I,new I,new I,new I,new I,new I],In=new I,$r=new Ci,xs=new I,_s=new I,ys=new I,gi=new I,xi=new I,Hi=new I,rr=new I,Jr=new I,Kr=new I,Wi=new I;function La(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),c=t.dot(Wi),h=e.dot(Wi),d=n.dot(Wi);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}var Rp=new Ci,or=new I,Ua=new I,es=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Ua)),this.expandByPoint(or.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new I,Na=new I,Qr=new I,_i=new I,Ba=new I,jr=new I,za=new I,Po=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Na.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(Na);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qr),a=_i.dot(this.direction),c=-_i.dot(Qr),h=_i.lengthSq(),d=Math.abs(1-o*o),f,u,l,p;if(d>0)if(f=o*c-a,u=o*a-c,p=r*d,f>=0)if(u>=-p)if(u<=p){let x=1/d;f*=x,u*=x,l=f*(f+o*u+2*a)+u*(o*f+u+2*c)+h}else u=r,f=Math.max(0,-(o*u+a)),l=-f*f+u*(u+2*c)+h;else u=-r,f=Math.max(0,-(o*u+a)),l=-f*f+u*(u+2*c)+h;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+u*(u+2*c)+h):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),l=u*(u+2*c)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+u*(u+2*c)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),l=-f*f+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Na).addScaledVector(Qr,u),l}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){Ba.subVectors(e,t),jr.subVectors(n,t),za.crossVectors(Ba,jr);let o=this.direction.dot(za),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);let c=a*this.direction.dot(jr.crossVectors(_i,jr));if(c<0)return null;let h=a*this.direction.dot(Ba.cross(_i));if(h<0||c+h>o)return null;let d=-a*_i.dot(za);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,c,h,d,f,u,l,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,d,f,u,l,p,x,g)}set(t,e,n,s,r,o,a,c,h,d,f,u,l,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=d,m[10]=f,m[14]=u,m[3]=l,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*d,l=o*f,p=a*d,x=a*f;e[0]=c*d,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=u-x*h,e[9]=-a*c,e[2]=x-u*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let u=c*d,l=c*f,p=h*d,x=h*f;e[0]=u+x*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=l*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*d,l=c*f,p=h*d,x=h*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*d,e[9]=x-u*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*d,l=o*f,p=a*d,x=a*f;e[0]=c*d,e[4]=p*h-l,e[8]=u*h+x,e[1]=c*f,e[5]=x*h+u,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*d,e[4]=x-u*f,e[8]=p*f+l,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-h*d,e[6]=l*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*d,e[4]=-f,e[8]=h*d,e[1]=u*f+x,e[5]=o*d,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*d,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ip,t,Pp)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),yi.crossVectors(n,pn),yi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),yi.crossVectors(n,pn)),yi.normalize(),to.crossVectors(pn,yi),s[0]=yi.x,s[4]=to.x,s[8]=pn.x,s[1]=yi.y,s[5]=to.y,s[9]=pn.y,s[2]=yi.z,s[6]=to.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],d=n[1],f=n[5],u=n[9],l=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],b=n[7],_=n[11],F=n[15],S=s[0],w=s[4],T=s[8],M=s[12],y=s[1],E=s[5],R=s[9],D=s[13],L=s[2],V=s[6],z=s[10],J=s[14],H=s[3],K=s[7],ut=s[11],st=s[15];return r[0]=o*S+a*y+c*L+h*H,r[4]=o*w+a*E+c*V+h*K,r[8]=o*T+a*R+c*z+h*ut,r[12]=o*M+a*D+c*J+h*st,r[1]=d*S+f*y+u*L+l*H,r[5]=d*w+f*E+u*V+l*K,r[9]=d*T+f*R+u*z+l*ut,r[13]=d*M+f*D+u*J+l*st,r[2]=p*S+x*y+g*L+m*H,r[6]=p*w+x*E+g*V+m*K,r[10]=p*T+x*R+g*z+m*ut,r[14]=p*M+x*D+g*J+m*st,r[3]=v*S+b*y+_*L+F*H,r[7]=v*w+b*E+_*V+F*K,r[11]=v*T+b*R+_*z+F*ut,r[15]=v*M+b*D+_*J+F*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],d=t[2],f=t[6],u=t[10],l=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*h*f-r*a*u+n*h*u+s*a*l-n*c*l)+x*(+e*c*l-e*h*u+r*o*u-s*o*l+s*h*d-r*c*d)+g*(+e*h*f-e*a*l-r*o*f+n*o*l+r*a*d-n*h*d)+m*(-s*a*d-e*c*f+e*a*u+s*o*f-n*o*u+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],f=t[9],u=t[10],l=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=f*g*h-x*u*h+x*c*l-a*g*l-f*c*m+a*u*m,b=p*u*h-d*g*h-p*c*l+o*g*l+d*c*m-o*u*m,_=d*x*h-p*f*h+p*a*l-o*x*l-d*a*m+o*f*m,F=p*f*c-d*x*c-p*a*u+o*x*u+d*a*g-o*f*g,S=e*v+n*b+s*_+r*F;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=v*w,t[1]=(x*u*r-f*g*r-x*s*l+n*g*l+f*s*m-n*u*m)*w,t[2]=(a*g*r-x*c*r+x*s*h-n*g*h-a*s*m+n*c*m)*w,t[3]=(f*c*r-a*u*r-f*s*h+n*u*h+a*s*l-n*c*l)*w,t[4]=b*w,t[5]=(d*g*r-p*u*r+p*s*l-e*g*l-d*s*m+e*u*m)*w,t[6]=(p*c*r-o*g*r-p*s*h+e*g*h+o*s*m-e*c*m)*w,t[7]=(o*u*r-d*c*r+d*s*h-e*u*h-o*s*l+e*c*l)*w,t[8]=_*w,t[9]=(p*f*r-d*x*r-p*n*l+e*x*l+d*n*m-e*f*m)*w,t[10]=(o*x*r-p*a*r+p*n*h-e*x*h-o*n*m+e*a*m)*w,t[11]=(d*a*r-o*f*r-d*n*h+e*f*h+o*n*l-e*a*l)*w,t[12]=F*w,t[13]=(d*x*s-p*f*s+p*n*u-e*x*u-d*n*g+e*f*g)*w,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*w,t[15]=(o*f*s-d*a*s+d*n*c-e*f*c-o*n*u+e*a*u)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,d*a+n,d*c-s*o,0,h*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,d=o+o,f=a+a,u=r*h,l=r*d,p=r*f,x=o*d,g=o*f,m=a*f,v=c*h,b=c*d,_=c*f,F=n.x,S=n.y,w=n.z;return s[0]=(1-(x+m))*F,s[1]=(l+_)*F,s[2]=(p-b)*F,s[3]=0,s[4]=(l-_)*S,s[5]=(1-(u+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+b)*w,s[9]=(g-v)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let h=1/r,d=1/o,f=1/a;return Pn.elements[0]*=h,Pn.elements[1]*=h,Pn.elements[2]*=h,Pn.elements[4]*=d,Pn.elements[5]*=d,Pn.elements[6]*=d,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=si){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),l,p;if(a===si)l=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Eo)l=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=si){let c=this.elements,h=1/(e-t),d=1/(n-s),f=1/(o-r),u=(e+t)*h,l=(n+s)*d,p,x;if(a===si)p=(o+r)*f,x=-2*f;else if(a===Eo)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vs=new I,Pn=new re,Ip=new I(0,0,0),Pp=new I(1,1,1),yi=new I,to=new I,pn=new I,Hh=new re,Wh=new Fe,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],d=s[9],f=s[2],u=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dp=0,Xh=new I,Ms=new Fe,Qn=new re,eo=new I,ar=new I,Fp=new I,Lp=new Fe,qh=new I(1,0,0),Yh=new I(0,1,0),Zh=new I(0,0,1),$h={type:"added"},Up={type:"removed"},bs={type:"childadded",child:null},Oa={type:"childremoved",child:null},je=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Hn,n=new Fe,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new te}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ar,eo,this.up):Qn.lookAt(eo,ar,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(Qn),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),d=o(t.images),f=o(t.shapes),u=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),l.length>0&&(n.animations=l),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let d=a[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};je.DEFAULT_UP=new I(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new I,jn=new I,ka=new I,ti=new I,Ss=new I,ws=new I,Jh=new I,Va=new I,Ga=new I,Ha=new I,Wa=new fe,Xa=new fe,qa=new fe,Ki=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),jn.subVectors(n,e),ka.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(jn),c=Dn.dot(ka),h=jn.dot(jn),d=jn.dot(ka),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,l=(h*c-a*d)*u,p=(o*d-a*c)*u;return r.set(1-l-p,p,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wa.setScalar(0),Xa.setScalar(0),qa.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,n),qa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector(Xa,r.y),o.addScaledVector(qa,r.z),o}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),jn.subVectors(t,e),Dn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Dn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),ws.subVectors(r,n),Va.subVectors(t,n);let c=Ss.dot(Va),h=ws.dot(Va);if(c<=0&&h<=0)return e.copy(n);Ga.subVectors(t,s);let d=Ss.dot(Ga),f=ws.dot(Ga);if(d>=0&&f<=d)return e.copy(s);let u=c*f-d*h;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Ss,o);Ha.subVectors(t,r);let l=Ss.dot(Ha),p=ws.dot(Ha);if(p>=0&&l<=p)return e.copy(r);let x=l*h-c*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(ws,a);let g=d*p-l*f;if(g<=0&&f-d>=0&&l-p>=0)return Jh.subVectors(r,s),a=(f-d)/(f-d+(l-p)),e.copy(s).addScaledVector(Jh,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(Ss,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Ol(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ya(o,r,t+1/3),this.g=Ya(o,r,t),this.b=Ya(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return he.fromWorkingColorSpace(Qe.copy(this),t),Math.round(He(Qe.r*255,0,255))*65536+Math.round(He(Qe.g*255,0,255))*256+Math.round(He(Qe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,d=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=d<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Be){he.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(no);let n=fr(vi.h,no.h,e),s=fr(vi.s,no.s,e),r=fr(vi.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new ft;ft.NAMES=ed;var Np=0,Ri=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Di(),this.name="",this.blending=Ds,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hc&&(n.blendSrc=this.blendSrc),this.blendDst!==uc&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_n=class extends Ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new I,io=new ht,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fh,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fh&&(t.usage=this.usage),t}};var Fo=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lo=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bp=0,Sn=new re,Za=new je,Ts=new I,mn=new Ci,cr=new Ci,Ge=new I,Ee=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?Lo:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(mn.min,cr.min),mn.expandByPoint(Ge),Ge.addVectors(mn.max,cr.max),mn.expandByPoint(Ge)):(mn.expandByPoint(cr.min),mn.expandByPoint(cr.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)Ge.fromBufferAttribute(a,h),c&&(Ts.fromBufferAttribute(t,h),Ge.add(Ts)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new I,c[T]=new I;let h=new I,d=new I,f=new I,u=new ht,l=new ht,p=new ht,x=new I,g=new I;function m(T,M,y){h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,M),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,T),l.fromBufferAttribute(r,M),p.fromBufferAttribute(r,y),d.sub(h),f.sub(h),l.sub(u),p.sub(u);let E=1/(l.x*p.y-p.x*l.y);isFinite(E)&&(x.copy(d).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(E),g.copy(f).multiplyScalar(l.x).addScaledVector(d,-p.x).multiplyScalar(E),a[T].add(x),a[M].add(x),a[y].add(x),c[T].add(g),c[M].add(g),c[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,M=v.length;T<M;++T){let y=v[T],E=y.start,R=y.count;for(let D=E,L=E+R;D<L;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new I,_=new I,F=new I,S=new I;function w(T){F.fromBufferAttribute(s,T),S.copy(F);let M=a[T];b.copy(M),b.sub(F.multiplyScalar(F.dot(M))).normalize(),_.crossVectors(S,M);let E=_.dot(c[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,E)}for(let T=0,M=v.length;T<M;++T){let y=v[T],E=y.start,R=y.count;for(let D=E,L=E+R;D<L;D+=3)w(t.getX(D+0)),w(t.getX(D+1)),w(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,l=n.count;u<l;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,h=new I,d=new I,f=new I;if(t)for(let u=0,l=t.count;u<l;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(d),c.add(d),h.add(d),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,l=e.count;u<l;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let h=a.array,d=a.itemSize,f=a.normalized,u=new h.constructor(c.length*d),l=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?l=c[x]*a.data.stride+a.offset:l=c[x]*d;for(let m=0;m<d;m++)u[p++]=h[l++]}return new ve(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let d=0,f=h.length;d<f;d++){let u=h[d],l=t(u,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let f=0,u=h.length;f<u;f++){let l=h[f];d.push(l.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],f=r[h];for(let u=0,l=f.length;u<l;u++)d.push(f[u].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,d=o.length;h<d;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new re,Xi=new Po,so=new es,Qh=new I,ro=new I,oo=new I,ao=new I,$a=new I,co=new I,jh=new I,lo=new I,Se=class extends je{constructor(t=new Ee,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let d=a[c],f=r[c];d!==0&&($a.fromBufferAttribute(f,t),o?co.addScaledVector($a,d):co.addScaledVector($a.sub(e),d))}e.add(co)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(so.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(so,Qh)===null||Xi.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),b=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,F=b;_<F;_+=3){let S=a.getX(_),w=a.getX(_+1),T=a.getX(_+2);s=ho(this,m,t,n,h,d,f,S,w,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);s=ho(this,o,t,n,h,d,f,v,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),b=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,F=b;_<F;_+=3){let S=_,w=_+1,T=_+2;s=ho(this,m,t,n,h,d,f,S,w,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=g,b=g+1,_=g+2;s=ho(this,o,t,n,h,d,f,v,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function zp(i,t,e,n,s,r,o,a){let c;if(t.side===Xe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ai,a),c===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(lo);return h<e.near||h>e.far?null:{distance:h,point:lo.clone(),object:i}}function ho(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,ro),i.getVertexPosition(c,oo),i.getVertexPosition(h,ao);let d=zp(i,t,e,n,ro,oo,ao,jh);if(d){let f=new I;Ki.getBarycoord(jh,ro,oo,ao,f),s&&(d.uv=Ki.getInterpolatedAttribute(s,a,c,h,f,new ht)),r&&(d.uv1=Ki.getInterpolatedAttribute(r,a,c,h,f,new ht)),o&&(d.normal=Ki.getInterpolatedAttribute(o,a,c,h,f,new I),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new I,materialIndex:0};Ki.getNormal(ro,oo,ao,u.normal),d.face=u,d.barycoord=f}return d}var ai=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],d=[],f=[],u=0,l=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function p(x,g,m,v,b,_,F,S,w,T,M){let y=_/w,E=F/T,R=_/2,D=F/2,L=S/2,V=w+1,z=T+1,J=0,H=0,K=new I;for(let ut=0;ut<z;ut++){let st=ut*E-D;for(let At=0;At<V;At++){let rt=At*y-R;K[x]=rt*v,K[g]=st*b,K[m]=L,h.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[m]=S>0?1:-1,d.push(K.x,K.y,K.z),f.push(At/w),f.push(1-ut/T),J+=1}}for(let ut=0;ut<T;ut++)for(let st=0;st<w;st++){let At=u+st+V*ut,rt=u+st+V*(ut+1),q=u+(st+1)+V*(ut+1),Q=u+(st+1)+V*ut;c.push(At,rt,Q),c.push(rt,q,Q),H+=6}a.addGroup(l,H,M),l+=H,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var kp={clone:Vs,merge:nn},Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Uo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new I,tu=new ht,eu=new ht,Ze=class extends Uo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Es=1,Qc=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(As,Es,t,e);s.layers=this.layers,this.add(s);let r=new Ze(As,Es,t,e);r.layers=this.layers,this.add(r);let o=new Ze(As,Es,t,e);o.layers=this.layers,this.add(o);let a=new Ze(As,Es,t,e);a.layers=this.layers,this.add(a);let c=new Ze(As,Es,t,e);c.layers=this.layers,this.add(c);let h=new Ze(As,Es,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,d]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(f,u,l),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},No=class extends cn{constructor(t,e,n,s,r,o,a,c,h,d){t=t!==void 0?t:[],e=e!==void 0?e:Bs,super(t,e,n,s,r,o,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jc=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Si});r.uniforms.tEquirect.value=e;let o=new Se(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=gn),new Qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ja=new I,Hp=new I,Wp=new te,ni=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ja.subVectors(n,e).cross(Hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new es,uo=new I,vr=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],l=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],b=s[14],_=s[15];if(n[0].setComponents(c-r,u-h,g-l,_-m).normalize(),n[1].setComponents(c+r,u+h,g+l,_+m).normalize(),n[2].setComponents(c+o,u+d,g+p,_+v).normalize(),n[3].setComponents(c-o,u-d,g-p,_-v).normalize(),n[4].setComponents(c-a,u-f,g-x,_-b).normalize(),e===si)n[5].setComponents(c+a,u+f,g+x,_+b).normalize();else if(e===Eo)n[5].setComponents(a,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xp(i){let t=new WeakMap;function e(a,c){let h=a.array,d=a.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,d);else{f.sort((l,p)=>l.start-p.start);let u=0;for(let l=1;l<f.length;l++){let p=f[u],x=f[l];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let l=0,p=f.length;l<p;l++){let x=f[l];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Wn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,d=c+1,f=t/a,u=e/c,l=[],p=[],x=[],g=[];for(let m=0;m<d;m++){let v=m*u-o;for(let b=0;b<h;b++){let _=b*f-r;p.push(_,-v,0),x.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let b=v+h*m,_=v+h*(m+1),F=v+1+h*(m+1),S=v+1+h*m;l.push(b,_,S),l.push(_,F,S)}this.setIndex(l),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Wm=`struct PhysicalMaterial {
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
}`,Xm=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I0=`float getShadowMask() {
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,j0=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,_g=`#define TOON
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
}`,yg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,bg=`uniform vec3 color;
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
}`,Sg=`uniform float rotation;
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
}`,wg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:qp,alphahash_pars_fragment:Yp,alphamap_fragment:Zp,alphamap_pars_fragment:$p,alphatest_fragment:Jp,alphatest_pars_fragment:Kp,aomap_fragment:Qp,aomap_pars_fragment:jp,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:lm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:dm,color_pars_vertex:fm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:xm,displacementmap_pars_vertex:_m,displacementmap_vertex:ym,emissivemap_fragment:vm,emissivemap_pars_fragment:Mm,colorspace_fragment:bm,colorspace_pars_fragment:Sm,envmap_fragment:wm,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Am,envmap_pars_vertex:Em,envmap_physical_pars_fragment:zm,envmap_vertex:Cm,fog_vertex:Rm,fog_pars_vertex:Im,fog_fragment:Pm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Nm,lights_pars_begin:Bm,lights_toon_fragment:Om,lights_toon_pars_fragment:km,lights_phong_fragment:Vm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Km,map_fragment:Qm,map_pars_fragment:jm,map_particle_fragment:t0,map_particle_pars_fragment:e0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:c0,normal_fragment_begin:l0,normal_fragment_maps:h0,normal_pars_fragment:u0,normal_pars_vertex:d0,normal_vertex:f0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:_0,opaque_fragment:y0,packing:v0,premultiplied_alpha_fragment:M0,project_vertex:b0,dithering_fragment:S0,dithering_pars_fragment:w0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:C0,shadowmap_vertex:R0,shadowmask_pars_fragment:I0,skinbase_vertex:P0,skinning_pars_vertex:D0,skinning_vertex:F0,skinnormal_vertex:L0,specularmap_fragment:U0,specularmap_pars_fragment:N0,tonemapping_fragment:B0,tonemapping_pars_fragment:z0,transmission_fragment:O0,transmission_pars_fragment:k0,uv_pars_fragment:V0,uv_pars_vertex:G0,uv_vertex:H0,worldpos_vertex:W0,background_vert:X0,background_frag:q0,backgroundCube_vert:Y0,backgroundCube_frag:Z0,cube_vert:$0,cube_frag:J0,depth_vert:K0,depth_frag:Q0,distanceRGBA_vert:j0,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:_g,points_vert:yg,points_frag:vg,shadow_vert:Mg,shadow_frag:bg,sprite_vert:Sg,sprite_frag:wg},bt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Vn={basic:{uniforms:nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ft(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:nn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:nn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ft(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:nn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:nn([bt.points,bt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:nn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:nn([bt.common,bt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:nn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:nn([bt.sprite,bt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:nn([bt.common,bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:nn([bt.lights,bt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Vn.physical={uniforms:nn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var fo={r:0,b:0,g:0},Yi=new Hn,Tg=new re;function Ag(i,t,e,n,s,r,o){let a=new ft(0),c=r===!0?0:1,h,d,f=null,u=0,l=null;function p(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function x(v){let b=!1,_=p(v);_===null?m(a,c):_&&_.isColor&&(m(_,1),b=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,b){let _=p(b);_&&(_.isCubeTexture||_.mapping===ta)?(d===void 0&&(d=new Se(new ai(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Vs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Yi.copy(b.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(Yi)),d.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,(f!==_||u!==_.version||l!==i.toneMapping)&&(d.material.needsUpdate=!0,f=_,u=_.version,l=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Se(new Wn(2,2),new yn({name:"BackgroundMaterial",uniforms:Vs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,l=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function m(v,b){v.getRGB(fo,nd(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g}}function Eg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,E,R,D,L){let V=!1,z=f(D,R,E);r!==z&&(r=z,h(r.object)),V=l(y,D,R,L),V&&p(y,D,R,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(y,E,R,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function f(y,E,R){let D=R.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let V=L[E.id];V===void 0&&(V={},L[E.id]=V);let z=V[D];return z===void 0&&(z=u(c()),V[D]=z),z}function u(y){let E=[],R=[],D=[];for(let L=0;L<e;L++)E[L]=0,R[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:D,object:y,attributes:{},index:null}}function l(y,E,R,D){let L=r.attributes,V=E.attributes,z=0,J=R.getAttributes();for(let H in J)if(J[H].location>=0){let ut=L[H],st=V[H];if(st===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),ut===void 0||ut.attribute!==st||st&&ut.data!==st.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(y,E,R,D){let L={},V=E.attributes,z=0,J=R.getAttributes();for(let H in J)if(J[H].location>=0){let ut=V[H];ut===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));let st={};st.attribute=ut,ut&&ut.data&&(st.data=ut.data),L[H]=st,z++}r.attributes=L,r.attributesNum=z,r.index=D}function x(){let y=r.newAttributes;for(let E=0,R=y.length;E<R;E++)y[E]=0}function g(y){m(y,0)}function m(y,E){let R=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;R[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),L[y]!==E&&(i.vertexAttribDivisor(y,E),L[y]=E)}function v(){let y=r.newAttributes,E=r.enabledAttributes;for(let R=0,D=E.length;R<D;R++)E[R]!==y[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function b(y,E,R,D,L,V,z){z===!0?i.vertexAttribIPointer(y,E,R,L,V):i.vertexAttribPointer(y,E,R,D,L,V)}function _(y,E,R,D){x();let L=D.attributes,V=R.getAttributes(),z=E.defaultAttributeValues;for(let J in V){let H=V[J];if(H.location>=0){let K=L[J];if(K===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let ut=K.normalized,st=K.itemSize,At=t.get(K);if(At===void 0)continue;let rt=At.buffer,q=At.type,Q=At.bytesPerElement,pt=q===i.INT||q===i.UNSIGNED_INT||K.gpuType===Dl;if(K.isInterleavedBufferAttribute){let ot=K.data,Pt=ot.stride,Vt=K.offset;if(ot.isInstancedInterleavedBuffer){for(let Ut=0;Ut<H.locationSize;Ut++)m(H.location+Ut,ot.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ut=0;Ut<H.locationSize;Ut++)g(H.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Ut=0;Ut<H.locationSize;Ut++)b(H.location+Ut,st/H.locationSize,q,ut,Pt*Q,(Vt+st/H.locationSize*Ut)*Q,pt)}else{if(K.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)m(H.location+ot,K.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<H.locationSize;ot++)g(H.location+ot);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let ot=0;ot<H.locationSize;ot++)b(H.location+ot,st/H.locationSize,q,ut,st*Q,st/H.locationSize*ot*Q,pt)}}else if(z!==void 0){let ut=z[J];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(H.location,ut);break;case 3:i.vertexAttrib3fv(H.location,ut);break;case 4:i.vertexAttrib4fv(H.location,ut);break;default:i.vertexAttrib1fv(H.location,ut)}}}}v()}function F(){T();for(let y in n){let E=n[y];for(let R in E){let D=E[R];for(let L in D)d(D[L].object),delete D[L];delete E[R]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let R in E){let D=E[R];for(let L in D)d(D[L].object),delete D[L];delete E[R]}delete n[y.id]}function w(y){for(let E in n){let R=n[E];if(R[y.id]===void 0)continue;let D=R[y.id];for(let L in D)d(D[L].object),delete D[L];delete R[y.id]}}function T(){M(),o=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:F,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Cg(i,t,e){let n;function s(h){n=h}function r(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function o(h,d,f){f!==0&&(i.drawArraysInstanced(n,h,d,f),e.update(d,n,f))}function a(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,f);let l=0;for(let p=0;p<f;p++)l+=d[p];e.update(l,n,1)}function c(h,d,f,u){if(f===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let p=0;p<h.length;p++)o(h[p],d[p],u[p]);else{l.multiDrawArraysInstancedWEBGL(n,h,0,d,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=d[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===Dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==oi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Gn&&!T)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:l,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:F,maxSamples:S}}function Ig(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let l=f.length!==0||u||n!==0||s;return s=u,n=f.length,l},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=d(f,u,0)},this.setState=function(f,u,l){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?d(null):h();else{let v=r?0:n,b=v*4,_=m.clippingState||null;c.value=_,_=d(p,u,b,l);for(let F=0;F!==b;++F)_[F]=e[F];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,u,l,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=l+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=l;b!==x;++b,_+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Pg(i){let t=new WeakMap;function e(o,a){return a===yc?o.mapping=Bs:a===vc&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yc||a===vc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new jc(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bo=class extends Uo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Is=4,nu=[.125,.215,.35,.446,.526,.582],Qi=20,Ka=new Bo,iu=new ft,Qa=null,ja=0,tc=0,ec=!1,$i=(1+Math.sqrt(5))/2,Cs=1/$i,su=[new I(-$i,Cs,0),new I($i,Cs,0),new I(-Cs,0,$i),new I(Cs,0,$i),new I(0,$i,-Cs),new I(0,$i,Cs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],zo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,ja,tc),this._renderer.xr.enabled=ec,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Dr,format:wn,colorSpace:Ys,depthBuffer:!1},s=ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dg(r)),this._blurMaterial=Fg(r,t,e)}return s}_compileMaterial(t){let e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,s){let a=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(iu),d.toneMapping=wi,d.autoClear=!1;let l=new _n({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),p=new Se(new ai,l),x=!1,g=t.background;g?g.isColor&&(l.color.copy(g),t.background=null,x=!0):(l.color.copy(iu),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let b=this._cubeSize;po(s,v*b,m>2?b:0,b,b),d.setRenderTarget(s),x&&d.render(p,a),d.render(t,a)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Bs||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;po(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=su[(s-r-1)%su.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new Se(this._lodPlanes[s],h),u=h.uniforms,l=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*Qi-1),x=r/p,g=isFinite(r)?1+Math.floor(d*x):Qi;g>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qi}`);let m=[],v=0;for(let w=0;w<Qi;++w){let T=w/x,M=Math.exp(-T*T/2);m.push(M),w===0?v+=M:w<g&&(v+=2*M)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;let _=this._sizeLods[s],F=3*_*(s>b-Is?s-b+Is:0),S=4*(this._cubeSize-_);po(e,F,S,3*_,2*_),c.setRenderTarget(e),c.render(f,Ka)}};function Dg(i){let t=[],e=[],n=[],s=i,r=i-Is+1+nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Is?c=nu[o-i+Is-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),d=-h,f=1+h,u=[d,d,f,d,f,f,d,d,f,f,d,f],l=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*l),b=new Float32Array(g*p*l),_=new Float32Array(m*p*l);for(let S=0;S<l;S++){let w=S%3*2/3-1,T=S>2?0:-1,M=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];v.set(M,x*p*S),b.set(u,g*p*S);let y=[S,S,S,S,S,S];_.set(y,m*p*S)}let F=new Ee;F.setAttribute("position",new ve(v,x)),F.setAttribute("uv",new ve(b,g)),F.setAttribute("faceIndex",new ve(_,m)),t.push(F),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ru(i,t,e){let n=new Fn(i,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fg(i,t,e){let n=new Float32Array(Qi),s=new I(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function ou(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function au(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function Lg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===yc||c===vc,d=c===Bs||c===zs;if(h||d){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new zo(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let l=a.image;return h&&l&&l.height>0||d&&l&&s(l)?(e===null&&(e=new zo(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,h=6;for(let d=0;d<h;d++)a[d]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ug(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ng(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let l=r.get(u);l&&(t.remove(l),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let l=f.morphAttributes;for(let p in l){let x=l[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(f){let u=[],l=f.index,p=f.attributes.position,x=0;if(l!==null){let v=l.array;x=l.version;for(let b=0,_=v.length;b<_;b+=3){let F=v[b+0],S=v[b+1],w=v[b+2];u.push(F,S,S,w,w,F)}}else if(p!==void 0){let v=p.array;x=p.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let F=b+0,S=b+1,w=b+2;u.push(F,S,S,w,w,F)}}else return;let g=new(td(u)?Lo:Fo)(u,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function d(f){let u=r.get(f);if(u){let l=f.index;l!==null&&u.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function Bg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,l){i.drawElements(n,l,r,u*o),e.update(l,n,1)}function h(u,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,u*o,p),e.update(l,n,p))}function d(u,l,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=l[m];e.update(g,n,1)}function f(u,l,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)h(u[m]/o,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,r,u,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=l[v]*x[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function zg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,c){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,u=n.get(a);if(u===void 0||u.count!==f){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;l===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,F=1;_>t.maxTextureSize&&(F=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*F*4*f),w=new Io(S,_,F,f);w.type=Gn,w.needsUpdate=!0;let T=b*4;for(let y=0;y<f;y++){let E=g[y],R=m[y],D=v[y],L=_*F*4*y;for(let V=0;V<E.count;V++){let z=V*T;l===!0&&(s.fromBufferAttribute(E,V),S[L+z+0]=s.x,S[L+z+1]=s.y,S[L+z+2]=s.z,S[L+z+3]=0),p===!0&&(s.fromBufferAttribute(R,V),S[L+z+4]=s.x,S[L+z+5]=s.y,S[L+z+6]=s.z,S[L+z+7]=0),x===!0&&(s.fromBufferAttribute(D,V),S[L+z+8]=s.x,S[L+z+9]=s.y,S[L+z+10]=s.z,S[L+z+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new ht(_,F)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let x=0;x<h.length;x++)l+=h[x];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function kg(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Oo=class extends cn{constructor(t,e,n,s,r,o,a,c,h,d=Fs){if(d!==Fs&&d!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Fs&&(n=ts),n===void 0&&d===ks&&(n=Os),super(null,s,r,o,a,c,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=c!==void 0?c:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sd=new cn,cu=new Oo(1,1),rd=new Io,od=new Kc,ad=new No,lu=[],hu=[],uu=new Float32Array(16),du=new Float32Array(9),fu=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function na(i,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;fu.set(n),i.uniformMatrix2fv(this.addr,!1,fu),ke(e,n)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;du.set(n),i.uniformMatrix3fv(this.addr,!1,du),ke(e,n)}}function Yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),ke(e,n)}}function Zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cu.compareFunction=Qu,r=cu):r=sd,e.setTexture2D(t||r,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||od,s)}function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ad,s)}function rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rd,s)}function ox(i){switch(i){case 5126:return Vg;case 35664:return Gg;case 35665:return Hg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return Qg;case 36294:return jg;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ax(i,t){i.uniform1fv(this.addr,t)}function cx(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function lx(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function hx(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function ux(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dx(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fx(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function px(i,t){i.uniform1iv(this.addr,t)}function mx(i,t){i.uniform2iv(this.addr,t)}function gx(i,t){i.uniform3iv(this.addr,t)}function xx(i,t){i.uniform4iv(this.addr,t)}function _x(i,t){i.uniform1uiv(this.addr,t)}function yx(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function Mx(i,t){i.uniform4uiv(this.addr,t)}function bx(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sd,r[o])}function Sx(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||od,r[o])}function wx(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ad,r[o])}function Tx(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rd,r[o])}function Ax(i){switch(i){case 5126:return ax;case 35664:return cx;case 35665:return lx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return yx;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Tx}}var tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ox(e.type)}},el=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ax(e.type)}},nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function pu(i,t){i.seq.push(t),i.map[t.id]=t}function Ex(i,t,e){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),o=nc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){pu(e,h===void 0?new tl(a,i,t):new el(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new nl(a),pu(e,f)),e=f}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ex(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cx=37297,Rx=0;function Ix(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var gu=new te;function Px(i){he._getMatrix(gu,he.workingColorSpace,i);let t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ix(i.getShaderSource(t),o)}else return s}function Dx(i,t){let e=Px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fx(i,t){let e;switch(t){case Hf:e="Linear";break;case Wf:e="Reinhard";break;case Xf:e="Cineon";break;case qf:e="ACESFilmic";break;case Zf:e="AgX";break;case Pl:e="Neutral";break;case Yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mo=new I;function Lx(){he.getLuminanceCoefficients(mo);let i=mo.x.toFixed(4),t=mo.y.toFixed(4),e=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Nx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ur(i){return i!==""}function _u(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(i){return i.replace(zx,kx)}var Ox=new Map;function kx(i,t){let e=se[t];if(e===void 0){let n=Ox.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}var Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(i){return i.replace(Vx,Gx)}function Gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Wx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case zs:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zs&&(t="ENVMAP_MODE_REFRACTION"),t}function qx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ku:t="ENVMAP_BLENDING_MULTIPLY";break;case Vf:t="ENVMAP_BLENDING_MIX";break;case Gf:t="ENVMAP_BLENDING_ADD";break}return t}function Yx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Zx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Hx(e),h=Wx(e),d=Xx(e),f=qx(e),u=Yx(e),l=Ux(e),p=Nx(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ur).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ur).join(`
`),m.length>0&&(m+=`
`)):(g=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),m=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?se.tonemapping_pars_fragment:"",e.toneMapping!==wi?Fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Dx("linearToOutputTexel",e.outputColorSpace),Lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=il(o),o=_u(o,e),o=yu(o,e),a=il(a),a=_u(a,e),a=yu(a,e),o=vu(o),a=vu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+g+o,_=v+m+a,F=mu(s,s.VERTEX_SHADER,b),S=mu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,F),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(F).trim(),L=s.getShaderInfoLog(S).trim(),V=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,F,S);else{let J=xu(s,F,"vertex"),H=xu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+J+`
`+H)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(D===""||L==="")&&(z=!1);z&&(E.diagnostics={runnable:V,programLog:R,vertexShader:{log:D,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(F),s.deleteShader(S),T=new Us(s,x),M=Bx(s,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Cx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=S,this}var $x=0,sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rl(t),e.set(t,n)),n}},rl=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function Jx(i,t,e,n,s,r,o){let a=new Do,c=new sl,h=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,l=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return h.add(M),M===0?"uv":`uv${M}`}function g(M,y,E,R,D){let L=R.fog,V=D.geometry,z=M.isMeshStandardMaterial?R.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),H=J&&J.mapping===ta?J.image.height:null,K=p[M.type];M.precision!==null&&(l=s.getMaxPrecision(M.precision),l!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",l,"instead."));let ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=ut!==void 0?ut.length:0,At=0;V.morphAttributes.position!==void 0&&(At=1),V.morphAttributes.normal!==void 0&&(At=2),V.morphAttributes.color!==void 0&&(At=3);let rt,q,Q,pt;if(K){let it=Vn[K];rt=it.vertexShader,q=it.fragmentShader}else rt=M.vertexShader,q=M.fragmentShader,c.update(M),Q=c.getVertexShaderID(M),pt=c.getFragmentShaderID(M);let ot=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Vt=D.isInstancedMesh===!0,Ut=D.isBatchedMesh===!0,Zt=!!M.map,tt=!!M.matcap,dt=!!J,U=!!M.aoMap,Rt=!!M.lightMap,at=!!M.bumpMap,gt=!!M.normalMap,mt=!!M.displacementMap,Nt=!!M.emissiveMap,yt=!!M.metalnessMap,P=!!M.roughnessMap,A=M.anisotropy>0,G=M.clearcoat>0,B=M.dispersion>0,Z=M.iridescence>0,W=M.sheen>0,lt=M.transmission>0,ct=A&&!!M.anisotropyMap,_t=G&&!!M.clearcoatMap,wt=G&&!!M.clearcoatNormalMap,et=G&&!!M.clearcoatRoughnessMap,Ct=Z&&!!M.iridescenceMap,Bt=Z&&!!M.iridescenceThicknessMap,Ot=W&&!!M.sheenColorMap,Et=W&&!!M.sheenRoughnessMap,Jt=!!M.specularMap,Gt=!!M.specularColorMap,zt=!!M.specularIntensityMap,N=lt&&!!M.transmissionMap,vt=lt&&!!M.thicknessMap,$=!!M.gradientMap,nt=!!M.alphaMap,St=M.alphaTest>0,Tt=!!M.alphaHash,Kt=!!M.extensions,Ce=wi;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let j={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:rt,fragmentShader:q,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:l,batching:Ut,batchingColor:Ut&&D._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&D.instanceColor!==null,instancingMorph:Vt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ys,alphaToCoverage:!!M.alphaToCoverage,map:Zt,matcap:tt,envMap:dt,envMapMode:dt&&J.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:Rt,bumpMap:at,normalMap:gt,displacementMap:u&&mt,emissiveMap:Nt,normalMapObjectSpace:gt&&M.normalMapType===jf,normalMapTangentSpace:gt&&M.normalMapType===zl,metalnessMap:yt,roughnessMap:P,anisotropy:A,anisotropyMap:ct,clearcoat:G,clearcoatMap:_t,clearcoatNormalMap:wt,clearcoatRoughnessMap:et,dispersion:B,iridescence:Z,iridescenceMap:Ct,iridescenceThicknessMap:Bt,sheen:W,sheenColorMap:Ot,sheenRoughnessMap:Et,specularMap:Jt,specularColorMap:Gt,specularIntensityMap:zt,transmission:lt,transmissionMap:N,thicknessMap:vt,gradientMap:$,opaque:M.transparent===!1&&M.blending===Ds&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:St,alphaHash:Tt,combine:M.combine,mapUv:Zt&&x(M.map.channel),aoMapUv:U&&x(M.aoMap.channel),lightMapUv:Rt&&x(M.lightMap.channel),bumpMapUv:at&&x(M.bumpMap.channel),normalMapUv:gt&&x(M.normalMap.channel),displacementMapUv:mt&&x(M.displacementMap.channel),emissiveMapUv:Nt&&x(M.emissiveMap.channel),metalnessMapUv:yt&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:ct&&x(M.anisotropyMap.channel),clearcoatMapUv:_t&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:wt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(M.sheenRoughnessMap.channel),specularMapUv:Jt&&x(M.specularMap.channel),specularColorMapUv:Gt&&x(M.specularColorMap.channel),specularIntensityMapUv:zt&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:vt&&x(M.thicknessMap.channel),alphaMapUv:nt&&x(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(gt||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Zt||nt),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Pt,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Zt&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:Nt&&M.emissiveMap.isVideoTexture===!0&&he.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===We,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Kt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&M.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return j.vertexUv1s=h.has(1),j.vertexUv2s=h.has(2),j.vertexUv3s=h.has(3),h.clear(),j}function m(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)y.push(E),y.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(v(y,M),b(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function v(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=p[M.type],E;if(y){let R=Vn[y];E=kp.clone(R.uniforms)}else E=M.uniforms;return E}function F(M,y){let E;for(let R=0,D=d.length;R<D;R++){let L=d[R];if(L.cacheKey===y){E=L,++E.usedTimes;break}}return E===void 0&&(E=new Zx(i,y,M,r),d.push(E)),E}function S(M){if(--M.usedTimes===0){let y=d.indexOf(M);d[y]=d[d.length-1],d.pop(),M.destroy()}}function w(M){c.remove(M)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:F,releaseProgram:S,releaseShaderCache:w,programs:d,dispose:T}}function Kx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,l,p,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:l,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=l,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,u,l,p,x,g){let m=o(f,u,l,p,x,g);l.transmission>0?n.push(m):l.transparent===!0?s.push(m):e.push(m)}function c(f,u,l,p,x,g){let m=o(f,u,l,p,x,g);l.transmission>0?n.unshift(m):l.transparent===!0?s.unshift(m):e.unshift(m)}function h(f,u){e.length>1&&e.sort(f||Qx),n.length>1&&n.sort(u||bu),s.length>1&&s.sort(u||bu)}function d(){for(let f=t,u=i.length;f<u;f++){let l=i[f];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Su,i.set(n,[o])):s>=r.length?(o=new Su,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new ft};break;case"SpotLight":e={position:new I,direction:new I,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n_=0;function i_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s_(i){let t=new t_,e=e_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new I);let s=new I,r=new re,o=new re;function a(h){let d=0,f=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let l=0,p=0,x=0,g=0,m=0,v=0,b=0,_=0,F=0,S=0,w=0;h.sort(i_);for(let M=0,y=h.length;M<y;M++){let E=h[M],R=E.color,D=E.intensity,L=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=R.r*D,f+=R.g*D,u+=R.b*D;else if(E.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(E.sh.coefficients[z],D);w++}else if(E.isDirectionalLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let J=E.shadow,H=e.get(E);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[l]=H,n.directionalShadowMap[l]=V,n.directionalShadowMatrix[l]=E.shadow.matrix,v++}n.directional[l]=z,l++}else if(E.isSpotLight){let z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(R).multiplyScalar(D),z.distance=L,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[x]=z;let J=E.shadow;if(E.map&&(n.spotLightMap[F]=E.map,F++,J.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[x]=J.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=V,_++}x++}else if(E.isRectAreaLight){let z=t.get(E);z.color.copy(R).multiplyScalar(D),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=z,g++}else if(E.isPointLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let J=E.shadow,H=e.get(E);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=E.shadow.matrix,b++}n.point[p]=z,p++}else if(E.isHemisphereLight){let z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(D),z.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[m]=z,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==l||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==v||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==F||T.numLightProbes!==w)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+F-S,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,T.directionalLength=l,T.pointLength=p,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=v,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=F,T.numLightProbes=w,n.version=n_++)}function c(h,d){let f=0,u=0,l=0,p=0,x=0,g=d.matrixWorldInverse;for(let m=0,v=h.length;m<v;m++){let b=h[m];if(b.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(b.isSpotLight){let _=n.spot[l];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),l++}else if(b.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function wu(i){let t=new s_(i),e=[],n=[];function s(d){h.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function r_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wu(i),t.set(s,[a])):r>=o.length?(a=new wu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ol=class extends Ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends Ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`;function c_(i,t,e){let n=new vr,s=new ht,r=new ht,o=new fe,a=new ol({depthPacking:Qf}),c=new al,h={},d=e.maxTextureSize,f={[Ai]:Xe,[Xe]:Ai,[We]:We},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:o_,fragmentShader:a_}),l=u.clone();l.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let m=this.type;this.render=function(S,w,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Si),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=m!==ei&&this.type===ei,L=m===ei&&this.type!==ei;for(let V=0,z=S.length;V<z;V++){let J=S[V],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();if(s.multiply(K),r.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/K.y),s.y=r.y*K.y,H.mapSize.y=r.y)),H.map===null||D===!0||L===!0){let st=this.type!==ei?{minFilter:xn,magFilter:xn}:{};H.map!==null&&H.map.dispose(),H.map=new Fn(s.x,s.y,st),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ut=H.getViewportCount();for(let st=0;st<ut;st++){let At=H.getViewport(st);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),R.viewport(o),H.updateMatrices(J,st),n=H.getFrustum(),_(w,T,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===ei&&v(H,T),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,y,E)};function v(S,w){let T=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,l.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,l.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Fn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,T,u,x,null),l.uniforms.shadow_pass.value=S.mapPass.texture,l.uniforms.resolution.value=S.mapSize,l.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,T,l,x,null)}function b(S,w,T,M){let y=null,E=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)y=E;else if(y=T.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let R=y.uuid,D=w.uuid,L=h[R];L===void 0&&(L={},h[R]=L);let V=L[D];V===void 0&&(V=y.clone(),L[D]=V,w.addEventListener("dispose",F)),y=V}if(y.visible=w.visible,y.wireframe=w.wireframe,M===ei?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:f[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let R=i.properties.get(y);R.light=T}return y}function _(S,w,T,M,y){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===ei)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let D=t.update(S),L=S.material;if(Array.isArray(L)){let V=D.groups;for(let z=0,J=V.length;z<J;z++){let H=V[z],K=L[H.materialIndex];if(K&&K.visible){let ut=b(S,K,M,y);S.onBeforeShadow(i,S,w,T,D,ut,H),i.renderBufferDirect(T,null,D,ut,S,H),S.onAfterShadow(i,S,w,T,D,ut,H)}}}else if(L.visible){let V=b(S,L,M,y);S.onBeforeShadow(i,S,w,T,D,V,null),i.renderBufferDirect(T,null,D,V,S,null),S.onAfterShadow(i,S,w,T,D,V,null)}}let R=S.children;for(let D=0,L=R.length;D<L;D++)_(R[D],w,T,M,y)}function F(S){S.target.removeEventListener("dispose",F);for(let T in h){let M=h[T],y=S.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var l_={[dc]:fc,[pc]:xc,[mc]:_c,[Ns]:gc,[fc]:dc,[xc]:pc,[_c]:mc,[gc]:Ns};function h_(i,t){function e(){let N=!1,vt=new fe,$=null,nt=new fe(0,0,0,0);return{setMask:function(St){$!==St&&!N&&(i.colorMask(St,St,St,St),$=St)},setLocked:function(St){N=St},setClear:function(St,Tt,Kt,Ce,j){j===!0&&(St*=Ce,Tt*=Ce,Kt*=Ce),vt.set(St,Tt,Kt,Ce),nt.equals(vt)===!1&&(i.clearColor(St,Tt,Kt,Ce),nt.copy(vt))},reset:function(){N=!1,$=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,vt=!1,$=null,nt=null,St=null;return{setReversed:function(Tt){if(vt!==Tt){let Kt=t.get("EXT_clip_control");vt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=St;St=null,this.setClear(Ce)}vt=Tt},getReversed:function(){return vt},setTest:function(Tt){Tt?ot(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(Tt){$!==Tt&&!N&&(i.depthMask(Tt),$=Tt)},setFunc:function(Tt){if(vt&&(Tt=l_[Tt]),nt!==Tt){switch(Tt){case dc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){St!==Tt&&(vt&&(Tt=1-Tt),i.clearDepth(Tt),St=Tt)},reset:function(){N=!1,$=null,nt=null,St=null,vt=!1}}}function s(){let N=!1,vt=null,$=null,nt=null,St=null,Tt=null,Kt=null,Ce=null,j=null;return{setTest:function(it){N||(it?ot(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(it){vt!==it&&!N&&(i.stencilMask(it),vt=it)},setFunc:function(it,kt,Wt){($!==it||nt!==kt||St!==Wt)&&(i.stencilFunc(it,kt,Wt),$=it,nt=kt,St=Wt)},setOp:function(it,kt,Wt){(Tt!==it||Kt!==kt||Ce!==Wt)&&(i.stencilOp(it,kt,Wt),Tt=it,Kt=kt,Ce=Wt)},setLocked:function(it){N=it},setClear:function(it){j!==it&&(i.clearStencil(it),j=it)},reset:function(){N=!1,vt=null,$=null,nt=null,St=null,Tt=null,Kt=null,Ce=null,j=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,d={},f={},u=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,b=null,_=null,F=null,S=null,w=new ft(0,0,0),T=0,M=!1,y=null,E=null,R=null,D=null,L=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=J>=2);let K=null,ut={},st=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),rt=new fe().fromArray(st),q=new fe().fromArray(At);function Q(N,vt,$,nt){let St=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(N,Tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<$;Kt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(vt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Tt}let pt={};pt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Ns),at(!1),gt(wh),ot(i.CULL_FACE),U(Si);function ot(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function Pt(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function Vt(N,vt){return f[N]!==vt?(i.bindFramebuffer(N,vt),f[N]=vt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Ut(N,vt){let $=l,nt=!1;if(N){$=u.get(vt),$===void 0&&($=[],u.set(vt,$));let St=N.textures;if($.length!==St.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Kt=St.length;Tt<Kt;Tt++)$[Tt]=i.COLOR_ATTACHMENT0+Tt;$.length=St.length,nt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,nt=!0);nt&&i.drawBuffers($)}function Zt(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let tt={[Ji]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};tt[Af]=i.MIN,tt[Ef]=i.MAX;let dt={[Cf]:i.ZERO,[Rf]:i.ONE,[If]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Df]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function U(N,vt,$,nt,St,Tt,Kt,Ce,j,it){if(N===Si){x===!0&&(Pt(i.BLEND),x=!1);return}if(x===!1&&(ot(i.BLEND),x=!0),N!==Sf){if(N!==g||it!==M){if((m!==Ji||_!==Ji)&&(i.blendEquation(i.FUNC_ADD),m=Ji,_=Ji),it)switch(N){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,b=null,F=null,S=null,w.set(0,0,0),T=0,g=N,M=it}return}St=St||vt,Tt=Tt||$,Kt=Kt||nt,(vt!==m||St!==_)&&(i.blendEquationSeparate(tt[vt],tt[St]),m=vt,_=St),($!==v||nt!==b||Tt!==F||Kt!==S)&&(i.blendFuncSeparate(dt[$],dt[nt],dt[Tt],dt[Kt]),v=$,b=nt,F=Tt,S=Kt),(Ce.equals(w)===!1||j!==T)&&(i.blendColor(Ce.r,Ce.g,Ce.b,j),w.copy(Ce),T=j),g=N,M=!1}function Rt(N,vt){N.side===We?Pt(i.CULL_FACE):ot(i.CULL_FACE);let $=N.side===Xe;vt&&($=!$),at($),N.blending===Ds&&N.transparent===!1?U(Si):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function gt(N){N!==Mf?(ot(i.CULL_FACE),N!==E&&(N===wh?i.cullFace(i.BACK):N===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),E=N}function mt(N){N!==R&&(z&&i.lineWidth(N),R=N)}function Nt(N,vt,$){N?(ot(i.POLYGON_OFFSET_FILL),(D!==vt||L!==$)&&(i.polygonOffset(vt,$),D=vt,L=$)):Pt(i.POLYGON_OFFSET_FILL)}function yt(N){N?ot(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function P(N){N===void 0&&(N=i.TEXTURE0+V-1),K!==N&&(i.activeTexture(N),K=N)}function A(N,vt,$){$===void 0&&(K===null?$=i.TEXTURE0+V-1:$=K);let nt=ut[$];nt===void 0&&(nt={type:void 0,texture:void 0},ut[$]=nt),(nt.type!==N||nt.texture!==vt)&&(K!==$&&(i.activeTexture($),K=$),i.bindTexture(N,vt||pt[N]),nt.type=N,nt.texture=vt)}function G(){let N=ut[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(N){rt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),rt.copy(N))}function Et(N){q.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function Jt(N,vt){let $=h.get(vt);$===void 0&&($=new WeakMap,h.set(vt,$));let nt=$.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(vt,N.name),$.set(N,nt))}function Gt(N,vt){let nt=h.get(vt).get(N);c.get(vt)!==nt&&(i.uniformBlockBinding(vt,nt,N.__bindingPointIndex),c.set(vt,nt))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},K=null,ut={},f={},u=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,b=null,_=null,F=null,S=null,w=new ft(0,0,0),T=0,M=!1,y=null,E=null,R=null,D=null,L=null,rt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Pt,bindFramebuffer:Vt,drawBuffers:Ut,useProgram:Zt,setBlending:U,setMaterial:Rt,setFlipSided:at,setCullFace:gt,setLineWidth:mt,setPolygonOffset:Nt,setScissorTest:yt,activeTexture:P,bindTexture:A,unbindTexture:G,compressedTexImage2D:B,compressedTexImage3D:Z,texImage2D:Ct,texImage3D:Bt,updateUBOMapping:Jt,uniformBlockBinding:Gt,texStorage2D:wt,texStorage3D:et,texSubImage2D:W,texSubImage3D:lt,compressedTexSubImage2D:ct,compressedTexSubImage3D:_t,scissor:Ot,viewport:Et,reset:zt}}function Tu(i,t,e,n){let s=u_(n);switch(e){case Xu:return i*t;case Yu:return i*t;case Zu:return i*t*2;case $u:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case Ju:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case qu:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Bl:return i*t*4/s.components*s.byteLength;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Tc:return Math.max(i,16)*Math.max(t,8)/4;case bc:case wc:return Math.max(i,8)*Math.max(t,8)/2;case Ac:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case To:case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ku:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u_(i){switch(i){case oi:case Gu:return{byteLength:1,components:1};case _r:case Hu:case Dr:return{byteLength:2,components:1};case Fl:case Ll:return{byteLength:2,components:4};case ts:case Dl:case Gn:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function d_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,d=new WeakMap,f,u=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return l?new OffscreenCanvas(P,A):Co("canvas")}function x(P,A,G){let B=1,Z=yt(P);if((Z.width>G||Z.height>G)&&(B=G/Math.max(Z.width,Z.height)),B<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let W=Math.floor(B*Z.width),lt=Math.floor(B*Z.height);f===void 0&&(f=p(W,lt));let ct=A?p(W,lt):f;return ct.width=W,ct.height=lt,ct.getContext("2d").drawImage(P,0,0,W,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+W+"x"+lt+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,A,G,B,Z=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let W=A;if(A===i.RED&&(G===i.FLOAT&&(W=i.R32F),G===i.HALF_FLOAT&&(W=i.R16F),G===i.UNSIGNED_BYTE&&(W=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.R8UI),G===i.UNSIGNED_SHORT&&(W=i.R16UI),G===i.UNSIGNED_INT&&(W=i.R32UI),G===i.BYTE&&(W=i.R8I),G===i.SHORT&&(W=i.R16I),G===i.INT&&(W=i.R32I)),A===i.RG&&(G===i.FLOAT&&(W=i.RG32F),G===i.HALF_FLOAT&&(W=i.RG16F),G===i.UNSIGNED_BYTE&&(W=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.RG8UI),G===i.UNSIGNED_SHORT&&(W=i.RG16UI),G===i.UNSIGNED_INT&&(W=i.RG32UI),G===i.BYTE&&(W=i.RG8I),G===i.SHORT&&(W=i.RG16I),G===i.INT&&(W=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.RGB8UI),G===i.UNSIGNED_SHORT&&(W=i.RGB16UI),G===i.UNSIGNED_INT&&(W=i.RGB32UI),G===i.BYTE&&(W=i.RGB8I),G===i.SHORT&&(W=i.RGB16I),G===i.INT&&(W=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),G===i.UNSIGNED_INT&&(W=i.RGBA32UI),G===i.BYTE&&(W=i.RGBA8I),G===i.SHORT&&(W=i.RGBA16I),G===i.INT&&(W=i.RGBA32I)),A===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),A===i.RGBA){let lt=Z?ea:he.getTransfer(B);G===i.FLOAT&&(W=i.RGBA32F),G===i.HALF_FLOAT&&(W=i.RGBA16F),G===i.UNSIGNED_BYTE&&(W=lt===ye?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(P,A){let G;return P?A===null||A===ts||A===Os?G=i.DEPTH24_STENCIL8:A===Gn?G=i.DEPTH32F_STENCIL8:A===_r&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ts||A===Os?G=i.DEPTH_COMPONENT24:A===Gn?G=i.DEPTH_COMPONENT32F:A===_r&&(G=i.DEPTH_COMPONENT16),G}function F(P,A){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function S(P){let A=P.target;A.removeEventListener("dispose",S),T(A),A.isVideoTexture&&d.delete(A)}function w(P){let A=P.target;A.removeEventListener("dispose",w),y(A)}function T(P){let A=n.get(P);if(A.__webglInit===void 0)return;let G=P.source,B=u.get(G);if(B){let Z=B[A.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(P),Object.keys(B).length===0&&u.delete(G)}n.remove(P)}function M(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let G=P.source,B=u.get(G);delete B[A.__cacheKey],o.memory.textures--}function y(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(A.__webglFramebuffer[B]))for(let Z=0;Z<A.__webglFramebuffer[B].length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[B][Z]);else i.deleteFramebuffer(A.__webglFramebuffer[B]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[B])}else{if(Array.isArray(A.__webglFramebuffer))for(let B=0;B<A.__webglFramebuffer.length;B++)i.deleteFramebuffer(A.__webglFramebuffer[B]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let B=0;B<A.__webglColorRenderbuffer.length;B++)A.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[B]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=P.textures;for(let B=0,Z=G.length;B<Z;B++){let W=n.get(G[B]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(G[B])}n.remove(P)}let E=0;function R(){E=0}function D(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function L(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function V(P,A){let G=n.get(P);if(P.isVideoTexture&&mt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let B=P.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,P,A);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function z(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){q(G,P,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function J(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){q(G,P,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function H(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Q(G,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let K={[xr]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},ut={[xn]:i.NEAREST,[Jf]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},st={[tp]:i.NEVER,[op]:i.ALWAYS,[ep]:i.LESS,[Qu]:i.LEQUAL,[np]:i.EQUAL,[rp]:i.GEQUAL,[ip]:i.GREATER,[sp]:i.NOTEQUAL};function At(P,A){if(A.type===Gn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===gn||A.magFilter===Ra||A.magFilter===Zr||A.magFilter===ji||A.minFilter===gn||A.minFilter===Ra||A.minFilter===Zr||A.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ut[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ut[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,st[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===xn||A.minFilter!==Zr&&A.minFilter!==ji||A.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function rt(P,A){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",S));let B=A.source,Z=u.get(B);Z===void 0&&(Z={},u.set(B,Z));let W=L(A);if(W!==P.__cacheKey){Z[W]===void 0&&(Z[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Z[W].usedTimes++;let lt=Z[P.__cacheKey];lt!==void 0&&(Z[P.__cacheKey].usedTimes--,lt.usedTimes===0&&M(A)),P.__cacheKey=W,P.__webglTexture=Z[W].texture}return G}function q(P,A,G){let B=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(B=i.TEXTURE_3D);let Z=rt(P,A),W=A.source;e.bindTexture(B,P.__webglTexture,i.TEXTURE0+G);let lt=n.get(W);if(W.version!==lt.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);let ct=he.getPrimaries(he.workingColorSpace),_t=A.colorSpace===bi?null:he.getPrimaries(A.colorSpace),wt=A.colorSpace===bi||ct===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let et=x(A.image,!1,s.maxTextureSize);et=Nt(A,et);let Ct=r.convert(A.format,A.colorSpace),Bt=r.convert(A.type),Ot=b(A.internalFormat,Ct,Bt,A.colorSpace,A.isVideoTexture);At(B,A);let Et,Jt=A.mipmaps,Gt=A.isVideoTexture!==!0,zt=lt.__version===void 0||Z===!0,N=W.dataReady,vt=F(A,et);if(A.isDepthTexture)Ot=_(A.format===ks,A.type),zt&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Ot,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Ot,et.width,et.height,0,Ct,Bt,null));else if(A.isDataTexture)if(Jt.length>0){Gt&&zt&&e.texStorage2D(i.TEXTURE_2D,vt,Ot,Jt[0].width,Jt[0].height);for(let $=0,nt=Jt.length;$<nt;$++)Et=Jt[$],Gt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,Ct,Bt,Et.data):e.texImage2D(i.TEXTURE_2D,$,Ot,Et.width,Et.height,0,Ct,Bt,Et.data);A.generateMipmaps=!1}else Gt?(zt&&e.texStorage2D(i.TEXTURE_2D,vt,Ot,et.width,et.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,Ct,Bt,et.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,et.width,et.height,0,Ct,Bt,et.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Gt&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ot,Jt[0].width,Jt[0].height,et.depth);for(let $=0,nt=Jt.length;$<nt;$++)if(Et=Jt[$],A.format!==wn)if(Ct!==null)if(Gt){if(N)if(A.layerUpdates.size>0){let St=Tu(Et.width,Et.height,A.format,A.type);for(let Tt of A.layerUpdates){let Kt=Et.data.subarray(Tt*St/Et.data.BYTES_PER_ELEMENT,(Tt+1)*St/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Tt,Et.width,Et.height,1,Ct,Kt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,et.depth,Ct,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ot,Et.width,Et.height,et.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,et.depth,Ct,Bt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ot,Et.width,Et.height,et.depth,0,Ct,Bt,Et.data)}else{Gt&&zt&&e.texStorage2D(i.TEXTURE_2D,vt,Ot,Jt[0].width,Jt[0].height);for(let $=0,nt=Jt.length;$<nt;$++)Et=Jt[$],A.format!==wn?Ct!==null?Gt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,Ct,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ot,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,Ct,Bt,Et.data):e.texImage2D(i.TEXTURE_2D,$,Ot,Et.width,Et.height,0,Ct,Bt,Et.data)}else if(A.isDataArrayTexture)if(Gt){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ot,et.width,et.height,et.depth),N)if(A.layerUpdates.size>0){let $=Tu(et.width,et.height,A.format,A.type);for(let nt of A.layerUpdates){let St=et.data.subarray(nt*$/et.data.BYTES_PER_ELEMENT,(nt+1)*$/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,et.width,et.height,1,Ct,Bt,St)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Ct,Bt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,et.width,et.height,et.depth,0,Ct,Bt,et.data);else if(A.isData3DTexture)Gt?(zt&&e.texStorage3D(i.TEXTURE_3D,vt,Ot,et.width,et.height,et.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Ct,Bt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,et.width,et.height,et.depth,0,Ct,Bt,et.data);else if(A.isFramebufferTexture){if(zt)if(Gt)e.texStorage2D(i.TEXTURE_2D,vt,Ot,et.width,et.height);else{let $=et.width,nt=et.height;for(let St=0;St<vt;St++)e.texImage2D(i.TEXTURE_2D,St,Ot,$,nt,0,Ct,Bt,null),$>>=1,nt>>=1}}else if(Jt.length>0){if(Gt&&zt){let $=yt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,vt,Ot,$.width,$.height)}for(let $=0,nt=Jt.length;$<nt;$++)Et=Jt[$],Gt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ct,Bt,Et):e.texImage2D(i.TEXTURE_2D,$,Ot,Ct,Bt,Et);A.generateMipmaps=!1}else if(Gt){if(zt){let $=yt(et);e.texStorage2D(i.TEXTURE_2D,vt,Ot,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Bt,et)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Ct,Bt,et);g(A)&&m(B),lt.__version=W.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Q(P,A,G){if(A.image.length!==6)return;let B=rt(P,A),Z=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let W=n.get(Z);if(Z.version!==W.__version||B===!0){e.activeTexture(i.TEXTURE0+G);let lt=he.getPrimaries(he.workingColorSpace),ct=A.colorSpace===bi?null:he.getPrimaries(A.colorSpace),_t=A.colorSpace===bi||lt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let wt=A.isCompressedTexture||A.image[0].isCompressedTexture,et=A.image[0]&&A.image[0].isDataTexture,Ct=[];for(let nt=0;nt<6;nt++)!wt&&!et?Ct[nt]=x(A.image[nt],!0,s.maxCubemapSize):Ct[nt]=et?A.image[nt].image:A.image[nt],Ct[nt]=Nt(A,Ct[nt]);let Bt=Ct[0],Ot=r.convert(A.format,A.colorSpace),Et=r.convert(A.type),Jt=b(A.internalFormat,Ot,Et,A.colorSpace),Gt=A.isVideoTexture!==!0,zt=W.__version===void 0||B===!0,N=Z.dataReady,vt=F(A,Bt);At(i.TEXTURE_CUBE_MAP,A);let $;if(wt){Gt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Jt,Bt.width,Bt.height);for(let nt=0;nt<6;nt++){$=Ct[nt].mipmaps;for(let St=0;St<$.length;St++){let Tt=$[St];A.format!==wn?Ot!==null?Gt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,0,0,Tt.width,Tt.height,Ot,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,Jt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,0,0,Tt.width,Tt.height,Ot,Et,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,Jt,Tt.width,Tt.height,0,Ot,Et,Tt.data)}}}else{if($=A.mipmaps,Gt&&zt){$.length>0&&vt++;let nt=yt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Jt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(et){Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ct[nt].width,Ct[nt].height,Ot,Et,Ct[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Jt,Ct[nt].width,Ct[nt].height,0,Ot,Et,Ct[nt].data);for(let St=0;St<$.length;St++){let Kt=$[St].image[nt].image;Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,0,0,Kt.width,Kt.height,Ot,Et,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,Jt,Kt.width,Kt.height,0,Ot,Et,Kt.data)}}else{Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ot,Et,Ct[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Jt,Ot,Et,Ct[nt]);for(let St=0;St<$.length;St++){let Tt=$[St];Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,0,0,Ot,Et,Tt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,Jt,Ot,Et,Tt.image[nt])}}}g(A)&&m(i.TEXTURE_CUBE_MAP),W.__version=Z.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function pt(P,A,G,B,Z,W){let lt=r.convert(G.format,G.colorSpace),ct=r.convert(G.type),_t=b(G.internalFormat,lt,ct,G.colorSpace),wt=n.get(A),et=n.get(G);if(et.__renderTarget=A,!wt.__hasExternalTextures){let Ct=Math.max(1,A.width>>W),Bt=Math.max(1,A.height>>W);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,W,_t,Ct,Bt,A.depth,0,lt,ct,null):e.texImage2D(Z,W,_t,Ct,Bt,0,lt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),gt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,Z,et.__webglTexture,0,at(A)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,Z,et.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(P,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let B=A.depthTexture,Z=B&&B.isDepthTexture?B.type:null,W=_(A.stencilBuffer,Z),lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=at(A);gt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,W,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,W,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,W,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,P)}else{let B=A.textures;for(let Z=0;Z<B.length;Z++){let W=B[Z],lt=r.convert(W.format,W.colorSpace),ct=r.convert(W.type),_t=b(W.internalFormat,lt,ct,W.colorSpace),wt=at(A);G&&gt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,_t,A.width,A.height):gt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,_t,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_t,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(A.depthTexture);B.__renderTarget=A,(!B.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let Z=B.__webglTexture,W=at(A);if(A.depthTexture.format===Fs)gt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(A.depthTexture.format===ks)gt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Vt(P){let A=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let B=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),B){let Z=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,B.removeEventListener("dispose",Z)};B.addEventListener("dispose",Z),A.__depthDisposeCallback=Z}A.__boundDepthTexture=B}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Pt(A.__webglFramebuffer,P)}else if(G){A.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[B]),A.__webglDepthbuffer[B]===void 0)A.__webglDepthbuffer[B]=i.createRenderbuffer(),ot(A.__webglDepthbuffer[B],P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=A.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,W)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ot(A.__webglDepthbuffer,P,!1);else{let B=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(P,A,G){let B=n.get(P);A!==void 0&&pt(B.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Vt(P)}function Zt(P){let A=P.texture,G=n.get(P),B=n.get(A);P.addEventListener("dispose",w);let Z=P.textures,W=P.isWebGLCubeRenderTarget===!0,lt=Z.length>1;if(lt||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=A.version,o.memory.textures++),W){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let _t=0;_t<A.mipmaps.length;_t++)G.__webglFramebuffer[ct][_t]=i.createFramebuffer()}else G.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<A.mipmaps.length;ct++)G.__webglFramebuffer[ct]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(lt)for(let ct=0,_t=Z.length;ct<_t;ct++){let wt=n.get(Z[ct]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&gt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ct=0;ct<Z.length;ct++){let _t=Z[ct];G.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);let wt=r.convert(_t.format,_t.colorSpace),et=r.convert(_t.type),Ct=b(_t.internalFormat,wt,et,_t.colorSpace,P.isXRRenderTarget===!0),Bt=at(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Ct,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,G.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),At(i.TEXTURE_CUBE_MAP,A);for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)pt(G.__webglFramebuffer[ct][_t],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t);else pt(G.__webglFramebuffer[ct],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let ct=0,_t=Z.length;ct<_t;ct++){let wt=Z[ct],et=n.get(wt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),At(i.TEXTURE_2D,wt),pt(G.__webglFramebuffer,P,wt,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),g(wt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,B.__webglTexture),At(ct,A),A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)pt(G.__webglFramebuffer[_t],P,A,i.COLOR_ATTACHMENT0,ct,_t);else pt(G.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,ct,0);g(A)&&m(ct),e.unbindTexture()}P.depthBuffer&&Vt(P)}function tt(P){let A=P.textures;for(let G=0,B=A.length;G<B;G++){let Z=A[G];if(g(Z)){let W=v(P),lt=n.get(Z).__webglTexture;e.bindTexture(W,lt),m(W),e.unbindTexture()}}}let dt=[],U=[];function Rt(P){if(P.samples>0){if(gt(P)===!1){let A=P.textures,G=P.width,B=P.height,Z=i.COLOR_BUFFER_BIT,W=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(P),ct=A.length>1;if(ct)for(let _t=0;_t<A.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let _t=0;_t<A.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[_t]);let wt=n.get(A[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,G,B,0,0,G,B,Z,i.NEAREST),c===!0&&(dt.length=0,U.length=0,dt.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.resolveDepthBuffer===!1&&(dt.push(W),U.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let _t=0;_t<A.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,lt.__webglColorRenderbuffer[_t]);let wt=n.get(A[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function at(P){return Math.min(s.maxSamples,P.samples)}function gt(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function mt(P){let A=o.render.frame;d.get(P)!==A&&(d.set(P,A),P.update())}function Nt(P,A){let G=P.colorSpace,B=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ys&&G!==bi&&(he.getTransfer(G)===ye?(B!==wn||Z!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Ut,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=gt}function f_(i,t){function e(n,s=bi){let r,o=he.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.BYTE;if(n===Hu)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Dr)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===qu)return i.RGB;if(n===wn)return i.RGBA;if(n===Yu)return i.LUMINANCE;if(n===Zu)return i.LUMINANCE_ALPHA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===ks)return i.DEPTH_STENCIL;if(n===$u)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===Ju)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===Mo||n===bo||n===So||n===wo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===Sc||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Ec||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Ec)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rc||n===Ic||n===Pc||n===Dc||n===Fc||n===Lc||n===Uc||n===Nc||n===Bc||n===zc||n===Oc||n===kc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===Hc||n===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===Xc||n===qc||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===To)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cl=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ue=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},p_={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=d.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&u>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,d=null,f=null,u=null,l=null,p=null,x=new ll,g=e.getContextAttributes(),m=null,v=null,b=[],_=[],F=new ht,S=null,w=new Ze;w.viewport=new fe;let T=new Ze;T.viewport=new fe;let M=[w,T],y=new cl,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=b[q];return Q===void 0&&(Q=new pr,b[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=b[q];return Q===void 0&&(Q=new pr,b[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=b[q];return Q===void 0&&(Q=new pr,b[q]=Q),Q.getHandSpace()};function D(q){let Q=_.indexOf(q.inputSource);if(Q===-1)return;let pt=b[Q];pt!==void 0&&(pt.update(q.inputSource,q.frame,h||o),pt.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let q=0;q<b.length;q++){let Q=_[q];Q!==null&&(_[q]=null,b[q].disconnect(Q))}E=null,R=null,x.reset(),t.setRenderTarget(m),l=null,u=null,f=null,s=null,v=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return u!==null?u:l},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new Fn(l.framebufferWidth,l.framebufferHeight,{format:wn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,pt=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?ks:Fs,pt=g.stencil?Os:ts);let Pt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Fn(u.textureWidth,u.textureHeight,{format:wn,type:oi,depthTexture:new Oo(u.textureWidth,u.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(q){for(let Q=0;Q<q.removed.length;Q++){let pt=q.removed[Q],ot=_.indexOf(pt);ot>=0&&(_[ot]=null,b[ot].disconnect(pt))}for(let Q=0;Q<q.added.length;Q++){let pt=q.added[Q],ot=_.indexOf(pt);if(ot===-1){for(let Vt=0;Vt<b.length;Vt++)if(Vt>=_.length){_.push(pt),ot=Vt;break}else if(_[Vt]===null){_[Vt]=pt,ot=Vt;break}if(ot===-1)break}let Pt=b[ot];Pt&&Pt.connect(pt)}}let z=new I,J=new I;function H(q,Q,pt){z.setFromMatrixPosition(Q.matrixWorld),J.setFromMatrixPosition(pt.matrixWorld);let ot=z.distanceTo(J),Pt=Q.projectionMatrix.elements,Vt=pt.projectionMatrix.elements,Ut=Pt[14]/(Pt[10]-1),Zt=Pt[14]/(Pt[10]+1),tt=(Pt[9]+1)/Pt[5],dt=(Pt[9]-1)/Pt[5],U=(Pt[8]-1)/Pt[0],Rt=(Vt[8]+1)/Vt[0],at=Ut*U,gt=Ut*Rt,mt=ot/(-U+Rt),Nt=mt*-U;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Nt),q.translateZ(mt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Pt[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let yt=Ut+mt,P=Zt+mt,A=at-Nt,G=gt+(ot-Nt),B=tt*Zt/P*yt,Z=dt*Zt/P*yt;q.projectionMatrix.makePerspective(A,G,B,Z,yt,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,pt=q.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),y.near=T.near=w.near=Q,y.far=T.far=w.far=pt,(E!==y.near||R!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,R=y.far),w.layers.mask=q.layers.mask|2,T.layers.mask=q.layers.mask|4,y.layers.mask=w.layers.mask|T.layers.mask;let ot=q.parent,Pt=y.cameras;K(y,ot);for(let Vt=0;Vt<Pt.length;Vt++)K(Pt[Vt],ot);Pt.length===2?H(y,w,T):y.projectionMatrix.copy(w.projectionMatrix),ut(q,y,ot)};function ut(q,Q,pt){pt===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(pt.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=yr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&l===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let st=null;function At(q,Q){if(d=Q.getViewerPose(h||o),p=Q,d!==null){let pt=d.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let ot=!1;pt.length!==y.cameras.length&&(y.cameras.length=0,ot=!0);for(let Vt=0;Vt<pt.length;Vt++){let Ut=pt[Vt],Zt=null;if(l!==null)Zt=l.getViewport(Ut);else{let dt=f.getViewSubImage(u,Ut);Zt=dt.viewport,Vt===0&&(t.setRenderTargetTextures(v,dt.colorTexture,u.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(v))}let tt=M[Vt];tt===void 0&&(tt=new Ze,tt.layers.enable(Vt),tt.viewport=new fe,M[Vt]=tt),tt.matrix.fromArray(Ut.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ut.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Vt===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ot===!0&&y.cameras.push(tt)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let Vt=f.getDepthInformation(pt[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(t,Vt,s.renderState)}}for(let pt=0;pt<b.length;pt++){let ot=_[pt],Pt=b[pt];ot!==null&&Pt!==void 0&&Pt.update(ot,Q,h||o)}st&&st(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let rt=new id;rt.setAnimationLoop(At),this.setAnimationLoop=function(q){st=q},this.dispose=function(){}}},Zi=new Hn,x_=new re;function __(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,nd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&l(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,b):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,_=v.envMapRotation;b&&(g.envMap.value=b,Zi.copy(_),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),g.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(Zi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let _=b.program;n.uniformBlockBinding(v,_)}function h(v,b){let _=s[v.id];_===void 0&&(p(v),_=d(v),s[v.id]=_,v.addEventListener("dispose",g));let F=b.program;n.updateUBOMapping(v,F);let S=t.render.frame;r[v.id]!==S&&(u(v),r[v.id]=S)}function d(v){let b=f();v.__bindingPointIndex=b;let _=i.createBuffer(),F=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,F,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let b=s[v.id],_=v.uniforms,F=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,w=_.length;S<w;S++){let T=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,y=T.length;M<y;M++){let E=T[M];if(l(E,S,M,F)===!0){let R=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],L=0;for(let V=0;V<D.length;V++){let z=D[V],J=x(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,R+L,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(v,b,_,F){let S=v.value,w=b+"_"+_;if(F[w]===void 0)return typeof S=="number"||typeof S=="boolean"?F[w]=S:F[w]=S.clone(),!0;{let T=F[w];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return F[w]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function p(v){let b=v.uniforms,_=0,F=16;for(let w=0,T=b.length;w<T;w++){let M=Array.isArray(b[w])?b[w]:[b[w]];for(let y=0,E=M.length;y<E;y++){let R=M[y],D=Array.isArray(R.value)?R.value:[R.value];for(let L=0,V=D.length;L<V;L++){let z=D[L],J=x(z),H=_%F,K=H%J.boundary,ut=H+K;_+=K,ut!==0&&F-ut<J.storage&&(_+=F-ut),R.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=J.storage}}}let S=_%F;return S>0&&(_+=F-S),v.__size=_,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var ko=class{constructor(t={}){let{canvas:e=Sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=wi,this.toneMappingExposure=1;let _=this,F=!1,S=0,w=0,T=null,M=-1,y=null,E=new fe,R=new fe,D=null,L=new ft(0),V=0,z=e.width,J=e.height,H=1,K=null,ut=null,st=new fe(0,0,z,J),At=new fe(0,0,z,J),rt=!1,q=new vr,Q=!1,pt=!1,ot=new re,Pt=new re,Vt=new I,Ut=new fe,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function dt(){return T===null?H:1}let U=n;function Rt(C,k){return e.getContext(C,k)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let k="webgl2";if(U=Rt(k,C),U===null)throw Rt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let at,gt,mt,Nt,yt,P,A,G,B,Z,W,lt,ct,_t,wt,et,Ct,Bt,Ot,Et,Jt,Gt,zt,N;function vt(){at=new Ug(U),at.init(),Gt=new f_(U,at),gt=new Rg(U,at,t,Gt),mt=new h_(U,at),gt.reverseDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),Nt=new zg(U),yt=new Kx,P=new d_(U,at,mt,yt,gt,Gt,Nt),A=new Pg(_),G=new Lg(_),B=new Xp(U),zt=new Eg(U,B),Z=new Ng(U,B,Nt,zt),W=new kg(U,Z,B,Nt),Ot=new Og(U,gt,P),et=new Ig(yt),lt=new Jx(_,A,G,at,gt,zt,et),ct=new __(_,yt),_t=new jx,wt=new r_(at),Bt=new Ag(_,A,G,mt,W,l,c),Ct=new c_(_,W,gt),N=new y_(U,Nt,gt,mt),Et=new Cg(U,at,Nt),Jt=new Bg(U,at,Nt),Nt.programs=lt.programs,_.capabilities=gt,_.extensions=at,_.properties=yt,_.renderLists=_t,_.shadowMap=Ct,_.state=mt,_.info=Nt}vt();let $=new hl(_,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=at.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=at.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(z,J,!1))},this.getSize=function(C){return C.set(z,J)},this.setSize=function(C,k,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,J=k,e.width=Math.floor(C*H),e.height=Math.floor(k*H),X===!0&&(e.style.width=C+"px",e.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(z*H,J*H).floor()},this.setDrawingBufferSize=function(C,k,X){z=C,J=k,H=X,e.width=Math.floor(C*X),e.height=Math.floor(k*X),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(st)},this.setViewport=function(C,k,X,Y){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,k,X,Y),mt.viewport(E.copy(st).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(At)},this.setScissor=function(C,k,X,Y){C.isVector4?At.set(C.x,C.y,C.z,C.w):At.set(C,k,X,Y),mt.scissor(R.copy(At).multiplyScalar(H).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(C){mt.setScissorTest(rt=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){ut=C},this.getClearColor=function(C){return C.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(C=!0,k=!0,X=!0){let Y=0;if(C){let O=!1;if(T!==null){let xt=T.texture.format;O=xt===Bl||xt===Nl||xt===Ul}if(O){let xt=T.texture.type,Mt=xt===oi||xt===ts||xt===_r||xt===Os||xt===Fl||xt===Ll,Dt=Bt.getClearColor(),Ft=Bt.getClearAlpha(),Xt=Dt.r,$t=Dt.g,Lt=Dt.b;Mt?(p[0]=Xt,p[1]=$t,p[2]=Lt,p[3]=Ft,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Xt,x[1]=$t,x[2]=Lt,x[3]=Ft,U.clearBufferiv(U.COLOR,0,x))}else Y|=U.COLOR_BUFFER_BIT}k&&(Y|=U.DEPTH_BUFFER_BIT),X&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),_t.dispose(),wt.dispose(),yt.dispose(),A.dispose(),G.dispose(),W.dispose(),zt.dispose(),N.dispose(),lt.dispose(),$.dispose(),$.removeEventListener("sessionstart",jt),$.removeEventListener("sessionend",Qt),ie.stop()};function nt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let C=Nt.autoReset,k=Ct.enabled,X=Ct.autoUpdate,Y=Ct.needsUpdate,O=Ct.type;vt(),Nt.autoReset=C,Ct.enabled=k,Ct.autoUpdate=X,Ct.needsUpdate=Y,Ct.type=O}function Tt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Kt(C){let k=C.target;k.removeEventListener("dispose",Kt),Ce(k)}function Ce(C){j(C),yt.remove(C)}function j(C){let k=yt.get(C).programs;k!==void 0&&(k.forEach(function(X){lt.releaseProgram(X)}),C.isShaderMaterial&&lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,X,Y,O,xt){k===null&&(k=Zt);let Mt=O.isMesh&&O.matrixWorld.determinant()<0,Dt=dn(C,k,X,Y,O);mt.setMaterial(Y,Mt);let Ft=X.index,Xt=1;if(Y.wireframe===!0){if(Ft=Z.getWireframeAttribute(X),Ft===void 0)return;Xt=2}let $t=X.drawRange,Lt=X.attributes.position,oe=$t.start*Xt,xe=($t.start+$t.count)*Xt;xt!==null&&(oe=Math.max(oe,xt.start*Xt),xe=Math.min(xe,(xt.start+xt.count)*Xt)),Ft!==null?(oe=Math.max(oe,0),xe=Math.min(xe,Ft.count)):Lt!=null&&(oe=Math.max(oe,0),xe=Math.min(xe,Lt.count));let _e=xe-oe;if(_e<0||_e===1/0)return;zt.setup(O,Y,Dt,X,Ft);let ae,qt=Et;if(Ft!==null&&(ae=B.get(Ft),qt=Jt,qt.setIndex(ae)),O.isMesh)Y.wireframe===!0?(mt.setLineWidth(Y.wireframeLinewidth*dt()),qt.setMode(U.LINES)):qt.setMode(U.TRIANGLES);else if(O.isLine){let It=Y.linewidth;It===void 0&&(It=1),mt.setLineWidth(It*dt()),O.isLineSegments?qt.setMode(U.LINES):O.isLineLoop?qt.setMode(U.LINE_LOOP):qt.setMode(U.LINE_STRIP)}else O.isPoints?qt.setMode(U.POINTS):O.isSprite&&qt.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)qt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))qt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let It=O._multiDrawStarts,tn=O._multiDrawCounts,ce=O._multiDrawCount,an=Ft?B.get(Ft).bytesPerElement:1,$n=yt.get(Y).currentProgram.getUniforms();for(let fn=0;fn<ce;fn++)$n.setValue(U,"_gl_DrawID",fn),qt.render(It[fn]/an,tn[fn])}else if(O.isInstancedMesh)qt.renderInstances(oe,_e,O.count);else if(X.isInstancedBufferGeometry){let It=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,tn=Math.min(X.instanceCount,It);qt.renderInstances(oe,_e,tn)}else qt.render(oe,_e)};function it(C,k,X){C.transparent===!0&&C.side===We&&C.forceSinglePass===!1?(C.side=Xe,C.needsUpdate=!0,Pe(C,k,X),C.side=Ai,C.needsUpdate=!0,Pe(C,k,X),C.side=We):Pe(C,k,X)}this.compile=function(C,k,X=null){X===null&&(X=C),m=wt.get(X),m.init(k),b.push(m),X.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),C!==X&&C.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();let Y=new Set;return C.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let xt=O.material;if(xt)if(Array.isArray(xt))for(let Mt=0;Mt<xt.length;Mt++){let Dt=xt[Mt];it(Dt,X,O),Y.add(Dt)}else it(xt,X,O),Y.add(xt)}),b.pop(),m=null,Y},this.compileAsync=function(C,k,X=null){let Y=this.compile(C,k,X);return new Promise(O=>{function xt(){if(Y.forEach(function(Mt){yt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){O(C);return}setTimeout(xt,10)}at.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let kt=null;function Wt(C){kt&&kt(C)}function jt(){ie.stop()}function Qt(){ie.start()}let ie=new id;ie.setAnimationLoop(Wt),typeof self<"u"&&ie.setContext(self),this.setAnimationLoop=function(C){kt=C,$.setAnimationLoop(C),C===null?ie.stop():ie.start()},$.addEventListener("sessionstart",jt),$.addEventListener("sessionend",Qt),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,k,T),m=wt.get(C,b.length),m.init(k),b.push(m),Pt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q.setFromProjectionMatrix(Pt),pt=this.localClippingEnabled,Q=et.init(this.clippingPlanes,pt),g=_t.get(C,v.length),g.init(),v.push(g),$.enabled===!0&&$.isPresenting===!0){let xt=_.xr.getDepthSensingMesh();xt!==null&&Ie(xt,k,-1/0,_.sortObjects)}Ie(C,k,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(K,ut),tt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,tt&&Bt.addToRenderList(g,C),this.info.render.frame++,Q===!0&&et.beginShadows();let X=m.state.shadowsArray;Ct.render(X,C,k),Q===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,O=g.transmissive;if(m.setupLights(),k.isArrayCamera){let xt=k.cameras;if(O.length>0)for(let Mt=0,Dt=xt.length;Mt<Dt;Mt++){let Ft=xt[Mt];ge(Y,O,C,Ft)}tt&&Bt.render(C);for(let Mt=0,Dt=xt.length;Mt<Dt;Mt++){let Ft=xt[Mt];Ht(g,C,Ft,Ft.viewport)}}else O.length>0&&ge(Y,O,C,k),tt&&Bt.render(C),Ht(g,C,k);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(_,C,k),zt.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(m=b[b.length-1],Q===!0&&et.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ie(C,k,X,Y){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){Y&&Ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);let Mt=W.update(C),Dt=C.material;Dt.visible&&g.push(C,Mt,Dt,X,Ut.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){let Mt=W.update(C),Dt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ut.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ut.copy(Mt.boundingSphere.center)),Ut.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Dt)){let Ft=Mt.groups;for(let Xt=0,$t=Ft.length;Xt<$t;Xt++){let Lt=Ft[Xt],oe=Dt[Lt.materialIndex];oe&&oe.visible&&g.push(C,Mt,oe,X,Ut.z,Lt)}}else Dt.visible&&g.push(C,Mt,Dt,X,Ut.z,null)}}let xt=C.children;for(let Mt=0,Dt=xt.length;Mt<Dt;Mt++)Ie(xt[Mt],k,X,Y)}function Ht(C,k,X,Y){let O=C.opaque,xt=C.transmissive,Mt=C.transparent;m.setupLightsView(X),Q===!0&&et.setGlobalState(_.clippingPlanes,X),Y&&mt.viewport(E.copy(Y)),O.length>0&&Ne(O,k,X),xt.length>0&&Ne(xt,k,X),Mt.length>0&&Ne(Mt,k,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function ge(C,k,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Fn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Dr:oi,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let xt=m.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||E;xt.setSize(Mt.z,Mt.w);let Dt=_.getRenderTarget();_.setRenderTarget(xt),_.getClearColor(L),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),tt&&Bt.render(X);let Ft=_.toneMapping;_.toneMapping=wi;let Xt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),Q===!0&&et.setGlobalState(_.clippingPlanes,Y),Ne(C,X,Y),P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt),at.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Lt=0,oe=k.length;Lt<oe;Lt++){let xe=k[Lt],_e=xe.object,ae=xe.geometry,qt=xe.material,It=xe.group;if(qt.side===We&&_e.layers.test(Y.layers)){let tn=qt.side;qt.side=Xe,qt.needsUpdate=!0,rn(_e,X,Y,ae,qt,It),qt.side=tn,qt.needsUpdate=!0,$t=!0}}$t===!0&&(P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt))}_.setRenderTarget(Dt),_.setClearColor(L,V),Xt!==void 0&&(Y.viewport=Xt),_.toneMapping=Ft}function Ne(C,k,X){let Y=k.isScene===!0?k.overrideMaterial:null;for(let O=0,xt=C.length;O<xt;O++){let Mt=C[O],Dt=Mt.object,Ft=Mt.geometry,Xt=Y===null?Mt.material:Y,$t=Mt.group;Dt.layers.test(X.layers)&&rn(Dt,k,X,Ft,Xt,$t)}}function rn(C,k,X,Y,O,xt){C.onBeforeRender(_,k,X,Y,O,xt),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),O.onBeforeRender(_,k,X,Y,C,xt),O.transparent===!0&&O.side===We&&O.forceSinglePass===!1?(O.side=Xe,O.needsUpdate=!0,_.renderBufferDirect(X,k,Y,O,C,xt),O.side=Ai,O.needsUpdate=!0,_.renderBufferDirect(X,k,Y,O,C,xt),O.side=We):_.renderBufferDirect(X,k,Y,O,C,xt),C.onAfterRender(_,k,X,Y,O,xt)}function Pe(C,k,X){k.isScene!==!0&&(k=Zt);let Y=yt.get(C),O=m.state.lights,xt=m.state.shadowsArray,Mt=O.state.version,Dt=lt.getParameters(C,O.state,xt,k,X),Ft=lt.getProgramCacheKey(Dt),Xt=Y.programs;Y.environment=C.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(C.isMeshStandardMaterial?G:A).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",Kt),Xt=new Map,Y.programs=Xt);let $t=Xt.get(Ft);if($t!==void 0){if(Y.currentProgram===$t&&Y.lightsStateVersion===Mt)return Je(C,Dt),$t}else Dt.uniforms=lt.getUniforms(C),C.onBeforeCompile(Dt,_),$t=lt.acquireProgram(Dt,Ft),Xt.set(Ft,$t),Y.uniforms=Dt.uniforms;let Lt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Lt.clippingPlanes=et.uniform),Je(C,Dt),Y.needsLights=Rn(C),Y.lightsStateVersion=Mt,Y.needsLights&&(Lt.ambientLightColor.value=O.state.ambient,Lt.lightProbe.value=O.state.probe,Lt.directionalLights.value=O.state.directional,Lt.directionalLightShadows.value=O.state.directionalShadow,Lt.spotLights.value=O.state.spot,Lt.spotLightShadows.value=O.state.spotShadow,Lt.rectAreaLights.value=O.state.rectArea,Lt.ltc_1.value=O.state.rectAreaLTC1,Lt.ltc_2.value=O.state.rectAreaLTC2,Lt.pointLights.value=O.state.point,Lt.pointLightShadows.value=O.state.pointShadow,Lt.hemisphereLights.value=O.state.hemi,Lt.directionalShadowMap.value=O.state.directionalShadowMap,Lt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Lt.spotShadowMap.value=O.state.spotShadowMap,Lt.spotLightMatrix.value=O.state.spotLightMatrix,Lt.spotLightMap.value=O.state.spotLightMap,Lt.pointShadowMap.value=O.state.pointShadowMap,Lt.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=$t,Y.uniformsList=null,$t}function Ye(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=Us.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Je(C,k){let X=yt.get(C);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function dn(C,k,X,Y,O){k.isScene!==!0&&(k=Zt),P.resetTextureUnits();let xt=k.fog,Mt=Y.isMeshStandardMaterial?k.environment:null,Dt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ys,Ft=(Y.isMeshStandardMaterial?G:A).get(Y.envMap||Mt),Xt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$t=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Lt=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,xe=!!X.morphAttributes.color,_e=wi;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(_e=_.toneMapping);let ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,qt=ae!==void 0?ae.length:0,It=yt.get(Y),tn=m.state.lights;if(Q===!0&&(pt===!0||C!==y)){let bn=C===y&&Y.id===M;et.setState(Y,C,bn)}let ce=!1;Y.version===It.__version?(It.needsLights&&It.lightsStateVersion!==tn.state.version||It.outputColorSpace!==Dt||O.isBatchedMesh&&It.batching===!1||!O.isBatchedMesh&&It.batching===!0||O.isBatchedMesh&&It.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&It.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&It.instancing===!1||!O.isInstancedMesh&&It.instancing===!0||O.isSkinnedMesh&&It.skinning===!1||!O.isSkinnedMesh&&It.skinning===!0||O.isInstancedMesh&&It.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&It.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&It.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&It.instancingMorph===!1&&O.morphTexture!==null||It.envMap!==Ft||Y.fog===!0&&It.fog!==xt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==et.numPlanes||It.numIntersection!==et.numIntersection)||It.vertexAlphas!==Xt||It.vertexTangents!==$t||It.morphTargets!==Lt||It.morphNormals!==oe||It.morphColors!==xe||It.toneMapping!==_e||It.morphTargetsCount!==qt)&&(ce=!0):(ce=!0,It.__version=Y.version);let an=It.currentProgram;ce===!0&&(an=Pe(Y,k,O));let $n=!1,fn=!1,ir=!1,Ae=an.getUniforms(),kn=It.uniforms;if(mt.useProgram(an.program)&&($n=!0,fn=!0,ir=!0),Y.id!==M&&(M=Y.id,fn=!0),$n||y!==C){mt.buffers.depth.getReversed()?(ot.copy(C.projectionMatrix),Tp(ot),Ap(ot),Ae.setValue(U,"projectionMatrix",ot)):Ae.setValue(U,"projectionMatrix",C.projectionMatrix),Ae.setValue(U,"viewMatrix",C.matrixWorldInverse);let pi=Ae.map.cameraPosition;pi!==void 0&&pi.setValue(U,Vt.setFromMatrixPosition(C.matrixWorld)),gt.logarithmicDepthBuffer&&Ae.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ae.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,fn=!0,ir=!0)}if(O.isSkinnedMesh){Ae.setOptional(U,O,"bindMatrix"),Ae.setOptional(U,O,"bindMatrixInverse");let bn=O.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ae.setValue(U,"boneTexture",bn.boneTexture,P))}O.isBatchedMesh&&(Ae.setOptional(U,O,"batchingTexture"),Ae.setValue(U,"batchingTexture",O._matricesTexture,P),Ae.setOptional(U,O,"batchingIdTexture"),Ae.setValue(U,"batchingIdTexture",O._indirectTexture,P),Ae.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&Ae.setValue(U,"batchingColorTexture",O._colorsTexture,P));let sr=X.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&Ot.update(O,X,an),(fn||It.receiveShadow!==O.receiveShadow)&&(It.receiveShadow=O.receiveShadow,Ae.setValue(U,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(kn.envMap.value=Ft,kn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(kn.envMapIntensity.value=k.environmentIntensity),fn&&(Ae.setValue(U,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&on(kn,ir),xt&&Y.fog===!0&&ct.refreshFogUniforms(kn,xt),ct.refreshMaterialUniforms(kn,Y,H,J,m.state.transmissionRenderTarget[C.id]),Us.upload(U,Ye(It),kn,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Us.upload(U,Ye(It),kn,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ae.setValue(U,"center",O.center),Ae.setValue(U,"modelViewMatrix",O.modelViewMatrix),Ae.setValue(U,"normalMatrix",O.normalMatrix),Ae.setValue(U,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let bn=Y.uniformsGroups;for(let pi=0,mi=bn.length;pi<mi;pi++){let bh=bn[pi];N.update(bh,an),N.bind(bh,an)}}return an}function on(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Rn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,k,X){yt.get(C.texture).__webglTexture=k,yt.get(C.depthTexture).__webglTexture=X;let Y=yt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){let X=yt.get(C);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,X=0){T=C,S=k,w=X;let Y=!0,O=null,xt=!1,Mt=!1;if(C){let Ft=yt.get(C);if(Ft.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Ft.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Ft.__hasExternalTextures)P.rebindTextures(C,yt.get(C.texture).__webglTexture,yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Lt=C.depthTexture;if(Ft.__boundDepthTexture!==Lt){if(Lt!==null&&yt.has(Lt)&&(C.width!==Lt.image.width||C.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Mt=!0);let $t=yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[k])?O=$t[k][X]:O=$t[k],xt=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?O=yt.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?O=$t[X]:O=$t,E.copy(C.viewport),R.copy(C.scissor),D=C.scissorTest}else E.copy(st).multiplyScalar(H).floor(),R.copy(At).multiplyScalar(H).floor(),D=rt;if(mt.bindFramebuffer(U.FRAMEBUFFER,O)&&Y&&mt.drawBuffers(C,O),mt.viewport(E),mt.scissor(R),mt.setScissorTest(D),xt){let Ft=yt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ft.__webglTexture,X)}else if(Mt){let Ft=yt.get(C.texture),Xt=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.__webglTexture,X||0,Xt)}M=-1},this.readRenderTargetPixels=function(C,k,X,Y,O,xt,Mt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Dt=Dt[Mt]),Dt){mt.bindFramebuffer(U.FRAMEBUFFER,Dt);try{let Ft=C.texture,Xt=Ft.format,$t=Ft.type;if(!gt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-Y&&X>=0&&X<=C.height-O&&U.readPixels(k,X,Y,O,Gt.convert(Xt),Gt.convert($t),xt)}finally{let Ft=T!==null?yt.get(T).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(C,k,X,Y,O,xt,Mt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Dt=Dt[Mt]),Dt){let Ft=C.texture,Xt=Ft.format,$t=Ft.type;if(!gt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-Y&&X>=0&&X<=C.height-O){mt.bindFramebuffer(U.FRAMEBUFFER,Dt);let Lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(k,X,Y,O,Gt.convert(Xt),Gt.convert($t),0);let oe=T!==null?yt.get(T).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,oe);let xe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wp(U,xe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.deleteBuffer(Lt),U.deleteSync(xe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,X=0){C.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);let Y=Math.pow(2,-X),O=Math.floor(C.image.width*Y),xt=Math.floor(C.image.height*Y),Mt=k!==null?k.x:0,Dt=k!==null?k.y:0;P.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Mt,Dt,O,xt),mt.unbindTexture()},this.copyTextureToTexture=function(C,k,X=null,Y=null,O=0){C.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],k=arguments[2],O=arguments[3]||0,X=null);let xt,Mt,Dt,Ft,Xt,$t,Lt,oe,xe,_e=C.isCompressedTexture?C.mipmaps[O]:C.image;X!==null?(xt=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Dt=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,Xt=X.min.y,$t=X.isBox3?X.min.z:0):(xt=_e.width,Mt=_e.height,Dt=_e.depth||1,Ft=0,Xt=0,$t=0),Y!==null?(Lt=Y.x,oe=Y.y,xe=Y.z):(Lt=0,oe=0,xe=0);let ae=Gt.convert(k.format),qt=Gt.convert(k.type),It;k.isData3DTexture?(P.setTexture3D(k,0),It=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),It=U.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),It=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let tn=U.getParameter(U.UNPACK_ROW_LENGTH),ce=U.getParameter(U.UNPACK_IMAGE_HEIGHT),an=U.getParameter(U.UNPACK_SKIP_PIXELS),$n=U.getParameter(U.UNPACK_SKIP_ROWS),fn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),U.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$t);let ir=C.isDataArrayTexture||C.isData3DTexture,Ae=k.isDataArrayTexture||k.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let kn=yt.get(C),sr=yt.get(k),bn=yt.get(kn.__renderTarget),pi=yt.get(sr.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,bn.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<Dt;mi++)ir&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(C).__webglTexture,O,$t+mi),C.isDepthTexture?(Ae&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(k).__webglTexture,O,xe+mi),U.blitFramebuffer(Ft,Xt,xt,Mt,Lt,oe,xt,Mt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ae?U.copyTexSubImage3D(It,O,Lt,oe,xe+mi,Ft,Xt,xt,Mt):U.copyTexSubImage2D(It,O,Lt,oe,xe+mi,Ft,Xt,xt,Mt);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ae?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(It,O,Lt,oe,xe,xt,Mt,Dt,ae,qt,_e.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(It,O,Lt,oe,xe,xt,Mt,Dt,ae,_e.data):U.texSubImage3D(It,O,Lt,oe,xe,xt,Mt,Dt,ae,qt,_e):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,O,Lt,oe,xt,Mt,ae,qt,_e.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,O,Lt,oe,_e.width,_e.height,ae,_e.data):U.texSubImage2D(U.TEXTURE_2D,O,Lt,oe,xt,Mt,ae,qt,_e);U.pixelStorei(U.UNPACK_ROW_LENGTH,tn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce),U.pixelStorei(U.UNPACK_SKIP_PIXELS,an),U.pixelStorei(U.UNPACK_SKIP_ROWS,$n),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fn),O===0&&k.generateMipmaps&&U.generateMipmap(It),mt.unbindTexture()},this.copyTextureToTexture3D=function(C,k,X=null,Y=null,O=0){return C.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],k=arguments[3],O=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,X,Y,O)},this.initRenderTarget=function(C){yt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),mt.unbindTexture()},this.resetState=function(){S=0,w=0,T=null,mt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Gs=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Au=new I,Eu=new fe,Cu=new fe,v_=new I,Ru=new re,go=new I,ic=new es,Iu=new re,sc=new Po,Hs=class extends Se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ch,this.bindMatrix=new re,this.bindMatrixInverse=new re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,go),this.boundingBox.expandByPoint(go)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new es),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,go),this.boundingSphere.expandByPoint(go)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(s),t.ray.intersectsSphere(ic)!==!1&&(Iu.copy(s).invert(),sc.copy(t.ray).applyMatrix4(Iu),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ch?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$f?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Eu.fromBufferAttribute(s.attributes.skinIndex,t),Cu.fromBufferAttribute(s.attributes.skinWeight,t),Au.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Cu.getComponent(r);if(o!==0){let a=Eu.getComponent(r);Ru.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(v_.copy(Au).applyMatrix4(Ru),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},ul=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,c,h=xn,d=xn,f,u){super(null,o,a,c,h,d,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pu=new re,M_=new re,Vo=class i{constructor(t=[],e=[]){this.uuid=Di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new re)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new re;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:M_;Pu.multiplyMatrices(a,e[r]),Pu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ul(e,t,t,wn,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mr),this.bones.push(o),this.boneInverses.push(new re().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var ci=class extends cn{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let d=n[s],u=n[s+1]-d,l=(o-d)/u;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ht:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,c=new re;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(He(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(He(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},br=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,l=h-this.aY;c=u*d-l*f+this.aX,h=u*f+l*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,d,f){let u=(o-r)/h-(a-r)/(h+d)+(a-o)/d,l=(a-o)/d-(c-o)/(d+f)+(c-a)/f;u*=d,l*=d,s(o,a,u,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xo=new I,rc=new Vl,oc=new Vl,ac=new Vl,Ii=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,d;this.closed||a>0?h=s[(a-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),h=xo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),x=Math.pow(f.distanceToSquared(u),l),g=Math.pow(u.distanceToSquared(d),l);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),rc.initNonuniformCatmullRom(h.x,f.x,u.x,d.x,p,x,g),oc.initNonuniformCatmullRom(h.y,f.y,u.y,d.y,p,x,g),ac.initNonuniformCatmullRom(h.z,f.z,u.z,d.z,p,x,g)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(h.x,f.x,u.x,d.x,this.tension),oc.initCatmullRom(h.y,f.y,u.y,d.y,this.tension),ac.initCatmullRom(h.z,f.z,u.z,d.z,this.tension));return n.set(rc.calc(c),oc.calc(c),ac.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Du(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function b_(i,t){let e=1-i;return e*e*t}function S_(i,t){return 2*(1-i)*i*t}function w_(i,t){return i*i*t}function mr(i,t,e,n){return b_(i,t)+S_(i,e)+w_(i,n)}function T_(i,t){let e=1-i;return e*e*e*t}function A_(i,t){let e=1-i;return 3*e*e*i*t}function E_(i,t){return 3*(1-i)*i*i*t}function C_(i,t){return i*i*i*t}function gr(i,t,e,n,s){return T_(i,t)+A_(i,e)+E_(i,n)+C_(i,s)}var Go=class extends Tn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends Tn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y),gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends Tn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Tn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends Tn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ws=class extends Tn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y),mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Du(a,c.x,h.x,d.x,f.x),Du(a,c.y,h.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},qo=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Ii,CubicBezierCurve:Go,CubicBezierCurve3:fl,EllipseCurve:br,LineCurve:Ho,LineCurve3:pl,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:Ws,SplineCurve:Xo}),ml=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new qo[s.type]().fromJSON(s))}return this}},Yo=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ho(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wo(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Go(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new br(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ns=class i extends Ee{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=He(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],d=1/e,f=new I,u=new ht,l=new I,p=new I,x=new I,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,x.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,p.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),c.push(l.x,l.y,l.z),x.copy(p)}for(let v=0;v<=e;v++){let b=n+v*d*s,_=Math.sin(b),F=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*_,f.y=t[S].y,f.z=t[S].x*F,o.push(f.x,f.y,f.z),u.x=v/e,u.y=S/(t.length-1),a.push(u.x,u.y);let w=c[3*S+0]*_,T=c[3*S+1],M=c[3*S+0]*F;h.push(w,T,M)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let _=b+v*t.length,F=_,S=_+t.length,w=_+t.length+1,T=_+1;r.push(F,S,T),r.push(w,T,S)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Xn=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new I,d=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let l=n+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sn=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],u=[],l=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(l,2));function v(){let _=new I,F=new I,S=0,w=(e-t)/n;for(let T=0;T<=r;T++){let M=[],y=T/r,E=y*(e-t)+t;for(let R=0;R<=s;R++){let D=R/s,L=D*c+a,V=Math.sin(L),z=Math.cos(L);F.x=E*V,F.y=-y*n+g,F.z=E*z,f.push(F.x,F.y,F.z),_.set(V,w,z).normalize(),u.push(_.x,_.y,_.z),l.push(D,1-y),M.push(p++)}x.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let y=x[M][T],E=x[M+1][T],R=x[M+1][T+1],D=x[M][T+1];(t>0||M!==0)&&(d.push(y,E,D),S+=3),(e>0||M!==r-1)&&(d.push(E,R,D),S+=3)}h.addGroup(m,S,0),m+=S}function b(_){let F=p,S=new ht,w=new I,T=0,M=_===!0?t:e,y=_===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,g*y,0),u.push(0,y,0),l.push(.5,.5),p++;let E=p;for(let R=0;R<=s;R++){let L=R/s*c+a,V=Math.cos(L),z=Math.sin(L);w.x=M*z,w.y=g*y,w.z=M*V,f.push(w.x,w.y,w.z),u.push(0,y,0),S.x=V*.5+.5,S.y=z*.5*y+.5,l.push(S.x,S.y),p++}for(let R=0;R<s;R++){let D=F+R,L=E+R;_===!0?d.push(L,L+1,D):d.push(L+1,L,D),T+=3}h.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sr=class i extends sn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zo=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),d(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new I,_=new I,F=new I;for(let S=0;S<e.length;S+=3)l(e[S+0],b),l(e[S+1],_),l(e[S+2],F),c(b,_,F,v)}function c(v,b,_,F){let S=F+1,w=[];for(let T=0;T<=S;T++){w[T]=[];let M=v.clone().lerp(_,T/S),y=b.clone().lerp(_,T/S),E=S-T;for(let R=0;R<=E;R++)R===0&&T===S?w[T][R]=M:w[T][R]=M.clone().lerp(y,R/E)}for(let T=0;T<S;T++)for(let M=0;M<2*(S-T)-1;M++){let y=Math.floor(M/2);M%2===0?(u(w[T][y+1]),u(w[T+1][y]),u(w[T][y])):(u(w[T][y+1]),u(w[T+1][y+1]),u(w[T+1][y]))}}function h(v){let b=new I;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(v),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function d(){let v=new I;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let _=g(v)/2/Math.PI+.5,F=m(v)/Math.PI+.5;o.push(_,1-F)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],_=o[v+2],F=o[v+4],S=Math.max(b,_,F),w=Math.min(b,_,F);S>.9&&w<.1&&(b<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),F<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function l(v,b){let _=v*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function p(){let v=new I,b=new I,_=new I,F=new I,S=new ht,w=new ht,T=new ht;for(let M=0,y=0;M<r.length;M+=9,y+=6){v.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),S.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),T.set(o[y+4],o[y+5]),F.copy(v).add(b).add(_).divideScalar(3);let E=g(F);x(S,y+0,v,E),x(w,y+2,b,E),x(T,y+4,_,E)}}function x(v,b,_,F){F<0&&v.x===1&&(o[b]=v.x-1),_.x===0&&_.z===0&&(o[b]=F/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var vn=class extends Yo{constructor(t){super(t),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yo().fromJSON(s))}return this}},R_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,d,f,u,l;if(n&&(r=L_(i,t,r,e)),i.length>80*e){a=h=i[0],c=d=i[1];for(let p=e;p<s;p+=e)f=i[p],u=i[p+1],f<a&&(a=f),u<c&&(c=u),f>h&&(h=f),u>d&&(d=u);l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return wr(r,o,e,a,c,l,0),o}};function cd(i,t,e,n,s){let r,o;if(s===X_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Fu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Fu(r,i[r],i[r+1],o);return o&&ia(o,o.next)&&(Ar(o),o=o.next),o}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ia(e,e.next)||De(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&O_(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?P_(i,n,s,r):I_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Ar(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=D_(is(i),t,e),wr(i,t,e,n,s,r,2)):o===2&&F_(i,t,e,n,s,r):wr(is(i),t,e,n,s,r,1);break}}}function I_(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,d=s<r?s<o?s:o:r<o?r:o,f=a<c?a<h?a:h:c<h?c:h,u=s>r?s>o?s:o:r>o?r:o,l=a>c?a>h?a:h:c>h?c:h,p=n.next;for(;p!==t;){if(p.x>=d&&p.x<=u&&p.y>=f&&p.y<=l&&Ps(s,a,r,c,o,h,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function P_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,d=s.y,f=r.y,u=o.y,l=a<c?a<h?a:h:c<h?c:h,p=d<f?d<u?d:u:f<u?f:u,x=a>c?a>h?a:h:c>h?c:h,g=d>f?d>u?d:u:f>u?f:u,m=gl(l,p,t,e,n),v=gl(x,g,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=v;){if(b.x>=l&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Ps(a,d,c,f,h,u,b.x,b.y)&&De(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ps(a,d,c,f,h,u,_.x,_.y)&&De(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=l&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Ps(a,d,c,f,h,u,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ps(a,d,c,f,h,u,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function D_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ia(s,r)&&ld(s,n,n.next,r)&&Tr(s,r)&&Tr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ar(n),Ar(n.next),n=i=r),n=n.next}while(n!==i);return is(n)}function F_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&G_(o,a)){let c=hd(o,a);o=is(o,o.next),c=is(c,c.next),wr(o,t,e,n,s,r,0),wr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function L_(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=cd(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(V_(h));for(s.sort(U_),r=0;r<s.length;r++)e=N_(s[r],e);return e}function U_(i,t){return i.x-t.x}function N_(i,t){let e=B_(i,t);if(!e)return t;let n=hd(e,i);return is(n,n.next),is(e,e.next)}function B_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,d=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ps(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Tr(e,i)&&(f<d||f===d&&(e.x>s.x||e.x===s.x&&z_(s,e)))&&(s=e,d=f)),e=e.next;while(e!==a);return s}function z_(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function O_(i,t,e,n){let s=i;do s.z===0&&(s.z=gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k_(s)}function k_(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function V_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ps(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function G_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H_(i,t)&&(Tr(i,t)&&Tr(t,i)&&W_(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||ia(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ia(i,t){return i.x===t.x&&i.y===t.y}function ld(i,t,e,n){let s=yo(De(i,t,e)),r=yo(De(i,t,n)),o=yo(De(e,n,i)),a=yo(De(e,n,t));return!!(s!==r&&o!==a||s===0&&_o(i,e,t)||r===0&&_o(i,n,t)||o===0&&_o(e,i,n)||a===0&&_o(e,t,n))}function _o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function yo(i){return i>0?1:i<0?-1:0}function H_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ld(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function W_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hd(i,t){let e=new xl(i.i,i.x,i.y),n=new xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fu(i,t,e,n){let s=new xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function X_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Lu(t),Uu(n,t);let o=t.length;e.forEach(Lu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Uu(n,e[c]);let a=R_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xs=class i extends Ee{constructor(t=new vn([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:q_,b,_=!1,F,S,w,T;m&&(b=m.getSpacedPoints(d),_=!0,u=!1,F=m.computeFrenetFrames(d,!1),S=new I,w=new I,T=new I),u||(g=0,l=0,p=0,x=0);let M=a.extractPoints(h),y=M.shape,E=M.holes;if(!Ti.isClockWise(y)){y=y.reverse();for(let tt=0,dt=E.length;tt<dt;tt++){let U=E[tt];Ti.isClockWise(U)&&(E[tt]=U.reverse())}}let D=Ti.triangulateShape(y,E),L=y;for(let tt=0,dt=E.length;tt<dt;tt++){let U=E[tt];y=y.concat(U)}function V(tt,dt,U){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(dt,U)}let z=y.length,J=D.length;function H(tt,dt,U){let Rt,at,gt,mt=tt.x-dt.x,Nt=tt.y-dt.y,yt=U.x-tt.x,P=U.y-tt.y,A=mt*mt+Nt*Nt,G=mt*P-Nt*yt;if(Math.abs(G)>Number.EPSILON){let B=Math.sqrt(A),Z=Math.sqrt(yt*yt+P*P),W=dt.x-Nt/B,lt=dt.y+mt/B,ct=U.x-P/Z,_t=U.y+yt/Z,wt=((ct-W)*P-(_t-lt)*yt)/(mt*P-Nt*yt);Rt=W+mt*wt-tt.x,at=lt+Nt*wt-tt.y;let et=Rt*Rt+at*at;if(et<=2)return new ht(Rt,at);gt=Math.sqrt(et/2)}else{let B=!1;mt>Number.EPSILON?yt>Number.EPSILON&&(B=!0):mt<-Number.EPSILON?yt<-Number.EPSILON&&(B=!0):Math.sign(Nt)===Math.sign(P)&&(B=!0),B?(Rt=-Nt,at=mt,gt=Math.sqrt(A)):(Rt=mt,at=Nt,gt=Math.sqrt(A/2))}return new ht(Rt/gt,at/gt)}let K=[];for(let tt=0,dt=L.length,U=dt-1,Rt=tt+1;tt<dt;tt++,U++,Rt++)U===dt&&(U=0),Rt===dt&&(Rt=0),K[tt]=H(L[tt],L[U],L[Rt]);let ut=[],st,At=K.concat();for(let tt=0,dt=E.length;tt<dt;tt++){let U=E[tt];st=[];for(let Rt=0,at=U.length,gt=at-1,mt=Rt+1;Rt<at;Rt++,gt++,mt++)gt===at&&(gt=0),mt===at&&(mt=0),st[Rt]=H(U[Rt],U[gt],U[mt]);ut.push(st),At=At.concat(st)}for(let tt=0;tt<g;tt++){let dt=tt/g,U=l*Math.cos(dt*Math.PI/2),Rt=p*Math.sin(dt*Math.PI/2)+x;for(let at=0,gt=L.length;at<gt;at++){let mt=V(L[at],K[at],Rt);ot(mt.x,mt.y,-U)}for(let at=0,gt=E.length;at<gt;at++){let mt=E[at];st=ut[at];for(let Nt=0,yt=mt.length;Nt<yt;Nt++){let P=V(mt[Nt],st[Nt],Rt);ot(P.x,P.y,-U)}}}let rt=p+x;for(let tt=0;tt<z;tt++){let dt=u?V(y[tt],At[tt],rt):y[tt];_?(w.copy(F.normals[0]).multiplyScalar(dt.x),S.copy(F.binormals[0]).multiplyScalar(dt.y),T.copy(b[0]).add(w).add(S),ot(T.x,T.y,T.z)):ot(dt.x,dt.y,0)}for(let tt=1;tt<=d;tt++)for(let dt=0;dt<z;dt++){let U=u?V(y[dt],At[dt],rt):y[dt];_?(w.copy(F.normals[tt]).multiplyScalar(U.x),S.copy(F.binormals[tt]).multiplyScalar(U.y),T.copy(b[tt]).add(w).add(S),ot(T.x,T.y,T.z)):ot(U.x,U.y,f/d*tt)}for(let tt=g-1;tt>=0;tt--){let dt=tt/g,U=l*Math.cos(dt*Math.PI/2),Rt=p*Math.sin(dt*Math.PI/2)+x;for(let at=0,gt=L.length;at<gt;at++){let mt=V(L[at],K[at],Rt);ot(mt.x,mt.y,f+U)}for(let at=0,gt=E.length;at<gt;at++){let mt=E[at];st=ut[at];for(let Nt=0,yt=mt.length;Nt<yt;Nt++){let P=V(mt[Nt],st[Nt],Rt);_?ot(P.x,P.y+b[d-1].y,b[d-1].x+U):ot(P.x,P.y,f+U)}}}q(),Q();function q(){let tt=s.length/3;if(u){let dt=0,U=z*dt;for(let Rt=0;Rt<J;Rt++){let at=D[Rt];Pt(at[2]+U,at[1]+U,at[0]+U)}dt=d+g*2,U=z*dt;for(let Rt=0;Rt<J;Rt++){let at=D[Rt];Pt(at[0]+U,at[1]+U,at[2]+U)}}else{for(let dt=0;dt<J;dt++){let U=D[dt];Pt(U[2],U[1],U[0])}for(let dt=0;dt<J;dt++){let U=D[dt];Pt(U[0]+z*d,U[1]+z*d,U[2]+z*d)}}n.addGroup(tt,s.length/3-tt,0)}function Q(){let tt=s.length/3,dt=0;pt(L,dt),dt+=L.length;for(let U=0,Rt=E.length;U<Rt;U++){let at=E[U];pt(at,dt),dt+=at.length}n.addGroup(tt,s.length/3-tt,1)}function pt(tt,dt){let U=tt.length;for(;--U>=0;){let Rt=U,at=U-1;at<0&&(at=tt.length-1);for(let gt=0,mt=d+g*2;gt<mt;gt++){let Nt=z*gt,yt=z*(gt+1),P=dt+Rt+Nt,A=dt+at+Nt,G=dt+at+yt,B=dt+Rt+yt;Vt(P,A,G,B)}}}function ot(tt,dt,U){c.push(tt),c.push(dt),c.push(U)}function Pt(tt,dt,U){Ut(tt),Ut(dt),Ut(U);let Rt=s.length/3,at=v.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Zt(at[0]),Zt(at[1]),Zt(at[2])}function Vt(tt,dt,U,Rt){Ut(tt),Ut(dt),Ut(Rt),Ut(dt),Ut(U),Ut(Rt);let at=s.length/3,gt=v.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Zt(gt[0]),Zt(gt[1]),Zt(gt[3]),Zt(gt[1]),Zt(gt[2]),Zt(gt[3])}function Ut(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function Zt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Y_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qo[s.type]().fromJSON(s)),new i(n,t.options)}},q_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new ht(r,o),new ht(a,c),new ht(h,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],d=t[n*3+1],f=t[n*3+2],u=t[s*3],l=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-h)?[new ht(o,1-c),new ht(h,1-f),new ht(u,1-p),new ht(x,1-m)]:[new ht(a,1-c),new ht(d,1-f),new ht(l,1-p),new ht(g,1-m)]}};function Y_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Er=class i extends Zo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$o=class i extends Zo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Cr=class i extends Ee{constructor(t=new vn([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function h(d){let f=s.length/3,u=d.extractPoints(e),l=u.shape,p=u.holes;Ti.isClockWise(l)===!1&&(l=l.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Ti.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Ti.triangulateShape(l,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];l=l.concat(v)}for(let g=0,m=l.length;g<m;g++){let v=l[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],b=v[0]+f,_=v[1]+f,F=v[2]+f;n.push(b,_,F),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Z_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Z_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var $e=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,d=[],f=new I,u=new I,l=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let F=0;F<=e;F++){let S=F/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+b*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(S+_,1-b),v.push(h++)}d.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let b=d[m][v+1],_=d[m][v],F=d[m+1][v],S=d[m+1][v+1];(m!==0||o>0)&&l.push(b,_,S),(m!==n-1||c<Math.PI)&&l.push(_,F,S)}this.setIndex(l),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ss=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],d=new I,f=new I,u=new I;for(let l=0;l<=n;l++)for(let p=0;p<=s;p++){let x=p/s*r,g=l/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(p/s),h.push(l/n)}for(let l=1;l<=n;l++)for(let p=1;p<=s;p++){let x=(s+1)*l+p-1,g=(s+1)*(l-1)+p-1,m=(s+1)*(l-1)+p,v=(s+1)*l+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var li=class i extends Ee{constructor(t=new Ws(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,h=new ht,d=new I,f=[],u=[],l=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(l,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),v(),m()}function g(b){d=t.getPointAt(b/e,d);let _=o.normals[b],F=o.binormals[b];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,T=Math.sin(w),M=-Math.cos(w);c.x=M*_.x+T*F.x,c.y=M*_.y+T*F.y,c.z=M*_.z+T*F.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=d.x+n*c.x,a.y=d.y+n*c.y,a.z=d.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let F=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),w=(s+1)*b+_,T=(s+1)*(b-1)+_;p.push(F,S,T),p.push(S,w,T)}}function v(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)h.x=b/e,h.y=_/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Pi=class extends Ri{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rr=class extends Ri{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new ft(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function vo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-n;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,c=2*n-e;break;case Ph:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,l=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-l)*g+(1.5+l)*x+.5*p,_=l*g-l*x;for(let F=0;F!==a;++F)r[F]=m*o[d+F]+v*o[h+F]+b*o[c+F]+_*o[f+F];return r}},yl=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=(n-e)/(s-e),f=1-d;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[c+u]*d;return r}},vl=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vo(e,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vo(t.times,Array),values:vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case Zc:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&$_(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],d=t[a+1];if(h!==d&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,l=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let l=0;l!==n;++l)e[u+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Zc;var rs=class extends Ln{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ao;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Ln{};Ml.prototype.ValueTypeName="color";var bl=class extends Ln{};bl.prototype.ValueTypeName="number";var Sl=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let d=h+a;h!==d;h+=4)Fe.slerpFlat(r,0,o,h-a,o,h,c);return r}},Jo=class extends Ln{InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Ln{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ao;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Ln{};wl.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return h.push(d,f),this},this.removeHandler=function(d){let f=h.indexOf(d);return f!==-1&&h.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=h.length;f<u;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(d))return p}return null}}},J_=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:J_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ko=class extends Ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cc=new re,Nu=new I,Bu=new I,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zu=new re,lr=new I,lc=new I,El=class extends Qo{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lr.setFromMatrixPosition(t.matrixWorld),n.position.copy(lr),lc.copy(n.position),lc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(lc),n.updateMatrixWorld(),s.makeTranslation(-lr.x,-lr.y,-lr.z),zu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu)}},jo=class extends Ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new El}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Cl=class extends Qo{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gl="\\[\\]\\.:\\/",K_=new RegExp("["+Gl+"]","g"),Hl="[^"+Gl+"]",Q_="[^"+Gl.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",Hl),ty=/(WCOD+)?/.source.replace("WCOD",Q_),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),iy=new RegExp("^"+j_+ty+ey+ny+"$"),sy=["material","materials","bones","map"],Rl=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K_,"")}static parseTrackName(t){let e=iy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Rl;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Fi=Math.PI/180,we=(i,t,e)=>Math.min(e,Math.max(t,i)),sa=i=>Math.min(1,Math.max(0,i)),Me=(i,t,e)=>i+(t-i)*e,Wl=i=>i*i*(3-2*i),Li=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},Ui=(i,t)=>1-Math.exp(-i*t);function as(i,t,e,n=1,s=128){let r=document.createElement("canvas");r.width=Math.max(2,Math.round(i*s)),r.height=Math.max(2,Math.round(t*s));let o=r.getContext("2d");o.scale(s,s),e(o,i,t);let a=new ci(r);return a.colorSpace=Be,a.wrapS=a.wrapT=xr,a.anisotropy=n,a.userData.size=[i,t],a}function ra(i,t){if(!i)return null;let e=new Image;return e.onload=()=>{try{t(e)}catch{}},e.onerror=()=>{},e.decoding="async",e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),e}var ee=(i,t=.9,e)=>new Pi(Object.assign({color:i,roughness:t},e));function le(i,t,e,n=0,s=0,r=0,o=!0){let a=new Se(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var Ve=(i,t,e,n,s,r,o,a,c)=>le(i,new ai(e,n,s),t,r,o,a,c);function hi(i,t){i&&(i.traverse(e=>{e.geometry&&e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:e.material?[e.material]:[])n.map&&!(t&&t.has(n.map))&&n.map.dispose(),n.dispose()}),i.removeFromParent())}function Xl(i,t=6){let e=/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(i||"");if(!e)return null;let n=parseFloat(e[3]),s=parseFloat(e[4]);if(!(n>0&&s>0))return null;let r=i.replace(/<svg\b/,o=>o+` width="${Math.round(n*t)}" height="${Math.round(s*t)}"`);return r.indexOf("xmlns=")<0&&(r=r.replace(/<svg\b/,o=>o+' xmlns="http://www.w3.org/2000/svg"')),[r,n,s]}function ud(i,t,e,n){let s=Xl(i);if(!s)return null;let r=t*s[1]/s[2],o=new Pi({color:"#ffffff",roughness:1,alphaTest:.5,side:We}),a=new Se(new Wn(r,t),o);return a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,ra(s[0],c=>{if(!a.parent)return;let h=document.createElement("canvas");h.width=Math.round(s[1]*6),h.height=Math.round(s[2]*6),h.getContext("2d").drawImage(c,0,0,h.width,h.height);let d=new ci(h);d.colorSpace=Be,d.anisotropy=e,o.map=d,o.needsUpdate=!0,a.visible=!0,n()}),a.userData.w=r,a}var dd=(i,t=.45)=>{let e=new vn;for(let n=0;n<10;n++){let s=n*Math.PI/5+Math.PI/2,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},ry=[[0,-17],[3.2,-9.6],[9.6,-13],[7.8,-5.4],[15.4,-4.8],[10,.4],[14.6,4.8],[6.6,4.6],[5.8,13],[0,7.6],[-5.8,13],[-6.6,4.6],[-14.6,4.8],[-10,.4],[-15.4,-4.8],[-7.8,-5.4],[-9.6,-13],[-3.2,-9.6]];function oy(i){if(i==="ball")return new $e(.075,14,10).translate(0,-.085,0);let t=new vn;if(i==="flag")t.moveTo(-.1,0),t.lineTo(.1,0),t.lineTo(0,-.2),t.closePath();else if(i==="heart")t.moveTo(0,-.2),t.bezierCurveTo(-.15,-.11,-.16,-.03,-.12,0),t.bezierCurveTo(-.08,.03,-.02,.02,0,-.03),t.bezierCurveTo(.02,.02,.08,.03,.12,0),t.bezierCurveTo(.16,-.03,.15,-.11,0,-.2);else{if(i==="star")return new Cr(dd(.1)).translate(0,-.1,0);if(i==="flower")return new Xn(.085,20).translate(0,-.09,0);if(i==="leaf")ry.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*.0075,-n*.0075-.13)),t.closePath();else return null}return new Cr(t)}function fd(i,t,e){let n={solid:0,item:null,board:null,hang:null,strings:[],u:0,v:0,key:""},s=new ue;i.add(s);function r(){for(let a of n.strings)hi(a);n.strings=[],hi(n.item),n.item=null,n.board=null,hi(n.hang),n.hang=null,n.solid=0}function o(){let a=new ue,c=ee("#3E8A45",.9),h=ee("#347A3C",.9);le(a,new sn(.08,.1,.24,12),ee("#8B5A3C",.9),0,.12,0),[[.5,.62,.2],[.4,.56,.56],[.29,.5,.9]].forEach(([u,l,p],x)=>le(a,new Sr(u,l,24),x%2?h:c,0,p+l/2,0));let d=le(a,new Xs(dd(.12),{depth:.03,bevelEnabled:!1}),ee("#F5C843",.5,{emissive:"#F5C843",emissiveIntensity:.25}),0,1.47,-.015,!1);d.name="star";let f=["#E8505A","#F5C843","#7EC4E8","#FFFFFF"];return[[.3,.42,.5],[-.34,.5,2.2],[.1,.5,3.9],[.27,.8,1.3],[-.24,.82,3.2],[.02,.86,5.2],[.16,1.12,2.6],[-.15,1.14,.4]].forEach(([u,l,p],x)=>{let g=Math.abs(u)+.02;le(a,new $e(.052,12,8),ee(f[x%4],.45),Math.cos(p)*g,l,Math.sin(p)*g,!1)}),a}return n.set=(a,c,h,d)=>{if(r(),!!a){if(a.garland&&a.garland[0]){let[f,u]=a.garland,l=oy(f);l&&c.forEach(p=>{let x=new ue;x.position.z=.02,p.g.add(x),n.strings.push(x);let g=h*.05,m=h*.95,v=d-.1,b=.1+h*.03,_=new Ws(new I(g,v,.02),new I((g+m)/2,v-b*2,.02),new I(m,v,.02)),F=le(x,new li(_,24,.008,5),ee("#B9A79A",.9),0,0,0,!1);F.receiveShadow=!1;let S=u.map(w=>ee(w,.8,{side:We}));for(let w=1;w<11;w++){let T=_.getPoint(w/11),M=le(x,l,S[w%S.length],T.x,T.y,f==="ball"?.06:.03,!1);if(M.receiveShadow=!1,f==="flower"){let y=le(x,new Xn(.032,12),ee("#F5C04A",.8),T.x,T.y-.09,.034,!1);y.receiveShadow=!1}}x.traverse(w=>{w.castShadow=!1})})}if(a.item){let f=n.item=new ue;if(s.add(f),a.id==="christmas")f.add(o()),n.solid=.5;else{let u=Xl(a.item),l=u?1.05*u[2]/u[1]*1.08:1.2,p=n.board=ud(a.item,l,t,e);p&&(p.position.y=l/2-l*.04,f.add(p));let x=le(f,new Xn(.42,24),new _n({color:"#3A283C",transparent:!0,opacity:.16,depthWrite:!1}),0,.012,0,!1);x.rotation.x=-Math.PI/2,x.receiveShadow=!1,n.solid=.42}f.position.set(n.u,0,n.v)}if(a.hang&&c[0]){let f=Xl(a.hang),u=f?.42*f[2]/f[1]:.63,l=ud(a.hang,u,t,e);if(l){let p=n.hang=new ue;p.position.set(c[0].at(h/2-1.25),d-.46,.06),c[0].g.add(p),l.position.y=-u/2,p.add(l)}}e()}},n.place=(a,c)=>{n.u=a,n.v=c,n.item&&n.item.position.set(a,0,c)},n.update=(a,c,h,d)=>{let f=!1;if(n.board&&n.item){let u=Math.atan2(h.position.x-n.item.position.x,h.position.z-n.item.position.z);Math.abs(u-n.item.rotation.y)>.002&&(n.item.rotation.y=u)}return n.hang&&!d&&(n.hang.rotation.z=Math.sin(c*2.1)*.1,f=!0),f},n.dispose=()=>{r(),i.remove(s)},n}var Ni=3.35,ql=.14,de=.16,Bi={morning:{hemi:["#fff3e8","#f1e2d2",2.15],sun:["#ffd9b4",1.9,[.9,.62,.5]],fill:.45,lamp:0,glow:0},day:{hemi:["#ffffff","#f3ebdf",2.3],sun:["#fff6e6",1.9,[.5,.9,.75]],fill:.5,lamp:0,glow:0},evening:{hemi:["#ffd9bd","#d9a384",1.55],sun:["#ff9d5e",2.3,[-.95,.5,.5]],fill:.35,lamp:2.5,glow:.35},night:{hemi:["#98a4ea","#3a4078",1.4],sun:["#9db2ff",.7,[-.6,.9,.45]],fill:.15,lamp:13,glow:1}},pd={morning:["#FFC4A3","#CFE9FF"],day:["#9ED2F4","#DDF2FF"],evening:["#F3906A","#F9D29C"],night:["#141A3A","#323A74"]};function ay(i,t){let e=i.pc,n=(s,r,o)=>as(s,r,a=>{a.fillStyle=i.base,a.fillRect(0,0,s,r),a.fillStyle=e,o(a)},t);switch(i.pat){case"stripe":return n(.5,.5,s=>s.fillRect(.15,0,.2,.5));case"check":return n(1,1,s=>{s.fillRect(0,0,.5,1),s.fillRect(0,0,1,.5)});case"wood":return n(.7,.5,s=>s.fillRect(0,0,.035,.5));case"star":return n(1,1,s=>{for(let[r,o,a]of[[.25,.25,.05],[.75,.7,.034]]){s.beginPath();for(let c=0;c<10;c++){let h=c*Math.PI/5-Math.PI/2,d=c%2?a*.45:a;s.lineTo(r+Math.cos(h)*d,o+Math.sin(h)*d)}s.fill()}for(let[r,o]of[[.6,.2],[.2,.78]])s.beginPath(),s.arc(r,o,.018,0,7),s.fill()});case"heart":return n(.8,.8,s=>{for(let[r,o]of[[.22,.22],[.62,.62]])s.save(),s.translate(r,o),s.scale(.62,.62),s.beginPath(),s.moveTo(0,.1),s.bezierCurveTo(-.15,0,-.19,-.09,-.12,-.14),s.bezierCurveTo(-.07,-.175,-.02,-.14,0,-.1),s.bezierCurveTo(.02,-.14,.07,-.175,.12,-.14),s.bezierCurveTo(.19,-.09,.15,0,0,.1),s.fill(),s.restore()})}return n(.5,.5,s=>{s.beginPath(),s.arc(.25,.25,.06,0,7),s.fill()})}function cy(i,t){let e="rgba(120,80,40,.16)";return i.pat==="tile"?as(1,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,1,1),n.fillStyle=i.c2,n.fillRect(0,0,.5,.5),n.fillRect(.5,.5,.5,.5)},t):i.pat==="tatami"?as(2,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,2,1),n.fillStyle="rgba(90,110,50,.12)";for(let s of[.25,.5,.75])n.fillRect(0,s-.01,2,.02);n.fillStyle="rgba(90,110,50,.4)",n.fillRect(0,0,2,.023),n.fillRect(0,.977,2,.023),n.fillRect(0,0,.023,1),n.fillRect(1.977,0,.023,1)},t):i.pat==="plain"?as(.5,.5,n=>{n.fillStyle=i.c1,n.fillRect(0,0,.5,.5),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(.25,.25,.028,0,7),n.fill()},t):as(3,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,3,1),n.fillStyle=i.c2,n.globalAlpha=.28,n.fillRect(0,.5,1,.5),n.fillRect(1,0,2,.5),n.globalAlpha=1,n.fillStyle=e,n.fillRect(0,0,3,.018),n.fillRect(0,.982,3,.018),n.fillRect(0,.482,3,.036),n.fillRect(.982,0,.036,.5),n.fillRect(2.482,.5,.036,.5)},t)}function ly(i,t){return as(2,2,e=>{if(i.stripe){e.fillStyle=i.stripe[1],e.fillRect(0,0,2,2),e.fillStyle=i.stripe[0];for(let s=0;s<2;s+=.25)e.fillRect(s,0,.15,2);return}let n=i.id==="tricolore"?[[1,"#1F4FA3"],[.86,"#D9272E"],[.76,"#FFFFFF"],[.68,"#1F4FA3"]]:[[1,i.rings[2]],[.63,i.rings[1]],[.58,i.rings[0]]];for(let[s,r]of n)e.fillStyle=r,e.beginPath(),e.arc(1,1,s,0,7),e.fill()},t)}function md(i,t){let e=new Ko("#ffffff","#e9dccb",2),n=new Pr("#fff6e6",2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-4e-4,n.shadow.normalBias=.03;let s=new Pr("#ffffff",.6),r=new jo("#ffd08a",0,11,1.6);i.add(e,n,n.target,s,s.target,r);let o=256,a=292,c=document.createElement("canvas");c.width=o,c.height=a;let h=document.createElement("canvas");h.width=o,h.height=a;let d=document.createElement("canvas");d.width=o,d.height=a;let f=new ci(c);f.colorSpace=Be;let u=new Set([f]),l={n:5,tod:"day",room:null,shell:null,items:null,walls:[],posts:[],clock:null,lampShade:null,food:null,viewImg:null,weather:null,wAcc:0,frame:null,spots:{},obstacles:[],bed:{u:3.5,v:1.1,r:.9},season:null,dirty:!0,keys:{},lights:{hemi:e,sun:n,fill:s,lampLight:r}},p=l.season=fd(i,t,()=>{l.dirty=!0});function x(){let S=h.getContext("2d"),w=pd[l.tod]||pd.day,T=S.createLinearGradient(0,0,0,a),M=l.tod==="night";T.addColorStop(0,w[0]),T.addColorStop(1,w[1]),S.globalAlpha=1,S.fillStyle=T,S.fillRect(0,0,o,a);let y=(E,R,D,L,V)=>{S.globalAlpha=V,S.fillStyle=L,S.beginPath(),S.arc(E,R,D,0,7),S.fill(),S.globalAlpha=1};if(M){for(let E=0;E<26;E++)y((E*97+31)%o,(E*61+17)%(a*.8),E%3?1.6:2.3,"#FFFFFF",.8);y(198,62,30,"#F6F0C8",1),S.fillStyle=w[0],S.beginPath(),S.arc(184,55,28,0,7),S.fill()}else y(198,62,44,"#FFE6A1",.35),y(198,62,34,"#FFE6A1",1);if(S.globalAlpha=M?.15:.9,S.fillStyle="#FFFFFF",S.beginPath(),S.ellipse(84,190,50,19,0,0,7),S.fill(),S.beginPath(),S.ellipse(80,176,26,22,0,0,7),S.fill(),S.globalAlpha=1,l.viewImg){let E=Math.max(o/100,a/128),R=100*E,D=128*E;if(M){let L=d.getContext("2d");L.globalCompositeOperation="source-over",L.clearRect(0,0,o,a),L.drawImage(l.viewImg,(o-R)/2,a-D,R,D),L.globalCompositeOperation="source-atop",L.fillStyle="rgba(8,10,30,.5)",L.fillRect(0,0,o,a),S.drawImage(d,0,0)}else S.drawImage(l.viewImg,(o-R)/2,a-D,R,D)}g(0,0)}function g(S){let w=c.getContext("2d");w.globalAlpha=1,w.drawImage(h,0,0);let T=l.weather;if(!T){f.needsUpdate=!0;return}if(T==="rain"){w.strokeStyle="rgba(255,255,255,.55)",w.lineWidth=2,w.beginPath();for(let M=0;M<26;M++){let y=M*53%(o+60)-30,E=(M*89+S*520)%(a+60)-30;w.moveTo(y,E),w.lineTo(y-7,E+26)}w.stroke()}else{let M=T==="snow"?["#FFFFFF","#FFFFFF"]:T==="petals"?["#F9C6D3","#F4B4C6"]:["#E8705A","#F0A04B"],y=T==="snow"?26:T==="petals"?16:20;for(let E=0;E<22;E++){let R=(E*71+23)%o+Math.sin(S*.9+E)*(T==="snow"?5:9),D=(E*131%a+S*y*(1+E%3*.25))%(a+16)-8;w.fillStyle=M[E%2],w.beginPath(),T==="snow"?w.arc(R,D,E%2?3:4,0,7):w.ellipse(R,D,6.5,4.2,S*.8+E,0,7),w.fill()}}f.needsUpdate=!0}function m(S){hi(l.shell,u);let w=l.shell=new ue;i.add(w);let T=l.n,M=ee("#FFFFFF",.8),y=ee("#F3EDE4",.9),E=cy(S.floor,t);E.repeat.set(T/E.userData.size[0],T/E.userData.size[1]);let R=le(w,new Wn(T,T),ee("#ffffff",.92,{map:E}),T/2,0,T/2,!1);R.rotation.x=-Math.PI/2;let D=new ft(S.floor.c2).lerp(new ft("#6A4A34"),.28);Ve(w,ee(D,.95),T+de*2,ql,T+de*2,T/2,-ql/2-.002,T/2,!1);let L=ay(S.wall,t);L.repeat.set(T/L.userData.size[0],Ni/L.userData.size[1]);let V=ee("#ffffff",.95,{map:L}),z=[{id:"A",pos:[0,0,T],ry:Math.PI/2,at:rt=>T-rt},{id:"B",pos:[0,0,0],ry:0,at:rt=>rt},{id:"C",pos:[T,0,0],ry:-Math.PI/2,at:rt=>rt},{id:"D",pos:[T,0,T],ry:Math.PI,at:rt=>T-rt}],J=l.walls;l.walls=z.map((rt,q)=>{let Q=new ue;return Q.position.set(...rt.pos),Q.rotation.y=rt.ry,w.add(Q),le(Q,new ai(T,Ni,de),[y,y,y,y,V,y],T/2,Ni/2,-de/2,!1),Ve(Q,M,T,.1,de+.06,T/2,Ni+.05,-de/2,!1),Ve(Q,M,T,.17,.035,T/2,.085,.018,!1),{id:rt.id,g:Q,at:rt.at,k:J[q]?J[q].k:1,show:!0}});let[H,K,ut,st]=l.walls;{let rt=new ue;rt.position.set(H.at(T/2),1.7,0),H.g.add(rt),Ve(rt,M,2.04,1.78,.07,0,0,.035),le(rt,new Wn(1.78,1.52),new _n({map:f,toneMapped:!1}),0,0,.074,!1),Ve(rt,M,.07,1.52,.03,0,0,.08,!1),Ve(rt,M,1.78,.07,.03,0,0,.08,!1),Ve(rt,y,2.24,.1,.22,0,-.94,.11)}{let rt=new ue;rt.position.set(K.at(T*.26),2.2,.03),K.g.add(rt);let q=le(rt,new sn(.36,.36,.05,40),ee("#FFFFFF",.7),0,0,0);q.rotation.x=Math.PI/2,le(rt,new ss(.36,.042,10,48),ee("#F2B8C6",.7),0,0,.01);let Q=ee("#3A3147",.6),pt=new ue,ot=new ue;pt.position.z=ot.position.z=.034,rt.add(pt,ot),Ve(pt,Q,.046,.18,.016,0,.08,0,!1),Ve(ot,Q,.032,.27,.016,0,.125,.006,!1),le(rt,new $e(.03,12,8),ee("#EC6C8A",.6),0,0,.04,!1),l.clock={hour:pt,min:ot}}{let rt=new ue;rt.position.set(K.at(T*.58),1.72,0),rt.rotation.z=-.07,K.g.add(rt),Ve(rt,M,.95,.95,.06,0,0,.03);let q=ee("#ffffff",.9);le(rt,new Wn(.78,.78),q,0,0,.064,!1),Ve(rt,ee("#B9A79A",.8),.02,.2,.02,0,.57,.02,!1),l.frame={g:rt,mat:q,src:null},rt.visible=!1}{let rt=new ue;rt.position.set(ut.at(we(T*.6,1,T-1)),0,0),ut.g.add(rt),Ve(rt,M,1.28,2.5,.05,0,1.25,.025),Ve(rt,ee("#E7C49A",.85),1.1,2.36,.05,0,1.18,.045);let q=ee("#F2DBB9",.85);Ve(rt,q,.7,.74,.02,0,1.78,.075,!1),Ve(rt,q,.7,.8,.02,0,.72,.075,!1),le(rt,new $e(.06,14,10),ee("#F2B544",.35,{metalness:.5}),.4,1.22,.1)}{let rt=new ue;rt.position.set(st.at(we(T*.58,1.2,T-1.2)),1.55,0),st.g.add(rt),Ve(rt,ee("#FFFFFF",.85),1.6,.07,.36,0,0,.18),[["#EC6C8A",.36],["#6FABE3",.43],["#EFB443",.31]].forEach(([Q,pt],ot)=>Ve(rt,ee(Q,.8),.12,pt,.25,-.6+ot*.14,.035+pt/2,.17)),le(rt,new sn(.11,.085,.18,16),ee("#E08D6D",.85),.42,.125,.18);let q=ee("#7CC28F",.85);for(let Q of[-1,1]){let pt=le(rt,new $e(.12,14,10),q,.42+Q*.07,.33,.18);pt.scale.set(.7,1.25,.5),pt.rotation.z=-Q*.45}}for(let rt of l.walls)rt.g.traverse(q=>{q.castShadow=!1});l.posts=[[0,0,0,1],[T,0,1,2],[T,T,2,3],[0,T,3,0]].map(([rt,q,Q,pt])=>{let ot=Ve(w,y,de+.03,Ni+.1,de+.03,rt+(rt?de/2:-de/2),0,q+(q?de/2:-de/2),!1);return ot.geometry.translate(0,(Ni+.1)/2,0),{m:ot,a:l.walls[Q],b:l.walls[pt]}});let At=T*.75+1.6;Object.assign(n.shadow.camera,{left:-At,right:At,top:At,bottom:-At,near:1,far:60}),n.shadow.camera.updateProjectionMatrix(),n.target.position.set(T/2,0,T/2),s.target.position.set(T/2,1,T/2),l.keys.frame=null,l.keys.season=null}function v(S){hi(l.items,u);let w=l.items=new ue;i.add(w);let T=y=>{let E=new ue;return E.userData.id=y,w.add(E),E},M=l.it={};if(!S.rug.none){let y=M.rug=T("rug"),E=ly(S.rug,t);E.wrapS=E.wrapT=ii;let R=le(y,new Xn(1.9,64),ee("#ffffff",1,{map:E}),0,.014,0,!1);R.rotation.x=-Math.PI/2,le(y,new sn(1.9,1.9,.012,64,1,!0),ee(S.rug.stripe?S.rug.stripe[0]:S.rug.id==="tricolore"?"#1F4FA3":S.rug.rings[2],1),0,.008,0,!1)}{let y=M.bed=T("bed"),E=S.bed,R=le(y,new ss(.62,.25,18,44),ee(E.c,.95),0,.2,0);R.rotation.x=Math.PI/2,R.scale.z=.8;let D=le(y,new $e(.64,32,16),ee(E.i,1),0,.14,0,!1);D.scale.y=.26}{let y=M.bowl=T("bowl"),E=[[0,0],[.27,0],[.31,.04],[.37,.26],[.39,.29],[.36,.3],[.33,.27],[.3,.2],[0,.2]].map(D=>new ht(D[0],D[1]));le(y,new ns(E,36),ee("#6FC3AE",.55));let R=l.food=new ue;y.add(R),[[-.13,.02,"#C98A48"],[-.04,-.1,"#B57638"],[.09,-.08,"#C98A48"],[.15,.05,"#B57638"],[.02,.08,"#D39A5A"],[-.06,.14,"#B57638"]].forEach(([D,L,V])=>{let z=le(R,new $e(.085,14,10),ee(V,1),D,.215,L,!1);z.scale.y=.7}),R.visible=!!l.filled}{let y=M.plant=T("plant");le(y,new sn(.2,.14,.42,24),ee("#F1A889",.85),0,.21,0),le(y,new sn(.225,.225,.07,24),ee("#E08F70",.85),0,.42,0),le(y,new sn(.18,.18,.02,20),ee("#7A5A44",1),0,.45,0,!1);let E=ee("#7CC28F",.8),R=ee("#5FAE78",.8);[[0,.08,1.02,.34],[1.2,.5,.78,.3],[2.5,.42,.86,.3],[3.8,.55,.7,.28],[5,.3,.92,.3]].forEach(([D,L,V,z],J)=>{let H=new ue;H.position.y=.44,H.rotation.y=D,y.add(H);let K=new ue;K.rotation.z=-L,H.add(K),le(K,new $e(.5,14,12),J%2?R:E,0,V/2,0).scale.set(z,V,.12)})}{let y=M.lamp=T("lamp"),E=ee("#8C7A86",.6);le(y,new sn(.2,.22,.05,24),E,0,.025,0),le(y,new sn(.025,.025,1.2,10),E,0,.62,0),l.lampShade=ee("#FFF3D6",.9,{emissive:"#FFD890",emissiveIntensity:0,side:We}),le(y,new sn(.11,.25,.44,28,1,!0),l.lampShade,0,1.42,0)}}function b(S){let w=l.n,T=l.it,M={rug:[w/2,w/2],bed:[w-1.5,1.1],bowl:[1,w-1.5],plant:[.5,w-.5],lamp:[w-.5,.5],deco:[w*.4,.55]},y={};for(let E in M){let R=S&&S[E];y[E]=R&&isFinite(R.u)&&isFinite(R.v)?[we(R.u,0,w),we(R.v,0,w)]:M[E]}l.spots=y;for(let E of["rug","bed","bowl","plant","lamp"])T[E]&&(T[E].position.x=y[E][0],T[E].position.z=y[E][1]);r.position.set(y.lamp[0],1.42,y.lamp[1]),l.bed={u:y.bed[0],v:y.bed[1],r:.9},l.obstacles=[{id:"bowl",u:y.bowl[0],v:y.bowl[1],r:.42},{id:"plant",u:y.plant[0],v:y.plant[1],r:.3},{id:"lamp",u:y.lamp[0],v:y.lamp[1],r:.26}],p.place(y.deco[0],y.deco[1]),p.solid&&l.obstacles.push({id:"deco",u:y.deco[0],v:y.deco[1],r:p.solid})}function _(){let S=Bi[l.tod]||Bi.day,w=l.n;e.color.set(S.hemi[0]),e.groundColor.set(S.hemi[1]),e.intensity=S.hemi[2],n.color.set(S.sun[0]),n.intensity=S.sun[1];let T=new I(...S.sun[2]).normalize();n.position.set(w/2,0,w/2).addScaledVector(T,24),s.position.set(w/2,1,w/2).add(new I(-T.x,.5,-T.z).multiplyScalar(10)),s.intensity=S.fill,r.intensity=S.lamp,l.lampShade&&(l.lampShade.emissiveIntensity=S.glow),x()}l.tint=()=>{let S=y=>{let E=new ft(y.hemi[0]),R=new ft(y.hemi[1]),D=new ft(y.sun[0]);return L=>(E[L]+R[L])*.5*y.hemi[2]+D[L]*y.sun[1]*.3},w=S(Bi[l.tod]||Bi.day),T=S(Bi.day),M=y=>Math.min(1,w(y)/T(y));return new ft(M("r"),M("g"),M("b"))},l.set=S=>{l.room=S;let w=we(Math.round(S.n)||5,3,12),T=l.keys,M=JSON.stringify,y=M([w,S.wall,S.floor]),E=M([S.rug,S.bed]),R=M([S.view||""]),D=M([w,S.season||null]),L=!1;if(T.shell!==y&&(l.n=w,m(S),T.shell=y,L=!0),(T.items!==E||!l.items)&&(v(S),T.items=E,L=!0),T.view!==R){T.view=R,l.viewImg=null,L=!0;let V=R;S.view&&ra(S.view,z=>{T.view===V&&(l.viewImg=z,x(),l.dirty=!0)})}T.season!==D&&(T.season=D,p.set(S.season||null,l.walls,l.n,Ni)),l.weather=S.season&&S.season.weather||null,b(S.spots),S.tod&&S.tod!==l.tod&&(l.tod=S.tod,L=!0),L&&_(),l.setPhoto(S.photo||null),l.dirty=!0},l.setTod=S=>{S&&S!==l.tod&&Bi[S]&&(l.tod=S,_(),l.dirty=!0)},l.setBowl=S=>{l.filled=!!S,l.food&&(l.food.visible=l.filled),l.dirty=!0},l.setPhoto=S=>{let w=l.frame;if(!w||l.keys.frame===S||(l.keys.frame=S,w.mat.map&&(w.mat.map.dispose(),w.mat.map=null,w.mat.needsUpdate=!0),w.g.visible=!1,!S))return;let T=new Image;T.onload=()=>{if(l.keys.frame!==S||l.frame!==w)return;let M=document.createElement("canvas"),y=Math.min(T.naturalWidth,T.naturalHeight)||1;M.width=M.height=256;try{M.getContext("2d").drawImage(T,(T.naturalWidth-y)/2,(T.naturalHeight-y)/2,y,y,0,0,256,256)}catch{return}let E=new ci(M);E.colorSpace=Be,w.mat.map=E,w.mat.needsUpdate=!0,w.g.visible=!0,l.dirty=!0},T.onerror=()=>{},T.src=S};let F=-1;return l.update=(S,w,T,M,y)=>{let E=l.n,R=T.position,D=.35,L=!1;l.walls.forEach((J,H)=>{J.show=H===0?R.x>D:H===1?R.z>D:H===2?R.x<E-D:R.z<E-D;let K=J.show?1:0;Math.abs(J.k-K)>.002?(J.k=y||M?K:Me(J.k,K,Ui(S,12)),L=!0):J.k=K,J.g.scale.y=Math.max(.001,J.k),J.g.visible=J.k>.01});for(let J of l.posts){let H=Math.max(J.a.k,J.b.k);J.m.scale.y=Math.max(.001,H),J.m.visible=H>.01}let V=new Date,z=V.getMinutes();if(l.clock&&z!==F){F=z;let J=V.getHours()%12+z/60;l.clock.min.rotation.z=-z/60*Math.PI*2,l.clock.hour.rotation.z=-J/12*Math.PI*2,L=!0}return l.weather&&!M&&(l.wAcc+=S,l.wAcc>.066&&(l.wAcc=0,g(w),L=!0)),p.update(S,w,T,M)&&(L=!0),l.dirty&&(l.dirty=!1,L=!0),L},l.framePts=()=>{let S=l.n,w=[],T=Ni+.12;for(let D of[-de,S+de])for(let L of[-de,S+de])w.push(new I(D,-ql,L));let[M,y,E,R]=l.walls;return M&&M.show&&w.push(new I(-de,T,-de),new I(-de,T,S+de)),y&&y.show&&w.push(new I(-de,T,-de),new I(S+de,T,-de)),E&&E.show&&w.push(new I(S+de,T,-de),new I(S+de,T,S+de)),R&&R.show&&w.push(new I(-de,T,S+de),new I(S+de,T,S+de)),w},l.dispose=()=>{hi(l.shell,u),hi(l.items,u),p.dispose(),l.frame&&l.frame.mat.map&&l.frame.mat.map.dispose(),f.dispose(),i.remove(e,n,n.target,s,s.target,r),n.shadow.map&&n.shadow.map.dispose()},l}var Fr=24,cs=45*Fi,oa=30*Fi,gd=6*Fi,xd=80*Fi,Yn=1.6,hy=.7;function _d(i){let t=new Ze(Fr,1,1,160),e=new Ze(Fr,1,1,400),n=new I,s=new I,r=new I,o=new I,a=Math.tan(Fr*Fi/2),c={cam:t,az:cs,el:oa,z:0,W:1,H:1,cur:{az:cs,el:oa,d:30,t:new I(2.5,1.2,2.5),ready:!1},fit:{c:new I,d:30},pad:{x:12,top:16,bottom:22}},h=(u,l,p)=>p.set(Math.sin(u)*Math.cos(l),Math.sin(l),Math.cos(u)*Math.cos(l));c.resize=(u,l)=>{c.W=Math.max(1,u),c.H=Math.max(1,l),t.aspect=c.W/c.H,t.updateProjectionMatrix()},c.orbit=(u,l)=>{c.az+=u,c.el=we(c.el+l,gd,xd)},c.turn=u=>{let l=Math.round((c.az-cs)/(Math.PI/2));c.az=cs+(l+(u>0?1:-1))*Math.PI/2},c.setView=(u,l)=>{u!=null&&(c.az=u),l!=null&&(c.el=we(l,gd,xd))},c.snap=()=>{c.cur.ready=!1},c.quarter=()=>(Math.round((cs-c.az)/(Math.PI/2))%4+4)%4,c.setQuarter=u=>{c.az+=Li(cs-(Math.round(+u||0)%4+4)%4*Math.PI/2,c.az),c.el=oa};function d(u,l){let p=i.framePts(),x=i.n,g=c.fit.c.set(x/2,3.35*.3,x/2),m=1-2*c.pad.x/c.W,v=1-2*c.pad.top/c.H,b=1-2*c.pad.bottom/c.H;e.aspect=c.W/c.H,e.updateProjectionMatrix(),h(u,l,o);let _=30;for(let F=0;F<3;F++){let S=2,w=300,T=0,M=0,y=0,E=0,R=D=>{e.position.copy(g).addScaledVector(o,D),e.lookAt(g),e.updateMatrixWorld(),T=y=9,M=E=-9;for(let L of p)n.copy(L).project(e),T=Math.min(T,n.x),M=Math.max(M,n.x),y=Math.min(y,n.y),E=Math.max(E,n.y);return T>=-m&&M<=m&&y>=-b&&E<=v};for(let D=0;D<18;D++){let L=(S+w)/2;R(L)?w=L:S=L}_=w,R(_),s.setFromMatrixColumn(e.matrixWorld,0),r.setFromMatrixColumn(e.matrixWorld,1),g.addScaledVector(s,(T+M)/2*_*a*e.aspect).addScaledVector(r,((y+E)/2-(v-b)/2)*_*a)}return c.fit.d=_,c.fit}let f=new I;return c.update=(u,l,p)=>{let x=d(c.az,c.el),g=Math.min(x.d,Yn*1.05/(2*a*(c.W/c.H)*.54)),m=we(c.z,0,1),v=c.cur,b=Math.exp(Me(Math.log(x.d),Math.log(g),m));f.copy(x.c).lerp(n.set(l.u,Yn*hy+(l.y||0),l.v),m);let _=v.ready&&!p?Ui(u,9):1,F=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;v.az=Me(v.az,c.az,_),v.el=Me(v.el,c.el,_),v.d=Me(v.d,b,_),v.t.lerp(f,_),v.ready=!0,h(v.az,v.el,o),t.position.copy(v.t).addScaledVector(o,v.d),t.lookAt(v.t),t.updateMatrixWorld();let S=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;return Math.abs(S-F)>1e-4||Math.abs(c.az-v.az)>.001||Math.abs(b-v.d)>.001},c.yawFrom=(u,l)=>Math.atan2(t.position.x-u,t.position.z-l),c.elevFrom=(u,l,p)=>Math.atan2(t.position.y-l,Math.hypot(t.position.x-u,t.position.z-p)),c.project=(u,l,p,x)=>{n.set(u,l,p).applyMatrix4(t.matrixWorldInverse);let g=-n.z;return n.applyMatrix4(t.projectionMatrix),x.x=(n.x+1)/2*c.W,x.y=(1-n.y)/2*c.H,x.z=g,x},c.ppu=u=>c.H/(2*a*Math.max(.5,u)),c.depthOf=(u,l,p)=>-n.set(u,l,p).applyMatrix4(t.matrixWorldInverse).z,c.turned=()=>Math.abs(Li(c.az,cs))>.05||Math.abs(c.el-oa)>.05,c}var vh={};Sh(vh,{PET_ID_LAYER:()=>ca,__dbg:()=>cv,disposePet3D:()=>wa,makePet3D:()=>yh,petGain:()=>gh,petIdMaterial:()=>Nr,poseDaizu:()=>Ta,setPetGain:()=>xh,setPetTint:()=>mh,setPetView:()=>Bd});function vd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ee,h=0;for(let d=0;d<i.length;++d){let f=i[d],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,d),h+=l}}if(e){let d=0,f=[];for(let u=0;u<i.length;++u){let l=i[u].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+d);d+=i[u].attributes.position.count}c.setIndex(f)}for(let d in r){let f=yd(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,f)}for(let d in o){let f=o[d][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<f;++u){let l=[];for(let x=0;x<o[d].length;++x)l.push(o[d][x][u]);let p=yd(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(p)}}return c}function yd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let d=i[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let o=new t(r),a=new ve(o,e,n),c=0;for(let h=0;h<i.length;++h){let d=i[h];if(d.isInterleavedBufferAttribute){let f=c/e;for(let u=0,l=d.count;u<l;u++)for(let p=0;p<e;p++){let x=d.getComponent(u,p);a.setComponent(u+f,p,x)}}else o.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}var aa=ju.smoothstep,bd="#3A2A3A",uy=.0085,Zl=.42,dy=.05,$l=.3,Lr=.7,Sd=(i,t,e)=>Math.min(e,Math.max(t,i)),fy=i=>Sd(i||0,0,1),wd=(()=>{let i=Ur(bd);return`vec3( ${(i[0]/255).toFixed(4)}, ${(i[1]/255).toFixed(4)}, ${(i[2]/255).toFixed(4)} )`})(),py=`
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
`.replace("__LIT__",Zl.toFixed(3)).replace("__SHADE__",dy.toFixed(3)).replace("__FILL__",$l.toFixed(3)).replace("__VIEW__","0.7");var my=`
{
	float inkK = petInk();
	if ( inkK > 0. ){
		vec3 inkC = pow( max( diffuseColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) );
		inkC = pow( mix( inkC, ${wd}, .5 ), vec3( 2.2 ) );
		outgoingLight = mix( outgoingLight, inkC * uTint, inkK );
	}
}
`,gy=`
{
	vec3 petL = outgoingLight * uGain / max( diffuseColor.rgb, vec3( .003 ) );
	outgoingLight = diffuseColor.rgb * pow( petL, vec3( ${Lr.toFixed(3)} ) );
}
`;var ca=2;function Ur(i){i=String(i).replace("#",""),i.length===3&&(i=i.split("").map(e=>e+e).join(""));let t=parseInt(i,16);return[t>>16&255,t>>8&255,t&255]}function Td(i,t,e){return"#"+[i,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}function Ad(i,t,e){let n=Ur(i),s=Ur(t);return Td(n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e,n[2]+(s[2]-n[2])*e)}function xy(i){let[t,e,n]=Ur(i).map(s=>(s/=255,s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)));return .2126*t+.7152*e+.0722*n}var _y=(i,t)=>Ad(i,"#ffffff",t);function yy(i,t,e){let n=i.attributes.normal,s=new I,r=new I;for(let o=0;o<=e;o++){let a=o*(t+1),c=a+t;if(o===0||o===e){for(let h=a;h<=c;h++)n.setXYZ(h,0,o===0?1:-1,0);continue}s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z)}}function vy(i,t,e,n){let s=new $e(1,i,t),r=s.attributes.position,o=new I,a=new ft,c=n?new Float32Array(r.count*3):null;for(let h=0;h<r.count;h++)if(o.fromBufferAttribute(r,h).normalize(),n&&(n(o.x,o.y,o.z,a),a.toArray(c,h*3)),e){let d=e(o.x,o.y,o.z);r.setXYZ(h,o.x*d,o.y*d,o.z*d)}return n&&s.setAttribute("color",new ve(c,3)),s}function My(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=Math.sqrt(1-r*r),a=s*n+t+.3*Math.sin(s*7.3+t);e.push([o*Math.cos(a),r,o*Math.sin(a)])}return e}function by(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let o=0;o<i;o++){let a=1-2*(o+.5)/i,c=Math.sqrt(1-a*a),h=o*n+t;e.push([c*Math.cos(h),a,c*Math.sin(h)])}let s=Math.sqrt(4*Math.PI/(.866*i))*.62,r=Math.cos(Math.min(3,s));return(o,a,c)=>{let h=.3;for(let d of e){let f=o*d[0]+a*d[1]+c*d[2];if(f>r){let u=Math.acos(Math.min(1,f))/s,l=1-u*u;l>h&&(h=l)}}return Math.sqrt(h)}}function Sy(i,t,e,n,s,r,o=.18){let a=(i-e)/s,c=(t-n)/r;return 1-aa(a*a+c*c,1-o,1+o)}function wy(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,h=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)),d=i-e-o*h,f=t-n-a*h;return Math.sqrt(d*d+f*f)}function Ed(i,t,e,n,s){let r=new Ii(e.map(a=>new I(...a))),o=new Se(new li(r,8,n,5,!1),s);return t.add(o),o}function Ty(i,t,e,n,s){Ed(i,t,e,n,s);for(let r of[e[0],e[e.length-1]])i.dot(t,s,r[0],r[1],r[2],n,n,n)}function Ay(i,t,e){let n=i.geometry=i.geometry.clone(),s=n.attributes.position,r=n.attributes.normal,o=i.position,a=i.scale,c=new I,h=new I;for(let d=0;d<s.count;d++)c.set((o.x+s.getX(d)*a.x)/t[0]**2,(o.y+s.getY(d)*a.y)/t[1]**2,(o.z+s.getZ(d)*a.z)/t[2]**2).normalize(),h.set(r.getX(d)/a.x,r.getY(d)/a.y,r.getZ(d)/a.z).normalize().lerp(c,e).normalize(),r.setXYZ(d,h.x*a.x,h.y*a.y,h.z*a.z);return i}function Ey(i,t,e,n,s){let r=new Ii(i.map(f=>new I(...f))),o=new li(r,t,1,e,!1),a=o.attributes.position,c=o.attributes.normal,h=[],d=new ft;for(let f=0;f<=t;f++){let u=f/t,l=r.getPointAt(u);for(let p=0;p<=e;p++){let x=f*(e+1)+p,g=n(u,p/e);a.setXYZ(x,l.x+c.getX(x)*g,l.y+c.getY(x)*g,l.z+c.getZ(x)*g),s(u,p/e,d),d.toArray(h,x*3)}}o.setAttribute("color",new Yt(h,3)),o.computeVertexNormals();for(let f=0;f<=t;f++){let u=f*(e+1),l=u+e,p=c.getX(u)+c.getX(l),x=c.getY(u)+c.getY(l),g=c.getZ(u)+c.getZ(l),m=Math.hypot(p,x,g)||1;c.setXYZ(u,p/m,x/m,g/m),c.setXYZ(l,p/m,x/m,g/m)}return o}function Cy(i,t,e){i.updateMatrixWorld(!0);let n=new re,s=new re,r=new Set;for(let c of t){s.copy(c.matrixWorld).invert();let h=new Map,d=[],f=u=>{for(let l of u.children)if(!(t.has(l)||e.has(l))){if(l.isMesh){let p=l.geometry.clone();r.add(l.geometry),p.applyMatrix4(n.multiplyMatrices(s,l.matrixWorld)),p.deleteAttribute("uv"),Yl(p,l.userData.pid);let x=l.material.uuid+(p.attributes.color?"|c":"");h.has(x)||h.set(x,{mat:l.material,geos:[]}),h.get(x).geos.push(p.index?p:p.setIndex([...Array(p.attributes.position.count).keys()])),d.push(l)}f(l)}};f(c);for(let u of d)u.removeFromParent();for(let{mat:u,geos:l}of h.values()){let p=l.length===1?l[0]:vd(l,!1);l.length>1&&l.forEach(g=>g.dispose());let x=new Se(p,u);x.castShadow=!u.transparent,x.receiveShadow=!1,c.add(x)}}let o=[];i.traverse(c=>{c!==i&&!c.isMesh&&!t.has(c)&&c.children.length===0&&o.push(c)}),o.forEach(c=>c.removeFromParent());for(let c of e)c.traverse(h=>{h.isMesh&&(r.add(h.geometry),h.geometry=Yl(h.geometry.clone(),h.userData.pid))});let a=new Set;i.traverse(c=>{c.geometry&&a.add(c.geometry)});for(let c of r)a.has(c)||c.dispose()}function Cd(i){let t=new Set;i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose());let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n)t.has(s)||(t.add(s),s.dispose())}),i.removeFromParent()}function Ry(i){let t=(e,n)=>{n=e.userData.pid??n,e.isMesh&&(e.userData.pid=n);for(let s of e.children)t(s,n)};t(i,1)}function Yl(i,t){return i.setAttribute("pid",new ve(new Float32Array(i.attributes.position.count).fill(t||1),1)),i}function Iy(i,t){let e=new I,n=new I,s=new I;for(let r of i.children){if(!r.isMesh||!r.material.isMeshToonMaterial)continue;let o=r.geometry,a=o.attributes.position,c=o.attributes.normal;o.setAttribute("normal0",c.clone());for(let h=0;h<a.count;h++){e.set(a.getX(h)/t[0],a.getY(h)/t[1],a.getZ(h)/t[2]).normalize();let d=.9*aa(e.z,0,.45)*(1-aa(e.y,.55,.9));d<=0||(n.fromBufferAttribute(c,h).lerp(s.set(e.x*.4,.3,1).normalize(),d).normalize(),c.setXYZ(h,n.x,n.y,n.z))}}}var Md=new ft;function Rd(i,t){let e=i.userData.ink;if(e){e.uTint.value.copy(t),Md.setRGB(Math.pow(t.r,Lr),Math.pow(t.g,Lr),Math.pow(t.b,Lr));for(let n of i.userData.flats||[])n.mat.color.copy(n.base).multiply(Md)}}function Id(i,t,e,n,s,r=0){let o=a=>Math.PI/Math.max(.001,(i[a]+t[a])*.5*e+Zl*n[a]*s+$l*r);return new ft(o("r"),o("g"),o("b"))}function Pd(i,t){let e=i.userData.ink;e&&e.uGain.value.copy(t)}var $s={TOON_PARS:py,SOFT_MAIN:gy,INK_MAIN:my,INK_GLSL:wd,INK:bd,LINE_W:uy,SOFT:Lr,LIT:Zl,FILL:$l,SS:aa,clamp:Sd,clamp01:fy,rgb:Ur,hex:Td,mixHex:Ad,lumHex:xy,lightenHex:_y,fixSeam:yy,ball:vy,sphereDots:My,puffField:by,ell:Sy,seg:wy,stroke:Ed,arc:Ty,faceNormals:Ay,tube:Ey,bake:Cy,stampPids:Ry,pidAttr:Yl,flattenFace:Iy};var{TOON_PARS:Py,SOFT_MAIN:Dy,INK_MAIN:Fy,INK_GLSL:Ly,INK:Uy,LINE_W:Ld,mixHex:Ny}=$s;var By=`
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
`;function la(i,t,e,n){let s=new Rr(Object.assign({toneMapped:!1},i));return s.userData.line=!!e,n&&(s.defines=Object.assign(s.defines||{},{PET_DEPTH_INK:""})),s.onBeforeCompile=r=>{r.uniforms.uGain=t.uGain,r.fragmentShader=r.fragmentShader.replace("#include <lights_toon_pars_fragment>",Py).replace("#include <opaque_fragment>",Dy+(e?Fy:"")+"#include <opaque_fragment>"),e&&(Object.assign(r.uniforms,{tId:t.tId,uInv:t.uInv,uR:t.uR,uTint:t.uTint,uZk:t.uZk}),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>"+By))},s.customProgramCacheKey=()=>"uchinoko3-toon"+(e?"-ink":"")+(n?"-z":""),s}var Fd=null;function Nr(){return Fd||(Fd=new yn({side:We,uniforms:{uZ:{value:new ht(0,1)}},vertexShader:`attribute float pid;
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
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }`}))}function Ud(i=1){let t={tId:{value:null},uInv:{value:new ht(1,1)},uR:{value:0},uTint:{value:new ft(1,1,1)},uThick:{value:Ld},uGain:{value:new ft(1,1,1)},uZk:{value:.02}},e=[],n=new Map,s=new $e(1,16,12),r=new $e(1,10,8),o={ink:t,flats:e,sphere:s,tiny:r,seg:a=>Math.max(8,Math.round(a*i/2)*2),std(a,c=.9,h=0,d=!0){let f=a+"|"+d;return n.has(f)||n.set(f,la({color:a},t,d)),n.get(f)},plain(a){return o.std(a,.9,0,!1)},flat(a,c=1){let h="flat|"+a+"|"+c;if(!n.has(h)){let d=new _n({color:a,transparent:c<1,opacity:c,depthWrite:c>=1,toneMapped:!1});n.set(h,d),e.push({mat:d,base:d.color.clone()})}return n.get(h)},paint:la({vertexColors:!0},t,!0),cloth:la({vertexColors:!0,side:We},t,!0),skin:la({vertexColors:!0},t,!0,!0),add(a,c,h,d=0,f=0,u=0,l=1,p=l,x=l){let g=new Se(c,h);return g.position.set(d,f,u),g.scale.set(l,p,x),g.castShadow=!0,g.receiveShadow=!1,a.add(g),g},oval(a,c,h,d,f,u,l,p){return o.add(a,s,c,h,d,f,u,l,p)},dot(a,c,h,d,f,u,l,p){return o.add(a,r,c,h,d,f,u,l,p)},group(a,c=0,h=0,d=0,f){let u=new ue;return u.position.set(c,h,d),f&&(u.name=f),a.add(u),u}};return o}function Nd(i,t){let e=new Map,n=(o,a)=>(o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uThick:t.uThick,uTint:t.uTint,tId:t.tId,uInv:t.uInv,uR:t.uR}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ vec3 c = pow( max( vColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) ); diffuseColor.rgb *= pow( mix( c, ${Ly}, .5 ), vec3( 2.2 ) ); }
#endif
diffuseColor.rgb *= uTint;`)},o.customProgramCacheKey=()=>a?"uchinoko3-hull-n0":"uchinoko3-hull",o),s=(o,a)=>{let c=(o.vertexColors?"paint":o.color.getHexString())+(a?"|n0":"");return e.has(c)||e.set(c,n(o.vertexColors?new _n({vertexColors:!0,side:Xe,toneMapped:!1}):new _n({color:Ny("#"+o.color.getHexString(),Uy,.5),side:Xe,toneMapped:!1}),a)),e.get(c)},r=[];i.traverse(o=>{!o.isMesh||!o.material.isMeshToonMaterial||(o.layers.enable(ca),o.material.userData.line&&r.push(o))});for(let o of r){let a=s(o.material,!!o.geometry.attributes.normal0),c;o.isSkinnedMesh?(c=new Hs(o.geometry,a),c.bind(o.skeleton,o.bindMatrix),c.frustumCulled=!1):c=new Se(o.geometry,a),c.name="line",c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},o.add(c)}}function Bd(i,t,e,n,s,r=.9,o=0,a=1,c=.034){let h=i.userData.ink;if(!h)return;let d=Math.max(Ld*i.scale.x,r/Math.max(1e-6,s));h.uThick.value=d,h.uR.value=t?1.25*d*s:0,h.tId.value=t,h.uInv.value.set(1/Math.max(1,e),1/Math.max(1,n));let f=Math.max(.001,a-o);Nr().uniforms.uZ.value.set(o,1/f),h.uZk.value=Math.max(3.6/255,c*i.scale.x/f)}var An=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function ui(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,h=Math.sqrt(o*o+a*a+c*c);if(h<1e-5)return-Math.min(n,s,r);let d=o/n,f=a/s,u=c/r;return h*(h-1)/Math.sqrt(d*d+f*f+u*u)}function Jl(i,t,e,n,s,r,o){let a=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],d=a*a+c*c+h*h,f=r-o,u=d-f*f,l=1/d,p=i-n[0],x=t-n[1],g=e-n[2],m=p*a+x*c+g*h,v=m-d,b=p*d-a*m,_=x*d-c*m,F=g*d-h*m,S=b*b+_*_+F*F,w=m*m*d,T=v*v*d,M=Math.sign(f)*f*f*S;return Math.sign(v)*u*T>M?Math.sqrt(S+T)*l-o:Math.sign(m)*u*w<M?Math.sqrt(S+w)*l-r:(Math.sqrt(S*u*l)+m*f)*l-r}function zi(i,t,e,n,s,r){let o=i(t+s,e-s,n-s),a=i(t-s,e-s,n+s),c=i(t-s,e+s,n-s),h=i(t+s,e+s,n+s),d=o-a-c+h,f=-o-a+c+h,u=-o+a-c+h,l=Math.sqrt(d*d+f*f+u*u)||1;return r[0]=d/l,r[1]=f/l,r[2]=u/l,r[3]=l/(4*s),r[4]=(o+a+c+h)*.25,r}function zd(i,t,e,n,s=4){let r=[0,1,2].map(R=>Math.max(s,Math.ceil((e[R]-t[R])/n/s)*s)),o=r[0]+1,a=r[1]+1,c=o*a,h=r[2]+1,d=new Float32Array(c*h).fill(NaN),f=(R,D,L)=>{let V=R+D*o+L*c,z=d[V];return z!==z&&(z=d[V]=i(t[0]+R*n,t[1]+D*n,t[2]+L*n)),z},u=r[0],l=r[1],p=r[2],x=u*l,g=new Int32Array(x*p).fill(-1),m=[],v=(R,D,L)=>{R>=0&&D>=0&&L>=0&&R<u&&D<l&&L<p&&g[R+D*u+L*x]===-1&&m.push(R,D,L)};for(let R=0;R<=p;R+=s)for(let D=0;D<=l;D+=s)for(let L=0;L<=u;L+=s){let V=f(L,D,R)<0;if(L<u&&f(L+s,D,R)<0!==V){for(let z=L;z<L+s;z++)if(f(z+1,D,R)<0!==V){v(z,Math.min(D,l-1),Math.min(R,p-1));break}}if(D<l&&f(L,D+s,R)<0!==V){for(let z=D;z<D+s;z++)if(f(L,z+1,R)<0!==V){v(Math.min(L,u-1),z,Math.min(R,p-1));break}}if(R<p&&f(L,D,R+s)<0!==V){for(let z=R;z<R+s;z++)if(f(L,D,z+1)<0!==V){v(Math.min(L,u-1),Math.min(D,l-1),z);break}}}let b=[],_=new Float64Array(8),F=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],S=[[85,-1,0,0],[170,1,0,0],[51,0,-1,0],[204,0,1,0],[15,0,0,-1],[240,0,0,1]];for(;m.length;){let R=m.pop(),D=m.pop(),L=m.pop(),V=L+D*u+R*x;if(g[V]!==-1)continue;let z=0;for(let st=0;st<8;st++)(_[st]=f(L+(st&1),D+(st>>1&1),R+(st>>2)))<0&&(z|=1<<st);if(z===0||z===255){g[V]=-2;continue}let J=0,H=0,K=0,ut=0;for(let[st,At]of F){if((z>>st&1)===(z>>At&1))continue;let rt=_[st]/(_[st]-_[At]);J+=(st&1)+((At&1)-(st&1))*rt,H+=(st>>1&1)+((At>>1&1)-(st>>1&1))*rt,K+=(st>>2)+((At>>2)-(st>>2))*rt,ut++}g[V]=b.length/3,b.push(t[0]+(L+J/ut)*n,t[1]+(D+H/ut)*n,t[2]+(R+K/ut)*n);for(let[st,At,rt,q]of S){let Q=z&st;Q!==0&&Q!==st&&v(L+At,D+rt,R+q)}}let w=[],T=0,M=new Float32Array(b),y=(R,D,L,V,z)=>{if(R<0||D<0||L<0||V<0){T++;return}if(z){let K=D;D=V,V=K}let J=(M[R*3]-M[L*3])**2+(M[R*3+1]-M[L*3+1])**2+(M[R*3+2]-M[L*3+2])**2,H=(M[D*3]-M[V*3])**2+(M[D*3+1]-M[V*3+1])**2+(M[D*3+2]-M[V*3+2])**2;J<=H?w.push(R,D,L,R,L,V):w.push(R,D,V,D,L,V)},E=(R,D,L)=>R<0||D<0||L<0||R>=u||D>=l||L>=p?-1:g[R+D*u+L*x];for(let R=0;R<p;R++)for(let D=0;D<l;D++)for(let L=0;L<u;L++){if(g[L+D*u+R*x]<0)continue;let V=d[L+D*o+R*c],z=d[L+1+D*o+R*c],J=d[L+(D+1)*o+R*c],H=d[L+D*o+(R+1)*c];V<0!=z<0&&y(E(L,D-1,R-1),E(L,D,R-1),E(L,D,R),E(L,D-1,R),!(V<0)),V<0!=J<0&&y(E(L-1,D,R-1),E(L-1,D,R),E(L,D,R),E(L,D,R-1),!(V<0)),V<0!=H<0&&y(E(L-1,D-1,R),E(L,D-1,R),E(L,D,R),E(L-1,D,R),!(V<0))}return T&&console.warn("meshSDF: \u3042\u306A\u304C \u3042\u308A\u307E\u3059",T),{pos:M,idx:new Uint32Array(w),holes:T}}function Od(i,t,e,n=1){let s=[0,0,0,0,0];for(let r=0;r<n;r++)for(let o=0;o<i.length;o+=3){let a=i[o],c=i[o+1],h=i[o+2];zi(t,a,c,h,e,s);let d=Math.max(-e*2,Math.min(e*2,s[4]/Math.max(.35,s[3])));i[o]=a-s[0]*d,i[o+1]=c-s[1]*d,i[o+2]=h-s[2]*d}}function kd(i,t,e,n){let{pos:s,idx:r}=i,o=s.length/3,a=new Float32Array(s.length),c=n?new Float32Array(s.length):null,h=[0,0,0,0,0],d=new ft;for(let u=0;u<o;u++){let l=s[u*3],p=s[u*3+1],x=s[u*3+2];zi(t,l,p,x,e,h),a[u*3]=h[0],a[u*3+1]=h[1],a[u*3+2]=h[2],n&&(n(l,p,x,h[0],h[1],h[2],d),d.toArray(c,u*3))}let f=new Ee;return f.setAttribute("position",new ve(s,3)),f.setAttribute("normal",new ve(a,3)),c&&f.setAttribute("color",new ve(c,3)),f.setIndex(new ve(r,1)),f}var{SS:Vd,mixHex:ls,ball:Br,puffField:ha,stroke:ua}=$s,ln=1/150,Le=Math.PI*2,pe=(i,t,e)=>new I(i,t,e),Yd=pe(0,1,0),ih=pe(0,0,1),th=i=>ls(i,"#2A1E2A",.42),zy=new re,Oi=[0,0,0,0,0];function En(i,t,e=Yd){let n=t.clone().normalize(),s=new I().crossVectors(e,n);return s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),i.quaternion.setFromRotationMatrix(zy.makeBasis(s,new I().crossVectors(n,s),n)),i}function Vr(i){let t=i.index.array,e=i.attributes.normal.array;for(let n=0;n<t.length;n+=3){let s=t[n+1];t[n+1]=t[n+2],t[n+2]=s}for(let n=0;n<e.length;n++)e[n]=-e[n];return i}function Un(i,t=0,e=0,n=0){let s=i.attributes.position,r=i.attributes.normal,o=0;for(let a=0;a<s.count;a++)o+=r.getX(a)*(s.getX(a)-t)+r.getY(a)*(s.getY(a)-e)+r.getZ(a)*(s.getZ(a)-n);return o<0?Vr(i):i}function hs(i,t,e,n,s,r=24){let o=new Se(new li(new Ii(e),r,n,8,!1),s);o.castShadow=!0,o.receiveShadow=!1,t.add(o);for(let a of[e[0],e[e.length-1]])i.dot(t,s,a.x,a.y,a.z,n,n,n);return o}function us(i,t,e=.004){let n=Math.max(.001,t-2*e),s=new Xs(i,{depth:n,steps:1,curveSegments:10,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3});return s.translate(0,0,-n/2),s}function sh(i,t){let e=new vn,n=i/2,s=t/2;return e.moveTo(0,-s),e.bezierCurveTo(-n*.45,-s*.55,-n,-s*.15,-n,s*.35),e.bezierCurveTo(-n,s*.9,-n*.18,s*1.15,0,s*.52),e.bezierCurveTo(n*.18,s*1.15,n,s*.9,n,s*.35),e.bezierCurveTo(n,-s*.15,n*.45,-s*.55,0,-s),e}function Oy(i,t=.42){let e=new vn;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](r*Math.cos(s),r*Math.sin(s))}return e.closePath(),e}function ky(i,t,e){let n=new vn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}function Gd(i){let t=new vn;return i.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e,n)),t.closePath(),t}var da=i=>{let t=i/2;return[1-6*t*t+4*t*t*t,4*t*(1-t)]},Kl=[0,.11,.22,.33,.4,.476,.57,.66,.75,.84,.92,1];function Hd(i,t){let[e,n,s]=i.HR,r=i.kit,o=(c,h=new I)=>h.set(c.x/(e*e),c.y/(n*n),c.z/(s*s)).normalize(),a=(c,h)=>{let d=o(c);return{p:c.addScaledVector(d,h),n:d}};return{kit:r,g:t,a:e,b:n,c:s,Q:r.seg,sheet:i.sheet,eyes:i.eyes,nrm:o,toward:(c,h,d,f=0)=>{let u=pe(c,h,d).normalize();return a(pe(u.x*e,u.y*n,u.z*s),f)},arcAt:(c,h,d=0)=>{let f=Math.sqrt(1-(h/s)**2);return a(pe(e*f*Math.sin(c),n*f*Math.cos(c),h),d)},girth:c=>{let h=Math.sqrt(Math.max(.02,1-(c/n)**2));return[e*h,s*h]}}}var kr=(i,t,e,n,s,r)=>Array.from({length:r},(o,a)=>i.arcAt(t+(e-t)*a/(r-1),n,s).p);function Js(i,t,e,n,s,r,o,a={}){let c=t.length-1,h=i.sheet(c,e,(d,f)=>{let u=f*Le,[l,p]=r(t[Math.round(d*c)],u);return pe(n*l*Math.sin(u),p,s*l*Math.cos(u))},(d,f,u)=>o(a.hard?Math.floor(d*c+1e-6):t[Math.round(d*c)],f*Le,u),!0,{hard:!!a.hard});return Un(h,0,a.cy??r(.3,0)[1],0)}function Wd(i,t,e,n,s,r,o=72,a={}){let c=[-1,-1,-.72,-.38,0,.38,.72,1,1],h=c.length-1,d=i.sheet(h,o,(f,u)=>{let l=Math.round(f*h),p=c[l],x=l===0||l===h,g=u*Le,m=t+p*e,[v,b]=i.girth(m),_=x?-.012:n+s*Math.sqrt(1-p*p)+(a.bump?a.bump(g,p):0);return pe((v+_)*Math.sin(g),m,(b+_)*Math.cos(g))},(f,u,l)=>r(c[Math.min(h,Math.round(f*h))],u*Le,l,Math.floor(u*o+1e-6)),!0,{hard:!!a.hard});return Un(d,0,t,0)}function zr(i,t,e,n,s,r,o={}){let a=n.length-1,c=[],h=[],d=[],f=.001,u=pe(0,0,0);for(let p of n){let x=t(p),g=t(Math.min(1,p+f)).sub(t(Math.max(0,p-f))).normalize(),m=new I().crossVectors(g,o.depth||ih).normalize(),v=new I().crossVectors(m,g).normalize();c.push(x),h.push(m),d.push(v),u.addScaledVector(x,1/n.length)}let l=i.sheet(a,s,(p,x)=>{let g=Math.round(p*a),[m,v]=e(n[g]),b=x*Le;return c[g].clone().addScaledVector(h[g],m*Math.sin(b)).addScaledVector(d[g],v*Math.cos(b))},(p,x,g)=>r(o.hard?Math.floor(p*a+1e-6):n[Math.round(p*a)],x*Le,g),!0,{hard:!!o.hard});return Un(l,u.x,u.y,u.z)}var fa=i=>t=>{let e=1-t,n=e*e*e,s=3*e*e*t,r=3*e*t*t,o=t*t*t;return pe(n*i[0][0]+s*i[1][0]+r*i[2][0]+o*i[3][0],n*i[0][1]+s*i[1][1]+r*i[2][1]+o*i[3][1],n*i[0][2]+s*i[1][2]+r*i[2][2]+o*i[3][2])};function eh(i,t,e,n,s,r={}){let o=i.kit,a=r.n||5,c=o.std(n),h=r.long||1,d=e*(r.dist||1.1);for(let f=0;f<a;f++){let u=Math.PI/2+f/a*Le,l=o.dot(t,c,Math.cos(u)*d,Math.sin(u)*d,0,e,e*h,e*.45);h!==1&&(l.rotation.z=u-Math.PI/2)}o.dot(t,o.plain(s),0,0,e*.3,e*(r.core||.72),e*(r.core||.72),e*.4)}function nh(i,t,e){let n=i.kit,s=6,r=12,o=new ft(e.c),a=e.stripes?e.stripes.map(l=>new ft(l)):null,c=e.fat||1,h=l=>l<=.87?.014+(e.h-.014)*(l/.87):e.h*Math.sqrt(Math.max(0,1-((l-.87)/.13)**2)),d=l=>(.011+.021*Math.sin(Math.PI*Math.min(1,l/.92)**.8))*c,f=(l,p)=>{if(!a)return-Math.cos(l*Math.PI);let x=Math.min(.027/p,.8);return[-1,-(1+x)/2,-x,0,x,(1+x)/2,1][Math.round(l*s)]},u=i.sheet(r,2*s,(l,p)=>{let x=Math.round(p*2*s)%(2*s),g=x>s,m=f((g?2*s-x:x)/s,h(l));return pe(l*e.len,m*h(l),(g?-1:1)*d(l)*Math.sqrt(Math.max(0,1-m*m)))},(l,p,x)=>{if(!a)return x.copy(o);let g=Math.floor(p*2*s+1e-6)%(2*s);return x.copy(a[Math.floor((g>=s?2*s-1-g:g)/2)])},!0,{hard:!!a});Un(u,e.len*.5,0,0);for(let l of[1,-1]){let p=n.add(t,u,a?n.paint:n.std(e.c));l<0&&(p.rotation.y=Math.PI)}if(n.oval(t,n.std(e.knotC),0,0,.012*c,e.knot,e.knot,e.knot*.8),e.knotDot&&n.dot(t,n.plain(e.knotDot),0,0,.012*c+e.knot*.78,e.knot*.4,e.knot*.4,.005),e.dots)for(let l of[1,-1])for(let[p,x,g]of[[.08,.02,.0133],[.093,-.033,.012]]){let m=p/e.len,v=h(m),b=d(m)*Math.sqrt(Math.max(0,1-(x/v)**2));n.dot(t,n.plain(e.dots),l*p,x,b+.001,g,g,.004)}}function Ql(i,t){let e=i.toward(.47,.78,.41,t),n=i.kit.group(i.g,e.p.x,e.p.y,e.p.z);return En(n,e.n.clone().multiplyScalar(.55).add(pe(0,.1,.75))),n}function Xd(i,t,e){let{kit:n}=i,s=.19;hs(n,i.g,kr(i,-1.15,1.15,s,.008,30),.0145,n.std(t),40);for(let r of[-1,1]){let o=i.arcAt(r*.494,s,.01),a=n.group(i.g,o.p.x,o.p.y+.094,o.p.z-.012);a.rotation.set(-.14,0,-r*.1),a.userData.pid=5,e==="heart"?n.add(a,us(sh(.19,.175),.05,.016),n.std("#F0728E")):n.add(a,us(Oy(.094),.042,.011),n.std("#FFE08A"))}}var Zd={ribbon(i,t){let e=Ql(i,.03);e.rotateZ(-.24),nh(i,e,{len:.13,h:.067,c:t.c,dots:t.d,knot:.037,knotC:ls(t.c,"#FFFFFF",.25)})},hishi(i){let t=Ql(i,.03);t.rotateZ(-.24),nh(i,t,{len:.137,h:.073,c:"#FFFFFF",stripes:["#8CC26A","#FFFFFF","#F497B0"],knot:.037,knotC:"#FFFFFF",knotDot:"#F497B0"})},flowerpin(i){let t=Ql(i,.022);eh(i,t,.04,"#F9C6D3","#E8869E",{long:1.42,dist:1.33,core:.67})},flower(i,t){let e=i.kit,n=.19,s={mix:{petals:["#F7A9C4","#FFFFFF","#C9B6F2","#FFD27A"],center:"#F5C04A",r:.0293},sun:{petals:["#F7C843"],center:"#8B5A2B",r:.032},sakura:{petals:["#F9C6D3","#FBD9E2"],center:"#E8869E",r:.0293}}[t.set]||{petals:["#F7A9C4"],center:"#F5C04A",r:.0293};hs(e,i.g,kr(i,-1.36,1.36,n,.008,28),.009,e.plain("#6FB583"),36);for(let r=-3;r<=3;r++){let o=i.arcAt(r*.4,n,.02),a=e.group(i.g,o.p.x,o.p.y,o.p.z);En(a,o.n.clone().add(pe(0,0,.35))),a.userData.pid=(r+3)%2?5:4,eh(i,a,s.r*(Math.abs(r)===3?.88:1),s.petals[(r+3)%s.petals.length],s.center)}for(let r=-2.5;r<=2.5;r++){let o=i.arcAt(r*.4,n-.04,.012),a=e.dot(i.g,e.std("#7CC28F"),o.p.x,o.p.y,o.p.z,.034,.017,.012);En(a,o.n),a.rotateZ(r>0?-.5:.5)}},heartband(i){Xd(i,"#F7A9C4","heart")},starband(i){Xd(i,"#7EC4E8","star")},oni(i){let t=i.kit,e=.19,n=new ft("#F5C843"),s=new ft("#C98A2A");hs(t,i.g,kr(i,-1.15,1.15,e,.008,30),.0165,t.std("#E8505A"),40);let r=[0,.1,.21,.29,.39,.49,.57,.68,.8,.9,1];for(let o of[-1,1]){let a=zr(i,d=>pe(-o*.045*d*d,.245*d,0),d=>{let f=.058*(1-d)**.8;return[f,f*.86]},r,14,(d,f,u)=>u.copy(d===2||d===5?s:n),{hard:!0}),c=i.arcAt(o*.45,e,.004),h=t.group(i.g,c.p.x,c.p.y-.012,c.p.z);h.rotation.x=-.1,h.userData.pid=5,t.add(h,a,t.paint)}},usagi(i){let t=i.kit,e=.19,n=Br(i.Q(28),i.Q(20));hs(t,i.g,kr(i,-1.08,1.08,e,.008,28),.0165,t.std("#FFFFFF"),36);for(let s of[-1,1]){let r=i.arcAt(s*.28,e,0),o=t.group(i.g,r.p.x,r.p.y-.01,r.p.z-.005);o.rotation.set(-.1,0,-s*.21),o.userData.pid=5,t.add(o,n,t.std("#FFFFFF"),0,.21,0,.078,.213,.036),t.oval(o,t.plain("#F9C6D3"),0,.22,.027,.04,.147,.014)}},tiara(i){let t=i.kit,e=.17,n="#E4E8F2";hs(t,i.g,kr(i,-.92,.92,e,.008,24),.0165,t.std(n),32);let s=i.arcAt(0,e,.006),r=t.group(i.g,0,s.p.y-.014,s.p.z+.004);r.rotation.x=-.12,r.userData.pid=5,t.add(r,us(Gd([[-.067,0],[.067,0],[.04,.094],[0,.03],[-.04,.094]]),.018,.004),t.std(n));let o=t.add(r,new $o(1,0),t.std("#C9B6F2"),0,.118,.004,.032,.046,.02);o.userData.pid=4;for(let a of[-1,1]){let c=i.arcAt(a*.39,e,.016).p;t.dot(i.g,t.std("#F7A9C4"),c.x,c.y,c.z,.017,.017,.017).userData.pid=5}},hachimaki(i){let{kit:t,a:e,b:n,c:s}=i,r=.173,o=.2326,a=.04,c=new ft("#FFFFFF"),h=new ft("#E0969B"),d=F=>{let S=Math.sin(F),w=Math.cos(F),T=S*S/(e*e)+w*w/(s*s)+o*o*w*w/(n*n),M=2*r*o*w/(n*n),y=r*r/(n*n)-1,E=(-M+Math.sqrt(M*M-4*T*y))/(2*T);return pe(E*S,r+o*E*w,E*w)},f=[[1,0],[.78,0],[.4,0],[0,0],[-.4,0],[-.78,0],[-1,0],[-1,1],[1,1]],u=f.length,l=new I,p=new I,x=i.sheet(u,72,(F,S)=>{let[w,T]=f[Math.round(F*u)%u],M=d(S*Le);return i.nrm(M,l),p.copy(Yd).addScaledVector(l,-l.y).normalize(),M.addScaledVector(l,T?.004:.02+.006*(1-w*w)).addScaledVector(p,w*a)},(F,S,w)=>{let T=Math.floor(F*u+1e-6);return w.copy(T===0||T===5?h:c)},!0,{loop:!0,hard:!0});t.add(i.g,Un(x,0,r,0),t.paint);let g=d(0),m=i.nrm(g);En(t.dot(i.g,t.plain("#E0474C"),g.x+m.x*.0262,g.y+m.y*.0262,g.z+m.z*.0262,.037,.037,.004),m);let v=d(1.85),b=i.nrm(v),_=v.clone().addScaledVector(b,.032);t.oval(i.g,t.std("#FFFFFF"),_.x,_.y,_.z,.03,.03,.026).userData.pid=5;for(let[F,S,w]of[[.22,-.5,.125],[-.38,-.55,.11]]){let T=b.clone().multiplyScalar(.85).add(pe(0,F,S)).normalize(),M=new I().crossVectors(ih,T).normalize(),y=new I().crossVectors(T,M).normalize(),E=i.sheet(6,4,(R,D)=>{let L=Math.round(D*4)%4,V=_.clone().addScaledVector(T,R*w);return V.y-=.03*R*R,V.addScaledVector(M,(L===0||L===3?1:-1)*.02).addScaledVector(y,(L<2?1:-1)*.0045)},(R,D,L)=>L.copy(c),!0);t.add(i.g,Un(E,_.x+T.x*w*.5,_.y+T.y*w*.5,_.z+T.z*w*.5),t.cloth).userData.pid=5}},crown(i,t){let e=i.kit,n=e.group(i.g,0,.283,.05),s=.15,r=.05,o=.1,a=.185,c=.16,h=.014,d=5,f=60,u=t.gem==="heart";n.rotation.x=.1;let l=_=>{let F=(_*d%1+1)%1,S=(_%1+1)%1;return o+((S<.1||S>.9?a*1.14:a)-o)*Math.abs(1-2*F)},p=new ft("#F5C843"),x=new ft("#F7D774"),g=new ft("#D9A92F"),m=(_,F,S)=>{let w=_.length-1;return i.sheet(w,f,(T,M)=>{let y=Math.round(T*w),E=_[y](M),R=s+c*Math.max(0,E)+F[y],D=M*Le;return pe(R*Math.sin(D),E,R*Math.cos(D))},(T,M,y)=>S(Math.floor(T*w+1e-6),y),!0,{hard:!0})};e.add(n,Un(m([()=>-.03,()=>r,l],[0,0,0],(_,F)=>F.copy(_?p:x)),0,.05,0),e.paint),e.add(n,Vr(Un(m([l,()=>-.03],[-h,-h],(_,F)=>F.copy(g)),0,.05,0)),e.paint);let v=m([l,l],[0,-h],(_,F)=>F.copy(p));v.attributes.normal.getY(0)<0&&Vr(v),e.add(n,v,e.paint);for(let _=0;_<d;_++){let F=_/d,S=l(F),w=s+c*S-h/2,T=F*Le;e.dot(n,e.std(u&&!_?"#F0728E":"#FFFFFF"),w*Math.sin(T),S+.014,w*Math.cos(T),.021,.021,.021).userData.pid=5}let b=_=>s+c*_;if(u){let _=e.add(n,us(sh(.086,.08),.022,.007),e.std("#F0728E"),0,.096,b(.096)+.004);_.rotation.x=c,_.userData.pid=5}else{e.dot(n,e.std(t.gem||"#E8505A"),0,.096,b(.096)+.002,.03,.03,.013).userData.pid=5;for(let _ of[-1,1]){let F=_*.68;e.dot(n,e.plain("#6FABE3"),b(.025)*Math.sin(F),.025,b(.025)*Math.cos(F),.0165,.0165,.007).rotation.y=F}}},beret(i,t){let e=i.kit,n=e.group(i.g,-.035,.33,.085);n.rotation.set(.14,0,.21),e.add(n,Br(i.Q(36),i.Q(20),(s,r)=>r<0?1-.3*r*r:1),e.std(t.c),0,0,0,.215,.07,.19),ua(e,n,[[0,.062,0],[.006,.086,0],[.022,.1,0]],.009,e.plain(th(t.c)))},beanie(i,t){let e=i.kit,n=new ft(t.c),s=t.s?new ft(t.s):null,r=.2,o=.4,[a,c]=i.girth(r),h=ha(26,1.7);e.add(i.g,Js(i,Kl,48,a+.02,c+.02,u=>{let[l,p]=da(u);return[l,r+(o-r)*p]},(u,l,p)=>p.copy(s&&(u===3||u===4||u===7||u===8)?s:n),{hard:!0}),e.paint);let d=new ft(ls(t.c,"#2A1E2A",.1)),f=new ft(ls(ls(t.c,"#2A1E2A",.1),th(t.c),.35));e.add(i.g,Wd(i,.197,.044,.02,.02,(u,l,p,x)=>p.copy(x%6===0?f:d),144,{hard:!0}),e.paint).userData.pid=5,e.add(i.g,Br(i.Q(24),i.Q(16),(u,l,p)=>1+.16*(h(u,l,p)-.8)),e.std(t.s||t.c),0,o+.046,0,.067).userData.pid=5},straw(i,t,e){e.hideEars=!0;let n=i.kit,s=n.group(i.g,0,.272,.02),r=.2,o=.46,a=.93,c=[0,.3,.6,.85,1],h=new ft("#F2D488");s.rotation.x=.09;let d=l=>l>.23?-.045*((l-.23)/.23)**1.6:0,f=i.sheet(10,64,(l,p)=>{let x=Math.round(l*10)%10,g=x>=5,m=r+(o-r)*c[g?9-x:x],v=p*Le;return pe(m*Math.sin(v),d(m)-(g?.016:0),m*a*Math.cos(v))},(l,p,x)=>x.copy(h),!0,{loop:!0});f.attributes.normal.getY(64)<0&&Vr(f),n.add(s,f,n.paint),n.add(s,Js(i,Kl,44,.232,.216,l=>{let[p,x]=da(l);return[p,.178*x]},(l,p,x)=>x.set("#EBC774")),n.paint).userData.pid=5;let u=new ft("#D9534F");n.add(s,Js(i,[0,.5,1],44,.24,.224,l=>l<.75?[1,.004+.1*l]:[.955,.056],(l,p,x)=>x.copy(u),{cy:.03}),n.paint),n.oval(s,n.std("#D9534F"),0,.03,-.232,.024,.022,.018);for(let l of[-1,1])n.oval(s,n.std("#D9534F"),l*.034,.004,-.3,.017,.006,.056).rotation.set(-.1,l*.5,0)},pumpkin(i){let t=i.kit,e=.17,n=.115,s=.16,r=t.group(i.g,0,.385,.045),o=t.plain("#5A3A24"),a=new ft("#F0A04B"),c=new ft("#C97A30");r.rotation.x=.08;let h=(u,l)=>Math.cos(12*Math.atan2(u,l));t.add(r,Br(i.Q(48),i.Q(28),(u,l,p)=>1+.035*h(u,p)*Math.sqrt(Math.max(0,1-l*l)),(u,l,p,x)=>x.copy(a).lerp(c,.75*Vd(-h(u,p),.5,.95)*(1-l*l*l*l))),t.paint,0,0,0,e,n,s);let d=(u,l,p)=>{let x=s*Math.sqrt(Math.max(0,1-(u/e)**2-(l/n)**2)),g=pe(u/(e*e),l/(n*n),x/(s*s)).normalize();return{p:pe(u,l,x).addScaledVector(g,p),n:g}};for(let u of[-1,1]){let l=d(u*.047,.016,.006),p=t.add(r,us(Gd([[-.034,-.016],[.034,-.016],[0,.026]]),.006,0),o,l.p.x,l.p.y,l.p.z);En(p,l.n)}ua(t,r,[-.067,-.036,0,.036,.067].map(u=>d(u,-.062-.022*(1-(u/.067)**2),.007).p.toArray()),.009,o),t.add(r,zr(i,fa([[0,.1,0],[0,.135,0],[.012,.165,0],[.052,.185,0]]),u=>{let l=.02-.006*u;return[l,l]},[0,.2,.4,.6,.8,1],8,(u,l,p)=>p.set("#5C8A3A")),t.std("#5C8A3A")).userData.pid=5;let f=t.dot(r,t.std("#7CC26A"),.095,.176,0,.046,.007,.024);f.rotation.z=-.2,f.userData.pid=5},santa(i){let t=i.kit,e=.267,n=ha(60,4.1),s=ha(22,.6),r=new ft("#FFFFFF"),o=new ft("#E8505A"),[a,c]=i.girth(.29),h=fa([[0,.29,0],[.02,.5,.005],[.2,.6,-.02],[.3,.465,-.03]]);t.add(i.g,zr(i,h,f=>{let u=1-.87*f**.85;return[(a+.012)*u,(c+.012)*u]},[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],28,(f,u,l)=>l.copy(o)),t.paint),t.add(i.g,Wd(i,e,.053,.028,.03,(f,u,l)=>l.copy(r),72,{bump:(f,u)=>{let l=Math.sqrt(1-.36*u*u);return .022*(n(Math.sin(f)*l,.6*u,Math.cos(f)*l)-.8)}}),t.paint).userData.pid=5;let d=h(1);t.add(i.g,Br(i.Q(24),i.Q(16),(f,u,l)=>1+.15*(s(f,u,l)-.8)),t.std("#FFFFFF"),d.x+.012,d.y-.03,d.z,.062).userData.pid=5},kabuto(i){let t=i.kit,e=.24,n=.41,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new ft("#3E5FA8"),h=new ft("#5B7FC9");t.add(i.g,Js(i,Kl,48,o,a,w=>{let[T,M]=da(w);return[T,e+(n-e)*M]},(w,T,M)=>M.copy(c)),t.paint);let d=(o+a)/2,f=[.975*d,.045],u=[1.145*d,-.04],l=.0075,p=Math.hypot(u[0]-f[0],u[1]-f[1]),x=(u[0]-f[0])/p,g=(u[1]-f[1])/p,m=-g,v=x,b=[[f[0]+l*m,f[1]+l*v],[u[0]+l*m,u[1]+l*v],[u[0]+l*x,u[1]+l*g],[u[0]-l*m,u[1]-l*v],[f[0]-l*m,f[1]-l*v],[f[0]-l*x,f[1]-l*g]],_=i.sheet(6,48,(w,T)=>{let[M,y]=b[Math.round(w*6)%6],E=M/d,R=T*Le;return pe(o*E*Math.sin(R),e+y,a*E*Math.cos(R))},(w,T,M)=>M.copy(h),!0,{loop:!0});t.add(i.g,Un(_,0,e,0),t.paint).userData.pid=5;for(let w of[-1,1]){let T=new vn;T.moveTo(w*16*ln,18*ln),T.bezierCurveTo(w*24*ln,44*ln,w*12*ln,52*ln,w*8*ln,52*ln),T.bezierCurveTo(w*10*ln,40*ln,w*8*ln,28*ln,w*4*ln,20*ln),T.closePath();let M=t.add(i.g,us(T,.014,.004),t.std("#F5C843"),0,.262,.125);M.rotation.x=-.1,M.userData.pid=5}let[F]=da(.33),S=a*F;En(t.dot(i.g,t.std("#F5C843"),0,.333,S+.004,.04,.04,.012),pe(0,.35,1)).userData.pid=5},rainhat(i){let t=i.kit,e=.335,n=.3,s=.457,r=[1,.93,.82,.68,.52,.35,.18,0],o=new ft("#7EC4E8"),a=t.plain("#3E7FA8"),c=(d,f)=>pe(e*d*Math.sin(f),s-.23*d**1.9+.03*Math.sin(4*f)**2*d**4,n*d*Math.cos(f)),h=i.sheet(r.length-1,64,(d,f)=>c(r[Math.round(d*(r.length-1))],f*Le),(d,f,u)=>u.copy(o),!0);t.add(i.g,Un(h,0,.28,0),t.cloth);for(let d=0;d<8;d++)ua(t,i.g,[.04,.25,.5,.75,1].map(f=>{let u=c(f,d*Le/8);return u.y+=.003,u.toArray()}),.0055,a);ua(t,i.g,[[0,s-.005,0],[0,s+.05,0]],.011,a),t.dot(i.g,a,0,s+.05,0,.011,.011,.011)},acorn(i){let t=i.kit,e=t.group(i.g,0,0,0),n=.275,s=.48,[r,o]=i.girth(n),a=ha(70,3.3),c=new ft("#9A6A43"),h=new ft("#C99466");e.rotation.set(.1,0,.14);let d=p=>{let x=1-p;return[(120-(82*x*x*x+240*x*x*p+294*x*p*p+120*p*p*p))/38,(84*x*x*p+114*x*p*p+38*p*p*p)/38]},f=(p,x,g)=>{let m=Math.hypot(p,x*.9)||1;return a(p*Math.sin(g)/m,x*.9/m,p*Math.cos(g)/m)},u=Array.from({length:19},(p,x)=>x/18);t.add(e,Js(i,u,56,r+.024,o+.024,(p,x)=>{let[g,m]=d(p),v=1+.045*(f(g,m,x)-.8)*Math.min(1,p*6);return[g*v,n+(s-n)*m*v-.03*Math.sin(4*x)**2*(1-p)**4]},(p,x,g)=>{let[m,v]=d(p);return g.copy(c).lerp(h,.85*(1-Vd(f(m,v,x),.6,.78)))}),t.paint),t.add(e,zr(i,fa([[0,s-.012,0],[.002,s+.03,0],[.012,s+.06,0],[.04,s+.082,0]]),p=>{let x=.019-.003*p;return[x,x]},[0,.25,.5,.75,1],8,(p,x,g)=>g.set("#8B5A3C")),t.std("#8B5A3C")).userData.pid=5;let l=t.dot(e,t.std("#8B5A3C"),.04,s+.082,0,.016,.016,.016);l.userData.pid=5},mikanhat(i){let t=i.kit,e=.265,n=.445,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new ft("#F5A031"),h=u=>{let l=u*Math.PI/2,p=Math.cos(l);return[p,e+(n-e)*(Math.sin(l)**.85-.07*Math.exp(-((p/.16)**2)))]};t.add(i.g,Js(i,Array.from({length:13},(u,l)=>l/12),48,o,a,h,(u,l,p)=>p.copy(c)),t.paint);for(let u=0;u<14;u++){let l=.12+.7*(u+.5)/14,p=u*2.39996,[x,g]=h(l),m=pe(o*x*Math.sin(p),g,a*x*Math.cos(p)),v=pe(m.x/(o*o),(m.y-e)/(n-e)**2,m.z/(a*a)).normalize();En(t.dot(i.g,t.plain("#F7BE5E"),m.x+v.x*.002,m.y+v.y*.002,m.z+v.z*.002,.011,.011,.003),v)}let d=h(1)[1];t.add(i.g,zr(i,fa([[0,d-.008,0],[0,d+.02,0],[.008,d+.04,0],[.03,d+.052,0]]),u=>[.014,.014],[0,.25,.5,.75,1],8,(u,l,p)=>p.set("#5C7A2E")),t.std("#5C7A2E")).userData.pid=5;let f=t.dot(i.g,t.std("#6DB35A"),.1,d+.06,0,.07,.007,.033);f.rotation.z=.16,f.userData.pid=5}};function qd(i,t,e){let n=i.kit,s=n.std(t.c),r=e==="round"?.087:e==="heart"?.088:.1,o=[],a=[];i.eyes.forEach((h,d)=>{let f=d?1:-1,u=ih.clone().applyQuaternion(h.quaternion),l=n.group(i.g,0,0,0);if(l.position.copy(h.position).addScaledVector(u,.05),l.quaternion.copy(h.quaternion),e==="round")n.add(l,new ss(r,.0105,8,32),s),n.add(l,new Xn(r-.006,24),n.flat("#ffffff",.2));else{n.add(l,us(e==="heart"?sh(.185,.165):ky(.2,.147,.062),.014,.004),s);let x=n.dot(l,n.flat("#ffffff",.7),-.037,.043,.009,.02,.006,.003);x.rotation.z=.54}let p=(x,g)=>l.position.clone().add(pe(x,g,0).applyQuaternion(l.quaternion));o.push(p(-f*r*.93,.03)),a.push(p(f*r*.98,.02)),hs(n,i.g,[a[d],i.toward(f*.9,.12,.42,.02).p,i.toward(f,.14,.1,.014).p,i.toward(f*.98,.16,-.22,.014).p],.0095,s,20)});let c=o[0].clone().add(o[1]).multiplyScalar(.5);c.y+=.028,c.z+=.012,hs(n,i.g,[o[0],c,o[1]],.0095,s,12)}var $d={glasses(i,t){qd(i,t,"round")},shades(i,t){qd(i,t,t.heart?"heart":"rect")}};function Vy(i,t){return{kit:i.kit,g:t,Q:i.kit.seg,sheet:i.sheet,ringPt:i.ringPt,ringOut:i.ringOut,ringTan:i.ringTan,RU:i.RU,RING:i.RING,mane:i.maneSmooth}}function Or(i,t,e,n=6){for(let s=0;s<n;s++){let r=i.mane(t.x,t.y,t.z)-e;if(r>=0)break;zi(i.mane,t.x,t.y,t.z,.008,Oi),t.x-=Oi[0]*r,t.y-=Oi[1]*r,t.z-=Oi[2]*r}return t}var Gy=(i,t)=>(zi(i.mane,t.x,t.y,t.z,.02,Oi),pe(Oi[0],Oi[1],Oi[2]));function jl(i,t,e,n={}){let s=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],r=s.length,o=new I,a=new I,c=i.sheet(r,n.cols||96,(h,d)=>{let[f,u]=s[Math.round(h*r)%r],l=d*Le,p=(u?-.014:.011+.005*(1-f*f))-.1*f*t;return i.ringPt(l,a).addScaledVector(i.ringOut(l,o),p).addScaledVector(i.RU,f*t).clone()},(h,d,f)=>{let[u,l]=s[Math.round(h*r)%r];return e(d*Le,u,l,f)},!0,{loop:!0});return i.kit.add(i.g,c,i.kit.cloth)}var Jd={bandana(i,t){let e=i.kit,n=new ft(t.c),s=.78,r=.27,o=16,a=10;jl(i,.022,(p,x,g,m)=>m.copy(n).multiplyScalar(Math.abs(x)>.9?.88:1));let c=(p,x)=>{let g=i.ringOut(p),m=i.ringPt(p).addScaledVector(g,.02).addScaledVector(i.RU,-.012),v=pe(0,-1,0).addScaledVector(g,.35).normalize(),b=[];for(let _=0;_<=a;_++)_&&(m.addScaledVector(v,x/a),v.lerp(pe(0,-1,0),.25).normalize()),Or(i,m,.024),b.push({p:m.clone(),n:Gy(i,m)});return b},h=Array.from({length:o+1},(p,x)=>{let g=x/o*2-1;return c(g*s,Math.max(.004,r*(1-Math.abs(g)**1.15)))}),d=i.sheet(a,2*o,(p,x)=>{let g=Math.round(x*2*o)%(2*o),m=g>o,v=h[m?2*o-g:g][Math.round(p*a)];return v.p.clone().addScaledVector(v.n,m?-.007:.007)},(p,x,g)=>g.copy(n).multiplyScalar(p>.93?.88:1),!0),f=(a>>1)*2*o+o/2,u=h[o/2][a>>1].n,l=d.attributes.normal;if(l.getX(f)*u.x+l.getY(f)*u.y+l.getZ(f)*u.z<0&&Vr(d),e.add(i.g,d,e.cloth),t.d)for(let[p,x]of[[-.47,.035],[0,.06],[.47,.035],[0,.153]]){let g=c(p*s,x),m=g[a];En(e.dot(i.g,e.plain(t.d),m.p.x+m.n.x*.0085,m.p.y+m.n.y*.0085,m.p.z+m.n.z*.0085,.016,.016,.003),m.n)}},bell(i,t){let e=i.kit,n=t.c==="rainbow",s=new ft(n?"#FFFFFF":t.c),r=["#F27B7B","#F5C562","#8CC26A","#6FABE3","#B8A6EC"].map(d=>new ft(d));jl(i,.027,(d,f,u,l)=>{if(n){let p=(Math.sin(d)+1)/2*(r.length-1),x=Math.min(r.length-2,Math.floor(p));l.copy(r[x]).lerp(r[x+1],p-x)}else l.copy(s);(Math.abs(f)>.9||u)&&l.multiplyScalar(.84)});for(let d=0;d<8;d++){let f=(d+.5)/8*Le,u=i.ringOut(f),l=i.ringPt(f).addScaledVector(u,.0175),p=e.dot(i.g,e.flat("#ffffff",.7),l.x,l.y,l.z,.012,.0035,.002);En(p,u,i.RU)}let o=i.ringOut(0),a=Or(i,i.ringPt(0).addScaledVector(o,.045).addScaledVector(i.RU,-.064),.03),c=e.group(i.g,a.x,a.y,a.z),h=e.plain(th(t.b));En(c,o.clone().add(pe(0,.2,0))),c.userData.pid=7,e.oval(c,e.std(t.b),0,0,0,.056,.056,.056),e.oval(c,h,0,-.012,.05,.032,.0045,.012),e.oval(c,h,0,-.03,.044,.0065,.014,.009),e.dot(c,e.flat("#ffffff",.75),-.02,.022,.047,.012,.012,.005)},bowtie(i,t){let e=i.kit,n=new ft(ls(t.c,"#2A1E2A",.12)),s=i.ringOut(0),r=Or(i,i.ringPt(0).addScaledVector(s,.04),.02),o=e.group(i.g,r.x,r.y,r.z);jl(i,.018,(a,c,h,d)=>d.copy(n)),En(o,s.clone().add(pe(0,.25,0))),o.userData.pid=7,nh(i,o,{len:.14,h:.067,c:t.c,knot:.04,knotC:ls(t.c,"#FFFFFF",.18),fat:1.1})},pearls(i){let t=i.kit,e=30,n=t.std("#FBF7F2");for(let r=0;r<e;r++){let o=(r+.5)/e*Le,a=Math.max(0,Math.cos(o)),c=i.ringPt(o).addScaledVector(i.ringOut(o),.028).addScaledVector(i.RU,-.03*a*a);t.oval(i.g,n,c.x,c.y,c.z,.029,.029,.029)}let s=Or(i,i.ringPt(0).addScaledVector(i.ringOut(0),.04).addScaledVector(i.RU,-.082),.022);t.oval(i.g,t.std("#F7C9D6"),s.x,s.y,s.z,.035,.035,.035).userData.pid=7},lei(i){let t=i.kit,e=["#F7A9C4","#FFD27A","#FFFFFF","#C9B6F2","#F28C8C"],n=15;for(let s=0;s<n;s++){let r=s/n*Le,o=i.ringOut(r),a=i.ringPt(r).addScaledVector(o,.04).addScaledVector(i.RU,-.012),c=t.group(i.g,a.x,a.y,a.z);En(c,o.clone().addScaledVector(i.RU,.45)),c.userData.pid=s%2?7:4,eh(i,c,.028,e[s%e.length],"#F5C04A")}},ukiwa(i){let t=i.kit,e=.068,n=96,s=12,r=new ft("#F27B7B"),o=new ft("#FFFFFF"),a=[],c=[];for(let d=0;d<n;d++){let f=d/n*Le,u=i.ringOut(f);a.push(Or(i,i.ringPt(f).addScaledVector(u,.05).addScaledVector(i.RU,-.012),.034)),c.push(u)}let h=i.sheet(s,n,(d,f)=>{let u=Math.round(f*n)%n,l=d*Le;return a[u].clone().addScaledVector(c[u],e*Math.cos(l)).addScaledVector(i.RU,e*Math.sin(l))},(d,f,u)=>u.copy(Math.floor((f*Le+Math.PI/6)/(Math.PI/3))%2?r:o),!0,{loop:!0,hard:!0});t.add(i.g,Un(h,i.RING.c[0],i.RING.c[1],i.RING.c[2]),t.paint)}},Uv={head:Object.keys(Zd),face:Object.keys($d),neck:Object.keys(Jd)};function Kd(i,t){let e={pivots:[],hideEars:!1};if(!t)return e;let n=(s,r,o,a,c,h)=>{if(!r||typeof r.kind!="string"||!Object.prototype.hasOwnProperty.call(s,r.kind))return;let d=i.kit.group(o,0,0,0,a),f=e.hideEars;d.userData.pid=c;try{s[r.kind](h(i,d),r.p&&typeof r.p=="object"?r.p:{},e),e.pivots.push(d)}catch{e.hideEars=f,d.traverse(l=>{l.geometry&&l.geometry.dispose()}),o.remove(d)}};return n(Zd,t.head,i.head,"wear-head",4,Hd),n($d,t.face,i.head,"wear-face",7,Hd),n(Jd,t.neck,i.neckG,"wear-neck",4,Vy),e}var{SS:me,clamp:ps,clamp01:hn,rgb:Hy,mixHex:Gr,lumHex:Hr,lightenHex:Qd,INK:Wy,ball:rh,puffField:Sa,ell:Xy,stroke:oh,arc:ah,faceNormals:qy,bake:Yy,stampPids:Zy,pidAttr:$y,flattenFace:Jy}=$s;var mh=Rd,gh=Id,xh=Pd,be=.07,qe=[.4,.34,.355],Zn=[0,.835+be,.31],tr=[0,.385+be,-.05],fi=[.285,.245,.385],nr=.056,Ma={torso:.016,mane:.0215,tail:.02},zn=new I(0,.33+be,.19),Vi=new I(0,.4+be,-.03),er=[.115,.15,.145],ch=[0,.405+be,.09],lh=[.4,.24,.25],Nn={head:1,earL:2,earR:3,band:4,mane:5,torso:6,tail:7,knot:2,endA:3,endB:7},Mn=i=>new I(i[0],i[1],i[2]),un=new I,js=new I,Ov=new I,kv=new I,Vv=new Fe,Gv=new Fe,Gi=new I(1,0,0),pa=new I(0,1,0),jd=new I(0,0,1);function nf(i,t,e,n,s,r){un.subVectors(t,i);let o=un.length()||1e-6;un.multiplyScalar(1/o);let a=ps(o,Math.abs(e-n)+.012,(e+n)*.992),c=ps((e*e+a*a-n*n)/(2*e*a),-1,1),h=Math.sqrt(1-c*c);return js.copy(s).addScaledVector(un,-s.dot(un)),js.lengthSq()<1e-8&&js.set(0,0,1).addScaledVector(un,-un.z),js.normalize(),r.copy(i).addScaledVector(un,e*c).addScaledVector(js,e*h),t.copy(i).addScaledVector(un,a),r}var On=[0,1,2,3].map(i=>{let t=i%2?-1:1,e=i>=2,n=e?{j0:[t*.15,.33+be,-.24],foot:[t*.14,nr,-.25],a:.2,b:.17,r:[.1,.072,.054],pole:[0,0,-1],pawR:[.074,.047,.086]}:{j0:[t*.125,.33+be,.19],foot:[t*.12,nr,.205],a:.19,b:.16,r:[.088,.068,.054],pole:[0,0,1],pawR:[.078,.048,.09]},s=new I,r=Mn(n.foot);return nf(Mn(n.j0),r,n.a,n.b,Mn(n.pole),s),n.j1=s.toArray(),n.j2=r.toArray(),n.paw=[n.j2[0],n.pawR[1],n.j2[2]+.03],n.s=t,n.hind=e,n.hn=e?[t*.18,.3+be,-.215]:null,n}),Yr=(i,t,e)=>{let n=ui(i-tr[0],t-tr[1],e-tr[2],fi[0],fi[1],fi[2]);if(e>-.2&&(n=An(n,ui(i-ch[0],t-ch[1],e-ch[2],lh[0],lh[1],lh[2]),.07)),e<.05)for(let s of On)s.hn&&(n=An(n,ui(i-s.hn[0],t-s.hn[1],e-s.hn[2],er[0],er[1],er[2]),.06));return n},ph=(i,t,e,n,s)=>(s[0]=Jl(t,e,n,i.j0,i.j1,i.r[0],i.r[1]),s[1]=Jl(t,e,n,i.j1,i.j2,i.r[1],i.r[2]),s[2]=ui(t-i.paw[0],e-i.paw[1],n-i.paw[2],i.pawR[0],i.pawR[1],i.pawR[2]),s),ma=[0,0,0],sf=(i,t,e,n)=>e>.52+be||t>0!=i.s>0&&Math.abs(t)>.12||Math.abs(n-i.j0[2])>.34?1:(ph(i,t,e,n,ma),An(An(ma[0],ma[1],.02),ma[2],.03)),rf=(i,t,e)=>{let n=Yr(i,t,e);for(let s of On)n=An(n,sf(s,i,t,e),.05);return n},Ky=Sa(44,.4),of=(i,t,e)=>{let n=Yr(i,t,e),s=1,r=n;for(let u of On){let l=sf(u,i,t,e);l<s&&(s=l),r=An(r,l,.05)}if(r>.09||r<-.09)return r;let o=me(s-n,-.01,.05);if(o<=0)return r;let a=(i-tr[0])/fi[0],c=(t-tr[1])/fi[1],h=(e-tr[2])/fi[2],d=Math.sqrt(a*a+c*c+h*h)||1,f=.062*o*(1-.55*me(-c/d,.3,.8));return r-f*(Ky(a/d,c/d,h/d)-.8)},ne={c:[0,.56+be,.24],a:.325,b:.285,hb:.048,U:[0,Math.cos(.27),Math.sin(.27)],F:[0,-Math.sin(.27),Math.cos(.27)]},hh=(i,t=new I)=>{let e=ne.b*Math.cos(i);return t.set(ne.a*Math.sin(i),ne.c[1]+e*ne.F[1],ne.c[2]+e*ne.F[2])},ga=(i,t=new I)=>{let e=ne.b*Math.sin(i),n=ne.a*Math.cos(i),s=Math.hypot(e,n);return t.set(e/s,n/s*ne.F[1],n/s*ne.F[2])},tf=(i,t=new I)=>{let e=ne.a*Math.cos(i),n=-ne.b*Math.sin(i),s=Math.hypot(e,n);return t.set(e/s,n/s*ne.F[1],n/s*ne.F[2])},Wr=new I(...ne.U),uh=(()=>{let t=[];for(let e=0;e<32;e++){let n=e/32*Math.PI*2,s=me(-Math.cos(n),.15,.95);t.push([.318*Math.sin(n),.435+be-.115*Math.cos(n)+.035*Math.cos(2*n)-.03*s,.155+.295*Math.cos(n),.097-.004*Math.cos(2*n),1.3+.65*s])}return t})();function af(i,t,e){let n=uh.length,s=Math.round(Math.atan2(i/.318,(e-.155)/.295)/(Math.PI*2)*n),r=1e9;for(let o=s-3;o<s+3;o++){let a=uh[(o%n+n)%n],c=uh[((o+1)%n+n)%n],h=c[0]-a[0],d=c[1]-a[1],f=c[2]-a[2],u=i-a[0],l=t-a[1],p=e-a[2],x=ps((u*h+l*d+p*f)/(h*h+d*d+f*f),0,1),g=l-d*x;g<0&&(g/=a[4]+(c[4]-a[4])*x);let m=u-h*x,v=p-f*x,b=Math.sqrt(m*m+g*g+v*v)-(a[3]+(c[3]-a[3])*x);b<r&&(r=b)}return r}function cf(i,t,e){let n=t-ne.c[1],s=e-ne.c[2],r=n*ne.U[1]+s*ne.U[2],o=n*ne.F[1]+s*ne.F[2],a=ne.a-.037,c=ne.b-.037,h=i/a,d=o/c,f=Math.sqrt(h*h+d*d),u=Math.sqrt(h*h/(a*a)+d*d/(c*c))||1e-6,l=f*(f-1)/u,p=Math.abs(r+.03)-.1,x=Math.max(l,0),g=Math.max(p,0);return Math.min(Math.max(l,p),0)+Math.sqrt(x*x+g*g)-.02}var fs=(i,t,e)=>An(af(i,t,e),cf(i,t,e),.05),Qy=Sa(46,.9),jy=(i,t,e)=>{let n=t-ne.c[1],s=e-ne.c[2],r=n*ne.U[1]+s*ne.U[2],o=n*ne.F[1]+s*ne.F[2],a=Math.atan2(i/ne.a,o/ne.b),c=i-ne.a*Math.sin(a),h=o-ne.b*Math.cos(a);return Math.sqrt(c*c+r*r+h*h)},lf=(i,t,e)=>{let n=fs(i,t,e);if(n>.09||n<-.09)return n;let s=me(jy(i,t,e),.06,.125);if(s<=0)return n;let r=i/.45,o=(t-.45-be)/.3,a=(e-.15)/.4,c=Math.sqrt(r*r+o*o+a*a)||1;return n-.085*s*(Qy(r/c,o/c,a/c)-.8)},xa=[0,.47+be,-.4],_h=(i,t,e)=>(t-=be,An(An(ui(i,t-.52,e+.42,.085,.1,.085),ui(i,t-.64,e+.4,.165,.16,.16),.08),ui(i,t-.72,e+.3,.15,.13,.15),.08)),tv=Sa(24,5.2),hf=(i,t,e)=>{let n=_h(i,t,e);if(n>.08||n<-.08)return n;let s=i/.2,r=(t-be-.64)/.22,o=(e+.37)/.22,a=Math.sqrt(s*s+r*r+o*o)||1;return n-.07*me(t-be,.5,.58)*(tv(s/a,r/a,o/a)-.8)};function ba(i,t,e,n,s,r,o){let a=zd(i,e,n,s);if(Od(a.pos,i,s*.3,1),o!=null)for(let c=1;c<a.pos.length;c+=3)a.pos[c]<o&&(a.pos[c]=o);return kd(a,t,s*.6,r)}function dh(i,t,e,n,s,r={}){let o=[],a=[],c=[],h=new ft,d=t+(s?0:1),f=r.loop?i:i+1;for(let l=0;l<f;l++)for(let p=0;p<d;p++)e(l/i,p/t).toArray(o,o.length),n(l/i,p/t,h),c.push(h.r,h.g,h.b);for(let l=0;l<i;l++)for(let p=0;p<(s?d:d-1);p++)a.push([l*d+p,(l+1)%f*d+p,l*d+(p+1)%d,(l+1)%f*d+(p+1)%d,l,p]);let u=new Ee;if(u.setAttribute("position",new Yt(o,3)),u.setAttribute("color",new Yt(c,3)),u.setIndex(a.flatMap(([l,p,x,g])=>[l,p,x,x,p,g])),u.computeVertexNormals(),r.hard){let l=u.attributes.normal.array,p=[],x=[],g=[],m=[];a.forEach(([v,b,_,F,S,w],T)=>{n((S+.5)/i,(w+.5)/t,h);for(let M of[v,b,_,F])p.push(o[M*3],o[M*3+1],o[M*3+2]),x.push(l[M*3],l[M*3+1],l[M*3+2]),g.push(h.r,h.g,h.b);m.push(T*4,T*4+1,T*4+2,T*4+2,T*4+1,T*4+3)}),u.dispose(),u=new Ee,u.setAttribute("position",new Yt(p,3)),u.setAttribute("normal",new Yt(x,3)),u.setAttribute("color",new Yt(g,3)),u.setIndex(m)}return u}function yh(i,t){let e=t&&t.kind?{neck:t}:t||{},n=e.neck||null,s=i,r=s.colors,o=Ud(1),a=j=>new ft(j),c=o.seg,h=new ue;h.name="daizu3d";let d=r.chest===r.body?Qd(r.body,Hr(r.body)>.7?0:.1):r.chest,f=r.face===r.main?Qd(r.main,Hr(r.main)>.7?0:.16):r.face,u=r.chest!==r.body?Gr(r.body,r.chest,.5):r.body,l=j=>Gr(j,"#F3C2C9",.55),p=Hr(r.main)<.12,x=Hr(f)<.12?"#F4E6EA":"#3A2A33",g={main:a(r.main),body:a(r.body),face:a(r.face),chest:a(d),paws:a(r.paws),muzzle:a(f),ruff:a(u),tail:a(r.tail)},m=o.group(h,0,0,0,"chest"),v=o.group(h,0,0,0,"pelvis"),b=o.group(h,0,0,0,"neck"),_=On.map((j,it)=>o.group(h,0,0,0,"paw"+it)),F=o.group(h,Zn[0],Zn[1],Zn[2],"head");F.userData.pid=Nn.head;let S=o.group(F,0,0,0,"mouth-w"),w=o.group(F,0,0,0,"mouth-o"),T=o.group(F,0,0,0,"blush");w.visible=T.visible=!1;let M=.383,y=.04,E={short:112,medium:116,long:119}[s.muzzle]||112,R=(100-(E+2))/51,D=.58,L=Sa(56,2.1),V=(j,it)=>me(it,.2,.6)*(1-me(j,.4,.75)),z=rh(c(88),c(64),(j,it,kt)=>1+.2*(L(j,it,kt)-.8)*(1-V(it,kt)),(j,it,kt,Wt)=>{Wt.copy(g.main),s.face==="lower"&&Wt.lerp(g.face,Math.max(Xy(j,it,0,-.59,.8,.59,.09),me(-it,.78,.92))*me(kt,-.3,.12))});o.add(F,z,o.paint,0,0,0,qe[0],qe[1],qe[2]).name="skull";let J=(j,it,kt,Wt=0)=>{let jt=new I(j,it,kt??Math.sqrt(Math.max(0,1-j*j-it*it))).normalize(),Qt=new I(jt.x*qe[0],jt.y*qe[1],jt.z*qe[2]),ie=new I(Qt.x/qe[0]**2,Qt.y/qe[1]**2,Qt.z/qe[2]**2).normalize();return{p:Qt.addScaledVector(ie,-Wt),n:ie}},H=[],K=[.06,.07,.03],ut=Hr(r.eye)>.06,st=o.plain(p?"#FFF2EA":"#2E2430");for(let j of[-1,1]){let{p:it,n:kt}=J(j*M,y,null,.012),Wt=o.group(F,it.x,it.y,it.z);Wt.quaternion.setFromUnitVectors(jd,kt.clone().add(new I(0,0,.7)).normalize());let jt=o.group(Wt,0,0,0,"eye-open"),Qt=o.group(Wt,0,0,.012,"eye-happy"),ie=o.group(Wt,0,0,.012,"eye-closed");p&&o.oval(jt,o.plain(Gr(r.main,"#ffffff",.42)),0,0,-.004,K[0]*1.24,K[1]*1.22,K[2]*.7),o.oval(jt,o.plain(r.eye),0,0,0,...K),ut&&o.oval(jt,o.plain("#1E1620"),0,-.002,K[2]*.72,.029,.04,.012),o.dot(jt,o.flat("#ffffff"),.022,.028,K[2]*.92,.021,.021,.01),o.dot(jt,o.flat("#ffffff",.85),-.022,-.03,K[2]*.85,.01,.01,.006),ah(o,Qt,[[-.06,-.013,0],[-.032,.012,.006],[0,.021,.008],[.032,.012,.006],[.06,-.013,0]],.0125,st),ah(o,ie,[[-.06,.002,0],[-.03,-.0175,.006],[0,-.0233,.008],[.03,-.0175,.006],[.06,.002,0]],.0115,st),Qt.visible=ie.visible=!1,Wt.userData.parts={open:jt,happy:Qt,closed:ie},H.push(Wt)}let At={short:.085,medium:.095,long:.145}[s.muzzle]??.085,rt={short:[.17,.115,.135],medium:[.18,.125,.16],long:[.185,.13,.21]}[s.muzzle]||[.17,.115,.135],q=-qe[1]*({short:.4,medium:.43,long:.46}[s.muzzle]??.4),Q=Math.sqrt(1-(q/qe[1])**2)*qe[2]+At-rt[2];qy(o.add(F,rh(c(32),c(24),null,(j,it,kt,Wt)=>Wt.copy(g.muzzle)),o.paint,0,q,Q,...rt),qe,.85).name="muzzle";let pt=(j,it,kt)=>[j*rt[0],q+it*rt[1],Q+Math.sqrt(Math.max(0,1-j*j-it*it))*rt[2]+kt],ot=pt(0,.5,-.01),Pt=s.muzzle==="short"?.9:1;o.add(F,rh(c(24),c(16),(j,it)=>1+.13*Math.sin(3*Math.atan2(it,j))*(j*j+it*it)),o.plain(r.nose),ot[0],ot[1]+.003,ot[2],.0585*Pt,.0445*Pt,.042*Pt),o.dot(F,o.flat("#ffffff",.6),-.018*Pt,ot[1]+.017,ot[2]+.031,.014,.008,.005);let Vt=o.plain(x);oh(o,F,[pt(0,.18,.002),pt(0,-.08,.002)],.007,Vt);for(let j of[-1,1])ah(o,S,[pt(0,-.08,.002),pt(j*.2,-.24,.002),pt(j*.42,-.06,.002)],.007,Vt);{let j=[],it=[];for(let ie=0;ie<=5;ie++)for(let Ie=0;Ie<=12;Ie++){let Ht=Ie/12*2-1,ge=-.06-.116*(1-Ht*Ht),Ne=-.06-.52*(1-Ht*Ht);if(j.push(...pt(.39*Ht,ge+(Ne-ge)*ie/5,.005)),ie&&Ie){let rn=ie*13+Ie,Pe=rn-1,Ye=rn-13,Je=Ye-1;it.push(Je,Pe,Ye,Ye,Pe,rn)}}let jt=new Ee;jt.setAttribute("position",new Yt(j,3)),jt.setIndex(it),jt.computeVertexNormals(),o.add(w,jt,o.plain("#7A2F43"));let Qt=pt(0,-.6,0);o.oval(w,o.plain("#F38BA0"),Qt[0],Qt[1],Qt[2],.037,.028,.014)}let Ut=o.oval(F,o.plain("#F38BA0"),0,q-rt[1]*.72,Q+rt[2]*.62,.042,.022,.05);Ut.rotation.x=.45,Ut.visible=!1;for(let j of[-1,1]){let it=J(j*D,R,null,-.003),kt=new Fe().setFromUnitVectors(jd,it.n);o.dot(F,o.flat("#FF9DB2",.45),it.p.x,it.p.y,it.p.z,.0567,.0333,.005).quaternion.copy(kt),o.dot(T,o.flat("#FF8FA8",.42),it.p.x+it.n.x*.002,it.p.y+it.n.y*.002,it.p.z+it.n.z*.002,.058,.036,.005).quaternion.copy(kt)}let Zt=[];{let j=[[1,0],[.94,.2],[.74,.45],[.46,.72],[.16,.94],[.01,1]],it=.102,kt=.19,Wt=[[.92,-.6],[1.02,-.28],...j];for(let jt of[-1,1]){let Qt=J(jt*.52,.79,.1,0),ie=o.group(F,Qt.p.x,Qt.p.y,Qt.p.z),Ie=r.ear,Ht=o.add(ie,new ns(Wt.map(([rn,Pe])=>new ht(rn*it,Pe*kt)),22),o.std(Ie),0,0,0);Ht.scale.z=.68,o.oval(ie,o.plain(l(Ie)),0,kt*.4,it*.68*.52,it*.5,kt*.32,it*.1);let ge=-jt*.3,Ne=jt*.28;ie.rotation.set(0,Ne,ge),ie.userData.pid=jt<0?Nn.earL:Nn.earR,Zt.push({g:ie,rx:0,ry:Ne,rz:ge,x:0,vx:0})}}let tt=ba(lf,fs,[-.52,.2+be,-.32],[.52,.8+be,.62],Ma.mane,(j,it,kt,Wt,jt,Qt,ie)=>{ie.copy(g.body).lerp(g.ruff,me(kt,-.05,.25))}),dt=o.add(b,tt,o.skin);dt.name="mane",dt.userData.pid=Nn.torso;let U=n&&n.kind==="scarf"?n.p||{}:null,Rt=[];if(U){let j=(U.tri||[U.c,U.c,U.c]).map(Ye=>new ft(Ye)),it=51,kt=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],Wt=new I,jt=new I,Qt=dh(kt.length,it*3,(Ye,Je)=>{let[dn,on]=kt[Math.round(Ye*kt.length)%kt.length],Rn=Je*Math.PI*2,C=(on?-.014:.011+.006*(1-dn*dn))-.1*dn*ne.hb;return hh(Rn,jt).addScaledVector(ga(Rn,Wt),C).addScaledVector(Wr,dn*ne.hb).clone()},(Ye,Je,dn)=>dn.copy(j[Math.floor(Je*it+1e-6)%3]),!0,{loop:!0,hard:!0}),ie=o.add(b,Qt,o.cloth);ie.name="band",ie.userData.pid=Nn.band;let Ie=.52,Ht=hh(Ie).addScaledVector(ga(Ie),.034).addScaledVector(Wr,-.012),ge=tf(Ie),Ne=ga(Ie),rn=o.add(b,o.sphere,o.std(U.c||"#ffffff"),Ht.x,Ht.y,Ht.z,.052,.047,.04);rn.quaternion.setFromRotationMatrix(new re().makeBasis(ge,Wr,Ne)),rn.userData.pid=Nn.knot;let Pe=[0,0,0,0,0];[[.25,.25,.085,Nn.endA,.012],[-.32,.19,.078,Nn.endB,0]].forEach(([Ye,Je,dn,on,Rn],C)=>{let X=[],Y=[],O=Ht.clone().addScaledVector(Wr,-.02).addScaledVector(Ne,.012),xt=new I(0,-1,0).addScaledVector(Ne,.5).addScaledVector(ge,Ye).normalize();for(let ae=0;ae<=14;ae++){ae&&(O.addScaledVector(xt,Je/14),xt.lerp(un.set(0,-1,0).addScaledVector(ge,Ye*.35),.3).normalize());for(let qt=0;qt<4;qt++){let It=fs(O.x,O.y,O.z)-(.03+Rn);zi(fs,O.x,O.y,O.z,.008,Pe),It<0&&O.addScaledVector(un.set(Pe[0],Pe[1],Pe[2]),-It)}zi(fs,O.x,O.y,O.z,.02,Pe),X.push(O.clone()),Y.push(new I(Pe[0],Pe[1],Pe[2]))}let Mt=o.group(b,Ht.x,Ht.y,Ht.z,"scarf-end"+C),Dt=ae=>js.subVectors(X[Math.min(14,ae+1)],X[Math.max(0,ae-1)]).normalize(),Ft=ae=>{let qt=Dt(ae).clone(),It=new I().crossVectors(qt,Y[ae]).normalize(),tn=new I().crossVectors(It,qt).normalize();return{t:qt,w:It,n:tn}},Xt=X.map((ae,qt)=>Ft(qt)),$t=ae=>dn*(.6+.4*me(ae,0,.3))*.5,Lt=dh(14,8,(ae,qt)=>{let It=Math.round(ae*14),tn=Math.round(qt*8)%8,ce=tn>=4,an=ce?(7-tn)/3:tn/3,$n=Xt[It];return X[It].clone().sub(Ht).addScaledVector($n.w,(an*2-1)*$t(ae)).addScaledVector($n.n,(ce?-.006:.006)+.008*Math.sin(an*Math.PI)*(ce?0:1))},(ae,qt,It)=>It.copy(j[[1,2,0][Math.floor(ae*Je/.04)%3]]),!0,{hard:!0}),oe=o.add(Mt,Lt,o.cloth);oe.userData.pid=on;let xe=o.plain(U.tri?U.tri[0]:Gr(U.c,"#2A1E2A",.3)),_e=Xt[14];for(let ae of[-.6,0,.6]){let qt=X[14].clone().sub(Ht).addScaledVector(_e.w,ae*$t(1)),It=qt.clone().addScaledVector(_e.t,.034);oh(o,Mt,[qt.toArray(),It.toArray()],.008,xe).userData.pid=on}Mt.userData.pid=on,Rt.push({g:Mt,ax:0,az:0,vx:0,vz:0,len:Je})})}let at=Kd({kit:o,head:F,neckG:b,HR:qe,eyes:H,sheet:dh,ringPt:hh,ringOut:ga,ringTan:tf,RU:Wr,RING:ne,maneSmooth:fs},{head:e.head,face:e.face,neck:n&&n.kind!=="scarf"?n:null});if(at.hideEars)for(let j of Zt)j.g.visible=!1;let gt=o.group(v,...xa,"tail");gt.userData.pid=Nn.tail,gt.rotation.order="YXZ";let mt=ba(hf,_h,[-.26,.38+be,-.64],[.26,.92+be,-.1],Ma.tail,(j,it,kt,Wt,jt,Qt,ie)=>ie.copy(g.tail));mt.translate(-xa[0],-xa[1],-xa[2]),o.add(gt,mt,o.paint).name="plume";let Nt=o.plain(Gr(r.paws,Wy,.36));On.forEach((j,it)=>{if(_[it].userData.pid=Nn.torso,!j.hind)for(let kt of[-1,1]){let Wt=[.62,.3,-.02,-.3].map(jt=>{let Qt=kt*.34,ie=Math.sqrt(Math.max(0,1-Qt*Qt-jt*jt));return[j.paw[0]+Qt*j.pawR[0],j.paw[1]+jt*j.pawR[1],j.paw[2]+ie*j.pawR[2]+.0015]});oh(o,_[it],Wt,.0048,Nt)}}),Zy(h),Yy(h,new Set([h,m,b,v,gt,F,S,w,T,..._,...H,...H.flatMap(j=>Object.values(j.userData.parts)),...Zt.map(j=>j.g),...Rt.map(j=>j.g),...at.pivots]),new Set([Ut])),Jy(F,qe);let yt=new ft,P=ba(of,rf,[-.46,-.03,-.54],[.46,.72+be,.46],Ma.torso,(j,it,kt,Wt,jt,Qt,ie)=>{let Ie=1-me(Math.abs(j),.11,.2),Ht=it-be,ge=Math.max(me(-jt,.45,.85)*me(Ht,.1,.17)*Ie,me(Qt,.45,.85)*(1-me(Ht,.36,.52))*me(Ht,.16,.22)*Ie);ie.copy(g.body).lerp(g.chest,.9*ge)},.0015),A=P.attributes.position.count,G=P.attributes.position.array,B=new Uint16Array(A*4),Z=new Float32Array(A*4),W=16,lt=new Float32Array(W),ct=[0,0,0],_t=[9,9,9,9];for(let j=0;j<A;j++){let it=G[j*3],kt=G[j*3+1],Wt=G[j*3+2];lt.fill(0);let jt=Yr(it,kt,Wt),Qt=0;for(let Ht=0;Ht<4;Ht++)_t[Ht]=it>0!=On[Ht].s>0&&Math.abs(it)>.1?9:(ph(On[Ht],it,kt,Wt,ct),An(An(ct[0],ct[1],.02),ct[2],.03));if(On.forEach((Ht,ge)=>{if(_t[ge]>8)return;ph(Ht,it,kt,Wt,ct);let Ne=_t[ge],rn=1;for(let Rn=0;Rn<4;Rn++)Rn!==ge&&(rn*=me(_t[Rn]-Ne,-.02,.02));let Pe=me(jt-Ne,-.035,.03)*rn,Ye=0;Ht.hn&&(Ye=1-me(ui(it-Ht.hn[0],kt-Ht.hn[1],Wt-Ht.hn[2],er[0],er[1],er[2]),-.03,.05));let Je=me(ct[0]-ct[1],-.03,.03),dn=me(ct[1]-ct[2],-.02,.025),on=2+ge*3;lt[on]=Pe*(1-Je),lt[on+1]=Pe*Je*(1-dn),lt[on+2]=Pe*Je*dn,Qt+=lt[on]+lt[on+1]+lt[on+2],Ht.hn&&(lt[12+ge]=Ye*(1-Pe),Qt+=lt[12+ge])}),Qt>1){for(let Ht=2;Ht<W;Ht++)lt[Ht]/=Qt;Qt=1}let ie=1-me(Wt,-.17,.06);lt[0]=(1-Qt)*(1-ie),lt[1]=(1-Qt)*ie;let Ie=0;for(let Ht=0;Ht<4;Ht++){let ge=0;for(let Ne=1;Ne<W;Ne++)lt[Ne]>lt[ge]&&(ge=Ne);B[j*4+Ht]=ge,Z[j*4+Ht]=lt[ge],Ie+=lt[ge],lt[ge]=-1}for(let Ht=0;Ht<4;Ht++)Z[j*4+Ht]=Math.max(0,Z[j*4+Ht])/Ie}P.setAttribute("skinIndex",new ve(B,4)),P.setAttribute("skinWeight",new ve(Z,4)),$y(P,Nn.torso);let wt=[],et=j=>{let it=new Mr;return it.name=j,h.add(it),wt.push(it),it},Ct=et("b-chest"),Bt=et("b-pelvis"),Ot=On.map((j,it)=>({L:j,upper:et("b-up"+it),lower:et("b-low"+it),paw:et("b-paw"+it),j0:Mn(j.j0),j1:Mn(j.j1),j2:Mn(j.j2),dirU:Mn(j.j1).sub(Mn(j.j0)).normalize(),dirL:Mn(j.j2).sub(Mn(j.j1)).normalize(),pole:Mn(j.pole),home:Mn(j.j2)})),Et=[et("b-hn2"),et("b-hn3")];h.updateMatrixWorld(!0);let Jt=new Vo(wt),Gt=new Hs(P,o.skin);Gt.name="torso",Gt.castShadow=!0,Gt.receiveShadow=!1,Gt.frustumCulled=!1,h.add(Gt),Gt.bind(Jt,new re),Nd(h,o.ink);let zt=[];for(let j=0;j<A;j++){let it=G[j*3],kt=G[j*3+1],Wt=G[j*3+2];Wt<-.05&&Yr(it,kt,Wt)<.015&&zt.push(it,kt,Wt)}let N=.1,vt=j=>{let it=new Fe().setFromAxisAngle(Gi,-j),kt=new Fe().setFromAxisAngle(Gi,-(j+N)),Wt=Vi.clone().sub(zn).applyQuaternion(it).add(zn),jt=9;for(let Qt=0;Qt<zt.length;Qt+=3)un.set(zt[Qt],zt[Qt+1],zt[Qt+2]).sub(Vi).applyQuaternion(kt).add(Wt),un.y<jt&&(jt=un.y);return jt},$=0,nt=1.2;for(let j=0;j<22;j++){let it=($+nt)/2;vt(it)>.012?$=it:nt=it}let St=$,Tt=.4,Kt=Math.max(0,.012-vt(St+Tt)),Ce=On.map(j=>{if(!j.hind)return[j.s*.09,nr,j.foot[2]-.005];let it=new Fe().setFromAxisAngle(Gi,-St),kt=new Fe().setFromAxisAngle(Gi,-(St+N)),Wt=Vi.clone().sub(zn).applyQuaternion(it).add(zn),jt=Mn(j.j0).sub(Vi).applyQuaternion(kt).add(Wt);return[j.s*(Math.abs(jt.x)+.155),nr,jt.z+.17]});return h.userData.height=.33+be,h.userData.ink=o.ink,h.userData.flats=o.flats,h.userData.size={H:.33+be,BW:fi[0],BH:fi[1],BL:fi[2],HR:qe,headY:Zn[1],headZ:Zn[2],top:Zn[1]+qe[1]+.2,fit:Zn[1]-be+qe[1]+.1},h.userData.rig3={head:F,eyes:H,ears:Zt,tongue:Ut,mouthW:S,mouthO:w,blush:T,chestG:m,pelvisG:v,neckG:b,pawG:_,tailG:gt,ends:Rt,bChest:Ct,bPelvis:Bt,legRig:Ot,hnBones:Et,skeleton:Jt,skin:Gt,sitC:St,sitP:N,sitFoot:Ce,begA:Tt,begLift:Kt,lieDrop:.13+be,seed:Hy(r.main)[0]%17/10,st:null},Ta(h,0,0,{sit:0}),h}function wa(i){let t=i.userData.rig3;t&&t.skeleton&&t.skeleton.dispose(),Cd(i)}var fh=[.105,.22,.47],Ks=.58,ev=.33,nv=[0,.5,.56,.06],iv=[[.12,.045,.5],[-.12,.045,.5],[.26,.045,.07],[-.26,.045,.07]],Cn=new I,Ue=new I,_a=new I,Qs=new I,Bn=new I,Xr=new I,Te=new I,di=new Fe,ds=new Fe,ya=new Fe,va=new Fe,qr=new I,ef=new I(...ne.c),sv=new I(Zn[0]-ne.c[0],Zn[1]-ne.c[1],Zn[2]-ne.c[2]),rv=.5,ki=(i,t,e)=>i+(t-i)*e;function ov(i){return{phi:0,v:0,dropF:0,dropH:0,legs:i.legRig.map(t=>({p:t.home.clone(),sw:null,cyc:-1,lift:0,pitch:0})),bounce:0,bounceV:0,lastBy:0,wagT:0}}function av(i,t,e,n,s,r,o){let a=Math.max(1,Math.ceil(o/.012)),c=o/a;for(let h=0;h<a;h++)i[e]+=(-s*s*(i[t]-n)-2*r*s*i[e])*c,i[t]+=i[e]*c}function Ta(i,t,e,n={}){let s=i.userData.rig3;if(!s)return;let r=s.st||(s.st=ov(s)),o=!!n.calm,a=o?0:t;e=ps(e||0,0,.1);let c=hn(n.lie),h=hn(n.sit)*(1-c),d=hn(n.sleep),f=n.happy||0,u=Math.max(0,n.air||0),l=me(u,.03,.14),p=hn(n.crouch),x=hn(n.land),g=(1-h)*(1-c),m=hn(n.beg)*h,v=hn(n.bow)*g*(1-l),b=hn(n.headDrop)*(1-l),_=hn(n.sad),F=hn(n.wag),S=n.dx||0,w=n.dz||0,T=n.dth||0,M=Math.cos(T),y=Math.sin(T),E=e>0?S/e:0,R=e>0?w/e:0,D=e>0?T/e:0,L=Math.hypot(E,R),V=L+Math.abs(D)*.2;r.v+=(L-r.v)*(1-Math.exp(-e*10));let z=g<.5||l>.5,J=V>.05&&!z,H=ps(V/ev,1.5,3.6);J&&(r.phi+=H*e);let K=0;for(let B of r.legs)B.sw&&K++;let ut=B=>{let Z=B.x-S,W=B.z-w;B.x=Z*M-W*y,B.z=Z*y+W*M};r.legs.forEach((B,Z)=>{let W=s.legRig[Z].home;B.sw?ut(B.sw.from):ut(B.p);let lt=r.phi+nv[Z],ct=Math.floor(lt),_t=lt-ct;if(!B.sw){let wt=Math.hypot(B.p.x-W.x,B.p.z-W.z);(J?_t>=Ks&&B.cyc!==ct||wt>.14:wt>.02&&K===0)?(B.sw={t:0,dur:J?Math.max(.1,(1-(_t>=Ks?_t:Ks))/H):.15,from:B.p.clone(),lift:J?.034+.04*hn(r.v/.8):.026},B.cyc=ct,K++):(B.pitch=J?.3*me(_t,Ks-.1,Ks):0,B.lift=0)}if(B.sw){let wt=B.sw;wt.t+=e/wt.dur;let et=hn(wt.t),Ct=et*et*(3-2*et),Bt=0,Ot=0;if(J){let Et=Ks/(2*H);Bt=(E+D*W.z)*Et,Ot=(R-D*W.x)*Et;let Jt=Math.hypot(Bt,Ot);Jt>.11&&(Bt*=.11/Jt,Ot*=.11/Jt)}B.p.x=wt.from.x+(W.x+Bt-wt.from.x)*Ct,B.p.z=wt.from.z+(W.z+Ot-wt.from.z)*Ct,B.lift=wt.lift*Math.pow(Math.sin(Math.PI*Math.pow(et,.85)),.9),B.pitch=.55*(1-et)*Math.sin(Math.PI*Math.pow(et,.6))+.3*(1-me(et,0,.25))-.2*me(et,.5,.85)*(1-me(et,.88,1)),wt.t>=1&&(B.sw=null,B.lift=0,B.pitch=0)}});let st=me(r.v,.04,.35)*g*(1-l),At=r.phi*Math.PI*2,rt=o?0:Math.sin(a*(d>.5?1.5:2.3)),q=s.sitC*h+s.begA*m,Q=(s.sitC+s.sitP)*h+s.begA*m,pt=Math.cos(At-.44*Math.PI*2),ot=st*(.012+.014*(1+Math.cos(2*At-1.04*Math.PI))),Pt=-s.lieDrop*c+u-.05*p-.05*Math.sin(Math.PI*x)+.003*rt*(1-l)-ot+s.begLift*m-.17*v-.035*b*g;di.setFromAxisAngle(Gi,-q-.04*p+.05*l+.46*v+.1*b*g).premultiply(ya.setFromAxisAngle(pa,.03*st*pt)),ds.setFromAxisAngle(Gi,-Q+.06*p-.08*l+.12*v).premultiply(ya.setFromAxisAngle(pa,-.075*st*pt)),Bn.copy(zn),Bn.x+=.006*st*Math.sin(At-.3),Bn.y+=Pt,Bn.z+=-.012*h,Xr.copy(Vi).sub(zn).applyQuaternion(di).add(Bn);let Vt=0,Ut=0;z||s.legRig.forEach((B,Z)=>{let W=r.legs[Z];if(W.sw)return;let lt=!B.L.hind,ct=(B.L.a+B.L.b)*.985;lt?Cn.copy(B.j0).sub(zn).applyQuaternion(di).add(Bn):Cn.copy(B.j0).sub(Vi).applyQuaternion(ds).add(Xr);let _t=(Cn.x-W.p.x)**2+(Cn.z-W.p.z)**2,wt=Cn.y-(nr+Math.sqrt(Math.max(0,ct*ct-_t)));lt?Vt=Math.max(Vt,wt):Ut=Math.max(Ut,wt)});let Zt=1-Math.exp(-e*28);r.dropF+=(Math.min(.06,Vt)-r.dropF)*Zt,r.dropH+=(Math.min(.06,Ut)-r.dropH)*Zt,Bn.y-=r.dropF,Xr.y-=r.dropH,s.bChest.quaternion.copy(di),s.bChest.position.copy(Bn).sub(Te.copy(zn).applyQuaternion(di)),s.bPelvis.quaternion.copy(ds),s.bPelvis.position.copy(Xr).sub(Te.copy(Vi).applyQuaternion(ds)),s.chestG.position.copy(s.bChest.position),s.chestG.quaternion.copy(di),s.pelvisG.position.copy(s.bPelvis.position),s.pelvisG.quaternion.copy(ds),s.legRig.forEach((B,Z)=>{let W=r.legs[Z],lt=B.L,ct=!lt.hind;ct?Cn.copy(B.j0).sub(zn).applyQuaternion(di).add(Bn):Cn.copy(B.j0).sub(Vi).applyQuaternion(ds).add(Xr);let _t=W.pitch;if(Ue.set(W.p.x,nr+W.lift+Math.max(0,.1*Math.sin(W.pitch)),W.p.z),Qs.copy(B.pole),h>0){let wt=s.sitFoot[Z];Ue.x=ki(Ue.x,wt[0],h),Ue.z=ki(Ue.z,wt[2],h),Ue.y=ki(Ue.y,wt[1],h)+.03*Math.sin(Math.PI*h),ct||Qs.lerp(Te.set(lt.s*.6,.7,.2),h)}if(c>0){let wt=iv[Z];Ue.x=ki(Ue.x,wt[0],c),Ue.z=ki(Ue.z,wt[2],c),Ue.y=ki(Ue.y,wt[1],c),ct?Qs.lerp(Te.set(lt.s*.3,.9,.3),c):Qs.lerp(Te.set(lt.s*.9,.35,0),c)}if(ct&&m>0&&(Te.set(lt.s*fh[0],fh[1]+be,fh[2]).sub(zn).applyQuaternion(di).add(Bn),Te.y+=.03*Math.sin(a*9+(lt.s>0?0:Math.PI))*hn(n.paw),Ue.lerp(Te,m),_t=ki(_t,1.05,m),Qs.lerp(Te.set(lt.s*.55,-.5,.65),m)),ct&&v>0&&(Ue.z+=.15*v,Ue.x+=lt.s*.02*v),l>0&&(Te.copy(Cn),Te.y-=ct?.25:.24,Te.z+=ct?.11:-.12,Ue.lerp(Te,l),_t=ki(_t,ct?.5:.65,l)),Te.copy(Ue),nf(Cn,Ue,lt.a,lt.b,Qs,_a),W.err=Te.distanceTo(Ue),B.upper.quaternion.setFromUnitVectors(B.dirU,Te.subVectors(_a,Cn).normalize()),B.upper.position.copy(Cn).sub(Te.copy(B.j0).applyQuaternion(B.upper.quaternion)),!ct){let wt=s.hnBones[Z-2],et=1+.36*h;wt.quaternion.copy(ds).slerp(B.upper.quaternion,.35),wt.scale.setScalar(et),wt.position.copy(Cn).sub(Te.copy(B.j0).multiplyScalar(et).applyQuaternion(wt.quaternion)),wt.position.x+=lt.s*.07*h}B.lower.quaternion.setFromUnitVectors(B.dirL,Te.subVectors(Ue,_a).normalize()),B.lower.position.copy(_a).sub(Te.copy(B.j1).applyQuaternion(B.lower.quaternion)),B.paw.quaternion.setFromAxisAngle(Gi,_t),!ct&&h>0&&B.paw.quaternion.premultiply(ya.setFromAxisAngle(pa,lt.s*.32*h)),B.paw.position.copy(Ue).sub(Te.copy(B.j2).applyQuaternion(B.paw.quaternion)),s.pawG[Z].position.copy(B.paw.position),s.pawG[Z].quaternion.copy(B.paw.quaternion)});let tt=Pt-r.dropF,dt=e>0?ps((tt-r.lastBy)/e,-3,3):0;r.lastBy=tt,av(r,"bounce","bounceV",o?0:-dt*.05,16,.32,e);let U=s.head,Rt=.13*d;va.setFromAxisAngle(Gi,-rv*q-.04*p+.05*l+.2*v+.3*b).premultiply(ya.setFromAxisAngle(pa,.03*st*pt)),qr.copy(ef).sub(zn).applyQuaternion(di).add(Bn),qr.y-=.07*d+.07*b,qr.z+=.02*d+.03*b,s.neckG.quaternion.copy(va),s.neckG.position.copy(qr).sub(Te.copy(ef).applyQuaternion(va)),Te.copy(sv).applyQuaternion(va).add(qr);let at=hn(n.chew),gt=Math.sin(a*19);U.position.set(Te.x*.5,Te.y-(Rt-.07*d)+.004*rt-.15*b+.008*at*gt,Te.z+.03*d+.07*b),U.rotation.set((n.pitch||0)+.028*st*Math.sin(At*2+.6)+.1*d+.05*p-.06*l+.62*b+.1*_+.03*at*gt+(st>.1?0:.012*Math.sin(a*1.65)),n.yaw||0,(n.roll||0)+(st>.1||d>.1?0:.03*Math.sin(a*1.34)));let mt=f>.3||F>.3,Nt=mt?7.4:st>.5?6:3.4;r.wagT+=e*Nt*(o?0:1);let yt=Math.sin(r.wagT)*(mt?1:.55)*(1-.9*d)*(1-.7*_);s.tailG.rotation.set(Q*.8+.25*c-.2*l+r.bounce*1.2-.35*_-.12*v,yt*.3+.5*h,yt*.3-.95*h-.3*c),s.ears.forEach((B,Z)=>{let W=Z?1:-1,lt=n.ear?Math.sin(n.ear*Math.PI*5)*.24*(1-n.ear):0;B.g.rotation.set(B.rx-r.bounce*2.2-.22*_,B.ry,B.rz+(Z===0?lt:0)-W*(f>.5?.07:0)-W*.3*_+W*.02*Math.sin(a*1.1+Z))}),s.ends.forEach((B,Z)=>{let W=ps(r.bounce*3.2+st*.05*Math.sin(At*2+Z)+.5*l,-.03,.9);B.g.rotation.set(-W*.8,0,W*.5+st*.04*Math.sin(At+Z*1.3))});let P=o?0:Math.max(0,1-Math.abs((a+s.seed)%4.3-3.6)/.11),A=d>.5||n.eyes==="closed"?"closed":f>.5||n.eyes==="happy"?"happy":"open",G=d>.5?!1:at>.5?gt>.1:(n.mouth||0)>.5||A==="happy";for(let B of s.eyes){let Z=B.userData.parts;Z.open.visible=A==="open",Z.happy.visible=A==="happy",Z.closed.visible=A==="closed",Z.open.scale.y=1-.92*P}s.mouthW.visible=!G,s.mouthO.visible=G,s.blush.visible=A==="happy",s.tongue&&(s.tongue.visible=!!n.pant&&A!=="closed"&&!G)}var cv={torsoPuff:of,torsoSmooth:rf,manePuff:lf,maneSmooth:fs,tailPuff:hf,tailSmooth:_h,sdfMesh:ba,collarD:af,plugD:cf,coreD:Yr,LEGS:On,RING:ne,CELL:Ma};var ff=i=>!!i&&i.breedId==="pomeranian",Aa={bsit:1,bup:1,bdown:1},uf={sit:1,down:1,sleep:1,side:1,beg:1,cheer:1,lean:1},df=.5,Ea=.62,lv=.6,hv={sit:1.1,paw:1.6,down:1.5,spin:1,bigjump:.9,high:1.6,roll:1.3,bow:1.4,dance:1.8,bang:2.2,stretch:1.6,punch:1.5};function pf(i,t,e){let n={g:new Gs,m:null,S:1,u:2.5,v:2.5,yaw:0,want:0,move:null,pose:null,sit:1,lie:0,sleep:0,beg:0,bow:0,drop:0,sad:0,jump:-1,jumpDur:.62,jumpH:1,land:0,spin:0,spinning:!1,lookAt:0,pitch:0,roll:0,ear:0,earAt:5,bedY:0,mv:[0,0,0],tilt:-1,lean:0,leanTo:0,req:null,air:0,gest:null,gestT:0,trick:null,trickT:0,eatT:0,ball:null,shake:0,faceCam:0,first:!0,tint:null,wasBusy:!1,wasHappy:!1};i.add(n.g);let s=new I,r=new I;n.mount=(u,l)=>{n.m&&(wa(n.m),n.g.remove(n.m),n.m=null),n.g.overrideMaterial=Nr();let p=n.m=yh(u,l),x=p.userData.size;n.S=Yn/(x.fit||x.headY+x.HR[1]+.1),p.scale.setScalar(n.S),n.g.add(p),n.light()},n.light=()=>{if(!n.m)return;let u=Bi.day;xh(n.m,gh(new ft(u.hemi[0]),new ft(u.hemi[1]),u.hemi[2],new ft(u.sun[0]),u.sun[1],u.fill)),mh(n.m,t.tint())};function o(u,l){let p=t.n;for(let x=0;x<2;x++){for(let g of t.obstacles){let m=g.r+df,v=u-g.u,b=l-g.v,_=Math.hypot(v,b);if(!(_>=m)){if(_<.35){let F=g.id==="bowl",S=F?g.u-e.cam.position.x:p/2-g.u,w=F?g.v-e.cam.position.z:p/2-g.v,T=Math.hypot(S,w)||1,M=F?1:1-_/.35;v=Me(v/(_||1),S/T,M),b=Me(b/(_||1),w/T,M),_=Math.hypot(v,b)||1}u=g.u+v/_*m,l=g.v+b/_*m}}u=we(u,Ea,p-Ea),l=we(l,Ea,p-Ea)}return[u,l]}function a(u,l){for(let p of t.obstacles){let x=p.r+df,g=u-p.u,m=l-p.v,v=Math.hypot(g,m);v<x&&v>.001&&(u=p.u+g/v*x,l=p.v+m/v*x)}return[u,l]}n.moveTo=(u,l,p)=>{let x=n.req&&Math.hypot(u-n.req[0],l-n.req[1])<.05;if(n.req=[u,l],x&&!n.first&&!(p>0))return;let[g,m]=o(u,l),v=Math.hypot(g-n.u,m-n.v);if(n.first||!(p>0)){n.first=!1,n.move=null,v>.02&&(n.u=g,n.v=m,n.m&&n.m.userData.rig3&&(n.m.userData.rig3.st=null));return}if(v<.02){n.move=null;return}let b=p/1e3,_=Math.abs(Li(Math.atan2(g-n.u,m-n.v),n.yaw)),F=v<.3,S=F?0:Math.min(b*.35,_/7+(n.sit>.5||n.lie>.5?.18:0));n.move={fu:n.u,fv:n.v,tu:g,tv:m,t:0,dur:b,wait:S,small:F,turn:_}},n.event=(u,l)=>{u==="jump"?(c(.62,1),!n.move&&!Aa[n.pose]&&(n.faceCam=1)):u==="tilt"?(n.tilt=0,!n.move&&!Aa[n.pose]&&(n.faceCam=1)):u==="pounce"?c(.42,.45):u==="spin"?(c(1,.7),n.spinning=!0):u==="trick"?(n.trick=l,n.trickT=0,l==="bigjump"?c(.9,1.9):l==="spin"?(c(1,.7),n.spinning=!0):l==="high"&&c(.5,.5,.25),n.faceCam=1):u==="trickEnd"?n.trick===l&&(n.trick=null):u==="face"&&n.lie<.5&&(n.faceCam=1)};function c(u,l,p){n.jump=-(p||0)/u-1e-6,p||(n.jump=0),n.jumpDur=u,n.jumpH=l,n.jumpWait=p||0}n.setLean=u=>{n.leanTo=u==null?0:we(u,-1,1)};function h(u){let p=new Er(.19,3),x=p.attributes.position,g=new Float32Array(x.count*3),m=new ft,v=new Er(1,0),b=v.attributes.position,_=u?"#F497B0":"#FFFFFF",F=u?"#B5577A":"#2E2A33";for(let w=0;w<x.count;w++){s.fromBufferAttribute(x,w).normalize();let T=0;for(let M=0;M<b.count;M++){let y=s.dot(r.fromBufferAttribute(b,M).normalize());y>T&&(T=y)}m.set(u?Math.sin(s.y*16+s.x*5)>.55?F:_:T>.935?F:_),g[w*3]=m.r,g[w*3+1]=m.g,g[w*3+2]=m.b}v.dispose(),p.setAttribute("color",new ve(g,3));let S=new Se(p,new Pi({vertexColors:!0,roughness:.6}));return S.castShadow=!0,S.receiveShadow=!1,S}n.toy=(u,l,p,x)=>{let g=t.n;if(u==="add"){n.ball&&n.toy("remove");let m=h(!!x),v=e.yawFrom(n.u,n.v),b=we(n.u+Math.sin(v)*1.1,.3,g-.3),_=we(n.v+Math.cos(v)*1.1,.3,g-.3);i.add(m),m.position.set(b,2.4,_),n.ball={m,fx:b,fz:_,tx:b,tz:_,fy:2.4,t:0,dur:.55,out:-1,roll:0}}else if(u==="to"&&n.ball){let m=n.ball,v=e.yawFrom(l,p);m.fx=m.m.position.x,m.fz=m.m.position.z,m.fy=m.m.position.y,m.tx=we(l+Math.sin(v)*.66,.3,g-.3),m.tz=we(p+Math.cos(v)*.66,.3,g-.3),m.t=0,m.dur=.8}else u==="remove"&&n.ball&&n.ball.out<0&&(n.ball.out=0)};function d(u){let l=n.ball;if(!l)return!1;if(l.out>=0)return l.out+=u/.3,l.m.scale.setScalar(Math.max(.001,1-l.out)),l.out>=1&&(i.remove(l.m),l.m.geometry.dispose(),l.m.material.dispose(),n.ball=null),!0;if(l.t>=l.dur)return!1;l.t=Math.min(l.dur,l.t+u);let p=l.t/l.dur,x=1-Math.pow(1-p,2.4),g=Me(l.fx,l.tx,x),m=Me(l.fz,l.tz,x),v=Math.abs(Math.sin(p*Math.PI*2.5))*.75*(1-p)*(1-p),b=Math.hypot(g-l.m.position.x,m-l.m.position.z);return l.m.position.set(g,.19+Me(Math.max(0,l.fy-.19),0,Math.min(1,p*3))+v,m),b>1e-4&&Math.hypot(l.tx-l.fx,l.tz-l.fz)>.001&&l.m.rotateOnWorldAxis(s.set(l.tz-l.fz,0,-(l.tx-l.fx)).normalize(),b/.19),!0}n.update=(u,l,p,x)=>{let g=n.m;if(!g)return!1;let m=n.S,v=t.n,b=p.pose||"sit",_=!1,F=!1,S=n.u,w=n.v,T=n.yaw,M=!1;if(b!==n.pose){let zt=n.pose;n.pose=b,M=!0,Aa[b]?n.want=-Math.PI/2:uf[b]&&(!zt||!uf[zt])&&(n.faceCam=b==="sleep"?2:1)}n.gest!==(p.gest||null)&&(n.gest=p.gest||null,n.gestT=0,n.gest==="ear"&&(n.ear=.001)),n.gest&&(n.gestT+=u),n.trick&&(n.trickT+=u,n.trickT>(hv[n.trick]||1.5)+.4&&(n.trick=null));let y=n.move;if(y){y.t+=u;let zt=sa((y.t-y.wait)/Math.max(.05,y.dur-y.wait)),N=Me(zt,Wl(zt),.65),vt=a(Me(y.fu,y.tu,N),Me(y.fv,y.tv,N));n.u=vt[0],n.v=vt[1];let $=y.tu-n.u,nt=y.tv-n.v;!y.small&&Math.hypot($,nt)>.1&&(n.want=Math.atan2($,nt)),y.t>=y.dur&&(n.u=y.tu,n.v=y.tv,n.move=null),F=!y.small,_=!0}let E=t.obstacles[0],R=p.expr==="eat"&&E&&Math.hypot(n.u-E.u,n.v-E.v)<1.4,D=e.yawFrom(n.u,n.v),L=p.expr==="happy";L&&!n.wasHappy&&!p.busy&&(n.faceCam=n.faceCam||1),n.move||(R?n.want=Math.atan2(E.u-n.u,E.v-n.v):n.ball&&(b==="bow"||b==="stand")&&p.busy?n.want=Math.atan2(n.ball.tx-n.u,n.ball.tz-n.v):!Aa[b]&&(n.sleep<.5||n.faceCam===2)&&(p.busy&&!n.faceCam&&(!n.wasBusy||y||M||Math.abs(Li(D,n.want))>.9)&&(n.faceCam=1),n.faceCam&&(n.want=D+(n.faceCam===2?Math.sin(l*7.3)>0?.5:-.5:0))),n.faceCam=0),n.wasBusy=!!p.busy,n.wasHappy=L;let V=Li(n.want,n.yaw),z=!y||y.small,J=z&&Math.abs(V)>lv,H=z?3.8*(J?1-.85*Math.max(n.sit,n.lie):1):Math.max(4.2,y.turn/Math.max(.12,y.wait)*1.25);n.yaw+=x?V:we(V*8,-H,H)*u,Math.abs(V)>.01&&(_=!0);{let zt=n.u-S,N=n.v-w,vt=Math.cos(n.yaw),$=Math.sin(n.yaw);n.mv[0]=(zt*vt-N*$)/m,n.mv[1]=(zt*$+N*vt)/m,n.mv[2]=n.yaw-T}let K=0,ut=0,st=0,At=0,rt=0,q=null,Q=0,pt=p.expr==="happy"?1:0,ot=p.wag?1:0,Pt=p.expr==="eat"?1:0,Vt=p.expr==="sad"?1:0,Ut=0,Zt=null,tt=0,dt=0,U=0,Rt=0,at=!0;switch(b){case"sit":case"lean":K=1;break;case"down":ut=1;break;case"bdown":ut=1,at=!1;break;case"sleep":ut=1,Rt=1;break;case"side":ut=1,pt=1,ot=1;break;case"beg":K=1,st=1,Q=1;break;case"cheer":K=1,st=1,Q=1,pt=1;break;case"bow":At=1,ot=1;break;case"bsit":K=1,at=!1;break;case"bup":K=1,at=!1,q=-.4;break}(p.sleeping||p.expr==="sleep")&&(Rt=ut?1:Rt),R?(n.eatT+=u,K=0,st=0,rt=n.eatT%1.8<.95?1:0,_=!0):n.eatT=0;let gt=n.gest,mt=n.gestT,Nt=zt=>Math.sin(Math.PI*sa(mt/zt));if(gt==="look")U=Math.sin(mt/1.8*Math.PI*2)*.6,at=!1;else if(gt==="yawn"){let zt=Nt(1.6);Ut=zt>.35?1:0,Zt=zt>.5?"closed":null,q=-.3*zt}else gt==="shake"?n.shake=Nt(.8):gt==="scratch"?(dt=.26*Nt(1.7),U=.05*Math.sin(mt*30)):gt==="tailup"?ot=1:gt==="pant"?(tt=1,ot=1):gt==="lick"?tt=mt<.8?1:0:gt==="stretch"?At=Nt(1.9)>.25?1:0:gt==="sniff"?(rt=Nt(1.6)>.2?.9:0,U=.1*Math.sin(mt*8),at=!1):gt==="lookup"&&(q=-.45*Nt(1.3),at=!1);gt!=="shake"&&(n.shake=0);let yt=n.trick,P=n.trickT;yt&&(pt=1,yt==="sit"?(K=1,ut=0):yt==="paw"||yt==="punch"?(K=1,st=.75,Q=1):yt==="down"?(ut=1,K=0):yt==="high"?(K=1,st=1):yt==="roll"?(ut=1,K=0,ot=1):yt==="bow"||yt==="stretch"?(At=1,K=0):yt==="dance"?(K=1,st=1,Q=1,U=.25*Math.sin(P*7)):yt==="bang"?(ut=1,K=0,P>.35&&(Rt=1,pt=0)):(yt==="bigjump"||yt==="spin")&&(K=0),_=!0);let A=n.jump>=0||n.jumpWait>0;(F||A&&!yt)&&(K=0,ut=0,st=0,At=A?0:At),Math.abs(V)>.3&&!F&&((n.sit<.5||J)&&(K=0),(n.lie<.5||J)&&(ut=0),st=0);let B=x?1:Ui(u,5),Z=x?1:Ui(u,7),W=n.sit+n.lie+n.beg+n.bow+n.drop;n.sit=Me(n.sit,K,B),n.lie=Me(n.lie,ut,Z),n.sleep=Me(n.sleep,Rt,Z),n.beg=Me(n.beg,st,Z),n.bow=Me(n.bow,At,Z),n.drop=Me(n.drop,rt,Z),n.sad=Me(n.sad,Vt,B),Math.abs(n.sit+n.lie+n.beg+n.bow+n.drop-W)>2e-4&&(_=!0);let lt=t.bed,ct=Math.hypot(n.u-lt.u,n.v-lt.v)<.7,_t=n.bedY;n.bedY=Me(n.bedY,ct?.17:0,Z),Math.abs(n.bedY-_t)>1e-4&&(_=!0);let wt=0,et=0,Ct=0;if(n.jumpWait>0)n.jumpWait-=u,n.jumpWait<=0&&(n.jumpWait=0,n.jump=0),_=!0;else if(n.jump>=0){n.jump+=u/n.jumpDur;let zt=n.jump;zt>=1?(n.jump=-1,n.land=1,n.spinning=!1):(wt=(zt<.2?0:2*((zt-.2)/.8)*(1-(zt-.2)/.8))*n.jumpH,et=x?0:zt<.2?Math.sin(zt/.2*Math.PI/2):Math.max(0,1-(zt-.2)*7),n.spinning&&(Ct=Math.PI*2*Wl(sa((zt-.15)/.75)))),_=!0}n.land>0&&(n.land=Math.max(0,n.land-u/.3),_=!0);let Bt=Li(e.yawFrom(n.u,n.v),n.yaw),Ot=!F&&n.lie<.5&&at&&n.drop<.3,Et=x?1:Ui(u,5);n.lookAt=Me(n.lookAt,Ot&&Math.abs(Bt)<2?we(Bt,-.7,.7):0,Et);let Jt=e.elevFrom(n.u,Yn*.8+n.bedY,n.v);n.pitch=Me(n.pitch,q??(Ot&&Math.abs(Bt)<1.6?-we(Jt*.6,-.1,.34):0),Et),n.tilt>=0&&(n.tilt+=u,n.tilt>=1?n.tilt=-1:(dt+=.3*Math.sin(Math.PI*n.tilt)*(Math.sin(l*3.1)>=0,1),_=!0)),n.lean=Me(n.lean,n.leanTo,Et),l>n.earAt&&!x&&!gt&&(n.ear=.001,n.earAt=l+4+Math.random()*6),n.ear>0&&(n.ear+=u/.7,n.ear>=1&&(n.ear=0),_=!0);let Gt=n.shake?Math.sin(l*46)*.06*n.shake:0;return n.shake&&(_=!0),n.g.position.set(n.u,0,n.v),n.g.rotation.y=n.yaw+Ct+Gt,g.position.set(0,n.bedY,0),g.rotation.set(0,0,Gt*.8),g.scale.setScalar(m),Ta(g,l,u,{sit:n.sit,lie:n.lie,sleep:n.sleep,happy:pt,yaw:n.lookAt+U+.32*n.lean,pitch:n.pitch,roll:dt+.1*n.lean,ear:n.ear,calm:x,dx:n.mv[0],dz:n.mv[1],dth:n.mv[2],air:wt/m,crouch:et,land:x?0:n.land,beg:n.beg,paw:Q,bow:n.bow,headDrop:n.drop,chew:Pt,mouth:Ut,eyes:Zt,wag:ot,sad:n.sad,pant:tt}),d(u)&&(_=!0),(pt||ot||Pt||Q&&n.beg>.3)&&(_=!0),n.air=wt,_};let f=new Fe;return n.points=u=>{u.feet.set(n.u,n.bedY,n.v),u.mid&&u.mid.set(n.u,Yn*.5+n.bedY,n.v);let l=n.m&&n.m.userData.rig3;return l?(l.head.updateWorldMatrix(!0,!1),l.head.getWorldPosition(u.head),l.head.getWorldQuaternion(f),u.mouth.set(0,-.14,.42).multiplyScalar(n.S).applyQuaternion(f).add(u.head),u.top.copy(u.head),u.top.y+=.36*n.S,u):(u.head.set(n.u,Yn*.7,n.v),u.mouth.copy(u.head),u.top.set(n.u,Yn,n.v),u)},n.petScene=n.g,n.dispose=()=>{n.m&&(wa(n.m),n.g.remove(n.m),n.m=null),n.ball&&(i.remove(n.ball.m),n.ball.m.geometry.dispose(),n.ball.m.material.dispose(),n.ball=null),i.remove(n.g)},n}var Mh=vh;var mf="r2";function uv(i){let t=i.canvas,e=new ko({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.outputColorSpace=Be,e.shadowMap.enabled=!0,e.shadowMap.type=Il,e.toneMapping=Pl,e.toneMappingExposure=1,e.setClearColor(0,0);let n=Math.min(8,e.capabilities.getMaxAnisotropy()),s=new Gs,r=md(s,n),o=_d(r),a=pf(s,r,o),c=new Fn(4,4,{samples:0,minFilter:gn,magFilter:gn,generateMipmaps:!1}),h=new ht,d=new I,f=Math.tan(Fr*Fi/2),u={feet:new I,mid:new I,head:new I,mouth:new I,top:new I},l=()=>({x:0,y:0,z:0}),p={feet:l(),mid:l(),head:l(),mouth:l(),top:l(),ppu:1,active:!1},x={u:0,v:0,y:0},g=0,m=!0,v=!1,b=!1,_=1,F=1,S=!0,w={version:mf,lost:!1},T=R=>{R.preventDefault(),w.lost=!0,i.onLost&&i.onLost()};t.addEventListener("webglcontextlost",T);function M(){if(!a.m)return;let R=o.cam;e.getDrawingBufferSize(h),(c.width!==h.x||c.height!==h.y)&&c.setSize(h.x,h.y),d.set(a.u,Yn*.5+a.bedY+(a.air||0),a.v);let D=R.position.distanceTo(d),L=-d.applyMatrix4(R.matrixWorldInverse).z;Mh.setPetView(a.m,c.texture,h.x,h.y,h.y/(2*f*D),.9,L-1.3,L+1.3),R.layers.set(Mh.PET_ID_LAYER),e.setRenderTarget(c),e.setClearColor(0,1),e.render(a.petScene,R),e.setClearColor(0,0),e.setRenderTarget(null),R.layers.set(0)}function y(){e.setPixelRatio(we(Math.min(_,2)*F,.5,2)),e.setSize(o.W,o.H,!1)}function E(){v||!b||w.lost||(M(),e.render(s,o.cam))}return w.resize=(R,D,L)=>{o.resize(Math.round(R),Math.round(D)),_=L>0?L:1,y()},w.setQuality=(R,D)=>{F=we(R||1,.5,1),y(),D!=null&&!!D!==S&&(S=!!D,r.lights.sun.castShadow=S,e.shadowMap.needsUpdate=!0,r.dirty=!0),E()},w.setRoom=R=>{let D=r.n,L=!r.room;r.set(R),a.light(),(L||r.n!==D)&&(m=!0)},w.setTod=R=>{r.setTod(R),a.light()},w.setBowl=R=>r.setBowl(R),w.setPhoto=R=>r.setPhoto(R),w.setPet=(R,D)=>{a.mount(R,D),r.dirty=!0},w.moveTo=(R,D,L)=>a.moveTo(R,D,L),w.event=(R,D)=>a.event(R,D),w.toy=(R,D,L,V)=>a.toy(R,D,L,V),w.setLean=R=>a.setLean(R),w.orbit=(R,D)=>o.orbit(R,D),w.turn=R=>o.turn(R),w.setZoom=R=>{o.z=we(+R||0,0,1)},w.setView=(R,D)=>o.setView(R,D),w.setQuarter=R=>o.setQuarter(R),w.view=()=>({az:o.az,el:o.el,z:o.z,quarter:o.quarter(),turned:o.turned()}),w.snap=()=>{m=!0},w.pet=()=>({u:a.u,v:a.v,yaw:a.yaw,moving:!!a.move}),w.frame=(R,D,L)=>{if(v)return p;D=D||{};let V=!!D.calm;R=we(+R||0,0,.1),g+=R;let z=!1;return m&&(x.u=a.u,x.v=a.v,x.y=a.bedY,o.snap(),o.update(0,x,!0),r.update(0,g,o.cam,!0,!0),o.snap(),o.update(0,x,!0),m=!1,z=!0),a.update(R,g,D,V)&&(z=!0),x.u=a.u,x.v=a.v,x.y=a.bedY,o.update(R,x,V)&&(z=!0),r.update(R,g,o.cam,V,!1)&&(z=!0),a.points(u),o.project(u.feet.x,u.feet.y,u.feet.z,p.feet),o.project(u.head.x,u.head.y,u.head.z,p.head),o.project(u.mouth.x,u.mouth.y,u.mouth.z,p.mouth),o.project(u.top.x,u.top.y,u.top.z,p.top),o.project(u.mid.x,u.mid.y,u.mid.z,p.mid),p.ppu=o.ppu(p.mid.z),L!==!1&&(M(),e.render(s,o.cam),b=!0),p.active=z,p},w.dispose=()=>{if(!v){v=!0,t.removeEventListener("webglcontextlost",T);try{a.dispose(),r.dispose(),c.dispose(),e.dispose(),e.getContext().isContextLost()||e.forceContextLoss()}catch{}}},w._={renderer:e,scene:s,R:r,C:o,P:a},w}return vf(dv);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
