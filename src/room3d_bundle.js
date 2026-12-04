/* うちのこ日和：3D の おへや（src/room3d/）と Three.js 0.170.0（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */
var UchinokoRoom3D=(()=>{var Oa=Object.defineProperty;var Vf=Object.getOwnPropertyDescriptor;var Gf=Object.getOwnPropertyNames;var Hf=Object.prototype.hasOwnProperty;var Oh=(i,t)=>{for(var e in t)Oa(i,e,{get:t[e],enumerable:!0})},Wf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Gf(t))!Hf.call(i,s)&&s!==e&&Oa(i,s,{get:()=>t[s],enumerable:!(n=Vf(t,s))||n.enumerable});return i};var Xf=i=>Wf(Oa({},"__esModule",{value:!0}),i);var $y={};Oh($y,{VERSION:()=>kf,create:()=>Jy,supports:()=>zf});var qf=0,kh=1,Yf=2;var ed=1,Vl=2,_i=3,ki=0,on=1,We=2,Bi=0,Hs=1,Vh=2,Gh=3,Hh=4,Zf=5,cs=100,Kf=101,Jf=102,$f=103,Qf=104,jf=200,tp=201,ep=202,np=203,Mc=204,bc=205,ip=206,sp=207,rp=208,op=209,ap=210,cp=211,lp=212,hp=213,up=214,Sc=0,wc=1,Tc=2,Ys=3,Ac=4,Ec=5,Cc=6,Rc=7,nd=0,dp=1,fp=2,zi=0,pp=1,mp=2,gp=3,xp=4,_p=5,yp=6,Gl=7,Wh="attached",vp="detached",id=300,Zs=301,Ks=302,Ic=303,Pc=304,la=306,Sr=1e3,vi=1001,Dc=1002,Cn=1003,Mp=1004;var io=1005;var En=1006,ka=1007;var us=1008;var Si=1009,sd=1010,rd=1011,wr=1012,Hl=1013,ds=1014,ii=1015,Nr=1016,Wl=1017,Xl=1018,Js=1020,od=35902,ad=1021,cd=1022,Fn=1023,ld=1024,hd=1025,Ws=1026,$s=1027,ud=1028,ql=1029,dd=1030,Yl=1031;var Zl=1033,Io=33776,Po=33777,Do=33778,Fo=33779,Fc=35840,Lc=35841,Uc=35842,Nc=35843,Bc=36196,zc=37492,Oc=37496,kc=37808,Vc=37809,Gc=37810,Hc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,Zc=37816,Kc=37817,Jc=37818,$c=37819,Qc=37820,jc=37821,Lo=36492,tl=36494,el=36495,fd=36283,nl=36284,il=36285,sl=36286;var Uo=2300,rl=2301,Va=2302,Xh=2400,qh=2401,Yh=2402;var bp=3200,Sp=3201;var Kl=0,wp=1,Ni="",Ze="srgb",sr="srgb-linear",ha="linear",Pe="srgb";var As=7680;var Zh=519,Tp=512,Ap=513,Ep=514,pd=515,Cp=516,Rp=517,Ip=518,Pp=519,Kh=35044;var Jh="300 es",Mi=2e3,No=2001,Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,_r=Math.PI/180,Tr=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function rn(i,t,e){return Math.max(t,Math.min(e,i))}function Jl(i,t){return(i%t+t)%t}function Dp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fp(i,t,e){return i!==t?(e-i)/(t-i):0}function yr(i,t,e){return(1-e)*i+e*t}function Lp(i,t,e,n){return yr(i,t,1-Math.exp(-e*n))}function Up(i,t=1){return t-Math.abs(Jl(i,t*2)-t)}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Op(i,t){return i+Math.random()*(t-i)}function kp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&($h=i);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gp(i){return i*_r}function Hp(i){return i*Tr}function Wp(i){return(i&i-1)===0&&i!==0}function Xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),l=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*d,a*h);break;case"YZY":i.set(c*d,a*u,c*f,a*h);break;case"ZXZ":i.set(c*f,c*d,a*u,a*h);break;case"XZX":i.set(a*u,c*p,c*l,a*h);break;case"YXY":i.set(c*l,a*u,c*p,a*h);break;case"ZYZ":i.set(c*p,c*l,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var md={DEG2RAD:_r,RAD2DEG:Tr,generateUUID:Xi,clamp:rn,euclideanModulo:Jl,mapLinear:Dp,inverseLerp:Fp,lerp:yr,damp:Lp,pingpong:Up,smoothstep:Np,smootherstep:Bp,randInt:zp,randFloat:Op,randFloatSpread:kp,seededRandom:Vp,degToRad:Gp,radToDeg:Hp,isPowerOfTwo:Wp,ceilPowerOfTwo:Xp,floorPowerOfTwo:qp,setQuaternionFromProperEuler:Yp,normalize:xn,denormalize:ks},At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],f=n[7],d=n[2],l=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],w=s[4],_=s[7],P=s[2],M=s[5],T=s[8];return r[0]=o*x+a*v+c*P,r[3]=o*g+a*w+c*M,r[6]=o*m+a*_+c*T,r[1]=h*x+u*v+f*P,r[4]=h*g+u*w+f*M,r[7]=h*m+u*_+f*T,r[2]=d*x+l*v+p*P,r[5]=d*g+l*w+p*M,r[8]=d*m+l*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=u*o-a*h,d=a*c-u*r,l=h*r-o*c,p=e*f+n*d+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*h-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=l*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new he;function gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zp(){let i=Bo("canvas");return i.style.display="block",i}var Qh={};function gr(i){i in Qh||(Qh[i]=!0,console.warn(i))}function Kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $p(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Me={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Pe&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Pe&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jh=[.64,.33,.3,.6,.15,.06],tu=[.2126,.7152,.0722],eu=[.3127,.329],nu=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[sr]:{primaries:jh,whitePoint:eu,transfer:ha,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:tu,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:jh,whitePoint:eu,transfer:Pe,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:tu,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});var Es,ol=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=Bo("canvas")),Es.width=t.width,Es.height=t.height;let n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ha(s[o].image)):r.push(Ha(s[o]))}else r=Ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jp=0,Mn=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=En,o=us,a=Fn,c=Si,h=i.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Xi(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=id;Mn.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],d=c[1],l=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+l+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,_=(l+1)/2,P=(m+1)/2,M=(u+d)/4,T=(f+x)/4,b=(p+g)/4;return w>_&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=T/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=b/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((h+l+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oo=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],l=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=l,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==d||h!==l||u!==p){let g=1-a,m=c*d+h*l+u*p+f*x,v=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let P=Math.sqrt(w),M=Math.atan2(P,m*v);g=Math.sin(g*M)/P,a=Math.sin(a*M)/P}let _=a*v;if(c=c*g+d*_,h=h*g+l*_,u=u*g+p*_,f=f*g+x*_,g===1-a){let P=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=P,h*=P,u*=P,f*=P}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o],d=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+u*f+c*l-h*d,t[e+1]=c*p+u*d+h*f-a*l,t[e+2]=h*p+u*l+a*d-c*f,t[e+3]=u*p-a*f-c*d-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"YXZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"ZXY":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"ZYX":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"YZX":this._x=d*u*f+h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f-d*l*p;break;case"XZY":this._x=d*u*f-h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f+d*l*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(u-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(n>a&&n>f){let l=2*Math.sqrt(1+n-a-f);this._w=(u-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-n-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+u)/l}else{let l=2*Math.sqrt(1+f-n-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+u)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),f=Math.sin((1-e)*u)/h,d=Math.sin(e*u)/h;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*u,this.y=n+c*u+a*h-r*f,this.z=s+c*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wa=new C,su=new be,Gi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ro.subVectors(this.max,ur),Cs.subVectors(t.a,ur),Rs.subVectors(t.b,ur),Is.subVectors(t.c,ur),Ii.subVectors(Rs,Cs),Pi.subVectors(Is,Rs),es.subVectors(Cs,Is);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-es.z,es.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,es.z,0,-es.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-es.y,es.x,0];return!Xa(e,Cs,Rs,Is,ro)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,Cs,Rs,Is,ro))?!1:(oo.crossVectors(Ii,Pi),e=[oo.x,oo.y,oo.z],Xa(e,Cs,Rs,Is,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fi=[new C,new C,new C,new C,new C,new C,new C,new C],Hn=new C,so=new Gi,Cs=new C,Rs=new C,Is=new C,Ii=new C,Pi=new C,es=new C,ur=new C,ro=new C,oo=new C,ns=new C;function Xa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),h=e.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var tm=new Gi,dr=new C,qa=new C,fs=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(qa)),this.expandByPoint(dr.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new C,Ya=new C,ao=new C,Di=new C,Za=new C,co=new C,Ka=new C,ko=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ya.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Ya);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ao),a=Di.dot(this.direction),c=-Di.dot(ao),h=Di.lengthSq(),u=Math.abs(1-o*o),f,d,l,p;if(u>0)if(f=o*c-a,d=o*a-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let x=1/u;f*=x,d*=x,l=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),l=d*(d+2*c)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ya).addScaledVector(ao,d),l}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){Za.subVectors(e,t),co.subVectors(n,t),Ka.crossVectors(Za,co);let o=this.direction.dot(Ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let c=a*this.direction.dot(co.crossVectors(Di,co));if(c<0)return null;let h=a*this.direction.dot(Za.cross(Di));if(h<0||c+h>o)return null;let u=-a*Di.dot(Ka);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,c,h,u,f,d,l,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,u,f,d,l,p,x,g)}set(t,e,n,s,r,o,a,c,h,u,f,d,l,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=u,m[10]=f,m[14]=d,m[3]=l,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,l=o*f,p=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=d-x*h,e[9]=-a*c,e[2]=x-d*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,l=c*f,p=h*u,x=h*f;e[0]=d+x*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=l*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,l=c*f,p=h*u,x=h*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,l=o*f,p=a*u,x=a*f;e[0]=c*u,e[4]=p*h-l,e[8]=d*h+x,e[1]=c*f,e[5]=x*h+d,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*u,e[4]=x-d*f,e[8]=p*f+l,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=l*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=d*f+x,e[5]=o*u,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Fi.crossVectors(n,Tn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Fi.crossVectors(n,Tn)),Fi.normalize(),lo.crossVectors(Tn,Fi),s[0]=Fi.x,s[4]=lo.x,s[8]=Tn.x,s[1]=Fi.y,s[5]=lo.y,s[9]=Tn.y,s[2]=Fi.z,s[6]=lo.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],f=n[5],d=n[9],l=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],w=n[7],_=n[11],P=n[15],M=s[0],T=s[4],b=s[8],S=s[12],y=s[1],A=s[5],R=s[9],D=s[13],L=s[2],G=s[6],B=s[10],K=s[14],q=s[3],lt=s[7],$=s[11],xt=s[15];return r[0]=o*M+a*y+c*L+h*q,r[4]=o*T+a*A+c*G+h*lt,r[8]=o*b+a*R+c*B+h*$,r[12]=o*S+a*D+c*K+h*xt,r[1]=u*M+f*y+d*L+l*q,r[5]=u*T+f*A+d*G+l*lt,r[9]=u*b+f*R+d*B+l*$,r[13]=u*S+f*D+d*K+l*xt,r[2]=p*M+x*y+g*L+m*q,r[6]=p*T+x*A+g*G+m*lt,r[10]=p*b+x*R+g*B+m*$,r[14]=p*S+x*D+g*K+m*xt,r[3]=v*M+w*y+_*L+P*q,r[7]=v*T+w*A+_*G+P*lt,r[11]=v*b+w*R+_*B+P*$,r[15]=v*S+w*D+_*K+P*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],u=t[2],f=t[6],d=t[10],l=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*h*f-r*a*d+n*h*d+s*a*l-n*c*l)+x*(+e*c*l-e*h*d+r*o*d-s*o*l+s*h*u-r*c*u)+g*(+e*h*f-e*a*l-r*o*f+n*o*l+r*a*u-n*h*u)+m*(-s*a*u-e*c*f+e*a*d+s*o*f-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=t[9],d=t[10],l=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=f*g*h-x*d*h+x*c*l-a*g*l-f*c*m+a*d*m,w=p*d*h-u*g*h-p*c*l+o*g*l+u*c*m-o*d*m,_=u*x*h-p*f*h+p*a*l-o*x*l-u*a*m+o*f*m,P=p*f*c-u*x*c-p*a*d+o*x*d+u*a*g-o*f*g,M=e*v+n*w+s*_+r*P;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=v*T,t[1]=(x*d*r-f*g*r-x*s*l+n*g*l+f*s*m-n*d*m)*T,t[2]=(a*g*r-x*c*r+x*s*h-n*g*h-a*s*m+n*c*m)*T,t[3]=(f*c*r-a*d*r-f*s*h+n*d*h+a*s*l-n*c*l)*T,t[4]=w*T,t[5]=(u*g*r-p*d*r+p*s*l-e*g*l-u*s*m+e*d*m)*T,t[6]=(p*c*r-o*g*r-p*s*h+e*g*h+o*s*m-e*c*m)*T,t[7]=(o*d*r-u*c*r+u*s*h-e*d*h-o*s*l+e*c*l)*T,t[8]=_*T,t[9]=(p*f*r-u*x*r-p*n*l+e*x*l+u*n*m-e*f*m)*T,t[10]=(o*x*r-p*a*r+p*n*h-e*x*h-o*n*m+e*a*m)*T,t[11]=(u*a*r-o*f*r-u*n*h+e*f*h+o*n*l-e*a*l)*T,t[12]=P*T,t[13]=(u*x*s-p*f*s+p*n*d-e*x*d-u*n*g+e*f*g)*T,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*T,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,u=o+o,f=a+a,d=r*h,l=r*u,p=r*f,x=o*u,g=o*f,m=a*f,v=c*h,w=c*u,_=c*f,P=n.x,M=n.y,T=n.z;return s[0]=(1-(x+m))*P,s[1]=(l+_)*P,s[2]=(p-w)*P,s[3]=0,s[4]=(l-_)*M,s[5]=(1-(d+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+w)*T,s[9]=(g-v)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let h=1/r,u=1/o,f=1/a;return Wn.elements[0]*=h,Wn.elements[1]*=h,Wn.elements[2]*=h,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mi){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),l,p;if(a===Mi)l=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===No)l=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi){let c=this.elements,h=1/(e-t),u=1/(n-s),f=1/(o-r),d=(e+t)*h,l=(n+s)*u,p,x;if(a===Mi)p=(o+r)*f,x=-2*f;else if(a===No)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new C,Wn=new ae,em=new C(0,0,0),nm=new C(1,1,1),Fi=new C,lo=new C,Tn=new C,ru=new ae,ou=new be,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],f=s[2],d=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,au=new C,Ds=new be,mi=new ae,ho=new C,fr=new C,sm=new C,rm=new be,cu=new C(1,0,0),lu=new C(0,1,0),hu=new C(0,0,1),uu={type:"added"},om={type:"removed"},Fs={type:"childadded",child:null},Ja={type:"childremoved",child:null},pn=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Ln,n=new be,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new he}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(fr,ho,this.up):mi.lookAt(ho,fr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(mi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),l.length>0&&(n.animations=l),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new C(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new C,gi=new C,$a=new C,xi=new C,Ls=new C,Us=new C,du=new C,Qa=new C,ja=new C,tc=new C,ec=new Ee,nc=new Ee,ic=new Ee,ls=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),gi.subVectors(n,e),$a.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(gi),c=Xn.dot($a),h=gi.dot(gi),u=gi.dot($a),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,l=(h*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-l-p,p,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ec,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),gi.subVectors(t,e),Xn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Xn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Us.subVectors(r,n),Qa.subVectors(t,n);let c=Ls.dot(Qa),h=Us.dot(Qa);if(c<=0&&h<=0)return e.copy(n);ja.subVectors(t,s);let u=Ls.dot(ja),f=Us.dot(ja);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ls,o);tc.subVectors(t,r);let l=Ls.dot(tc),p=Us.dot(tc);if(p>=0&&l<=p)return e.copy(r);let x=l*h-c*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(Us,a);let g=u*p-l*f;if(g<=0&&f-u>=0&&l-p>=0)return du.subVectors(r,s),a=(f-u)/(f-u+(l-p)),e.copy(s).addScaledVector(du,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(Ls,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},uo={h:0,s:0,l:0};function sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Jl(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return Me.toWorkingColorSpace(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Me.fromWorkingColorSpace(fn.copy(this),t),Math.round(rn(fn.r*255,0,255))*65536+Math.round(rn(fn.g*255,0,255))*256+Math.round(rn(fn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ze){Me.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(uo);let n=yr(Li.h,uo.h,e),s=yr(Li.s,uo.s,e),r=yr(Li.l,uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Tt;Tt.NAMES=xd;var am=0,Hi=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Xi(),this.name="",this.blending=Hs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=bc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==bc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rn=class extends Hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Je=new C,fo=new At,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kh&&(t.usage=this.usage),t}};var Go=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ho=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},cm=0,Dn=new ae,rc=new pn,Ns=new C,An=new Gi,pr=new Gi,sn=new C,Se=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?Ho:Go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(An.min,pr.min),An.expandByPoint(sn),sn.addVectors(An.max,pr.max),An.expandByPoint(sn)):(An.expandByPoint(pr.min),An.expandByPoint(pr.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)sn.fromBufferAttribute(a,h),c&&(Ns.fromBufferAttribute(t,h),sn.add(Ns)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let b=0;b<n.count;b++)a[b]=new C,c[b]=new C;let h=new C,u=new C,f=new C,d=new At,l=new At,p=new At,x=new C,g=new C;function m(b,S,y){h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,b),l.fromBufferAttribute(r,S),p.fromBufferAttribute(r,y),u.sub(h),f.sub(h),l.sub(d),p.sub(d);let A=1/(l.x*p.y-p.x*l.y);isFinite(A)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(A),g.copy(f).multiplyScalar(l.x).addScaledVector(u,-p.x).multiplyScalar(A),a[b].add(x),a[S].add(x),a[y].add(x),c[b].add(g),c[S].add(g),c[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let b=0,S=v.length;b<S;++b){let y=v[b],A=y.start,R=y.count;for(let D=A,L=A+R;D<L;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new C,_=new C,P=new C,M=new C;function T(b){P.fromBufferAttribute(s,b),M.copy(P);let S=a[b];w.copy(S),w.sub(P.multiplyScalar(P.dot(S))).normalize(),_.crossVectors(M,S);let A=_.dot(c[b])<0?-1:1;o.setXYZW(b,w.x,w.y,w.z,A)}for(let b=0,S=v.length;b<S;++b){let y=v[b],A=y.start,R=y.count;for(let D=A,L=A+R;D<L;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,l=n.count;d<l;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,h=new C,u=new C,f=new C;if(t)for(let d=0,l=t.count;d<l;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(u),c.add(u),h.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,l=e.count;d<l;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),l=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?l=c[x]*a.data.stride+a.offset:l=c[x]*u;for(let m=0;m<u;m++)d[p++]=h[l++]}return new Ce(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],l=t(d,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let l=h[f];u.push(l.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,l=f.length;d<l;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new ae,is=new ko,po=new fs,pu=new C,mo=new C,go=new C,xo=new C,oc=new C,_o=new C,mu=new C,yo=new C,De=class extends pn{constructor(t=new Se,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],f=r[c];u!==0&&(oc.fromBufferAttribute(f,t),o?_o.addScaledVector(oc,u):_o.addScaledVector(oc.sub(e),u))}e.add(_o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(po.containsPoint(is.origin)===!1&&(is.intersectSphere(po,pu)===null||is.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),is.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),w=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,P=w;_<P;_+=3){let M=a.getX(_),T=a.getX(_+1),b=a.getX(_+2);s=vo(this,m,t,n,h,u,f,M,T,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),w=a.getX(g+1),_=a.getX(g+2);s=vo(this,o,t,n,h,u,f,v,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),w=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,P=w;_<P;_+=3){let M=_,T=_+1,b=_+2;s=vo(this,m,t,n,h,u,f,M,T,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=g,w=g+1,_=g+2;s=vo(this,o,t,n,h,u,f,v,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function lm(i,t,e,n,s,r,o,a){let c;if(t.side===on?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ki,a),c===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(yo);return h<e.near||h>e.far?null:{distance:h,point:yo.clone(),object:i}}function vo(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,mo),i.getVertexPosition(c,go),i.getVertexPosition(h,xo);let u=lm(i,t,e,n,mo,go,xo,mu);if(u){let f=new C;ls.getBarycoord(mu,mo,go,xo,f),s&&(u.uv=ls.getInterpolatedAttribute(s,a,c,h,f,new At)),r&&(u.uv1=ls.getInterpolatedAttribute(r,a,c,h,f,new At)),o&&(u.normal=ls.getInterpolatedAttribute(o,a,c,h,f,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new C,materialIndex:0};ls.getNormal(mo,go,xo,d.normal),u.face=d,u.barycoord=f}return u}var Yn=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,l=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function p(x,g,m,v,w,_,P,M,T,b,S){let y=_/T,A=P/b,R=_/2,D=P/2,L=M/2,G=T+1,B=b+1,K=0,q=0,lt=new C;for(let $=0;$<B;$++){let xt=$*A-D;for(let Pt=0;Pt<G;Pt++){let nt=Pt*y-R;lt[x]=nt*v,lt[g]=xt*w,lt[m]=L,h.push(lt.x,lt.y,lt.z),lt[x]=0,lt[g]=0,lt[m]=M>0?1:-1,u.push(lt.x,lt.y,lt.z),f.push(Pt/T),f.push(1-$/b),K+=1}}for(let $=0;$<b;$++)for(let xt=0;xt<T;xt++){let Pt=d+xt+G*$,nt=d+xt+G*($+1),tt=d+(xt+1)+G*($+1),dt=d+(xt+1)+G*$;c.push(Pt,nt,dt),c.push(nt,tt,dt),q+=6}a.addGroup(l,q,S),l+=q,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function hm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _d(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var um={clone:Qs,merge:_n},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wo=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new C,gu=new At,xu=new At,cn=class extends Wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,gu,xu),e.subVectors(xu,gu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,zs=1,ll=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new cn(Bs,zs,t,e);r.layers=this.layers,this.add(r);let o=new cn(Bs,zs,t,e);o.layers=this.layers,this.add(o);let a=new cn(Bs,zs,t,e);a.layers=this.layers,this.add(a);let c=new cn(Bs,zs,t,e);c.layers=this.layers,this.add(c);let h=new cn(Bs,zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,l),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xo=class extends Mn{constructor(t,e,n,s,r,o,a,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Zs,super(t,e,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hl=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Bi});r.uniforms.tEquirect.value=e;let o=new De(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=En),new ll(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ac=new C,pm=new C,mm=new he,yi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mm.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new fs,Mo=new C,Ar=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],l=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],w=s[14],_=s[15];if(n[0].setComponents(c-r,d-h,g-l,_-m).normalize(),n[1].setComponents(c+r,d+h,g+l,_+m).normalize(),n[2].setComponents(c+o,d+u,g+p,_+v).normalize(),n[3].setComponents(c-o,d-u,g-p,_-v).normalize(),n[4].setComponents(c-a,d-f,g-x,_-w).normalize(),e===Mi)n[5].setComponents(c+a,d+f,g+x,_+w).normalize();else if(e===No)n[5].setComponents(a,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort((l,p)=>l.start-p.start);let d=0;for(let l=1;l<f.length;l++){let p=f[d],x=f[l];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let l=0,p=f.length;l<p;l++){let x=f[l];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var si=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,f=t/a,d=e/c,l=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*d-o;for(let w=0;w<h;w++){let _=w*f-r;p.push(_,-v,0),x.push(0,0,1),g.push(w/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let w=v+h*m,_=v+h*(m+1),P=v+1+h*(m+1),M=v+1+h*m;l.push(w,_,M),l.push(_,P,M)}this.setIndex(l),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xm=`#ifdef USE_ALPHAHASH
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
}`,de={alphahash_fragment:xm,alphahash_pars_fragment:_m,alphamap_fragment:ym,alphamap_pars_fragment:vm,alphatest_fragment:Mm,alphatest_pars_fragment:bm,aomap_fragment:Sm,aomap_pars_fragment:wm,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Em,beginnormal_vertex:Cm,bsdfs:Rm,iridescence_fragment:Im,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:Om,common:km,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:Km,envmap_common_pars_fragment:Jm,envmap_pars_fragment:$m,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:l0,envmap_vertex:jm,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:c0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:d0,lights_phong_pars_fragment:f0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:_0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:b0,map_fragment:S0,map_pars_fragment:w0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:C0,morphinstance_vertex:R0,morphcolor_vertex:I0,morphnormal_vertex:P0,morphtarget_pars_vertex:D0,morphtarget_vertex:F0,normal_fragment_begin:L0,normal_fragment_maps:U0,normal_pars_fragment:N0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:H0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:K0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:j0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:cg,tonemapping_pars_fragment:lg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:_g,backgroundCube_frag:yg,cube_vert:vg,cube_frag:Mg,depth_vert:bg,depth_frag:Sg,distanceRGBA_vert:wg,distanceRGBA_frag:Tg,equirect_vert:Ag,equirect_frag:Eg,linedashed_vert:Cg,linedashed_frag:Rg,meshbasic_vert:Ig,meshbasic_frag:Pg,meshlambert_vert:Dg,meshlambert_frag:Fg,meshmatcap_vert:Lg,meshmatcap_frag:Ug,meshnormal_vert:Ng,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:Og,meshphysical_vert:kg,meshphysical_frag:Vg,meshtoon_vert:Gg,meshtoon_frag:Hg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:Kg},Ot={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ni={basic:{uniforms:_n([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:_n([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:_n([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:_n([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:_n([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:_n([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:_n([Ot.points,Ot.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:_n([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:_n([Ot.common,Ot.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:_n([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:_n([Ot.sprite,Ot.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:_n([Ot.common,Ot.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:_n([Ot.lights,Ot.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};ni.physical={uniforms:_n([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var bo={r:0,b:0,g:0},rs=new Ln,Jg=new ae;function $g(i,t,e,n,s,r,o){let a=new Tt(0),c=r===!0?0:1,h,u,f=null,d=0,l=null;function p(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?e:t).get(w)),w}function x(v){let w=!1,_=p(v);_===null?m(a,c):_&&_.isColor&&(m(_,1),w=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,w){let _=p(w);_&&(_.isCubeTexture||_.mapping===la)?(u===void 0&&(u=new De(new Yn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Qs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rs.copy(w.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(rs)),u.material.toneMapped=Me.getTransfer(_.colorSpace)!==Pe,(f!==_||d!==_.version||l!==i.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,l=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new De(new si(2,2),new In({name:"BackgroundMaterial",uniforms:Qs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=Me.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,l=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function m(v,w){v.getRGB(bo,_d(i)),n.buffers.color.setClear(bo.r,bo.g,bo.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,A,R,D,L){let G=!1,B=f(D,R,A);r!==B&&(r=B,h(r.object)),G=l(y,D,R,L),G&&p(y,D,R,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(y,A,R,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,A,R){let D=R.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let G=L[A.id];G===void 0&&(G={},L[A.id]=G);let B=G[D];return B===void 0&&(B=d(c()),G[D]=B),B}function d(y){let A=[],R=[],D=[];for(let L=0;L<e;L++)A[L]=0,R[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:D,object:y,attributes:{},index:null}}function l(y,A,R,D){let L=r.attributes,G=A.attributes,B=0,K=R.getAttributes();for(let q in K)if(K[q].location>=0){let $=L[q],xt=G[q];if(xt===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor)),$===void 0||$.attribute!==xt||xt&&$.data!==xt.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(y,A,R,D){let L={},G=A.attributes,B=0,K=R.getAttributes();for(let q in K)if(K[q].location>=0){let $=G[q];$===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&($=y.instanceColor));let xt={};xt.attribute=$,$&&$.data&&(xt.data=$.data),L[q]=xt,B++}r.attributes=L,r.attributesNum=B,r.index=D}function x(){let y=r.newAttributes;for(let A=0,R=y.length;A<R;A++)y[A]=0}function g(y){m(y,0)}function m(y,A){let R=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;R[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),L[y]!==A&&(i.vertexAttribDivisor(y,A),L[y]=A)}function v(){let y=r.newAttributes,A=r.enabledAttributes;for(let R=0,D=A.length;R<D;R++)A[R]!==y[R]&&(i.disableVertexAttribArray(R),A[R]=0)}function w(y,A,R,D,L,G,B){B===!0?i.vertexAttribIPointer(y,A,R,L,G):i.vertexAttribPointer(y,A,R,D,L,G)}function _(y,A,R,D){x();let L=D.attributes,G=R.getAttributes(),B=A.defaultAttributeValues;for(let K in G){let q=G[K];if(q.location>=0){let lt=L[K];if(lt===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),lt!==void 0){let $=lt.normalized,xt=lt.itemSize,Pt=t.get(lt);if(Pt===void 0)continue;let nt=Pt.buffer,tt=Pt.type,dt=Pt.bytesPerElement,bt=tt===i.INT||tt===i.UNSIGNED_INT||lt.gpuType===Hl;if(lt.isInterleavedBufferAttribute){let yt=lt.data,zt=yt.stride,Nt=lt.offset;if(yt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<q.locationSize;Yt++)m(q.location+Yt,yt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Yt=0;Yt<q.locationSize;Yt++)g(q.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Yt=0;Yt<q.locationSize;Yt++)w(q.location+Yt,xt/q.locationSize,tt,$,zt*dt,(Nt+xt/q.locationSize*Yt)*dt,bt)}else{if(lt.isInstancedBufferAttribute){for(let yt=0;yt<q.locationSize;yt++)m(q.location+yt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let yt=0;yt<q.locationSize;yt++)g(q.location+yt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let yt=0;yt<q.locationSize;yt++)w(q.location+yt,xt/q.locationSize,tt,$,xt*dt,xt/q.locationSize*yt*dt,bt)}}else if(B!==void 0){let $=B[K];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(q.location,$);break;case 3:i.vertexAttrib3fv(q.location,$);break;case 4:i.vertexAttrib4fv(q.location,$);break;default:i.vertexAttrib1fv(q.location,$)}}}}v()}function P(){b();for(let y in n){let A=n[y];for(let R in A){let D=A[R];for(let L in D)u(D[L].object),delete D[L];delete A[R]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let R in A){let D=A[R];for(let L in D)u(D[L].object),delete D[L];delete A[R]}delete n[y.id]}function T(y){for(let A in n){let R=n[A];if(R[y.id]===void 0)continue;let D=R[y.id];for(let L in D)u(D[L].object),delete D[L];delete R[y.id]}}function b(){S(),o=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function jg(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function o(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function a(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let l=0;for(let p=0;p<f;p++)l+=u[p];e.update(l,n,1)}function c(h,u,f,d){if(f===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let p=0;p<h.length;p++)o(h[p],u[p],d[p]);else{l.multiDrawArraysInstancedWEBGL(n,h,0,u,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function t1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let b=T===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Si&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ii&&!b)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:l,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:P,maxSamples:M}}function e1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yi,a=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let l=f.length!==0||d||n!==0||s;return s=d,n=f.length,l},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,l){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):h();else{let v=r?0:n,w=v*4,_=m.clippingState||null;c.value=_,_=u(p,d,w,l);for(let P=0;P!==w;++P)_[P]=e[P];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,l,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=l+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,_=l;w!==x;++w,_+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function n1(i){let t=new WeakMap;function e(o,a){return a===Ic?o.mapping=Zs:a===Pc&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ic||a===Pc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new hl(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qo=class extends Wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vs=4,_u=[.125,.215,.35,.446,.526,.582],hs=20,cc=new qo,yu=new Tt,lc=null,hc=0,uc=0,dc=!1,as=(1+Math.sqrt(5))/2,Os=1/as,vu=[new C(-as,Os,0),new C(as,Os,0),new C(-Os,0,as),new C(Os,0,as),new C(0,as,-Os),new C(0,as,Os),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){lc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lc,hc,uc),this._renderer.xr.enabled=dc,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Nr,format:Fn,colorSpace:sr,depthBuffer:!1},s=Mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i1(r)),this._blurMaterial=s1(r,t,e)}return s}_compileMaterial(t){let e=new De(this._lodPlanes[0],t);this._renderer.compile(e,cc)}_sceneToCubeUV(t,e,n,s){let a=new cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(yu),u.toneMapping=zi,u.autoClear=!1;let l=new Rn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),p=new De(new Yn,l),x=!1,g=t.background;g?g.isColor&&(l.color.copy(g),t.background=null,x=!0):(l.color.copy(yu),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let w=this._cubeSize;So(s,v*w,m>2?w:0,w,w),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Zs||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;So(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,cc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vu[(s-r-1)%vu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new De(this._lodPlanes[s],h),d=h.uniforms,l=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*hs-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let m=[],v=0;for(let T=0;T<hs;++T){let b=T/x,S=Math.exp(-b*b/2);m.push(S),T===0?v+=S:T<g&&(v+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=p,d.mipInt.value=w-n;let _=this._sizeLods[s],P=3*_*(s>w-Vs?s-w+Vs:0),M=4*(this._cubeSize-_);So(e,P,M,3*_,2*_),c.setRenderTarget(e),c.render(f,cc)}};function i1(i){let t=[],e=[],n=[],s=i,r=i-Vs+1+_u.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Vs?c=_u[o-i+Vs-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],l=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*l),w=new Float32Array(g*p*l),_=new Float32Array(m*p*l);for(let M=0;M<l;M++){let T=M%3*2/3-1,b=M>2?0:-1,S=[T,b,0,T+2/3,b,0,T+2/3,b+1,0,T,b,0,T+2/3,b+1,0,T,b+1,0];v.set(S,x*p*M),w.set(d,g*p*M);let y=[M,M,M,M,M,M];_.set(y,m*p*M)}let P=new Se;P.setAttribute("position",new Ce(v,x)),P.setAttribute("uv",new Ce(w,g)),P.setAttribute("faceIndex",new Ce(_,m)),t.push(P),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mu(i,t,e){let n=new qn(i,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function s1(i,t,e){let n=new Float32Array(hs),s=new C(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function bu(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Su(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function $l(){return`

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
	`}function r1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Ic||c===Pc,u=c===Zs||c===Ks;if(h||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Yo(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let l=a.image;return h&&l&&l.height>0||u&&l&&s(l)?(e===null&&(e=new Yo(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function o1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a1(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let l=r.get(d);l&&(t.remove(l),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let l=f.morphAttributes;for(let p in l){let x=l[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(f){let d=[],l=f.index,p=f.attributes.position,x=0;if(l!==null){let v=l.array;x=l.version;for(let w=0,_=v.length;w<_;w+=3){let P=v[w+0],M=v[w+1],T=v[w+2];d.push(P,M,M,T,T,P)}}else if(p!==void 0){let v=p.array;x=p.version;for(let w=0,_=v.length/3-1;w<_;w+=3){let P=w+0,M=w+1,T=w+2;d.push(P,M,M,T,T,P)}}else return;let g=new(gd(d)?Ho:Go)(d,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function u(f){let d=r.get(f);if(d){let l=f.index;l!==null&&d.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function c1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,l){i.drawElements(n,l,r,d*o),e.update(l,n,1)}function h(d,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,d*o,p),e.update(l,n,p))}function u(d,l,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=l[m];e.update(g,n,1)}function f(d,l,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/o,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=l[v]*x[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function l1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h1(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;l===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let _=a.attributes.position.count*w,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*P*4*f),T=new Oo(M,_,P,f);T.type=ii,T.needsUpdate=!0;let b=w*4;for(let y=0;y<f;y++){let A=g[y],R=m[y],D=v[y],L=_*P*4*y;for(let G=0;G<A.count;G++){let B=G*b;l===!0&&(s.fromBufferAttribute(A,G),M[L+B+0]=s.x,M[L+B+1]=s.y,M[L+B+2]=s.z,M[L+B+3]=0),p===!0&&(s.fromBufferAttribute(R,G),M[L+B+4]=s.x,M[L+B+5]=s.y,M[L+B+6]=s.z,M[L+B+7]=0),x===!0&&(s.fromBufferAttribute(D,G),M[L+B+8]=s.x,M[L+B+9]=s.y,M[L+B+10]=s.z,M[L+B+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:T,size:new At(_,P)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let x=0;x<h.length;x++)l+=h[x];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function u1(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Zo=class extends Mn{constructor(t,e,n,s,r,o,a,c,h,u=Ws){if(u!==Ws&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ws&&(n=ds),n===void 0&&u===$s&&(n=Js),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vd=new Mn,wu=new Zo(1,1),Md=new Oo,bd=new cl,Sd=new Xo,Tu=[],Au=[],Eu=new Float32Array(16),Cu=new Float32Array(9),Ru=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ua(i,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),tn(e,n)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Cu.set(n),i.uniformMatrix3fv(this.addr,!1,Cu),tn(e,n)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),tn(e,n)}}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function S1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wu.compareFunction=pd,r=wu):r=vd,e.setTexture2D(t||r,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sd,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Md,s)}function P1(i){switch(i){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return w1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return I1}}function D1(i,t){i.uniform1fv(this.addr,t)}function F1(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function L1(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function U1(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function N1(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B1(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z1(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O1(i,t){i.uniform1iv(this.addr,t)}function k1(i,t){i.uniform2iv(this.addr,t)}function V1(i,t){i.uniform3iv(this.addr,t)}function G1(i,t){i.uniform4iv(this.addr,t)}function H1(i,t){i.uniform1uiv(this.addr,t)}function W1(i,t){i.uniform2uiv(this.addr,t)}function X1(i,t){i.uniform3uiv(this.addr,t)}function q1(i,t){i.uniform4uiv(this.addr,t)}function Y1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vd,r[o])}function Z1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bd,r[o])}function K1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sd,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);je(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Md,r[o])}function $1(i){switch(i){case 5126:return D1;case 35664:return F1;case 35665:return L1;case 35666:return U1;case 35674:return N1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return O1;case 35667:case 35671:return k1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return J1}}var ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P1(e.type)}},dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$1(e.type)}},fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fc=/(\w+)(\])?(\[|\.)?/g;function Iu(i,t){i.seq.push(t),i.map[t.id]=t}function Q1(i,t,e){let n=i.name,s=n.length;for(fc.lastIndex=0;;){let r=fc.exec(n),o=fc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Iu(e,h===void 0?new ul(a,i,t):new dl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new fl(a),Iu(e,f)),e=f}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j1=37297,tx=0;function ex(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Du=new he;function nx(i){Me._getMatrix(Du,Me.workingColorSpace,i);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ex(i.getShaderSource(t),o)}else return s}function ix(i,t){let e=nx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sx(i,t){let e;switch(t){case pp:e="Linear";break;case mp:e="Reinhard";break;case gp:e="Cineon";break;case xp:e="ACESFilmic";break;case yp:e="AgX";break;case Gl:e="Neutral";break;case _p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new C;function rx(){Me.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xr(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(lx,ux)}var hx=new Map;function ux(i,t){let e=de[t];if(e===void 0){let n=hx.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(dx,fx)}function fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function px(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function mx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zs:case Ks:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function xx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nd:t="ENVMAP_BLENDING_MULTIPLY";break;case dp:t="ENVMAP_BLENDING_MIX";break;case fp:t="ENVMAP_BLENDING_ADD";break}return t}function _x(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=px(e),h=mx(e),u=gx(e),f=xx(e),d=_x(e),l=ox(e),p=ax(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xr).join(`
`),m.length>0&&(m+=`
`)):(g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?de.tonemapping_pars_fragment:"",e.toneMapping!==zi?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=pl(o),o=Lu(o,e),o=Uu(o,e),a=pl(a),a=Lu(a,e),a=Uu(a,e),o=Nu(o),a=Nu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=v+g+o,_=v+m+a,P=Pu(s,s.VERTEX_SHADER,w),M=Pu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(P).trim(),L=s.getShaderInfoLog(M).trim(),G=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,M);else{let K=Fu(s,P,"vertex"),q=Fu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+K+`
`+q)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(D===""||L==="")&&(B=!1);B&&(A.diagnostics={runnable:G,programLog:R,vertexShader:{log:D,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(P),s.deleteShader(M),b=new qs(s,x),S=cx(s,x)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,j1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=M,this}var vx=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gl(t),e.set(t,n)),n}},gl=class{constructor(t){this.id=vx++,this.code=t,this.usedTimes=0}};function Mx(i,t,e,n,s,r,o){let a=new Vo,c=new ml,h=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,l=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function g(S,y,A,R,D){let L=R.fog,G=D.geometry,B=S.isMeshStandardMaterial?R.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),q=K&&K.mapping===la?K.image.height:null,lt=p[S.type];S.precision!==null&&(l=s.getMaxPrecision(S.precision),l!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",l,"instead."));let $=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=$!==void 0?$.length:0,Pt=0;G.morphAttributes.position!==void 0&&(Pt=1),G.morphAttributes.normal!==void 0&&(Pt=2),G.morphAttributes.color!==void 0&&(Pt=3);let nt,tt,dt,bt;if(lt){let kt=ni[lt];nt=kt.vertexShader,tt=kt.fragmentShader}else nt=S.vertexShader,tt=S.fragmentShader,c.update(S),dt=c.getVertexShaderID(S),bt=c.getFragmentShaderID(S);let yt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,Yt=D.isBatchedMesh===!0,Kt=!!S.map,gt=!!S.matcap,St=!!K,N=!!S.aoMap,Bt=!!S.lightMap,mt=!!S.bumpMap,Et=!!S.normalMap,Ct=!!S.displacementMap,Xt=!!S.emissiveMap,Rt=!!S.metalnessMap,F=!!S.roughnessMap,E=S.anisotropy>0,Y=S.clearcoat>0,st=S.dispersion>0,X=S.iridescence>0,O=S.sheen>0,it=S.transmission>0,ot=E&&!!S.anisotropyMap,ft=Y&&!!S.clearcoatMap,vt=Y&&!!S.clearcoatNormalMap,ct=Y&&!!S.clearcoatRoughnessMap,Mt=X&&!!S.iridescenceMap,_t=X&&!!S.iridescenceThicknessMap,Dt=O&&!!S.sheenColorMap,z=O&&!!S.sheenRoughnessMap,J=!!S.specularMap,ht=!!S.specularColorMap,ut=!!S.specularIntensityMap,U=it&&!!S.transmissionMap,rt=it&&!!S.thicknessMap,W=!!S.gradientMap,et=!!S.alphaMap,k=S.alphaTest>0,j=!!S.alphaHash,pt=!!S.extensions,It=zi;S.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(It=i.toneMapping);let Ut={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:nt,fragmentShader:tt,defines:S.defines,customVertexShaderID:dt,customFragmentShaderID:bt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:l,batching:Yt,batchingColor:Yt&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:sr,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:gt,envMap:St,envMapMode:St&&K.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:Bt,bumpMap:mt,normalMap:Et,displacementMap:d&&Ct,emissiveMap:Xt,normalMapObjectSpace:Et&&S.normalMapType===wp,normalMapTangentSpace:Et&&S.normalMapType===Kl,metalnessMap:Rt,roughnessMap:F,anisotropy:E,anisotropyMap:ot,clearcoat:Y,clearcoatMap:ft,clearcoatNormalMap:vt,clearcoatRoughnessMap:ct,dispersion:st,iridescence:X,iridescenceMap:Mt,iridescenceThicknessMap:_t,sheen:O,sheenColorMap:Dt,sheenRoughnessMap:z,specularMap:J,specularColorMap:ht,specularIntensityMap:ut,transmission:it,transmissionMap:U,thicknessMap:rt,gradientMap:W,opaque:S.transparent===!1&&S.blending===Hs&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:k,alphaHash:j,combine:S.combine,mapUv:Kt&&x(S.map.channel),aoMapUv:N&&x(S.aoMap.channel),lightMapUv:Bt&&x(S.lightMap.channel),bumpMapUv:mt&&x(S.bumpMap.channel),normalMapUv:Et&&x(S.normalMap.channel),displacementMapUv:Ct&&x(S.displacementMap.channel),emissiveMapUv:Xt&&x(S.emissiveMap.channel),metalnessMapUv:Rt&&x(S.metalnessMap.channel),roughnessMapUv:F&&x(S.roughnessMap.channel),anisotropyMapUv:ot&&x(S.anisotropyMap.channel),clearcoatMapUv:ft&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:z&&x(S.sheenRoughnessMap.channel),specularMapUv:J&&x(S.specularMap.channel),specularColorMapUv:ht&&x(S.specularColorMap.channel),specularIntensityMapUv:ut&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:rt&&x(S.thicknessMap.channel),alphaMapUv:et&&x(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Et||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Kt||et),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:zt,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&Me.getTransfer(S.map.colorSpace)===Pe,decodeVideoTextureEmissive:Xt&&S.emissiveMap.isVideoTexture===!0&&Me.getTransfer(S.emissiveMap.colorSpace)===Pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===We,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:pt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&S.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ut.vertexUv1s=h.has(1),Ut.vertexUv2s=h.has(2),Ut.vertexUv3s=h.has(3),h.clear(),Ut}function m(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)y.push(A),y.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(v(y,S),w(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function w(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let y=p[S.type],A;if(y){let R=ni[y];A=um.clone(R.uniforms)}else A=S.uniforms;return A}function P(S,y){let A;for(let R=0,D=u.length;R<D;R++){let L=u[R];if(L.cacheKey===y){A=L,++A.usedTimes;break}}return A===void 0&&(A=new yx(i,y,S,r),u.push(A)),A}function M(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function b(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:P,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:b}}function bx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,l,p,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:l,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=l,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,d,l,p,x,g){let m=o(f,d,l,p,x,g);l.transmission>0?n.push(m):l.transparent===!0?s.push(m):e.push(m)}function c(f,d,l,p,x,g){let m=o(f,d,l,p,x,g);l.transmission>0?n.unshift(m):l.transparent===!0?s.unshift(m):e.unshift(m)}function h(f,d){e.length>1&&e.sort(f||Sx),n.length>1&&n.sort(d||zu),s.length>1&&s.sort(d||zu)}function u(){for(let f=t,d=i.length;f<d;f++){let l=i[f];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function wx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ou,i.set(n,[o])):s>=r.length?(o=new Ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Tt};break;case"SpotLight":e={position:new C,direction:new C,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ex=0;function Cx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rx(i){let t=new Tx,e=Ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new C);let s=new C,r=new ae,o=new ae;function a(h){let u=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let l=0,p=0,x=0,g=0,m=0,v=0,w=0,_=0,P=0,M=0,T=0;h.sort(Cx);for(let S=0,y=h.length;S<y;S++){let A=h[S],R=A.color,D=A.intensity,L=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=R.r*D,f+=R.g*D,d+=R.b*D;else if(A.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(A.sh.coefficients[B],D);T++}else if(A.isDirectionalLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,q=e.get(A);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,n.directionalShadow[l]=q,n.directionalShadowMap[l]=G,n.directionalShadowMatrix[l]=A.shadow.matrix,v++}n.directional[l]=B,l++}else if(A.isSpotLight){let B=t.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(R).multiplyScalar(D),B.distance=L,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,n.spot[x]=B;let K=A.shadow;if(A.map&&(n.spotLightMap[P]=A.map,P++,K.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[x]=K.matrix,A.castShadow){let q=e.get(A);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=G,_++}x++}else if(A.isRectAreaLight){let B=t.get(A);B.color.copy(R).multiplyScalar(D),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=B,g++}else if(A.isPointLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let K=A.shadow,q=e.get(A);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,q.shadowCameraNear=K.camera.near,q.shadowCameraFar=K.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=A.shadow.matrix,w++}n.point[p]=B,p++}else if(A.isHemisphereLight){let B=t.get(A);B.skyColor.copy(A.color).multiplyScalar(D),B.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let b=n.hash;(b.directionalLength!==l||b.pointLength!==p||b.spotLength!==x||b.rectAreaLength!==g||b.hemiLength!==m||b.numDirectionalShadows!==v||b.numPointShadows!==w||b.numSpotShadows!==_||b.numSpotMaps!==P||b.numLightProbes!==T)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+P-M,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,b.directionalLength=l,b.pointLength=p,b.spotLength=x,b.rectAreaLength=g,b.hemiLength=m,b.numDirectionalShadows=v,b.numPointShadows=w,b.numSpotShadows=_,b.numSpotMaps=P,b.numLightProbes=T,n.version=Ex++)}function c(h,u){let f=0,d=0,l=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,v=h.length;m<v;m++){let w=h[m];if(w.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(w.isSpotLight){let _=n.spot[l];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),l++}else if(w.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(w.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function ku(i){let t=new Rx(i),e=[],n=[];function s(u){h.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ix(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ku(i),t.set(s,[a])):r>=o.length?(a=new ku(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xl=class extends Hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Px=`void main() {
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
}`;function Fx(i,t,e){let n=new Ar,s=new At,r=new At,o=new Ee,a=new xl({depthPacking:Sp}),c=new _l,h={},u=e.maxTextureSize,f={[ki]:on,[on]:ki,[We]:We},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Px,fragmentShader:Dx}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new De(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let m=this.type;this.render=function(M,T,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Bi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=m!==_i&&this.type===_i,L=m===_i&&this.type!==_i;for(let G=0,B=M.length;G<B;G++){let K=M[G],q=K.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let lt=q.getFrameExtents();if(s.multiply(lt),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/lt.x),s.x=r.x*lt.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/lt.y),s.y=r.y*lt.y,q.mapSize.y=r.y)),q.map===null||D===!0||L===!0){let xt=this.type!==_i?{minFilter:Cn,magFilter:Cn}:{};q.map!==null&&q.map.dispose(),q.map=new qn(s.x,s.y,xt),q.map.texture.name=K.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let $=q.getViewportCount();for(let xt=0;xt<$;xt++){let Pt=q.getViewport(xt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),R.viewport(o),q.updateMatrices(K,xt),n=q.getFrustum(),_(T,b,q.camera,K,this.type)}q.isPointLightShadow!==!0&&this.type===_i&&v(q,b),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,y,A)};function v(M,T){let b=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,l.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,b,d,x,null),l.uniforms.shadow_pass.value=M.mapPass.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,b,l,x,null)}function w(M,T,b,S){let y=null,A=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)y=A;else if(y=b.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let R=y.uuid,D=T.uuid,L=h[R];L===void 0&&(L={},h[R]=L);let G=L[D];G===void 0&&(G=y.clone(),L[D]=G,T.addEventListener("dispose",P)),y=G}if(y.visible=T.visible,y.wireframe=T.wireframe,S===_i?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let R=i.properties.get(y);R.light=b}return y}function _(M,T,b,S,y){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===_i)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let D=t.update(M),L=M.material;if(Array.isArray(L)){let G=D.groups;for(let B=0,K=G.length;B<K;B++){let q=G[B],lt=L[q.materialIndex];if(lt&&lt.visible){let $=w(M,lt,S,y);M.onBeforeShadow(i,M,T,b,D,$,q),i.renderBufferDirect(b,null,D,$,M,q),M.onAfterShadow(i,M,T,b,D,$,q)}}}else if(L.visible){let G=w(M,L,S,y);M.onBeforeShadow(i,M,T,b,D,G,null),i.renderBufferDirect(b,null,D,G,M,null),M.onAfterShadow(i,M,T,b,D,G,null)}}let R=M.children;for(let D=0,L=R.length;D<L;D++)_(R[D],T,b,S,y)}function P(M){M.target.removeEventListener("dispose",P);for(let b in h){let S=h[b],y=M.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var Lx={[Sc]:wc,[Tc]:Cc,[Ac]:Rc,[Ys]:Ec,[wc]:Sc,[Cc]:Tc,[Rc]:Ac,[Ec]:Ys};function Ux(i,t){function e(){let U=!1,rt=new Ee,W=null,et=new Ee(0,0,0,0);return{setMask:function(k){W!==k&&!U&&(i.colorMask(k,k,k,k),W=k)},setLocked:function(k){U=k},setClear:function(k,j,pt,It,Ut){Ut===!0&&(k*=It,j*=It,pt*=It),rt.set(k,j,pt,It),et.equals(rt)===!1&&(i.clearColor(k,j,pt,It),et.copy(rt))},reset:function(){U=!1,W=null,et.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,W=null,et=null,k=null;return{setReversed:function(j){if(rt!==j){let pt=t.get("EXT_clip_control");rt?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT);let It=k;k=null,this.setClear(It)}rt=j},getReversed:function(){return rt},setTest:function(j){j?yt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(j){W!==j&&!U&&(i.depthMask(j),W=j)},setFunc:function(j){if(rt&&(j=Lx[j]),et!==j){switch(j){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=j}},setLocked:function(j){U=j},setClear:function(j){k!==j&&(rt&&(j=1-j),i.clearDepth(j),k=j)},reset:function(){U=!1,W=null,et=null,k=null,rt=!1}}}function s(){let U=!1,rt=null,W=null,et=null,k=null,j=null,pt=null,It=null,Ut=null;return{setTest:function(kt){U||(kt?yt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(kt){rt!==kt&&!U&&(i.stencilMask(kt),rt=kt)},setFunc:function(kt,$t,oe){(W!==kt||et!==$t||k!==oe)&&(i.stencilFunc(kt,$t,oe),W=kt,et=$t,k=oe)},setOp:function(kt,$t,oe){(j!==kt||pt!==$t||It!==oe)&&(i.stencilOp(kt,$t,oe),j=kt,pt=$t,It=oe)},setLocked:function(kt){U=kt},setClear:function(kt){Ut!==kt&&(i.clearStencil(kt),Ut=kt)},reset:function(){U=!1,rt=null,W=null,et=null,k=null,j=null,pt=null,It=null,Ut=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},f={},d=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,w=null,_=null,P=null,M=null,T=new Tt(0,0,0),b=0,S=!1,y=null,A=null,R=null,D=null,L=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=K>=2);let lt=null,$={},xt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),nt=new Ee().fromArray(xt),tt=new Ee().fromArray(Pt);function dt(U,rt,W,et){let k=new Uint8Array(4),j=i.createTexture();i.bindTexture(U,j),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<W;pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,k):i.texImage2D(rt+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,k);return j}let bt={};bt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Ys),mt(!1),Et(kh),yt(i.CULL_FACE),N(Bi);function yt(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function zt(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Nt(U,rt){return f[U]!==rt?(i.bindFramebuffer(U,rt),f[U]=rt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=rt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Yt(U,rt){let W=l,et=!1;if(U){W=d.get(rt),W===void 0&&(W=[],d.set(rt,W));let k=U.textures;if(W.length!==k.length||W[0]!==i.COLOR_ATTACHMENT0){for(let j=0,pt=k.length;j<pt;j++)W[j]=i.COLOR_ATTACHMENT0+j;W.length=k.length,et=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,et=!0);et&&i.drawBuffers(W)}function Kt(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let gt={[cs]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};gt[$f]=i.MIN,gt[Qf]=i.MAX;let St={[jf]:i.ZERO,[tp]:i.ONE,[ep]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function N(U,rt,W,et,k,j,pt,It,Ut,kt){if(U===Bi){x===!0&&(zt(i.BLEND),x=!1);return}if(x===!1&&(yt(i.BLEND),x=!0),U!==Zf){if(U!==g||kt!==S){if((m!==cs||_!==cs)&&(i.blendEquation(i.FUNC_ADD),m=cs,_=cs),kt)switch(U){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,w=null,P=null,M=null,T.set(0,0,0),b=0,g=U,S=kt}return}k=k||rt,j=j||W,pt=pt||et,(rt!==m||k!==_)&&(i.blendEquationSeparate(gt[rt],gt[k]),m=rt,_=k),(W!==v||et!==w||j!==P||pt!==M)&&(i.blendFuncSeparate(St[W],St[et],St[j],St[pt]),v=W,w=et,P=j,M=pt),(It.equals(T)===!1||Ut!==b)&&(i.blendColor(It.r,It.g,It.b,Ut),T.copy(It),b=Ut),g=U,S=!1}function Bt(U,rt){U.side===We?zt(i.CULL_FACE):yt(i.CULL_FACE);let W=U.side===on;rt&&(W=!W),mt(W),U.blending===Hs&&U.transparent===!1?N(Bi):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let et=U.stencilWrite;a.setTest(et),et&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Et(U){U!==qf?(yt(i.CULL_FACE),U!==A&&(U===kh?i.cullFace(i.BACK):U===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),A=U}function Ct(U){U!==R&&(B&&i.lineWidth(U),R=U)}function Xt(U,rt,W){U?(yt(i.POLYGON_OFFSET_FILL),(D!==rt||L!==W)&&(i.polygonOffset(rt,W),D=rt,L=W)):zt(i.POLYGON_OFFSET_FILL)}function Rt(U){U?yt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function F(U){U===void 0&&(U=i.TEXTURE0+G-1),lt!==U&&(i.activeTexture(U),lt=U)}function E(U,rt,W){W===void 0&&(lt===null?W=i.TEXTURE0+G-1:W=lt);let et=$[W];et===void 0&&(et={type:void 0,texture:void 0},$[W]=et),(et.type!==U||et.texture!==rt)&&(lt!==W&&(i.activeTexture(W),lt=W),i.bindTexture(U,rt||bt[U]),et.type=U,et.texture=rt)}function Y(){let U=$[lt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(U){nt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),nt.copy(U))}function z(U){tt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),tt.copy(U))}function J(U,rt){let W=h.get(rt);W===void 0&&(W=new WeakMap,h.set(rt,W));let et=W.get(U);et===void 0&&(et=i.getUniformBlockIndex(rt,U.name),W.set(U,et))}function ht(U,rt){let et=h.get(rt).get(U);c.get(rt)!==et&&(i.uniformBlockBinding(rt,et,U.__bindingPointIndex),c.set(rt,et))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},lt=null,$={},f={},d=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,w=null,_=null,P=null,M=null,T=new Tt(0,0,0),b=0,S=!1,y=null,A=null,R=null,D=null,L=null,nt.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:zt,bindFramebuffer:Nt,drawBuffers:Yt,useProgram:Kt,setBlending:N,setMaterial:Bt,setFlipSided:mt,setCullFace:Et,setLineWidth:Ct,setPolygonOffset:Xt,setScissorTest:Rt,activeTexture:F,bindTexture:E,unbindTexture:Y,compressedTexImage2D:st,compressedTexImage3D:X,texImage2D:Mt,texImage3D:_t,updateUBOMapping:J,uniformBlockBinding:ht,texStorage2D:vt,texStorage3D:ct,texSubImage2D:O,texSubImage3D:it,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:Dt,viewport:z,reset:ut}}function Vu(i,t,e,n){let s=Nx(n);switch(e){case ad:return i*t;case ld:return i*t;case hd:return i*t*2;case ud:return i*t/s.components*s.byteLength;case ql:return i*t/s.components*s.byteLength;case dd:return i*t*2/s.components*s.byteLength;case Yl:return i*t*2/s.components*s.byteLength;case cd:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Zl:return i*t*4/s.components*s.byteLength;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Nc:return Math.max(i,16)*Math.max(t,8)/4;case Fc:case Uc:return Math.max(i,8)*Math.max(t,8)/2;case Bc:case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lo:case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fd:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nx(i){switch(i){case Si:case sd:return{byteLength:1,components:1};case wr:case rd:case Nr:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case ds:case Hl:case ii:return{byteLength:4,components:1};case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Bx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new At,u=new WeakMap,f,d=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,E){return l?new OffscreenCanvas(F,E):Bo("canvas")}function x(F,E,Y){let st=1,X=Rt(F);if((X.width>Y||X.height>Y)&&(st=Y/Math.max(X.width,X.height)),st<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let O=Math.floor(st*X.width),it=Math.floor(st*X.height);f===void 0&&(f=p(O,it));let ot=E?p(O,it):f;return ot.width=O,ot.height=it,ot.getContext("2d").drawImage(F,0,0,O,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+O+"x"+it+")."),ot}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,E,Y,st,X=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let O=E;if(E===i.RED&&(Y===i.FLOAT&&(O=i.R32F),Y===i.HALF_FLOAT&&(O=i.R16F),Y===i.UNSIGNED_BYTE&&(O=i.R8)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(O=i.R8UI),Y===i.UNSIGNED_SHORT&&(O=i.R16UI),Y===i.UNSIGNED_INT&&(O=i.R32UI),Y===i.BYTE&&(O=i.R8I),Y===i.SHORT&&(O=i.R16I),Y===i.INT&&(O=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(O=i.RG32F),Y===i.HALF_FLOAT&&(O=i.RG16F),Y===i.UNSIGNED_BYTE&&(O=i.RG8)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(O=i.RG8UI),Y===i.UNSIGNED_SHORT&&(O=i.RG16UI),Y===i.UNSIGNED_INT&&(O=i.RG32UI),Y===i.BYTE&&(O=i.RG8I),Y===i.SHORT&&(O=i.RG16I),Y===i.INT&&(O=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(O=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(O=i.RGB16UI),Y===i.UNSIGNED_INT&&(O=i.RGB32UI),Y===i.BYTE&&(O=i.RGB8I),Y===i.SHORT&&(O=i.RGB16I),Y===i.INT&&(O=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),Y===i.UNSIGNED_INT&&(O=i.RGBA32UI),Y===i.BYTE&&(O=i.RGBA8I),Y===i.SHORT&&(O=i.RGBA16I),Y===i.INT&&(O=i.RGBA32I)),E===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),E===i.RGBA){let it=X?ha:Me.getTransfer(st);Y===i.FLOAT&&(O=i.RGBA32F),Y===i.HALF_FLOAT&&(O=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(O=it===Pe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function _(F,E){let Y;return F?E===null||E===ds||E===Js?Y=i.DEPTH24_STENCIL8:E===ii?Y=i.DEPTH32F_STENCIL8:E===wr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ds||E===Js?Y=i.DEPTH_COMPONENT24:E===ii?Y=i.DEPTH_COMPONENT32F:E===wr&&(Y=i.DEPTH_COMPONENT16),Y}function P(F,E){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==Cn&&F.minFilter!==En?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function M(F){let E=F.target;E.removeEventListener("dispose",M),b(E),E.isVideoTexture&&u.delete(E)}function T(F){let E=F.target;E.removeEventListener("dispose",T),y(E)}function b(F){let E=n.get(F);if(E.__webglInit===void 0)return;let Y=F.source,st=d.get(Y);if(st){let X=st[E.__cacheKey];X.usedTimes--,X.usedTimes===0&&S(F),Object.keys(st).length===0&&d.delete(Y)}n.remove(F)}function S(F){let E=n.get(F);i.deleteTexture(E.__webglTexture);let Y=F.source,st=d.get(Y);delete st[E.__cacheKey],o.memory.textures--}function y(F){let E=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let X=0;X<E.__webglFramebuffer[st].length;X++)i.deleteFramebuffer(E.__webglFramebuffer[st][X]);else i.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)i.deleteFramebuffer(E.__webglFramebuffer[st]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=F.textures;for(let st=0,X=Y.length;st<X;st++){let O=n.get(Y[st]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(Y[st])}n.remove(F)}let A=0;function R(){A=0}function D(){let F=A;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),A+=1,F}function L(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function G(F,E){let Y=n.get(F);if(F.isVideoTexture&&Ct(F),F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){let st=F.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(Y,F,E);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function B(F,E){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){tt(Y,F,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function K(F,E){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){tt(Y,F,E);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function q(F,E){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){dt(Y,F,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let lt={[Sr]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Dc]:i.MIRRORED_REPEAT},$={[Cn]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},xt={[Tp]:i.NEVER,[Pp]:i.ALWAYS,[Ap]:i.LESS,[pd]:i.LEQUAL,[Ep]:i.EQUAL,[Ip]:i.GEQUAL,[Cp]:i.GREATER,[Rp]:i.NOTEQUAL};function Pt(F,E){if(E.type===ii&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===En||E.magFilter===ka||E.magFilter===io||E.magFilter===us||E.minFilter===En||E.minFilter===ka||E.minFilter===io||E.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,lt[E.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,lt[E.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,lt[E.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,$[E.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,$[E.minFilter]),E.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,xt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Cn||E.minFilter!==io&&E.minFilter!==us||E.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function nt(F,E){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",M));let st=E.source,X=d.get(st);X===void 0&&(X={},d.set(st,X));let O=L(E);if(O!==F.__cacheKey){X[O]===void 0&&(X[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),X[O].usedTimes++;let it=X[F.__cacheKey];it!==void 0&&(X[F.__cacheKey].usedTimes--,it.usedTimes===0&&S(E)),F.__cacheKey=O,F.__webglTexture=X[O].texture}return Y}function tt(F,E,Y){let st=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=i.TEXTURE_3D);let X=nt(F,E),O=E.source;e.bindTexture(st,F.__webglTexture,i.TEXTURE0+Y);let it=n.get(O);if(O.version!==it.__version||X===!0){e.activeTexture(i.TEXTURE0+Y);let ot=Me.getPrimaries(Me.workingColorSpace),ft=E.colorSpace===Ni?null:Me.getPrimaries(E.colorSpace),vt=E.colorSpace===Ni||ot===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let ct=x(E.image,!1,s.maxTextureSize);ct=Xt(E,ct);let Mt=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),Dt=w(E.internalFormat,Mt,_t,E.colorSpace,E.isVideoTexture);Pt(st,E);let z,J=E.mipmaps,ht=E.isVideoTexture!==!0,ut=it.__version===void 0||X===!0,U=O.dataReady,rt=P(E,ct);if(E.isDepthTexture)Dt=_(E.format===$s,E.type),ut&&(ht?e.texStorage2D(i.TEXTURE_2D,1,Dt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Dt,ct.width,ct.height,0,Mt,_t,null));else if(E.isDataTexture)if(J.length>0){ht&&ut&&e.texStorage2D(i.TEXTURE_2D,rt,Dt,J[0].width,J[0].height);for(let W=0,et=J.length;W<et;W++)z=J[W],ht?U&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,z.width,z.height,Mt,_t,z.data):e.texImage2D(i.TEXTURE_2D,W,Dt,z.width,z.height,0,Mt,_t,z.data);E.generateMipmaps=!1}else ht?(ut&&e.texStorage2D(i.TEXTURE_2D,rt,Dt,ct.width,ct.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Mt,_t,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,ct.width,ct.height,0,Mt,_t,ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ht&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,Dt,J[0].width,J[0].height,ct.depth);for(let W=0,et=J.length;W<et;W++)if(z=J[W],E.format!==Fn)if(Mt!==null)if(ht){if(U)if(E.layerUpdates.size>0){let k=Vu(z.width,z.height,E.format,E.type);for(let j of E.layerUpdates){let pt=z.data.subarray(j*k/z.data.BYTES_PER_ELEMENT,(j+1)*k/z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,j,z.width,z.height,1,Mt,pt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,z.width,z.height,ct.depth,Mt,z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Dt,z.width,z.height,ct.depth,0,z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,z.width,z.height,ct.depth,Mt,_t,z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Dt,z.width,z.height,ct.depth,0,Mt,_t,z.data)}else{ht&&ut&&e.texStorage2D(i.TEXTURE_2D,rt,Dt,J[0].width,J[0].height);for(let W=0,et=J.length;W<et;W++)z=J[W],E.format!==Fn?Mt!==null?ht?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,z.width,z.height,Mt,z.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Dt,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?U&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,z.width,z.height,Mt,_t,z.data):e.texImage2D(i.TEXTURE_2D,W,Dt,z.width,z.height,0,Mt,_t,z.data)}else if(E.isDataArrayTexture)if(ht){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,Dt,ct.width,ct.height,ct.depth),U)if(E.layerUpdates.size>0){let W=Vu(ct.width,ct.height,E.format,E.type);for(let et of E.layerUpdates){let k=ct.data.subarray(et*W/ct.data.BYTES_PER_ELEMENT,(et+1)*W/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ct.width,ct.height,1,Mt,_t,k)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Mt,_t,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,ct.width,ct.height,ct.depth,0,Mt,_t,ct.data);else if(E.isData3DTexture)ht?(ut&&e.texStorage3D(i.TEXTURE_3D,rt,Dt,ct.width,ct.height,ct.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Mt,_t,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,ct.width,ct.height,ct.depth,0,Mt,_t,ct.data);else if(E.isFramebufferTexture){if(ut)if(ht)e.texStorage2D(i.TEXTURE_2D,rt,Dt,ct.width,ct.height);else{let W=ct.width,et=ct.height;for(let k=0;k<rt;k++)e.texImage2D(i.TEXTURE_2D,k,Dt,W,et,0,Mt,_t,null),W>>=1,et>>=1}}else if(J.length>0){if(ht&&ut){let W=Rt(J[0]);e.texStorage2D(i.TEXTURE_2D,rt,Dt,W.width,W.height)}for(let W=0,et=J.length;W<et;W++)z=J[W],ht?U&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Mt,_t,z):e.texImage2D(i.TEXTURE_2D,W,Dt,Mt,_t,z);E.generateMipmaps=!1}else if(ht){if(ut){let W=Rt(ct);e.texStorage2D(i.TEXTURE_2D,rt,Dt,W.width,W.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,_t,ct)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Mt,_t,ct);g(E)&&m(st),it.__version=O.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function dt(F,E,Y){if(E.image.length!==6)return;let st=nt(F,E),X=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Y);let O=n.get(X);if(X.version!==O.__version||st===!0){e.activeTexture(i.TEXTURE0+Y);let it=Me.getPrimaries(Me.workingColorSpace),ot=E.colorSpace===Ni?null:Me.getPrimaries(E.colorSpace),ft=E.colorSpace===Ni||it===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,ct=E.image[0]&&E.image[0].isDataTexture,Mt=[];for(let et=0;et<6;et++)!vt&&!ct?Mt[et]=x(E.image[et],!0,s.maxCubemapSize):Mt[et]=ct?E.image[et].image:E.image[et],Mt[et]=Xt(E,Mt[et]);let _t=Mt[0],Dt=r.convert(E.format,E.colorSpace),z=r.convert(E.type),J=w(E.internalFormat,Dt,z,E.colorSpace),ht=E.isVideoTexture!==!0,ut=O.__version===void 0||st===!0,U=X.dataReady,rt=P(E,_t);Pt(i.TEXTURE_CUBE_MAP,E);let W;if(vt){ht&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,J,_t.width,_t.height);for(let et=0;et<6;et++){W=Mt[et].mipmaps;for(let k=0;k<W.length;k++){let j=W[k];E.format!==Fn?Dt!==null?ht?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,k,0,0,j.width,j.height,Dt,j.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,k,J,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,k,0,0,j.width,j.height,Dt,z,j.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,k,J,j.width,j.height,0,Dt,z,j.data)}}}else{if(W=E.mipmaps,ht&&ut){W.length>0&&rt++;let et=Rt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,J,et.width,et.height)}for(let et=0;et<6;et++)if(ct){ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt[et].width,Mt[et].height,Dt,z,Mt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,J,Mt[et].width,Mt[et].height,0,Dt,z,Mt[et].data);for(let k=0;k<W.length;k++){let pt=W[k].image[et].image;ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,k+1,0,0,pt.width,pt.height,Dt,z,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,k+1,J,pt.width,pt.height,0,Dt,z,pt.data)}}else{ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Dt,z,Mt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,J,Dt,z,Mt[et]);for(let k=0;k<W.length;k++){let j=W[k];ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,k+1,0,0,Dt,z,j.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,k+1,J,Dt,z,j.image[et])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),O.__version=X.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function bt(F,E,Y,st,X,O){let it=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),ft=w(Y.internalFormat,it,ot,Y.colorSpace),vt=n.get(E),ct=n.get(Y);if(ct.__renderTarget=E,!vt.__hasExternalTextures){let Mt=Math.max(1,E.width>>O),_t=Math.max(1,E.height>>O);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,O,ft,Mt,_t,E.depth,0,it,ot,null):e.texImage2D(X,O,ft,Mt,_t,0,it,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,X,ct.__webglTexture,0,mt(E)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,X,ct.__webglTexture,O),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(F,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,F),E.depthBuffer){let st=E.depthTexture,X=st&&st.isDepthTexture?st.type:null,O=_(E.stencilBuffer,X),it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=mt(E);Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,O,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,O,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,O,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,F)}else{let st=E.textures;for(let X=0;X<st.length;X++){let O=st[X],it=r.convert(O.format,O.colorSpace),ot=r.convert(O.type),ft=w(O.internalFormat,it,ot,O.colorSpace),vt=mt(E);Y&&Et(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ft,E.width,E.height):Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,ft,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ft,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(F,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(E.depthTexture);st.__renderTarget=E,(!st.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let X=st.__webglTexture,O=mt(E);if(E.depthTexture.format===Ws)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(E.depthTexture.format===$s)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Nt(F){let E=n.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let st=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let X=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",X)};st.addEventListener("dispose",X),E.__depthDisposeCallback=X}E.__boundDepthTexture=st}if(F.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");zt(E.__webglFramebuffer,F)}else if(Y){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=i.createRenderbuffer(),yt(E.__webglDepthbuffer[st],F,!1);else{let X=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=E.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,O)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),yt(E.__webglDepthbuffer,F,!1);else{let st=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(F,E,Y){let st=n.get(F);E!==void 0&&bt(st.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Nt(F)}function Kt(F){let E=F.texture,Y=n.get(F),st=n.get(E);F.addEventListener("dispose",T);let X=F.textures,O=F.isWebGLCubeRenderTarget===!0,it=X.length>1;if(it||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=E.version,o.memory.textures++),O){Y.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[ot]=[];for(let ft=0;ft<E.mipmaps.length;ft++)Y.__webglFramebuffer[ot][ft]=i.createFramebuffer()}else Y.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ot=0;ot<E.mipmaps.length;ot++)Y.__webglFramebuffer[ot]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(it)for(let ot=0,ft=X.length;ot<ft;ot++){let vt=n.get(X[ot]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Et(F)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ot=0;ot<X.length;ot++){let ft=X[ot];Y.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ot]);let vt=r.convert(ft.format,ft.colorSpace),ct=r.convert(ft.type),Mt=w(ft.internalFormat,vt,ct,ft.colorSpace,F.isXRRenderTarget===!0),_t=mt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Mt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(Y.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,E);for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)bt(Y.__webglFramebuffer[ot][ft],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else bt(Y.__webglFramebuffer[ot],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let ot=0,ft=X.length;ot<ft;ot++){let vt=X[ot],ct=n.get(vt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),Pt(i.TEXTURE_2D,vt),bt(Y.__webglFramebuffer,F,vt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),g(vt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ot=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,st.__webglTexture),Pt(ot,E),E.mipmaps&&E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)bt(Y.__webglFramebuffer[ft],F,E,i.COLOR_ATTACHMENT0,ot,ft);else bt(Y.__webglFramebuffer,F,E,i.COLOR_ATTACHMENT0,ot,0);g(E)&&m(ot),e.unbindTexture()}F.depthBuffer&&Nt(F)}function gt(F){let E=F.textures;for(let Y=0,st=E.length;Y<st;Y++){let X=E[Y];if(g(X)){let O=v(F),it=n.get(X).__webglTexture;e.bindTexture(O,it),m(O),e.unbindTexture()}}}let St=[],N=[];function Bt(F){if(F.samples>0){if(Et(F)===!1){let E=F.textures,Y=F.width,st=F.height,X=i.COLOR_BUFFER_BIT,O=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(F),ot=E.length>1;if(ot)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let vt=n.get(E[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,Y,st,0,0,Y,st,X,i.NEAREST),c===!0&&(St.length=0,N.length=0,St.push(i.COLOR_ATTACHMENT0+ft),F.depthBuffer&&F.resolveDepthBuffer===!1&&(St.push(O),N.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let vt=n.get(E[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let E=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function mt(F){return Math.min(s.maxSamples,F.samples)}function Et(F){let E=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ct(F){let E=o.render.frame;u.get(F)!==E&&(u.set(F,E),F.update())}function Xt(F,E){let Y=F.colorSpace,st=F.format,X=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==sr&&Y!==Ni&&(Me.getTransfer(Y)===Pe?(st!==Fn||X!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Rt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=Yt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Et}function zx(i,t){function e(n,s=Ni){let r,o=Me.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Nr)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===cd)return i.RGB;if(n===Fn)return i.RGBA;if(n===ld)return i.LUMINANCE;if(n===hd)return i.LUMINANCE_ALPHA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===ud)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===dd)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===Zl)return i.RGBA_INTEGER;if(n===Io||n===Po||n===Do||n===Fo)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Lc||n===Uc||n===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===zc||n===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===zc)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===Jc||n===$c||n===Qc||n===jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fd||n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yl=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xe=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ox={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&d>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ox)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kx=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:kx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ml=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,l=null,p=null,x=new vl,g=e.getContextAttributes(),m=null,v=null,w=[],_=[],P=new At,M=null,T=new cn;T.viewport=new Ee;let b=new cn;b.viewport=new Ee;let S=[T,b],y=new yl,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let dt=w[tt];return dt===void 0&&(dt=new vr,w[tt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(tt){let dt=w[tt];return dt===void 0&&(dt=new vr,w[tt]=dt),dt.getGripSpace()},this.getHand=function(tt){let dt=w[tt];return dt===void 0&&(dt=new vr,w[tt]=dt),dt.getHandSpace()};function D(tt){let dt=_.indexOf(tt.inputSource);if(dt===-1)return;let bt=w[dt];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,h||o),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let tt=0;tt<w.length;tt++){let dt=_[tt];dt!==null&&(_[tt]=null,w[tt].disconnect(dt))}A=null,R=null,x.reset(),t.setRenderTarget(m),l=null,d=null,f=null,s=null,v=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let dt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new qn(l.framebufferWidth,l.framebufferHeight,{format:Fn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let dt=null,bt=null,yt=null;g.depth&&(yt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=g.stencil?$s:Ws,bt=g.stencil?Js:ds);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new qn(d.textureWidth,d.textureHeight,{format:Fn,type:Si,depthTexture:new Zo(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(tt){for(let dt=0;dt<tt.removed.length;dt++){let bt=tt.removed[dt],yt=_.indexOf(bt);yt>=0&&(_[yt]=null,w[yt].disconnect(bt))}for(let dt=0;dt<tt.added.length;dt++){let bt=tt.added[dt],yt=_.indexOf(bt);if(yt===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=_.length){_.push(bt),yt=Nt;break}else if(_[Nt]===null){_[Nt]=bt,yt=Nt;break}if(yt===-1)break}let zt=w[yt];zt&&zt.connect(bt)}}let B=new C,K=new C;function q(tt,dt,bt){B.setFromMatrixPosition(dt.matrixWorld),K.setFromMatrixPosition(bt.matrixWorld);let yt=B.distanceTo(K),zt=dt.projectionMatrix.elements,Nt=bt.projectionMatrix.elements,Yt=zt[14]/(zt[10]-1),Kt=zt[14]/(zt[10]+1),gt=(zt[9]+1)/zt[5],St=(zt[9]-1)/zt[5],N=(zt[8]-1)/zt[0],Bt=(Nt[8]+1)/Nt[0],mt=Yt*N,Et=Yt*Bt,Ct=yt/(-N+Bt),Xt=Ct*-N;if(dt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Xt),tt.translateZ(Ct),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),zt[10]===-1)tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let Rt=Yt+Ct,F=Kt+Ct,E=mt-Xt,Y=Et+(yt-Xt),st=gt*Kt/F*Rt,X=St*Kt/F*Rt;tt.projectionMatrix.makePerspective(E,Y,st,X,Rt,F),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function lt(tt,dt){dt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(dt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let dt=tt.near,bt=tt.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),y.near=b.near=T.near=dt,y.far=b.far=T.far=bt,(A!==y.near||R!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,R=y.far),T.layers.mask=tt.layers.mask|2,b.layers.mask=tt.layers.mask|4,y.layers.mask=T.layers.mask|b.layers.mask;let yt=tt.parent,zt=y.cameras;lt(y,yt);for(let Nt=0;Nt<zt.length;Nt++)lt(zt[Nt],yt);zt.length===2?q(y,T,b):y.projectionMatrix.copy(T.projectionMatrix),$(tt,y,yt)};function $(tt,dt,bt){bt===null?tt.matrix.copy(dt.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(dt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Tr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&l===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let xt=null;function Pt(tt,dt){if(u=dt.getViewerPose(h||o),p=dt,u!==null){let bt=u.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let yt=!1;bt.length!==y.cameras.length&&(y.cameras.length=0,yt=!0);for(let Nt=0;Nt<bt.length;Nt++){let Yt=bt[Nt],Kt=null;if(l!==null)Kt=l.getViewport(Yt);else{let St=f.getViewSubImage(d,Yt);Kt=St.viewport,Nt===0&&(t.setRenderTargetTextures(v,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(v))}let gt=S[Nt];gt===void 0&&(gt=new cn,gt.layers.enable(Nt),gt.viewport=new Ee,S[Nt]=gt),gt.matrix.fromArray(Yt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Yt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Nt===0&&(y.matrix.copy(gt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),yt===!0&&y.cameras.push(gt)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Nt=f.getDepthInformation(bt[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,s.renderState)}}for(let bt=0;bt<w.length;bt++){let yt=_[bt],zt=w[bt];yt!==null&&zt!==void 0&&zt.update(yt,dt,h||o)}xt&&xt(tt,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}let nt=new yd;nt.setAnimationLoop(Pt),this.setAnimationLoop=function(tt){xt=tt},this.dispose=function(){}}},os=new Ln,Gx=new ae;function Hx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,_d(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&l(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,w):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,_=v.envMapRotation;w&&(g.envMap.value=w,os.copy(_),os.x*=-1,os.y*=-1,os.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(os)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let _=w.program;n.uniformBlockBinding(v,_)}function h(v,w){let _=s[v.id];_===void 0&&(p(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",g));let P=w.program;n.updateUBOMapping(v,P);let M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function u(v){let w=f();v.__bindingPointIndex=w;let _=i.createBuffer(),P=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],_=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,T=_.length;M<T;M++){let b=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,y=b.length;S<y;S++){let A=b[S];if(l(A,M,S,P)===!0){let R=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],L=0;for(let G=0;G<D.length;G++){let B=D[G],K=x(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,R+L,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,L),L+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(v,w,_,P){let M=v.value,T=w+"_"+_;if(P[T]===void 0)return typeof M=="number"||typeof M=="boolean"?P[T]=M:P[T]=M.clone(),!0;{let b=P[T];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return P[T]=M,!0}else if(b.equals(M)===!1)return b.copy(M),!0}return!1}function p(v){let w=v.uniforms,_=0,P=16;for(let T=0,b=w.length;T<b;T++){let S=Array.isArray(w[T])?w[T]:[w[T]];for(let y=0,A=S.length;y<A;y++){let R=S[y],D=Array.isArray(R.value)?R.value:[R.value];for(let L=0,G=D.length;L<G;L++){let B=D[L],K=x(B),q=_%P,lt=q%K.boundary,$=q+lt;_+=lt,$!==0&&P-$<K.storage&&(_+=P-$),R.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=K.storage}}}let M=_%P;return M>0&&(_+=P-M),v.__size=_,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function g(v){let w=v.target;w.removeEventListener("dispose",g);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var Ko=class{constructor(t={}){let{canvas:e=Zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,P=!1,M=0,T=0,b=null,S=-1,y=null,A=new Ee,R=new Ee,D=null,L=new Tt(0),G=0,B=e.width,K=e.height,q=1,lt=null,$=null,xt=new Ee(0,0,B,K),Pt=new Ee(0,0,B,K),nt=!1,tt=new Ar,dt=!1,bt=!1,yt=new ae,zt=new ae,Nt=new C,Yt=new Ee,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function St(){return b===null?q:1}let N=n;function Bt(I,H){return e.getContext(I,H)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",j,!1),N===null){let H="webgl2";if(N=Bt(H,I),N===null)throw Bt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let mt,Et,Ct,Xt,Rt,F,E,Y,st,X,O,it,ot,ft,vt,ct,Mt,_t,Dt,z,J,ht,ut,U;function rt(){mt=new o1(N),mt.init(),ht=new zx(N,mt),Et=new t1(N,mt,t,ht),Ct=new Ux(N,mt),Et.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),Xt=new l1(N),Rt=new bx,F=new Bx(N,mt,Ct,Rt,Et,ht,Xt),E=new n1(_),Y=new r1(_),st=new gm(N),ut=new Qg(N,st),X=new a1(N,st,Xt,ut),O=new u1(N,X,st,Xt),Dt=new h1(N,Et,F),ct=new e1(Rt),it=new Mx(_,E,Y,mt,Et,ut,ct),ot=new Hx(_,Rt),ft=new wx,vt=new Ix(mt),_t=new $g(_,E,Y,Ct,O,l,c),Mt=new Fx(_,O,Et),U=new Wx(N,Xt,Et,Ct),z=new jg(N,mt,Xt),J=new c1(N,mt,Xt),Xt.programs=it.programs,_.capabilities=Et,_.extensions=mt,_.properties=Rt,_.renderLists=ft,_.shadowMap=Mt,_.state=Ct,_.info=Xt}rt();let W=new Ml(_,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let I=mt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=mt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(B,K,!1))},this.getSize=function(I){return I.set(B,K)},this.setSize=function(I,H,Z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,K=H,e.width=Math.floor(I*q),e.height=Math.floor(H*q),Z===!0&&(e.style.width=I+"px",e.style.height=H+"px"),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(B*q,K*q).floor()},this.setDrawingBufferSize=function(I,H,Z){B=I,K=H,q=Z,e.width=Math.floor(I*Z),e.height=Math.floor(H*Z),this.setViewport(0,0,I,H)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(xt)},this.setViewport=function(I,H,Z,Q){I.isVector4?xt.set(I.x,I.y,I.z,I.w):xt.set(I,H,Z,Q),Ct.viewport(A.copy(xt).multiplyScalar(q).round())},this.getScissor=function(I){return I.copy(Pt)},this.setScissor=function(I,H,Z,Q){I.isVector4?Pt.set(I.x,I.y,I.z,I.w):Pt.set(I,H,Z,Q),Ct.scissor(R.copy(Pt).multiplyScalar(q).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(I){Ct.setScissorTest(nt=I)},this.setOpaqueSort=function(I){lt=I},this.setTransparentSort=function(I){$=I},this.getClearColor=function(I){return I.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(I=!0,H=!0,Z=!0){let Q=0;if(I){let V=!1;if(b!==null){let wt=b.texture.format;V=wt===Zl||wt===Yl||wt===ql}if(V){let wt=b.texture.type,Ft=wt===Si||wt===ds||wt===wr||wt===Js||wt===Wl||wt===Xl,Vt=_t.getClearColor(),qt=_t.getClearAlpha(),ne=Vt.r,te=Vt.g,Gt=Vt.b;Ft?(p[0]=ne,p[1]=te,p[2]=Gt,p[3]=qt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=ne,x[1]=te,x[2]=Gt,x[3]=qt,N.clearBufferiv(N.COLOR,0,x))}else Q|=N.COLOR_BUFFER_BIT}H&&(Q|=N.DEPTH_BUFFER_BIT),Z&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",j,!1),ft.dispose(),vt.dispose(),Rt.dispose(),E.dispose(),Y.dispose(),O.dispose(),ut.dispose(),U.dispose(),it.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ie),W.removeEventListener("sessionend",Ye),Ne.stop()};function et(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let I=Xt.autoReset,H=Mt.enabled,Z=Mt.autoUpdate,Q=Mt.needsUpdate,V=Mt.type;rt(),Xt.autoReset=I,Mt.enabled=H,Mt.autoUpdate=Z,Mt.needsUpdate=Q,Mt.type=V}function j(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function pt(I){let H=I.target;H.removeEventListener("dispose",pt),It(H)}function It(I){Ut(I),Rt.remove(I)}function Ut(I){let H=Rt.get(I).programs;H!==void 0&&(H.forEach(function(Z){it.releaseProgram(Z)}),I.isShaderMaterial&&it.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,Z,Q,V,wt){H===null&&(H=Kt);let Ft=V.isMesh&&V.matrixWorld.determinant()<0,Vt=we(I,H,Z,Q,V);Ct.setMaterial(Q,Ft);let qt=Z.index,ne=1;if(Q.wireframe===!0){if(qt=X.getWireframeAttribute(Z),qt===void 0)return;ne=2}let te=Z.drawRange,Gt=Z.attributes.position,Jt=te.start*ne,_e=(te.start+te.count)*ne;wt!==null&&(Jt=Math.max(Jt,wt.start*ne),_e=Math.min(_e,(wt.start+wt.count)*ne)),qt!==null?(Jt=Math.max(Jt,0),_e=Math.min(_e,qt.count)):Gt!=null&&(Jt=Math.max(Jt,0),_e=Math.min(_e,Gt.count));let ye=_e-Jt;if(ye<0||ye===1/0)return;ut.setup(V,Q,Vt,Z,qt);let ce,se=z;if(qt!==null&&(ce=st.get(qt),se=J,se.setIndex(ce)),V.isMesh)Q.wireframe===!0?(Ct.setLineWidth(Q.wireframeLinewidth*St()),se.setMode(N.LINES)):se.setMode(N.TRIANGLES);else if(V.isLine){let Wt=Q.linewidth;Wt===void 0&&(Wt=1),Ct.setLineWidth(Wt*St()),V.isLineSegments?se.setMode(N.LINES):V.isLineLoop?se.setMode(N.LINE_LOOP):se.setMode(N.LINE_STRIP)}else V.isPoints?se.setMode(N.POINTS):V.isSprite&&se.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)se.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))se.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Wt=V._multiDrawStarts,an=V._multiDrawCounts,ge=V._multiDrawCount,Qe=qt?st.get(qt).bytesPerElement:1,Ri=Rt.get(Q).currentProgram.getUniforms();for(let hn=0;hn<ge;hn++)Ri.setValue(N,"_gl_DrawID",hn),se.render(Wt[hn]/Qe,an[hn])}else if(V.isInstancedMesh)se.renderInstances(Jt,ye,V.count);else if(Z.isInstancedBufferGeometry){let Wt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,an=Math.min(Z.instanceCount,Wt);se.renderInstances(Jt,ye,an)}else se.render(Jt,ye)};function kt(I,H,Z){I.transparent===!0&&I.side===We&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,Lt(I,H,Z),I.side=ki,I.needsUpdate=!0,Lt(I,H,Z),I.side=We):Lt(I,H,Z)}this.compile=function(I,H,Z=null){Z===null&&(Z=I),m=vt.get(Z),m.init(H),w.push(m),Z.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),I!==Z&&I.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let Q=new Set;return I.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let wt=V.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){let Vt=wt[Ft];kt(Vt,Z,V),Q.add(Vt)}else kt(wt,Z,V),Q.add(wt)}),w.pop(),m=null,Q},this.compileAsync=function(I,H,Z=null){let Q=this.compile(I,H,Z);return new Promise(V=>{function wt(){if(Q.forEach(function(Ft){Rt.get(Ft).currentProgram.isReady()&&Q.delete(Ft)}),Q.size===0){V(I);return}setTimeout(wt,10)}mt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let $t=null;function oe(I){$t&&$t(I)}function Ie(){Ne.stop()}function Ye(){Ne.start()}let Ne=new yd;Ne.setAnimationLoop(oe),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(I){$t=I,W.setAnimationLoop(I),I===null?Ne.stop():Ne.start()},W.addEventListener("sessionstart",Ie),W.addEventListener("sessionend",Ye),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(H),H=W.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,H,b),m=vt.get(I,w.length),m.init(H),w.push(m),zt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),tt.setFromProjectionMatrix(zt),bt=this.localClippingEnabled,dt=ct.init(this.clippingPlanes,bt),g=ft.get(I,v.length),g.init(),v.push(g),W.enabled===!0&&W.isPresenting===!0){let wt=_.xr.getDepthSensingMesh();wt!==null&&nn(wt,H,-1/0,_.sortObjects)}nn(I,H,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(lt,$),gt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,gt&&_t.addToRenderList(g,I),this.info.render.frame++,dt===!0&&ct.beginShadows();let Z=m.state.shadowsArray;Mt.render(Z,I,H),dt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){let wt=H.cameras;if(V.length>0)for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++){let qt=wt[Ft];Ht(Q,V,I,qt)}gt&&_t.render(I);for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++){let qt=wt[Ft];at(g,I,qt,qt.viewport)}}else V.length>0&&Ht(Q,V,I,H),gt&&_t.render(I),at(g,I,H);b!==null&&(F.updateMultisampleRenderTarget(b),F.updateRenderTargetMipmap(b)),I.isScene===!0&&I.onAfterRender(_,I,H),ut.resetDefaultState(),S=-1,y=null,w.pop(),w.length>0?(m=w[w.length-1],dt===!0&&ct.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function nn(I,H,Z,Q){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||tt.intersectsSprite(I)){Q&&Yt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(zt);let Ft=O.update(I),Vt=I.material;Vt.visible&&g.push(I,Ft,Vt,Z,Yt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||tt.intersectsObject(I))){let Ft=O.update(I),Vt=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Yt.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Yt.copy(Ft.boundingSphere.center)),Yt.applyMatrix4(I.matrixWorld).applyMatrix4(zt)),Array.isArray(Vt)){let qt=Ft.groups;for(let ne=0,te=qt.length;ne<te;ne++){let Gt=qt[ne],Jt=Vt[Gt.materialIndex];Jt&&Jt.visible&&g.push(I,Ft,Jt,Z,Yt.z,Gt)}}else Vt.visible&&g.push(I,Ft,Vt,Z,Yt.z,null)}}let wt=I.children;for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++)nn(wt[Ft],H,Z,Q)}function at(I,H,Z,Q){let V=I.opaque,wt=I.transmissive,Ft=I.transparent;m.setupLightsView(Z),dt===!0&&ct.setGlobalState(_.clippingPlanes,Z),Q&&Ct.viewport(A.copy(Q)),V.length>0&&jt(V,H,Z),wt.length>0&&jt(wt,H,Z),Ft.length>0&&jt(Ft,H,Z),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Ht(I,H,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new qn(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Nr:Si,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let wt=m.state.transmissionRenderTarget[Q.id],Ft=Q.viewport||A;wt.setSize(Ft.z,Ft.w);let Vt=_.getRenderTarget();_.setRenderTarget(wt),_.getClearColor(L),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),gt&&_t.render(Z);let qt=_.toneMapping;_.toneMapping=zi;let ne=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),dt===!0&&ct.setGlobalState(_.clippingPlanes,Q),jt(I,Z,Q),F.updateMultisampleRenderTarget(wt),F.updateRenderTargetMipmap(wt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Gt=0,Jt=H.length;Gt<Jt;Gt++){let _e=H[Gt],ye=_e.object,ce=_e.geometry,se=_e.material,Wt=_e.group;if(se.side===We&&ye.layers.test(Q.layers)){let an=se.side;se.side=on,se.needsUpdate=!0,me(ye,Z,Q,ce,se,Wt),se.side=an,se.needsUpdate=!0,te=!0}}te===!0&&(F.updateMultisampleRenderTarget(wt),F.updateRenderTargetMipmap(wt))}_.setRenderTarget(Vt),_.setClearColor(L,G),ne!==void 0&&(Q.viewport=ne),_.toneMapping=qt}function jt(I,H,Z){let Q=H.isScene===!0?H.overrideMaterial:null;for(let V=0,wt=I.length;V<wt;V++){let Ft=I[V],Vt=Ft.object,qt=Ft.geometry,ne=Q===null?Ft.material:Q,te=Ft.group;Vt.layers.test(Z.layers)&&me(Vt,H,Z,qt,ne,te)}}function me(I,H,Z,Q,V,wt){I.onBeforeRender(_,H,Z,Q,V,wt),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),V.onBeforeRender(_,H,Z,Q,I,wt),V.transparent===!0&&V.side===We&&V.forceSinglePass===!1?(V.side=on,V.needsUpdate=!0,_.renderBufferDirect(Z,H,Q,V,I,wt),V.side=ki,V.needsUpdate=!0,_.renderBufferDirect(Z,H,Q,V,I,wt),V.side=We):_.renderBufferDirect(Z,H,Q,V,I,wt),I.onAfterRender(_,H,Z,Q,V,wt)}function Lt(I,H,Z){H.isScene!==!0&&(H=Kt);let Q=Rt.get(I),V=m.state.lights,wt=m.state.shadowsArray,Ft=V.state.version,Vt=it.getParameters(I,V.state,wt,H,Z),qt=it.getProgramCacheKey(Vt),ne=Q.programs;Q.environment=I.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(I.isMeshStandardMaterial?Y:E).get(I.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,ne===void 0&&(I.addEventListener("dispose",pt),ne=new Map,Q.programs=ne);let te=ne.get(qt);if(te!==void 0){if(Q.currentProgram===te&&Q.lightsStateVersion===Ft)return Zt(I,Vt),te}else Vt.uniforms=it.getUniforms(I),I.onBeforeCompile(Vt,_),te=it.acquireProgram(Vt,qt),ne.set(qt,te),Q.uniforms=Vt.uniforms;let Gt=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Gt.clippingPlanes=ct.uniform),Zt(I,Vt),Q.needsLights=Oe(I),Q.lightsStateVersion=Ft,Q.needsLights&&(Gt.ambientLightColor.value=V.state.ambient,Gt.lightProbe.value=V.state.probe,Gt.directionalLights.value=V.state.directional,Gt.directionalLightShadows.value=V.state.directionalShadow,Gt.spotLights.value=V.state.spot,Gt.spotLightShadows.value=V.state.spotShadow,Gt.rectAreaLights.value=V.state.rectArea,Gt.ltc_1.value=V.state.rectAreaLTC1,Gt.ltc_2.value=V.state.rectAreaLTC2,Gt.pointLights.value=V.state.point,Gt.pointLightShadows.value=V.state.pointShadow,Gt.hemisphereLights.value=V.state.hemi,Gt.directionalShadowMap.value=V.state.directionalShadowMap,Gt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Gt.spotShadowMap.value=V.state.spotShadowMap,Gt.spotLightMatrix.value=V.state.spotLightMatrix,Gt.spotLightMap.value=V.state.spotLightMap,Gt.pointShadowMap.value=V.state.pointShadowMap,Gt.pointShadowMatrix.value=V.state.pointShadowMatrix),Q.currentProgram=te,Q.uniformsList=null,te}function ee(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=qs.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function Zt(I,H){let Z=Rt.get(I);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function we(I,H,Z,Q,V){H.isScene!==!0&&(H=Kt),F.resetTextureUnits();let wt=H.fog,Ft=Q.isMeshStandardMaterial?H.environment:null,Vt=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:sr,qt=(Q.isMeshStandardMaterial?Y:E).get(Q.envMap||Ft),ne=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,te=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Gt=!!Z.morphAttributes.position,Jt=!!Z.morphAttributes.normal,_e=!!Z.morphAttributes.color,ye=zi;Q.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(ye=_.toneMapping);let ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,se=ce!==void 0?ce.length:0,Wt=Rt.get(Q),an=m.state.lights;if(dt===!0&&(bt===!0||I!==y)){let un=I===y&&Q.id===S;ct.setState(Q,I,un)}let ge=!1;Q.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==an.state.version||Wt.outputColorSpace!==Vt||V.isBatchedMesh&&Wt.batching===!1||!V.isBatchedMesh&&Wt.batching===!0||V.isBatchedMesh&&Wt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Wt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Wt.instancing===!1||!V.isInstancedMesh&&Wt.instancing===!0||V.isSkinnedMesh&&Wt.skinning===!1||!V.isSkinnedMesh&&Wt.skinning===!0||V.isInstancedMesh&&Wt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Wt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Wt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Wt.instancingMorph===!1&&V.morphTexture!==null||Wt.envMap!==qt||Q.fog===!0&&Wt.fog!==wt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ct.numPlanes||Wt.numIntersection!==ct.numIntersection)||Wt.vertexAlphas!==ne||Wt.vertexTangents!==te||Wt.morphTargets!==Gt||Wt.morphNormals!==Jt||Wt.morphColors!==_e||Wt.toneMapping!==ye||Wt.morphTargetsCount!==se)&&(ge=!0):(ge=!0,Wt.__version=Q.version);let Qe=Wt.currentProgram;ge===!0&&(Qe=Lt(Q,H,V));let Ri=!1,hn=!1,Be=!1,ue=Qe.getUniforms(),Ve=Wt.uniforms;if(Ct.useProgram(Qe.program)&&(Ri=!0,hn=!0,Be=!0),Q.id!==S&&(S=Q.id,hn=!0),Ri||y!==I){Ct.buffers.depth.getReversed()?(yt.copy(I.projectionMatrix),Jp(yt),$p(yt),ue.setValue(N,"projectionMatrix",yt)):ue.setValue(N,"projectionMatrix",I.projectionMatrix),ue.setValue(N,"viewMatrix",I.matrixWorldInverse);let Vn=ue.map.cameraPosition;Vn!==void 0&&Vn.setValue(N,Nt.setFromMatrixPosition(I.matrixWorld)),Et.logarithmicDepthBuffer&&ue.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ue.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,hn=!0,Be=!0)}if(V.isSkinnedMesh){ue.setOptional(N,V,"bindMatrix"),ue.setOptional(N,V,"bindMatrixInverse");let un=V.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),ue.setValue(N,"boneTexture",un.boneTexture,F))}V.isBatchedMesh&&(ue.setOptional(N,V,"batchingTexture"),ue.setValue(N,"batchingTexture",V._matricesTexture,F),ue.setOptional(N,V,"batchingIdTexture"),ue.setValue(N,"batchingIdTexture",V._indirectTexture,F),ue.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&ue.setValue(N,"batchingColorTexture",V._colorsTexture,F));let kn=Z.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Dt.update(V,Z,Qe),(hn||Wt.receiveShadow!==V.receiveShadow)&&(Wt.receiveShadow=V.receiveShadow,ue.setValue(N,"receiveShadow",V.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Ve.envMap.value=qt,Ve.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&(Ve.envMapIntensity.value=H.environmentIntensity),hn&&(ue.setValue(N,"toneMappingExposure",_.toneMappingExposure),Wt.needsLights&&ie(Ve,Be),wt&&Q.fog===!0&&ot.refreshFogUniforms(Ve,wt),ot.refreshMaterialUniforms(Ve,Q,q,K,m.state.transmissionRenderTarget[I.id]),qs.upload(N,ee(Wt),Ve,F)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(qs.upload(N,ee(Wt),Ve,F),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ue.setValue(N,"center",V.center),ue.setValue(N,"modelViewMatrix",V.modelViewMatrix),ue.setValue(N,"normalMatrix",V.normalMatrix),ue.setValue(N,"modelMatrix",V.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let un=Q.uniformsGroups;for(let Vn=0,Gn=un.length;Vn<Gn;Vn++){let zh=un[Vn];U.update(zh,Qe),U.bind(zh,Qe)}}return Qe}function ie(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function Oe(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(I,H,Z){Rt.get(I.texture).__webglTexture=H,Rt.get(I.depthTexture).__webglTexture=Z;let Q=Rt.get(I);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=Z===void 0,Q.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,H){let Z=Rt.get(I);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,Z=0){b=I,M=H,T=Z;let Q=!0,V=null,wt=!1,Ft=!1;if(I){let qt=Rt.get(I);if(qt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(qt.__webglFramebuffer===void 0)F.setupRenderTarget(I);else if(qt.__hasExternalTextures)F.rebindTextures(I,Rt.get(I.texture).__webglTexture,Rt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Gt=I.depthTexture;if(qt.__boundDepthTexture!==Gt){if(Gt!==null&&Rt.has(Gt)&&(I.width!==Gt.image.width||I.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(I)}}let ne=I.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ft=!0);let te=Rt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(te[H])?V=te[H][Z]:V=te[H],wt=!0):I.samples>0&&F.useMultisampledRTT(I)===!1?V=Rt.get(I).__webglMultisampledFramebuffer:Array.isArray(te)?V=te[Z]:V=te,A.copy(I.viewport),R.copy(I.scissor),D=I.scissorTest}else A.copy(xt).multiplyScalar(q).floor(),R.copy(Pt).multiplyScalar(q).floor(),D=nt;if(Ct.bindFramebuffer(N.FRAMEBUFFER,V)&&Q&&Ct.drawBuffers(I,V),Ct.viewport(A),Ct.scissor(R),Ct.setScissorTest(D),wt){let qt=Rt.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,qt.__webglTexture,Z)}else if(Ft){let qt=Rt.get(I.texture),ne=H||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,Z||0,ne)}S=-1},this.readRenderTargetPixels=function(I,H,Z,Q,V,wt,Ft){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt){Ct.bindFramebuffer(N.FRAMEBUFFER,Vt);try{let qt=I.texture,ne=qt.format,te=qt.type;if(!Et.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-Q&&Z>=0&&Z<=I.height-V&&N.readPixels(H,Z,Q,V,ht.convert(ne),ht.convert(te),wt)}finally{let qt=b!==null?Rt.get(b).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(I,H,Z,Q,V,wt,Ft){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt){let qt=I.texture,ne=qt.format,te=qt.type;if(!Et.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=I.width-Q&&Z>=0&&Z<=I.height-V){Ct.bindFramebuffer(N.FRAMEBUFFER,Vt);let Gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.bufferData(N.PIXEL_PACK_BUFFER,wt.byteLength,N.STREAM_READ),N.readPixels(H,Z,Q,V,ht.convert(ne),ht.convert(te),0);let Jt=b!==null?Rt.get(b).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Jt);let _e=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kp(N,_e,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,wt),N.deleteBuffer(Gt),N.deleteSync(_e),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,H=null,Z=0){I.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,I=arguments[1]);let Q=Math.pow(2,-Z),V=Math.floor(I.image.width*Q),wt=Math.floor(I.image.height*Q),Ft=H!==null?H.x:0,Vt=H!==null?H.y:0;F.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Ft,Vt,V,wt),Ct.unbindTexture()},this.copyTextureToTexture=function(I,H,Z=null,Q=null,V=0){I.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,I=arguments[1],H=arguments[2],V=arguments[3]||0,Z=null);let wt,Ft,Vt,qt,ne,te,Gt,Jt,_e,ye=I.isCompressedTexture?I.mipmaps[V]:I.image;Z!==null?(wt=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,Vt=Z.isBox3?Z.max.z-Z.min.z:1,qt=Z.min.x,ne=Z.min.y,te=Z.isBox3?Z.min.z:0):(wt=ye.width,Ft=ye.height,Vt=ye.depth||1,qt=0,ne=0,te=0),Q!==null?(Gt=Q.x,Jt=Q.y,_e=Q.z):(Gt=0,Jt=0,_e=0);let ce=ht.convert(H.format),se=ht.convert(H.type),Wt;H.isData3DTexture?(F.setTexture3D(H,0),Wt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(F.setTexture2DArray(H,0),Wt=N.TEXTURE_2D_ARRAY):(F.setTexture2D(H,0),Wt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let an=N.getParameter(N.UNPACK_ROW_LENGTH),ge=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qe=N.getParameter(N.UNPACK_SKIP_PIXELS),Ri=N.getParameter(N.UNPACK_SKIP_ROWS),hn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ye.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ne),N.pixelStorei(N.UNPACK_SKIP_IMAGES,te);let Be=I.isDataArrayTexture||I.isData3DTexture,ue=H.isDataArrayTexture||H.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Ve=Rt.get(I),kn=Rt.get(H),un=Rt.get(Ve.__renderTarget),Vn=Rt.get(kn.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Gn=0;Gn<Vt;Gn++)Be&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(I).__webglTexture,V,te+Gn),I.isDepthTexture?(ue&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(H).__webglTexture,V,_e+Gn),N.blitFramebuffer(qt,ne,wt,Ft,Gt,Jt,wt,Ft,N.DEPTH_BUFFER_BIT,N.NEAREST)):ue?N.copyTexSubImage3D(Wt,V,Gt,Jt,_e+Gn,qt,ne,wt,Ft):N.copyTexSubImage2D(Wt,V,Gt,Jt,_e+Gn,qt,ne,wt,Ft);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ue?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(Wt,V,Gt,Jt,_e,wt,Ft,Vt,ce,se,ye.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Wt,V,Gt,Jt,_e,wt,Ft,Vt,ce,ye.data):N.texSubImage3D(Wt,V,Gt,Jt,_e,wt,Ft,Vt,ce,se,ye):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,V,Gt,Jt,wt,Ft,ce,se,ye.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,V,Gt,Jt,ye.width,ye.height,ce,ye.data):N.texSubImage2D(N.TEXTURE_2D,V,Gt,Jt,wt,Ft,ce,se,ye);N.pixelStorei(N.UNPACK_ROW_LENGTH,an),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ge),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ri),N.pixelStorei(N.UNPACK_SKIP_IMAGES,hn),V===0&&H.generateMipmaps&&N.generateMipmap(Wt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(I,H,Z=null,Q=null,V=0){return I.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,Q=arguments[1]||null,I=arguments[2],H=arguments[3],V=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,H,Z,Q,V)},this.initRenderTarget=function(I){Rt.get(I).__webglFramebuffer===void 0&&F.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?F.setTextureCube(I,0):I.isData3DTexture?F.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?F.setTexture2DArray(I,0):F.setTexture2D(I,0),Ct.unbindTexture()},this.resetState=function(){M=0,T=0,b=null,Ct.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var js=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gu=new C,Hu=new Ee,Wu=new Ee,Xx=new C,Xu=new ae,To=new C,pc=new fs,qu=new ae,mc=new ko,tr=class extends De{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(s),t.ray.intersectsSphere(pc)!==!1&&(qu.copy(s).invert(),mc.copy(t.ray).applyMatrix4(qu),!(this.boundingBox!==null&&mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ee,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Hu.fromBufferAttribute(s.attributes.skinIndex,t),Wu.fromBufferAttribute(s.attributes.skinWeight,t),Gu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Wu.getComponent(r);if(o!==0){let a=Hu.getComponent(r);Xu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Xx.copy(Gu).applyMatrix4(Xu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Er=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},bl=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,c,h=Cn,u=Cn,f,d){super(null,o,a,c,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yu=new ae,qx=new ae,Jo=class i{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ae;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:qx;Yu.multiplyMatrices(a,e[r]),Yu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new bl(e,t,t,Fn,ii);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Er),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var wi=class extends Mn{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,l=(o-u)/d;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new At:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new ae;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(rn(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(rn(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,l=h-this.aY;c=d*u-l*f+this.aX,h=d*f+l*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends Cr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,f){let d=(o-r)/h-(a-r)/(h+u)+(a-o)/u,l=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,l*=u,s(o,a,d,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ao=new C,gc=new Ql,xc=new Ql,_c=new Ql,bn=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(Ao.subVectors(s[0],s[1]).add(s[0]),h=Ao);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),x=Math.pow(f.distanceToSquared(d),l),g=Math.pow(d.distanceToSquared(u),l);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),gc.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,x,g),xc.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,x,g),_c.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),xc.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),_c.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return n.set(gc.calc(c),xc.calc(c),_c.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Yx(i,t){let e=1-i;return e*e*t}function Zx(i,t){return 2*(1-i)*i*t}function Kx(i,t){return i*i*t}function Mr(i,t,e,n){return Yx(i,t)+Zx(i,e)+Kx(i,n)}function Jx(i,t){let e=1-i;return e*e*e*t}function $x(i,t){let e=1-i;return 3*e*e*i*t}function Qx(i,t){return 3*(1-i)*i*i*t}function jx(i,t){return i*i*i*t}function br(i,t,e,n,s){return Jx(i,t)+$x(i,e)+Qx(i,n)+jx(i,s)}var $o=class extends Un{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends Un{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends Un{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends Un{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Un{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},er=class extends Un{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y),Mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,c.x,h.x,u.x,f.x),Zu(a,c.y,h.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},ea=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:bn,CubicBezierCurve:$o,CubicBezierCurve3:wl,EllipseCurve:Cr,LineCurve:Qo,LineCurve3:Tl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:er,SplineCurve:ta}),Al=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ea[s.type]().fromJSON(s))}return this}},na=class extends Al{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qo(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jo(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new $o(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new Cr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ri=class i extends Se{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=rn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/e,f=new C,d=new At,l=new C,p=new C,x=new C,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,x.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,p.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),c.push(l.x,l.y,l.z),x.copy(p)}for(let v=0;v<=e;v++){let w=n+v*u*s,_=Math.sin(w),P=Math.cos(w);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*_,f.y=t[M].y,f.z=t[M].x*P,o.push(f.x,f.y,f.z),d.x=v/e,d.y=M/(t.length-1),a.push(d.x,d.y);let T=c[3*M+0]*_,b=c[3*M+1],S=c[3*M+0]*P;h.push(T,b,S)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let _=w+v*t.length,P=_,M=_+t.length,T=_+t.length+1,b=_+1;r.push(P,M,b),r.push(T,b,M)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var oi=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new C,u=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let l=n+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ln=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],l=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(l,2));function v(){let _=new C,P=new C,M=0,T=(e-t)/n;for(let b=0;b<=r;b++){let S=[],y=b/r,A=y*(e-t)+t;for(let R=0;R<=s;R++){let D=R/s,L=D*c+a,G=Math.sin(L),B=Math.cos(L);P.x=A*G,P.y=-y*n+g,P.z=A*B,f.push(P.x,P.y,P.z),_.set(G,T,B).normalize(),d.push(_.x,_.y,_.z),l.push(D,1-y),S.push(p++)}x.push(S)}for(let b=0;b<s;b++)for(let S=0;S<r;S++){let y=x[S][b],A=x[S+1][b],R=x[S+1][b+1],D=x[S][b+1];(t>0||S!==0)&&(u.push(y,A,D),M+=3),(e>0||S!==r-1)&&(u.push(A,R,D),M+=3)}h.addGroup(m,M,0),m+=M}function w(_){let P=p,M=new At,T=new C,b=0,S=_===!0?t:e,y=_===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,g*y,0),d.push(0,y,0),l.push(.5,.5),p++;let A=p;for(let R=0;R<=s;R++){let L=R/s*c+a,G=Math.cos(L),B=Math.sin(L);T.x=S*B,T.y=g*y,T.z=S*G,f.push(T.x,T.y,T.z),d.push(0,y,0),M.x=G*.5+.5,M.y=B*.5*y+.5,l.push(M.x,M.y),p++}for(let R=0;R<s;R++){let D=P+R,L=A+R;_===!0?u.push(L,L+1,D):u.push(L+1,L,D),b+=3}h.addGroup(m,b,_===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ai=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ia=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new C,_=new C,P=new C;for(let M=0;M<e.length;M+=3)l(e[M+0],w),l(e[M+1],_),l(e[M+2],P),c(w,_,P,v)}function c(v,w,_,P){let M=P+1,T=[];for(let b=0;b<=M;b++){T[b]=[];let S=v.clone().lerp(_,b/M),y=w.clone().lerp(_,b/M),A=M-b;for(let R=0;R<=A;R++)R===0&&b===M?T[b][R]=S:T[b][R]=S.clone().lerp(y,R/A)}for(let b=0;b<M;b++)for(let S=0;S<2*(M-b)-1;S++){let y=Math.floor(S/2);S%2===0?(d(T[b][y+1]),d(T[b+1][y]),d(T[b][y])):(d(T[b][y+1]),d(T[b+1][y+1]),d(T[b+1][y]))}}function h(v){let w=new C;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(v),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function u(){let v=new C;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let _=g(v)/2/Math.PI+.5,P=m(v)/Math.PI+.5;o.push(_,1-P)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let w=o[v+0],_=o[v+2],P=o[v+4],M=Math.max(w,_,P),T=Math.min(w,_,P);M>.9&&T<.1&&(w<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function l(v,w){let _=v*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function p(){let v=new C,w=new C,_=new C,P=new C,M=new At,T=new At,b=new At;for(let S=0,y=0;S<r.length;S+=9,y+=6){v.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),b.set(o[y+4],o[y+5]),P.copy(v).add(w).add(_).divideScalar(3);let A=g(P);x(M,y+0,v,A),x(T,y+2,w,A),x(b,y+4,_,A)}}function x(v,w,_,P){P<0&&v.x===1&&(o[w]=v.x-1),_.x===0&&_.z===0&&(o[w]=P/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var yn=class extends na{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new na().fromJSON(s))}return this}},t_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,u,f,d,l;if(n&&(r=r_(i,t,r,e)),i.length>80*e){a=h=i[0],c=u=i[1];for(let p=e;p<s;p+=e)f=i[p],d=i[p+1],f<a&&(a=f),d<c&&(c=d),f>h&&(h=f),d>u&&(u=d);l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Rr(r,o,e,a,c,l,0),o}};function wd(i,t,e,n,s){let r,o;if(s===g_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ku(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ku(r,i[r],i[r+1],o);return o&&da(o,o.next)&&(Pr(o),o=o.next),o}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(da(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&h_(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?n_(i,n,s,r):e_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Pr(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=i_(ps(i),t,e),Rr(i,t,e,n,s,r,2)):o===2&&s_(i,t,e,n,s,r):Rr(ps(i),t,e,n,s,r,1);break}}}function e_(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<h?a:h:c<h?c:h,d=s>r?s>o?s:o:r>o?r:o,l=a>c?a>h?a:h:c>h?c:h,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=l&&Gs(s,a,r,c,o,h,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,u=s.y,f=r.y,d=o.y,l=a<c?a<h?a:h:c<h?c:h,p=u<f?u<d?u:d:f<d?f:d,x=a>c?a>h?a:h:c>h?c:h,g=u>f?u>d?u:d:f>d?f:d,m=El(l,p,t,e,n),v=El(x,g,t,e,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=m&&_&&_.z<=v;){if(w.x>=l&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Gs(a,u,c,f,h,d,w.x,w.y)&&Ge(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gs(a,u,c,f,h,d,_.x,_.y)&&Ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=m;){if(w.x>=l&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Gs(a,u,c,f,h,d,w.x,w.y)&&Ge(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=v;){if(_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gs(a,u,c,f,h,d,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function i_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!da(s,r)&&Td(s,n,n.next,r)&&Ir(s,r)&&Ir(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Pr(n),Pr(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function s_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&f_(o,a)){let c=Ad(o,a);o=ps(o,o.next),c=ps(c,c.next),Rr(o,t,e,n,s,r,0),Rr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function r_(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=wd(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(d_(h));for(s.sort(o_),r=0;r<s.length;r++)e=a_(s[r],e);return e}function o_(i,t){return i.x-t.x}function a_(i,t){let e=c_(i,t);if(!e)return t;let n=Ad(e,i);return ps(n,n.next),ps(e,e.next)}function c_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gs(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Ir(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&l_(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function l_(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function h_(i,t,e,n){let s=i;do s.z===0&&(s.z=El(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,u_(s)}function u_(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function El(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function d_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function f_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!p_(i,t)&&(Ir(i,t)&&Ir(t,i)&&m_(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||da(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function da(i,t){return i.x===t.x&&i.y===t.y}function Td(i,t,e,n){let s=Co(Ge(i,t,e)),r=Co(Ge(i,t,n)),o=Co(Ge(e,n,i)),a=Co(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Eo(i,e,t)||r===0&&Eo(i,n,t)||o===0&&Eo(e,i,n)||a===0&&Eo(e,t,n))}function Eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Co(i){return i>0?1:i<0?-1:0}function p_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ir(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function m_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ad(i,t){let e=new Cl(i.i,i.x,i.y),n=new Cl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ku(i,t,e,n){let s=new Cl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function g_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ju(t),$u(n,t);let o=t.length;e.forEach(Ju);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,$u(n,e[c]);let a=t_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ms=class i extends Se{constructor(t=new yn([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:x_,w,_=!1,P,M,T,b;m&&(w=m.getSpacedPoints(u),_=!0,d=!1,P=m.computeFrenetFrames(u,!1),M=new C,T=new C,b=new C),d||(g=0,l=0,p=0,x=0);let S=a.extractPoints(h),y=S.shape,A=S.holes;if(!Oi.isClockWise(y)){y=y.reverse();for(let gt=0,St=A.length;gt<St;gt++){let N=A[gt];Oi.isClockWise(N)&&(A[gt]=N.reverse())}}let D=Oi.triangulateShape(y,A),L=y;for(let gt=0,St=A.length;gt<St;gt++){let N=A[gt];y=y.concat(N)}function G(gt,St,N){return St||console.error("THREE.ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(St,N)}let B=y.length,K=D.length;function q(gt,St,N){let Bt,mt,Et,Ct=gt.x-St.x,Xt=gt.y-St.y,Rt=N.x-gt.x,F=N.y-gt.y,E=Ct*Ct+Xt*Xt,Y=Ct*F-Xt*Rt;if(Math.abs(Y)>Number.EPSILON){let st=Math.sqrt(E),X=Math.sqrt(Rt*Rt+F*F),O=St.x-Xt/st,it=St.y+Ct/st,ot=N.x-F/X,ft=N.y+Rt/X,vt=((ot-O)*F-(ft-it)*Rt)/(Ct*F-Xt*Rt);Bt=O+Ct*vt-gt.x,mt=it+Xt*vt-gt.y;let ct=Bt*Bt+mt*mt;if(ct<=2)return new At(Bt,mt);Et=Math.sqrt(ct/2)}else{let st=!1;Ct>Number.EPSILON?Rt>Number.EPSILON&&(st=!0):Ct<-Number.EPSILON?Rt<-Number.EPSILON&&(st=!0):Math.sign(Xt)===Math.sign(F)&&(st=!0),st?(Bt=-Xt,mt=Ct,Et=Math.sqrt(E)):(Bt=Ct,mt=Xt,Et=Math.sqrt(E/2))}return new At(Bt/Et,mt/Et)}let lt=[];for(let gt=0,St=L.length,N=St-1,Bt=gt+1;gt<St;gt++,N++,Bt++)N===St&&(N=0),Bt===St&&(Bt=0),lt[gt]=q(L[gt],L[N],L[Bt]);let $=[],xt,Pt=lt.concat();for(let gt=0,St=A.length;gt<St;gt++){let N=A[gt];xt=[];for(let Bt=0,mt=N.length,Et=mt-1,Ct=Bt+1;Bt<mt;Bt++,Et++,Ct++)Et===mt&&(Et=0),Ct===mt&&(Ct=0),xt[Bt]=q(N[Bt],N[Et],N[Ct]);$.push(xt),Pt=Pt.concat(xt)}for(let gt=0;gt<g;gt++){let St=gt/g,N=l*Math.cos(St*Math.PI/2),Bt=p*Math.sin(St*Math.PI/2)+x;for(let mt=0,Et=L.length;mt<Et;mt++){let Ct=G(L[mt],lt[mt],Bt);yt(Ct.x,Ct.y,-N)}for(let mt=0,Et=A.length;mt<Et;mt++){let Ct=A[mt];xt=$[mt];for(let Xt=0,Rt=Ct.length;Xt<Rt;Xt++){let F=G(Ct[Xt],xt[Xt],Bt);yt(F.x,F.y,-N)}}}let nt=p+x;for(let gt=0;gt<B;gt++){let St=d?G(y[gt],Pt[gt],nt):y[gt];_?(T.copy(P.normals[0]).multiplyScalar(St.x),M.copy(P.binormals[0]).multiplyScalar(St.y),b.copy(w[0]).add(T).add(M),yt(b.x,b.y,b.z)):yt(St.x,St.y,0)}for(let gt=1;gt<=u;gt++)for(let St=0;St<B;St++){let N=d?G(y[St],Pt[St],nt):y[St];_?(T.copy(P.normals[gt]).multiplyScalar(N.x),M.copy(P.binormals[gt]).multiplyScalar(N.y),b.copy(w[gt]).add(T).add(M),yt(b.x,b.y,b.z)):yt(N.x,N.y,f/u*gt)}for(let gt=g-1;gt>=0;gt--){let St=gt/g,N=l*Math.cos(St*Math.PI/2),Bt=p*Math.sin(St*Math.PI/2)+x;for(let mt=0,Et=L.length;mt<Et;mt++){let Ct=G(L[mt],lt[mt],Bt);yt(Ct.x,Ct.y,f+N)}for(let mt=0,Et=A.length;mt<Et;mt++){let Ct=A[mt];xt=$[mt];for(let Xt=0,Rt=Ct.length;Xt<Rt;Xt++){let F=G(Ct[Xt],xt[Xt],Bt);_?yt(F.x,F.y+w[u-1].y,w[u-1].x+N):yt(F.x,F.y,f+N)}}}tt(),dt();function tt(){let gt=s.length/3;if(d){let St=0,N=B*St;for(let Bt=0;Bt<K;Bt++){let mt=D[Bt];zt(mt[2]+N,mt[1]+N,mt[0]+N)}St=u+g*2,N=B*St;for(let Bt=0;Bt<K;Bt++){let mt=D[Bt];zt(mt[0]+N,mt[1]+N,mt[2]+N)}}else{for(let St=0;St<K;St++){let N=D[St];zt(N[2],N[1],N[0])}for(let St=0;St<K;St++){let N=D[St];zt(N[0]+B*u,N[1]+B*u,N[2]+B*u)}}n.addGroup(gt,s.length/3-gt,0)}function dt(){let gt=s.length/3,St=0;bt(L,St),St+=L.length;for(let N=0,Bt=A.length;N<Bt;N++){let mt=A[N];bt(mt,St),St+=mt.length}n.addGroup(gt,s.length/3-gt,1)}function bt(gt,St){let N=gt.length;for(;--N>=0;){let Bt=N,mt=N-1;mt<0&&(mt=gt.length-1);for(let Et=0,Ct=u+g*2;Et<Ct;Et++){let Xt=B*Et,Rt=B*(Et+1),F=St+Bt+Xt,E=St+mt+Xt,Y=St+mt+Rt,st=St+Bt+Rt;Nt(F,E,Y,st)}}}function yt(gt,St,N){c.push(gt),c.push(St),c.push(N)}function zt(gt,St,N){Yt(gt),Yt(St),Yt(N);let Bt=s.length/3,mt=v.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);Kt(mt[0]),Kt(mt[1]),Kt(mt[2])}function Nt(gt,St,N,Bt){Yt(gt),Yt(St),Yt(Bt),Yt(St),Yt(N),Yt(Bt);let mt=s.length/3,Et=v.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);Kt(Et[0]),Kt(Et[1]),Kt(Et[3]),Kt(Et[1]),Kt(Et[2]),Kt(Et[3])}function Yt(gt){s.push(c[gt*3+0]),s.push(c[gt*3+1]),s.push(c[gt*3+2])}function Kt(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return __(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ea[s.type]().fromJSON(s)),new i(n,t.options)}},x_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new At(r,o),new At(a,c),new At(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],l=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new At(o,1-c),new At(h,1-f),new At(d,1-p),new At(x,1-m)]:[new At(a,1-c),new At(u,1-f),new At(l,1-p),new At(g,1-m)]}};function __(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Dr=class i extends ia{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sa=class i extends ia{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var nr=class i extends Se{constructor(t=new yn([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function h(u){let f=s.length/3,d=u.extractPoints(e),l=d.shape,p=d.holes;Oi.isClockWise(l)===!1&&(l=l.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Oi.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Oi.triangulateShape(l,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];l=l.concat(v)}for(let g=0,m=l.length;g<m;g++){let v=l[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],w=v[0]+f,_=v[1]+f,P=v[2]+f;n.push(w,_,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return y_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function y_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var He=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new C,d=new C,l=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],w=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let M=P/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+w*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(M+_,1-w),v.push(h++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let w=u[m][v+1],_=u[m][v],P=u[m+1][v],M=u[m+1][v+1];(m!==0||o>0)&&l.push(w,_,M),(m!==n-1||c<Math.PI)&&l.push(_,P,M)}this.setIndex(l),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],u=new C,f=new C,d=new C;for(let l=0;l<=n;l++)for(let p=0;p<=s;p++){let x=p/s*r,g=l/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),h.push(p/s),h.push(l/n)}for(let l=1;l<=n;l++)for(let p=1;p<=s;p++){let x=(s+1)*l+p-1,g=(s+1)*(l-1)+p-1,m=(s+1)*(l-1)+p,v=(s+1)*l+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ci=class i extends Se{constructor(t=new er(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,h=new At,u=new C,f=[],d=[],l=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(l,2));function x(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),v(),m()}function g(w){u=t.getPointAt(w/e,u);let _=o.normals[w],P=o.binormals[w];for(let M=0;M<=s;M++){let T=M/s*Math.PI*2,b=Math.sin(T),S=-Math.cos(T);c.x=S*_.x+b*P.x,c.y=S*_.y+b*P.y,c.z=S*_.z+b*P.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let _=1;_<=s;_++){let P=(s+1)*(w-1)+(_-1),M=(s+1)*w+(_-1),T=(s+1)*w+_,b=(s+1)*(w-1)+_;p.push(P,M,b),p.push(M,T,b)}}function v(){for(let w=0;w<=e;w++)for(let _=0;_<=s;_++)h.x=w/e,h.y=_/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wi=class extends Hi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fr=class extends Hi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Tt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function Ro(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function v_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rl=class extends ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=t,a=2*e-n;break;case Yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qh:o=t,c=2*n-e;break;case Yh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,l=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-l)*g+(1.5+l)*x+.5*p,_=l*g-l*x;for(let P=0;P!==a;++P)r[P]=m*o[u+P]+v*o[h+P]+w*o[c+P]+_*o[f+P];return r}},Il=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*f+o[c+d]*u;return r}},Pl=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&v_(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,l=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let l=0;l!==n;++l)e[d+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=rl;var gs=class extends Zn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Uo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Zn{};Dl.prototype.ValueTypeName="color";var Fl=class extends Zn{};Fl.prototype.ValueTypeName="number";var Ll=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)be.slerpFlat(r,0,o,h-a,o,h,c);return r}},ra=class extends Zn{InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Zn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Uo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Zn{};Ul.prototype.ValueTypeName="vector";var Nl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(u))return p}return null}}},M_=new Nl,Bl=class{constructor(t){this.manager=t!==void 0?t:M_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oa=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yc=new ae,Qu=new C,ju=new C,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var td=new ae,mr=new C,vc=new C,zl=class extends aa{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(mr),vc.copy(n.position),vc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vc),n.updateMatrixWorld(),s.makeTranslation(-mr.x,-mr.y,-mr.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}},ca=class extends Lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ol=class extends aa{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Ol}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jl="\\[\\]\\.:\\/",b_=new RegExp("["+jl+"]","g"),th="[^"+jl+"]",S_="[^"+jl.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",th),T_=/(WCOD+)?/.source.replace("WCOD",S_),A_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),E_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),C_=new RegExp("^"+w_+T_+A_+E_+"$"),R_=["material","materials","bones","map"],kl=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(b_,"")}static parseTrackName(t){let e=C_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=kl;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qi=Math.PI/180,Le=(i,t,e)=>Math.min(e,Math.max(t,i)),li=i=>Math.min(1,Math.max(0,i)),pe=(i,t,e)=>i+(t-i)*e,Br=i=>i*i*(3-2*i),Yi=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},Kn=(i,t)=>1-Math.exp(-i*t);function _s(i,t,e,n=1,s=128){let r=document.createElement("canvas");r.width=Math.max(2,Math.round(i*s)),r.height=Math.max(2,Math.round(t*s));let o=r.getContext("2d");o.scale(s,s),e(o,i,t);let a=new wi(r);return a.colorSpace=Ze,a.wrapS=a.wrapT=Sr,a.anisotropy=n,a.userData.size=[i,t],a}function fa(i,t){if(!i)return null;let e=new Image;return e.onload=()=>{try{t(e)}catch{}},e.onerror=()=>{},e.decoding="async",e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),e}var fe=(i,t=.9,e)=>new Wi(Object.assign({color:i,roughness:t},e));function Te(i,t,e,n=0,s=0,r=0,o=!0){let a=new De(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var en=(i,t,e,n,s,r,o,a,c)=>Te(i,new Yn(e,n,s),t,r,o,a,c);function Ti(i,t){i&&(i.traverse(e=>{e.geometry&&e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:e.material?[e.material]:[])n.map&&!(t&&t.has(n.map))&&n.map.dispose(),n.dispose()}),i.removeFromParent())}function eh(i,t=6){let e=/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(i||"");if(!e)return null;let n=parseFloat(e[3]),s=parseFloat(e[4]);if(!(n>0&&s>0))return null;let r=i.replace(/<svg\b/,o=>o+` width="${Math.round(n*t)}" height="${Math.round(s*t)}"`);return r.indexOf("xmlns=")<0&&(r=r.replace(/<svg\b/,o=>o+' xmlns="http://www.w3.org/2000/svg"')),[r,n,s]}function Ed(i,t,e,n){let s=eh(i);if(!s)return null;let r=t*s[1]/s[2],o=new Wi({color:"#ffffff",roughness:1,alphaTest:.5,side:We}),a=new De(new si(r,t),o);return a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,fa(s[0],c=>{if(!a.parent)return;let h=document.createElement("canvas");h.width=Math.round(s[1]*6),h.height=Math.round(s[2]*6),h.getContext("2d").drawImage(c,0,0,h.width,h.height);let u=new wi(h);u.colorSpace=Ze,u.anisotropy=e,o.map=u,o.needsUpdate=!0,a.visible=!0,n()}),a.userData.w=r,a}var Dd=(i,t=.45)=>{let e=new yn;for(let n=0;n<10;n++){let s=n*Math.PI/5+Math.PI/2,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},Fd=[[0,-17],[3.2,-9.6],[9.6,-13],[7.8,-5.4],[15.4,-4.8],[10,.4],[14.6,4.8],[6.6,4.6],[5.8,13],[0,7.6],[-5.8,13],[-6.6,4.6],[-14.6,4.8],[-10,.4],[-15.4,-4.8],[-7.8,-5.4],[-9.6,-13],[-3.2,-9.6]];function I_(i){if(i==="ball")return new He(.075,14,10).translate(0,-.085,0);let t=new yn;if(i==="flag")t.moveTo(-.1,0),t.lineTo(.1,0),t.lineTo(0,-.2),t.closePath();else if(i==="heart")t.moveTo(0,-.2),t.bezierCurveTo(-.15,-.11,-.16,-.03,-.12,0),t.bezierCurveTo(-.08,.03,-.02,.02,0,-.03),t.bezierCurveTo(.02,.02,.08,.03,.12,0),t.bezierCurveTo(.16,-.03,.15,-.11,0,-.2);else{if(i==="star")return new nr(Dd(.1)).translate(0,-.1,0);if(i==="flower")return new oi(.085,20).translate(0,-.09,0);if(i==="leaf")Fd.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*.0075,-n*.0075-.13)),t.closePath();else return null}return new nr(t)}var P_=1.134/80,D_={tsuyu:.42/80,summer:.42/40};function $e(){let i=[],t=[],e=[],n=new Tt,s=new ae,r=new ae,o=new he,a=new C,c=new be,h=new Ln(0,0,0,"YXZ"),u=new C,f=new C,d=new ae,l=[],p=m=>{m&&m.isQuaternion?c.copy(m):(h.set(m?m[0]:0,m?m[1]:0,m?m[2]:0),c.setFromEuler(h))},x=m=>{Array.isArray(m)?u.set(m[0],m[1],m[2]):u.setScalar(m??1)},g={add(m,v,w=0,_=0,P=0,M,T){let b=m.index?m.toNonIndexed():m;p(M),x(T),s.compose(f.set(w,_,P),c,u).premultiply(d),o.getNormalMatrix(s);let S=b.attributes.position,y=b.attributes.normal,A=typeof v=="function";A||n.set(v);for(let R=0;R<S.count;R++)a.fromBufferAttribute(S,R),A&&v(a,n),a.applyMatrix4(s),i.push(a.x,a.y,a.z),a.fromBufferAttribute(y,R).applyMatrix3(o).normalize(),t.push(a.x,a.y,a.z),e.push(n.r,n.g,n.b);return b!==m&&b.dispose(),m.dispose(),g},group(m,v,w,_,P,M){return l.push(d.clone()),p(_),x(P),d.multiply(r.compose(f.set(m,v,w),c,u)),M(),d.copy(l.pop()),g},count:()=>i.length/9,mesh(m=.85,v,w=!0){let _=new Se;_.setAttribute("position",new Qt(i,3)),_.setAttribute("normal",new Qt(t,3)),_.setAttribute("color",new Qt(e,3));let P=new De(_,fe("#ffffff",m,Object.assign({vertexColors:!0},v)));return P.castShadow=w,P.receiveShadow=!0,P}};return g}var ve=(i=1,t=14,e=10)=>new He(i,t,e),vn=(i,t,e,n=16,s=!1)=>new ln(i,t,e,n,1,s),mn=(i,t,e)=>new Yn(i,t,e),ys=i=>new C(i[0],i[1],i[2]||0),F_=(i,t,e=14,n=6)=>new ci(new bn(i.map(ys)),e,t,n,!1);function Bn(i,t,e,n,s,r){i.add(F_(t,e,s,r),n);let o=t[0],a=t[t.length-1];i.add(ve(e,8,6),n,o[0],o[1],o[2]||0),i.add(ve(e,8,6),n,a[0],a[1],a[2]||0)}function zr(i,t,e,n,s){let r=[[-i/2,s,-t/2],[i/2,s,-t/2],[i/2,s,t/2],[-i/2,s,t/2]],o=[[-e/2,0,-n/2],[e/2,0,-n/2],[e/2,0,n/2],[-e/2,0,n/2]],a=[[r[3],r[2],r[1],r[0]],[o[0],o[1],o[2],o[3]],[o[3],o[2],r[2],r[3]],[o[1],o[0],r[0],r[1]],[o[2],o[1],r[1],r[2]],[o[0],o[3],r[3],r[0]]],c=[];for(let[u,f,d,l]of a)c.push(...u,...f,...d,...u,...d,...l);let h=new Se;return h.setAttribute("position",new Qt(c,3)),h.computeVertexNormals(),h}function Ld(i,t){let e=new yn;return i.forEach(([n,s],r)=>e[r?"lineTo":"moveTo"](n,s)),e.closePath(),new ms(e,{depth:t,bevelEnabled:!1,curveSegments:6}).translate(0,0,-t/2)}function Jn(i,t,e,n,s,r=0,o=!1){let a=e*Math.sqrt(Math.max(0,1-(n/i)**2-(s/t)**2));o&&(a=-a);let c=n/(i*i),h=s/(t*t),u=a/(e*e),f=Math.hypot(c,h,u)||1;return{x:n+c/f*r,y:s+h/f*r,z:a+u/f*r,rx:-Math.asin(h/f),ry:Math.atan2(c,u)}}function Cd(i,t,e,n,s,r,o,a=0,c=[0,0,0]){let h=s.map(([u,f])=>{let d=Jn(t,e,n,u,f,a);return[d.x+c[0],d.y+c[1],d.z+c[2]]});Bn(i,h,r,o,Math.max(8,s.length*3),5)}var kr=(i,t,e,n=8)=>Array.from({length:n+1},(s,r)=>{let o=r/n,a=1-o;return[a*a*i[0]+2*a*o*t[0]+o*o*e[0],a*a*i[1]+2*a*o*t[1]+o*o*e[1]]}),L_=new C(0,1,0),U_=new C(1,0,0),Rd=(i,t,e=L_)=>new be().setFromUnitVectors(e,ys(t).sub(ys(i)).normalize()),Id=(i,t,e,n)=>i.set(t).lerp(N_.set(e),n),N_=new Tt,Pd=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Or=(i,t=.7)=>Ld(Fd.map(([e,n])=>[e*i,-n*i]),t),nh={halloween(){let i=$e(),t=22,e=16,n=20,s=16,r=(c,h)=>1+.06*Math.cos(c*8)*h,o=new He(1,32,16,-Math.PI/2);{let c=o.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),f=c.getY(h),d=c.getZ(h),l=Math.sqrt(Math.max(0,1-f*f)),p=r(Math.atan2(d,u),l);c.setXYZ(h,u*p,f*(.9+.1*l),d*p)}o.computeVertexNormals()}i.add(o,(c,h)=>{let u=Math.sqrt(Math.max(0,1-c.y*c.y));Id(h,"#F0A04B","#C97A30",Pd(.55,1,(1-Math.cos(Math.atan2(c.z,c.x)*8))/2)*u*.9)},0,s,0,null,[t,e,n]);let a=(c,h,u=0)=>{let f=Jn(t,e,n,c,h,u),d=c/t,l=h/e,p=Math.sqrt(Math.max(0,1-d*d-l*l)),x=r(Math.atan2(p,d),Math.sqrt(Math.max(0,1-l*l)));return f.x*=x,f.z*=x,f.y+=s,f};for(let c of[-1,1]){let h=a(c*8.33,1,.2);i.add(Ld([[c*1.67,3],[-c*3.33,-1],[c*1.67,-2]],1.4),"#5A3A24",h.x,h.y,h.z,[h.rx,h.ry,0])}{let c=kr([-9,-7],[0,-13],[9,-7],10).map(([h,u])=>{let f=a(h,u,.3);return[f.x,f.y,f.z]});Bn(i,c,1.2,"#5A3A24",24,5)}return Bn(i,[[0,s+14.6,0],[.6,s+19,0],[3,s+22.5,0],[7,s+24.5,0]],1.7,"#5C8A3A",12,7),i.add(ve(7,16,12),"#9F8BD6",26,7,8),i.add(ve(6,16,12),"#F7A9C4",-26,6,6),{g:i.mesh(.8),r:.42}},newyear(){let i=$e();return i.add(zr(48,46,60,56,12),"#C9A97A"),i.add(ve(1,24,14),"#FFFFFF",0,21,0,null,[26,10,22]),i.add(ve(1,24,14),"#FFFFFF",0,37,0,null,[19,8,16]),i.add(ve(8,18,12),"#F5A43A",0,51.5,0,null,[1,.92,1]),i.add(vn(.9,.9,2.6,8),"#5C8A3A",0,59.4,0),i.add(ve(1,10,8),"#5C8A3A",4.6,60.2,0,[0,0,.45],[5,1.1,2.6]),{g:i.mesh(.85),r:.46}},valentine(){let i=$e(),t="#FFFFFF";i.add(mn(48,32,42),"#F497B0",0,16,0),i.add(mn(56,12,50),"#F7A9C4",0,36,0),i.add(mn(5,30.6,43),t,0,15.3,0),i.add(mn(48.8,30.6,5),t,0,15.3,0),i.add(mn(5.4,12.8,50.8),t,0,36,0),i.add(mn(56.8,12.8,5.4),t,0,36,0);for(let e of[-1,1])i.add(ve(1,14,10),t,e*7.8,47.4,0,[0,0,e*.42],[7.6,4.6,4]);return i.add(ve(2.9,12,8),t,0,44.8,0),{g:i.mesh(.8),r:.44}},sakura(){let i=$e(),t="#8B5A3C";i.add(vn(10,7,28,20),"#7EC4E8",0,14,0),i.add(new Nn(10,1.1,8,20),"#7EC4E8",0,28,0,[Math.PI/2,0,0]);let e=[[-26,70,6],[28,68,-4],[2,74,-2],[-8,62,20],[10,60,-20]],n=[[-12,48,3],[12,46,-2],[2,50,-1],[-5,46,9],[6,45,-9]];return e.forEach((r,o)=>Bn(i,[[0,24,0],n[o],r],1.3,t,12,6)),[[-26,70,6],[-16,62,5],[28,68,-4],[16,58,-3],[2,74,-2],[-6,52,2],[10,46,0],[-8,62,20],[-4,50,12],[10,60,-20],[6,49,-11],[-20,52,-6],[20,50,8]].forEach(([r,o,a],c)=>{let h=Math.hypot(r,a),u=h<5?c*1.9:Math.atan2(r,a),f=h<5?-1.2:-.45;i.group(r,o,a,[f,u,c*.7],1,()=>{for(let d=0;d<5;d++){let l=d*Math.PI*2/5+Math.PI/2;i.add(ve(3.3,8,6),"#F9C6D3",Math.cos(l)*3.5,Math.sin(l)*3.5,0,null,[1,1,.5])}i.add(ve(1.9,8,6),"#E8869E",0,0,.9,null,[1,1,.8])})}),{g:i.mesh(.85),r:.34}},kodomo(){let i=new xe,t=$e(),e=-30;t.add(vn(1.7,1.9,92,10),"#8B5A3C",e,46,0),t.add(ve(4,14,10),"#F5C843",e,93,0),t.add(vn(5,6.6,3,14),"#8B5A3C",e,1.5,0),i.add(t.mesh(.85));let n=[[76,50,"#2E2A33"],[52,44,"#E8505A"],[28,36,"#5B8FD9"]].map(([s,r,o])=>{let a=$e(),c=[[5.4,0],[7.4,2.5],[8,r*.32],[6.8,r*.7],[4.4,r],[6.9,r+8]].map(([u,f])=>new At(u,f));a.group(0,0,0,null,[1,1,.62],()=>{a.add(new ri(c,18),o,0,0,0,[0,0,-Math.PI/2]),a.add(new Nn(5.4,.9,6,18),"#FFFFFF",0,0,0,[0,Math.PI/2,0])});for(let u of[-1,1])a.add(ve(2.7,10,8),"#FFFFFF",8,1.6,u*4.9,null,[1,1,.35]),a.add(ve(1.3,8,6),"#2E2A33",8.3,1.6,u*5.6,null,[1,1,.4]);let h=a.mesh(.85,{side:We});return h.position.set(e+2,s,0),i.add(h),h});return{g:i,r:.45,tick(s){n.forEach((r,o)=>{r.rotation.y=Math.sin(s*1.5+o*1.3)*.15,r.rotation.z=Math.sin(s*1.1+o*.9)*.05-.05})}}},tanabata(){let i=$e(),t="#7CC26A",e=o=>-6*(o/92)**1.6;Bn(i,[1.7,30,62,92].map(o=>[e(o),o,0]),1.7,"#5C8A3A",16,7);let n=(o,a)=>{let c=[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],h=ys(a).sub(ys(o)).length();i.add(ve(1,10,6),t,c[0],c[1],c[2],Rd(o,a,U_),[h/2,2.1,2.1])},s=["#F0728E","#F5C843","#7EC4E8","#B8A6EC","#7CC26A","#F0A04B"];[[22,26,6],[52,22,-5],[18,48,-7],[58,46,7],[26,70,3],[56,70,-4]].forEach(([o,a,c],h)=>{let u=o-40,f=98-a,d=u<0?-1:1;n([e(f-2),f-2,0],[u,f,c]),i.add(mn(6,14,.7),s[h],u-d*1,f-9.5,c,[0,h*.9-1.6,0]),i.add(vn(.3,.3,3,5),"#B9A79A",u-d*1,f-1.5,c)}),[[5,84,12],[-9,60,-14],[7,40,13],[-5,30,-12],[-11,87,-7],[3,91,3]].forEach(([o,a,c])=>n([e(a-3),a-3,0],[o+e(a),a,c]));let r=i.mesh(.85);return{g:r,r:.3,tick(o){r.rotation.z=Math.sin(o*.9)*.02,r.rotation.x=Math.sin(o*.7+1)*.012}}},summer(){let i=$e(),t=32,e=.5;i.add(new He(t,22,22,-e,e*2,0,Math.PI),(s,r)=>Id(r,"#3E8A45","#2C6A36",Pd(.2,.8,Math.abs(Math.sin(Math.atan2(s.z,-s.x)*9+Math.sin(s.y*.55)*.5)))),0,t,0,[0,0,Math.PI/2]);let n=(s,r)=>{let o=new yn;return o.moveTo(-s,0),o.absarc(0,0,s,Math.PI,Math.PI*2,!1),r>0&&(o.lineTo(r,0),o.absarc(0,0,r,Math.PI*2,Math.PI,!0)),o.closePath(),new nr(o,18)};for(let s of[1,-1]){let r=new C(0,Math.sin(e),s*Math.cos(e)),o=new C(0,Math.cos(e),-s*Math.sin(e)),a=new C().crossVectors(o,r),c=new be().setFromRotationMatrix(new ae().makeBasis(a,o,r));i.group(0,t,0,c,1,()=>{i.add(n(t,t-1.4),"#3E8A45"),i.add(n(t-1.4,t-3.2),"#F2EFC9"),i.add(n(t-3.2,0),"#E8505A"),[[-14,8],[0,12],[14,8]].forEach(([h,u])=>i.add(ve(1,8,6),"#2E2A33",h,-u,.2,null,[1.6,2.6,.8]))})}return{g:i.mesh(.75),r:.4}},tsukimi(){let i=$e(),t="#B9A06A",e="#E7D9B0",n=-13;i.add(vn(5.2,6.4,14,16),"#C9A97A",n,7,0);let s=[[[n,12,0],[n-1.5,30,0],[n-3,48,0]],[[n,12,0],[n-5,45,3],[n-17,66,5]],[[n+1,12,0],[n+7,45,-3],[n+25,62,-4]],[[n,12,1],[n+1,44,8],[n+5,60,18]],[[n,12,-1],[n-3,42,-8],[n-3,58,-16]]],r=[[[n-3,48,0],[n+1,64,0]],[[n-17,66,5],[n-15,52,6]],[[n+25,62,-4],[n+37,61,-5]],[[n+5,60,18],[n+8,47,23]],[[n-3,58,-16],[n-2,45,-21]]];s.forEach(a=>Bn(i,a,1.1,t,12,5)),r.forEach(([a,c])=>{let h=ys(c).sub(ys(a)).length();i.add(ve(1,10,8),e,(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2,Rd(a,c),[2.9,h/2+1.5,2.9])});let o=19;return i.add(zr(22,22,30,30,8),"#C9A97A",o,0,0),[[-6.4,3.7],[6.4,3.7],[0,-7.4]].forEach(([a,c])=>i.add(ve(6,14,10),"#FFFFFF",o+a,13.6,c)),i.add(ve(6,14,10),"#FFFFFF",o,23,0),{g:i.mesh(.85),r:.44}},momiji(){let i=new xe,t=$e(),e=32,n=22,s=26;t.add(new He(1,24,10,0,Math.PI*2,0,Math.PI/2),"#E7A05A",0,0,0,null,[e,n,s]);let r=[[20,56,"#E8505A",-20],[34,50,"#F5C843",10],[48,52,"#D9772E",-8],[60,58,"#E8505A",24],[28,62,"#F0A04B",0],[52,63,"#F5C843",-30]],o=f=>s*Math.sqrt(Math.max(0,1-(f/e)**2)),a=-Math.PI/2+.16,c=2.4,h=(f,d,l,p,x)=>{let g=p*Math.PI/180;if(d<7){t.add(Or(.42),l,f,c,x?-o(f)-1.5:o(f)+3,[a,x?Math.PI:0,x?g:-g]);return}let m=Jn(e,n,s,f,d,.5,x);t.add(Or(.42),l,m.x,m.y,m.z,[m.rx,m.ry,x?g:-g])};r.forEach(([f,d,l,p],x)=>{h(f-40,66-d,l,p,!1),h(40-f+(x%2?3:-3),66-d+x%3*2-1,r[(x+2)%6][2],p,!0)});{let f=Jn(e,n,s,-2,21.4,.5);t.add(Or(.4),"#F5C843",f.x,f.y,f.z,[f.rx,f.ry,2.2])}t.add(Or(.4),"#F0A04B",-e-2.5,c,5,[a,-Math.PI/2,.5]),t.add(Or(.4),"#D9772E",e+3,c,-4,[a,Math.PI/2,-.4]),t.group(6,27.5,3,[0,.25,.24],1,()=>{t.add(ve(1,18,12),"#9B5C9E",0,0,0,null,[15.5,6.8,6.8]),t.add(ve(1,14,10),"#F7D774",12.6,.2,0,null,[3.4,5,5])}),i.add(t.mesh(.85));let u=$e();return Bn(u,[[4,40,3],[1.5,45.5,3],[4,51,3]],1,"#BDB5C8",10,5),Bn(u,[[12,42,3],[9.5,47.5,3],[12,53,3]],1,"#BDB5C8",10,5),i.add(u.mesh(1,{transparent:!0,opacity:.7,depthWrite:!1},!1)),{g:i,r:.46}},toshikoshi(){let i=$e(),t=n=>34-6*n/26,e=n=>28-5*n/26;i.add(zr(56,46,68,56,26),"#E8505A");for(let n of[6,16]){for(let s=-t(n)+5;s<t(n)-3;s+=8)for(let r of[-1,1])i.add(mn(4,1.3,.7),"#F7C1C6",s+2,n,r*(e(n)+.12));for(let s=-e(n)+5;s<e(n)-3;s+=8)for(let r of[-1,1])i.add(mn(.7,1.3,4),"#F7C1C6",r*(t(n)+.12),n,s+2)}return i.add(mn(72,7,60),"#C9A97A",0,28.5,0),i.add(vn(11.5,14,7,20),"#E6D2AE",0,35.5,0),[[-7,42.4,2.5],[7,42.4,2.5],[0,42.4,-8.5],[0,50.6,-1]].forEach(([n,s,r])=>{i.add(ve(6,16,12),"#F5A031",n,s,r,null,[1,.9,1]),i.add(vn(.9,1.1,1.3,6),"#3E7A30",n+.4,s+5.6,r)}),{g:i.mesh(.85),r:.5}},setsubun(){let i=$e(),t=-14,e="#D9B886",n="#8B6A3E",s="#EED19A";i.add(zr(40,36,34,30,26),e,t,0,0);for(let a of[-1,1])i.add(mn(41.4,2,2),n,t,25.6,a*17.6),i.add(mn(2,2,37.2),n,t+a*19.7,25.6,0);let r=a=>Math.sin(a*12.9898)*43758.5453%1,o=0;return[[4,27.4,8.2],[3,31.8,8],[2,35.8,7.4]].forEach(([a,c,h])=>{for(let u=0;u<a;u++)for(let f=0;f<a;f++)o++,i.add(ve(3.6,9,7),s,t+(u-(a-1)/2)*h+r(o)*1.2,c+r(o+50)*.8,(f-(a-1)/2)*h+r(o+99)*1.2,null,[1,.86,1])}),i.group(23,18.2,7,[-.22,-.18,-.17],1,()=>{i.add(ve(1,26,16),"#E8505A",0,0,0,null,[16,18,5.5]);for(let u of[-1,1]){i.add(new ai(3.5,11.5,12),"#F5C843",u*9,19,0,[0,0,-u*.3]),Cd(i,16,18,5.5,kr([u*10,4],[u*6,8],[u*2,4],6),1.15,"#2E2A33",.5),Bn(i,[[u*14,12,-1],[u*16.6,19.5,-1.5],[u*12.4,26,-1]],1.5,"#5A3A24",10,6);{let f=Jn(16,18,5.5,u*3.6,-9.2,.9);i.add(new ai(1.3,3.2,8),"#FFFFFF",f.x,f.y-1.2,f.z,[Math.PI,0,0])}}Cd(i,16,18,5.5,kr([-7,-7],[0,-12],[7,-7],8),1.1,"#2E2A33",.5)}),{g:i.mesh(.85),r:.46}},hina(){let i=$e(),t="#2E2A33",e="#FBF3EA",n="#F5C843";i.add(zr(68,38,76,44,14),"#E8505A"),i.add(mn(69.8,1.6,39.8),n,0,12.2,0);let s=(r,o,a,c)=>{let h=f=>14-6*(f-14)/26;i.add(vn(8,14,26,20),o,r,27,0),i.add(ve(1,16,8),o,r,40,0,null,[8,2.4,8]);for(let f of[-1,1]){let d=[[f*6,39.6],[f*3,27],[0,14.6]].map(([l,p])=>{let x=h(p)+.3;return[r+l,p,Math.sqrt(Math.max(0,x*x-l*l))]});Bn(i,d,.8,a,10,5)}c&&i.add(vn(11.3,12,3,20,!0),n,r,26,0);let u=49;i.add(ve(9,20,14),e,r,u,0),i.add(new He(9.5,20,10,0,Math.PI*2,0,c?1.72:1.5),t,r,u,0,[-.55,0,0]),c?(i.add(ve(1,12,10),t,r,u-8,-7.4,null,[6.6,11,2.8]),i.add(new ai(4.6,6.4,6),n,r,u+11.2,-.6)):i.add(vn(2.5,3,9,10),t,r,u+12.4,-1.4);{let f=kr([-2.9,-3.3],[0,-5.6],[2.9,-3.3],6).map(([d,l])=>{let p=Jn(9,9,9,d,l,.25);return[r+p.x,u+p.y,p.z]});Bn(i,f,.55,"#3A2A33",10,5)}for(let f of[-1,1]){let d=Jn(9,9,9,f*4.4,-2.6,.05);i.add(ve(1,8,6),"#FF9DB2",r+d.x,u+d.y,d.z,[d.rx,d.ry,0],[2,2,.5]);let l=Jn(9,9,9,f*3.1,.2,.1);i.add(ve(1,8,6),"#3A2A33",r+l.x,u+l.y,l.z,[l.rx,l.ry,0],[.9,.9,.45])}};return s(-16,"#2E3A6E","#5B6FB0",!1),s(16,"#E8505A","#F7C1C6",!0),{g:i.mesh(.85),r:.5}}},ih={tsuyu(){let i=$e(),t=-24;i.add(vn(.5,.5,14,5),"#9AA3B5",0,-7,0),i.add(ve(11,20,14),"#FFFFFF",0,t,0);let e=[[0,-52],[15.5,-52.6],[15.2,-51],[12.4,-44],[9,-37],[6.4,-32.5],[4.5,-31]].map(([s,r])=>new At(s,r));i.add(new ri(e,20),"#FFFFFF"),i.add(new Nn(7.6,1.3,8,18),"#F0728E",0,-34.2,0,[Math.PI/2,0,0]);for(let s of[-1,1]){let r=Jn(11,11,11,s*4,1,.1);i.add(ve(1,8,6),"#3A3147",r.x,t+r.y,r.z,[r.rx,r.ry,0],[1.4,1.4,.6])}{let s=kr([-3,-3],[0,-5.4],[3,-3],6).map(([r,o])=>{let a=Jn(11,11,11,r,o,.3);return[a.x,t+a.y,a.z]});Bn(i,s,.7,"#3A3147",10,5)}let n=i.mesh(.9,{side:We},!1);return{g:n,tick(s){n.rotation.z=Math.sin(s*1.7)*.09,n.rotation.x=Math.sin(s*1.1+.8)*.04}}},summer(){let i=new xe,t=$e(),e=$e(),n=$e();t.add(vn(.45,.45,14,5),"#9AA3B5",0,-7,0),t.add(new Nn(12,.7,6,24),"#6FA8C2",0,-26,0,[Math.PI/2,0,0]),t.add(vn(.3,.3,12,5),"#9AA3B5",0,-27,0),t.add(ve(1.6,10,8),"#C9A44C",0,-29,0),[-.9,0,.9].forEach((r,o)=>{let a=Jn(12,12,12,Math.sin(r)*8,4.5+(o===1?1.4:0),.15);t.add(ve(1,8,6),"#F0728E",a.x,-26+a.y,a.z,[a.rx,a.ry,0],[2,1.5,.5])}),i.add(t.mesh(.8,null,!1)),e.add(new He(12,24,12,0,Math.PI*2,0,Math.PI/2),"#CDEEF7",0,-26,0),i.add(e.mesh(.25,{transparent:!0,opacity:.72,side:We,depthWrite:!1},!1)),n.add(vn(.3,.3,4,5),"#9AA3B5",0,-2,0),n.add(mn(10,20,.5),"#FFF3C9",0,-14,0),n.add(mn(10.6,1,.6),"#C9A44C",0,-4.2,0),n.add(mn(10.6,1,.6),"#C9A44C",0,-23.8,0);let s=n.mesh(.9,{side:We},!1);return s.position.y=-32,i.add(s),{g:i,tick(r){i.rotation.z=Math.sin(r*2.1)*.07,s.rotation.z=Math.sin(r*2.1-.9)*.22,s.rotation.y=Math.sin(r*.8)*.5}}}},nv={item:Object.keys(nh).concat("christmas"),hang:Object.keys(ih)};function Ud(i,t,e){let n={solid:0,item:null,board:null,hang:null,strings:[],u:0,v:0,n:6,key:"",tick:null,hangTick:null,kind:""},s=new xe;i.add(s);function r(){for(let c of n.strings)Ti(c);n.strings=[],Ti(n.item),n.item=null,n.board=null,Ti(n.hang),n.hang=null,n.solid=0,n.tick=null,n.hangTick=null,n.kind=""}function o(){let c=new xe,h=$e(),u=$e();h.add(new ln(.08,.1,.24,12),"#8B5A3C",0,.12,0),[[.5,.62,.2],[.4,.56,.56],[.29,.5,.9]].forEach(([l,p,x],g)=>h.add(new ai(l,p,24),g%2?"#347A3C":"#3E8A45",0,x+p/2,0)),c.add(h.mesh(.9));let f=Te(c,new ms(Dd(.12),{depth:.03,bevelEnabled:!1}),fe("#F5C843",.5,{emissive:"#F5C843",emissiveIntensity:.25}),0,1.47,-.015,!1);f.name="star";let d=["#E8505A","#F5C843","#7EC4E8","#FFFFFF"];return[[.3,.42,.5],[-.34,.5,2.2],[.1,.5,3.9],[.27,.8,1.3],[-.24,.82,3.2],[.02,.86,5.2],[.16,1.12,2.6],[-.15,1.14,.4]].forEach(([l,p,x],g)=>{let m=Math.abs(l)+.02;u.add(new He(.052,12,8),d[g%4],Math.cos(x)*m,p,Math.sin(x)*m)}),c.add(u.mesh(.45,null,!1)),c}function a(){if(!n.item||n.board)return;let c=[n.v,n.u,n.n-n.v,n.n-n.u];n.item.rotation.y=[0,Math.PI/2,Math.PI,-Math.PI/2][c.indexOf(Math.min(c[0],c[1],c[2],c[3]))]}return n.set=(c,h,u,f)=>{if(r(),n.n=u,!!c){if(c.garland&&c.garland[0]){let[d,l]=c.garland,p=I_(d);p&&h.forEach(x=>{let g=new xe;g.position.z=.02,x.g.add(g),n.strings.push(g);let m=u*.05,v=u*.95,w=f-.1,_=.1+u*.03,P=new er(new C(m,w,.02),new C((m+v)/2,w-_*2,.02),new C(v,w,.02)),M=Te(g,new ci(P,24,.008,5),fe("#B9A79A",.9),0,0,0,!1);M.receiveShadow=!1;let T=l.map(b=>fe(b,.8,{side:We}));for(let b=1;b<11;b++){let S=P.getPoint(b/11),y=Te(g,p,T[b%T.length],S.x,S.y,d==="ball"?.06:.03,!1);if(y.receiveShadow=!1,d==="flower"){let A=Te(g,new oi(.032,12),fe("#F5C04A",.8),S.x,S.y-.09,.034,!1);A.receiveShadow=!1}}g.traverse(b=>{b.castShadow=!1})})}if(c.item){let d=n.item=new xe;s.add(d);let l=null;if(c.id==="christmas")d.add(o()),n.solid=.5,n.kind="solid";else{if(Object.prototype.hasOwnProperty.call(nh,c.id))try{l=nh[c.id]()}catch{l=null}if(l){let p=new xe;p.scale.setScalar(P_),p.add(l.g),d.add(p),n.solid=l.r||.42,n.tick=l.tick||null,n.kind="solid"}else{let p=eh(c.item),x=p?1.05*p[2]/p[1]*1.08:1.2,g=n.board=Ed(c.item,x,t,e);g&&(g.position.y=x/2-x*.04,d.add(g));let m=Te(d,new oi(.42,24),new Rn({color:"#3A283C",transparent:!0,opacity:.16,depthWrite:!1}),0,.012,0,!1);m.rotation.x=-Math.PI/2,m.receiveShadow=!1,n.solid=.42,n.kind="board"}}d.position.set(n.u,0,n.v),a()}if(c.hang&&h[0]){let d=n.hang=new xe;h[0].g.add(d);let l=null;if(Object.prototype.hasOwnProperty.call(ih,c.id))try{l=ih[c.id]()}catch{l=null}if(l){d.position.set(h[0].at(u/2-1.25),f-.46-(n.strings.length?.16:0),.2);let x=new xe;x.scale.setScalar(D_[c.id]||.42/80),x.add(l.g),d.add(x);let g=Te(d,new ln(.012,.012,.2,6),fe("#B9A79A",.9),0,0,-.2/2,!1);g.rotation.x=Math.PI/2,g.receiveShadow=!1,g.name="peg",n.hangTick=l.tick||null}else{let p=eh(c.hang),x=p?.42*p[2]/p[1]:.63,g=Ed(c.hang,x,t,e);d.position.set(h[0].at(u/2-1.25),f-.46,.06),g&&(g.position.y=-x/2,d.add(g),n.hangTick=m=>{d.rotation.z=Math.sin(m*2.1)*.1})}}e()}},n.place=(c,h)=>{n.u=c,n.v=h,n.item&&(n.item.position.set(c,0,h),a())},n.update=(c,h,u,f)=>{if(n.board&&n.item){let d=Math.atan2(u.position.x-n.item.position.x,u.position.z-n.item.position.z);Math.abs(d-n.item.rotation.y)>.002&&(n.item.rotation.y=d)}return f||(n.tick&&n.tick(h),n.hangTick&&n.hangTick(h)),!1},n.dispose=()=>{r(),i.remove(s)},n}var Zi=3.35,sh=.14,Ae=.16,Ki={morning:{hemi:["#fff3e8","#f1e2d2",2.15],sun:["#ffd9b4",1.9,[.9,.62,.5]],fill:.45,lamp:0,glow:0},day:{hemi:["#ffffff","#f3ebdf",2.3],sun:["#fff6e6",1.9,[.5,.9,.75]],fill:.5,lamp:0,glow:0},evening:{hemi:["#ffd9bd","#d9a384",1.55],sun:["#ff9d5e",2.3,[-.95,.5,.5]],fill:.35,lamp:2.5,glow:.35},night:{hemi:["#98a4ea","#3a4078",1.4],sun:["#9db2ff",.7,[-.6,.9,.45]],fill:.15,lamp:13,glow:1}},Nd={morning:["#FFC4A3","#CFE9FF"],day:["#9ED2F4","#DDF2FF"],evening:["#F3906A","#F9D29C"],night:["#141A3A","#323A74"]};function B_(i,t){let e=i.pc,n=(s,r,o)=>_s(s,r,a=>{a.fillStyle=i.base,a.fillRect(0,0,s,r),a.fillStyle=e,o(a)},t);switch(i.pat){case"stripe":return n(.5,.5,s=>s.fillRect(.15,0,.2,.5));case"check":return n(1,1,s=>{s.fillRect(0,0,.5,1),s.fillRect(0,0,1,.5)});case"wood":return n(.7,.5,s=>s.fillRect(0,0,.035,.5));case"star":return n(1,1,s=>{for(let[r,o,a]of[[.25,.25,.05],[.75,.7,.034]]){s.beginPath();for(let c=0;c<10;c++){let h=c*Math.PI/5-Math.PI/2,u=c%2?a*.45:a;s.lineTo(r+Math.cos(h)*u,o+Math.sin(h)*u)}s.fill()}for(let[r,o]of[[.6,.2],[.2,.78]])s.beginPath(),s.arc(r,o,.018,0,7),s.fill()});case"heart":return n(.8,.8,s=>{for(let[r,o]of[[.22,.22],[.62,.62]])s.save(),s.translate(r,o),s.scale(.62,.62),s.beginPath(),s.moveTo(0,.1),s.bezierCurveTo(-.15,0,-.19,-.09,-.12,-.14),s.bezierCurveTo(-.07,-.175,-.02,-.14,0,-.1),s.bezierCurveTo(.02,-.14,.07,-.175,.12,-.14),s.bezierCurveTo(.19,-.09,.15,0,0,.1),s.fill(),s.restore()})}return n(.5,.5,s=>{s.beginPath(),s.arc(.25,.25,.06,0,7),s.fill()})}function z_(i,t){let e="rgba(120,80,40,.16)";return i.pat==="tile"?_s(1,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,1,1),n.fillStyle=i.c2,n.fillRect(0,0,.5,.5),n.fillRect(.5,.5,.5,.5)},t):i.pat==="tatami"?_s(2,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,2,1),n.fillStyle="rgba(90,110,50,.12)";for(let s of[.25,.5,.75])n.fillRect(0,s-.01,2,.02);n.fillStyle="rgba(90,110,50,.4)",n.fillRect(0,0,2,.023),n.fillRect(0,.977,2,.023),n.fillRect(0,0,.023,1),n.fillRect(1.977,0,.023,1)},t):i.pat==="plain"?_s(.5,.5,n=>{n.fillStyle=i.c1,n.fillRect(0,0,.5,.5),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(.25,.25,.028,0,7),n.fill()},t):_s(3,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,3,1),n.fillStyle=i.c2,n.globalAlpha=.28,n.fillRect(0,.5,1,.5),n.fillRect(1,0,2,.5),n.globalAlpha=1,n.fillStyle=e,n.fillRect(0,0,3,.018),n.fillRect(0,.982,3,.018),n.fillRect(0,.482,3,.036),n.fillRect(.982,0,.036,.5),n.fillRect(2.482,.5,.036,.5)},t)}function O_(i,t){return _s(2,2,e=>{if(i.stripe){e.fillStyle=i.stripe[1],e.fillRect(0,0,2,2),e.fillStyle=i.stripe[0];for(let s=0;s<2;s+=.25)e.fillRect(s,0,.15,2);return}let n=i.id==="tricolore"?[[1,"#1F4FA3"],[.86,"#D9272E"],[.76,"#FFFFFF"],[.68,"#1F4FA3"]]:[[1,i.rings[2]],[.63,i.rings[1]],[.58,i.rings[0]]];for(let[s,r]of n)e.fillStyle=r,e.beginPath(),e.arc(1,1,s,0,7),e.fill()},t)}function Bd(i,t){let e=new oa("#ffffff","#e9dccb",2),n=new Ur("#fff6e6",2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-4e-4,n.shadow.normalBias=.03;let s=new Ur("#ffffff",.6),r=new ca("#ffd08a",0,11,1.6);i.add(e,n,n.target,s,s.target,r);let o=256,a=292,c=document.createElement("canvas");c.width=o,c.height=a;let h=document.createElement("canvas");h.width=o,h.height=a;let u=document.createElement("canvas");u.width=o,u.height=a;let f=new wi(c);f.colorSpace=Ze;let d=new Set([f]),l={n:5,tod:"day",room:null,shell:null,items:null,walls:[],posts:[],clock:null,lampShade:null,food:null,viewImg:null,weather:null,wAcc:0,frame:null,spots:{},obstacles:[],bed:{u:3.5,v:1.1,r:.9},season:null,dirty:!0,keys:{},lights:{hemi:e,sun:n,fill:s,lampLight:r}},p=l.season=Ud(i,t,()=>{l.dirty=!0});function x(){let M=h.getContext("2d"),T=Nd[l.tod]||Nd.day,b=M.createLinearGradient(0,0,0,a),S=l.tod==="night";b.addColorStop(0,T[0]),b.addColorStop(1,T[1]),M.globalAlpha=1,M.fillStyle=b,M.fillRect(0,0,o,a);let y=(A,R,D,L,G)=>{M.globalAlpha=G,M.fillStyle=L,M.beginPath(),M.arc(A,R,D,0,7),M.fill(),M.globalAlpha=1};if(S){for(let A=0;A<26;A++)y((A*97+31)%o,(A*61+17)%(a*.8),A%3?1.6:2.3,"#FFFFFF",.8);y(198,62,30,"#F6F0C8",1),M.fillStyle=T[0],M.beginPath(),M.arc(184,55,28,0,7),M.fill()}else y(198,62,44,"#FFE6A1",.35),y(198,62,34,"#FFE6A1",1);if(M.globalAlpha=S?.15:.9,M.fillStyle="#FFFFFF",M.beginPath(),M.ellipse(84,190,50,19,0,0,7),M.fill(),M.beginPath(),M.ellipse(80,176,26,22,0,0,7),M.fill(),M.globalAlpha=1,l.viewImg){let A=Math.max(o/100,a/128),R=100*A,D=128*A;if(S){let L=u.getContext("2d");L.globalCompositeOperation="source-over",L.clearRect(0,0,o,a),L.drawImage(l.viewImg,(o-R)/2,a-D,R,D),L.globalCompositeOperation="source-atop",L.fillStyle="rgba(8,10,30,.5)",L.fillRect(0,0,o,a),M.drawImage(u,0,0)}else M.drawImage(l.viewImg,(o-R)/2,a-D,R,D)}g(0,0)}function g(M){let T=c.getContext("2d");T.globalAlpha=1,T.drawImage(h,0,0);let b=l.weather;if(!b){f.needsUpdate=!0;return}if(b==="rain"){T.strokeStyle="rgba(255,255,255,.55)",T.lineWidth=2,T.beginPath();for(let S=0;S<26;S++){let y=S*53%(o+60)-30,A=(S*89+M*520)%(a+60)-30;T.moveTo(y,A),T.lineTo(y-7,A+26)}T.stroke()}else{let S=b==="snow"?["#FFFFFF","#FFFFFF"]:b==="petals"?["#F9C6D3","#F4B4C6"]:["#E8705A","#F0A04B"],y=b==="snow"?26:b==="petals"?16:20;for(let A=0;A<22;A++){let R=(A*71+23)%o+Math.sin(M*.9+A)*(b==="snow"?5:9),D=(A*131%a+M*y*(1+A%3*.25))%(a+16)-8;T.fillStyle=S[A%2],T.beginPath(),b==="snow"?T.arc(R,D,A%2?3:4,0,7):T.ellipse(R,D,6.5,4.2,M*.8+A,0,7),T.fill()}}f.needsUpdate=!0}function m(M){Ti(l.shell,d);let T=l.shell=new xe;i.add(T);let b=l.n,S=fe("#FFFFFF",.8),y=fe("#F3EDE4",.9),A=z_(M.floor,t);A.repeat.set(b/A.userData.size[0],b/A.userData.size[1]);let R=Te(T,new si(b,b),fe("#ffffff",.92,{map:A}),b/2,0,b/2,!1);R.rotation.x=-Math.PI/2;let D=new Tt(M.floor.c2).lerp(new Tt("#6A4A34"),.28);en(T,fe(D,.95),b+Ae*2,sh,b+Ae*2,b/2,-sh/2-.002,b/2,!1);let L=B_(M.wall,t);L.repeat.set(b/L.userData.size[0],Zi/L.userData.size[1]);let G=fe("#ffffff",.95,{map:L}),B=[{id:"A",pos:[0,0,b],ry:Math.PI/2,at:nt=>b-nt},{id:"B",pos:[0,0,0],ry:0,at:nt=>nt},{id:"C",pos:[b,0,0],ry:-Math.PI/2,at:nt=>nt},{id:"D",pos:[b,0,b],ry:Math.PI,at:nt=>b-nt}],K=l.walls;l.walls=B.map((nt,tt)=>{let dt=new xe;return dt.position.set(...nt.pos),dt.rotation.y=nt.ry,T.add(dt),Te(dt,new Yn(b,Zi,Ae),[y,y,y,y,G,y],b/2,Zi/2,-Ae/2,!1),en(dt,S,b,.1,Ae+.06,b/2,Zi+.05,-Ae/2,!1),en(dt,S,b,.17,.035,b/2,.085,.018,!1),{id:nt.id,g:dt,at:nt.at,k:K[tt]?K[tt].k:1,show:!0}});let[q,lt,$,xt]=l.walls;{let nt=new xe;nt.position.set(q.at(b/2),1.7,0),q.g.add(nt),en(nt,S,2.04,1.78,.07,0,0,.035),Te(nt,new si(1.78,1.52),new Rn({map:f,toneMapped:!1}),0,0,.074,!1),en(nt,S,.07,1.52,.03,0,0,.08,!1),en(nt,S,1.78,.07,.03,0,0,.08,!1),en(nt,y,2.24,.1,.22,0,-.94,.11)}{let nt=new xe;nt.position.set(lt.at(b*.26),2.2,.03),lt.g.add(nt);let tt=Te(nt,new ln(.36,.36,.05,40),fe("#FFFFFF",.7),0,0,0);tt.rotation.x=Math.PI/2,Te(nt,new Nn(.36,.042,10,48),fe("#F2B8C6",.7),0,0,.01);let dt=fe("#3A3147",.6),bt=new xe,yt=new xe;bt.position.z=yt.position.z=.034,nt.add(bt,yt),en(bt,dt,.046,.18,.016,0,.08,0,!1),en(yt,dt,.032,.27,.016,0,.125,.006,!1),Te(nt,new He(.03,12,8),fe("#EC6C8A",.6),0,0,.04,!1),l.clock={hour:bt,min:yt}}{let nt=new xe;nt.position.set(lt.at(b*.58),1.72,0),nt.rotation.z=-.07,lt.g.add(nt),en(nt,S,.95,.95,.06,0,0,.03);let tt=fe("#ffffff",.9);Te(nt,new si(.78,.78),tt,0,0,.064,!1),en(nt,fe("#B9A79A",.8),.02,.2,.02,0,.57,.02,!1),l.frame={g:nt,mat:tt,src:null},nt.visible=!1}{let nt=new xe;nt.position.set($.at(Le(b*.6,1,b-1)),0,0),$.g.add(nt),en(nt,S,1.28,2.5,.05,0,1.25,.025),en(nt,fe("#E7C49A",.85),1.1,2.36,.05,0,1.18,.045);let tt=fe("#F2DBB9",.85);en(nt,tt,.7,.74,.02,0,1.78,.075,!1),en(nt,tt,.7,.8,.02,0,.72,.075,!1),Te(nt,new He(.06,14,10),fe("#F2B544",.35,{metalness:.5}),.4,1.22,.1)}{let nt=new xe;nt.position.set(xt.at(Le(b*.58,1.2,b-1.2)),1.55,0),xt.g.add(nt),en(nt,fe("#FFFFFF",.85),1.6,.07,.36,0,0,.18),[["#EC6C8A",.36],["#6FABE3",.43],["#EFB443",.31]].forEach(([dt,bt],yt)=>en(nt,fe(dt,.8),.12,bt,.25,-.6+yt*.14,.035+bt/2,.17)),Te(nt,new ln(.11,.085,.18,16),fe("#E08D6D",.85),.42,.125,.18);let tt=fe("#7CC28F",.85);for(let dt of[-1,1]){let bt=Te(nt,new He(.12,14,10),tt,.42+dt*.07,.33,.18);bt.scale.set(.7,1.25,.5),bt.rotation.z=-dt*.45}}for(let nt of l.walls)nt.g.traverse(tt=>{tt.castShadow=!1});l.posts=[[0,0,0,1],[b,0,1,2],[b,b,2,3],[0,b,3,0]].map(([nt,tt,dt,bt])=>{let yt=en(T,y,Ae+.03,Zi+.1,Ae+.03,nt+(nt?Ae/2:-Ae/2),0,tt+(tt?Ae/2:-Ae/2),!1);return yt.geometry.translate(0,(Zi+.1)/2,0),{m:yt,a:l.walls[dt],b:l.walls[bt]}});let Pt=b*.75+1.6;Object.assign(n.shadow.camera,{left:-Pt,right:Pt,top:Pt,bottom:-Pt,near:1,far:60}),n.shadow.camera.updateProjectionMatrix(),n.target.position.set(b/2,0,b/2),s.target.position.set(b/2,1,b/2),l.keys.frame=null,l.keys.season=null}function v(M){Ti(l.items,d);let T=l.items=new xe;i.add(T);let b=y=>{let A=new xe;return A.userData.id=y,T.add(A),A},S=l.it={};if(!M.rug.none){let y=S.rug=b("rug"),A=O_(M.rug,t);A.wrapS=A.wrapT=vi;let R=Te(y,new oi(1.9,64),fe("#ffffff",1,{map:A}),0,.014,0,!1);R.rotation.x=-Math.PI/2,Te(y,new ln(1.9,1.9,.012,64,1,!0),fe(M.rug.stripe?M.rug.stripe[0]:M.rug.id==="tricolore"?"#1F4FA3":M.rug.rings[2],1),0,.008,0,!1)}{let y=S.bed=b("bed"),A=M.bed,R=Te(y,new Nn(.62,.25,18,44),fe(A.c,.95),0,.2,0);R.rotation.x=Math.PI/2,R.scale.z=.8;let D=Te(y,new He(.64,32,16),fe(A.i,1),0,.14,0,!1);D.scale.y=.26}{let y=S.bowl=b("bowl"),A=[[0,0],[.27,0],[.31,.04],[.37,.26],[.39,.29],[.36,.3],[.33,.27],[.3,.2],[0,.2]].map(D=>new At(D[0],D[1]));Te(y,new ri(A,36),fe("#6FC3AE",.55));let R=l.food=new xe;y.add(R),[[-.13,.02,"#C98A48"],[-.04,-.1,"#B57638"],[.09,-.08,"#C98A48"],[.15,.05,"#B57638"],[.02,.08,"#D39A5A"],[-.06,.14,"#B57638"]].forEach(([D,L,G])=>{let B=Te(R,new He(.085,14,10),fe(G,1),D,.215,L,!1);B.scale.y=.7}),R.visible=!!l.filled}{let y=S.plant=b("plant");Te(y,new ln(.2,.14,.42,24),fe("#F1A889",.85),0,.21,0),Te(y,new ln(.225,.225,.07,24),fe("#E08F70",.85),0,.42,0),Te(y,new ln(.18,.18,.02,20),fe("#7A5A44",1),0,.45,0,!1);let A=fe("#7CC28F",.8),R=fe("#5FAE78",.8);[[0,.08,1.02,.34],[1.2,.5,.78,.3],[2.5,.42,.86,.3],[3.8,.55,.7,.28],[5,.3,.92,.3]].forEach(([D,L,G,B],K)=>{let q=new xe;q.position.y=.44,q.rotation.y=D,y.add(q);let lt=new xe;lt.rotation.z=-L,q.add(lt),Te(lt,new He(.5,14,12),K%2?R:A,0,G/2,0).scale.set(B,G,.12)})}{let y=S.lamp=b("lamp"),A=fe("#8C7A86",.6);Te(y,new ln(.2,.22,.05,24),A,0,.025,0),Te(y,new ln(.025,.025,1.2,10),A,0,.62,0),l.lampShade=fe("#FFF3D6",.9,{emissive:"#FFD890",emissiveIntensity:0,side:We}),Te(y,new ln(.11,.25,.44,28,1,!0),l.lampShade,0,1.42,0)}}function w(M){let T=l.n,b=l.it,S={rug:[T/2,T/2],bed:[T-1.5,1.1],bowl:[1,T-1.5],plant:[.5,T-.5],lamp:[T-.5,.5],deco:[T*.4,.55]},y={};for(let A in S){let R=M&&M[A];y[A]=R&&isFinite(R.u)&&isFinite(R.v)?[Le(R.u,0,T),Le(R.v,0,T)]:S[A]}l.spots=y;for(let A of["rug","bed","bowl","plant","lamp"])b[A]&&(b[A].position.x=y[A][0],b[A].position.z=y[A][1]);r.position.set(y.lamp[0],1.42,y.lamp[1]),l.bed={u:y.bed[0],v:y.bed[1],r:.9},l.obstacles=[{id:"bowl",u:y.bowl[0],v:y.bowl[1],r:.42},{id:"plant",u:y.plant[0],v:y.plant[1],r:.3},{id:"lamp",u:y.lamp[0],v:y.lamp[1],r:.26}],p.place(y.deco[0],y.deco[1]),p.solid&&l.obstacles.push({id:"deco",u:y.deco[0],v:y.deco[1],r:p.solid})}function _(){let M=Ki[l.tod]||Ki.day,T=l.n;e.color.set(M.hemi[0]),e.groundColor.set(M.hemi[1]),e.intensity=M.hemi[2],n.color.set(M.sun[0]),n.intensity=M.sun[1];let b=new C(...M.sun[2]).normalize();n.position.set(T/2,0,T/2).addScaledVector(b,24),s.position.set(T/2,1,T/2).add(new C(-b.x,.5,-b.z).multiplyScalar(10)),s.intensity=M.fill,r.intensity=M.lamp,l.lampShade&&(l.lampShade.emissiveIntensity=M.glow),x()}l.tint=()=>{let M=y=>{let A=new Tt(y.hemi[0]),R=new Tt(y.hemi[1]),D=new Tt(y.sun[0]);return L=>(A[L]+R[L])*.5*y.hemi[2]+D[L]*y.sun[1]*.3},T=M(Ki[l.tod]||Ki.day),b=M(Ki.day),S=y=>Math.min(1,T(y)/b(y));return new Tt(S("r"),S("g"),S("b"))},l.set=M=>{l.room=M;let T=Le(Math.round(M.n)||5,3,12),b=l.keys,S=JSON.stringify,y=S([T,M.wall,M.floor]),A=S([M.rug,M.bed]),R=S([M.view||""]),D=S([T,M.season||null]),L=!1;if(b.shell!==y&&(l.n=T,m(M),b.shell=y,L=!0),(b.items!==A||!l.items)&&(v(M),b.items=A,L=!0),b.view!==R){b.view=R,l.viewImg=null,L=!0;let G=R;M.view&&fa(M.view,B=>{b.view===G&&(l.viewImg=B,x(),l.dirty=!0)})}b.season!==D&&(b.season=D,p.set(M.season||null,l.walls,l.n,Zi)),l.weather=M.season&&M.season.weather||null,w(M.spots),M.tod&&M.tod!==l.tod&&(l.tod=M.tod,L=!0),L&&_(),l.setPhoto(M.photo||null),l.dirty=!0},l.setTod=M=>{M&&M!==l.tod&&Ki[M]&&(l.tod=M,_(),l.dirty=!0)},l.setBowl=M=>{l.filled=!!M,l.food&&(l.food.visible=l.filled),l.dirty=!0},l.setPhoto=M=>{let T=l.frame;if(!T||l.keys.frame===M||(l.keys.frame=M,T.mat.map&&(T.mat.map.dispose(),T.mat.map=null,T.mat.needsUpdate=!0),T.g.visible=!1,!M))return;let b=new Image;b.onload=()=>{if(l.keys.frame!==M||l.frame!==T)return;let S=document.createElement("canvas"),y=Math.min(b.naturalWidth,b.naturalHeight)||1;S.width=S.height=256;try{S.getContext("2d").drawImage(b,(b.naturalWidth-y)/2,(b.naturalHeight-y)/2,y,y,0,0,256,256)}catch{return}let A=new wi(S);A.colorSpace=Ze,T.mat.map=A,T.mat.needsUpdate=!0,T.g.visible=!0,l.dirty=!0},b.onerror=()=>{},b.src=M};let P=-1;return l.update=(M,T,b,S,y)=>{let A=l.n,R=b.position,D=.35,L=!1;l.walls.forEach((K,q)=>{K.show=q===0?R.x>D:q===1?R.z>D:q===2?R.x<A-D:R.z<A-D;let lt=K.show?1:0;Math.abs(K.k-lt)>.002?(K.k=y||S?lt:pe(K.k,lt,Kn(M,12)),L=!0):K.k=lt,K.g.scale.y=Math.max(.001,K.k),K.g.visible=K.k>.01});for(let K of l.posts){let q=Math.max(K.a.k,K.b.k);K.m.scale.y=Math.max(.001,q),K.m.visible=q>.01}let G=new Date,B=G.getMinutes();if(l.clock&&B!==P){P=B;let K=G.getHours()%12+B/60;l.clock.min.rotation.z=-B/60*Math.PI*2,l.clock.hour.rotation.z=-K/12*Math.PI*2,L=!0}return l.weather&&!S&&(l.wAcc+=M,l.wAcc>.06&&(l.wAcc=0,g(T))),p.update(M,T,b,S)&&(L=!0),l.dirty&&(l.dirty=!1,L=!0),L},l.framePts=()=>{let M=l.n,T=[],b=Zi+.12;for(let D of[-Ae,M+Ae])for(let L of[-Ae,M+Ae])T.push(new C(D,-sh,L));let[S,y,A,R]=l.walls;return S&&S.show&&T.push(new C(-Ae,b,-Ae),new C(-Ae,b,M+Ae)),y&&y.show&&T.push(new C(-Ae,b,-Ae),new C(M+Ae,b,-Ae)),A&&A.show&&T.push(new C(M+Ae,b,-Ae),new C(M+Ae,b,M+Ae)),R&&R.show&&T.push(new C(-Ae,b,M+Ae),new C(M+Ae,b,M+Ae)),T},l.dispose=()=>{Ti(l.shell,d),Ti(l.items,d),p.dispose(),l.frame&&l.frame.mat.map&&l.frame.mat.map.dispose(),f.dispose(),i.remove(e,n,n.target,s,s.target,r),n.shadow.map&&n.shadow.map.dispose()},l}var Vr=24,vs=45*qi,pa=30*qi,zd=6*qi,Od=80*qi,hi=1.6,k_=.7;function kd(i){let t=new cn(Vr,1,1,160),e=new cn(Vr,1,1,400),n=new C,s=new C,r=new C,o=new C,a=Math.tan(Vr*qi/2),c={cam:t,az:vs,el:pa,z:0,W:1,H:1,cur:{az:vs,el:pa,d:30,t:new C(2.5,1.2,2.5),ready:!1},fit:{c:new C,d:30},pad:{x:12,top:16,bottom:22}},h=(d,l,p)=>p.set(Math.sin(d)*Math.cos(l),Math.sin(l),Math.cos(d)*Math.cos(l));c.resize=(d,l)=>{c.W=Math.max(1,d),c.H=Math.max(1,l),t.aspect=c.W/c.H,t.updateProjectionMatrix()},c.orbit=(d,l)=>{c.az+=d,c.el=Le(c.el+l,zd,Od)},c.turn=d=>{let l=Math.round((c.az-vs)/(Math.PI/2));c.az=vs+(l+(d>0?1:-1))*Math.PI/2},c.setView=(d,l)=>{d!=null&&(c.az=d),l!=null&&(c.el=Le(l,zd,Od))},c.snap=()=>{c.cur.ready=!1},c.quarter=()=>(Math.round((vs-c.az)/(Math.PI/2))%4+4)%4,c.setQuarter=d=>{c.az+=Yi(vs-(Math.round(+d||0)%4+4)%4*Math.PI/2,c.az),c.el=pa};function u(d,l){let p=i.framePts(),x=i.n,g=c.fit.c.set(x/2,3.35*.3,x/2),m=1-2*c.pad.x/c.W,v=1-2*c.pad.top/c.H,w=1-2*c.pad.bottom/c.H;e.aspect=c.W/c.H,e.updateProjectionMatrix(),h(d,l,o);let _=30;for(let P=0;P<3;P++){let M=2,T=300,b=0,S=0,y=0,A=0,R=D=>{e.position.copy(g).addScaledVector(o,D),e.lookAt(g),e.updateMatrixWorld(),b=y=9,S=A=-9;for(let L of p)n.copy(L).project(e),b=Math.min(b,n.x),S=Math.max(S,n.x),y=Math.min(y,n.y),A=Math.max(A,n.y);return b>=-m&&S<=m&&y>=-w&&A<=v};for(let D=0;D<18;D++){let L=(M+T)/2;R(L)?T=L:M=L}_=T,R(_),s.setFromMatrixColumn(e.matrixWorld,0),r.setFromMatrixColumn(e.matrixWorld,1),g.addScaledVector(s,(b+S)/2*_*a*e.aspect).addScaledVector(r,((y+A)/2-(v-w)/2)*_*a)}return c.fit.d=_,c.fit}let f=new C;return c.update=(d,l,p)=>{let x=u(c.az,c.el),g=Math.min(x.d,hi*1.05/(2*a*(c.W/c.H)*.54)),m=Le(c.z,0,1),v=c.cur,w=Math.exp(pe(Math.log(x.d),Math.log(g),m));f.copy(x.c).lerp(n.set(l.u,hi*k_+(l.y||0),l.v),m);let _=v.ready&&!p?Kn(d,9):1,P=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;v.az=pe(v.az,c.az,_),v.el=pe(v.el,c.el,_),v.d=pe(v.d,w,_),v.t.lerp(f,_),v.ready=!0,h(v.az,v.el,o),t.position.copy(v.t).addScaledVector(o,v.d),t.lookAt(v.t),t.updateMatrixWorld();let M=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;return Math.abs(M-P)>1e-4||Math.abs(c.az-v.az)>.001||Math.abs(w-v.d)>.001},c.yawFrom=(d,l)=>Math.atan2(t.position.x-d,t.position.z-l),c.elevFrom=(d,l,p)=>Math.atan2(t.position.y-l,Math.hypot(t.position.x-d,t.position.z-p)),c.project=(d,l,p,x)=>{n.set(d,l,p).applyMatrix4(t.matrixWorldInverse);let g=-n.z;return n.applyMatrix4(t.projectionMatrix),x.x=(n.x+1)/2*c.W,x.y=(1-n.y)/2*c.H,x.z=g,x},c.ppu=d=>c.H/(2*a*Math.max(.5,d)),c.depthOf=(d,l,p)=>-n.set(d,l,p).applyMatrix4(t.matrixWorldInverse).z,c.turned=()=>Math.abs(Yi(c.az,vs))>.05||Math.abs(c.el-pa)>.05,c}var Nh={};Oh(Nh,{PET_ID_LAYER:()=>ga,__dbg:()=>Wy,disposePet3D:()=>Ua,makePet3D:()=>Lh,petGain:()=>Dh,petIdMaterial:()=>Xr,posePet:()=>Na,rollOffset:()=>Uh,setPetGain:()=>Fh,setPetTint:()=>Ph,setPetView:()=>rf});function Gd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Se,h=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,u),h+=l}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let l=i[d].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+u);u+=i[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Vd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let l=[];for(let x=0;x<o[u].length;++x)l.push(o[u][x][d]);let p=Vd(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Vd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ce(o,e,n),c=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let f=c/e;for(let d=0,l=u.count;d<l;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);a.setComponent(d+f,p,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var ma=md.smoothstep,Wd="#3A2A3A",V_=.0085,oh=.42,G_=.05,ah=.3,Gr=.7,Xd=(i,t,e)=>Math.min(e,Math.max(t,i)),H_=i=>Xd(i||0,0,1),qd=(()=>{let i=Hr(Wd);return`vec3( ${(i[0]/255).toFixed(4)}, ${(i[1]/255).toFixed(4)}, ${(i[2]/255).toFixed(4)} )`})(),W_=`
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
`.replace("__LIT__",oh.toFixed(3)).replace("__SHADE__",G_.toFixed(3)).replace("__FILL__",ah.toFixed(3)).replace("__VIEW__","0.7");var X_=`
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
	outgoingLight = diffuseColor.rgb * pow( petL, vec3( ${Gr.toFixed(3)} ) );
}
`;var ga=2;function Hr(i){i=String(i).replace("#",""),i.length===3&&(i=i.split("").map(e=>e+e).join(""));let t=parseInt(i,16);return[t>>16&255,t>>8&255,t&255]}function Yd(i,t,e){return"#"+[i,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}function Zd(i,t,e){let n=Hr(i),s=Hr(t);return Yd(n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e,n[2]+(s[2]-n[2])*e)}function Y_(i){let[t,e,n]=Hr(i).map(s=>(s/=255,s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)));return .2126*t+.7152*e+.0722*n}var Z_=(i,t)=>Zd(i,"#ffffff",t);function K_(i,t,e){let n=i.attributes.normal,s=new C,r=new C;for(let o=0;o<=e;o++){let a=o*(t+1),c=a+t;if(o===0||o===e){for(let h=a;h<=c;h++)n.setXYZ(h,0,o===0?1:-1,0);continue}s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z)}}function J_(i,t,e,n){let s=new He(1,i,t),r=s.attributes.position,o=new C,a=new Tt,c=n?new Float32Array(r.count*3):null;for(let h=0;h<r.count;h++)if(o.fromBufferAttribute(r,h).normalize(),n&&(n(o.x,o.y,o.z,a),a.toArray(c,h*3)),e){let u=e(o.x,o.y,o.z);r.setXYZ(h,o.x*u,o.y*u,o.z*u)}return n&&s.setAttribute("color",new Ce(c,3)),s}function $_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=Math.sqrt(1-r*r),a=s*n+t+.3*Math.sin(s*7.3+t);e.push([o*Math.cos(a),r,o*Math.sin(a)])}return e}function Q_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let o=0;o<i;o++){let a=1-2*(o+.5)/i,c=Math.sqrt(1-a*a),h=o*n+t;e.push([c*Math.cos(h),a,c*Math.sin(h)])}let s=Math.sqrt(4*Math.PI/(.866*i))*.62,r=Math.cos(Math.min(3,s));return(o,a,c)=>{let h=.3;for(let u of e){let f=o*u[0]+a*u[1]+c*u[2];if(f>r){let d=Math.acos(Math.min(1,f))/s,l=1-d*d;l>h&&(h=l)}}return Math.sqrt(h)}}function j_(i){let t=i?54:73,e=Math.PI*(3-Math.sqrt(5)),n=[];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*e+.13*Math.sin(r*5.1),h=new C(a*Math.cos(c),o,a*Math.sin(c)),u=new C(-Math.sin(c),0,Math.cos(c));n.push({center:h,east:u,north:new C().crossVectors(u,h),phase:r*e})}let s=new C;return(r,o,a)=>{s.set(r,o,a);let c=0,h=0;for(let{center:u,east:f,north:d,phase:l}of n){let p=1-s.dot(u);if(p>=.12)continue;c+=Math.exp(-p*(i?70:89));let x=Math.atan2(s.dot(d),s.dot(f))+l,g=Math.sqrt(2*p)-(.123+.036*Math.cos(x));h=Math.max(h,Math.exp(-g*g/.0017)*(.5+.5*Math.sin(x)))}return{r:1+.088*c-.021*h,v:.93+.07*Math.min(1,c)-.07*h}}}function ty(i,t,e,n,s,r,o=.18){let a=(i-e)/s,c=(t-n)/r;return 1-ma(a*a+c*c,1-o,1+o)}function ey(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,h=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)),u=i-e-o*h,f=t-n-a*h;return Math.sqrt(u*u+f*f)}function Kd(i,t,e,n,s){let r=new bn(e.map(a=>new C(...a))),o=new De(new ci(r,8,n,5,!1),s);return t.add(o),o}function ny(i,t,e,n,s){Kd(i,t,e,n,s);for(let r of[e[0],e[e.length-1]])i.dot(t,s,r[0],r[1],r[2],n,n,n)}function iy(i,t,e){let n=i.geometry=i.geometry.clone(),s=n.attributes.position,r=n.attributes.normal,o=i.position,a=i.scale,c=new C,h=new C;for(let u=0;u<s.count;u++)c.set((o.x+s.getX(u)*a.x)/t[0]**2,(o.y+s.getY(u)*a.y)/t[1]**2,(o.z+s.getZ(u)*a.z)/t[2]**2).normalize(),h.set(r.getX(u)/a.x,r.getY(u)/a.y,r.getZ(u)/a.z).normalize().lerp(c,e).normalize(),r.setXYZ(u,h.x*a.x,h.y*a.y,h.z*a.z);return i}function sy(i,t,e,n,s){let r=new bn(i.map(f=>new C(...f))),o=new ci(r,t,1,e,!1),a=o.attributes.position,c=o.attributes.normal,h=[],u=new Tt;for(let f=0;f<=t;f++){let d=f/t,l=r.getPointAt(d);for(let p=0;p<=e;p++){let x=f*(e+1)+p,g=n(d,p/e);a.setXYZ(x,l.x+c.getX(x)*g,l.y+c.getY(x)*g,l.z+c.getZ(x)*g),s(d,p/e,u),u.toArray(h,x*3)}}o.setAttribute("color",new Qt(h,3)),o.computeVertexNormals();for(let f=0;f<=t;f++){let d=f*(e+1),l=d+e,p=c.getX(d)+c.getX(l),x=c.getY(d)+c.getY(l),g=c.getZ(d)+c.getZ(l),m=Math.hypot(p,x,g)||1;c.setXYZ(d,p/m,x/m,g/m),c.setXYZ(l,p/m,x/m,g/m)}return o}function ry(i,t,e){i.updateMatrixWorld(!0);let n=new ae,s=new ae,r=new Set;for(let c of t){s.copy(c.matrixWorld).invert();let h=new Map,u=[],f=d=>{for(let l of d.children)if(!(t.has(l)||e.has(l))){if(l.isMesh){let p=l.geometry.clone();r.add(l.geometry),p.applyMatrix4(n.multiplyMatrices(s,l.matrixWorld)),p.deleteAttribute("uv"),rh(p,l.userData.pid);let x=l.material.uuid+(p.attributes.color?"|c":"");h.has(x)||h.set(x,{mat:l.material,geos:[]}),h.get(x).geos.push(p.index?p:p.setIndex([...Array(p.attributes.position.count).keys()])),u.push(l)}f(l)}};f(c);for(let d of u)d.removeFromParent();for(let{mat:d,geos:l}of h.values()){let p=l.length===1?l[0]:Gd(l,!1);l.length>1&&l.forEach(g=>g.dispose());let x=new De(p,d);x.castShadow=!d.transparent,x.receiveShadow=!1,c.add(x)}}let o=[];i.traverse(c=>{c!==i&&!c.isMesh&&!t.has(c)&&c.children.length===0&&o.push(c)}),o.forEach(c=>c.removeFromParent());for(let c of e)c.traverse(h=>{h.isMesh&&(r.add(h.geometry),h.geometry=rh(h.geometry.clone(),h.userData.pid))});let a=new Set;i.traverse(c=>{c.geometry&&a.add(c.geometry)});for(let c of r)a.has(c)||c.dispose()}function Jd(i){let t=new Set;i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose());let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n)t.has(s)||(t.add(s),s.dispose())}),i.removeFromParent()}function oy(i){let t=(e,n)=>{n=e.userData.pid??n,e.isMesh&&(e.userData.pid=n);for(let s of e.children)t(s,n)};t(i,1)}function rh(i,t){return i.setAttribute("pid",new Ce(new Float32Array(i.attributes.position.count).fill(t||1),1)),i}function ay(i,t){let e=new C,n=new C,s=new C;for(let r of i.children){if(!r.isMesh||!r.material.isMeshToonMaterial)continue;let o=r.geometry,a=o.attributes.position,c=o.attributes.normal;o.setAttribute("normal0",c.clone());for(let h=0;h<a.count;h++){e.set(a.getX(h)/t[0],a.getY(h)/t[1],a.getZ(h)/t[2]).normalize();let u=.9*ma(e.z,0,.45)*(1-ma(e.y,.55,.9));u<=0||(n.fromBufferAttribute(c,h).lerp(s.set(e.x*.4,.3,1).normalize(),u).normalize(),c.setXYZ(h,n.x,n.y,n.z))}}}var Hd=new Tt;function $d(i,t){let e=i.userData.ink;if(e){e.uTint.value.copy(t),Hd.setRGB(Math.pow(t.r,Gr),Math.pow(t.g,Gr),Math.pow(t.b,Gr));for(let n of i.userData.flats||[])n.mat.color.copy(n.base).multiply(Hd)}}function Qd(i,t,e,n,s,r=0){let o=a=>Math.PI/Math.max(.001,(i[a]+t[a])*.5*e+oh*n[a]*s+ah*r);return new Tt(o("r"),o("g"),o("b"))}function jd(i,t){let e=i.userData.ink;e&&e.uGain.value.copy(t)}var zn={TOON_PARS:W_,SOFT_MAIN:q_,INK_MAIN:X_,INK_GLSL:qd,INK:Wd,LINE_W:V_,SOFT:Gr,LIT:oh,FILL:ah,SS:ma,clamp:Xd,clamp01:H_,rgb:Hr,hex:Yd,mixHex:Zd,lumHex:Y_,lightenHex:Z_,fixSeam:K_,ball:J_,sphereDots:$_,puffField:Q_,fleeceField:j_,ell:ty,seg:ey,stroke:Kd,arc:ny,faceNormals:iy,tube:sy,bake:ry,stampPids:oy,pidAttr:rh,flattenFace:ay};var{TOON_PARS:cy,SOFT_MAIN:ly,INK_MAIN:hy,INK_GLSL:uy,INK:dy,LINE_W:ef,mixHex:fy}=zn;var py=`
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
`;function xa(i,t,e,n){let s=new Fr(Object.assign({toneMapped:!1},i));return s.userData.line=!!e,n&&(s.defines=Object.assign(s.defines||{},{PET_DEPTH_INK:""})),s.onBeforeCompile=r=>{r.uniforms.uGain=t.uGain,r.fragmentShader=r.fragmentShader.replace("#include <lights_toon_pars_fragment>",cy).replace("#include <opaque_fragment>",ly+(e?hy:"")+"#include <opaque_fragment>"),e&&(Object.assign(r.uniforms,{tId:t.tId,uInv:t.uInv,uR:t.uR,uTint:t.uTint,uZk:t.uZk}),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>"+py))},s.customProgramCacheKey=()=>"uchinoko3-toon"+(e?"-ink":"")+(n?"-z":""),s}var tf=null;function Xr(){return tf||(tf=new In({side:We,uniforms:{uZ:{value:new At(0,1)}},vertexShader:`attribute float pid;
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
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }`}))}function nf(i=1){let t={tId:{value:null},uInv:{value:new At(1,1)},uR:{value:0},uTint:{value:new Tt(1,1,1)},uThick:{value:ef},uGain:{value:new Tt(1,1,1)},uZk:{value:.02}},e=[],n=new Map,s=new He(1,16,12),r=new He(1,10,8),o={ink:t,flats:e,sphere:s,tiny:r,seg:a=>Math.max(8,Math.round(a*i/2)*2),std(a,c=.9,h=0,u=!0){let f=a+"|"+u;return n.has(f)||n.set(f,xa({color:a},t,u)),n.get(f)},plain(a){return o.std(a,.9,0,!1)},flat(a,c=1){let h="flat|"+a+"|"+c;if(!n.has(h)){let u=new Rn({color:a,transparent:c<1,opacity:c,depthWrite:c>=1,toneMapped:!1});n.set(h,u),e.push({mat:u,base:u.color.clone()})}return n.get(h)},paint:xa({vertexColors:!0},t,!0),cloth:xa({vertexColors:!0,side:We},t,!0),skin:xa({vertexColors:!0},t,!0,!0),add(a,c,h,u=0,f=0,d=0,l=1,p=l,x=l){let g=new De(c,h);return g.position.set(u,f,d),g.scale.set(l,p,x),g.castShadow=!0,g.receiveShadow=!1,a.add(g),g},oval(a,c,h,u,f,d,l,p){return o.add(a,s,c,h,u,f,d,l,p)},dot(a,c,h,u,f,d,l,p){return o.add(a,r,c,h,u,f,d,l,p)},group(a,c=0,h=0,u=0,f){let d=new xe;return d.position.set(c,h,u),f&&(d.name=f),a.add(d),d}};return o}function sf(i,t){let e=new Map,n=(o,a)=>(o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uThick:t.uThick,uTint:t.uTint,tId:t.tId,uInv:t.uInv,uR:t.uR}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb *= uTint;`)},o.customProgramCacheKey=()=>a?"uchinoko3-hull-n0":"uchinoko3-hull",o),s=(o,a)=>{let c=(o.vertexColors?"paint":o.color.getHexString())+(a?"|n0":"");return e.has(c)||e.set(c,n(o.vertexColors?new Rn({vertexColors:!0,side:on,toneMapped:!1}):new Rn({color:fy("#"+o.color.getHexString(),dy,.5),side:on,toneMapped:!1}),a)),e.get(c)},r=[];i.traverse(o=>{!o.isMesh||!o.material.isMeshToonMaterial||(o.layers.enable(ga),o.material.userData.line&&r.push(o))});for(let o of r){let a=s(o.material,!!o.geometry.attributes.normal0),c;o.isSkinnedMesh?(c=new tr(o.geometry,a),c.bind(o.skeleton,o.bindMatrix),c.frustumCulled=!1):c=new De(o.geometry,a),c.name="line",c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},o.add(c)}}function rf(i,t,e,n,s,r=.9,o=0,a=1,c=.034){let h=i.userData.ink;if(!h)return;let u=Math.max(ef*i.scale.x,r/Math.max(1e-6,s));h.uThick.value=u,h.uR.value=t?1.25*u*s:0,h.tId.value=t,h.uInv.value.set(1/Math.max(1,e),1/Math.max(1,n));let f=Math.max(.001,a-o);Xr().uniforms.uZ.value.set(o,1/f),h.uZk.value=Math.max(3.6/255,c*i.scale.x/f)}var Sn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function $n(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,h=Math.sqrt(o*o+a*a+c*c);if(h<1e-5)return-Math.min(n,s,r);let u=o/n,f=a/s,d=c/r;return h*(h-1)/Math.sqrt(u*u+f*f+d*d)}function ch(i,t,e,n,s,r,o){let a=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],u=a*a+c*c+h*h,f=r-o,d=u-f*f,l=1/u,p=i-n[0],x=t-n[1],g=e-n[2],m=p*a+x*c+g*h,v=m-u,w=p*u-a*m,_=x*u-c*m,P=g*u-h*m,M=w*w+_*_+P*P,T=m*m*u,b=v*v*u,S=Math.sign(f)*f*f*M;return Math.sign(v)*d*b>S?Math.sqrt(M+b)*l-o:Math.sign(m)*d*T<S?Math.sqrt(M+T)*l-r:(Math.sqrt(M*d*l)+m*f)*l-r}function Ji(i,t,e,n,s,r){let o=i(t+s,e-s,n-s),a=i(t-s,e-s,n+s),c=i(t-s,e+s,n-s),h=i(t+s,e+s,n+s),u=o-a-c+h,f=-o-a+c+h,d=-o+a-c+h,l=Math.sqrt(u*u+f*f+d*d)||1;return r[0]=u/l,r[1]=f/l,r[2]=d/l,r[3]=l/(4*s),r[4]=(o+a+c+h)*.25,r}function of(i,t,e,n,s=4){let r=[0,1,2].map(R=>Math.max(s,Math.ceil((e[R]-t[R])/n/s)*s)),o=r[0]+1,a=r[1]+1,c=o*a,h=r[2]+1,u=new Float32Array(c*h).fill(NaN),f=(R,D,L)=>{let G=R+D*o+L*c,B=u[G];return B!==B&&(B=u[G]=i(t[0]+R*n,t[1]+D*n,t[2]+L*n)),B},d=r[0],l=r[1],p=r[2],x=d*l,g=new Int32Array(x*p).fill(-1),m=[],v=(R,D,L)=>{R>=0&&D>=0&&L>=0&&R<d&&D<l&&L<p&&g[R+D*d+L*x]===-1&&m.push(R,D,L)};for(let R=0;R<=p;R+=s)for(let D=0;D<=l;D+=s)for(let L=0;L<=d;L+=s){let G=f(L,D,R)<0;if(L<d&&f(L+s,D,R)<0!==G){for(let B=L;B<L+s;B++)if(f(B+1,D,R)<0!==G){v(B,Math.min(D,l-1),Math.min(R,p-1));break}}if(D<l&&f(L,D+s,R)<0!==G){for(let B=D;B<D+s;B++)if(f(L,B+1,R)<0!==G){v(Math.min(L,d-1),B,Math.min(R,p-1));break}}if(R<p&&f(L,D,R+s)<0!==G){for(let B=R;B<R+s;B++)if(f(L,D,B+1)<0!==G){v(Math.min(L,d-1),Math.min(D,l-1),B);break}}}let w=[],_=new Float64Array(8),P=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],M=[[85,-1,0,0],[170,1,0,0],[51,0,-1,0],[204,0,1,0],[15,0,0,-1],[240,0,0,1]];for(;m.length;){let R=m.pop(),D=m.pop(),L=m.pop(),G=L+D*d+R*x;if(g[G]!==-1)continue;let B=0;for(let xt=0;xt<8;xt++)(_[xt]=f(L+(xt&1),D+(xt>>1&1),R+(xt>>2)))<0&&(B|=1<<xt);if(B===0||B===255){g[G]=-2;continue}let K=0,q=0,lt=0,$=0;for(let[xt,Pt]of P){if((B>>xt&1)===(B>>Pt&1))continue;let nt=_[xt]/(_[xt]-_[Pt]);K+=(xt&1)+((Pt&1)-(xt&1))*nt,q+=(xt>>1&1)+((Pt>>1&1)-(xt>>1&1))*nt,lt+=(xt>>2)+((Pt>>2)-(xt>>2))*nt,$++}g[G]=w.length/3,w.push(t[0]+(L+K/$)*n,t[1]+(D+q/$)*n,t[2]+(R+lt/$)*n);for(let[xt,Pt,nt,tt]of M){let dt=B&xt;dt!==0&&dt!==xt&&v(L+Pt,D+nt,R+tt)}}let T=[],b=0,S=new Float32Array(w),y=(R,D,L,G,B)=>{if(R<0||D<0||L<0||G<0){b++;return}if(B){let lt=D;D=G,G=lt}let K=(S[R*3]-S[L*3])**2+(S[R*3+1]-S[L*3+1])**2+(S[R*3+2]-S[L*3+2])**2,q=(S[D*3]-S[G*3])**2+(S[D*3+1]-S[G*3+1])**2+(S[D*3+2]-S[G*3+2])**2;K<=q?T.push(R,D,L,R,L,G):T.push(R,D,G,D,L,G)},A=(R,D,L)=>R<0||D<0||L<0||R>=d||D>=l||L>=p?-1:g[R+D*d+L*x];for(let R=0;R<p;R++)for(let D=0;D<l;D++)for(let L=0;L<d;L++){if(g[L+D*d+R*x]<0)continue;let G=u[L+D*o+R*c],B=u[L+1+D*o+R*c],K=u[L+(D+1)*o+R*c],q=u[L+D*o+(R+1)*c];G<0!=B<0&&y(A(L,D-1,R-1),A(L,D,R-1),A(L,D,R),A(L,D-1,R),!(G<0)),G<0!=K<0&&y(A(L-1,D,R-1),A(L-1,D,R),A(L,D,R),A(L,D,R-1),!(G<0)),G<0!=q<0&&y(A(L-1,D-1,R),A(L,D-1,R),A(L,D,R),A(L-1,D,R),!(G<0))}return b&&console.warn("meshSDF: \u3042\u306A\u304C \u3042\u308A\u307E\u3059",b),{pos:S,idx:new Uint32Array(T),holes:b}}function af(i,t,e,n=1){let s=[0,0,0,0,0];for(let r=0;r<n;r++)for(let o=0;o<i.length;o+=3){let a=i[o],c=i[o+1],h=i[o+2];Ji(t,a,c,h,e,s);let u=Math.max(-e*2,Math.min(e*2,s[4]/Math.max(.35,s[3])));i[o]=a-s[0]*u,i[o+1]=c-s[1]*u,i[o+2]=h-s[2]*u}}function cf(i,t,e,n){let{pos:s,idx:r}=i,o=s.length/3,a=new Float32Array(s.length),c=n?new Float32Array(s.length):null,h=[0,0,0,0,0],u=new Tt;for(let d=0;d<o;d++){let l=s[d*3],p=s[d*3+1],x=s[d*3+2];Ji(t,l,p,x,e,h),a[d*3]=h[0],a[d*3+1]=h[1],a[d*3+2]=h[2],n&&(n(l,p,x,h[0],h[1],h[2],u),u.toArray(c,d*3))}let f=new Se;return f.setAttribute("position",new Ce(s,3)),f.setAttribute("normal",new Ce(a,3)),c&&f.setAttribute("color",new Ce(c,3)),f.setIndex(new Ce(r,1)),f}var{SS:lf,mixHex:Ms,ball:qr,puffField:_a,stroke:ya}=zn,wn=1/150,Xe=Math.PI*2,Re=(i,t,e)=>new C(i,t,e),mf=Re(0,1,0),mh=Re(0,0,1),dh=i=>Ms(i,"#2A1E2A",.42),my=new ae,$i=[0,0,0,0,0];function On(i,t,e=mf){let n=t.clone().normalize(),s=new C().crossVectors(e,n);return s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),i.quaternion.setFromRotationMatrix(my.makeBasis(s,new C().crossVectors(n,s),n)),i}function Jr(i){let t=i.index.array,e=i.attributes.normal.array;for(let n=0;n<t.length;n+=3){let s=t[n+1];t[n+1]=t[n+2],t[n+2]=s}for(let n=0;n<e.length;n++)e[n]=-e[n];return i}function Qn(i,t=0,e=0,n=0){let s=i.attributes.position,r=i.attributes.normal,o=0;for(let a=0;a<s.count;a++)o+=r.getX(a)*(s.getX(a)-t)+r.getY(a)*(s.getY(a)-e)+r.getZ(a)*(s.getZ(a)-n);return o<0?Jr(i):i}function bs(i,t,e,n,s,r=24){let o=new De(new ci(new bn(e),r,n,8,!1),s);o.castShadow=!0,o.receiveShadow=!1,t.add(o);for(let a of[e[0],e[e.length-1]])i.dot(t,s,a.x,a.y,a.z,n,n,n);return o}function Ss(i,t,e=.004){let n=Math.max(.001,t-2*e),s=new ms(i,{depth:n,steps:1,curveSegments:10,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3});return s.translate(0,0,-n/2),s}function gh(i,t){let e=new yn,n=i/2,s=t/2;return e.moveTo(0,-s),e.bezierCurveTo(-n*.45,-s*.55,-n,-s*.15,-n,s*.35),e.bezierCurveTo(-n,s*.9,-n*.18,s*1.15,0,s*.52),e.bezierCurveTo(n*.18,s*1.15,n,s*.9,n,s*.35),e.bezierCurveTo(n,-s*.15,n*.45,-s*.55,0,-s),e}function gy(i,t=.42){let e=new yn;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](r*Math.cos(s),r*Math.sin(s))}return e.closePath(),e}function xy(i,t,e){let n=new yn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}function hf(i){let t=new yn;return i.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e,n)),t.closePath(),t}var va=i=>{let t=i/2;return[1-6*t*t+4*t*t*t,4*t*(1-t)]},lh=[0,.11,.22,.33,.4,.476,.57,.66,.75,.84,.92,1];function uf(i,t){let[e,n,s]=i.HR,r=i.kit,o=(c,h=new C)=>h.set(c.x/(e*e),c.y/(n*n),c.z/(s*s)).normalize(),a=(c,h)=>{let u=o(c);return{p:c.addScaledVector(u,h),n:u}};return{kit:r,g:t,a:e,b:n,c:s,Q:r.seg,sheet:i.sheet,eyes:i.eyes,nrm:o,toward:(c,h,u,f=0)=>{let d=Re(c,h,u).normalize();return a(Re(d.x*e,d.y*n,d.z*s),f)},arcAt:(c,h,u=0)=>{let f=Math.sqrt(1-(h/s)**2);return a(Re(e*f*Math.sin(c),n*f*Math.cos(c),h),u)},girth:c=>{let h=Math.sqrt(Math.max(.02,1-(c/n)**2));return[e*h,s*h]}}}var Kr=(i,t,e,n,s,r)=>Array.from({length:r},(o,a)=>i.arcAt(t+(e-t)*a/(r-1),n,s).p);function or(i,t,e,n,s,r,o,a={}){let c=t.length-1,h=i.sheet(c,e,(u,f)=>{let d=f*Xe,[l,p]=r(t[Math.round(u*c)],d);return Re(n*l*Math.sin(d),p,s*l*Math.cos(d))},(u,f,d)=>o(a.hard?Math.floor(u*c+1e-6):t[Math.round(u*c)],f*Xe,d),!0,{hard:!!a.hard});return Qn(h,0,a.cy??r(.3,0)[1],0)}function df(i,t,e,n,s,r,o=72,a={}){let c=[-1,-1,-.72,-.38,0,.38,.72,1,1],h=c.length-1,u=i.sheet(h,o,(f,d)=>{let l=Math.round(f*h),p=c[l],x=l===0||l===h,g=d*Xe,m=t+p*e,[v,w]=i.girth(m),_=x?-.012:n+s*Math.sqrt(1-p*p)+(a.bump?a.bump(g,p):0);return Re((v+_)*Math.sin(g),m,(w+_)*Math.cos(g))},(f,d,l)=>r(c[Math.min(h,Math.round(f*h))],d*Xe,l,Math.floor(d*o+1e-6)),!0,{hard:!!a.hard});return Qn(u,0,t,0)}function Yr(i,t,e,n,s,r,o={}){let a=n.length-1,c=[],h=[],u=[],f=.001,d=Re(0,0,0);for(let p of n){let x=t(p),g=t(Math.min(1,p+f)).sub(t(Math.max(0,p-f))).normalize(),m=new C().crossVectors(g,o.depth||mh).normalize(),v=new C().crossVectors(m,g).normalize();c.push(x),h.push(m),u.push(v),d.addScaledVector(x,1/n.length)}let l=i.sheet(a,s,(p,x)=>{let g=Math.round(p*a),[m,v]=e(n[g]),w=x*Xe;return c[g].clone().addScaledVector(h[g],m*Math.sin(w)).addScaledVector(u[g],v*Math.cos(w))},(p,x,g)=>r(o.hard?Math.floor(p*a+1e-6):n[Math.round(p*a)],x*Xe,g),!0,{hard:!!o.hard});return Qn(l,d.x,d.y,d.z)}var Ma=i=>t=>{let e=1-t,n=e*e*e,s=3*e*e*t,r=3*e*t*t,o=t*t*t;return Re(n*i[0][0]+s*i[1][0]+r*i[2][0]+o*i[3][0],n*i[0][1]+s*i[1][1]+r*i[2][1]+o*i[3][1],n*i[0][2]+s*i[1][2]+r*i[2][2]+o*i[3][2])};function fh(i,t,e,n,s,r={}){let o=i.kit,a=r.n||5,c=o.std(n),h=r.long||1,u=e*(r.dist||1.1);for(let f=0;f<a;f++){let d=Math.PI/2+f/a*Xe,l=o.dot(t,c,Math.cos(d)*u,Math.sin(d)*u,0,e,e*h,e*.45);h!==1&&(l.rotation.z=d-Math.PI/2)}o.dot(t,o.plain(s),0,0,e*.3,e*(r.core||.72),e*(r.core||.72),e*.4)}function ph(i,t,e){let n=i.kit,s=6,r=12,o=new Tt(e.c),a=e.stripes?e.stripes.map(l=>new Tt(l)):null,c=e.fat||1,h=l=>l<=.87?.014+(e.h-.014)*(l/.87):e.h*Math.sqrt(Math.max(0,1-((l-.87)/.13)**2)),u=l=>(.011+.021*Math.sin(Math.PI*Math.min(1,l/.92)**.8))*c,f=(l,p)=>{if(!a)return-Math.cos(l*Math.PI);let x=Math.min(.027/p,.8);return[-1,-(1+x)/2,-x,0,x,(1+x)/2,1][Math.round(l*s)]},d=i.sheet(r,2*s,(l,p)=>{let x=Math.round(p*2*s)%(2*s),g=x>s,m=f((g?2*s-x:x)/s,h(l));return Re(l*e.len,m*h(l),(g?-1:1)*u(l)*Math.sqrt(Math.max(0,1-m*m)))},(l,p,x)=>{if(!a)return x.copy(o);let g=Math.floor(p*2*s+1e-6)%(2*s);return x.copy(a[Math.floor((g>=s?2*s-1-g:g)/2)])},!0,{hard:!!a});Qn(d,e.len*.5,0,0);for(let l of[1,-1]){let p=n.add(t,d,a?n.paint:n.std(e.c));l<0&&(p.rotation.y=Math.PI)}if(n.oval(t,n.std(e.knotC),0,0,.012*c,e.knot,e.knot,e.knot*.8),e.knotDot&&n.dot(t,n.plain(e.knotDot),0,0,.012*c+e.knot*.78,e.knot*.4,e.knot*.4,.005),e.dots)for(let l of[1,-1])for(let[p,x,g]of[[.08,.02,.0133],[.093,-.033,.012]]){let m=p/e.len,v=h(m),w=u(m)*Math.sqrt(Math.max(0,1-(x/v)**2));n.dot(t,n.plain(e.dots),l*p,x,w+.001,g,g,.004)}}function hh(i,t){let e=i.toward(.47,.78,.41,t),n=i.kit.group(i.g,e.p.x,e.p.y,e.p.z);return On(n,e.n.clone().multiplyScalar(.55).add(Re(0,.1,.75))),n}function ff(i,t,e){let{kit:n}=i,s=.19;bs(n,i.g,Kr(i,-1.15,1.15,s,.008,30),.0145,n.std(t),40);for(let r of[-1,1]){let o=i.arcAt(r*.494,s,.01),a=n.group(i.g,o.p.x,o.p.y+.094,o.p.z-.012);a.rotation.set(-.14,0,-r*.1),a.userData.pid=5,e==="heart"?n.add(a,Ss(gh(.19,.175),.05,.016),n.std("#F0728E")):n.add(a,Ss(gy(.094),.042,.011),n.std("#FFE08A"))}}var gf={ribbon(i,t){let e=hh(i,.03);e.rotateZ(-.24),ph(i,e,{len:.13,h:.067,c:t.c,dots:t.d,knot:.037,knotC:Ms(t.c,"#FFFFFF",.25)})},hishi(i){let t=hh(i,.03);t.rotateZ(-.24),ph(i,t,{len:.137,h:.073,c:"#FFFFFF",stripes:["#8CC26A","#FFFFFF","#F497B0"],knot:.037,knotC:"#FFFFFF",knotDot:"#F497B0"})},flowerpin(i){let t=hh(i,.022);fh(i,t,.04,"#F9C6D3","#E8869E",{long:1.42,dist:1.33,core:.67})},flower(i,t){let e=i.kit,n=.19,s={mix:{petals:["#F7A9C4","#FFFFFF","#C9B6F2","#FFD27A"],center:"#F5C04A",r:.0293},sun:{petals:["#F7C843"],center:"#8B5A2B",r:.032},sakura:{petals:["#F9C6D3","#FBD9E2"],center:"#E8869E",r:.0293}}[t.set]||{petals:["#F7A9C4"],center:"#F5C04A",r:.0293};bs(e,i.g,Kr(i,-1.36,1.36,n,.008,28),.009,e.plain("#6FB583"),36);for(let r=-3;r<=3;r++){let o=i.arcAt(r*.4,n,.02),a=e.group(i.g,o.p.x,o.p.y,o.p.z);On(a,o.n.clone().add(Re(0,0,.35))),a.userData.pid=(r+3)%2?5:4,fh(i,a,s.r*(Math.abs(r)===3?.88:1),s.petals[(r+3)%s.petals.length],s.center)}for(let r=-2.5;r<=2.5;r++){let o=i.arcAt(r*.4,n-.04,.012),a=e.dot(i.g,e.std("#7CC28F"),o.p.x,o.p.y,o.p.z,.034,.017,.012);On(a,o.n),a.rotateZ(r>0?-.5:.5)}},heartband(i){ff(i,"#F7A9C4","heart")},starband(i){ff(i,"#7EC4E8","star")},oni(i){let t=i.kit,e=.19,n=new Tt("#F5C843"),s=new Tt("#C98A2A");bs(t,i.g,Kr(i,-1.15,1.15,e,.008,30),.0165,t.std("#E8505A"),40);let r=[0,.1,.21,.29,.39,.49,.57,.68,.8,.9,1];for(let o of[-1,1]){let a=Yr(i,u=>Re(-o*.045*u*u,.245*u,0),u=>{let f=.058*(1-u)**.8;return[f,f*.86]},r,14,(u,f,d)=>d.copy(u===2||u===5?s:n),{hard:!0}),c=i.arcAt(o*.45,e,.004),h=t.group(i.g,c.p.x,c.p.y-.012,c.p.z);h.rotation.x=-.1,h.userData.pid=5,t.add(h,a,t.paint)}},usagi(i){let t=i.kit,e=.19,n=qr(i.Q(28),i.Q(20));bs(t,i.g,Kr(i,-1.08,1.08,e,.008,28),.0165,t.std("#FFFFFF"),36);for(let s of[-1,1]){let r=i.arcAt(s*.28,e,0),o=t.group(i.g,r.p.x,r.p.y-.01,r.p.z-.005);o.rotation.set(-.1,0,-s*.21),o.userData.pid=5,t.add(o,n,t.std("#FFFFFF"),0,.21,0,.078,.213,.036),t.oval(o,t.plain("#F9C6D3"),0,.22,.027,.04,.147,.014)}},tiara(i){let t=i.kit,e=.17,n="#E4E8F2";bs(t,i.g,Kr(i,-.92,.92,e,.008,24),.0165,t.std(n),32);let s=i.arcAt(0,e,.006),r=t.group(i.g,0,s.p.y-.014,s.p.z+.004);r.rotation.x=-.12,r.userData.pid=5,t.add(r,Ss(hf([[-.067,0],[.067,0],[.04,.094],[0,.03],[-.04,.094]]),.018,.004),t.std(n));let o=t.add(r,new sa(1,0),t.std("#C9B6F2"),0,.118,.004,.032,.046,.02);o.userData.pid=4;for(let a of[-1,1]){let c=i.arcAt(a*.39,e,.016).p;t.dot(i.g,t.std("#F7A9C4"),c.x,c.y,c.z,.017,.017,.017).userData.pid=5}},hachimaki(i){let{kit:t,a:e,b:n,c:s}=i,r=.173,o=.2326,a=.04,c=new Tt("#FFFFFF"),h=new Tt("#E0969B"),u=P=>{let M=Math.sin(P),T=Math.cos(P),b=M*M/(e*e)+T*T/(s*s)+o*o*T*T/(n*n),S=2*r*o*T/(n*n),y=r*r/(n*n)-1,A=(-S+Math.sqrt(S*S-4*b*y))/(2*b);return Re(A*M,r+o*A*T,A*T)},f=[[1,0],[.78,0],[.4,0],[0,0],[-.4,0],[-.78,0],[-1,0],[-1,1],[1,1]],d=f.length,l=new C,p=new C,x=i.sheet(d,72,(P,M)=>{let[T,b]=f[Math.round(P*d)%d],S=u(M*Xe);return i.nrm(S,l),p.copy(mf).addScaledVector(l,-l.y).normalize(),S.addScaledVector(l,b?.004:.02+.006*(1-T*T)).addScaledVector(p,T*a)},(P,M,T)=>{let b=Math.floor(P*d+1e-6);return T.copy(b===0||b===5?h:c)},!0,{loop:!0,hard:!0});t.add(i.g,Qn(x,0,r,0),t.paint);let g=u(0),m=i.nrm(g);On(t.dot(i.g,t.plain("#E0474C"),g.x+m.x*.0262,g.y+m.y*.0262,g.z+m.z*.0262,.037,.037,.004),m);let v=u(1.85),w=i.nrm(v),_=v.clone().addScaledVector(w,.032);t.oval(i.g,t.std("#FFFFFF"),_.x,_.y,_.z,.03,.03,.026).userData.pid=5;for(let[P,M,T]of[[.22,-.5,.125],[-.38,-.55,.11]]){let b=w.clone().multiplyScalar(.85).add(Re(0,P,M)).normalize(),S=new C().crossVectors(mh,b).normalize(),y=new C().crossVectors(b,S).normalize(),A=i.sheet(6,4,(R,D)=>{let L=Math.round(D*4)%4,G=_.clone().addScaledVector(b,R*T);return G.y-=.03*R*R,G.addScaledVector(S,(L===0||L===3?1:-1)*.02).addScaledVector(y,(L<2?1:-1)*.0045)},(R,D,L)=>L.copy(c),!0);t.add(i.g,Qn(A,_.x+b.x*T*.5,_.y+b.y*T*.5,_.z+b.z*T*.5),t.cloth).userData.pid=5}},crown(i,t){let e=i.kit,n=e.group(i.g,0,.283,.05),s=.15,r=.05,o=.1,a=.185,c=.16,h=.014,u=5,f=60,d=t.gem==="heart";n.rotation.x=.1;let l=_=>{let P=(_*u%1+1)%1,M=(_%1+1)%1;return o+((M<.1||M>.9?a*1.14:a)-o)*Math.abs(1-2*P)},p=new Tt("#F5C843"),x=new Tt("#F7D774"),g=new Tt("#D9A92F"),m=(_,P,M)=>{let T=_.length-1;return i.sheet(T,f,(b,S)=>{let y=Math.round(b*T),A=_[y](S),R=s+c*Math.max(0,A)+P[y],D=S*Xe;return Re(R*Math.sin(D),A,R*Math.cos(D))},(b,S,y)=>M(Math.floor(b*T+1e-6),y),!0,{hard:!0})};e.add(n,Qn(m([()=>-.03,()=>r,l],[0,0,0],(_,P)=>P.copy(_?p:x)),0,.05,0),e.paint),e.add(n,Jr(Qn(m([l,()=>-.03],[-h,-h],(_,P)=>P.copy(g)),0,.05,0)),e.paint);let v=m([l,l],[0,-h],(_,P)=>P.copy(p));v.attributes.normal.getY(0)<0&&Jr(v),e.add(n,v,e.paint);for(let _=0;_<u;_++){let P=_/u,M=l(P),T=s+c*M-h/2,b=P*Xe;e.dot(n,e.std(d&&!_?"#F0728E":"#FFFFFF"),T*Math.sin(b),M+.014,T*Math.cos(b),.021,.021,.021).userData.pid=5}let w=_=>s+c*_;if(d){let _=e.add(n,Ss(gh(.086,.08),.022,.007),e.std("#F0728E"),0,.096,w(.096)+.004);_.rotation.x=c,_.userData.pid=5}else{e.dot(n,e.std(t.gem||"#E8505A"),0,.096,w(.096)+.002,.03,.03,.013).userData.pid=5;for(let _ of[-1,1]){let P=_*.68;e.dot(n,e.plain("#6FABE3"),w(.025)*Math.sin(P),.025,w(.025)*Math.cos(P),.0165,.0165,.007).rotation.y=P}}},beret(i,t){let e=i.kit,n=e.group(i.g,-.035,.33,.085);n.rotation.set(.14,0,.21),e.add(n,qr(i.Q(36),i.Q(20),(s,r)=>r<0?1-.3*r*r:1),e.std(t.c),0,0,0,.215,.07,.19),ya(e,n,[[0,.062,0],[.006,.086,0],[.022,.1,0]],.009,e.plain(dh(t.c)))},beanie(i,t){let e=i.kit,n=new Tt(t.c),s=t.s?new Tt(t.s):null,r=.2,o=.4,[a,c]=i.girth(r),h=_a(26,1.7);e.add(i.g,or(i,lh,48,a+.02,c+.02,d=>{let[l,p]=va(d);return[l,r+(o-r)*p]},(d,l,p)=>p.copy(s&&(d===3||d===4||d===7||d===8)?s:n),{hard:!0}),e.paint);let u=new Tt(Ms(t.c,"#2A1E2A",.1)),f=new Tt(Ms(Ms(t.c,"#2A1E2A",.1),dh(t.c),.35));e.add(i.g,df(i,.197,.044,.02,.02,(d,l,p,x)=>p.copy(x%6===0?f:u),144,{hard:!0}),e.paint).userData.pid=5,e.add(i.g,qr(i.Q(24),i.Q(16),(d,l,p)=>1+.16*(h(d,l,p)-.8)),e.std(t.s||t.c),0,o+.046,0,.067).userData.pid=5},straw(i,t,e){e.hideEars=!0;let n=i.kit,s=n.group(i.g,0,.272,.02),r=.2,o=.46,a=.93,c=[0,.3,.6,.85,1],h=new Tt("#F2D488");s.rotation.x=.09;let u=l=>l>.23?-.045*((l-.23)/.23)**1.6:0,f=i.sheet(10,64,(l,p)=>{let x=Math.round(l*10)%10,g=x>=5,m=r+(o-r)*c[g?9-x:x],v=p*Xe;return Re(m*Math.sin(v),u(m)-(g?.016:0),m*a*Math.cos(v))},(l,p,x)=>x.copy(h),!0,{loop:!0});f.attributes.normal.getY(64)<0&&Jr(f),n.add(s,f,n.paint),n.add(s,or(i,lh,44,.232,.216,l=>{let[p,x]=va(l);return[p,.178*x]},(l,p,x)=>x.set("#EBC774")),n.paint).userData.pid=5;let d=new Tt("#D9534F");n.add(s,or(i,[0,.5,1],44,.24,.224,l=>l<.75?[1,.004+.1*l]:[.955,.056],(l,p,x)=>x.copy(d),{cy:.03}),n.paint),n.oval(s,n.std("#D9534F"),0,.03,-.232,.024,.022,.018);for(let l of[-1,1])n.oval(s,n.std("#D9534F"),l*.034,.004,-.3,.017,.006,.056).rotation.set(-.1,l*.5,0)},pumpkin(i){let t=i.kit,e=.17,n=.115,s=.16,r=t.group(i.g,0,.385,.045),o=t.plain("#5A3A24"),a=new Tt("#F0A04B"),c=new Tt("#C97A30");r.rotation.x=.08;let h=(d,l)=>Math.cos(12*Math.atan2(d,l));t.add(r,qr(i.Q(48),i.Q(28),(d,l,p)=>1+.035*h(d,p)*Math.sqrt(Math.max(0,1-l*l)),(d,l,p,x)=>x.copy(a).lerp(c,.75*lf(-h(d,p),.5,.95)*(1-l*l*l*l))),t.paint,0,0,0,e,n,s);let u=(d,l,p)=>{let x=s*Math.sqrt(Math.max(0,1-(d/e)**2-(l/n)**2)),g=Re(d/(e*e),l/(n*n),x/(s*s)).normalize();return{p:Re(d,l,x).addScaledVector(g,p),n:g}};for(let d of[-1,1]){let l=u(d*.047,.016,.006),p=t.add(r,Ss(hf([[-.034,-.016],[.034,-.016],[0,.026]]),.006,0),o,l.p.x,l.p.y,l.p.z);On(p,l.n)}ya(t,r,[-.067,-.036,0,.036,.067].map(d=>u(d,-.062-.022*(1-(d/.067)**2),.007).p.toArray()),.009,o),t.add(r,Yr(i,Ma([[0,.1,0],[0,.135,0],[.012,.165,0],[.052,.185,0]]),d=>{let l=.02-.006*d;return[l,l]},[0,.2,.4,.6,.8,1],8,(d,l,p)=>p.set("#5C8A3A")),t.std("#5C8A3A")).userData.pid=5;let f=t.dot(r,t.std("#7CC26A"),.095,.176,0,.046,.007,.024);f.rotation.z=-.2,f.userData.pid=5},santa(i){let t=i.kit,e=.267,n=_a(60,4.1),s=_a(22,.6),r=new Tt("#FFFFFF"),o=new Tt("#E8505A"),[a,c]=i.girth(.29),h=Ma([[0,.29,0],[.02,.5,.005],[.2,.6,-.02],[.3,.465,-.03]]);t.add(i.g,Yr(i,h,f=>{let d=1-.87*f**.85;return[(a+.012)*d,(c+.012)*d]},[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],28,(f,d,l)=>l.copy(o)),t.paint),t.add(i.g,df(i,e,.053,.028,.03,(f,d,l)=>l.copy(r),72,{bump:(f,d)=>{let l=Math.sqrt(1-.36*d*d);return .022*(n(Math.sin(f)*l,.6*d,Math.cos(f)*l)-.8)}}),t.paint).userData.pid=5;let u=h(1);t.add(i.g,qr(i.Q(24),i.Q(16),(f,d,l)=>1+.15*(s(f,d,l)-.8)),t.std("#FFFFFF"),u.x+.012,u.y-.03,u.z,.062).userData.pid=5},kabuto(i){let t=i.kit,e=.24,n=.41,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new Tt("#3E5FA8"),h=new Tt("#5B7FC9");t.add(i.g,or(i,lh,48,o,a,T=>{let[b,S]=va(T);return[b,e+(n-e)*S]},(T,b,S)=>S.copy(c)),t.paint);let u=(o+a)/2,f=[.975*u,.045],d=[1.145*u,-.04],l=.0075,p=Math.hypot(d[0]-f[0],d[1]-f[1]),x=(d[0]-f[0])/p,g=(d[1]-f[1])/p,m=-g,v=x,w=[[f[0]+l*m,f[1]+l*v],[d[0]+l*m,d[1]+l*v],[d[0]+l*x,d[1]+l*g],[d[0]-l*m,d[1]-l*v],[f[0]-l*m,f[1]-l*v],[f[0]-l*x,f[1]-l*g]],_=i.sheet(6,48,(T,b)=>{let[S,y]=w[Math.round(T*6)%6],A=S/u,R=b*Xe;return Re(o*A*Math.sin(R),e+y,a*A*Math.cos(R))},(T,b,S)=>S.copy(h),!0,{loop:!0});t.add(i.g,Qn(_,0,e,0),t.paint).userData.pid=5;for(let T of[-1,1]){let b=new yn;b.moveTo(T*16*wn,18*wn),b.bezierCurveTo(T*24*wn,44*wn,T*12*wn,52*wn,T*8*wn,52*wn),b.bezierCurveTo(T*10*wn,40*wn,T*8*wn,28*wn,T*4*wn,20*wn),b.closePath();let S=t.add(i.g,Ss(b,.014,.004),t.std("#F5C843"),0,.262,.125);S.rotation.x=-.1,S.userData.pid=5}let[P]=va(.33),M=a*P;On(t.dot(i.g,t.std("#F5C843"),0,.333,M+.004,.04,.04,.012),Re(0,.35,1)).userData.pid=5},rainhat(i){let t=i.kit,e=.335,n=.3,s=.457,r=[1,.93,.82,.68,.52,.35,.18,0],o=new Tt("#7EC4E8"),a=t.plain("#3E7FA8"),c=(u,f)=>Re(e*u*Math.sin(f),s-.23*u**1.9+.03*Math.sin(4*f)**2*u**4,n*u*Math.cos(f)),h=i.sheet(r.length-1,64,(u,f)=>c(r[Math.round(u*(r.length-1))],f*Xe),(u,f,d)=>d.copy(o),!0);t.add(i.g,Qn(h,0,.28,0),t.cloth);for(let u=0;u<8;u++)ya(t,i.g,[.04,.25,.5,.75,1].map(f=>{let d=c(f,u*Xe/8);return d.y+=.003,d.toArray()}),.0055,a);ya(t,i.g,[[0,s-.005,0],[0,s+.05,0]],.011,a),t.dot(i.g,a,0,s+.05,0,.011,.011,.011)},acorn(i){let t=i.kit,e=t.group(i.g,0,0,0),n=.275,s=.48,[r,o]=i.girth(n),a=_a(70,3.3),c=new Tt("#9A6A43"),h=new Tt("#C99466");e.rotation.set(.1,0,.14);let u=p=>{let x=1-p;return[(120-(82*x*x*x+240*x*x*p+294*x*p*p+120*p*p*p))/38,(84*x*x*p+114*x*p*p+38*p*p*p)/38]},f=(p,x,g)=>{let m=Math.hypot(p,x*.9)||1;return a(p*Math.sin(g)/m,x*.9/m,p*Math.cos(g)/m)},d=Array.from({length:19},(p,x)=>x/18);t.add(e,or(i,d,56,r+.024,o+.024,(p,x)=>{let[g,m]=u(p),v=1+.045*(f(g,m,x)-.8)*Math.min(1,p*6);return[g*v,n+(s-n)*m*v-.03*Math.sin(4*x)**2*(1-p)**4]},(p,x,g)=>{let[m,v]=u(p);return g.copy(c).lerp(h,.85*(1-lf(f(m,v,x),.6,.78)))}),t.paint),t.add(e,Yr(i,Ma([[0,s-.012,0],[.002,s+.03,0],[.012,s+.06,0],[.04,s+.082,0]]),p=>{let x=.019-.003*p;return[x,x]},[0,.25,.5,.75,1],8,(p,x,g)=>g.set("#8B5A3C")),t.std("#8B5A3C")).userData.pid=5;let l=t.dot(e,t.std("#8B5A3C"),.04,s+.082,0,.016,.016,.016);l.userData.pid=5},mikanhat(i){let t=i.kit,e=.265,n=.445,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new Tt("#F5A031"),h=d=>{let l=d*Math.PI/2,p=Math.cos(l);return[p,e+(n-e)*(Math.sin(l)**.85-.07*Math.exp(-((p/.16)**2)))]};t.add(i.g,or(i,Array.from({length:13},(d,l)=>l/12),48,o,a,h,(d,l,p)=>p.copy(c)),t.paint);for(let d=0;d<14;d++){let l=.12+.7*(d+.5)/14,p=d*2.39996,[x,g]=h(l),m=Re(o*x*Math.sin(p),g,a*x*Math.cos(p)),v=Re(m.x/(o*o),(m.y-e)/(n-e)**2,m.z/(a*a)).normalize();On(t.dot(i.g,t.plain("#F7BE5E"),m.x+v.x*.002,m.y+v.y*.002,m.z+v.z*.002,.011,.011,.003),v)}let u=h(1)[1];t.add(i.g,Yr(i,Ma([[0,u-.008,0],[0,u+.02,0],[.008,u+.04,0],[.03,u+.052,0]]),d=>[.014,.014],[0,.25,.5,.75,1],8,(d,l,p)=>p.set("#5C7A2E")),t.std("#5C7A2E")).userData.pid=5;let f=t.dot(i.g,t.std("#6DB35A"),.1,u+.06,0,.07,.007,.033);f.rotation.z=.16,f.userData.pid=5}};function pf(i,t,e){let n=i.kit,s=n.std(t.c),r=e==="round"?.087:e==="heart"?.088:.1,o=[],a=[];i.eyes.forEach((h,u)=>{let f=u?1:-1,d=mh.clone().applyQuaternion(h.quaternion),l=n.group(i.g,0,0,0);if(l.position.copy(h.position).addScaledVector(d,.05),l.quaternion.copy(h.quaternion),e==="round")n.add(l,new Nn(r,.0105,8,32),s),n.add(l,new oi(r-.006,24),n.flat("#ffffff",.2));else{n.add(l,Ss(e==="heart"?gh(.185,.165):xy(.2,.147,.062),.014,.004),s);let x=n.dot(l,n.flat("#ffffff",.7),-.037,.043,.009,.02,.006,.003);x.rotation.z=.54}let p=(x,g)=>l.position.clone().add(Re(x,g,0).applyQuaternion(l.quaternion));o.push(p(-f*r*.93,.03)),a.push(p(f*r*.98,.02)),bs(n,i.g,[a[u],i.toward(f*.9,.12,.42,.02).p,i.toward(f,.14,.1,.014).p,i.toward(f*.98,.16,-.22,.014).p],.0095,s,20)});let c=o[0].clone().add(o[1]).multiplyScalar(.5);c.y+=.028,c.z+=.012,bs(n,i.g,[o[0],c,o[1]],.0095,s,12)}var xf={glasses(i,t){pf(i,t,"round")},shades(i,t){pf(i,t,t.heart?"heart":"rect")}};function _y(i,t){return{kit:i.kit,g:t,Q:i.kit.seg,sheet:i.sheet,ringPt:i.ringPt,ringOut:i.ringOut,ringTan:i.ringTan,RU:i.RU,RING:i.RING,mane:i.maneSmooth,hang:!!i.hang}}function Zr(i,t,e,n=6){for(let s=0;s<n;s++){let r=i.mane(t.x,t.y,t.z)-e;if(r>=0)break;Ji(i.mane,t.x,t.y,t.z,.008,$i),t.x-=$i[0]*r,t.y-=$i[1]*r,t.z-=$i[2]*r}return t}var yy=(i,t)=>(Ji(i.mane,t.x,t.y,t.z,.02,$i),Re($i[0],$i[1],$i[2]));function uh(i,t,e,n={}){let s=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],r=s.length,o=new C,a=new C,c=i.sheet(r,n.cols||96,(h,u)=>{let[f,d]=s[Math.round(h*r)%r],l=u*Xe,p=(d?-.014:.011+.005*(1-f*f))-.1*f*t;return i.ringPt(l,a).addScaledVector(i.ringOut(l,o),p).addScaledVector(i.RU,f*t).clone()},(h,u,f)=>{let[d,l]=s[Math.round(h*r)%r];return e(u*Xe,d,l,f)},!0,{loop:!0});return i.kit.add(i.g,c,i.kit.cloth)}var _f={bandana(i,t,e){let n=i.kit,s=new Tt(t.c),r=.78,o=.27,a=16,c=10;uh(i,.022,(w,_,P,M)=>M.copy(s).multiplyScalar(Math.abs(_)>.9?.88:1));let h=i.hang?i.ringPt(.47):null,u=h?n.group(i.g,0,h.y,h.z,"wear-hang"):i.g,f=h?h.y:0,d=h?h.z:0;h&&(e.pivots.push(u),e.hang.push(u));let l=(w,_)=>{let P=i.ringOut(w),M=i.ringPt(w).addScaledVector(P,.02).addScaledVector(i.RU,-.012),T=Re(0,-1,0).addScaledVector(P,.35).normalize(),b=[];for(let S=0;S<=c;S++)S&&(M.addScaledVector(T,_/c),T.lerp(Re(0,-1,0),.25).normalize()),Zr(i,M,.024),b.push({p:M.clone(),n:yy(i,M)});return b},p=Array.from({length:a+1},(w,_)=>{let P=_/a*2-1;return l(P*r,Math.max(.004,o*(1-Math.abs(P)**1.15)))}),x=i.sheet(c,2*a,(w,_)=>{let P=Math.round(_*2*a)%(2*a),M=P>a,T=p[M?2*a-P:P][Math.round(w*c)],b=T.p.clone().addScaledVector(T.n,M?-.007:.007);return h&&(b.y-=f,b.z-=d),b},(w,_,P)=>P.copy(s).multiplyScalar(w>.93?.88:1),!0),g=(c>>1)*2*a+a/2,m=p[a/2][c>>1].n,v=x.attributes.normal;if(v.getX(g)*m.x+v.getY(g)*m.y+v.getZ(g)*m.z<0&&Jr(x),n.add(u,x,n.cloth),t.d)for(let[w,_]of[[-.47,.035],[0,.06],[.47,.035],[0,.153]]){let P=l(w*r,_),M=P[c];On(n.dot(u,n.plain(t.d),M.p.x+M.n.x*.0085,M.p.y+M.n.y*.0085-f,M.p.z+M.n.z*.0085-d,.016,.016,.003),M.n)}},bell(i,t){let e=i.kit,n=t.c==="rainbow",s=new Tt(n?"#FFFFFF":t.c),r=["#F27B7B","#F5C562","#8CC26A","#6FABE3","#B8A6EC"].map(u=>new Tt(u));uh(i,.027,(u,f,d,l)=>{if(n){let p=(Math.sin(u)+1)/2*(r.length-1),x=Math.min(r.length-2,Math.floor(p));l.copy(r[x]).lerp(r[x+1],p-x)}else l.copy(s);(Math.abs(f)>.9||d)&&l.multiplyScalar(.84)});for(let u=0;u<8;u++){let f=(u+.5)/8*Xe,d=i.ringOut(f),l=i.ringPt(f).addScaledVector(d,.0175),p=e.dot(i.g,e.flat("#ffffff",.7),l.x,l.y,l.z,.012,.0035,.002);On(p,d,i.RU)}let o=i.ringOut(0),a=Zr(i,i.ringPt(0).addScaledVector(o,.045).addScaledVector(i.RU,-.064),.03),c=e.group(i.g,a.x,a.y,a.z),h=e.plain(dh(t.b));On(c,o.clone().add(Re(0,.2,0))),c.userData.pid=7,e.oval(c,e.std(t.b),0,0,0,.056,.056,.056),e.oval(c,h,0,-.012,.05,.032,.0045,.012),e.oval(c,h,0,-.03,.044,.0065,.014,.009),e.dot(c,e.flat("#ffffff",.75),-.02,.022,.047,.012,.012,.005)},bowtie(i,t){let e=i.kit,n=new Tt(Ms(t.c,"#2A1E2A",.12)),s=i.ringOut(0),r=Zr(i,i.ringPt(0).addScaledVector(s,.04),.02),o=e.group(i.g,r.x,r.y,r.z);uh(i,.018,(a,c,h,u)=>u.copy(n)),On(o,s.clone().add(Re(0,.25,0))),o.userData.pid=7,ph(i,o,{len:.14,h:.067,c:t.c,knot:.04,knotC:Ms(t.c,"#FFFFFF",.18),fat:1.1})},pearls(i){let t=i.kit,e=30,n=t.std("#FBF7F2");for(let r=0;r<e;r++){let o=(r+.5)/e*Xe,a=Math.max(0,Math.cos(o)),c=i.ringPt(o).addScaledVector(i.ringOut(o),.028).addScaledVector(i.RU,-.03*a*a);t.oval(i.g,n,c.x,c.y,c.z,.029,.029,.029)}let s=Zr(i,i.ringPt(0).addScaledVector(i.ringOut(0),.04).addScaledVector(i.RU,-.082),.022);t.oval(i.g,t.std("#F7C9D6"),s.x,s.y,s.z,.035,.035,.035).userData.pid=7},lei(i){let t=i.kit,e=["#F7A9C4","#FFD27A","#FFFFFF","#C9B6F2","#F28C8C"],n=15;for(let s=0;s<n;s++){let r=s/n*Xe,o=i.ringOut(r),a=i.ringPt(r).addScaledVector(o,.04).addScaledVector(i.RU,-.012),c=t.group(i.g,a.x,a.y,a.z);On(c,o.clone().addScaledVector(i.RU,.45)),c.userData.pid=s%2?7:4,fh(i,c,.028,e[s%e.length],"#F5C04A")}},ukiwa(i){let t=i.kit,e=.068,n=96,s=12,r=new Tt("#F27B7B"),o=new Tt("#FFFFFF"),a=[],c=[];for(let u=0;u<n;u++){let f=u/n*Xe,d=i.ringOut(f);a.push(Zr(i,i.ringPt(f).addScaledVector(d,.05).addScaledVector(i.RU,-.012),.034)),c.push(d)}let h=i.sheet(s,n,(u,f)=>{let d=Math.round(f*n)%n,l=u*Xe;return a[d].clone().addScaledVector(c[d],e*Math.cos(l)).addScaledVector(i.RU,e*Math.sin(l))},(u,f,d)=>d.copy(Math.floor((f*Xe+Math.PI/6)/(Math.PI/3))%2?r:o),!0,{loop:!0,hard:!0});t.add(i.g,Qn(h,i.RING.c[0],i.RING.c[1],i.RING.c[2]),t.paint)}},Mv={head:Object.keys(gf),face:Object.keys(xf),neck:Object.keys(_f)};function yf(i,t){let e={pivots:[],hang:[],hideEars:!1};if(!t)return e;let n=(s,r,o,a,c,h)=>{if(!r||typeof r.kind!="string"||!Object.prototype.hasOwnProperty.call(s,r.kind))return;let u=i.kit.group(o,0,0,0,a),f=e.hideEars,d=e.pivots.length,l=e.hang.length;u.userData.pid=c;try{s[r.kind](h(i,u),r.p&&typeof r.p=="object"?r.p:{},e),e.pivots.push(u)}catch{e.hideEars=f,e.pivots.length=d,e.hang.length=l,u.traverse(x=>{x.geometry&&x.geometry.dispose()}),o.remove(u)}};return n(gf,t.head,i.head,"wear-head",4,uf),n(xf,t.face,i.head,"wear-face",7,uf),n(_f,t.neck,i.neckG,"wear-neck",4,_y),e}var{SS:$r,clamp:yh,puffField:ba,fleeceField:vf}=zn,Qi=.056,cr={torso:.016,mane:.0215,tail:.02},gn={head:1,earL:2,earR:3,band:4,mane:5,torso:6,tail:7,knot:2,endA:3,endB:7},ar=.07,vh=i=>!!i&&i.species==="dog"&&i.breedId==="pomeranian",Mf=i=>vh(i)&&(i.ear!=="small"||i.coat!=="fluffy"||i.tail!=="plume"||i.legs!=="normal")?Object.assign({},i,{ear:"small",coat:"fluffy",tail:"plume",legs:"normal"}):i,xh=i=>new C(i[0],i[1],i[2]),Ai=new C,Qr=new C;function Mh(i,t,e,n,s,r){Ai.subVectors(t,i);let o=Ai.length()||1e-6;Ai.multiplyScalar(1/o);let a=yh(o,Math.abs(e-n)+.012,(e+n)*.992),c=yh((e*e+a*a-n*n)/(2*e*a),-1,1),h=Math.sqrt(1-c*c);return Qr.copy(s).addScaledVector(Ai,-s.dot(Ai)),Qr.lengthSq()<1e-8&&Qr.set(0,0,1).addScaledVector(Ai,-Ai.z),Qr.normalize(),r.copy(i).addScaledVector(Ai,e*c).addScaledVector(Qr,e*h),t.copy(i).addScaledVector(Ai,a),r}function _h(i,t,e){let n=t[0]-i[0],s=t[1]-i[1],r=t[2]-i[2],o=Math.hypot(n,r),a=Math.sqrt(Math.max(0,e*e-s*s));if(o<=a)return t;let c=a/(o||1);return[i[0]+n*c,t[1],i[2]+r*c]}function bh(i){let t=i.species==="cat",e=i.legs==="short",n=i.coat,s=n==="smooth"?"none":i.ear==="small"&&n!=="curly"?"big":"mid",r=e?-.03:ar,o=t?[.41,.335,.35]:[.4,.34,.355],a=[0,.835+r,.31],c=t?.92:1,h=t?.92:1,u=(t?.95:1)*(e?1.1:1),f=t?.9:1,d=t?.92:1,l=[.285*c,.245*h,.385*u],p=l[2]-.385,x=-2*p,g=[0,.385+r,-.05-p],m=new C(0,.33+r,.19),v=new C(0,.4+r,-.03-p),w=[.115*c,.15,.145],_=[0,.405+r,.09],P=[s==="big"?.4*c:l[0]+(s==="mid"?.05:.012),.24*h,.25],M=e?[.135,.113,.142,.12]:[.19,.16,.2,.17],T=e?.71:1,b=[0,1,2,3].map(z=>{let J=z%2?-1:1,ht=z>=2,ut=ht?{j0:[J*.15*c,.33+r,-.24+x],foot:[J*.14*c,Qi,-.25+x],a:M[2],b:M[3],r:[.1*f,.072*f,.054*f],pole:[0,0,-1],pawR:[.074*d,.047*d,.086*d]}:{j0:[J*.125*c,.33+r,.19],foot:[J*.12*c,Qi,.205],a:M[0],b:M[1],r:[.088*f,.068*f,.054*f],pole:[0,0,1],pawR:[.078*d,.048*d,.09*d]},U=new C,rt=xh(ut.foot);return Mh(xh(ut.j0),rt,ut.a,ut.b,xh(ut.pole),U),ut.j1=U.toArray(),ut.j2=rt.toArray(),ut.paw=[ut.j2[0],ut.pawR[1],ut.j2[2]+.03],ut.s=J,ut.hind=ht,ut.hn=ht?[J*.18*c,.3+r,-.215+x]:null,ut}),S=(z,J,ht)=>{let ut=$n(z-g[0],J-g[1],ht-g[2],l[0],l[1],l[2]);if(ht>-.2&&(ut=Sn(ut,$n(z-_[0],J-_[1],ht-_[2],P[0],P[1],P[2]),.07)),ht<.05)for(let U of b)U.hn&&(ut=Sn(ut,$n(z-U.hn[0],J-U.hn[1],ht-U.hn[2],w[0],w[1],w[2]),.06));return ut},y=(z,J,ht,ut,U)=>(U[0]=ch(J,ht,ut,z.j0,z.j1,z.r[0],z.r[1]),U[1]=ch(J,ht,ut,z.j1,z.j2,z.r[1],z.r[2]),U[2]=$n(J-z.paw[0],ht-z.paw[1],ut-z.paw[2],z.pawR[0],z.pawR[1],z.pawR[2]),U),A=[0,0,0],R=.52+r,D=(z,J,ht,ut)=>ht>R||J>0!=z.s>0&&Math.abs(J)>.12||Math.abs(ut-z.j0[2])>.34?1:(y(z,J,ht,ut,A),Sn(Sn(A[0],A[1],.02),A[2],.03)),L=(z,J,ht)=>{let ut=S(z,J,ht);for(let U of b)ut=Sn(ut,D(U,z,J,ht),.05);return ut},G=n==="fluffy"?ba(44,.4):n==="long"?ba(30,1.1):null,B=n==="fluffy"?.062:.046,K=n==="curly"?vf(!1):null,q=(z,J,ht)=>{let ut=S(z,J,ht),U=1,rt=ut;for(let Ut of b){let kt=D(Ut,z,J,ht);kt<U&&(U=kt),rt=Sn(rt,kt,.05)}if(!G&&!K||rt>.09||rt<-.09)return rt;let W=$r(U-ut,-.01,.05);if(W<=0)return rt;let et=(z-g[0])/l[0],k=(J-g[1])/l[1],j=(ht-g[2])/l[2],pt=Math.sqrt(et*et+k*k+j*j)||1;if(K)return rt-.3*W*(K(et/pt,k/pt,j/pt).r-1);let It=B*W*(1-.55*$r(-k/pt,.3,.8));return rt-It*(G(et/pt,k/pt,j/pt)-.8)},lt=K?(z,J,ht)=>{let ut=(z-g[0])/l[0],U=(J-g[1])/l[1],rt=(ht-g[2])/l[2],W=Math.sqrt(ut*ut+U*U+rt*rt)||1;return K(ut/W,U/W,rt/W).v}:null,$=s==="big"?{c:[0,.56+r,.24],a:.325,b:.285,tau:.27}:s==="mid"?{c:[0,.56+r,.24],a:.279,b:.25,tau:.27}:{c:[0,.635+r,.175],a:.24,b:.2,tau:.478},xt=z=>{let J={c:z.c,a:z.a,b:z.b,hb:.048,U:[0,Math.cos(z.tau),Math.sin(z.tau)],F:[0,-Math.sin(z.tau),Math.cos(z.tau)]};return{RING:J,RU:new C(...J.U),ringPt:(ht,ut=new C)=>{let U=J.b*Math.cos(ht);return ut.set(J.a*Math.sin(ht),J.c[1]+U*J.F[1],J.c[2]+U*J.F[2])},ringOut:(ht,ut=new C)=>{let U=J.b*Math.sin(ht),rt=J.a*Math.cos(ht),W=Math.hypot(U,rt);return ut.set(U/W,rt/W*J.F[1],rt/W*J.F[2])},ringTan:(ht,ut=new C)=>{let U=J.a*Math.cos(ht),rt=-J.b*Math.sin(ht),W=Math.hypot(U,rt);return ut.set(U/W,rt/W*J.F[1],rt/W*J.F[2])}}},Pt=xt($),{RING:nt,ringPt:tt,ringOut:dt,ringTan:bt,RU:yt}=Pt,zt=s!=="none"?Pt:xt(t?{c:[0,.54+r,.15],a:.24,b:.24,tau:.45}:{c:[0,.55+r,.16],a:.25,b:.24,tau:.5}),Nt=s==="big"?{rx:.318,rz:.295,cz:.155,cy:.435,dy:.115,d2:.035,bk:.03,tr:.097,t2:.004,st:1.3,sb:.65,amp:.085}:s==="mid"?{rx:.272,rz:.262,cz:.16,cy:.45,dy:.1,d2:.03,bk:.03,tr:.08,t2:.003,st:1.3,sb:.5,amp:.065}:null,Yt=[];if(Nt)for(let z=0,J=32;z<J;z++){let ht=z/J*Math.PI*2,ut=$r(-Math.cos(ht),.15,.95);Yt.push([Nt.rx*Math.sin(ht),Nt.cy+r-Nt.dy*Math.cos(ht)+Nt.d2*Math.cos(2*ht)-Nt.bk*ut,Nt.cz+Nt.rz*Math.cos(ht),Nt.tr-Nt.t2*Math.cos(2*ht),Nt.st+Nt.sb*ut])}function Kt(z,J,ht){let ut=Yt.length,U=Math.round(Math.atan2(z/Nt.rx,(ht-Nt.cz)/Nt.rz)/(Math.PI*2)*ut),rt=1e9;for(let W=U-3;W<U+3;W++){let et=Yt[(W%ut+ut)%ut],k=Yt[((W+1)%ut+ut)%ut],j=k[0]-et[0],pt=k[1]-et[1],It=k[2]-et[2],Ut=z-et[0],kt=J-et[1],$t=ht-et[2],oe=yh((Ut*j+kt*pt+$t*It)/(j*j+pt*pt+It*It),0,1),Ie=kt-pt*oe;Ie<0&&(Ie/=et[4]+(k[4]-et[4])*oe);let Ye=Ut-j*oe,Ne=$t-It*oe,nn=Math.sqrt(Ye*Ye+Ie*Ie+Ne*Ne)-(et[3]+(k[3]-et[3])*oe);nn<rt&&(rt=nn)}return rt}let gt=.03,St=.1;function N(z,J,ht){let ut=J-nt.c[1],U=ht-nt.c[2],rt=ut*nt.U[1]+U*nt.U[2],W=ut*nt.F[1]+U*nt.F[2],et=nt.a-.037,k=nt.b-.037,j=z/et,pt=W/k,It=Math.sqrt(j*j+pt*pt),Ut=Math.sqrt(j*j/(et*et)+pt*pt/(k*k))||1e-6,kt=It*(It-1)/Ut,$t=Math.abs(rt+gt)-St,oe=Math.max(kt,0),Ie=Math.max($t,0);return Math.min(Math.max(kt,$t),0)+Math.sqrt(oe*oe+Ie*Ie)-.02}let Bt=Nt?(z,J,ht)=>Sn(Kt(z,J,ht),N(z,J,ht),.05):N,mt=Nt?ba(n==="long"?34:46,.9):null,Et=Nt&&n==="curly"?vf(!1):null,Ct=(z,J,ht)=>{let ut=J-nt.c[1],U=ht-nt.c[2],rt=ut*nt.U[1]+U*nt.U[2],W=ut*nt.F[1]+U*nt.F[2],et=Math.atan2(z/nt.a,W/nt.b),k=z-nt.a*Math.sin(et),j=W-nt.b*Math.cos(et);return Math.sqrt(k*k+rt*rt+j*j)},Xt=(z,J,ht,ut)=>{let U=z/.45,rt=(J-.45-r)/.3,W=(ht-.15)/.4,et=Math.sqrt(U*U+rt*rt+W*W)||1;return ut[0]=U/et,ut[1]=rt/et,ut[2]=W/et,ut},Rt=[0,0,0],F=Nt?(z,J,ht)=>{let ut=Bt(z,J,ht);if(ut>.09||ut<-.09)return ut;let U=$r(Ct(z,J,ht),.06,.125);return U<=0?ut:(Xt(z,J,ht,Rt),Et?ut-.3*U*(Et(Rt[0],Rt[1],Rt[2]).r-1):ut-Nt.amp*U*(mt(Rt[0],Rt[1],Rt[2])-.8))}:N,E=Et?(z,J,ht)=>(Xt(z,J,ht,Rt),Et(Rt[0],Rt[1],Rt[2]).v):null,Y=Nt?Bt:(z,J,ht)=>Sn(N(z,J,ht),S(z,J,ht),.03),st=[0,.47+ar,-.4],X=[0,.47+r,-.4+x],O=(z,J,ht)=>(J-=ar,Sn(Sn($n(z,J-.52,ht+.42,.085,.1,.085),$n(z,J-.64,ht+.4,.165,.16,.16),.08),$n(z,J-.72,ht+.3,.15,.13,.15),.08)),it=ba(24,5.2),ot=(z,J,ht)=>{let ut=O(z,J,ht);if(ut>.08||ut<-.08)return ut;let U=z/.2,rt=(J-ar-.64)/.22,W=(ht+.37)/.22,et=Math.sqrt(U*U+rt*rt+W*W)||1;return ut-.07*$r(J-ar,.5,.58)*(it(U/et,rt/et,W/et)-.8)},ft=.13+r+(.245-l[1]),vt=(z,J)=>z+(J-z)*T,ct=(M[0]+M[1])*.992,Mt=(M[2]+M[3])*.992,_t=b.map(z=>{let J=[z.j0[0],z.j0[1]-ft,z.j0[2]];return z.hind?_h(J,[z.s*(.15*c+.11*T),.045,vt(-.24,.07)+x],Mt):_h(J,[z.s*.12*c,.045,vt(.19,.5)],ct)});return{cat:t,short:e,coat:n,ruff:s,UP:r,HR:o,HEAD:a,BC:g,BR:l,back:p,zb:x,kx:c,kleg:T,S0:m,MID:v,HN_R:w,SH:_,SH_R:P,LEGS:b,RING:nt,RU:yt,WEAR:zt,COL:Nt,TAIL_PIVOT:X,TAIL_PIVOT0:st,UP0:ar,coreD:S,legParts:y,legD:D,torsoSmooth:L,torsoPuff:q,coatV:lt,ringPt:tt,ringOut:dt,ringTan:bt,collarD:Kt,plugD:N,maneSmooth:Bt,manePuff:F,maneV:E,drapeD:Y,tailSmooth:O,tailPuff:ot,lieDrop:ft,LIE_FOOT:_t,lenF:ct,lenH:Mt,reach:_h,fit:a[1]-r+.34+.1,BEG_PAW:s==="big"?[.105*c,vt(.33,.22),vt(.19,.47)]:[.1*c,vt(.33,.13),vt(.19,.29)],BEG_POLE:s==="big"?[.55,-.5,.65]:[.3,.25,1],STRIDE:.33*T,FAR:.14*T,LEAD:.11*T,FMAX:e?4.4:3.6,LIFT:e?.8:1,bowDrop:Math.min(.17,g[1]-l[1]-.04+1e-9),scrBig:e?.7:.5,scrAt:[nt.a+.175,nt.c[1]-.13,nt.c[2]-.16],groomNod:e?.55:.3,groomDip:e?.08:.03,RC:new C(...nt.c),HEAD_RC:new C(a[0]-nt.c[0],a[1]-nt.c[1],a[2]-nt.c[2])}}var{SS:Ke,mixHex:Sh,lumHex:Sa,ball:wh,puffField:bf,fleeceField:Sf,ell:Ei,seg:vy,stroke:wa,arc:Ta,faceNormals:Th}=zn,wf=new C(0,0,1);function My(i,t,e,n,s,r,o,a){let c=new bn(i),h=[],u=[],f=[],d=new Tt,l=new C,p=new C,x=new C,g=new C;for(let P=0;P<=t;P++){let M=P/t;c.getPointAt(M,g),c.getTangentAt(M,l),p.copy(n).addScaledVector(l,-n.dot(l)).normalize(),x.crossVectors(l,p).normalize();let T=s(M),b=r(M);for(let S=0;S<e;S++){let y=S/e*Math.PI*2,A=o?o(M,y):1,R=Math.cos(y)*T*A,D=Math.sin(y)*b*A;if(h.push(g.x+x.x*R+p.x*D,g.y+x.y*R+p.y*D,g.z+x.z*R+p.z*D),a(M,y,d),u.push(d.r,d.g,d.b),P){let L=(P-1)*e+S,G=(P-1)*e+(S+1)%e,B=L+e,K=G+e;f.push(L,G,B,B,G,K)}}}let m=new Se;m.setAttribute("position",new Qt(h,3)),m.setAttribute("color",new Qt(u,3)),m.setIndex(f),m.computeVertexNormals();let v=m.attributes.position,w=m.attributes.normal,_=Math.floor(t/2)*e+Math.floor(e/4);if(c.getPointAt(.5,g),(v.getX(_)-g.x)*w.getX(_)+(v.getY(_)-g.y)*w.getY(_)+(v.getZ(_)-g.z)*w.getZ(_)<0){let P=m.index.array;for(let T=0;T<P.length;T+=3){let b=P[T+1];P[T+1]=P[T+2],P[T+2]=b}let M=w.array;for(let T=0;T<M.length;T++)M[T]=-M[T]}return m}function Tf(i){let{kit:t,root:e,L:n,Z:s,col:r,hex:o,M:a}=i,c=n.colors,h=n.marks||{},u=s.cat,f=s.HR,d=t.seg,l=n.coat,p=l==="fluffy",x=l==="long",g=l==="curly",m=l!=="smooth",v=h.patchL&&c.ear===c.main?h.patchL:c.ear,w=h.patchR&&c.ear===c.main?h.patchR:c.ear,_=X=>u?Sh(X,"#F4AEBB",.7):Sh(X,"#F3C2C9",.55),P=n.face==="mask"?c.face:h.patchL||c.main,M=Sa(P)<.12,T=Sa(h.mask||o.muzzle)<.12?"#F4E6EA":"#3A2A33",b=t.group(e,s.HEAD[0],s.HEAD[1],s.HEAD[2],"head");b.userData.pid=gn.head;let S=t.group(b,0,0,0,"mouth-w"),y=t.group(b,0,0,0,"mouth-o"),A=t.group(b,0,0,0,"blush");y.visible=A.visible=!1;let R=u?.4:.383,D=u?.06:.04,L=(u?{short:109,medium:111,long:113}:{short:112,medium:116,long:119})[n.muzzle]||(u?111:112),G=(100-(L+2))/51,B=u?.6:.58,K=a.spots?[[100,64,4],[140,60,5],[124,72,3.5],[70,94,4],[170,90,4.5]].map(([X,O,it])=>[(X-120)/60,(100-O)/51,it/55]):[],q=u?(100-(L-4))/51:(100-(L+2))/51,lt=u?[.63,.63]:[.52,.51],$=(X,O,it,ot)=>{let ft=X,vt=O,ct=Ke(it,-.3,.12);ot.copy(r.main),a.patchL&&ot.lerp(a.patchL,Ei(ft,vt,-.5,.27,.64,.74,.22)),a.patchR&&ot.lerp(a.patchR,Ei(ft,vt,.5,.27,.64,.74,.22));let Mt=0;if(n.face==="lower")Mt=Math.max(Ei(ft,vt,0,-.59,u?.83:.8,.59,.09),Ke(-vt,.78,.92));else if(n.face==="mask"){Mt=Math.max(Ei(ft,vt,0,-.39,.97,.67),Ei(ft,vt,-.38,.04,.27,.25),Ei(ft,vt,.38,.04,.27,.25),Ke(-vt,.75,.9));let _t=.133-.07*(1.06-vt)/.9;vt>.12&&(Mt*=Ke(Math.abs(ft),_t-.03,_t+.03))}else if(n.face==="hachiware"){let _t=Math.max(-.25,.71-2.6*Math.abs(ft));Mt=1-Ke(vt-_t,-.05,.05)}else if(n.face==="blaze"){let _t=vt>.39?.085:.085+(.39-vt)*.62;Mt=(1-Ke(Math.abs(ft)-_t,-.03,.03))*(1-Ke(vt,1,1.1)),Mt=Math.max(Mt,Ke(-vt,.8,.95))}if(Mt>0&&ot.lerp(r.face,Mt*ct),a.stripes){let _t=0;for(let[Dt,z]of[[-.133,.63],[0,.67],[.133,.63]]){let J=Dt*(.75+.25*Ke(vt,.63,.86));_t=Math.max(_t,1-Ke(vt>=z?Math.abs(ft-J):Math.hypot(ft-Dt*.75,vt-z),.03,.05))}for(let Dt of[[-1,-.04,-.77,-.1],[-.97,-.24,-.77,-.24],[1,-.04,.77,-.1],[.97,-.24,.77,-.24]])_t=Math.max(_t,1-Ke(vy(ft,vt,...Dt),.03,.05));it<0&&Math.abs(ft)<.42&&(_t=Math.max(_t,(1-Ke(Math.abs(vt+.667+.088*(1-(ft/.367)**2)),.03,.05))*(1-Ke(Math.abs(ft),.34,.4))*(1-Ke(it,-.4,-.05)))),ot.lerp(a.stripes,_t)}if(a.spots){let _t=0;for(let[Dt,z,J]of K)_t=Math.max(_t,Ei(ft,vt,Dt,z,J,J*1.15,.3));ot.lerp(a.spots,_t)}a.brows&&ot.lerp(a.brows,Math.max(Ei(ft,vt,-R,.35,.092,.078,.3),Ei(ft,vt,R,.35,.092,.078,.3))*ct),a.mask&&ot.lerp(a.mask,.92*(1-Ke((ft/lt[0])**2+((vt-q)/lt[1])**2,.25,1.05))*ct)},xt=p||x?bf(56,2.1):null,Pt=g?Sf(!1):null,nt=(X,O)=>Ke(O,.2,.6)*(1-Ke(X,.4,.75)),tt=Pt?(X,O,it)=>1+(Pt(X,O,it).r-1)*(1-nt(O,it))*1.1:xt?(X,O,it)=>1+.2*(xt(X,O,it)-.8)*(1-nt(O,it)):null,dt=wh(d(88),d(64),tt,(X,O,it,ot)=>{$(X,O,it,ot),Pt&&ot.multiplyScalar(1-(1-Pt(X,O,it).v)*(1-nt(O,it)))});t.add(b,dt,t.paint,0,0,0,f[0],f[1],f[2]).name="skull";let bt=(X,O,it,ot=0)=>{let ft=new C(X,O,it??Math.sqrt(Math.max(0,1-X*X-O*O))).normalize(),vt=new C(ft.x*f[0],ft.y*f[1],ft.z*f[2]),ct=new C(vt.x/f[0]**2,vt.y/f[1]**2,vt.z/f[2]**2).normalize();return{p:vt.addScaledVector(ct,-ot),n:ct}},yt=[],zt=u?[.068,.076,.03]:[.06,.07,.03],Nt=Sa(c.eye)>.06,Yt=t.plain(M?"#FFF2EA":"#2E2430");for(let X of[-1,1]){let{p:O,n:it}=bt(X*R,D,null,.012),ot=t.group(b,O.x,O.y,O.z);ot.quaternion.setFromUnitVectors(wf,it.clone().add(new C(0,0,.7)).normalize());let ft=t.group(ot,0,0,0,"eye-open"),vt=t.group(ot,0,0,.012,"eye-happy"),ct=t.group(ot,0,0,.012,"eye-closed");M&&t.oval(ft,t.plain(Sh(P,"#ffffff",.42)),0,0,-.004,zt[0]*1.24,zt[1]*1.22,zt[2]*.7),t.oval(ft,t.plain(c.eye),0,0,0,...zt),Nt&&t.oval(ft,t.plain("#1E1620"),0,-.002,zt[2]*.72,u?.024:.029,u?.056:.04,.012),t.dot(ft,t.flat("#ffffff"),.022,.028,zt[2]*.92,.021,.021,.01),t.dot(ft,t.flat("#ffffff",.85),-.022,-.03,zt[2]*.85,.01,.01,.006),Ta(t,vt,[[-.06,-.013,0],[-.032,.012,.006],[0,.021,.008],[.032,.012,.006],[.06,-.013,0]],.0125,Yt),Ta(t,ct,[[-.06,.002,0],[-.03,-.0175,.006],[0,-.0233,.008],[.03,-.0175,.006],[.06,.002,0]],.0115,Yt),vt.visible=ct.visible=!1,ot.userData.parts={open:ft,happy:vt,closed:ct},yt.push(ot)}let Kt,gt,St=1;if(u){let X=-f[1]*(L-100+6)/51,O=Math.sqrt(1-(X/f[1])**2)*f[2]-.035;for(let Mt of[-1,1])Th(t.oval(b,t.std(o.muzzle),Mt*.052,X,O,.068,.055,.06),f,.85);Th(t.oval(b,t.std(o.muzzle),0,X-.04,O-.01,.05,.035,.045),f,.85);let it=-f[1]*(L-100)/51,ot=Math.sqrt(1-(it/f[1])**2)*f[2]+.022,ft=t.add(b,new ai(.034,.036,3),t.plain(c.nose),0,it+.004,ot);ft.rotation.set(-Math.PI/2+.25,0,Math.PI),ft.scale.set(1,1,.55);let vt=t.plain(T);wa(t,b,[[0,it-.014,ot-.002],[0,it-.03,ot+.004]],.006,vt);for(let Mt of[-1,1])Ta(t,S,[[0,it-.03,ot+.004],[Mt*.02,it-.045,ot+.006],[Mt*.045,it-.033,ot+.002]],.006,vt);t.oval(y,t.plain("#7A2F43"),0,it-.05,ot-.012,.044,.026,.02),t.oval(y,t.plain("#F38BA0"),0,it-.064,ot-.004,.024,.017,.014);let ct=Sa(c.main)<.2?t.flat("#ffffff",.65):t.flat("#3C2837",.45);for(let Mt of[-1,1])for(let _t of[-1,0,1])wa(t,b,[[Mt*.07,X+_t*.012,O+.04],[Mt*.2,X+_t*.03+.006,O+.005],[Mt*.3,X+_t*.05,O-.05]],.0035,ct);Kt=t.oval(b,t.plain("#F38BA0"),0,X-.055,O+.03,.026,.014,.03),gt=[0,it-.04,ot+.01],St=.6}else{let X={short:.085,medium:.095,long:.145}[n.muzzle]??.085,O={short:[.17,.115,.135],medium:[.18,.125,.16],long:[.185,.13,.21]}[n.muzzle]||[.17,.115,.135],it=-f[1]*({short:.4,medium:.43,long:.46}[n.muzzle]??.4),ot=Math.sqrt(1-(it/f[1])**2)*f[2]+X-O[2],ft=wh(d(32),d(24),null,(Dt,z,J,ht)=>{ht.copy(r.muzzle),a.mask&&ht.lerp(a.mask,.9*Ke(J,-.4,.35))});Th(t.add(b,ft,t.paint,0,it,ot,...O),f,.85).name="muzzle";let vt=(Dt,z,J)=>[Dt*O[0],it+z*O[1],ot+Math.sqrt(Math.max(0,1-Dt*Dt-z*z))*O[2]+J],ct=vt(0,.5,-.01),Mt=n.muzzle==="short"?.9:1;t.add(b,wh(d(24),d(16),(Dt,z)=>1+.13*Math.sin(3*Math.atan2(z,Dt))*(Dt*Dt+z*z)),t.plain(c.nose),ct[0],ct[1]+.003,ct[2],.0585*Mt,.0445*Mt,.042*Mt),t.dot(b,t.flat("#ffffff",.6),-.018*Mt,ct[1]+.017,ct[2]+.031,.014,.008,.005);let _t=t.plain(T);wa(t,b,[vt(0,.18,.002),vt(0,-.08,.002)],.007,_t);for(let Dt of[-1,1])Ta(t,S,[vt(0,-.08,.002),vt(Dt*.2,-.24,.002),vt(Dt*.42,-.06,.002)],.007,_t);{let Dt=[],z=[];for(let rt=0;rt<=5;rt++)for(let W=0;W<=12;W++){let et=W/12*2-1,k=-.06-.116*(1-et*et),j=-.06-.52*(1-et*et);if(Dt.push(...vt(.39*et,k+(j-k)*rt/5,.005)),rt&&W){let pt=rt*13+W,It=pt-1,Ut=pt-13,kt=Ut-1;z.push(kt,It,Ut,Ut,It,pt)}}let ut=new Se;ut.setAttribute("position",new Qt(Dt,3)),ut.setIndex(z),ut.computeVertexNormals(),t.add(y,ut,t.plain("#7A2F43"));let U=vt(0,-.6,0);t.oval(y,t.plain("#F38BA0"),U[0],U[1],U[2],.037,.028,.014)}Kt=t.oval(b,t.plain("#F38BA0"),0,it-O[1]*.72,ot+O[2]*.62,.042,.022,.05),gt=n.muzzle==="short"||!n.muzzle?[0,-.14,.42]:[0,it-.08*O[1]+.005,ot+O[2]+.01]}Kt.rotation.x=.45,Kt.visible=!1;for(let X of[-1,1]){let O=bt(X*B,G,null,-.003),it=new be().setFromUnitVectors(wf,O.n);t.dot(b,t.flat("#FF9DB2",.45),O.p.x,O.p.y,O.p.z,.0567,.0333,.005).quaternion.copy(it),t.dot(A,t.flat("#FF8FA8",.42),O.p.x+O.n.x*.002,O.p.y+O.n.y*.002,O.p.z+O.n.z*.002,.058,.036,.005).quaternion.copy(it)}let N=t.group(b,0,0,0,"brow-sad");N.visible=!1;for(let X of[-1,1]){let O=[0,.5,1].map(it=>bt(X*(R+.134-.234*it),D+.254+.098*it,null,-.004).p.toArray());wa(t,N,O,.0095,Yt)}let Bt=[],mt=0,Et=g?Sf(!0):null,Ct=p||x?bf(16,3.3):null,Xt=[[1,0],[.94,.2],[.74,.45],[.46,.72],[.16,.94],[.01,1]],Rt=u||n.ear==="small"?Xt:[[.67,0],[.97,.17],[1,.32],[.85,.52],[.54,.78],[.15,.96],[.005,1]],F=X=>{for(let O=1;O<Rt.length;O++)if(X<=Rt[O][1]){let it=Rt[O-1],ot=Rt[O];return it[0]+(ot[0]-it[0])*(X-it[1])/(ot[1]-it[1])}return 0},E=(X,O,it)=>{let vt=[],ct=[];for(let _t=0;_t<=10;_t++){let Dt=_t/10,z=.16+.64*Dt,J=F(z)*X,ht=.66*(1-Math.pow(Dt,2.2))*J;for(let ut=0;ut<=8;ut++){let U=(ut/8*2-1)*ht;if(vt.push(U,z*O,Math.sqrt(Math.max(0,J*J-U*U))*it+.004),_t&&ut){let rt=_t*9+ut,W=rt-1,et=rt-9,k=et-1;ct.push(k,et,W,W,et,rt)}}}let Mt=new Se;return Mt.setAttribute("position",new Qt(vt,3)),Mt.setIndex(ct),Mt.computeVertexNormals(),Mt},Y=(X,O,it,ot,ft=.55,vt="patch")=>{let ct=Rt[0][0],Mt=[[ct*.92,-.6],[ct*1.02,-.28],...Rt],_t=t.add(X,new ri(Mt.map(([Dt,z])=>new At(Dt*O,z*it)),22),t.std(ot),0,0,0);_t.scale.z=ft,vt==="oval"?t.oval(X,t.plain(_(ot)),0,it*.4,O*ft*.52,O*.5,it*.32,O*.1):vt==="patch"&&t.add(X,E(O,it,ft),t.plain(_(ot)))},st=n.ear;for(let X of[-1,1]){let O=X<0?v:w,it,ot,ft=0,vt=0,ct=0,Mt=!1;if(st==="pointy"||st==="big"||st==="small"){let _t=u?{pointy:[.16,.37,.58,.72,.1,.28],big:[.185,.46,.6,.7,.06,.38],small:[.12,m?.19:.23,.55,.76,.12,.27]}[st]:{pointy:[.155,.36,.56,.74,.06,.33],big:[.19,.455,.6,.7,.02,.41],small:[.102,.19,.52,.79,.1,.3]}[st];it=bt(X*_t[2],_t[3],_t[4],st==="small"&&m?0:.045),ot=t.group(b,it.p.x,it.p.y,it.p.z),ct=-X*_t[5],vt=X*.28,Y(ot,_t[0],_t[1],O,st==="small"&&!u?.68:.55,st==="small"&&!u?"oval":"patch"),mt=Math.max(mt,it.p.y+_t[1]*Math.cos(_t[5]))}else if(st==="semi"){it=bt(X*.6,.72,.04,.04),ot=t.group(b,it.p.x,it.p.y,it.p.z),ct=-X*.3,vt=X*.2,Y(ot,.13,.16,O,.55,null);let _t=t.group(ot,0,.13,.01);_t.rotation.x=2.05,t.oval(_t,t.std(O),0,.06,.012,.105,.075,.028)}else if(st==="fold")it=bt(X*.45,.84,.25,.01),ot=t.group(b,it.p.x,it.p.y,it.p.z),ft=1.2,ct=-X*.25,t.oval(ot,t.std(O),0,.035,0,.1,.065,.035);else{let _t=st==="long",Dt=_t&&m,z=bt(X*.8,.58,-.03,-.012).p,J=[bt(X*.5,.86,-.05,.012).p,z.clone(),bt(X,.12,0,-.03).p,new C(X*(f[0]+.042),_t?-.2:-.13,.002),new C(X*(f[0]+(_t?.036:.022)),_t?-.4:-.255,.008)];_t&&J.push(new C(X*(f[0]+.016),-.475,.014)),ot=t.group(b,z.x,z.y,z.z),Mt=!0;for(let j of J)j.sub(z);let ht=_t?Dt?.15:.125:.118,ut=_t?Dt?.058:.04:.034,U=j=>Math.pow(Ke(j,0,.34),.7)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(j-.7)/.3),2.2))),rt=(j,pt)=>[Math.cos(pt)*.8,1-2*j,Math.sin(pt)*.8],W=Et?(j,pt)=>{let It=rt(j,pt),Ut=Math.hypot(It[0],It[1],It[2]);return 1+1.6*(Et(It[0]/Ut,It[1]/Ut,It[2]/Ut).r-1)*Ke(j,.1,.3)}:Ct&&_t?(j,pt)=>{let It=rt(j,pt),Ut=Math.hypot(It[0],It[1],It[2]);return 1+.5*(Ct(It[0]/Ut,It[1]/Ut,It[2]/Ut)-.8)*Ke(j,.1,.3)}:null,et=new Tt(O),k=My(J,d(30),d(16),new C(X,.12,0).normalize(),j=>.012+ht*U(j),j=>.01+ut*U(j),W,Et?(j,pt,It)=>{let Ut=rt(j,pt),kt=Math.hypot(Ut[0],Ut[1],Ut[2]);It.copy(et).multiplyScalar(Et(Ut[0]/kt,Ut[1]/kt,Ut[2]/kt).v)}:(j,pt,It)=>It.copy(et));t.add(ot,k,t.paint)}ot.rotation.set(ft,vt,ct),ot.userData.pid=X<0?gn.earL:gn.earR,Bt.push({g:ot,rx:ft,ry:vt,rz:ct,floppy:Mt})}return{head:b,eyes:yt,ears:Bt,tongue:Kt,mouthW:S,mouthO:y,blush:A,brow:N,mouthAt:gt,lickK:St,onHead:bt,earTop:mt}}var{SS:ws,clamp:by,ball:Af,puffField:Sy,fleeceField:wy,tube:Ef,pidAttr:Ty}=zn,Aa=new C(1,0,0),Ay=new C(0,1,0),Ey=(i,t,e)=>i+(t-i)*e;function Ra(i,t){return new bn(i.map(n=>new C(n[0],n[1],n[2]))).getSpacedPoints(t-1)}function If(i){let{kit:t,root:e,pelvisG:n,L:s,Z:r,col:o,M:a,sdfMesh:c}=i,h=t.seg,u=s.colors,f=s.coat,d=r.cat,l=t.group(n,...r.TAIL_PIVOT,"tail");l.userData.pid=gn.tail,l.rotation.order="YXZ";let p=u.tailTip?new Tt(u.tailTip):null,x=s.tail,g=f==="fluffy"||f==="long",m={tailG:l,kind:x,dyn:null,kit:t,root:e,pelvisG:n,Z:r,cat:d,hz:x==="plume"?1:x==="curl"?1.1:x==="stub"?1.4:x==="straight"?1:.5,amp:x==="straight"?.5:.28},v=_=>a.stripes?1-ws(Math.abs(_/.15%1-.5),.16,.24):0,w=(_,P)=>(M,T,b)=>{b.copy(o.tail),P&&a.stripes&&b.lerp(a.stripes,v(M)*(1-ws(M,.86,.9))*ws(M,.08,.12)),p&&b.lerp(p,ws(M,_,_+.08))};if(x==="plume")if(f==="curly"){t.add(l,Ef([[0,-.03,.03],[0,.08,-.03],[0,.17,-.05]],10,8,()=>.036,w(2,!1)),t.paint);let _=wy(!1),P=p||o.tail;t.add(l,Af(h(32),h(24),(M,T,b)=>_(M,T,b).r,(M,T,b,S)=>S.copy(P).multiplyScalar(_(M,T,b).v)),t.paint,0,.25,-.05,.118,.118,.118),m.pom=!0}else{let _=c(r.tailPuff,r.tailSmooth,[-.26,.38+r.UP0,-.64],[.26,.92+r.UP0,-.1],cr.tail,p?(P,M,T,b,S,y,A)=>A.copy(o.tail).lerp(p,ws(M-r.UP0,.66,.76)):(P,M,T,b,S,y,A)=>A.copy(o.tail));_.translate(-r.TAIL_PIVOT0[0],-r.TAIL_PIVOT0[1],-r.TAIL_PIVOT0[2]),t.add(l,_,t.paint).name="plume"}else if(x==="curl"){let _=[[0,-.04,.05],[0,0,0],[-.08,.12,-.1],[-.065,.27,-.14],[.044,.35,-.13],[.17,.32,-.11],[.21,.22,-.11],[.16,.17,-.14],[.12,.19,-.156]],P=f==="fluffy"?1.3:f==="long"?1.2:1;t.add(l,Ef(_,h(46),h(14),M=>P*(.062+.05*Math.pow(Math.sin(Math.PI*M),.55)-.06*ws(M,.79,1)),w(.8,!1)),t.paint).name="curl"}else if(x==="stub"){let _=g?Sy(12,4.4):null;t.add(l,Af(h(20),h(16),_?(P,M,T)=>1+.2*(_(P,M,T)-.8):null,(P,M,T,b)=>b.copy(p||o.tail)),t.paint,0,.03,-.02,.075,.07,.075).name="stub"}else{let _=x==="straight",P=x==="fluffy",M=_?6:8,T=_?[[0,0,0],[0,.08,-.12],[0,.2,-.2],[0,.33,-.24]]:[[0,0,0],[0,.02,-.15],[0,.12,-.27],[0,.3,-.31],[0,.45,-.25],[0,.5,-.17]],b=_?[[0,0,0],[0,.13,-.05],[0,.27,-.07],[0,.4,-.06]]:[[0,0,0],[0,.15,-.07],[0,.32,-.09],[0,.48,-.09],[0,.62,-.06],[0,.68,.01]],S=_?[[0,0,0],[0,0,-.13],[0,-.01,-.27],[0,-.02,-.4]]:[[0,0,0],[0,0,-.17],[0,-.01,-.34],[0,-.02,-.5],[0,-.02,-.66]],y=_?[[0,0,0],[.1,.08,-.07],[.24,.055,-.05],[.36,.085,.05]]:[[0,0,0],[.14,.075,-.1],[.31,.06,0],[.4,.06,.17],[.41,.1,.33],[.37,.26,.4]],A=_?[[0,0,0],[.05,.12,-.1],[.15,.055,-.19],[.28,.055,-.2]]:[[0,0,0],[.09,.11,-.12],[.25,.055,-.15],[.39,.055,-.02],[.43,.055,.17],[.39,.07,.33]],R=_?g?.068:.052:P?.085:.044,D=_?L=>R*(1-.55*ws(L,.3,1))*(L>.94?Math.sqrt(Math.max(.04,1-((L-.94)/.06)**2)):1):L=>R*(P?1+.25*Math.sin(Math.PI*L):1)*(L>.9?Math.sqrt(Math.max(.03,1-((L-.9)/.1)**2)):1);m.dyn={N:M,dog:_,fat:P,rows:h(_?22:40),radial:h(_?12:14),radius:D,paint:w(_?.78:.82,!_),S:Ra(T,M),U:Ra(b,M),K:Ra(S,M),Ts:y,Ls:A}}return m}function Pf(i,t,e){let n=i.dyn;if(!n)return;let{rows:s,radial:r,N:o}=n,a=(s+1)*r,c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),f=[],d=new Tt;n.rad=new Float32Array(s+1);for(let g=0;g<=s;g++){let m=g/s;n.rad[g]=n.radius(m);for(let v=0;v<r;v++)if(n.paint(m,v/r,d),d.toArray(u,(g*r+v)*3),g){let w=(g-1)*r+v,_=(g-1)*r+(v+1)%r,P=w+r,M=_+r;f.push(w,_,P,P,_,M)}}n.rad[s]=.001;let l=new Se;l.setAttribute("position",new Ce(c,3)),l.setAttribute("normal",new Ce(h,3)),l.setAttribute("color",new Ce(u,3)),l.setIndex(f),Ty(l,gn.tail);let p=i.kit.add(i.root,l,i.kit.paint);p.name="tail-tube",p.frustumCulled=!1,p.userData.pid=gn.tail,n.mesh=p,n.geo=l;let x=(g,m)=>Ra(g.map((v,w)=>w?[m.x+v[0],v[1],m.z+v[2]]:[m.x,m.y,m.z]),o);n.T=x(n.Ts,t),n.Lz=x(n.Ls,e),n.B=Array.from({length:o},()=>new C),n.C=Array.from({length:o},()=>new C),n.P=Array.from({length:s+1},()=>new C)}var Cf=new C,jr=new C,Ah=new C,lr=new C,ji=new C,ui=new C,Ea=new C,Eh=new be,Ca=new be,Rf=new be,Ch=new C;function Cy(i,t,e){let n=i.length,s=Math.min(n-2,Math.floor(t)),r=t-s,o=i[Math.max(0,s-1)],a=i[s],c=i[s+1],h=i[Math.min(n-1,s+2)],u=r*r,f=u*r,d=-.5*f+u-.5*r,l=1.5*f-2.5*u+1,p=-1.5*f+2*u+.5*r,x=.5*f-.5*u;return e.set(d*o.x+l*a.x+p*c.x+x*h.x,d*o.y+l*a.y+p*c.y+x*h.y,d*o.z+l*a.z+p*c.z+x*h.z)}function Df(i,t){let e=i.tailG,n=i.kind,{thP:s,sit:r,lie:o,wAir:a,bounce:c,sad:h,bow:u,tailUp:f,tailBack:d,wave:l,calm:p,tt:x}=t,g=f*(1-r),m=p?0:.06*f*Math.sin(x*40);if(n==="plume"){e.rotation.set(s*.8+.25*o-.2*a+c*1.2-.35*h-.12*u-.32*g-1.25*d,(l*.3*(1-f)+.5*r)*(1-.6*g),(l*.3*(1-f)-(.95-.22*f)*r-.3*o)*(1-.6*g)*(1-.5*d)+m),e.scale.setScalar(1+.22*f);return}if(n==="curl"){e.rotation.set(s*.85+.2*o-.15*a+c*.9-.4*h-.1*u-.15*g-1.1*d,(l*.22*(1-f)+.45*r)*(1-.5*g),(l*.34*(1-f)-.55*r-.25*o)*(1-.5*d)+m),e.scale.setScalar(1+.1*f);return}if(n==="stub"){e.rotation.set(s*.6+c*.8-.25*h-.3*g,l*.55*(1-f),l*.25*(1-f)+m),e.scale.setScalar(1+.15*f);return}let v=i.dyn;if(!v||!v.mesh)return;let w=Math.max(d,t.roll||0),_=v.N,P=i.pelvisG,M=r,T=o*(1-w),b=w*(1-r),S=g*(1-T)*(1-b),y=Math.max(0,1-M-T-b),A=by(M+T,0,1);Ch.set(i.Z.TAIL_PIVOT[0],i.Z.TAIL_PIVOT[1],i.Z.TAIL_PIVOT[2]);for(let $=0;$<_;$++)Cf.copy(v.S[$]).lerp(v.U[$],S),jr.copy(Cf).multiplyScalar(y).addScaledVector(v.K[$],b).multiplyScalar(1/Math.max(1e-6,y+b)),jr.add(Ch).applyQuaternion(P.quaternion).add(P.position),v.B[$].copy(jr).multiplyScalar(y+b).addScaledVector(v.T[$],M).addScaledVector(v.Lz[$],T).multiplyScalar(1/Math.max(1e-6,y+b+M+T));jr.copy(Ch).applyQuaternion(P.quaternion).add(P.position).sub(v.B[0]);for(let $=0;$<_;$++)v.B[$].addScaledVector(jr,1-$/(_-1)*A);let R=t.amp,D=v.dog?.55:.85,L=1-A;v.C[0].copy(v.B[0]),Eh.identity();for(let $=0;$<_-1;$++){Ah.subVectors(v.B[$+1],v.B[$]),lr.crossVectors(Ah,Aa);let xt=lr.length();xt>1e-5?lr.multiplyScalar(1/xt):lr.set(0,0,0),lr.multiplyScalar(L).addScaledVector(Ay,A).normalize();let Pt=v.dog?$===0?1:.32:.42,nt=$/(_-2),tt=R*Pt*Ey(1,.25+.9*nt,A)*Math.sin(t.phase-$*D)+($===0?m*2:0);Ca.setFromAxisAngle(lr,tt),$===0?Ca.premultiply(Rf.setFromAxisAngle(Aa,L*(c*1.2-.5*h-.25*a-.12*u))):$<3&&Ca.premultiply(Rf.setFromAxisAngle(Aa,L*(-.12*h+c*.3))),Eh.multiply(Ca),v.C[$+1].copy(Ah).applyQuaternion(Eh).add(v.C[$])}for(let $=1;$<_;$++){let xt=v.rad[Math.round($/(_-1)*v.rows)]+.004;v.C[$].y<xt&&(v.C[$].y=xt)}let G=v.rows,B=v.radial,K=v.P,q=v.geo.attributes.position.array,lt=v.geo.attributes.normal.array;for(let $=0;$<=G;$++)Cy(v.C,$/G*(_-1),K[$]);for(let $=0;$<=G;$++){ji.subVectors(K[Math.min(G,$+1)],K[Math.max(0,$-1)]).normalize(),$===0?(ui.copy(Aa).addScaledVector(ji,-ji.x),ui.lengthSq()<1e-4&&ui.set(0,1,0).addScaledVector(ji,-ji.y),ui.normalize()):ui.addScaledVector(ji,-ui.dot(ji)).normalize(),Ea.crossVectors(ji,ui);let xt=v.rad[$],Pt=$*B*3;for(let nt=0;nt<B;nt++){let tt=nt/B*Math.PI*2,dt=Math.cos(tt),bt=Math.sin(tt),yt=ui.x*dt+Ea.x*bt,zt=ui.y*dt+Ea.y*bt,Nt=ui.z*dt+Ea.z*bt;q[Pt+nt*3]=K[$].x+yt*xt,q[Pt+nt*3+1]=K[$].y+zt*xt,q[Pt+nt*3+2]=K[$].z+Nt*xt,lt[Pt+nt*3]=yt,lt[Pt+nt*3+1]=zt,lt[Pt+nt*3+2]=Nt}}v.geo.attributes.position.needsUpdate=!0,v.geo.attributes.normal.needsUpdate=!0}var{SS:re,clamp:ts,clamp01:Ue,rgb:Ry,mixHex:Rh,lumHex:Ff,lightenHex:Lf,INK:Iy,sphereDots:Py,stroke:Uf,bake:Dy,stampPids:Fy,pidAttr:Ly,flattenFace:Uy}=zn;var Ph=$d,Dh=Qd,Fh=jd,jn=i=>new C(i[0],i[1],i[2]),to=new C,Ny=new C,Lv=new be,di=new C(1,0,0),Ia=new C(0,1,0);function La(i,t,e,n,s,r,o){let a=of(i,e,n,s);if(af(a.pos,i,s*.3,1),o!=null)for(let c=1;c<a.pos.length;c+=3)a.pos[c]<o&&(a.pos[c]=o);return cf(a,t,s*.6,r)}function Ih(i,t,e,n,s,r={}){let o=[],a=[],c=[],h=new Tt,u=t+(s?0:1),f=r.loop?i:i+1;for(let l=0;l<f;l++)for(let p=0;p<u;p++)e(l/i,p/t).toArray(o,o.length),n(l/i,p/t,h),c.push(h.r,h.g,h.b);for(let l=0;l<i;l++)for(let p=0;p<(s?u:u-1);p++)a.push([l*u+p,(l+1)%f*u+p,l*u+(p+1)%u,(l+1)%f*u+(p+1)%u,l,p]);let d=new Se;if(d.setAttribute("position",new Qt(o,3)),d.setAttribute("color",new Qt(c,3)),d.setIndex(a.flatMap(([l,p,x,g])=>[l,p,x,x,p,g])),d.computeVertexNormals(),r.hard){let l=d.attributes.normal.array,p=[],x=[],g=[],m=[];a.forEach(([v,w,_,P,M,T],b)=>{n((M+.5)/i,(T+.5)/t,h);for(let S of[v,w,_,P])p.push(o[S*3],o[S*3+1],o[S*3+2]),x.push(l[S*3],l[S*3+1],l[S*3+2]),g.push(h.r,h.g,h.b);m.push(b*4,b*4+1,b*4+2,b*4+2,b*4+1,b*4+3)}),d.dispose(),d=new Se,d.setAttribute("position",new Qt(p,3)),d.setAttribute("normal",new Qt(x,3)),d.setAttribute("color",new Qt(g,3)),d.setIndex(m)}return d}function Lh(i,t){let e=t&&t.kind?{neck:t}:t||{},n=e.neck||null,s=Mf(i),r=s.colors,o=s.marks||{},a=nf(1),c=at=>new Tt(at),h=vh(s),u=bh(s),{UP:f,HR:d,HEAD:l,BC:p,BR:x,S0:g,MID:m,HN_R:v,LEGS:w}=u,{RING:_,RU:P,ringPt:M,ringOut:T,ringTan:b}=u.WEAR,S=u.drapeD,y=new xe;y.name="uchinoko3d";let A=r.chest===r.body?Lf(r.body,Ff(r.body)>.7?0:.1):r.chest,R=r.face===r.main?Lf(r.main,Ff(r.main)>.7?0:.16):r.face,D=r.chest!==r.body?Rh(r.body,r.chest,.5):r.body,L=r.body!==r.main&&r.chest!==r.body&&r.paws!==r.body,G=L?r.main:r.body,B={main:c(r.main),body:c(r.body),face:c(r.face),chest:c(A),paws:c(r.paws),muzzle:c(R),ruff:c(D),tail:c(r.tail)},K={};for(let at of["stripes","spots","patchL","patchR","brows","mask","saddle"])o[at]&&(K[at]=c(o[at]));let q=a.group(y,0,0,0,"chest"),lt=a.group(y,0,0,0,"pelvis"),$=a.group(y,0,0,0,"neck"),xt=w.map((at,Ht)=>a.group(y,0,0,0,"paw"+Ht)),Pt=u.ruff==="none"?q:$,nt=Tf({kit:a,root:y,L:s,Z:u,col:B,hex:{chest:A,muzzle:R},M:K}),{head:tt,eyes:dt,ears:bt,tongue:yt,mouthW:zt,mouthO:Nt,blush:Yt,brow:Kt}=nt,gt=La(u.manePuff,u.maneSmooth,[-.52,.2+f,-.32],[.52,.8+f,.62],cr.mane,u.COL?(at,Ht,jt,me,Lt,ee,Zt)=>{Zt.copy(B.body).lerp(B.ruff,(u.ruff==="big"?0:.7)+(u.ruff==="big"?1:.3)*re(jt,-.05,.25)),u.maneV&&Zt.multiplyScalar(u.maneV(at,Ht,jt))}:(at,Ht,jt,me,Lt,ee,Zt)=>{Zt.copy(L?B.main:B.body).lerp(B.chest,.9*re(ee,.45,.85)*(1-re(Math.abs(at),.11,.2)))}),St=a.add($,gt,a.skin);St.name="mane",St.userData.pid=gn.torso;let N=n&&n.kind==="scarf"?n.p||{}:null,Bt=[];if(N){let at=(N.tri||[N.c,N.c,N.c]).map(Q=>new Tt(Q)),Ht=51,jt=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],me=new C,Lt=new C,ee=Ih(jt.length,Ht*3,(Q,V)=>{let[wt,Ft]=jt[Math.round(Q*jt.length)%jt.length],Vt=V*Math.PI*2,qt=(Ft?-.014:.011+.006*(1-wt*wt))-.1*wt*_.hb;return M(Vt,Lt).addScaledVector(T(Vt,me),qt).addScaledVector(P,wt*_.hb).clone()},(Q,V,wt)=>wt.copy(at[Math.floor(V*Ht+1e-6)%3]),!0,{loop:!0,hard:!0}),Zt=a.add(Pt,ee,a.cloth);Zt.name="band",Zt.userData.pid=gn.band;let we=.52,ie=M(we).addScaledVector(T(we),.034).addScaledVector(P,-.012),Oe=b(we),I=T(we),H=a.add(Pt,a.sphere,a.std(N.c||"#ffffff"),ie.x,ie.y,ie.z,.052,.047,.04);H.quaternion.setFromRotationMatrix(new ae().makeBasis(Oe,P,I)),H.userData.pid=gn.knot;let Z=[0,0,0,0,0];[[.25,.25,.085,gn.endA,.012],[-.32,.19,.078,gn.endB,0]].forEach(([Q,V,wt,Ft,Vt],qt)=>{let te=[],Gt=[],Jt=ie.clone().addScaledVector(P,-.02).addScaledVector(I,.012),_e=new C(0,-1,0).addScaledVector(I,.5).addScaledVector(Oe,Q).normalize();for(let Be=0;Be<=14;Be++){Be&&(Jt.addScaledVector(_e,V/14),_e.lerp(to.set(0,-1,0).addScaledVector(Oe,Q*.35),.3).normalize());for(let ue=0;ue<4;ue++){let Ve=S(Jt.x,Jt.y,Jt.z)-(.03+Vt);Ji(S,Jt.x,Jt.y,Jt.z,.008,Z),Ve<0&&Jt.addScaledVector(to.set(Z[0],Z[1],Z[2]),-Ve)}Ji(S,Jt.x,Jt.y,Jt.z,.02,Z),te.push(Jt.clone()),Gt.push(new C(Z[0],Z[1],Z[2]))}let ye=a.group(Pt,ie.x,ie.y,ie.z,"scarf-end"+qt),ce=Be=>Ny.subVectors(te[Math.min(14,Be+1)],te[Math.max(0,Be-1)]).normalize(),se=Be=>{let ue=ce(Be).clone(),Ve=new C().crossVectors(ue,Gt[Be]).normalize(),kn=new C().crossVectors(Ve,ue).normalize();return{t:ue,w:Ve,n:kn}},Wt=te.map((Be,ue)=>se(ue)),an=Be=>wt*(.6+.4*re(Be,0,.3))*.5,ge=Ih(14,8,(Be,ue)=>{let Ve=Math.round(Be*14),kn=Math.round(ue*8)%8,un=kn>=4,Vn=un?(7-kn)/3:kn/3,Gn=Wt[Ve];return te[Ve].clone().sub(ie).addScaledVector(Gn.w,(Vn*2-1)*an(Be)).addScaledVector(Gn.n,(un?-.006:.006)+.008*Math.sin(Vn*Math.PI)*(un?0:1))},(Be,ue,Ve)=>Ve.copy(at[[1,2,0][Math.floor(Be*V/.04)%3]]),!0,{hard:!0}),Qe=a.add(ye,ge,a.cloth);Qe.userData.pid=Ft;let Ri=a.plain(N.tri?N.tri[0]:Rh(N.c,"#2A1E2A",.3)),hn=Wt[14];for(let Be of[-.6,0,.6]){let ue=te[14].clone().sub(ie).addScaledVector(hn.w,Be*an(1)),Ve=ue.clone().addScaledVector(hn.t,.034);Uf(a,ye,[ue.toArray(),Ve.toArray()],.008,Ri).userData.pid=Ft}ye.userData.pid=Ft,Bt.push({g:ye,ax:0,az:0,vx:0,vz:0,len:V})})}let mt=yf({kit:a,head:tt,neckG:Pt,HR:d,eyes:dt,sheet:Ih,ringPt:M,ringOut:T,ringTan:b,RU:P,RING:_,maneSmooth:S,hang:Pt===q},{head:e.head,face:e.face,neck:n&&n.kind!=="scarf"?n:null});if(mt.hideEars&&s.ear!=="pointy"&&s.ear!=="big")for(let at of bt)at.floppy||(at.g.visible=!1);let Et=If({kit:a,root:y,pelvisG:lt,L:s,Z:u,col:B,M:K,sdfMesh:La}),Ct=Et.tailG,Xt=a.plain(Rh(r.paws,Iy,.36));w.forEach((at,Ht)=>{if(xt[Ht].userData.pid=gn.torso,!at.hind)for(let jt of[-1,1]){let me=[.62,.3,-.02,-.3].map(Lt=>{let ee=jt*.34,Zt=Math.sqrt(Math.max(0,1-ee*ee-Lt*Lt));return[at.paw[0]+ee*at.pawR[0],at.paw[1]+Lt*at.pawR[1],at.paw[2]+Zt*at.pawR[2]+.0015]});Uf(a,xt[Ht],me,.0048,Xt)}}),Fy(y),Dy(y,new Set([y,q,$,lt,Ct,tt,zt,Nt,Yt,Kt,...xt,...dt,...dt.flatMap(at=>Object.values(at.userData.parts)),...bt.map(at=>at.g),...Bt.map(at=>at.g),...mt.pivots]),new Set([yt])),Uy(tt,d);let Rt=u.ruff==="none"?[.5,.62]:[.36,.52],F=K.spots?Py(34,1.7).filter(at=>at[1]>-.4):[],E=!!(K.saddle||o.bodyPatch||K.stripes||K.spots),Y=h&&!E||!L&&!E&&r.paws===G&&!u.coatV&&(u.ruff==="big"||A===r.body),st=[0,0,0],X=(at,Ht,jt,me)=>((Ht-at.j0[0])*(at.j1[0]-at.j0[0])+(jt-at.j0[1])*(at.j1[1]-at.j0[1])+(me-at.j0[2])*(at.j1[2]-at.j0[2]))/(at.a*at.a),O=(at,Ht,jt,me)=>at.hind||u.ruff==="big"?1:re(X(at,Ht,jt,me),.1,.6),it=(at,Ht,jt,me)=>re(X(at,Ht,jt,me),-.08,.1),ot=(at,Ht,jt,me,Lt,ee,Zt)=>{let we=1-re(Math.abs(at),.11,.2),ie=Ht-f,Oe=Math.max(re(-Lt,.45,.85)*re(ie,.1,.17)*we,re(ee,.45,.85)*(1-re(ie,Rt[0],Rt[1]))*re(ie,.16,.22)*we);if(Y){Zt.copy(B.body).lerp(B.chest,.9*Oe);return}let I=u.coreD(at,Ht,jt),H=1,Z=0;for(let ce=0;ce<4;ce++){let se=u.legD(w[ce],at,Ht,jt);se<H&&(H=se,Z=ce)}let Q=re(I-H,-.035,.03),V=Z<2&&u.ruff!=="big"?(1-re(H-I,.035,.08))*it(w[Z],at,Ht,jt):0,wt=(1-Q)*(1-V),Ft=(at-p[0])/x[0],Vt=(Ht-p[1])/x[1],qt=(jt-p[2])/x[2],ne=Math.sqrt(Ft*Ft+Vt*Vt+qt*qt)||1,te=Ft/ne,Gt=Vt/ne,Jt=qt/ne;Zt.copy(B.body);let _e=0,ye=0;if(L||K.saddle){for(let ce of w)ce.hn&&(_e=Math.max(_e,1-re($n(at-ce.hn[0],Ht-ce.hn[1],jt-ce.hn[2],v[0],v[1],v[2]),.02,.09)));Q>0&&w[Z].hind&&(u.legParts(w[Z],at,Ht,jt,st),ye=Q*(1-re(st[0]-st[1],-.03,.03)))}if(L){let ce=Jt-.15,se=.07-(ce<0?.58:.46)*ce*ce,Wt=re(Gt-se,-.1,.1)*(1-re(Jt,.45,.75)*(1-re(Math.abs(te),.3,.55)))*wt;Zt.lerp(B.main,1-Math.max(Wt,_e,ye))}if(K.saddle){let ce=Math.max(0,-Jt-.2),se=.25-.8*ce*ce;Zt.lerp(K.saddle,Math.max(re(Gt-se,-.13,.13)*(1-re(Jt,.62,.9))*wt,_e,ye))}if(o.bodyPatch){let ce=(se,Wt,an,ge)=>{let Qe=Math.cos(ge*Math.PI/180);return re((te*se+Gt*Wt+Jt*an)/Math.hypot(se,Wt,an),Qe-.05,Qe+.05)*wt};K.patchR&&(Zt.lerp(K.patchR,ce(.8,.3,.1,36)),Zt.lerp(K.patchR,ce(-.45,.65,-.6,22))),K.patchL&&(Zt.lerp(K.patchL,ce(-.8,-.12,-.5,27)),Zt.lerp(K.patchL,ce(-.75,-.3,.45,18)))}if(Zt.lerp(B.chest,.9*Oe*(1-V)),K.stripes){let ce=re(Gt,-.3,-.05)*(1-re(Jt,.42,.62))*(1-re(-Jt,.72,.9)*(1-re(Gt,.35,.6))),se=Jt*3.1-.28*(1-Gt)*(1-Gt),Wt=1-re(Math.abs((se%1+1)%1-.5),.16,.24),an=(1-re(Math.abs(te),.07,.12))*re(Gt,.8,.88)*(1-re(Jt,.5,.7));if(Zt.lerp(K.stripes,Math.max(Wt*ce,an)*wt),!u.short&&Q>0){let ge=w[Z],Qe=(ge.j0[1]-Ht)/(ge.j0[1]-Qi);Zt.lerp(K.stripes,Math.max(1-re(Math.abs(Qe-.6),.035,.06),1-re(Math.abs(Qe-.76),.035,.06))*Q)}}if(K.spots){let ce=0;for(let se of F){let Wt=1-(te*se[0]+Gt*se[1]+Jt*se[2]);ce=Math.max(ce,1-re(Wt,.008,.016))}Zt.lerp(K.spots,ce*(1-re(Jt,.5,.7))*wt)}r.paws!==G&&Q>0&&(u.legParts(w[Z],at,Ht,jt,st),Zt.lerp(B.paws,Q*re(st[1]-st[2],-.02,.025))),u.coatV&&Zt.multiplyScalar(1-(1-u.coatV(at,Ht,jt))*wt)},ft=La(u.torsoPuff,u.torsoSmooth,[-.46,-.03,-.54+Math.min(0,u.zb)],[.46,.72+f,.46],cr.torso,ot,.0015),vt=ft.attributes.position.count,ct=ft.attributes.position.array,Mt=new Uint16Array(vt*4),_t=new Float32Array(vt*4),Dt=16,z=new Float32Array(Dt),J=[0,0,0],ht=[9,9,9,9];for(let at=0;at<vt;at++){let Ht=ct[at*3],jt=ct[at*3+1],me=ct[at*3+2];z.fill(0);let Lt=u.coreD(Ht,jt,me),ee=0;for(let ie=0;ie<4;ie++)ht[ie]=Ht>0!=w[ie].s>0&&Math.abs(Ht)>.1?9:(u.legParts(w[ie],Ht,jt,me,J),Sn(Sn(J[0],J[1],.02),J[2],.03));if(w.forEach((ie,Oe)=>{if(ht[Oe]>8)return;u.legParts(ie,Ht,jt,me,J);let I=ht[Oe],H=1;for(let Vt=0;Vt<4;Vt++)Vt!==Oe&&(H*=re(ht[Vt]-I,-.02,.02));let Z=re(Lt-I,-.035,.03)*H,Q=0;Z*=O(ie,Ht,jt,me),ie.hn&&(Q=1-re($n(Ht-ie.hn[0],jt-ie.hn[1],me-ie.hn[2],v[0],v[1],v[2]),-.03,.05));let V=re(J[0]-J[1],-.03,.03),wt=re(J[1]-J[2],-.02,.025),Ft=2+Oe*3;z[Ft]=Z*(1-V),z[Ft+1]=Z*V*(1-wt),z[Ft+2]=Z*V*wt,ee+=z[Ft]+z[Ft+1]+z[Ft+2],ie.hn&&(z[12+Oe]=Q*(1-Z),ee+=z[12+Oe])}),ee>1){for(let ie=2;ie<Dt;ie++)z[ie]/=ee;ee=1}let Zt=1-re(me+u.back,-.17,.06);z[0]=(1-ee)*(1-Zt),z[1]=(1-ee)*Zt;let we=0;for(let ie=0;ie<4;ie++){let Oe=0;for(let I=1;I<Dt;I++)z[I]>z[Oe]&&(Oe=I);Mt[at*4+ie]=Oe,_t[at*4+ie]=z[Oe],we+=z[Oe],z[Oe]=-1}for(let ie=0;ie<4;ie++)_t[at*4+ie]=Math.max(0,_t[at*4+ie])/we}ft.setAttribute("skinIndex",new Ce(Mt,4)),ft.setAttribute("skinWeight",new Ce(_t,4)),Ly(ft,gn.torso);let ut=[],U=at=>{let Ht=new Er;return Ht.name=at,y.add(Ht),ut.push(Ht),Ht},rt=U("b-chest"),W=U("b-pelvis"),et=w.map((at,Ht)=>({L:at,upper:U("b-up"+Ht),lower:U("b-low"+Ht),paw:U("b-paw"+Ht),j0:jn(at.j0),j1:jn(at.j1),j2:jn(at.j2),dirU:jn(at.j1).sub(jn(at.j0)).normalize(),dirL:jn(at.j2).sub(jn(at.j1)).normalize(),pole:jn(at.pole),home:jn(at.j2)})),k=[U("b-hn2"),U("b-hn3")];y.updateMatrixWorld(!0);let j=new Jo(ut),pt=new tr(ft,a.skin);pt.name="torso",pt.castShadow=!0,pt.receiveShadow=!1,pt.frustumCulled=!1,y.add(pt),pt.bind(j,new ae);let It=[];for(let at=0;at<vt;at++){let Ht=ct[at*3],jt=ct[at*3+1],me=ct[at*3+2];me<p[2]&&u.coreD(Ht,jt,me)<.015&&It.push(Ht,jt,me)}let Ut=.1,kt=at=>{let Ht=new be().setFromAxisAngle(di,-at),jt=new be().setFromAxisAngle(di,-(at+Ut)),me=m.clone().sub(g).applyQuaternion(Ht).add(g),Lt=9;for(let ee=0;ee<It.length;ee+=3)to.set(It[ee],It[ee+1],It[ee+2]).sub(m).applyQuaternion(jt).add(me),to.y<Lt&&(Lt=to.y);return Lt},$t=0,oe=1.2;for(let at=0;at<22;at++){let Ht=($t+oe)/2;kt(Ht)>.012?$t=Ht:oe=Ht}let Ie=$t,Ye=.4,Ne=Math.max(0,.012-kt(Ie+Ye)),nn=w.map(at=>{if(!at.hind)return[at.s*.09*u.kx,Qi,at.foot[2]-.005];let Ht=new be().setFromAxisAngle(di,-Ie),jt=new be().setFromAxisAngle(di,-(Ie+Ut)),me=m.clone().sub(g).applyQuaternion(Ht).add(g),Lt=jn(at.j0).sub(m).applyQuaternion(jt).add(me);return u.reach(Lt.toArray(),[at.s*(Math.abs(Lt.x)+.155*u.kleg),Qi,Lt.z+.17*u.kleg],u.lenH)});{let at=new be().setFromAxisAngle(di,-Ie),Ht=new be().setFromAxisAngle(di,-(Ie+Ut)),jt=m.clone().sub(g).applyQuaternion(at).add(g);Pf(Et,jn(u.TAIL_PIVOT).sub(m).applyQuaternion(Ht).add(jt),new C(u.TAIL_PIVOT[0],u.TAIL_PIVOT[1]-u.lieDrop,u.TAIL_PIVOT[2]))}return sf(y,a.ink),y.userData.height=.33+f,y.userData.ink=a.ink,y.userData.flats=a.flats,y.userData.size={H:.33+f,BW:x[0],BH:x[1],BL:x[2],HR:d,headY:l[1],headZ:l[2],top:l[1]+d[1]+.2,fit:u.fit,mouth:nt.mouthAt,topY:Math.max(.36,nt.earTop-.11)},y.userData.rig3={Z:u,head:tt,eyes:dt,ears:bt,tongue:yt,tongue0:yt.position.clone(),lickK:nt.lickK,mouthAt:nt.mouthAt,mouthW:zt,mouthO:Nt,blush:Yt,brow:Kt,chestG:q,pelvisG:lt,neckG:$,pawG:xt,tailG:Ct,tail:Et,ends:Bt,hang:mt.hang,hangK:Pt===q?Vy:0,bChest:rt,bPelvis:W,legRig:et,hnBones:k,skeleton:j,skin:pt,sitC:Ie,sitP:Ut,sitFoot:nn,begA:Ye,begLift:Ne,lieDrop:u.lieDrop,seed:Ry(r.main)[0]%17/10,st:null},Na(y,0,0,{sit:0}),y}function Ua(i){let t=i.userData.rig3;t&&t.skeleton&&t.skeleton.dispose(),Jd(i)}var hr=.58,By=[0,.5,.56,.06],qe=new C,Fe=new C,Pa=new C,ti=new C,ei=new C,eo=new C,le=new C,Ci=new be,Ts=new be,Da=new be,Fa=new be,no=new C,zy=new C,Oy=new C,ky=.5,Vy=.5,ze=(i,t,e)=>i+(t-i)*e;function Gy(i){return{phi:0,v:0,dropF:0,dropH:0,legs:i.legRig.map(t=>({p:t.home.clone(),sw:null,cyc:-1,lift:0,pitch:0})),bounce:0,bounceV:0,lastBy:0,wagT:0}}function Hy(i,t,e,n,s,r,o){let a=Math.max(1,Math.ceil(o/.012)),c=o/a;for(let h=0;h<a;h++)i[e]+=(-s*s*(i[t]-n)-2*r*s*i[e])*c,i[t]+=i[e]*c}function Na(i,t,e,n={}){let s=i.userData.rig3;if(!s)return;let r=s.Z,o=r.S0,a=r.MID,c=r.kleg,h=s.st||(s.st=Gy(s)),u=!!n.calm,f=u?0:t;e=ts(e||0,0,.1);let d=Ue(n.lie),l=Ue(n.sit)*(1-d),p=Ue(n.sleep),x=n.happy||0,g=Math.max(0,n.air||0),m=re(g,.03,.14),v=Ue(n.crouch),w=Ue(n.land),_=(1-l)*(1-d),P=Ue(n.beg)*l,M=Ue(n.bow)*_*(1-m),T=Ue(n.headDrop)*(1-m),b=Ue(n.sad),S=Ue(n.wag),y=Ue(n.free),A=Ue(n.curl),R=Ue(n.pawUp),D=Ue(n.pawHigh),L=n.pawSide?1:0,G=Ue(n.scratch)*l,B=Ue(n.tailUp),K=Ue(n.tailBack),q=Ue(n.groom)*l,lt=ts(n.wipe||0,0,1.2),$=Ue(n.nib),xt=n.dx||0,Pt=n.dz||0,nt=n.dth||0,tt=Math.cos(nt),dt=Math.sin(nt),bt=e>0?xt/e:0,yt=e>0?Pt/e:0,zt=e>0?nt/e:0,Nt=Math.hypot(bt,yt),Yt=Nt+Math.abs(zt)*.2;h.v+=(Nt-h.v)*(1-Math.exp(-e*10));let Kt=_<.5||m>.5||y>.5,gt=Yt>.05&&!Kt,St=ts(Yt/r.STRIDE,1.5,r.FMAX);gt&&(h.phi+=St*e);let N=0;for(let k of h.legs)k.sw&&N++;let Bt=k=>{let j=k.x-xt,pt=k.z-Pt;k.x=j*tt-pt*dt,k.z=j*dt+pt*tt};h.legs.forEach((k,j)=>{let pt=s.legRig[j].home;k.sw?Bt(k.sw.from):Bt(k.p);let It=h.phi+By[j],Ut=Math.floor(It),kt=It-Ut;if(!k.sw){let $t=Math.hypot(k.p.x-pt.x,k.p.z-pt.z);(gt?kt>=hr&&k.cyc!==Ut||$t>r.FAR:$t>.02&&N===0)?(k.sw={t:0,dur:gt?Math.max(.1,(1-(kt>=hr?kt:hr))/St):.15,from:k.p.clone(),lift:(gt?.034+.04*Ue(h.v/.8):.026)*r.LIFT},k.cyc=Ut,N++):(k.pitch=gt?.3*re(kt,hr-.1,hr):0,k.lift=0)}if(k.sw){let $t=k.sw;$t.t+=e/$t.dur;let oe=Ue($t.t),Ie=oe*oe*(3-2*oe),Ye=0,Ne=0;if(gt){let nn=hr/(2*St);Ye=(bt+zt*pt.z)*nn,Ne=(yt-zt*pt.x)*nn;let at=Math.hypot(Ye,Ne);at>r.LEAD&&(Ye*=r.LEAD/at,Ne*=r.LEAD/at)}k.p.x=$t.from.x+(pt.x+Ye-$t.from.x)*Ie,k.p.z=$t.from.z+(pt.z+Ne-$t.from.z)*Ie,k.lift=$t.lift*Math.pow(Math.sin(Math.PI*Math.pow(oe,.85)),.9),k.pitch=.55*(1-oe)*Math.sin(Math.PI*Math.pow(oe,.6))+.3*(1-re(oe,0,.25))-.2*re(oe,.5,.85)*(1-re(oe,.88,1)),$t.t>=1&&(k.sw=null,k.lift=0,k.pitch=0)}});let mt=re(h.v,.04,.35)*_*(1-m),Et=h.phi*Math.PI*2,Ct=u?0:Math.sin(f*(p>.5?1.5:2.3)),Xt=s.sitC*l+s.begA*P,Rt=(s.sitC+s.sitP)*l+s.begA*P,F=Math.cos(Et-.44*Math.PI*2),E=mt*(.012+.014*(1+Math.cos(2*Et-1.04*Math.PI)))*c,Y=-s.lieDrop*d+g-.05*v-.05*Math.sin(Math.PI*w)+.003*Ct*(1-m)-E+s.begLift*P-r.bowDrop*M-.035*T*_;Ci.setFromAxisAngle(di,-Xt-.04*v+.05*m+.46*M+.1*T*_).premultiply(Da.setFromAxisAngle(Ia,.03*mt*F)),Ts.setFromAxisAngle(di,-Rt+.06*v-.08*m+.12*M).premultiply(Da.setFromAxisAngle(Ia,-.075*mt*F)),ei.copy(o),ei.x+=.006*mt*Math.sin(Et-.3),ei.y+=Y,ei.z+=-.012*l,eo.copy(a).sub(o).applyQuaternion(Ci).add(ei);let st=0,X=0;Kt||s.legRig.forEach((k,j)=>{let pt=h.legs[j];if(pt.sw)return;let It=!k.L.hind,Ut=(k.L.a+k.L.b)*.985;It?qe.copy(k.j0).sub(o).applyQuaternion(Ci).add(ei):qe.copy(k.j0).sub(a).applyQuaternion(Ts).add(eo);let kt=(qe.x-pt.p.x)**2+(qe.z-pt.p.z)**2,$t=qe.y-(Qi+Math.sqrt(Math.max(0,Ut*Ut-kt)));It?st=Math.max(st,$t):X=Math.max(X,$t)});let O=1-Math.exp(-e*28);h.dropF+=(Math.min(.06,st)-h.dropF)*O,h.dropH+=(Math.min(.06,X)-h.dropH)*O,ei.y-=h.dropF,eo.y-=h.dropH,s.bChest.quaternion.copy(Ci),s.bChest.position.copy(ei).sub(le.copy(o).applyQuaternion(Ci)),s.bPelvis.quaternion.copy(Ts),s.bPelvis.position.copy(eo).sub(le.copy(a).applyQuaternion(Ts)),s.chestG.position.copy(s.bChest.position),s.chestG.quaternion.copy(Ci),s.pelvisG.position.copy(s.bPelvis.position),s.pelvisG.quaternion.copy(Ts);let it=s.head,ot=.13*p;Fa.setFromAxisAngle(di,-ky*Xt-.04*v+.05*m+.2*M+.3*T).premultiply(Da.setFromAxisAngle(Ia,.03*mt*F)),no.copy(r.RC).sub(o).applyQuaternion(Ci).add(ei),no.y-=.07*p+.07*T,no.z+=.02*p+.03*T,s.neckG.quaternion.copy(Fa),s.neckG.position.copy(no).sub(le.copy(r.RC).applyQuaternion(Fa)),le.copy(r.HEAD_RC).applyQuaternion(Fa).add(no);let ft=Ue(n.chew),vt=Math.sin(f*19);it.position.set(le.x*.5,le.y-(ot-.07*p)+.004*Ct-.15*T+.008*ft*vt,le.z+.03*p+.07*T),n.headOff&&(it.position.x+=n.headOff[0],it.position.y+=n.headOff[1],it.position.z+=n.headOff[2]),it.rotation.set((n.pitch||0)+.028*mt*Math.sin(Et*2+.6)+.1*p+.05*v-.06*m+.62*T+.1*b+.03*ft*vt+(mt>.1?0:.012*Math.sin(f*1.65)),n.yaw||0,(n.roll||0)+(mt>.1||p>.1?0:.03*Math.sin(f*1.34))),q>0&&(it.position.y-=r.groomDip*q,it.rotation.x+=r.groomNod*q),s.legRig.forEach((k,j)=>{let pt=h.legs[j],It=k.L,Ut=!It.hind;Ut?qe.copy(k.j0).sub(o).applyQuaternion(Ci).add(ei):qe.copy(k.j0).sub(a).applyQuaternion(Ts).add(eo);let kt=pt.pitch;if(Fe.set(pt.p.x,Qi+pt.lift+Math.max(0,.1*Math.sin(pt.pitch)),pt.p.z),ti.copy(k.pole),l>0){let at=s.sitFoot[j];Fe.x=ze(Fe.x,at[0],l),Fe.z=ze(Fe.z,at[2],l),Fe.y=ze(Fe.y,at[1],l)+.03*Math.sin(Math.PI*l),Ut||ti.lerp(le.set(It.s*.6,.7,.2),l)}if(d>0){let at=r.LIE_FOOT[j];Fe.x=ze(Fe.x,at[0],d),Fe.z=ze(Fe.z,at[2],d),Fe.y=ze(Fe.y,at[1],d),Ut?ti.lerp(le.set(It.s*.3,.9,.3),d):ti.lerp(le.set(It.s*.9,.35,0),d)}if(Ut&&P>0&&(le.set(It.s*r.BEG_PAW[0],r.BEG_PAW[1]+r.UP,r.BEG_PAW[2]).sub(o).applyQuaternion(Ci).add(ei),le.y+=.03*Math.sin(f*9+(It.s>0?0:Math.PI))*ts(n.paw||0,0,3),Fe.lerp(le,P),kt=ze(kt,1.05,P),ti.lerp(le.set(It.s*r.BEG_POLE[0],r.BEG_POLE[1],r.BEG_POLE[2]),P)),Ut&&M>0&&(Fe.z+=.15*c*M,Fe.x+=It.s*.02*M),y>0){let at=A*Ue(n.paw)*Math.sin(f*7+(It.s>0?0:Math.PI)+(Ut?0:1.3));Ut?le.set(qe.x+It.s*.03*A,qe.y-ze(.33,.2,A)*c+.03*at,qe.z+ze(.07,.14,A)*c+.025*at):le.set(qe.x+It.s*.09*A,qe.y-ze(.35,.21,A)*c+.015*at,qe.z+ze(-.06,.1,A)*c+.01*at),Fe.lerp(le,y),kt=ze(kt,ze(.3,.95,A),y),Ut?ti.lerp(le.set(It.s*.2,-.2,1),y):ti.lerp(le.set(It.s*.3,.1,-1),y)}let $t=1;if(!Ut&&It.s>0&&G>0){let at=u?0:Math.sin(f*30);$t=1+r.scrBig*G,le.set(r.scrAt[0],r.scrAt[1]+.05*at,r.scrAt[2]+.03*Math.cos(f*30)),Fe.lerp(le,G),kt=ze(kt,-.5,G),ti.lerp(le.set(.6,-.3,-.6),G)}m>0&&(le.copy(qe),le.y-=(Ut?.25:.24)*c,le.z+=(Ut?.11:-.12)*c,Fe.lerp(le,m),kt=ze(kt,Ut?.5:.65,m)),Ut&&j===L&&R>0&&(le.set(qe.x+It.s*ze(.07,.2,D)*c,qe.y+ze(-.02,.25,D)*c,qe.z+ze(.33,.14,D)*c),Fe.lerp(le,R),kt=ze(kt,ze(.15,-1.1,D),R),ti.lerp(le.set(It.s*.5,-.8,.3),R));let oe=1,Ie=k.dirU,Ye=k.dirL,Ne=1,nn=1;if(Ut&&j===0&&q>0){let at=r.HR,Ht=s.mouthAt,jt=Math.min(1,lt),me=ze(.03,.11,jt)+.02*Math.max(0,lt-1),Lt=ze(Ht[1]-.035,-.01,jt)+.05*Math.max(0,lt-1),ee=at[2]*Math.sqrt(Math.max(.05,1-(me/at[0])**2-(Lt/at[1])**2));le.set(me,Lt+.02*$,ze(Ht[2]+.03,ee+.045,jt)+.03*Math.sin(Math.PI*jt)).applyQuaternion(it.quaternion).add(it.position),Fe.lerp(le,q),kt=ze(kt,-1.4+it.rotation.x,q),ti.lerp(le.set(.7,-.6,.25),q),oe=ts(qe.distanceTo(Fe)/((It.a+It.b)*.94),1,2.2),oe>1&&(Ie=zy.set(k.dirU.x,k.dirU.y*oe,k.dirU.z),Ne=Ie.length(),Ie.multiplyScalar(1/Ne),Ye=Oy.set(k.dirL.x,k.dirL.y*oe,k.dirL.z),nn=Ye.length(),Ye.multiplyScalar(1/nn))}if(le.copy(Fe),Mh(qe,Fe,It.a*$t*Ne,It.b*$t*nn,ti,Pa),pt.err=le.distanceTo(Fe),k.upper.scale.set($t,$t*oe,$t),k.lower.scale.set($t,$t*oe,$t),k.paw.scale.setScalar($t),k.upper.quaternion.setFromUnitVectors(Ie,le.subVectors(Pa,qe).normalize()),le.copy(k.j0).multiplyScalar($t),le.y*=oe,k.upper.position.copy(qe).sub(le.applyQuaternion(k.upper.quaternion)),!Ut){let at=s.hnBones[j-2],Ht=1+.36*l;at.quaternion.copy(Ts).slerp(k.upper.quaternion,.35),at.scale.setScalar(Ht),at.position.copy(qe).sub(le.copy(k.j0).multiplyScalar(Ht).applyQuaternion(at.quaternion)),at.position.x+=It.s*.07*r.kx*l}k.lower.quaternion.setFromUnitVectors(Ye,le.subVectors(Fe,Pa).normalize()),le.copy(k.j1).multiplyScalar($t),le.y*=oe,k.lower.position.copy(Pa).sub(le.applyQuaternion(k.lower.quaternion)),k.paw.quaternion.setFromAxisAngle(di,kt),!Ut&&l>0&&k.paw.quaternion.premultiply(Da.setFromAxisAngle(Ia,It.s*.32*l)),k.paw.position.copy(Fe).sub(le.copy(k.j2).multiplyScalar($t).applyQuaternion(k.paw.quaternion)),s.pawG[j].position.copy(k.paw.position),s.pawG[j].quaternion.copy(k.paw.quaternion),s.pawG[j].scale.setScalar($t)});let ct=Y-h.dropF,Mt=e>0?ts((ct-h.lastBy)/e,-3,3):0;h.lastBy=ct,Hy(h,"bounce","bounceV",u?0:-Mt*.05,16,.32,e);let _t=s.tail,Dt=x>.3||S>.3,z=Ue(n.tailSway),J=(Dt?7.4:mt>.5?6:3.4)*_t.hz;h.wagT+=e*(z>0?ze(J,Math.max(J,2.6),z):J)*(u?0:1);let ht=(1-.9*p)*(1-.7*b),ut=z>0?Math.sin(h.wagT)*Math.max((Dt?1:.55)*ht,z):Math.sin(h.wagT)*(Dt?1:.55)*(1-.9*p)*(1-.7*b);Df(_t,{thP:Rt,sit:l,lie:d,wAir:m,bounce:h.bounce,sad:b,bow:M,tailUp:B,tailBack:K,roll:Ue(n.rolled),wave:ut,calm:u,tt:f,phase:h.wagT,amp:Math.max(_t.amp*(Dt?1:.55)*ht,.5*z)*(1-B)}),s.ears.forEach((k,j)=>{let pt=j?1:-1,It=n.ear?Math.sin(n.ear*Math.PI*5)*.24*(1-n.ear):0;if(k.floppy){let Ut=ts(h.bounce*2.6+mt*.05*(1+Math.sin(Et*2+j*1.3))+.3*m,-.02,.7);k.g.rotation.set(k.rx+mt*.07*Math.sin(Et*2+.5+j)-.05*b,k.ry,k.rz+pt*Ut+(j===0?It*.5:0)+pt*.012*(1+Math.sin(f*1.1+j)))}else k.g.rotation.set(k.rx-h.bounce*2.2-.22*b,k.ry,k.rz+(j===0?It:0)-pt*(x>.5?.07:0)-pt*.3*b+pt*.02*Math.sin(f*1.1+j))});let U=s.hangK*Xt;s.ends.forEach((k,j)=>{let pt=ts(h.bounce*3.2+mt*.05*Math.sin(Et*2+j)+.5*m,-.03,.9);k.g.rotation.set(-pt*.8+U,0,pt*.5+mt*.04*Math.sin(Et+j*1.3))});for(let k of s.hang)k.rotation.x=U;let rt=u?0:Math.max(0,1-Math.abs((f+s.seed)%4.3-3.6)/.11),W=p>.5||n.eyes==="closed"?"closed":x>.5||n.eyes==="happy"||n.eyes==="smile"?"happy":"open",et=p>.5?!1:ft>.5?vt>.1:(n.mouth||0)>.5||W==="happy"&&(x>.5||n.eyes==="happy");for(let k of s.eyes){let j=k.userData.parts;j.open.visible=W==="open",j.happy.visible=W==="happy",j.closed.visible=W==="closed",j.open.scale.y=1-.92*rt}if(s.mouthW.visible=!et,s.mouthO.visible=et,s.blush.visible=W==="happy",s.brow&&(s.brow.visible=b>.5&&W==="open"),s.tongue){let k=Ue(n.lick),j=s.tongue,pt=s.tongue0,It=s.lickK||1;if(j.visible=k>0&&k<1?!0:(!!n.pant&&W!=="closed"||!!n.tongue)&&!et,k>0&&k<1){let Ut=Math.pow(Math.sin(Math.PI*k),.6),kt=Math.sin((k-.5)*Math.PI*1.15);j.position.set(pt.x+.055*kt*Ut*It,pt.y+.042*Ut*It,pt.z+.03*Ut*It),j.rotation.set(.45-.85*Ut,0,-.7*kt*Ut)}else q>0&&n.tongue?(j.position.set(pt.x+.012,pt.y-.006-.016*(1-$),pt.z+.014),j.rotation.set(.8,0,0)):(j.position.copy(pt),j.rotation.set(.45,0,0))}}function Uh(i,t,e,n){let s=i.userData.rig3.Z,r=s.BC[1]-s.lieDrop*e,o=Math.sin(t),a=Math.cos(t),c=(1-a)/2,h=r+(.06*o*o+.075*c*c)*e;return n.x=r*o,n.y=h-r*a,n.head[0]=.06*o*e,n.head[1]=-.5*c*e,n.head[2]=.2*c*e,n}var Wy={makeShape:bh,sdfMesh:La,CELL:cr};var zf=i=>!!i&&typeof i=="object",Ba={bsit:1,bup:1,bdown:1},Nf={sit:1,down:1,sleep:1,side:1,beg:1,cheer:1,lean:1},Xy=[0,-.14,.42],Bf=.5,za=.62,qy=.6,Yy={sit:1.1,paw:1.6,down:1.5,spin:1,bigjump:.9,high:1.6,roll:1.3,bow:1.4,dance:1.8,bang:2.2,stretch:1.6,punch:1.5},Zy=-(Math.PI-.28),Ky=-1.66;function Of(i,t,e){let n={g:new js,m:null,S:1,u:2.5,v:2.5,yaw:0,want:0,move:null,pose:null,sit:1,lie:0,sleep:0,beg:0,bow:0,drop:0,sad:0,jump:-1,jumpDur:.62,jumpH:1,land:0,spin:0,spinning:!1,lookAt:0,pitch:0,roll:0,ear:0,earAt:5,bedY:0,mv:[0,0,0],tilt:-1,lean:0,leanTo:0,req:null,air:0,gest:null,gestT:0,trick:null,trickT:0,eatT:0,ball:null,shake:0,faceCam:0,first:!0,tint:null,wasBusy:!1,wasHappy:!1,rollA:0,free:0,curl:0,pawUp:0,pawHigh:0,scr:0,tailUp:0,tailBack:0,side:0,groom:0,wipe:0,ro:{x:0,y:0,head:[0,0,0]}};i.add(n.g);let s=new C,r=new C;n.mount=(d,l)=>{n.m&&(Ua(n.m),n.g.remove(n.m),n.m=null),n.g.overrideMaterial=Xr();let p=n.m=Lh(d,l),x=p.userData.size;n.S=hi/(x.fit||x.headY+x.HR[1]+.1),p.scale.setScalar(n.S),n.g.add(p),n.light()},n.light=()=>{if(!n.m)return;let d=Ki.day;Fh(n.m,Dh(new Tt(d.hemi[0]),new Tt(d.hemi[1]),d.hemi[2],new Tt(d.sun[0]),d.sun[1],d.fill)),Ph(n.m,t.tint())};function o(d,l){let p=t.n;for(let x=0;x<2;x++){for(let g of t.obstacles){let m=g.r+Bf,v=d-g.u,w=l-g.v,_=Math.hypot(v,w);if(!(_>=m)){if(_<.35){let P=g.id==="bowl",M=P?g.u-e.cam.position.x:p/2-g.u,T=P?g.v-e.cam.position.z:p/2-g.v,b=Math.hypot(M,T)||1,S=P?1:1-_/.35;v=pe(v/(_||1),M/b,S),w=pe(w/(_||1),T/b,S),_=Math.hypot(v,w)||1}d=g.u+v/_*m,l=g.v+w/_*m}}d=Le(d,za,p-za),l=Le(l,za,p-za)}return[d,l]}function a(d,l){for(let p of t.obstacles){let x=p.r+Bf,g=d-p.u,m=l-p.v,v=Math.hypot(g,m);v<x&&v>.001&&(d=p.u+g/v*x,l=p.v+m/v*x)}return[d,l]}n.moveTo=(d,l,p)=>{let x=n.req&&Math.hypot(d-n.req[0],l-n.req[1])<.05;if(n.req=[d,l],x&&!n.first&&!(p>0))return;let[g,m]=o(d,l),v=Math.hypot(g-n.u,m-n.v);if(n.first||!(p>0)){n.first=!1,n.move=null,v>.02&&(n.u=g,n.v=m,n.m&&n.m.userData.rig3&&(n.m.userData.rig3.st=null));return}if(v<.02){n.move=null;return}let w=p/1e3,_=Math.abs(Yi(Math.atan2(g-n.u,m-n.v),n.yaw)),P=v<.3,M=P?0:Math.min(w*.35,_/7+(n.sit>.5||n.lie>.5?.18:0));n.move={fu:n.u,fv:n.v,tu:g,tv:m,t:0,dur:w,wait:M,small:P,turn:_}},n.event=(d,l)=>{d==="jump"?(c(.62,1),!n.move&&!Ba[n.pose]&&(n.faceCam=1)):d==="tilt"?(n.tilt=0,!n.move&&!Ba[n.pose]&&(n.faceCam=1)):d==="pounce"?c(.42,.45):d==="spin"?(c(1,.7),n.spinning=!0):d==="trick"?(n.trick=l,n.trickT=0,l==="bigjump"?c(.9,1.9):l==="spin"?(c(1,.7),n.spinning=!0):l==="high"&&c(.5,.5,.25),n.faceCam=1):d==="trickEnd"?n.trick===l&&(n.trick=null):d==="face"&&n.lie<.5&&(n.faceCam=1)};function c(d,l,p){n.jump=-(p||0)/d-1e-6,p||(n.jump=0),n.jumpDur=d,n.jumpH=l,n.jumpWait=p||0}n.setLean=d=>{n.leanTo=d==null?0:Le(d,-1,1)};function h(d){let p=new Dr(.19,3),x=p.attributes.position,g=new Float32Array(x.count*3),m=new Tt,v=new Dr(1,0),w=v.attributes.position,_=d?"#F497B0":"#FFFFFF",P=d?"#B5577A":"#2E2A33";for(let T=0;T<x.count;T++){s.fromBufferAttribute(x,T).normalize();let b=0;for(let S=0;S<w.count;S++){let y=s.dot(r.fromBufferAttribute(w,S).normalize());y>b&&(b=y)}m.set(d?Math.sin(s.y*16+s.x*5)>.55?P:_:b>.935?P:_),g[T*3]=m.r,g[T*3+1]=m.g,g[T*3+2]=m.b}v.dispose(),p.setAttribute("color",new Ce(g,3));let M=new De(p,new Wi({vertexColors:!0,roughness:.6}));return M.castShadow=!0,M.receiveShadow=!1,M}n.toy=(d,l,p,x)=>{let g=t.n;if(d==="add"){n.ball&&n.toy("remove");let m=h(!!x),v=e.yawFrom(n.u,n.v),w=Le(n.u+Math.sin(v)*1.1,.3,g-.3),_=Le(n.v+Math.cos(v)*1.1,.3,g-.3);i.add(m),m.position.set(w,2.4,_),n.ball={m,fx:w,fz:_,tx:w,tz:_,fy:2.4,t:0,dur:.55,out:-1,roll:0}}else if(d==="to"&&n.ball){let m=n.ball,v=e.yawFrom(l,p);m.fx=m.m.position.x,m.fz=m.m.position.z,m.fy=m.m.position.y,m.tx=Le(l+Math.sin(v)*.66,.3,g-.3),m.tz=Le(p+Math.cos(v)*.66,.3,g-.3),m.t=0,m.dur=.8}else d==="remove"&&n.ball&&n.ball.out<0&&(n.ball.out=0)};function u(d){let l=n.ball;if(!l)return!1;if(l.out>=0)return l.out+=d/.3,l.m.scale.setScalar(Math.max(.001,1-l.out)),l.out>=1&&(i.remove(l.m),l.m.geometry.dispose(),l.m.material.dispose(),n.ball=null),!0;if(l.t>=l.dur)return!1;l.t=Math.min(l.dur,l.t+d);let p=l.t/l.dur,x=1-Math.pow(1-p,2.4),g=pe(l.fx,l.tx,x),m=pe(l.fz,l.tz,x),v=Math.abs(Math.sin(p*Math.PI*2.5))*.75*(1-p)*(1-p),w=Math.hypot(g-l.m.position.x,m-l.m.position.z);return l.m.position.set(g,.19+pe(Math.max(0,l.fy-.19),0,Math.min(1,p*3))+v,m),w>1e-4&&Math.hypot(l.tx-l.fx,l.tz-l.fz)>.001&&l.m.rotateOnWorldAxis(s.set(l.tz-l.fz,0,-(l.tx-l.fx)).normalize(),w/.19),!0}n.update=(d,l,p,x)=>{let g=n.m;if(!g)return!1;let m=n.S,v=t.n,w=p.pose||"sit",_=!1,P=!1,M=n.u,T=n.v,b=n.yaw,S=!1;if(w!==n.pose){let Lt=n.pose;n.pose=w,S=!0,Ba[w]?n.want=-Math.PI/2:Nf[w]&&(!Lt||!Nf[Lt])&&(n.faceCam=w==="sleep"?2:1)}n.gest!==(p.gest||null)&&(n.gest=p.gest||null,n.gestT=0,n.gest==="ear"&&(n.ear=.001)),n.gest&&(n.gestT+=d),n.trick&&(n.trickT+=d,n.trickT>(Yy[n.trick]||1.5)+.4&&(n.trick=null));let y=n.move;if(y){y.t+=d;let Lt=li((y.t-y.wait)/Math.max(.05,y.dur-y.wait)),ee=pe(Lt,Br(Lt),.65),Zt=a(pe(y.fu,y.tu,ee),pe(y.fv,y.tv,ee));n.u=Zt[0],n.v=Zt[1];let we=y.tu-n.u,ie=y.tv-n.v;!y.small&&Math.hypot(we,ie)>.1&&(n.want=Math.atan2(we,ie)),y.t>=y.dur&&(n.u=y.tu,n.v=y.tv,n.move=null),P=!y.small,_=!0}let A=t.obstacles[0],R=p.expr==="eat"&&A&&Math.hypot(n.u-A.u,n.v-A.v)<1.4,D=e.yawFrom(n.u,n.v),L=p.expr==="happy";L&&!n.wasHappy&&!p.busy&&(n.faceCam=n.faceCam||1),n.move||(R?n.want=Math.atan2(A.u-n.u,A.v-n.v):n.ball&&(w==="bow"||w==="stand")&&p.busy?n.want=Math.atan2(n.ball.tx-n.u,n.ball.tz-n.v):!Ba[w]&&(n.sleep<.5||n.faceCam===2)&&(p.busy&&!n.faceCam&&(!n.wasBusy||y||S||Math.abs(Yi(D,n.want))>.9)&&(n.faceCam=1),n.faceCam&&(n.want=D+(n.faceCam===2?Math.sin(l*7.3)>0?.5:-.5:0))),n.faceCam=0),n.wasBusy=!!p.busy,n.wasHappy=L;let G=Yi(n.want,n.yaw),B=!y||y.small,K=B&&Math.abs(G)>qy,q=B?3.8*(K?1-.85*Math.max(n.sit,n.lie):1):Math.max(4.2,y.turn/Math.max(.12,y.wait)*1.25);n.yaw+=x?G:Le(G*8,-q,q)*d,Math.abs(G)>.01&&(_=!0);{let Lt=n.u-M,ee=n.v-T,Zt=Math.cos(n.yaw),we=Math.sin(n.yaw);n.mv[0]=(Lt*Zt-ee*we)/m,n.mv[1]=(Lt*we+ee*Zt)/m,n.mv[2]=n.yaw-b}let lt=0,$=0,xt=0,Pt=0,nt=0,tt=null,dt=0,bt=p.expr==="happy"?1:0,yt=p.wag?1:0,zt=p.expr==="eat"?1:0,Nt=p.expr==="sad"?1:0,Yt=0,Kt=null,gt=0,St=0,N=0,Bt=0,mt=!0,Et=0,Ct=null,Xt=0,Rt=0,F=0,E=0,Y=0,st=0,X=0,O=0,it=0,ot=0,ft=0,vt=0,ct=0,Mt=0,_t=0,Dt=0,z=0;switch(w){case"sit":case"lean":lt=1;break;case"down":$=1;break;case"bdown":$=1,mt=!1;break;case"sleep":$=1,Bt=1;break;case"side":$=1,Et=Zy,Xt=1,Rt=1,dt=1,X=1,bt=1,yt=1,tt=.4,mt=!1;break;case"beg":lt=1,xt=1,dt=1;break;case"cheer":lt=1,xt=1,dt=2,bt=1;break;case"bow":Pt=1,yt=1;break;case"bsit":lt=1,mt=!1;break;case"bup":lt=1,mt=!1,tt=-.4;break}(p.sleeping||p.expr==="sleep")&&(Bt=$?1:Bt),R?(n.eatT+=d,lt=0,xt=0,nt=n.eatT%1.8<.95?1:0,_=!0):n.eatT=0;let J=n.gest,ht=n.gestT,ut=Lt=>Math.sin(Math.PI*li(ht/Lt));if(J==="look")N=Math.sin(ht/1.8*Math.PI*2)*.6,mt=!1;else if(J==="yawn"){let Lt=ut(1.6);Yt=Lt>.35?1:0,Kt=Lt>.5?"closed":null,tt=-.3*Lt}else if(J==="shake")n.shake=ut(.8),Kt=n.shake>.3?"closed":null;else if(J==="scratch"){let Lt=ut(1.7);Y=Lt>.1?1:0,St=-.32*Lt,ct=.12*Lt,N=.1*Lt+.02*Math.sin(ht*30)*Lt,Kt=Lt>.3?"smile":null,it=.06*Lt,mt=!1}else if(J==="tailup")st=1;else if(J==="pant")gt=1,yt=1;else if(J==="lick")ft=li(ht/.9);else if(J==="stretch"){let Lt=ut(1.9);Pt=Lt>.25?1:0,Kt=Lt>.45?"closed":null}else if(J==="sniff")nt=ut(1.6)>.2?.9:0,N=.1*Math.sin(ht*8),mt=!1;else if(J==="lookup")tt=-.45*ut(1.3),mt=!1;else if(J==="groom"){let Lt=ht/2.4,ee=(Zt,we)=>Br(li((Lt-Zt)/(we-Zt)));Mt=ee(0,.12)*(1-ee(.88,1)),Lt>.17&&Lt<.47&&(Dt=.5-.5*Math.cos((Lt-.17)/.1*Math.PI*2),vt=1),_t=Lt<.5?0:Lt<.56?ee(.5,.56):Lt<.66?1-.85*ee(.56,.66):Lt<.76?.15+.93*ee(.66,.76):1.08*(1-ee(.76,.88)),St=-(.09*ee(0,.12)*(1-ee(.5,.6))+.16*ee(.5,.6)*(1-ee(.8,1))),Kt=n.groom>.3?"closed":null,mt=!1}else J==="sway"&&(z=ut(2.4));J!=="shake"&&(n.shake=0);let U=n.trick,rt=n.trickT;if(U){let Lt=(Zt,we)=>Br(li((rt-Zt)/(we-Zt))),ee=(Zt,we,ie,Oe)=>Lt(Zt,we)*(1-Lt(ie,Oe));if(bt=1,Et=0,Xt=0,X=0,U==="sit")lt=1,$=0,rt>=.3&&rt-d<.3&&(n.land=1);else if(U==="paw")lt=1,$=0,F=ee(.05,.32,1.2,1.5);else if(U==="punch")lt=1,$=0,F=rt<1.4?Math.abs(Math.sin(rt/.35*Math.PI/2)):0,E=.4;else if(U==="down")$=1,lt=0;else if(U==="high")lt=1,$=0,F=ee(.05,.38,1.12,1.45),E=1;else if(U==="roll"){let Zt=Lt(.14,1.16),we=Math.sin(Math.PI*Zt);$=1,lt=0,Ct=-2*Math.PI*Zt,Xt=Rt=we>.2?1:0,O=.3*we,dt=1,yt=1}else if(U==="bow")Pt=1,lt=0,$=0,nt=.5*ee(.3,.5,.9,1.1);else if(U==="stretch")Pt=1,lt=0,$=0,Kt="closed";else if(U==="dance"){let Zt=Lt(0,.18)*(1-Lt(1.44,1.62)),we=Math.sin(rt/.72*Math.PI*2);lt=1,$=0,xt=1,dt=2.6,it=-.175*we*Zt,ot=.05*Math.abs(we)*Zt,St=.09*we*Zt,N=-.2*we*Zt}else if(U==="bang"){let Zt=Math.pow(li((rt-.33)/.42),2.4)*(1-Lt(1.62,2.08));it=.14*Math.sin(Math.PI*li(rt/.4))*(1-li((rt-.3)/.12)),Ct=Ky*Zt,$=Zt>.1?1:0,lt=$?0:1,Xt=Zt>.25?1:0,Rt=0,Zt>.5&&(Bt=1,bt=0,Kt="closed",vt=1),rt>=.75&&rt-d<.75&&(n.land=1)}else(U==="bigjump"||U==="spin")&&(lt=0,$=0);_=!0}let W=n.jump>=0||n.jumpWait>0;(P||W&&!U)&&(lt=0,$=0,xt=0,Pt=W?0:Pt),Math.abs(G)>.3&&!P&&U!=="roll"&&U!=="bang"&&((n.sit<.5||K)&&(lt=0),(n.lie<.5||K)&&($=0),xt=0),Ct==null&&Et!==0&&!($===1&&n.lie>.55)&&(Et=0,Xt=0,Rt=0,X=0);let k=Ct==null&&Et===0&&Math.abs(n.rollA)>.35;k&&($=1,lt=0,xt=0,Pt=0);let j=x?1:Kn(d,5),pt=x?1:Kn(d,7),It=n.sit+n.lie+n.beg+n.bow+n.drop;n.sit=pe(n.sit,lt,j),n.lie=pe(n.lie,$,pt),n.sleep=pe(n.sleep,Bt,pt),n.beg=pe(n.beg,xt,pt),n.bow=pe(n.bow,Pt,pt),n.drop=pe(n.drop,nt,pt),n.sad=pe(n.sad,Nt,j),Math.abs(n.sit+n.lie+n.beg+n.bow+n.drop-It)>2e-4&&(_=!0);{let Lt=x?1:Kn(d,12),ee=n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side;Ct!=null?n.rollA=Ct:(Math.abs(n.rollA)>Math.PI&&(n.rollA-=Math.sign(n.rollA)*Math.PI*2),n.rollA=pe(n.rollA,Et,x?1:Kn(d,Et?5:8)),Math.abs(n.rollA-Et)<.002&&(n.rollA=Et)),n.free=pe(n.free,Xt,pt),n.curl=pe(n.curl,Rt,pt),n.pawUp=pe(n.pawUp,F,Lt),n.pawHigh=pe(n.pawHigh,E,Lt),n.scr=pe(n.scr,Y,Lt),n.tailUp=pe(n.tailUp,st,pt),n.tailBack=pe(n.tailBack,X,pt),n.side=pe(n.side,O,Lt);let Zt=n.groom+n.wipe;n.groom=pe(n.groom,Mt,Lt),n.wipe=pe(n.wipe,_t,x?1:Kn(d,20)),(Math.abs(n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side-ee)>2e-4||Y||it||ot||ft>0&&ft<1||Math.abs(n.groom+n.wipe-Zt)>2e-4||Mt||z)&&(_=!0)}let Ut=t.bed,kt=Math.hypot(n.u-Ut.u,n.v-Ut.v)<.7,$t=n.bedY;n.bedY=pe(n.bedY,kt?.17:0,pt),Math.abs(n.bedY-$t)>1e-4&&(_=!0);let oe=0,Ie=0,Ye=0;if(n.jumpWait>0)n.jumpWait-=d,n.jumpWait<=0&&(n.jumpWait=0,n.jump=0),_=!0;else if(n.jump>=0){n.jump+=d/n.jumpDur;let Lt=n.jump;Lt>=1?(n.jump=-1,n.land=1,n.spinning=!1):(oe=(Lt<.2?0:2*((Lt-.2)/.8)*(1-(Lt-.2)/.8))*n.jumpH,Ie=x?0:Lt<.2?Math.sin(Lt/.2*Math.PI/2):Math.max(0,1-(Lt-.2)*7),n.spinning&&(Ye=Math.PI*2*Br(li((Lt-.15)/.75)))),_=!0}n.land>0&&(n.land=Math.max(0,n.land-d/.3),_=!0),k&&(oe=0,Ie=0);let Ne=Yi(e.yawFrom(n.u,n.v),n.yaw),nn=!P&&n.lie<.5&&mt&&n.drop<.3,at=x?1:Kn(d,5);n.lookAt=pe(n.lookAt,nn&&Math.abs(Ne)<2?Le(Ne,-.7,.7):0,at);let Ht=e.elevFrom(n.u,hi*.8+n.bedY,n.v);n.pitch=pe(n.pitch,(tt??(nn&&Math.abs(Ne)<1.6?-Le(Ht*.6,-.1,.34):0))+ct,at),n.tilt>=0&&(n.tilt+=d,n.tilt>=1?n.tilt=-1:(St+=.3*Math.sin(Math.PI*n.tilt)*(Math.sin(l*3.1)>=0,1),_=!0)),n.lean=pe(n.lean,n.leanTo,at),l>n.earAt&&!x&&!J&&(n.ear=.001,n.earAt=l+4+Math.random()*6),n.ear>0&&(n.ear+=d/.7,n.ear>=1&&(n.ear=0),_=!0);let jt=n.shake?Math.sin(l*46)*.06*n.shake:0;n.shake&&(_=!0);let me=Uh(g,n.rollA,n.lie,n.ro);return n.g.position.set(n.u,0,n.v),n.g.rotation.y=n.yaw+Ye+jt,g.position.set((me.x+n.side)*m,n.bedY+(me.y+ot)*m,0),g.rotation.set(0,0,n.rollA+it+jt*.8),g.scale.setScalar(m),Na(g,l,d,{sit:n.sit,lie:n.lie,sleep:n.sleep,happy:bt,yaw:n.lookAt+N+.32*n.lean,pitch:n.pitch,roll:St+.1*n.lean,ear:n.ear,calm:x,dx:n.mv[0],dz:n.mv[1],dth:n.mv[2],air:oe/m,crouch:Ie,land:x?0:n.land,beg:n.beg,paw:dt,bow:n.bow,headDrop:n.drop,chew:zt,mouth:Yt,eyes:Kt,wag:yt,sad:n.sad,pant:gt,free:n.free,curl:n.curl,pawUp:n.pawUp,pawHigh:n.pawHigh,scratch:n.scr,tailUp:n.tailUp,tailBack:n.tailBack,lick:ft,tongue:vt,headOff:me.head,rolled:Math.abs(Math.sin(n.rollA/2)),groom:n.groom,wipe:n.wipe,nib:Dt,tailSway:z}),u(d)&&(_=!0),(bt||yt||zt||dt&&n.beg>.3)&&(_=!0),n.air=oe,_};let f=new be;return n.points=d=>{d.feet.set(n.u,n.bedY,n.v),d.mid&&d.mid.set(n.u,hi*.5+n.bedY,n.v);let l=n.m&&n.m.userData.rig3;if(!l)return d.head.set(n.u,hi*.7,n.v),d.mouth.copy(d.head),d.top.set(n.u,hi,n.v),d;l.head.updateWorldMatrix(!0,!1),l.head.getWorldPosition(d.head),l.head.getWorldQuaternion(f);{let p=n.m.userData.size.mouth||Xy;d.mouth.set(p[0],p[1],p[2]).multiplyScalar(n.S).applyQuaternion(f).add(d.head)}return d.top.copy(d.head),d.top.y+=(n.m.userData.size.topY||.36)*n.S,d},n.petScene=n.g,n.dispose=()=>{n.m&&(Ua(n.m),n.g.remove(n.m),n.m=null),n.ball&&(i.remove(n.ball.m),n.ball.m.geometry.dispose(),n.ball.m.material.dispose(),n.ball=null),i.remove(n.g)},n}var Bh=Nh;var kf="r6";function Jy(i){let t=i.canvas,e=new Ko({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.outputColorSpace=Ze,e.shadowMap.enabled=!0,e.shadowMap.type=Vl,e.toneMapping=Gl,e.toneMappingExposure=1,e.setClearColor(0,0);let n=Math.min(8,e.capabilities.getMaxAnisotropy()),s=new js,r=Bd(s,n),o=kd(r),a=Of(s,r,o),c=new qn(4,4,{samples:0,minFilter:En,magFilter:En,generateMipmaps:!1}),h=new At,u=new C,f=Math.tan(Vr*qi/2),d={feet:new C,mid:new C,head:new C,mouth:new C,top:new C},l=()=>({x:0,y:0,z:0}),p={feet:l(),mid:l(),head:l(),mouth:l(),top:l(),ppu:1,active:!1},x={u:0,v:0,y:0},g=0,m=!0,v=!1,w=!1,_=1,P=1,M=!0,T={version:kf,lost:!1},b=R=>{R.preventDefault(),T.lost=!0,i.onLost&&i.onLost()};t.addEventListener("webglcontextlost",b);function S(){if(!a.m)return;let R=o.cam;e.getDrawingBufferSize(h),(c.width!==h.x||c.height!==h.y)&&c.setSize(h.x,h.y),u.set(a.u,hi*.5+a.bedY+(a.air||0),a.v);let D=R.position.distanceTo(u),L=-u.applyMatrix4(R.matrixWorldInverse).z;Bh.setPetView(a.m,c.texture,h.x,h.y,h.y/(2*f*D),.9,L-1.3,L+1.3),R.layers.set(Bh.PET_ID_LAYER),e.setRenderTarget(c),e.setClearColor(0,1),e.render(a.petScene,R),e.setClearColor(0,0),e.setRenderTarget(null),R.layers.set(0)}function y(){e.setPixelRatio(Le(Math.min(_,2)*P,.5,2)),e.setSize(o.W,o.H,!1)}function A(){v||!w||T.lost||(S(),e.render(s,o.cam))}return T.resize=(R,D,L)=>{o.resize(Math.round(R),Math.round(D)),_=L>0?L:1,y()},T.setQuality=(R,D)=>{P=Le(R||1,.5,1),y(),D!=null&&!!D!==M&&(M=!!D,r.lights.sun.castShadow=M,e.shadowMap.needsUpdate=!0,r.dirty=!0),A()},T.setRoom=R=>{let D=r.n,L=!r.room;r.set(R),a.light(),(L||r.n!==D)&&(m=!0)},T.setTod=R=>{r.setTod(R),a.light()},T.setBowl=R=>r.setBowl(R),T.setPhoto=R=>r.setPhoto(R),T.setPet=(R,D)=>{a.mount(R,D),r.dirty=!0},T.moveTo=(R,D,L)=>a.moveTo(R,D,L),T.event=(R,D)=>a.event(R,D),T.toy=(R,D,L,G)=>a.toy(R,D,L,G),T.setLean=R=>a.setLean(R),T.orbit=(R,D)=>o.orbit(R,D),T.turn=R=>o.turn(R),T.setZoom=R=>{o.z=Le(+R||0,0,1)},T.setView=(R,D)=>o.setView(R,D),T.setQuarter=R=>o.setQuarter(R),T.view=()=>({az:o.az,el:o.el,z:o.z,quarter:o.quarter(),turned:o.turned()}),T.snap=()=>{m=!0},T.pet=()=>({u:a.u,v:a.v,yaw:a.yaw,moving:!!a.move}),T.frame=(R,D,L)=>{if(v)return p;D=D||{};let G=!!D.calm;R=Le(+R||0,0,.1),g+=R;let B=!1;return m&&(x.u=a.u,x.v=a.v,x.y=a.bedY,o.snap(),o.update(0,x,!0),r.update(0,g,o.cam,!0,!0),o.snap(),o.update(0,x,!0),m=!1,B=!0),a.update(R,g,D,G)&&(B=!0),x.u=a.u,x.v=a.v,x.y=a.bedY,o.update(R,x,G)&&(B=!0),r.update(R,g,o.cam,G,!1)&&(B=!0),a.points(d),o.project(d.feet.x,d.feet.y,d.feet.z,p.feet),o.project(d.head.x,d.head.y,d.head.z,p.head),o.project(d.mouth.x,d.mouth.y,d.mouth.z,p.mouth),o.project(d.top.x,d.top.y,d.top.z,p.top),o.project(d.mid.x,d.mid.y,d.mid.z,p.mid),p.ppu=o.ppu(p.mid.z),L!==!1&&(S(),e.render(s,o.cam),w=!0),p.active=B,p},T.dispose=()=>{if(!v){v=!0,t.removeEventListener("webglcontextlost",b);try{a.dispose(),r.dispose(),c.dispose(),e.dispose(),e.getContext().isContextLost()||e.forceContextLoss()}catch{}}},T._={renderer:e,scene:s,R:r,C:o,P:a},T}return Xf($y);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
