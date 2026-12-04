/* うちのこ日和：3D の おへや（src/room3d/）と Three.js 0.170.0（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */
var UchinokoRoom3D=(()=>{var Oa=Object.defineProperty;var Of=Object.getOwnPropertyDescriptor;var kf=Object.getOwnPropertyNames;var Vf=Object.prototype.hasOwnProperty;var zh=(i,t)=>{for(var e in t)Oa(i,e,{get:t[e],enumerable:!0})},Gf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of kf(t))!Vf.call(i,s)&&s!==e&&Oa(i,s,{get:()=>t[s],enumerable:!(n=Of(t,s))||n.enumerable});return i};var Hf=i=>Gf(Oa({},"__esModule",{value:!0}),i);var Ky={};zh(Ky,{VERSION:()=>zf,create:()=>Zy,supports:()=>Nf});var Wf=0,Oh=1,Xf=2;var td=1,Vl=2,gi=3,ki=0,rn=1,He=2,Bi=0,Hs=1,kh=2,Vh=3,Gh=4,qf=5,cs=100,Yf=101,Zf=102,Kf=103,Jf=104,$f=200,Qf=201,jf=202,tp=203,Mc=204,bc=205,ep=206,np=207,ip=208,sp=209,rp=210,op=211,ap=212,cp=213,lp=214,Sc=0,wc=1,Tc=2,Ys=3,Ac=4,Ec=5,Cc=6,Rc=7,ed=0,hp=1,up=2,zi=0,dp=1,fp=2,pp=3,mp=4,gp=5,xp=6,Gl=7,Hh="attached",_p="detached",nd=300,Zs=301,Ks=302,Ic=303,Pc=304,la=306,Sr=1e3,_i=1001,Dc=1002,Rn=1003,yp=1004;var io=1005;var Cn=1006,ka=1007;var us=1008;var Mi=1009,id=1010,sd=1011,wr=1012,Hl=1013,ds=1014,ei=1015,Nr=1016,Wl=1017,Xl=1018,Js=1020,rd=35902,od=1021,ad=1022,Ln=1023,cd=1024,ld=1025,Ws=1026,$s=1027,hd=1028,ql=1029,ud=1030,Yl=1031;var Zl=1033,Io=33776,Po=33777,Do=33778,Fo=33779,Fc=35840,Lc=35841,Uc=35842,Nc=35843,Bc=36196,zc=37492,Oc=37496,kc=37808,Vc=37809,Gc=37810,Hc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,Zc=37816,Kc=37817,Jc=37818,$c=37819,Qc=37820,jc=37821,Lo=36492,tl=36494,el=36495,dd=36283,nl=36284,il=36285,sl=36286;var Uo=2300,rl=2301,Va=2302,Wh=2400,Xh=2401,qh=2402;var vp=3200,Mp=3201;var Kl=0,bp=1,Ni="",Ye="srgb",sr="srgb-linear",ha="linear",Pe="srgb";var As=7680;var Yh=519,Sp=512,wp=513,Tp=514,fd=515,Ap=516,Ep=517,Cp=518,Rp=519,Zh=35044;var Kh="300 es",yi=2e3,No=2001,Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,_r=Math.PI/180,Tr=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function Jl(i,t){return(i%t+t)%t}function Ip(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pp(i,t,e){return i!==t?(e-i)/(t-i):0}function yr(i,t,e){return(1-e)*i+e*t}function Dp(i,t,e,n){return yr(i,t,1-Math.exp(-e*n))}function Fp(i,t=1){return t-Math.abs(Jl(i,t*2)-t)}function Lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Np(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bp(i,t){return i+Math.random()*(t-i)}function zp(i){return i*(.5-Math.random())}function Op(i){i!==void 0&&(Jh=i);let t=Jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(i){return i*_r}function Vp(i){return i*Tr}function Gp(i){return(i&i-1)===0&&i!==0}function Hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),d=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),l=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*f,c*u,a*h);break;case"YZY":i.set(c*u,a*d,c*f,a*h);break;case"ZXZ":i.set(c*f,c*u,a*d,a*h);break;case"XZX":i.set(a*d,c*p,c*l,a*h);break;case"YXY":i.set(c*l,a*d,c*p,a*h);break;case"ZYZ":i.set(c*p,c*l,a*d,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pd={DEG2RAD:_r,RAD2DEG:Tr,generateUUID:Xi,clamp:sn,euclideanModulo:Jl,mapLinear:Ip,inverseLerp:Pp,lerp:yr,damp:Dp,pingpong:Fp,smoothstep:Lp,smootherstep:Up,randInt:Np,randFloat:Bp,randFloatSpread:zp,seededRandom:Op,degToRad:kp,radToDeg:Vp,isPowerOfTwo:Gp,ceilPowerOfTwo:Hp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:Xp,normalize:mn,denormalize:ks},At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],d=n[4],f=n[7],u=n[2],l=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],w=s[4],_=s[7],P=s[2],M=s[5],T=s[8];return r[0]=o*x+a*v+c*P,r[3]=o*g+a*w+c*M,r[6]=o*m+a*_+c*T,r[1]=h*x+d*v+f*P,r[4]=h*g+d*w+f*M,r[7]=h*m+d*_+f*T,r[2]=u*x+l*v+p*P,r[5]=u*g+l*w+p*M,r[8]=u*m+l*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8];return e*o*d-e*a*h-n*r*d+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],f=d*o-a*h,u=a*c-d*r,l=h*r-o*c,p=e*f+n*u+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*h-d*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(d*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=l*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new ae;function md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qp(){let i=Bo("canvas");return i.style.display="block",i}var $h={};function gr(i){i in $h||($h[i]=!0,console.warn(i))}function Yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ye={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Pe&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Pe&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qh=[.64,.33,.3,.6,.15,.06],jh=[.2126,.7152,.0722],tu=[.3127,.329],eu=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[sr]:{primaries:Qh,whitePoint:tu,transfer:ha,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:jh,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Qh,whitePoint:tu,transfer:Pe,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:jh,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var Es,ol=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=Bo("canvas")),Es.width=t.width,Es.height=t.height;let n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jp=0,zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ha(s[o].image)):r.push(Ha(s[o]))}else r=Ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $p=0,bn=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=Cn,o=us,a=Ln,c=Mi,h=i.DEFAULT_ANISOTROPY,d=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Xi(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=nd;bn.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],d=c[4],f=c[8],u=c[1],l=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+l+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,_=(l+1)/2,P=(m+1)/2,M=(d+u)/4,T=(f+x)/4,S=(p+g)/4;return w>_&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=T/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(u-d)/v,this.w=Math.acos((h+l+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oo=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],d=n[s+2],f=n[s+3],u=r[o+0],l=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=l,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==u||h!==l||d!==p){let g=1-a,m=c*u+h*l+d*p+f*x,v=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let P=Math.sqrt(w),M=Math.atan2(P,m*v);g=Math.sin(g*M)/P,a=Math.sin(a*M)/P}let _=a*v;if(c=c*g+u*_,h=h*g+l*_,d=d*g+p*_,f=f*g+x*_,g===1-a){let P=1/Math.sqrt(c*c+h*h+d*d+f*f);c*=P,h*=P,d*=P,f*=P}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o],u=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+d*f+c*l-h*u,t[e+1]=c*p+d*u+h*f-a*l,t[e+2]=h*p+d*l+a*u-c*f,t[e+3]=d*p-a*f-c*u-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),d=a(s/2),f=a(r/2),u=c(n/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*d*f+h*l*p,this._y=h*l*f-u*d*p,this._z=h*d*p+u*l*f,this._w=h*d*f-u*l*p;break;case"YXZ":this._x=u*d*f+h*l*p,this._y=h*l*f-u*d*p,this._z=h*d*p-u*l*f,this._w=h*d*f+u*l*p;break;case"ZXY":this._x=u*d*f-h*l*p,this._y=h*l*f+u*d*p,this._z=h*d*p+u*l*f,this._w=h*d*f-u*l*p;break;case"ZYX":this._x=u*d*f-h*l*p,this._y=h*l*f+u*d*p,this._z=h*d*p-u*l*f,this._w=h*d*f+u*l*p;break;case"YZX":this._x=u*d*f+h*l*p,this._y=h*l*f+u*d*p,this._z=h*d*p-u*l*f,this._w=h*d*f-u*l*p;break;case"XZY":this._x=u*d*f-h*l*p,this._y=h*l*f-u*d*p,this._z=h*d*p+u*l*f,this._w=h*d*f+u*l*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],d=e[6],f=e[10],u=n+a+f;if(u>0){let l=.5/Math.sqrt(u+1);this._w=.25/l,this._x=(d-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(n>a&&n>f){let l=2*Math.sqrt(1+n-a-f);this._w=(d-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-n-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+d)/l}else{let l=2*Math.sqrt(1+f-n-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+d)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+o*a+s*h-r*c,this._y=s*d+o*c+r*a-n*h,this._z=r*d+o*h+n*c-s*a,this._w=o*d-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,a),f=Math.sin((1-e)*d)/h,u=Math.sin(e*d)/h;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*d,this.y=n+c*d+a*h-r*f,this.z=s+c*f+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wa=new C,iu=new ve,Gi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ro.subVectors(this.max,ur),Cs.subVectors(t.a,ur),Rs.subVectors(t.b,ur),Is.subVectors(t.c,ur),Ii.subVectors(Rs,Cs),Pi.subVectors(Is,Rs),es.subVectors(Cs,Is);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-es.z,es.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,es.z,0,-es.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-es.y,es.x,0];return!Xa(e,Cs,Rs,Is,ro)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,Cs,Rs,Is,ro))?!1:(oo.crossVectors(Ii,Pi),e=[oo.x,oo.y,oo.z],Xa(e,Cs,Rs,Is,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new C,new C,new C,new C,new C,new C,new C,new C],Vn=new C,so=new Gi,Cs=new C,Rs=new C,Is=new C,Ii=new C,Pi=new C,es=new C,ur=new C,ro=new C,oo=new C,ns=new C;function Xa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),h=e.dot(ns),d=n.dot(ns);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}var Qp=new Gi,dr=new C,qa=new C,fs=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(qa)),this.expandByPoint(dr.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new C,Ya=new C,ao=new C,Di=new C,Za=new C,co=new C,Ka=new C,ko=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ya.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Ya);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ao),a=Di.dot(this.direction),c=-Di.dot(ao),h=Di.lengthSq(),d=Math.abs(1-o*o),f,u,l,p;if(d>0)if(f=o*c-a,u=o*a-c,p=r*d,f>=0)if(u>=-p)if(u<=p){let x=1/d;f*=x,u*=x,l=f*(f+o*u+2*a)+u*(o*f+u+2*c)+h}else u=r,f=Math.max(0,-(o*u+a)),l=-f*f+u*(u+2*c)+h;else u=-r,f=Math.max(0,-(o*u+a)),l=-f*f+u*(u+2*c)+h;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+u*(u+2*c)+h):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),l=u*(u+2*c)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+u*(u+2*c)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),l=-f*f+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ya).addScaledVector(ao,u),l}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){Za.subVectors(e,t),co.subVectors(n,t),Ka.crossVectors(Za,co);let o=this.direction.dot(Ka),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let c=a*this.direction.dot(co.crossVectors(Di,co));if(c<0)return null;let h=a*this.direction.dot(Za.cross(Di));if(h<0||c+h>o)return null;let d=-a*Di.dot(Ka);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,o,a,c,h,d,f,u,l,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,d,f,u,l,p,x,g)}set(t,e,n,s,r,o,a,c,h,d,f,u,l,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=d,m[10]=f,m[14]=u,m[3]=l,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*d,l=o*f,p=a*d,x=a*f;e[0]=c*d,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=u-x*h,e[9]=-a*c,e[2]=x-u*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let u=c*d,l=c*f,p=h*d,x=h*f;e[0]=u+x*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=l*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*d,l=c*f,p=h*d,x=h*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*d,e[9]=x-u*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*d,l=o*f,p=a*d,x=a*f;e[0]=c*d,e[4]=p*h-l,e[8]=u*h+x,e[1]=c*f,e[5]=x*h+u,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*d,e[4]=x-u*f,e[8]=p*f+l,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-h*d,e[6]=l*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,l=o*h,p=a*c,x=a*h;e[0]=c*d,e[4]=-f,e[8]=h*d,e[1]=u*f+x,e[5]=o*d,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*d,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,tm)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Fi.crossVectors(n,An),Fi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Fi.crossVectors(n,An)),Fi.normalize(),lo.crossVectors(An,Fi),s[0]=Fi.x,s[4]=lo.x,s[8]=An.x,s[1]=Fi.y,s[5]=lo.y,s[9]=An.y,s[2]=Fi.z,s[6]=lo.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],d=n[1],f=n[5],u=n[9],l=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],w=n[7],_=n[11],P=n[15],M=s[0],T=s[4],S=s[8],b=s[12],y=s[1],E=s[5],I=s[9],D=s[13],L=s[2],z=s[6],B=s[10],it=s[14],q=s[3],ct=s[7],Z=s[11],_t=s[15];return r[0]=o*M+a*y+c*L+h*q,r[4]=o*T+a*E+c*z+h*ct,r[8]=o*S+a*I+c*B+h*Z,r[12]=o*b+a*D+c*it+h*_t,r[1]=d*M+f*y+u*L+l*q,r[5]=d*T+f*E+u*z+l*ct,r[9]=d*S+f*I+u*B+l*Z,r[13]=d*b+f*D+u*it+l*_t,r[2]=p*M+x*y+g*L+m*q,r[6]=p*T+x*E+g*z+m*ct,r[10]=p*S+x*I+g*B+m*Z,r[14]=p*b+x*D+g*it+m*_t,r[3]=v*M+w*y+_*L+P*q,r[7]=v*T+w*E+_*z+P*ct,r[11]=v*S+w*I+_*B+P*Z,r[15]=v*b+w*D+_*it+P*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],d=t[2],f=t[6],u=t[10],l=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*h*f-r*a*u+n*h*u+s*a*l-n*c*l)+x*(+e*c*l-e*h*u+r*o*u-s*o*l+s*h*d-r*c*d)+g*(+e*h*f-e*a*l-r*o*f+n*o*l+r*a*d-n*h*d)+m*(-s*a*d-e*c*f+e*a*u+s*o*f-n*o*u+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],f=t[9],u=t[10],l=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=f*g*h-x*u*h+x*c*l-a*g*l-f*c*m+a*u*m,w=p*u*h-d*g*h-p*c*l+o*g*l+d*c*m-o*u*m,_=d*x*h-p*f*h+p*a*l-o*x*l-d*a*m+o*f*m,P=p*f*c-d*x*c-p*a*u+o*x*u+d*a*g-o*f*g,M=e*v+n*w+s*_+r*P;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=v*T,t[1]=(x*u*r-f*g*r-x*s*l+n*g*l+f*s*m-n*u*m)*T,t[2]=(a*g*r-x*c*r+x*s*h-n*g*h-a*s*m+n*c*m)*T,t[3]=(f*c*r-a*u*r-f*s*h+n*u*h+a*s*l-n*c*l)*T,t[4]=w*T,t[5]=(d*g*r-p*u*r+p*s*l-e*g*l-d*s*m+e*u*m)*T,t[6]=(p*c*r-o*g*r-p*s*h+e*g*h+o*s*m-e*c*m)*T,t[7]=(o*u*r-d*c*r+d*s*h-e*u*h-o*s*l+e*c*l)*T,t[8]=_*T,t[9]=(p*f*r-d*x*r-p*n*l+e*x*l+d*n*m-e*f*m)*T,t[10]=(o*x*r-p*a*r+p*n*h-e*x*h-o*n*m+e*a*m)*T,t[11]=(d*a*r-o*f*r-d*n*h+e*f*h+o*n*l-e*a*l)*T,t[12]=P*T,t[13]=(d*x*s-p*f*s+p*n*u-e*x*u-d*n*g+e*f*g)*T,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*T,t[15]=(o*f*s-d*a*s+d*n*c-e*f*c-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,d*a+n,d*c-s*o,0,h*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,d=o+o,f=a+a,u=r*h,l=r*d,p=r*f,x=o*d,g=o*f,m=a*f,v=c*h,w=c*d,_=c*f,P=n.x,M=n.y,T=n.z;return s[0]=(1-(x+m))*P,s[1]=(l+_)*P,s[2]=(p-w)*P,s[3]=0,s[4]=(l-_)*M,s[5]=(1-(u+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+w)*T,s[9]=(g-v)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let h=1/r,d=1/o,f=1/a;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=d,Gn.elements[5]*=d,Gn.elements[6]*=d,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=yi){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),l,p;if(a===yi)l=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===No)l=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi){let c=this.elements,h=1/(e-t),d=1/(n-s),f=1/(o-r),u=(e+t)*h,l=(n+s)*d,p,x;if(a===yi)p=(o+r)*f,x=-2*f;else if(a===No)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new C,Gn=new se,jp=new C(0,0,0),tm=new C(1,1,1),Fi=new C,lo=new C,An=new C,su=new se,ru=new ve,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],d=s[9],f=s[2],u=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},em=0,ou=new C,Ds=new ve,fi=new se,ho=new C,fr=new C,nm=new C,im=new ve,au=new C(1,0,0),cu=new C(0,1,0),lu=new C(0,0,1),hu={type:"added"},sm={type:"removed"},Fs={type:"childadded",child:null},Ja={type:"childremoved",child:null},un=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Un,n=new ve,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new ae}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(fr,ho,this.up):fi.lookAt(ho,fr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(fi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sm),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),d=o(t.images),f=o(t.shapes),u=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),l.length>0&&(n.animations=l),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let d=a[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new C(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new C,pi=new C,$a=new C,mi=new C,Ls=new C,Us=new C,uu=new C,Qa=new C,ja=new C,tc=new C,ec=new Ee,nc=new Ee,ic=new Ee,ls=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),pi.subVectors(n,e),$a.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(pi),c=Hn.dot($a),h=pi.dot(pi),d=pi.dot($a),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,l=(h*c-a*d)*u,p=(o*d-a*c)*u;return r.set(1-l-p,p,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ec,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),pi.subVectors(t,e),Hn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Hn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Us.subVectors(r,n),Qa.subVectors(t,n);let c=Ls.dot(Qa),h=Us.dot(Qa);if(c<=0&&h<=0)return e.copy(n);ja.subVectors(t,s);let d=Ls.dot(ja),f=Us.dot(ja);if(d>=0&&f<=d)return e.copy(s);let u=c*f-d*h;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Ls,o);tc.subVectors(t,r);let l=Ls.dot(tc),p=Us.dot(tc);if(p>=0&&l<=p)return e.copy(r);let x=l*h-c*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(Us,a);let g=d*p-l*f;if(g<=0&&f-d>=0&&l-p>=0)return uu.subVectors(r,s),a=(f-d)/(f-d+(l-p)),e.copy(s).addScaledVector(uu,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(Ls,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},uo={h:0,s:0,l:0};function sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Jl(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ye.fromWorkingColorSpace(hn.copy(this),t),Math.round(sn(hn.r*255,0,255))*65536+Math.round(sn(hn.g*255,0,255))*256+Math.round(sn(hn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,d=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=d<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Ye){ye.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(uo);let n=yr(Li.h,uo.h,e),s=yr(Li.s,uo.s,e),r=yr(Li.l,uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new wt;wt.NAMES=gd;var rm=0,Hi=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Xi(),this.name="",this.blending=Hs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=bc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==bc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},In=class extends Hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Je=new C,fo=new At,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zh&&(t.usage=this.usage),t}};var Go=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ho=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},om=0,Fn=new se,rc=new un,Ns=new C,En=new Gi,pr=new Gi,nn=new C,Me=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Ho:Go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(En.min,pr.min),En.expandByPoint(nn),nn.addVectors(En.max,pr.max),En.expandByPoint(nn)):(En.expandByPoint(pr.min),En.expandByPoint(pr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)nn.fromBufferAttribute(a,h),c&&(Ns.fromBufferAttribute(t,h),nn.add(Ns)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new C,c[S]=new C;let h=new C,d=new C,f=new C,u=new At,l=new At,p=new At,x=new C,g=new C;function m(S,b,y){h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,S),l.fromBufferAttribute(r,b),p.fromBufferAttribute(r,y),d.sub(h),f.sub(h),l.sub(u),p.sub(u);let E=1/(l.x*p.y-p.x*l.y);isFinite(E)&&(x.copy(d).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(E),g.copy(f).multiplyScalar(l.x).addScaledVector(d,-p.x).multiplyScalar(E),a[S].add(x),a[b].add(x),a[y].add(x),c[S].add(g),c[b].add(g),c[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let S=0,b=v.length;S<b;++S){let y=v[S],E=y.start,I=y.count;for(let D=E,L=E+I;D<L;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new C,_=new C,P=new C,M=new C;function T(S){P.fromBufferAttribute(s,S),M.copy(P);let b=a[S];w.copy(b),w.sub(P.multiplyScalar(P.dot(b))).normalize(),_.crossVectors(M,b);let E=_.dot(c[S])<0?-1:1;o.setXYZW(S,w.x,w.y,w.z,E)}for(let S=0,b=v.length;S<b;++S){let y=v[S],E=y.start,I=y.count;for(let D=E,L=E+I;D<L;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,l=n.count;u<l;u++)n.setXYZ(u,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,h=new C,d=new C,f=new C;if(t)for(let u=0,l=t.count;u<l;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(d),c.add(d),h.add(d),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,l=e.count;u<l;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,c){let h=a.array,d=a.itemSize,f=a.normalized,u=new h.constructor(c.length*d),l=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?l=c[x]*a.data.stride+a.offset:l=c[x]*d;for(let m=0;m<d;m++)u[p++]=h[l++]}return new Ce(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let d=0,f=h.length;d<f;d++){let u=h[d],l=t(u,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let f=0,u=h.length;f<u;f++){let l=h[f];d.push(l.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],f=r[h];for(let u=0,l=f.length;u<l;u++)d.push(f[u].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,d=o.length;h<d;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new se,is=new ko,po=new fs,fu=new C,mo=new C,go=new C,xo=new C,oc=new C,_o=new C,pu=new C,yo=new C,De=class extends un{constructor(t=new Me,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let d=a[c],f=r[c];d!==0&&(oc.fromBufferAttribute(f,t),o?_o.addScaledVector(oc,d):_o.addScaledVector(oc.sub(e),d))}e.add(_o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(po.containsPoint(is.origin)===!1&&(is.intersectSphere(po,fu)===null||is.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(du.copy(r).invert(),is.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),w=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,P=w;_<P;_+=3){let M=a.getX(_),T=a.getX(_+1),S=a.getX(_+2);s=vo(this,m,t,n,h,d,f,M,T,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),w=a.getX(g+1),_=a.getX(g+2);s=vo(this,o,t,n,h,d,f,v,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,l.start),w=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let _=v,P=w;_<P;_+=3){let M=_,T=_+1,S=_+2;s=vo(this,m,t,n,h,d,f,M,T,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let v=g,w=g+1,_=g+2;s=vo(this,o,t,n,h,d,f,v,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function am(i,t,e,n,s,r,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ki,a),c===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(yo);return h<e.near||h>e.far?null:{distance:h,point:yo.clone(),object:i}}function vo(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,mo),i.getVertexPosition(c,go),i.getVertexPosition(h,xo);let d=am(i,t,e,n,mo,go,xo,pu);if(d){let f=new C;ls.getBarycoord(pu,mo,go,xo,f),s&&(d.uv=ls.getInterpolatedAttribute(s,a,c,h,f,new At)),r&&(d.uv1=ls.getInterpolatedAttribute(r,a,c,h,f,new At)),o&&(d.normal=ls.getInterpolatedAttribute(o,a,c,h,f,new C),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new C,materialIndex:0};ls.getNormal(mo,go,xo,u.normal),d.face=u,d.barycoord=f}return d}var Xn=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],d=[],f=[],u=0,l=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function p(x,g,m,v,w,_,P,M,T,S,b){let y=_/T,E=P/S,I=_/2,D=P/2,L=M/2,z=T+1,B=S+1,it=0,q=0,ct=new C;for(let Z=0;Z<B;Z++){let _t=Z*E-D;for(let Ft=0;Ft<z;Ft++){let nt=Ft*y-I;ct[x]=nt*v,ct[g]=_t*w,ct[m]=L,h.push(ct.x,ct.y,ct.z),ct[x]=0,ct[g]=0,ct[m]=M>0?1:-1,d.push(ct.x,ct.y,ct.z),f.push(Ft/T),f.push(1-Z/S),it+=1}}for(let Z=0;Z<S;Z++)for(let _t=0;_t<T;_t++){let Ft=u+_t+z*Z,nt=u+_t+z*(Z+1),Q=u+(_t+1)+z*(Z+1),ft=u+(_t+1)+z*Z;c.push(Ft,nt,ft),c.push(nt,Q,ft),q+=6}a.addGroup(l,q,b),l+=q,u+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var lm={clone:Qs,merge:gn},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wo=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new C,mu=new At,gu=new At,an=class extends Wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,zs=1,ll=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new an(Bs,zs,t,e);r.layers=this.layers,this.add(r);let o=new an(Bs,zs,t,e);o.layers=this.layers,this.add(o);let a=new an(Bs,zs,t,e);a.layers=this.layers,this.add(a);let c=new an(Bs,zs,t,e);c.layers=this.layers,this.add(c);let h=new an(Bs,zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,d]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(f,u,l),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xo=class extends bn{constructor(t,e,n,s,r,o,a,c,h,d){t=t!==void 0?t:[],e=e!==void 0?e:Zs,super(t,e,n,s,r,o,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hl=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Bi});r.uniforms.tEquirect.value=e;let o=new De(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=Cn),new ll(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ac=new C,dm=new C,fm=new ae,xi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fm.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new fs,Mo=new C,Ar=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],l=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],w=s[14],_=s[15];if(n[0].setComponents(c-r,u-h,g-l,_-m).normalize(),n[1].setComponents(c+r,u+h,g+l,_+m).normalize(),n[2].setComponents(c+o,u+d,g+p,_+v).normalize(),n[3].setComponents(c-o,u-d,g-p,_-v).normalize(),n[4].setComponents(c-a,u-f,g-x,_-w).normalize(),e===yi)n[5].setComponents(c+a,u+f,g+x,_+w).normalize();else if(e===No)n[5].setComponents(a,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _d(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pm(i){let t=new WeakMap;function e(a,c){let h=a.array,d=a.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,d);else{f.sort((l,p)=>l.start-p.start);let u=0;for(let l=1;l<f.length;l++){let p=f[u],x=f[l];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let l=0,p=f.length;l<p;l++){let x=f[l];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var ni=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,d=c+1,f=t/a,u=e/c,l=[],p=[],x=[],g=[];for(let m=0;m<d;m++){let v=m*u-o;for(let w=0;w<h;w++){let _=w*f-r;p.push(_,-v,0),x.push(0,0,1),g.push(w/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let w=v+h*m,_=v+h*(m+1),P=v+1+h*(m+1),M=v+1+h*m;l.push(w,_,M),l.push(_,P,M)}this.setIndex(l),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,f0=`struct PhysicalMaterial {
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:xm,alphamap_pars_fragment:_m,alphatest_fragment:ym,alphatest_pars_fragment:vm,aomap_fragment:Mm,aomap_pars_fragment:bm,batching_pars_vertex:Sm,batching_vertex:wm,begin_vertex:Tm,beginnormal_vertex:Am,bsdfs:Em,iridescence_fragment:Cm,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Fm,color_fragment:Lm,color_pars_fragment:Um,color_pars_vertex:Nm,color_vertex:Bm,common:zm,cube_uv_reflection_fragment:Om,defaultnormal_vertex:km,displacementmap_pars_vertex:Vm,displacementmap_vertex:Gm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Wm,colorspace_fragment:Xm,colorspace_pars_fragment:qm,envmap_fragment:Ym,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Km,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:a0,envmap_vertex:$m,fog_vertex:Qm,fog_pars_vertex:jm,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:o0,lights_toon_fragment:c0,lights_toon_pars_fragment:l0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:v0,map_fragment:M0,map_pars_fragment:b0,map_particle_fragment:S0,map_particle_pars_fragment:w0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphinstance_vertex:E0,morphcolor_vertex:C0,morphnormal_vertex:R0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:D0,normal_fragment_maps:F0,normal_pars_fragment:L0,normal_pars_vertex:U0,normal_vertex:N0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:V0,opaque_fragment:G0,packing:H0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:$0,shadowmap_vertex:Q0,shadowmask_pars_fragment:j0,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:cg,transmission_pars_fragment:lg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:dg,worldpos_vertex:fg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:_g,cube_frag:yg,depth_vert:vg,depth_frag:Mg,distanceRGBA_vert:bg,distanceRGBA_frag:Sg,equirect_vert:wg,equirect_frag:Tg,linedashed_vert:Ag,linedashed_frag:Eg,meshbasic_vert:Cg,meshbasic_frag:Rg,meshlambert_vert:Ig,meshlambert_frag:Pg,meshmatcap_vert:Dg,meshmatcap_frag:Fg,meshnormal_vert:Lg,meshnormal_frag:Ug,meshphong_vert:Ng,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:Og,meshtoon_vert:kg,meshtoon_frag:Vg,points_vert:Gg,points_frag:Hg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},kt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ti={basic:{uniforms:gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new wt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:gn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:gn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new wt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:gn([kt.points,kt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:gn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:gn([kt.common,kt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:gn([kt.sprite,kt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:gn([kt.common,kt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:gn([kt.lights,kt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ti.physical={uniforms:gn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var bo={r:0,b:0,g:0},rs=new Un,Zg=new se;function Kg(i,t,e,n,s,r,o){let a=new wt(0),c=r===!0?0:1,h,d,f=null,u=0,l=null;function p(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?e:t).get(w)),w}function x(v){let w=!1,_=p(v);_===null?m(a,c):_&&_.isColor&&(m(_,1),w=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,w){let _=p(w);_&&(_.isCubeTexture||_.mapping===la)?(d===void 0&&(d=new De(new Xn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Qs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),rs.copy(w.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(rs)),d.material.toneMapped=ye.getTransfer(_.colorSpace)!==Pe,(f!==_||u!==_.version||l!==i.toneMapping)&&(d.material.needsUpdate=!0,f=_,u=_.version,l=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new De(new ni(2,2),new Pn({name:"BackgroundMaterial",uniforms:Qs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=ye.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,l=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function m(v,w){v.getRGB(bo,xd(i)),n.buffers.color.setClear(bo.r,bo.g,bo.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g}}function Jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,E,I,D,L){let z=!1,B=f(D,I,E);r!==B&&(r=B,h(r.object)),z=l(y,D,I,L),z&&p(y,D,I,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(y,E,I,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function f(y,E,I){let D=I.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let z=L[E.id];z===void 0&&(z={},L[E.id]=z);let B=z[D];return B===void 0&&(B=u(c()),z[D]=B),B}function u(y){let E=[],I=[],D=[];for(let L=0;L<e;L++)E[L]=0,I[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:D,object:y,attributes:{},index:null}}function l(y,E,I,D){let L=r.attributes,z=E.attributes,B=0,it=I.getAttributes();for(let q in it)if(it[q].location>=0){let Z=L[q],_t=z[q];if(_t===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor)),Z===void 0||Z.attribute!==_t||_t&&Z.data!==_t.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(y,E,I,D){let L={},z=E.attributes,B=0,it=I.getAttributes();for(let q in it)if(it[q].location>=0){let Z=z[q];Z===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));let _t={};_t.attribute=Z,Z&&Z.data&&(_t.data=Z.data),L[q]=_t,B++}r.attributes=L,r.attributesNum=B,r.index=D}function x(){let y=r.newAttributes;for(let E=0,I=y.length;E<I;E++)y[E]=0}function g(y){m(y,0)}function m(y,E){let I=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;I[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),L[y]!==E&&(i.vertexAttribDivisor(y,E),L[y]=E)}function v(){let y=r.newAttributes,E=r.enabledAttributes;for(let I=0,D=E.length;I<D;I++)E[I]!==y[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function w(y,E,I,D,L,z,B){B===!0?i.vertexAttribIPointer(y,E,I,L,z):i.vertexAttribPointer(y,E,I,D,L,z)}function _(y,E,I,D){x();let L=D.attributes,z=I.getAttributes(),B=E.defaultAttributeValues;for(let it in z){let q=z[it];if(q.location>=0){let ct=L[it];if(ct===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){let Z=ct.normalized,_t=ct.itemSize,Ft=t.get(ct);if(Ft===void 0)continue;let nt=Ft.buffer,Q=Ft.type,ft=Ft.bytesPerElement,St=Q===i.INT||Q===i.UNSIGNED_INT||ct.gpuType===Hl;if(ct.isInterleavedBufferAttribute){let yt=ct.data,Ot=yt.stride,Ut=ct.offset;if(yt.isInstancedInterleavedBuffer){for(let Zt=0;Zt<q.locationSize;Zt++)m(q.location+Zt,yt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Zt=0;Zt<q.locationSize;Zt++)g(q.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Zt=0;Zt<q.locationSize;Zt++)w(q.location+Zt,_t/q.locationSize,Q,Z,Ot*ft,(Ut+_t/q.locationSize*Zt)*ft,St)}else{if(ct.isInstancedBufferAttribute){for(let yt=0;yt<q.locationSize;yt++)m(q.location+yt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let yt=0;yt<q.locationSize;yt++)g(q.location+yt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let yt=0;yt<q.locationSize;yt++)w(q.location+yt,_t/q.locationSize,Q,Z,_t*ft,_t/q.locationSize*yt*ft,St)}}else if(B!==void 0){let Z=B[it];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(q.location,Z);break;case 3:i.vertexAttrib3fv(q.location,Z);break;case 4:i.vertexAttrib4fv(q.location,Z);break;default:i.vertexAttrib1fv(q.location,Z)}}}}v()}function P(){S();for(let y in n){let E=n[y];for(let I in E){let D=E[I];for(let L in D)d(D[L].object),delete D[L];delete E[I]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let I in E){let D=E[I];for(let L in D)d(D[L].object),delete D[L];delete E[I]}delete n[y.id]}function T(y){for(let E in n){let I=n[E];if(I[y.id]===void 0)continue;let D=I[y.id];for(let L in D)d(D[L].object),delete D[L];delete I[y.id]}}function S(){b(),o=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function $g(i,t,e){let n;function s(h){n=h}function r(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function o(h,d,f){f!==0&&(i.drawArraysInstanced(n,h,d,f),e.update(d,n,f))}function a(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,f);let l=0;for(let p=0;p<f;p++)l+=d[p];e.update(l,n,1)}function c(h,d,f,u){if(f===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let p=0;p<h.length;p++)o(h[p],d[p],u[p]);else{l.multiDrawArraysInstancedWEBGL(n,h,0,d,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=d[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ln&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let S=T===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Mi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ei&&!S)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:l,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:P,maxSamples:M}}function jg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xi,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let l=f.length!==0||u||n!==0||s;return s=u,n=f.length,l},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=d(f,u,0)},this.setState=function(f,u,l){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?d(null):h();else{let v=r?0:n,w=v*4,_=m.clippingState||null;c.value=_,_=d(p,u,w,l);for(let P=0;P!==w;++P)_[P]=e[P];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,u,l,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=l+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,_=l;w!==x;++w,_+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function t1(i){let t=new WeakMap;function e(o,a){return a===Ic?o.mapping=Zs:a===Pc&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ic||a===Pc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new hl(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qo=class extends Wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vs=4,xu=[.125,.215,.35,.446,.526,.582],hs=20,cc=new qo,_u=new wt,lc=null,hc=0,uc=0,dc=!1,as=(1+Math.sqrt(5))/2,Os=1/as,yu=[new C(-as,Os,0),new C(as,Os,0),new C(-Os,0,as),new C(Os,0,as),new C(0,as,-Os),new C(0,as,Os),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){lc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lc,hc,uc),this._renderer.xr.enabled=dc,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Nr,format:Ln,colorSpace:sr,depthBuffer:!1},s=vu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=n1(r,t,e)}return s}_compileMaterial(t){let e=new De(this._lodPlanes[0],t);this._renderer.compile(e,cc)}_sceneToCubeUV(t,e,n,s){let a=new an(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(_u),d.toneMapping=zi,d.autoClear=!1;let l=new In({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),p=new De(new Xn,l),x=!1,g=t.background;g?g.isColor&&(l.color.copy(g),t.background=null,x=!0):(l.color.copy(_u),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let w=this._cubeSize;So(s,v*w,m>2?w:0,w,w),d.setRenderTarget(s),x&&d.render(p,a),d.render(t,a)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Zs||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;So(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,cc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yu[(s-r-1)%yu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new De(this._lodPlanes[s],h),u=h.uniforms,l=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*hs-1),x=r/p,g=isFinite(r)?1+Math.floor(d*x):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let m=[],v=0;for(let T=0;T<hs;++T){let S=T/x,b=Math.exp(-S*S/2);m.push(b),T===0?v+=b:T<g&&(v+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:w}=this;u.dTheta.value=p,u.mipInt.value=w-n;let _=this._sizeLods[s],P=3*_*(s>w-Vs?s-w+Vs:0),M=4*(this._cubeSize-_);So(e,P,M,3*_,2*_),c.setRenderTarget(e),c.render(f,cc)}};function e1(i){let t=[],e=[],n=[],s=i,r=i-Vs+1+xu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Vs?c=xu[o-i+Vs-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),d=-h,f=1+h,u=[d,d,f,d,f,f,d,d,f,f,d,f],l=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*l),w=new Float32Array(g*p*l),_=new Float32Array(m*p*l);for(let M=0;M<l;M++){let T=M%3*2/3-1,S=M>2?0:-1,b=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];v.set(b,x*p*M),w.set(u,g*p*M);let y=[M,M,M,M,M,M];_.set(y,m*p*M)}let P=new Me;P.setAttribute("position",new Ce(v,x)),P.setAttribute("uv",new Ce(w,g)),P.setAttribute("faceIndex",new Ce(_,m)),t.push(P),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vu(i,t,e){let n=new Wn(i,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function n1(i,t,e){let n=new Float32Array(hs),s=new C(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Mu(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function bu(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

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
	`}function i1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Ic||c===Pc,d=c===Zs||c===Ks;if(h||d){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Yo(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let l=a.image;return h&&l&&l.height>0||d&&l&&s(l)?(e===null&&(e=new Yo(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,h=6;for(let d=0;d<h;d++)a[d]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function s1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function r1(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let l=r.get(u);l&&(t.remove(l),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let l=f.morphAttributes;for(let p in l){let x=l[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(f){let u=[],l=f.index,p=f.attributes.position,x=0;if(l!==null){let v=l.array;x=l.version;for(let w=0,_=v.length;w<_;w+=3){let P=v[w+0],M=v[w+1],T=v[w+2];u.push(P,M,M,T,T,P)}}else if(p!==void 0){let v=p.array;x=p.version;for(let w=0,_=v.length/3-1;w<_;w+=3){let P=w+0,M=w+1,T=w+2;u.push(P,M,M,T,T,P)}}else return;let g=new(md(u)?Ho:Go)(u,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function d(f){let u=r.get(f);if(u){let l=f.index;l!==null&&u.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function o1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,l){i.drawElements(n,l,r,u*o),e.update(l,n,1)}function h(u,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,u*o,p),e.update(l,n,p))}function d(u,l,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=l[m];e.update(g,n,1)}function f(u,l,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)h(u[m]/o,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,r,u,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=l[v]*x[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function a1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function c1(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,c){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,u=n.get(a);if(u===void 0||u.count!==f){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;l===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let _=a.attributes.position.count*w,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*P*4*f),T=new Oo(M,_,P,f);T.type=ei,T.needsUpdate=!0;let S=w*4;for(let y=0;y<f;y++){let E=g[y],I=m[y],D=v[y],L=_*P*4*y;for(let z=0;z<E.count;z++){let B=z*S;l===!0&&(s.fromBufferAttribute(E,z),M[L+B+0]=s.x,M[L+B+1]=s.y,M[L+B+2]=s.z,M[L+B+3]=0),p===!0&&(s.fromBufferAttribute(I,z),M[L+B+4]=s.x,M[L+B+5]=s.y,M[L+B+6]=s.z,M[L+B+7]=0),x===!0&&(s.fromBufferAttribute(D,z),M[L+B+8]=s.x,M[L+B+9]=s.y,M[L+B+10]=s.z,M[L+B+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new At(_,P)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let x=0;x<h.length;x++)l+=h[x];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function l1(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Zo=class extends bn{constructor(t,e,n,s,r,o,a,c,h,d=Ws){if(d!==Ws&&d!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ws&&(n=ds),n===void 0&&d===$s&&(n=Js),super(null,s,r,o,a,c,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Rn,this.minFilter=c!==void 0?c:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yd=new bn,Su=new Zo(1,1),vd=new Oo,Md=new cl,bd=new Xo,wu=[],Tu=[],Au=new Float32Array(16),Eu=new Float32Array(9),Cu=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ua(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Cu.set(n),i.uniformMatrix2fv(this.addr,!1,Cu),je(e,n)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),je(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),je(e,n)}}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Su.compareFunction=fd,r=Su):r=yd,e.setTexture2D(t||r,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Md,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bd,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vd,s)}function R1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return x1;case 35667:case 35671:return _1;case 35668:case 35672:return y1;case 35669:case 35673:return v1;case 5125:return M1;case 36294:return b1;case 36295:return S1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return C1}}function I1(i,t){i.uniform1fv(this.addr,t)}function P1(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function D1(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function F1(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function L1(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U1(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N1(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function B1(i,t){i.uniform1iv(this.addr,t)}function z1(i,t){i.uniform2iv(this.addr,t)}function O1(i,t){i.uniform3iv(this.addr,t)}function k1(i,t){i.uniform4iv(this.addr,t)}function V1(i,t){i.uniform1uiv(this.addr,t)}function G1(i,t){i.uniform2uiv(this.addr,t)}function H1(i,t){i.uniform3uiv(this.addr,t)}function W1(i,t){i.uniform4uiv(this.addr,t)}function X1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||yd,r[o])}function q1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Md,r[o])}function Y1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bd,r[o])}function Z1(i,t,e){let n=this.cache,s=t.length,r=ua(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vd,r[o])}function K1(i){switch(i){case 5126:return I1;case 35664:return P1;case 35665:return D1;case 35666:return F1;case 35674:return L1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return B1;case 35667:case 35671:return z1;case 35668:case 35672:return O1;case 35669:case 35673:return k1;case 5125:return V1;case 36294:return G1;case 36295:return H1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}var ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R1(e.type)}},dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K1(e.type)}},fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function J1(i,t,e){let n=i.name,s=n.length;for(fc.lastIndex=0;;){let r=fc.exec(n),o=fc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Ru(e,h===void 0?new ul(a,i,t):new dl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new fl(a),Ru(e,f)),e=f}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);J1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Iu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $1=37297,Q1=0;function j1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Pu=new ae;function tx(i){ye._getMatrix(Pu,ye.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Du(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+j1(i.getShaderSource(t),o)}else return s}function ex(i,t){let e=tx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nx(i,t){let e;switch(t){case dp:e="Linear";break;case fp:e="Reinhard";break;case pp:e="Cineon";break;case mp:e="ACESFilmic";break;case xp:e="AgX";break;case Gl:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new C;function ix(){ye.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function rx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ox(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xr(i){return i!==""}function Fu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(ax,lx)}var cx=new Map;function lx(i,t){let e=he[t];if(e===void 0){let n=cx.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(hx,ux)}function ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===td?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function fx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zs:case Ks:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function px(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function mx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ed:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case up:t="ENVMAP_BLENDING_ADD";break}return t}function gx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=dx(e),h=fx(e),d=px(e),f=mx(e),u=gx(e),l=sx(e),p=rx(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xr).join(`
`),m.length>0&&(m+=`
`)):(g=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),m=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?he.tonemapping_pars_fragment:"",e.toneMapping!==zi?nx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,ex("linearToOutputTexel",e.outputColorSpace),ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=pl(o),o=Fu(o,e),o=Lu(o,e),a=pl(a),a=Fu(a,e),a=Lu(a,e),o=Uu(o),a=Uu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=v+g+o,_=v+m+a,P=Iu(s,s.VERTEX_SHADER,w),M=Iu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(P).trim(),L=s.getShaderInfoLog(M).trim(),z=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,M);else{let it=Du(s,P,"vertex"),q=Du(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+it+`
`+q)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||L==="")&&(B=!1);B&&(E.diagnostics={runnable:z,programLog:I,vertexShader:{log:D,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(P),s.deleteShader(M),S=new qs(s,x),b=ox(s,x)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,$1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=M,this}var _x=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gl(t),e.set(t,n)),n}},gl=class{constructor(t){this.id=_x++,this.code=t,this.usedTimes=0}};function yx(i,t,e,n,s,r,o){let a=new Vo,c=new ml,h=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,l=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return h.add(b),b===0?"uv":`uv${b}`}function g(b,y,E,I,D){let L=I.fog,z=D.geometry,B=b.isMeshStandardMaterial?I.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),q=it&&it.mapping===la?it.image.height:null,ct=p[b.type];b.precision!==null&&(l=s.getMaxPrecision(b.precision),l!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",l,"instead."));let Z=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_t=Z!==void 0?Z.length:0,Ft=0;z.morphAttributes.position!==void 0&&(Ft=1),z.morphAttributes.normal!==void 0&&(Ft=2),z.morphAttributes.color!==void 0&&(Ft=3);let nt,Q,ft,St;if(ct){let Vt=ti[ct];nt=Vt.vertexShader,Q=Vt.fragmentShader}else nt=b.vertexShader,Q=b.fragmentShader,c.update(b),ft=c.getVertexShaderID(b),St=c.getFragmentShaderID(b);let yt=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),Ut=D.isInstancedMesh===!0,Zt=D.isBatchedMesh===!0,jt=!!b.map,xt=!!b.matcap,vt=!!it,N=!!b.aoMap,Bt=!!b.lightMap,pt=!!b.bumpMap,Et=!!b.normalMap,Ct=!!b.displacementMap,Xt=!!b.emissiveMap,Rt=!!b.metalnessMap,F=!!b.roughnessMap,A=b.anisotropy>0,Y=b.clearcoat>0,ot=b.dispersion>0,X=b.iridescence>0,O=b.sheen>0,et=b.transmission>0,st=A&&!!b.anisotropyMap,ut=Y&&!!b.clearcoatMap,Mt=Y&&!!b.clearcoatNormalMap,lt=Y&&!!b.clearcoatRoughnessMap,bt=X&&!!b.iridescenceMap,dt=X&&!!b.iridescenceThicknessMap,It=O&&!!b.sheenColorMap,G=O&&!!b.sheenRoughnessMap,tt=!!b.specularMap,at=!!b.specularColorMap,ht=!!b.specularIntensityMap,U=et&&!!b.transmissionMap,rt=et&&!!b.thicknessMap,W=!!b.gradientMap,$=!!b.alphaMap,k=b.alphaTest>0,K=!!b.alphaHash,mt=!!b.extensions,Pt=zi;b.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let Lt={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:Q,defines:b.defines,customVertexShaderID:ft,customFragmentShaderID:St,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:l,batching:Zt,batchingColor:Zt&&D._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&D.instanceColor!==null,instancingMorph:Ut&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:sr,alphaToCoverage:!!b.alphaToCoverage,map:jt,matcap:xt,envMap:vt,envMapMode:vt&&it.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:Bt,bumpMap:pt,normalMap:Et,displacementMap:u&&Ct,emissiveMap:Xt,normalMapObjectSpace:Et&&b.normalMapType===bp,normalMapTangentSpace:Et&&b.normalMapType===Kl,metalnessMap:Rt,roughnessMap:F,anisotropy:A,anisotropyMap:st,clearcoat:Y,clearcoatMap:ut,clearcoatNormalMap:Mt,clearcoatRoughnessMap:lt,dispersion:ot,iridescence:X,iridescenceMap:bt,iridescenceThicknessMap:dt,sheen:O,sheenColorMap:It,sheenRoughnessMap:G,specularMap:tt,specularColorMap:at,specularIntensityMap:ht,transmission:et,transmissionMap:U,thicknessMap:rt,gradientMap:W,opaque:b.transparent===!1&&b.blending===Hs&&b.alphaToCoverage===!1,alphaMap:$,alphaTest:k,alphaHash:K,combine:b.combine,mapUv:jt&&x(b.map.channel),aoMapUv:N&&x(b.aoMap.channel),lightMapUv:Bt&&x(b.lightMap.channel),bumpMapUv:pt&&x(b.bumpMap.channel),normalMapUv:Et&&x(b.normalMap.channel),displacementMapUv:Ct&&x(b.displacementMap.channel),emissiveMapUv:Xt&&x(b.emissiveMap.channel),metalnessMapUv:Rt&&x(b.metalnessMap.channel),roughnessMapUv:F&&x(b.roughnessMap.channel),anisotropyMapUv:st&&x(b.anisotropyMap.channel),clearcoatMapUv:ut&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:G&&x(b.sheenRoughnessMap.channel),specularMapUv:tt&&x(b.specularMap.channel),specularColorMapUv:at&&x(b.specularColorMap.channel),specularIntensityMapUv:ht&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:rt&&x(b.thicknessMap.channel),alphaMapUv:$&&x(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Et||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(jt||$),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ot,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:jt&&b.map.isVideoTexture===!0&&ye.getTransfer(b.map.colorSpace)===Pe,decodeVideoTextureEmissive:Xt&&b.emissiveMap.isVideoTexture===!0&&ye.getTransfer(b.emissiveMap.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===He,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:mt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&b.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Lt.vertexUv1s=h.has(1),Lt.vertexUv2s=h.has(2),Lt.vertexUv3s=h.has(3),h.clear(),Lt}function m(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)y.push(E),y.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(v(y,b),w(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function v(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function w(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let y=p[b.type],E;if(y){let I=ti[y];E=lm.clone(I.uniforms)}else E=b.uniforms;return E}function P(b,y){let E;for(let I=0,D=d.length;I<D;I++){let L=d[I];if(L.cacheKey===y){E=L,++E.usedTimes;break}}return E===void 0&&(E=new xx(i,y,b,r),d.push(E)),E}function M(b){if(--b.usedTimes===0){let y=d.indexOf(b);d[y]=d[d.length-1],d.pop(),b.destroy()}}function T(b){c.remove(b)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:P,releaseProgram:M,releaseShaderCache:T,programs:d,dispose:S}}function vx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,l,p,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:l,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=l,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,u,l,p,x,g){let m=o(f,u,l,p,x,g);l.transmission>0?n.push(m):l.transparent===!0?s.push(m):e.push(m)}function c(f,u,l,p,x,g){let m=o(f,u,l,p,x,g);l.transmission>0?n.unshift(m):l.transparent===!0?s.unshift(m):e.unshift(m)}function h(f,u){e.length>1&&e.sort(f||Mx),n.length>1&&n.sort(u||Bu),s.length>1&&s.sort(u||Bu)}function d(){for(let f=t,u=i.length;f<u;f++){let l=i[f];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function bx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zu,i.set(n,[o])):s>=r.length?(o=new zu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new wt};break;case"SpotLight":e={position:new C,direction:new C,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tx=0;function Ax(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ex(i){let t=new Sx,e=wx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new C);let s=new C,r=new se,o=new se;function a(h){let d=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let l=0,p=0,x=0,g=0,m=0,v=0,w=0,_=0,P=0,M=0,T=0;h.sort(Ax);for(let b=0,y=h.length;b<y;b++){let E=h[b],I=E.color,D=E.intensity,L=E.distance,z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=I.r*D,f+=I.g*D,u+=I.b*D;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],D);T++}else if(E.isDirectionalLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let it=E.shadow,q=e.get(E);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,n.directionalShadow[l]=q,n.directionalShadowMap[l]=z,n.directionalShadowMatrix[l]=E.shadow.matrix,v++}n.directional[l]=B,l++}else if(E.isSpotLight){let B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(I).multiplyScalar(D),B.distance=L,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[x]=B;let it=E.shadow;if(E.map&&(n.spotLightMap[P]=E.map,P++,it.updateMatrices(E),E.castShadow&&M++),n.spotLightMatrix[x]=it.matrix,E.castShadow){let q=e.get(E);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=z,_++}x++}else if(E.isRectAreaLight){let B=t.get(E);B.color.copy(I).multiplyScalar(D),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=B,g++}else if(E.isPointLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let it=E.shadow,q=e.get(E);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,q.shadowCameraNear=it.camera.near,q.shadowCameraFar=it.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=E.shadow.matrix,w++}n.point[p]=B,p++}else if(E.isHemisphereLight){let B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(D),B.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;let S=n.hash;(S.directionalLength!==l||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==m||S.numDirectionalShadows!==v||S.numPointShadows!==w||S.numSpotShadows!==_||S.numSpotMaps!==P||S.numLightProbes!==T)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+P-M,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,S.directionalLength=l,S.pointLength=p,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=m,S.numDirectionalShadows=v,S.numPointShadows=w,S.numSpotShadows=_,S.numSpotMaps=P,S.numLightProbes=T,n.version=Tx++)}function c(h,d){let f=0,u=0,l=0,p=0,x=0,g=d.matrixWorldInverse;for(let m=0,v=h.length;m<v;m++){let w=h[m];if(w.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(w.isSpotLight){let _=n.spot[l];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),l++}else if(w.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(w.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),u++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Ou(i){let t=new Ex(i),e=[],n=[];function s(d){h.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Cx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ou(i),t.set(s,[a])):r>=o.length?(a=new Ou(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xl=class extends Hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Px(i,t,e){let n=new Ar,s=new At,r=new At,o=new Ee,a=new xl({depthPacking:Mp}),c=new _l,h={},d=e.maxTextureSize,f={[ki]:rn,[rn]:ki,[He]:He},u=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Rx,fragmentShader:Ix}),l=u.clone();l.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new De(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=td;let m=this.type;this.render=function(M,T,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Bi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=m!==gi&&this.type===gi,L=m===gi&&this.type!==gi;for(let z=0,B=M.length;z<B;z++){let it=M[z],q=it.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ct=q.getFrameExtents();if(s.multiply(ct),r.copy(q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ct.x),s.x=r.x*ct.x,q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ct.y),s.y=r.y*ct.y,q.mapSize.y=r.y)),q.map===null||D===!0||L===!0){let _t=this.type!==gi?{minFilter:Rn,magFilter:Rn}:{};q.map!==null&&q.map.dispose(),q.map=new Wn(s.x,s.y,_t),q.map.texture.name=it.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let Z=q.getViewportCount();for(let _t=0;_t<Z;_t++){let Ft=q.getViewport(_t);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),I.viewport(o),q.updateMatrices(it,_t),n=q.getFrustum(),_(T,S,q.camera,it,this.type)}q.isPointLightShadow!==!0&&this.type===gi&&v(q,S),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,y,E)};function v(M,T){let S=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,l.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,l.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Wn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,S,u,x,null),l.uniforms.shadow_pass.value=M.mapPass.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,S,l,x,null)}function w(M,T,S,b){let y=null,E=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)y=E;else if(y=S.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let I=y.uuid,D=T.uuid,L=h[I];L===void 0&&(L={},h[I]=L);let z=L[D];z===void 0&&(z=y.clone(),L[D]=z,T.addEventListener("dispose",P)),y=z}if(y.visible=T.visible,y.wireframe=T.wireframe,b===gi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=i.properties.get(y);I.light=S}return y}function _(M,T,S,b,y){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===gi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let D=t.update(M),L=M.material;if(Array.isArray(L)){let z=D.groups;for(let B=0,it=z.length;B<it;B++){let q=z[B],ct=L[q.materialIndex];if(ct&&ct.visible){let Z=w(M,ct,b,y);M.onBeforeShadow(i,M,T,S,D,Z,q),i.renderBufferDirect(S,null,D,Z,M,q),M.onAfterShadow(i,M,T,S,D,Z,q)}}}else if(L.visible){let z=w(M,L,b,y);M.onBeforeShadow(i,M,T,S,D,z,null),i.renderBufferDirect(S,null,D,z,M,null),M.onAfterShadow(i,M,T,S,D,z,null)}}let I=M.children;for(let D=0,L=I.length;D<L;D++)_(I[D],T,S,b,y)}function P(M){M.target.removeEventListener("dispose",P);for(let S in h){let b=h[S],y=M.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var Dx={[Sc]:wc,[Tc]:Cc,[Ac]:Rc,[Ys]:Ec,[wc]:Sc,[Cc]:Tc,[Rc]:Ac,[Ec]:Ys};function Fx(i,t){function e(){let U=!1,rt=new Ee,W=null,$=new Ee(0,0,0,0);return{setMask:function(k){W!==k&&!U&&(i.colorMask(k,k,k,k),W=k)},setLocked:function(k){U=k},setClear:function(k,K,mt,Pt,Lt){Lt===!0&&(k*=Pt,K*=Pt,mt*=Pt),rt.set(k,K,mt,Pt),$.equals(rt)===!1&&(i.clearColor(k,K,mt,Pt),$.copy(rt))},reset:function(){U=!1,W=null,$.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,W=null,$=null,k=null;return{setReversed:function(K){if(rt!==K){let mt=t.get("EXT_clip_control");rt?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT);let Pt=k;k=null,this.setClear(Pt)}rt=K},getReversed:function(){return rt},setTest:function(K){K?yt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(K){W!==K&&!U&&(i.depthMask(K),W=K)},setFunc:function(K){if(rt&&(K=Dx[K]),$!==K){switch(K){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=K}},setLocked:function(K){U=K},setClear:function(K){k!==K&&(rt&&(K=1-K),i.clearDepth(K),k=K)},reset:function(){U=!1,W=null,$=null,k=null,rt=!1}}}function s(){let U=!1,rt=null,W=null,$=null,k=null,K=null,mt=null,Pt=null,Lt=null;return{setTest:function(Vt){U||(Vt?yt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Vt){rt!==Vt&&!U&&(i.stencilMask(Vt),rt=Vt)},setFunc:function(Vt,$t,ie){(W!==Vt||$!==$t||k!==ie)&&(i.stencilFunc(Vt,$t,ie),W=Vt,$=$t,k=ie)},setOp:function(Vt,$t,ie){(K!==Vt||mt!==$t||Pt!==ie)&&(i.stencilOp(Vt,$t,ie),K=Vt,mt=$t,Pt=ie)},setLocked:function(Vt){U=Vt},setClear:function(Vt){Lt!==Vt&&(i.clearStencil(Vt),Lt=Vt)},reset:function(){U=!1,rt=null,W=null,$=null,k=null,K=null,mt=null,Pt=null,Lt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,d={},f={},u=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,w=null,_=null,P=null,M=null,T=new wt(0,0,0),S=0,b=!1,y=null,E=null,I=null,D=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,it=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=it>=1):q.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=it>=2);let ct=null,Z={},_t=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),nt=new Ee().fromArray(_t),Q=new Ee().fromArray(Ft);function ft(U,rt,W,$){let k=new Uint8Array(4),K=i.createTexture();i.bindTexture(U,K),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<W;mt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,k):i.texImage2D(rt+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,k);return K}let St={};St[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Ys),pt(!1),Et(Oh),yt(i.CULL_FACE),N(Bi);function yt(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function Ot(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Ut(U,rt){return f[U]!==rt?(i.bindFramebuffer(U,rt),f[U]=rt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=rt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Zt(U,rt){let W=l,$=!1;if(U){W=u.get(rt),W===void 0&&(W=[],u.set(rt,W));let k=U.textures;if(W.length!==k.length||W[0]!==i.COLOR_ATTACHMENT0){for(let K=0,mt=k.length;K<mt;K++)W[K]=i.COLOR_ATTACHMENT0+K;W.length=k.length,$=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,$=!0);$&&i.drawBuffers(W)}function jt(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let xt={[cs]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};xt[Kf]=i.MIN,xt[Jf]=i.MAX;let vt={[$f]:i.ZERO,[Qf]:i.ONE,[jf]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[rp]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[ep]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[ap]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[lp]:i.ONE_MINUS_CONSTANT_ALPHA};function N(U,rt,W,$,k,K,mt,Pt,Lt,Vt){if(U===Bi){x===!0&&(Ot(i.BLEND),x=!1);return}if(x===!1&&(yt(i.BLEND),x=!0),U!==qf){if(U!==g||Vt!==b){if((m!==cs||_!==cs)&&(i.blendEquation(i.FUNC_ADD),m=cs,_=cs),Vt)switch(U){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,w=null,P=null,M=null,T.set(0,0,0),S=0,g=U,b=Vt}return}k=k||rt,K=K||W,mt=mt||$,(rt!==m||k!==_)&&(i.blendEquationSeparate(xt[rt],xt[k]),m=rt,_=k),(W!==v||$!==w||K!==P||mt!==M)&&(i.blendFuncSeparate(vt[W],vt[$],vt[K],vt[mt]),v=W,w=$,P=K,M=mt),(Pt.equals(T)===!1||Lt!==S)&&(i.blendColor(Pt.r,Pt.g,Pt.b,Lt),T.copy(Pt),S=Lt),g=U,b=!1}function Bt(U,rt){U.side===He?Ot(i.CULL_FACE):yt(i.CULL_FACE);let W=U.side===rn;rt&&(W=!W),pt(W),U.blending===Hs&&U.transparent===!1?N(Bi):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let $=U.stencilWrite;a.setTest($),$&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Et(U){U!==Wf?(yt(i.CULL_FACE),U!==E&&(U===Oh?i.cullFace(i.BACK):U===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),E=U}function Ct(U){U!==I&&(B&&i.lineWidth(U),I=U)}function Xt(U,rt,W){U?(yt(i.POLYGON_OFFSET_FILL),(D!==rt||L!==W)&&(i.polygonOffset(rt,W),D=rt,L=W)):Ot(i.POLYGON_OFFSET_FILL)}function Rt(U){U?yt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function F(U){U===void 0&&(U=i.TEXTURE0+z-1),ct!==U&&(i.activeTexture(U),ct=U)}function A(U,rt,W){W===void 0&&(ct===null?W=i.TEXTURE0+z-1:W=ct);let $=Z[W];$===void 0&&($={type:void 0,texture:void 0},Z[W]=$),($.type!==U||$.texture!==rt)&&(ct!==W&&(i.activeTexture(W),ct=W),i.bindTexture(U,rt||St[U]),$.type=U,$.texture=rt)}function Y(){let U=Z[ct];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(U){nt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),nt.copy(U))}function G(U){Q.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Q.copy(U))}function tt(U,rt){let W=h.get(rt);W===void 0&&(W=new WeakMap,h.set(rt,W));let $=W.get(U);$===void 0&&($=i.getUniformBlockIndex(rt,U.name),W.set(U,$))}function at(U,rt){let $=h.get(rt).get(U);c.get(rt)!==$&&(i.uniformBlockBinding(rt,$,U.__bindingPointIndex),c.set(rt,$))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ct=null,Z={},f={},u=new WeakMap,l=[],p=null,x=!1,g=null,m=null,v=null,w=null,_=null,P=null,M=null,T=new wt(0,0,0),S=0,b=!1,y=null,E=null,I=null,D=null,L=null,nt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:Ot,bindFramebuffer:Ut,drawBuffers:Zt,useProgram:jt,setBlending:N,setMaterial:Bt,setFlipSided:pt,setCullFace:Et,setLineWidth:Ct,setPolygonOffset:Xt,setScissorTest:Rt,activeTexture:F,bindTexture:A,unbindTexture:Y,compressedTexImage2D:ot,compressedTexImage3D:X,texImage2D:bt,texImage3D:dt,updateUBOMapping:tt,uniformBlockBinding:at,texStorage2D:Mt,texStorage3D:lt,texSubImage2D:O,texSubImage3D:et,compressedTexSubImage2D:st,compressedTexSubImage3D:ut,scissor:It,viewport:G,reset:ht}}function ku(i,t,e,n){let s=Lx(n);switch(e){case od:return i*t;case cd:return i*t;case ld:return i*t*2;case hd:return i*t/s.components*s.byteLength;case ql:return i*t/s.components*s.byteLength;case ud:return i*t*2/s.components*s.byteLength;case Yl:return i*t*2/s.components*s.byteLength;case ad:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Zl:return i*t*4/s.components*s.byteLength;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Nc:return Math.max(i,16)*Math.max(t,8)/4;case Fc:case Uc:return Math.max(i,8)*Math.max(t,8)/2;case Bc:case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lo:case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dd:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lx(i){switch(i){case Mi:case id:return{byteLength:1,components:1};case wr:case sd:case Nr:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case ds:case Hl:case ei:return{byteLength:4,components:1};case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ux(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new At,d=new WeakMap,f,u=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,A){return l?new OffscreenCanvas(F,A):Bo("canvas")}function x(F,A,Y){let ot=1,X=Rt(F);if((X.width>Y||X.height>Y)&&(ot=Y/Math.max(X.width,X.height)),ot<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let O=Math.floor(ot*X.width),et=Math.floor(ot*X.height);f===void 0&&(f=p(O,et));let st=A?p(O,et):f;return st.width=O,st.height=et,st.getContext("2d").drawImage(F,0,0,O,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+O+"x"+et+")."),st}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,A,Y,ot,X=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let O=A;if(A===i.RED&&(Y===i.FLOAT&&(O=i.R32F),Y===i.HALF_FLOAT&&(O=i.R16F),Y===i.UNSIGNED_BYTE&&(O=i.R8)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(O=i.R8UI),Y===i.UNSIGNED_SHORT&&(O=i.R16UI),Y===i.UNSIGNED_INT&&(O=i.R32UI),Y===i.BYTE&&(O=i.R8I),Y===i.SHORT&&(O=i.R16I),Y===i.INT&&(O=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(O=i.RG32F),Y===i.HALF_FLOAT&&(O=i.RG16F),Y===i.UNSIGNED_BYTE&&(O=i.RG8)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(O=i.RG8UI),Y===i.UNSIGNED_SHORT&&(O=i.RG16UI),Y===i.UNSIGNED_INT&&(O=i.RG32UI),Y===i.BYTE&&(O=i.RG8I),Y===i.SHORT&&(O=i.RG16I),Y===i.INT&&(O=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(O=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(O=i.RGB16UI),Y===i.UNSIGNED_INT&&(O=i.RGB32UI),Y===i.BYTE&&(O=i.RGB8I),Y===i.SHORT&&(O=i.RGB16I),Y===i.INT&&(O=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),Y===i.UNSIGNED_INT&&(O=i.RGBA32UI),Y===i.BYTE&&(O=i.RGBA8I),Y===i.SHORT&&(O=i.RGBA16I),Y===i.INT&&(O=i.RGBA32I)),A===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),A===i.RGBA){let et=X?ha:ye.getTransfer(ot);Y===i.FLOAT&&(O=i.RGBA32F),Y===i.HALF_FLOAT&&(O=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(O=et===Pe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function _(F,A){let Y;return F?A===null||A===ds||A===Js?Y=i.DEPTH24_STENCIL8:A===ei?Y=i.DEPTH32F_STENCIL8:A===wr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ds||A===Js?Y=i.DEPTH_COMPONENT24:A===ei?Y=i.DEPTH_COMPONENT32F:A===wr&&(Y=i.DEPTH_COMPONENT16),Y}function P(F,A){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==Rn&&F.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function M(F){let A=F.target;A.removeEventListener("dispose",M),S(A),A.isVideoTexture&&d.delete(A)}function T(F){let A=F.target;A.removeEventListener("dispose",T),y(A)}function S(F){let A=n.get(F);if(A.__webglInit===void 0)return;let Y=F.source,ot=u.get(Y);if(ot){let X=ot[A.__cacheKey];X.usedTimes--,X.usedTimes===0&&b(F),Object.keys(ot).length===0&&u.delete(Y)}n.remove(F)}function b(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let Y=F.source,ot=u.get(Y);delete ot[A.__cacheKey],o.memory.textures--}function y(F){let A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let X=0;X<A.__webglFramebuffer[ot].length;X++)i.deleteFramebuffer(A.__webglFramebuffer[ot][X]);else i.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)i.deleteFramebuffer(A.__webglFramebuffer[ot]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Y=F.textures;for(let ot=0,X=Y.length;ot<X;ot++){let O=n.get(Y[ot]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(Y[ot])}n.remove(F)}let E=0;function I(){E=0}function D(){let F=E;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),E+=1,F}function L(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function z(F,A){let Y=n.get(F);if(F.isVideoTexture&&Ct(F),F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){let ot=F.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Y,F,A);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function B(F,A){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){Q(Y,F,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function it(F,A){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){Q(Y,F,A);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function q(F,A){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){ft(Y,F,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let ct={[Sr]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Dc]:i.MIRRORED_REPEAT},Z={[Rn]:i.NEAREST,[yp]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},_t={[Sp]:i.NEVER,[Rp]:i.ALWAYS,[wp]:i.LESS,[fd]:i.LEQUAL,[Tp]:i.EQUAL,[Cp]:i.GEQUAL,[Ap]:i.GREATER,[Ep]:i.NOTEQUAL};function Ft(F,A){if(A.type===ei&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Cn||A.magFilter===ka||A.magFilter===io||A.magFilter===us||A.minFilter===Cn||A.minFilter===ka||A.minFilter===io||A.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,ct[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,ct[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,ct[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Z[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Z[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,_t[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Rn||A.minFilter!==io&&A.minFilter!==us||A.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function nt(F,A){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",M));let ot=A.source,X=u.get(ot);X===void 0&&(X={},u.set(ot,X));let O=L(A);if(O!==F.__cacheKey){X[O]===void 0&&(X[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),X[O].usedTimes++;let et=X[F.__cacheKey];et!==void 0&&(X[F.__cacheKey].usedTimes--,et.usedTimes===0&&b(A)),F.__cacheKey=O,F.__webglTexture=X[O].texture}return Y}function Q(F,A,Y){let ot=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=i.TEXTURE_3D);let X=nt(F,A),O=A.source;e.bindTexture(ot,F.__webglTexture,i.TEXTURE0+Y);let et=n.get(O);if(O.version!==et.__version||X===!0){e.activeTexture(i.TEXTURE0+Y);let st=ye.getPrimaries(ye.workingColorSpace),ut=A.colorSpace===Ni?null:ye.getPrimaries(A.colorSpace),Mt=A.colorSpace===Ni||st===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let lt=x(A.image,!1,s.maxTextureSize);lt=Xt(A,lt);let bt=r.convert(A.format,A.colorSpace),dt=r.convert(A.type),It=w(A.internalFormat,bt,dt,A.colorSpace,A.isVideoTexture);Ft(ot,A);let G,tt=A.mipmaps,at=A.isVideoTexture!==!0,ht=et.__version===void 0||X===!0,U=O.dataReady,rt=P(A,lt);if(A.isDepthTexture)It=_(A.format===$s,A.type),ht&&(at?e.texStorage2D(i.TEXTURE_2D,1,It,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,It,lt.width,lt.height,0,bt,dt,null));else if(A.isDataTexture)if(tt.length>0){at&&ht&&e.texStorage2D(i.TEXTURE_2D,rt,It,tt[0].width,tt[0].height);for(let W=0,$=tt.length;W<$;W++)G=tt[W],at?U&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,G.width,G.height,bt,dt,G.data):e.texImage2D(i.TEXTURE_2D,W,It,G.width,G.height,0,bt,dt,G.data);A.generateMipmaps=!1}else at?(ht&&e.texStorage2D(i.TEXTURE_2D,rt,It,lt.width,lt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,bt,dt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,It,lt.width,lt.height,0,bt,dt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){at&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,It,tt[0].width,tt[0].height,lt.depth);for(let W=0,$=tt.length;W<$;W++)if(G=tt[W],A.format!==Ln)if(bt!==null)if(at){if(U)if(A.layerUpdates.size>0){let k=ku(G.width,G.height,A.format,A.type);for(let K of A.layerUpdates){let mt=G.data.subarray(K*k/G.data.BYTES_PER_ELEMENT,(K+1)*k/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,K,G.width,G.height,1,bt,mt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,G.width,G.height,lt.depth,bt,G.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,It,G.width,G.height,lt.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,G.width,G.height,lt.depth,bt,dt,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,It,G.width,G.height,lt.depth,0,bt,dt,G.data)}else{at&&ht&&e.texStorage2D(i.TEXTURE_2D,rt,It,tt[0].width,tt[0].height);for(let W=0,$=tt.length;W<$;W++)G=tt[W],A.format!==Ln?bt!==null?at?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,G.width,G.height,bt,G.data):e.compressedTexImage2D(i.TEXTURE_2D,W,It,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?U&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,G.width,G.height,bt,dt,G.data):e.texImage2D(i.TEXTURE_2D,W,It,G.width,G.height,0,bt,dt,G.data)}else if(A.isDataArrayTexture)if(at){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,It,lt.width,lt.height,lt.depth),U)if(A.layerUpdates.size>0){let W=ku(lt.width,lt.height,A.format,A.type);for(let $ of A.layerUpdates){let k=lt.data.subarray($*W/lt.data.BYTES_PER_ELEMENT,($+1)*W/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,lt.width,lt.height,1,bt,dt,k)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,bt,dt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,lt.width,lt.height,lt.depth,0,bt,dt,lt.data);else if(A.isData3DTexture)at?(ht&&e.texStorage3D(i.TEXTURE_3D,rt,It,lt.width,lt.height,lt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,bt,dt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,It,lt.width,lt.height,lt.depth,0,bt,dt,lt.data);else if(A.isFramebufferTexture){if(ht)if(at)e.texStorage2D(i.TEXTURE_2D,rt,It,lt.width,lt.height);else{let W=lt.width,$=lt.height;for(let k=0;k<rt;k++)e.texImage2D(i.TEXTURE_2D,k,It,W,$,0,bt,dt,null),W>>=1,$>>=1}}else if(tt.length>0){if(at&&ht){let W=Rt(tt[0]);e.texStorage2D(i.TEXTURE_2D,rt,It,W.width,W.height)}for(let W=0,$=tt.length;W<$;W++)G=tt[W],at?U&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,bt,dt,G):e.texImage2D(i.TEXTURE_2D,W,It,bt,dt,G);A.generateMipmaps=!1}else if(at){if(ht){let W=Rt(lt);e.texStorage2D(i.TEXTURE_2D,rt,It,W.width,W.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,dt,lt)}else e.texImage2D(i.TEXTURE_2D,0,It,bt,dt,lt);g(A)&&m(ot),et.__version=O.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function ft(F,A,Y){if(A.image.length!==6)return;let ot=nt(F,A),X=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Y);let O=n.get(X);if(X.version!==O.__version||ot===!0){e.activeTexture(i.TEXTURE0+Y);let et=ye.getPrimaries(ye.workingColorSpace),st=A.colorSpace===Ni?null:ye.getPrimaries(A.colorSpace),ut=A.colorSpace===Ni||et===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,bt=[];for(let $=0;$<6;$++)!Mt&&!lt?bt[$]=x(A.image[$],!0,s.maxCubemapSize):bt[$]=lt?A.image[$].image:A.image[$],bt[$]=Xt(A,bt[$]);let dt=bt[0],It=r.convert(A.format,A.colorSpace),G=r.convert(A.type),tt=w(A.internalFormat,It,G,A.colorSpace),at=A.isVideoTexture!==!0,ht=O.__version===void 0||ot===!0,U=X.dataReady,rt=P(A,dt);Ft(i.TEXTURE_CUBE_MAP,A);let W;if(Mt){at&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,tt,dt.width,dt.height);for(let $=0;$<6;$++){W=bt[$].mipmaps;for(let k=0;k<W.length;k++){let K=W[k];A.format!==Ln?It!==null?at?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,k,0,0,K.width,K.height,It,K.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,k,tt,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,k,0,0,K.width,K.height,It,G,K.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,k,tt,K.width,K.height,0,It,G,K.data)}}}else{if(W=A.mipmaps,at&&ht){W.length>0&&rt++;let $=Rt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,tt,$.width,$.height)}for(let $=0;$<6;$++)if(lt){at?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,bt[$].width,bt[$].height,It,G,bt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,tt,bt[$].width,bt[$].height,0,It,G,bt[$].data);for(let k=0;k<W.length;k++){let mt=W[k].image[$].image;at?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,k+1,0,0,mt.width,mt.height,It,G,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,k+1,tt,mt.width,mt.height,0,It,G,mt.data)}}else{at?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,It,G,bt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,tt,It,G,bt[$]);for(let k=0;k<W.length;k++){let K=W[k];at?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,k+1,0,0,It,G,K.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,k+1,tt,It,G,K.image[$])}}}g(A)&&m(i.TEXTURE_CUBE_MAP),O.__version=X.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function St(F,A,Y,ot,X,O){let et=r.convert(Y.format,Y.colorSpace),st=r.convert(Y.type),ut=w(Y.internalFormat,et,st,Y.colorSpace),Mt=n.get(A),lt=n.get(Y);if(lt.__renderTarget=A,!Mt.__hasExternalTextures){let bt=Math.max(1,A.width>>O),dt=Math.max(1,A.height>>O);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,O,ut,bt,dt,A.depth,0,et,st,null):e.texImage2D(X,O,ut,bt,dt,0,et,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Et(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,X,lt.__webglTexture,0,pt(A)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,X,lt.__webglTexture,O),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(F,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let ot=A.depthTexture,X=ot&&ot.isDepthTexture?ot.type:null,O=_(A.stencilBuffer,X),et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=pt(A);Et(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,O,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,O,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,O,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,F)}else{let ot=A.textures;for(let X=0;X<ot.length;X++){let O=ot[X],et=r.convert(O.format,O.colorSpace),st=r.convert(O.type),ut=w(O.internalFormat,et,st,O.colorSpace),Mt=pt(A);Y&&Et(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,ut,A.width,A.height):Et(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,ut,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ut,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(A.depthTexture);ot.__renderTarget=A,(!ot.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let X=ot.__webglTexture,O=pt(A);if(A.depthTexture.format===Ws)Et(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(A.depthTexture.format===$s)Et(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Ut(F){let A=n.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ot=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let X=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",X)};ot.addEventListener("dispose",X),A.__depthDisposeCallback=X}A.__boundDepthTexture=ot}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ot(A.__webglFramebuffer,F)}else if(Y){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=i.createRenderbuffer(),yt(A.__webglDepthbuffer[ot],F,!1);else{let X=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=A.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,O)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),yt(A.__webglDepthbuffer,F,!1);else{let ot=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(F,A,Y){let ot=n.get(F);A!==void 0&&St(ot.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ut(F)}function jt(F){let A=F.texture,Y=n.get(F),ot=n.get(A);F.addEventListener("dispose",T);let X=F.textures,O=F.isWebGLCubeRenderTarget===!0,et=X.length>1;if(et||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=A.version,o.memory.textures++),O){Y.__webglFramebuffer=[];for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[st]=[];for(let ut=0;ut<A.mipmaps.length;ut++)Y.__webglFramebuffer[st][ut]=i.createFramebuffer()}else Y.__webglFramebuffer[st]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let st=0;st<A.mipmaps.length;st++)Y.__webglFramebuffer[st]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(et)for(let st=0,ut=X.length;st<ut;st++){let Mt=n.get(X[st]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Et(F)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let st=0;st<X.length;st++){let ut=X[st];Y.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[st]);let Mt=r.convert(ut.format,ut.colorSpace),lt=r.convert(ut.type),bt=w(ut.internalFormat,Mt,lt,ut.colorSpace,F.isXRRenderTarget===!0),dt=pt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,bt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Y.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(Y.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,A);for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)St(Y.__webglFramebuffer[st][ut],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ut);else St(Y.__webglFramebuffer[st],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let st=0,ut=X.length;st<ut;st++){let Mt=X[st],lt=n.get(Mt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Ft(i.TEXTURE_2D,Mt),St(Y.__webglFramebuffer,F,Mt,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),g(Mt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(st=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,ot.__webglTexture),Ft(st,A),A.mipmaps&&A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)St(Y.__webglFramebuffer[ut],F,A,i.COLOR_ATTACHMENT0,st,ut);else St(Y.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,st,0);g(A)&&m(st),e.unbindTexture()}F.depthBuffer&&Ut(F)}function xt(F){let A=F.textures;for(let Y=0,ot=A.length;Y<ot;Y++){let X=A[Y];if(g(X)){let O=v(F),et=n.get(X).__webglTexture;e.bindTexture(O,et),m(O),e.unbindTexture()}}}let vt=[],N=[];function Bt(F){if(F.samples>0){if(Et(F)===!1){let A=F.textures,Y=F.width,ot=F.height,X=i.COLOR_BUFFER_BIT,O=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(F),st=A.length>1;if(st)for(let ut=0;ut<A.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let ut=0;ut<A.length;ut++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[ut]);let Mt=n.get(A[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,Y,ot,0,0,Y,ot,X,i.NEAREST),c===!0&&(vt.length=0,N.length=0,vt.push(i.COLOR_ATTACHMENT0+ut),F.depthBuffer&&F.resolveDepthBuffer===!1&&(vt.push(O),N.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let ut=0;ut<A.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,et.__webglColorRenderbuffer[ut]);let Mt=n.get(A[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function pt(F){return Math.min(s.maxSamples,F.samples)}function Et(F){let A=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(F){let A=o.render.frame;d.get(F)!==A&&(d.set(F,A),F.update())}function Xt(F,A){let Y=F.colorSpace,ot=F.format,X=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==sr&&Y!==Ni&&(ye.getTransfer(Y)===Pe?(ot!==Ln||X!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function Rt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=it,this.setTextureCube=q,this.rebindTextures=Zt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Et}function Nx(i,t){function e(n,s=Ni){let r,o=ye.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Nr)return i.HALF_FLOAT;if(n===od)return i.ALPHA;if(n===ad)return i.RGB;if(n===Ln)return i.RGBA;if(n===cd)return i.LUMINANCE;if(n===ld)return i.LUMINANCE_ALPHA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===hd)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===ud)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===Zl)return i.RGBA_INTEGER;if(n===Io||n===Po||n===Do||n===Fo)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Lc||n===Uc||n===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===zc||n===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===zc)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===Jc||n===$c||n===Qc||n===jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dd||n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yl=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ge=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=d.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&u>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:zx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ml=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,d=null,f=null,u=null,l=null,p=null,x=new vl,g=e.getContextAttributes(),m=null,v=null,w=[],_=[],P=new At,M=null,T=new an;T.viewport=new Ee;let S=new an;S.viewport=new Ee;let b=[T,S],y=new yl,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ft=w[Q];return ft===void 0&&(ft=new vr,w[Q]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Q){let ft=w[Q];return ft===void 0&&(ft=new vr,w[Q]=ft),ft.getGripSpace()},this.getHand=function(Q){let ft=w[Q];return ft===void 0&&(ft=new vr,w[Q]=ft),ft.getHandSpace()};function D(Q){let ft=_.indexOf(Q.inputSource);if(ft===-1)return;let St=w[ft];St!==void 0&&(St.update(Q.inputSource,Q.frame,h||o),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let Q=0;Q<w.length;Q++){let ft=_[Q];ft!==null&&(_[Q]=null,w[Q].disconnect(ft))}E=null,I=null,x.reset(),t.setRenderTarget(m),l=null,u=null,f=null,s=null,v=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return u!==null?u:l},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let ft={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new Wn(l.framebufferWidth,l.framebufferHeight,{format:Ln,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ft=null,St=null,yt=null;g.depth&&(yt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=g.stencil?$s:Ws,St=g.stencil?Js:ds);let Ot={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Wn(u.textureWidth,u.textureHeight,{format:Ln,type:Mi,depthTexture:new Zo(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(Q){for(let ft=0;ft<Q.removed.length;ft++){let St=Q.removed[ft],yt=_.indexOf(St);yt>=0&&(_[yt]=null,w[yt].disconnect(St))}for(let ft=0;ft<Q.added.length;ft++){let St=Q.added[ft],yt=_.indexOf(St);if(yt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=_.length){_.push(St),yt=Ut;break}else if(_[Ut]===null){_[Ut]=St,yt=Ut;break}if(yt===-1)break}let Ot=w[yt];Ot&&Ot.connect(St)}}let B=new C,it=new C;function q(Q,ft,St){B.setFromMatrixPosition(ft.matrixWorld),it.setFromMatrixPosition(St.matrixWorld);let yt=B.distanceTo(it),Ot=ft.projectionMatrix.elements,Ut=St.projectionMatrix.elements,Zt=Ot[14]/(Ot[10]-1),jt=Ot[14]/(Ot[10]+1),xt=(Ot[9]+1)/Ot[5],vt=(Ot[9]-1)/Ot[5],N=(Ot[8]-1)/Ot[0],Bt=(Ut[8]+1)/Ut[0],pt=Zt*N,Et=Zt*Bt,Ct=yt/(-N+Bt),Xt=Ct*-N;if(ft.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Xt),Q.translateZ(Ct),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ot[10]===-1)Q.projectionMatrix.copy(ft.projectionMatrix),Q.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{let Rt=Zt+Ct,F=jt+Ct,A=pt-Xt,Y=Et+(yt-Xt),ot=xt*jt/F*Rt,X=vt*jt/F*Rt;Q.projectionMatrix.makePerspective(A,Y,ot,X,Rt,F),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ct(Q,ft){ft===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ft.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ft=Q.near,St=Q.far;x.texture!==null&&(x.depthNear>0&&(ft=x.depthNear),x.depthFar>0&&(St=x.depthFar)),y.near=S.near=T.near=ft,y.far=S.far=T.far=St,(E!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,I=y.far),T.layers.mask=Q.layers.mask|2,S.layers.mask=Q.layers.mask|4,y.layers.mask=T.layers.mask|S.layers.mask;let yt=Q.parent,Ot=y.cameras;ct(y,yt);for(let Ut=0;Ut<Ot.length;Ut++)ct(Ot[Ut],yt);Ot.length===2?q(y,T,S):y.projectionMatrix.copy(T.projectionMatrix),Z(Q,y,yt)};function Z(Q,ft,St){St===null?Q.matrix.copy(ft.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ft.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ft.projectionMatrix),Q.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Tr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&l===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let _t=null;function Ft(Q,ft){if(d=ft.getViewerPose(h||o),p=ft,d!==null){let St=d.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let yt=!1;St.length!==y.cameras.length&&(y.cameras.length=0,yt=!0);for(let Ut=0;Ut<St.length;Ut++){let Zt=St[Ut],jt=null;if(l!==null)jt=l.getViewport(Zt);else{let vt=f.getViewSubImage(u,Zt);jt=vt.viewport,Ut===0&&(t.setRenderTargetTextures(v,vt.colorTexture,u.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(v))}let xt=b[Ut];xt===void 0&&(xt=new an,xt.layers.enable(Ut),xt.viewport=new Ee,b[Ut]=xt),xt.matrix.fromArray(Zt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Zt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(jt.x,jt.y,jt.width,jt.height),Ut===0&&(y.matrix.copy(xt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),yt===!0&&y.cameras.push(xt)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Ut=f.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,s.renderState)}}for(let St=0;St<w.length;St++){let yt=_[St],Ot=w[St];yt!==null&&Ot!==void 0&&Ot.update(yt,ft,h||o)}_t&&_t(Q,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let nt=new _d;nt.setAnimationLoop(Ft),this.setAnimationLoop=function(Q){_t=Q},this.dispose=function(){}}},os=new Un,kx=new se;function Vx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&l(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,w):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,_=v.envMapRotation;w&&(g.envMap.value=w,os.copy(_),os.x*=-1,os.y*=-1,os.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(os)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let _=w.program;n.uniformBlockBinding(v,_)}function h(v,w){let _=s[v.id];_===void 0&&(p(v),_=d(v),s[v.id]=_,v.addEventListener("dispose",g));let P=w.program;n.updateUBOMapping(v,P);let M=t.render.frame;r[v.id]!==M&&(u(v),r[v.id]=M)}function d(v){let w=f();v.__bindingPointIndex=w;let _=i.createBuffer(),P=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let w=s[v.id],_=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,T=_.length;M<T;M++){let S=Array.isArray(_[M])?_[M]:[_[M]];for(let b=0,y=S.length;b<y;b++){let E=S[b];if(l(E,M,b,P)===!0){let I=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],L=0;for(let z=0;z<D.length;z++){let B=D[z],it=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+L,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,L),L+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(v,w,_,P){let M=v.value,T=w+"_"+_;if(P[T]===void 0)return typeof M=="number"||typeof M=="boolean"?P[T]=M:P[T]=M.clone(),!0;{let S=P[T];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return P[T]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function p(v){let w=v.uniforms,_=0,P=16;for(let T=0,S=w.length;T<S;T++){let b=Array.isArray(w[T])?w[T]:[w[T]];for(let y=0,E=b.length;y<E;y++){let I=b[y],D=Array.isArray(I.value)?I.value:[I.value];for(let L=0,z=D.length;L<z;L++){let B=D[L],it=x(B),q=_%P,ct=q%it.boundary,Z=q+ct;_+=ct,Z!==0&&P-Z<it.storage&&(_+=P-Z),I.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=it.storage}}}let M=_%P;return M>0&&(_+=P-M),v.__size=_,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function g(v){let w=v.target;w.removeEventListener("dispose",g);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var Ko=class{constructor(t={}){let{canvas:e=qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,P=!1,M=0,T=0,S=null,b=-1,y=null,E=new Ee,I=new Ee,D=null,L=new wt(0),z=0,B=e.width,it=e.height,q=1,ct=null,Z=null,_t=new Ee(0,0,B,it),Ft=new Ee(0,0,B,it),nt=!1,Q=new Ar,ft=!1,St=!1,yt=new se,Ot=new se,Ut=new C,Zt=new Ee,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function vt(){return S===null?q:1}let N=n;function Bt(R,V){return e.getContext(R,V)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",K,!1),N===null){let V="webgl2";if(N=Bt(V,R),N===null)throw Bt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let pt,Et,Ct,Xt,Rt,F,A,Y,ot,X,O,et,st,ut,Mt,lt,bt,dt,It,G,tt,at,ht,U;function rt(){pt=new s1(N),pt.init(),at=new Nx(N,pt),Et=new Qg(N,pt,t,at),Ct=new Fx(N,pt),Et.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),Xt=new a1(N),Rt=new vx,F=new Ux(N,pt,Ct,Rt,Et,at,Xt),A=new t1(_),Y=new i1(_),ot=new pm(N),ht=new Jg(N,ot),X=new r1(N,ot,Xt,ht),O=new l1(N,X,ot,Xt),It=new c1(N,Et,F),lt=new jg(Rt),et=new yx(_,A,Y,pt,Et,ht,lt),st=new Vx(_,Rt),ut=new bx,Mt=new Cx(pt),dt=new Kg(_,A,Y,Ct,O,l,c),bt=new Px(_,O,Et),U=new Gx(N,Xt,Et,Ct),G=new $g(N,pt,Xt),tt=new o1(N,pt,Xt),Xt.programs=et.programs,_.capabilities=Et,_.extensions=pt,_.properties=Rt,_.renderLists=ut,_.shadowMap=bt,_.state=Ct,_.info=Xt}rt();let W=new Ml(_,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=pt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=pt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(B,it,!1))},this.getSize=function(R){return R.set(B,it)},this.setSize=function(R,V,j=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,it=V,e.width=Math.floor(R*q),e.height=Math.floor(V*q),j===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(B*q,it*q).floor()},this.setDrawingBufferSize=function(R,V,j){B=R,it=V,q=j,e.width=Math.floor(R*j),e.height=Math.floor(V*j),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(_t)},this.setViewport=function(R,V,j,J){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,V,j,J),Ct.viewport(E.copy(_t).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(Ft)},this.setScissor=function(R,V,j,J){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,V,j,J),Ct.scissor(I.copy(Ft).multiplyScalar(q).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(R){Ct.setScissorTest(nt=R)},this.setOpaqueSort=function(R){ct=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(R=!0,V=!0,j=!0){let J=0;if(R){let H=!1;if(S!==null){let Tt=S.texture.format;H=Tt===Zl||Tt===Yl||Tt===ql}if(H){let Tt=S.texture.type,Nt=Tt===Mi||Tt===ds||Tt===wr||Tt===Js||Tt===Wl||Tt===Xl,Kt=dt.getClearColor(),Wt=dt.getClearAlpha(),Qt=Kt.r,qt=Kt.g,Yt=Kt.b;Nt?(p[0]=Qt,p[1]=qt,p[2]=Yt,p[3]=Wt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=Qt,x[1]=qt,x[2]=Yt,x[3]=Wt,N.clearBufferiv(N.COLOR,0,x))}else J|=N.COLOR_BUFFER_BIT}V&&(J|=N.DEPTH_BUFFER_BIT),j&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",K,!1),ut.dispose(),Mt.dispose(),Rt.dispose(),A.dispose(),Y.dispose(),O.dispose(),ht.dispose(),U.dispose(),et.dispose(),W.dispose(),W.removeEventListener("sessionstart",Oe),W.removeEventListener("sessionend",Ke),gt.stop()};function $(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let R=Xt.autoReset,V=bt.enabled,j=bt.autoUpdate,J=bt.needsUpdate,H=bt.type;rt(),Xt.autoReset=R,bt.enabled=V,bt.autoUpdate=j,bt.needsUpdate=J,bt.type=H}function K(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function mt(R){let V=R.target;V.removeEventListener("dispose",mt),Pt(V)}function Pt(R){Lt(R),Rt.remove(R)}function Lt(R){let V=Rt.get(R).programs;V!==void 0&&(V.forEach(function(j){et.releaseProgram(j)}),R.isShaderMaterial&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,j,J,H,Tt){V===null&&(V=jt);let Nt=H.isMesh&&H.matrixWorld.determinant()<0,Kt=ce(R,V,j,J,H);Ct.setMaterial(J,Nt);let Wt=j.index,Qt=1;if(J.wireframe===!0){if(Wt=X.getWireframeAttribute(j),Wt===void 0)return;Qt=2}let qt=j.drawRange,Yt=j.attributes.position,le=qt.start*Qt,te=(qt.start+qt.count)*Qt;Tt!==null&&(le=Math.max(le,Tt.start*Qt),te=Math.min(te,(Tt.start+Tt.count)*Qt)),Wt!==null?(le=Math.max(le,0),te=Math.min(te,Wt.count)):Yt!=null&&(le=Math.max(le,0),te=Math.min(te,Yt.count));let oe=te-le;if(oe<0||oe===1/0)return;ht.setup(H,J,Kt,j,Wt);let Le,pe=G;if(Wt!==null&&(Le=ot.get(Wt),pe=tt,pe.setIndex(Le)),H.isMesh)J.wireframe===!0?(Ct.setLineWidth(J.wireframeLinewidth*vt()),pe.setMode(N.LINES)):pe.setMode(N.TRIANGLES);else if(H.isLine){let Jt=J.linewidth;Jt===void 0&&(Jt=1),Ct.setLineWidth(Jt*vt()),H.isLineSegments?pe.setMode(N.LINES):H.isLineLoop?pe.setMode(N.LINE_LOOP):pe.setMode(N.LINE_STRIP)}else H.isPoints?pe.setMode(N.POINTS):H.isSprite&&pe.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)pe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Jt=H._multiDrawStarts,on=H._multiDrawCounts,Se=H._multiDrawCount,vn=Wt?ot.get(Wt).bytesPerElement:1,Ue=Rt.get(J).currentProgram.getUniforms();for(let Ie=0;Ie<Se;Ie++)Ue.setValue(N,"_gl_DrawID",Ie),pe.render(Jt[Ie]/vn,on[Ie])}else if(H.isInstancedMesh)pe.renderInstances(le,oe,H.count);else if(j.isInstancedBufferGeometry){let Jt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,on=Math.min(j.instanceCount,Jt);pe.renderInstances(le,oe,on)}else pe.render(le,oe)};function Vt(R,V,j){R.transparent===!0&&R.side===He&&R.forceSinglePass===!1?(R.side=rn,R.needsUpdate=!0,Dt(R,V,j),R.side=ki,R.needsUpdate=!0,Dt(R,V,j),R.side=He):Dt(R,V,j)}this.compile=function(R,V,j=null){j===null&&(j=R),m=Mt.get(j),m.init(V),w.push(m),j.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),R!==j&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let J=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Tt=H.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let Kt=Tt[Nt];Vt(Kt,j,H),J.add(Kt)}else Vt(Tt,j,H),J.add(Tt)}),w.pop(),m=null,J},this.compileAsync=function(R,V,j=null){let J=this.compile(R,V,j);return new Promise(H=>{function Tt(){if(J.forEach(function(Nt){Rt.get(Nt).currentProgram.isReady()&&J.delete(Nt)}),J.size===0){H(R);return}setTimeout(Tt,10)}pt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let $t=null;function ie(R){$t&&$t(R)}function Oe(){gt.stop()}function Ke(){gt.start()}let gt=new _d;gt.setAnimationLoop(ie),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(R){$t=R,W.setAnimationLoop(R),R===null?gt.stop():gt.start()},W.addEventListener("sessionstart",Oe),W.addEventListener("sessionend",Ke),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(V),V=W.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,V,S),m=Mt.get(R,w.length),m.init(V),w.push(m),Ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Q.setFromProjectionMatrix(Ot),St=this.localClippingEnabled,ft=lt.init(this.clippingPlanes,St),g=ut.get(R,v.length),g.init(),v.push(g),W.enabled===!0&&W.isPresenting===!0){let Tt=_.xr.getDepthSensingMesh();Tt!==null&&Gt(Tt,V,-1/0,_.sortObjects)}Gt(R,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ct,Z),xt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,xt&&dt.addToRenderList(g,R),this.info.render.frame++,ft===!0&&lt.beginShadows();let j=m.state.shadowsArray;bt.render(j,R,V),ft===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,H=g.transmissive;if(m.setupLights(),V.isArrayCamera){let Tt=V.cameras;if(H.length>0)for(let Nt=0,Kt=Tt.length;Nt<Kt;Nt++){let Wt=Tt[Nt];de(J,H,R,Wt)}xt&&dt.render(R);for(let Nt=0,Kt=Tt.length;Nt<Kt;Nt++){let Wt=Tt[Nt];zt(g,R,Wt,Wt.viewport)}}else H.length>0&&de(J,H,R,V),xt&&dt.render(R),zt(g,R,V);S!==null&&(F.updateMultisampleRenderTarget(S),F.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(_,R,V),ht.resetDefaultState(),b=-1,y=null,w.pop(),w.length>0?(m=w[w.length-1],ft===!0&&lt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Gt(R,V,j,J){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){J&&Zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ot);let Nt=O.update(R),Kt=R.material;Kt.visible&&g.push(R,Nt,Kt,j,Zt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){let Nt=O.update(R),Kt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Zt.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Zt.copy(Nt.boundingSphere.center)),Zt.applyMatrix4(R.matrixWorld).applyMatrix4(Ot)),Array.isArray(Kt)){let Wt=Nt.groups;for(let Qt=0,qt=Wt.length;Qt<qt;Qt++){let Yt=Wt[Qt],le=Kt[Yt.materialIndex];le&&le.visible&&g.push(R,Nt,le,j,Zt.z,Yt)}}else Kt.visible&&g.push(R,Nt,Kt,j,Zt.z,null)}}let Tt=R.children;for(let Nt=0,Kt=Tt.length;Nt<Kt;Nt++)Gt(Tt[Nt],V,j,J)}function zt(R,V,j,J){let H=R.opaque,Tt=R.transmissive,Nt=R.transparent;m.setupLightsView(j),ft===!0&&lt.setGlobalState(_.clippingPlanes,j),J&&Ct.viewport(E.copy(J)),H.length>0&&be(H,V,j),Tt.length>0&&be(Tt,V,j),Nt.length>0&&be(Nt,V,j),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function de(R,V,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Wn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Nr:Mi,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let Tt=m.state.transmissionRenderTarget[J.id],Nt=J.viewport||E;Tt.setSize(Nt.z,Nt.w);let Kt=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(L),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),xt&&dt.render(j);let Wt=_.toneMapping;_.toneMapping=zi;let Qt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),ft===!0&&lt.setGlobalState(_.clippingPlanes,J),be(R,j,J),F.updateMultisampleRenderTarget(Tt),F.updateRenderTargetMipmap(Tt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Yt=0,le=V.length;Yt<le;Yt++){let te=V[Yt],oe=te.object,Le=te.geometry,pe=te.material,Jt=te.group;if(pe.side===He&&oe.layers.test(J.layers)){let on=pe.side;pe.side=rn,pe.needsUpdate=!0,xe(oe,j,J,Le,pe,Jt),pe.side=on,pe.needsUpdate=!0,qt=!0}}qt===!0&&(F.updateMultisampleRenderTarget(Tt),F.updateRenderTargetMipmap(Tt))}_.setRenderTarget(Kt),_.setClearColor(L,z),Qt!==void 0&&(J.viewport=Qt),_.toneMapping=Wt}function be(R,V,j){let J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,Tt=R.length;H<Tt;H++){let Nt=R[H],Kt=Nt.object,Wt=Nt.geometry,Qt=J===null?Nt.material:J,qt=Nt.group;Kt.layers.test(j.layers)&&xe(Kt,V,j,Wt,Qt,qt)}}function xe(R,V,j,J,H,Tt){R.onBeforeRender(_,V,j,J,H,Tt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(_,V,j,J,R,Tt),H.transparent===!0&&H.side===He&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,_.renderBufferDirect(j,V,J,H,R,Tt),H.side=ki,H.needsUpdate=!0,_.renderBufferDirect(j,V,J,H,R,Tt),H.side=He):_.renderBufferDirect(j,V,J,H,R,Tt),R.onAfterRender(_,V,j,J,H,Tt)}function Dt(R,V,j){V.isScene!==!0&&(V=jt);let J=Rt.get(R),H=m.state.lights,Tt=m.state.shadowsArray,Nt=H.state.version,Kt=et.getParameters(R,H.state,Tt,V,j),Wt=et.getProgramCacheKey(Kt),Qt=J.programs;J.environment=R.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(R.isMeshStandardMaterial?Y:A).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",mt),Qt=new Map,J.programs=Qt);let qt=Qt.get(Wt);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===Nt)return Ht(R,Kt),qt}else Kt.uniforms=et.getUniforms(R),R.onBeforeCompile(Kt,_),qt=et.acquireProgram(Kt,Wt),Qt.set(Wt,qt),J.uniforms=Kt.uniforms;let Yt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Yt.clippingPlanes=lt.uniform),Ht(R,Kt),J.needsLights=yn(R),J.lightsStateVersion=Nt,J.needsLights&&(Yt.ambientLightColor.value=H.state.ambient,Yt.lightProbe.value=H.state.probe,Yt.directionalLights.value=H.state.directional,Yt.directionalLightShadows.value=H.state.directionalShadow,Yt.spotLights.value=H.state.spot,Yt.spotLightShadows.value=H.state.spotShadow,Yt.rectAreaLights.value=H.state.rectArea,Yt.ltc_1.value=H.state.rectAreaLTC1,Yt.ltc_2.value=H.state.rectAreaLTC2,Yt.pointLights.value=H.state.point,Yt.pointLightShadows.value=H.state.pointShadow,Yt.hemisphereLights.value=H.state.hemi,Yt.directionalShadowMap.value=H.state.directionalShadowMap,Yt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Yt.spotShadowMap.value=H.state.spotShadowMap,Yt.spotLightMatrix.value=H.state.spotLightMatrix,Yt.spotLightMap.value=H.state.spotLightMap,Yt.pointShadowMap.value=H.state.pointShadowMap,Yt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function fe(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=qs.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Ht(R,V){let j=Rt.get(R);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function ce(R,V,j,J,H){V.isScene!==!0&&(V=jt),F.resetTextureUnits();let Tt=V.fog,Nt=J.isMeshStandardMaterial?V.environment:null,Kt=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:sr,Wt=(J.isMeshStandardMaterial?Y:A).get(J.envMap||Nt),Qt=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qt=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Yt=!!j.morphAttributes.position,le=!!j.morphAttributes.normal,te=!!j.morphAttributes.color,oe=zi;J.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(oe=_.toneMapping);let Le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pe=Le!==void 0?Le.length:0,Jt=Rt.get(J),on=m.state.lights;if(ft===!0&&(St===!0||R!==y)){let pn=R===y&&J.id===b;lt.setState(J,R,pn)}let Se=!1;J.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==on.state.version||Jt.outputColorSpace!==Kt||H.isBatchedMesh&&Jt.batching===!1||!H.isBatchedMesh&&Jt.batching===!0||H.isBatchedMesh&&Jt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Jt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Jt.instancing===!1||!H.isInstancedMesh&&Jt.instancing===!0||H.isSkinnedMesh&&Jt.skinning===!1||!H.isSkinnedMesh&&Jt.skinning===!0||H.isInstancedMesh&&Jt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Jt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Jt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Jt.instancingMorph===!1&&H.morphTexture!==null||Jt.envMap!==Wt||J.fog===!0&&Jt.fog!==Tt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==lt.numPlanes||Jt.numIntersection!==lt.numIntersection)||Jt.vertexAlphas!==Qt||Jt.vertexTangents!==qt||Jt.morphTargets!==Yt||Jt.morphNormals!==le||Jt.morphColors!==te||Jt.toneMapping!==oe||Jt.morphTargetsCount!==pe)&&(Se=!0):(Se=!0,Jt.__version=J.version);let vn=Jt.currentProgram;Se===!0&&(vn=Dt(J,V,H));let Ue=!1,Ie=!1,en=!1,Ae=vn.getUniforms(),Mn=Jt.uniforms;if(Ct.useProgram(vn.program)&&(Ue=!0,Ie=!0,en=!0),J.id!==b&&(b=J.id,Ie=!0),Ue||y!==R){Ct.buffers.depth.getReversed()?(yt.copy(R.projectionMatrix),Zp(yt),Kp(yt),Ae.setValue(N,"projectionMatrix",yt)):Ae.setValue(N,"projectionMatrix",R.projectionMatrix),Ae.setValue(N,"viewMatrix",R.matrixWorldInverse);let Ci=Ae.map.cameraPosition;Ci!==void 0&&Ci.setValue(N,Ut.setFromMatrixPosition(R.matrixWorld)),Et.logarithmicDepthBuffer&&Ae.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ae.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Ie=!0,en=!0)}if(H.isSkinnedMesh){Ae.setOptional(N,H,"bindMatrix"),Ae.setOptional(N,H,"bindMatrixInverse");let pn=H.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ae.setValue(N,"boneTexture",pn.boneTexture,F))}H.isBatchedMesh&&(Ae.setOptional(N,H,"batchingTexture"),Ae.setValue(N,"batchingTexture",H._matricesTexture,F),Ae.setOptional(N,H,"batchingIdTexture"),Ae.setValue(N,"batchingIdTexture",H._indirectTexture,F),Ae.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&Ae.setValue(N,"batchingColorTexture",H._colorsTexture,F));let Ei=j.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&It.update(H,j,vn),(Ie||Jt.receiveShadow!==H.receiveShadow)&&(Jt.receiveShadow=H.receiveShadow,Ae.setValue(N,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Mn.envMap.value=Wt,Mn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Mn.envMapIntensity.value=V.environmentIntensity),Ie&&(Ae.setValue(N,"toneMappingExposure",_.toneMappingExposure),Jt.needsLights&&qe(Mn,en),Tt&&J.fog===!0&&st.refreshFogUniforms(Mn,Tt),st.refreshMaterialUniforms(Mn,J,q,it,m.state.transmissionRenderTarget[R.id]),qs.upload(N,fe(Jt),Mn,F)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(qs.upload(N,fe(Jt),Mn,F),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ae.setValue(N,"center",H.center),Ae.setValue(N,"modelViewMatrix",H.modelViewMatrix),Ae.setValue(N,"normalMatrix",H.normalMatrix),Ae.setValue(N,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let pn=J.uniformsGroups;for(let Ci=0,Ri=pn.length;Ci<Ri;Ci++){let Bh=pn[Ci];U.update(Bh,vn),U.bind(Bh,vn)}}return vn}function qe(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function yn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,V,j){Rt.get(R.texture).__webglTexture=V,Rt.get(R.depthTexture).__webglTexture=j;let J=Rt.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){let j=Rt.get(R);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,j=0){S=R,M=V,T=j;let J=!0,H=null,Tt=!1,Nt=!1;if(R){let Wt=Rt.get(R);if(Wt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(Wt.__webglFramebuffer===void 0)F.setupRenderTarget(R);else if(Wt.__hasExternalTextures)F.rebindTextures(R,Rt.get(R.texture).__webglTexture,Rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Yt=R.depthTexture;if(Wt.__boundDepthTexture!==Yt){if(Yt!==null&&Rt.has(Yt)&&(R.width!==Yt.image.width||R.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(R)}}let Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Nt=!0);let qt=Rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?H=qt[V][j]:H=qt[V],Tt=!0):R.samples>0&&F.useMultisampledRTT(R)===!1?H=Rt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?H=qt[j]:H=qt,E.copy(R.viewport),I.copy(R.scissor),D=R.scissorTest}else E.copy(_t).multiplyScalar(q).floor(),I.copy(Ft).multiplyScalar(q).floor(),D=nt;if(Ct.bindFramebuffer(N.FRAMEBUFFER,H)&&J&&Ct.drawBuffers(R,H),Ct.viewport(E),Ct.scissor(I),Ct.setScissorTest(D),Tt){let Wt=Rt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Wt.__webglTexture,j)}else if(Nt){let Wt=Rt.get(R.texture),Qt=V||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.__webglTexture,j||0,Qt)}b=-1},this.readRenderTargetPixels=function(R,V,j,J,H,Tt,Nt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Kt=Kt[Nt]),Kt){Ct.bindFramebuffer(N.FRAMEBUFFER,Kt);try{let Wt=R.texture,Qt=Wt.format,qt=Wt.type;if(!Et.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-J&&j>=0&&j<=R.height-H&&N.readPixels(V,j,J,H,at.convert(Qt),at.convert(qt),Tt)}finally{let Wt=S!==null?Rt.get(S).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,V,j,J,H,Tt,Nt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Kt=Kt[Nt]),Kt){let Wt=R.texture,Qt=Wt.format,qt=Wt.type;if(!Et.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-J&&j>=0&&j<=R.height-H){Ct.bindFramebuffer(N.FRAMEBUFFER,Kt);let Yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.bufferData(N.PIXEL_PACK_BUFFER,Tt.byteLength,N.STREAM_READ),N.readPixels(V,j,J,H,at.convert(Qt),at.convert(qt),0);let le=S!==null?Rt.get(S).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,le);let te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Yp(N,te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Tt),N.deleteBuffer(Yt),N.deleteSync(te),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,j=0){R.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);let J=Math.pow(2,-j),H=Math.floor(R.image.width*J),Tt=Math.floor(R.image.height*J),Nt=V!==null?V.x:0,Kt=V!==null?V.y:0;F.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Nt,Kt,H,Tt),Ct.unbindTexture()},this.copyTextureToTexture=function(R,V,j=null,J=null,H=0){R.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],V=arguments[2],H=arguments[3]||0,j=null);let Tt,Nt,Kt,Wt,Qt,qt,Yt,le,te,oe=R.isCompressedTexture?R.mipmaps[H]:R.image;j!==null?(Tt=j.max.x-j.min.x,Nt=j.max.y-j.min.y,Kt=j.isBox3?j.max.z-j.min.z:1,Wt=j.min.x,Qt=j.min.y,qt=j.isBox3?j.min.z:0):(Tt=oe.width,Nt=oe.height,Kt=oe.depth||1,Wt=0,Qt=0,qt=0),J!==null?(Yt=J.x,le=J.y,te=J.z):(Yt=0,le=0,te=0);let Le=at.convert(V.format),pe=at.convert(V.type),Jt;V.isData3DTexture?(F.setTexture3D(V,0),Jt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(F.setTexture2DArray(V,0),Jt=N.TEXTURE_2D_ARRAY):(F.setTexture2D(V,0),Jt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let on=N.getParameter(N.UNPACK_ROW_LENGTH),Se=N.getParameter(N.UNPACK_IMAGE_HEIGHT),vn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ue=N.getParameter(N.UNPACK_SKIP_ROWS),Ie=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,oe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qt);let en=R.isDataArrayTexture||R.isData3DTexture,Ae=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Mn=Rt.get(R),Ei=Rt.get(V),pn=Rt.get(Mn.__renderTarget),Ci=Rt.get(Ei.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Ri=0;Ri<Kt;Ri++)en&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(R).__webglTexture,H,qt+Ri),R.isDepthTexture?(Ae&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(V).__webglTexture,H,te+Ri),N.blitFramebuffer(Wt,Qt,Tt,Nt,Yt,le,Tt,Nt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ae?N.copyTexSubImage3D(Jt,H,Yt,le,te+Ri,Wt,Qt,Tt,Nt):N.copyTexSubImage2D(Jt,H,Yt,le,te+Ri,Wt,Qt,Tt,Nt);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ae?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Jt,H,Yt,le,te,Tt,Nt,Kt,Le,pe,oe.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(Jt,H,Yt,le,te,Tt,Nt,Kt,Le,oe.data):N.texSubImage3D(Jt,H,Yt,le,te,Tt,Nt,Kt,Le,pe,oe):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,Yt,le,Tt,Nt,Le,pe,oe.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,Yt,le,oe.width,oe.height,Le,oe.data):N.texSubImage2D(N.TEXTURE_2D,H,Yt,le,Tt,Nt,Le,pe,oe);N.pixelStorei(N.UNPACK_ROW_LENGTH,on),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ue),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ie),H===0&&V.generateMipmaps&&N.generateMipmap(Jt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(R,V,j=null,J=null,H=0){return R.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,R=arguments[2],V=arguments[3],H=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,j,J,H)},this.initRenderTarget=function(R){Rt.get(R).__webglFramebuffer===void 0&&F.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?F.setTextureCube(R,0):R.isData3DTexture?F.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?F.setTexture2DArray(R,0):F.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){M=0,T=0,S=null,Ct.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var js=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Vu=new C,Gu=new Ee,Hu=new Ee,Hx=new C,Wu=new se,To=new C,pc=new fs,Xu=new se,mc=new ko,tr=class extends De{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(s),t.ray.intersectsSphere(pc)!==!1&&(Xu.copy(s).invert(),mc.copy(t.ray).applyMatrix4(Xu),!(this.boundingBox!==null&&mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ee,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Gu.fromBufferAttribute(s.attributes.skinIndex,t),Hu.fromBufferAttribute(s.attributes.skinWeight,t),Vu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Hu.getComponent(r);if(o!==0){let a=Gu.getComponent(r);Wu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Hx.copy(Vu).applyMatrix4(Wu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Er=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},bl=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,c,h=Rn,d=Rn,f,u){super(null,o,a,c,h,d,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qu=new se,Wx=new se,Jo=class i{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new se;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Wx;qu.multiplyMatrices(a,e[r]),qu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new bl(e,t,t,Ln,ei);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Er),this.bones.push(o),this.boneInverses.push(new se().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var bi=class extends bn{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let d=n[s],u=n[s+1]-d,l=(o-d)/u;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new At:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new se;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(sn(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(sn(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cr=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,l=h-this.aY;c=u*d-l*f+this.aX,h=u*f+l*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends Cr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,d,f){let u=(o-r)/h-(a-r)/(h+d)+(a-o)/d,l=(a-o)/d-(c-o)/(d+f)+(c-a)/f;u*=d,l*=d,s(o,a,u,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ao=new C,gc=new Ql,xc=new Ql,_c=new Ql,Sn=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,d;this.closed||a>0?h=s[(a-1)%r]:(Ao.subVectors(s[0],s[1]).add(s[0]),h=Ao);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),x=Math.pow(f.distanceToSquared(u),l),g=Math.pow(u.distanceToSquared(d),l);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),gc.initNonuniformCatmullRom(h.x,f.x,u.x,d.x,p,x,g),xc.initNonuniformCatmullRom(h.y,f.y,u.y,d.y,p,x,g),_c.initNonuniformCatmullRom(h.z,f.z,u.z,d.z,p,x,g)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(h.x,f.x,u.x,d.x,this.tension),xc.initCatmullRom(h.y,f.y,u.y,d.y,this.tension),_c.initCatmullRom(h.z,f.z,u.z,d.z,this.tension));return n.set(gc.calc(c),xc.calc(c),_c.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Xx(i,t){let e=1-i;return e*e*t}function qx(i,t){return 2*(1-i)*i*t}function Yx(i,t){return i*i*t}function Mr(i,t,e,n){return Xx(i,t)+qx(i,e)+Yx(i,n)}function Zx(i,t){let e=1-i;return e*e*e*t}function Kx(i,t){let e=1-i;return 3*e*e*i*t}function Jx(i,t){return 3*(1-i)*i*i*t}function $x(i,t){return i*i*i*t}function br(i,t,e,n,s){return Zx(i,t)+Kx(i,e)+Jx(i,n)+$x(i,s)}var $o=class extends Nn{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends Nn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends Nn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends Nn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Nn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},er=class extends Nn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y),Mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Yu(a,c.x,h.x,d.x,f.x),Yu(a,c.y,h.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},ea=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:Sn,CubicBezierCurve:$o,CubicBezierCurve3:wl,EllipseCurve:Cr,LineCurve:Qo,LineCurve3:Tl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:er,SplineCurve:ta}),Al=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ea[s.type]().fromJSON(s))}return this}},na=class extends Al{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qo(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jo(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new $o(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new Cr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ii=class i extends Me{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=sn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],d=1/e,f=new C,u=new At,l=new C,p=new C,x=new C,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,x.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,l.x=m*1,l.y=-g,l.z=m*0,p.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),c.push(l.x,l.y,l.z),x.copy(p)}for(let v=0;v<=e;v++){let w=n+v*d*s,_=Math.sin(w),P=Math.cos(w);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*_,f.y=t[M].y,f.z=t[M].x*P,o.push(f.x,f.y,f.z),u.x=v/e,u.y=M/(t.length-1),a.push(u.x,u.y);let T=c[3*M+0]*_,S=c[3*M+1],b=c[3*M+0]*P;h.push(T,S,b)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let _=w+v*t.length,P=_,M=_+t.length,T=_+t.length+1,S=_+1;r.push(P,M,S),r.push(T,S,M)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var si=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new C,d=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let l=n+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cn=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],u=[],l=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(l,2));function v(){let _=new C,P=new C,M=0,T=(e-t)/n;for(let S=0;S<=r;S++){let b=[],y=S/r,E=y*(e-t)+t;for(let I=0;I<=s;I++){let D=I/s,L=D*c+a,z=Math.sin(L),B=Math.cos(L);P.x=E*z,P.y=-y*n+g,P.z=E*B,f.push(P.x,P.y,P.z),_.set(z,T,B).normalize(),u.push(_.x,_.y,_.z),l.push(D,1-y),b.push(p++)}x.push(b)}for(let S=0;S<s;S++)for(let b=0;b<r;b++){let y=x[b][S],E=x[b+1][S],I=x[b+1][S+1],D=x[b][S+1];(t>0||b!==0)&&(d.push(y,E,D),M+=3),(e>0||b!==r-1)&&(d.push(E,I,D),M+=3)}h.addGroup(m,M,0),m+=M}function w(_){let P=p,M=new At,T=new C,S=0,b=_===!0?t:e,y=_===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*y,0),u.push(0,y,0),l.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let L=I/s*c+a,z=Math.cos(L),B=Math.sin(L);T.x=b*B,T.y=g*y,T.z=b*z,f.push(T.x,T.y,T.z),u.push(0,y,0),M.x=z*.5+.5,M.y=B*.5*y+.5,l.push(M.x,M.y),p++}for(let I=0;I<s;I++){let D=P+I,L=E+I;_===!0?d.push(L,L+1,D):d.push(L+1,L,D),S+=3}h.addGroup(m,S,_===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ri=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ia=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),d(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new C,_=new C,P=new C;for(let M=0;M<e.length;M+=3)l(e[M+0],w),l(e[M+1],_),l(e[M+2],P),c(w,_,P,v)}function c(v,w,_,P){let M=P+1,T=[];for(let S=0;S<=M;S++){T[S]=[];let b=v.clone().lerp(_,S/M),y=w.clone().lerp(_,S/M),E=M-S;for(let I=0;I<=E;I++)I===0&&S===M?T[S][I]=b:T[S][I]=b.clone().lerp(y,I/E)}for(let S=0;S<M;S++)for(let b=0;b<2*(M-S)-1;b++){let y=Math.floor(b/2);b%2===0?(u(T[S][y+1]),u(T[S+1][y]),u(T[S][y])):(u(T[S][y+1]),u(T[S+1][y+1]),u(T[S+1][y]))}}function h(v){let w=new C;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(v),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function d(){let v=new C;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let _=g(v)/2/Math.PI+.5,P=m(v)/Math.PI+.5;o.push(_,1-P)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let w=o[v+0],_=o[v+2],P=o[v+4],M=Math.max(w,_,P),T=Math.min(w,_,P);M>.9&&T<.1&&(w<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function l(v,w){let _=v*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function p(){let v=new C,w=new C,_=new C,P=new C,M=new At,T=new At,S=new At;for(let b=0,y=0;b<r.length;b+=9,y+=6){v.set(r[b+0],r[b+1],r[b+2]),w.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),M.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),S.set(o[y+4],o[y+5]),P.copy(v).add(w).add(_).divideScalar(3);let E=g(P);x(M,y+0,v,E),x(T,y+2,w,E),x(S,y+4,_,E)}}function x(v,w,_,P){P<0&&v.x===1&&(o[w]=v.x-1),_.x===0&&_.z===0&&(o[w]=P/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var xn=class extends na{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new na().fromJSON(s))}return this}},Qx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,d,f,u,l;if(n&&(r=i_(i,t,r,e)),i.length>80*e){a=h=i[0],c=d=i[1];for(let p=e;p<s;p+=e)f=i[p],u=i[p+1],f<a&&(a=f),u<c&&(c=u),f>h&&(h=f),u>d&&(d=u);l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Rr(r,o,e,a,c,l,0),o}};function Sd(i,t,e,n,s){let r,o;if(s===p_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Zu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Zu(r,i[r],i[r+1],o);return o&&da(o,o.next)&&(Pr(o),o=o.next),o}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(da(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&c_(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?t_(i,n,s,r):jx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Pr(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=e_(ps(i),t,e),Rr(i,t,e,n,s,r,2)):o===2&&n_(i,t,e,n,s,r):Rr(ps(i),t,e,n,s,r,1);break}}}function jx(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,d=s<r?s<o?s:o:r<o?r:o,f=a<c?a<h?a:h:c<h?c:h,u=s>r?s>o?s:o:r>o?r:o,l=a>c?a>h?a:h:c>h?c:h,p=n.next;for(;p!==t;){if(p.x>=d&&p.x<=u&&p.y>=f&&p.y<=l&&Gs(s,a,r,c,o,h,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function t_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,d=s.y,f=r.y,u=o.y,l=a<c?a<h?a:h:c<h?c:h,p=d<f?d<u?d:u:f<u?f:u,x=a>c?a>h?a:h:c>h?c:h,g=d>f?d>u?d:u:f>u?f:u,m=El(l,p,t,e,n),v=El(x,g,t,e,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=m&&_&&_.z<=v;){if(w.x>=l&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Gs(a,d,c,f,h,u,w.x,w.y)&&Ve(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gs(a,d,c,f,h,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=m;){if(w.x>=l&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Gs(a,d,c,f,h,u,w.x,w.y)&&Ve(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=v;){if(_.x>=l&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gs(a,d,c,f,h,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function e_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!da(s,r)&&wd(s,n,n.next,r)&&Ir(s,r)&&Ir(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Pr(n),Pr(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function n_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&u_(o,a)){let c=Td(o,a);o=ps(o,o.next),c=ps(c,c.next),Rr(o,t,e,n,s,r,0),Rr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function i_(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=Sd(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(h_(h));for(s.sort(s_),r=0;r<s.length;r++)e=r_(s[r],e);return e}function s_(i,t){return i.x-t.x}function r_(i,t){let e=o_(i,t);if(!e)return t;let n=Td(e,i);return ps(n,n.next),ps(e,e.next)}function o_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,d=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gs(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Ir(e,i)&&(f<d||f===d&&(e.x>s.x||e.x===s.x&&a_(s,e)))&&(s=e,d=f)),e=e.next;while(e!==a);return s}function a_(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function c_(i,t,e,n){let s=i;do s.z===0&&(s.z=El(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,l_(s)}function l_(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function El(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function h_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function u_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!d_(i,t)&&(Ir(i,t)&&Ir(t,i)&&f_(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||da(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function da(i,t){return i.x===t.x&&i.y===t.y}function wd(i,t,e,n){let s=Co(Ve(i,t,e)),r=Co(Ve(i,t,n)),o=Co(Ve(e,n,i)),a=Co(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Eo(i,e,t)||r===0&&Eo(i,n,t)||o===0&&Eo(e,i,n)||a===0&&Eo(e,t,n))}function Eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Co(i){return i>0?1:i<0?-1:0}function d_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ir(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function f_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Td(i,t){let e=new Cl(i.i,i.x,i.y),n=new Cl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zu(i,t,e,n){let s=new Cl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function p_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ku(t),Ju(n,t);let o=t.length;e.forEach(Ku);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ju(n,e[c]);let a=Qx.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ju(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ms=class i extends Me{constructor(t=new xn([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:m_,w,_=!1,P,M,T,S;m&&(w=m.getSpacedPoints(d),_=!0,u=!1,P=m.computeFrenetFrames(d,!1),M=new C,T=new C,S=new C),u||(g=0,l=0,p=0,x=0);let b=a.extractPoints(h),y=b.shape,E=b.holes;if(!Oi.isClockWise(y)){y=y.reverse();for(let xt=0,vt=E.length;xt<vt;xt++){let N=E[xt];Oi.isClockWise(N)&&(E[xt]=N.reverse())}}let D=Oi.triangulateShape(y,E),L=y;for(let xt=0,vt=E.length;xt<vt;xt++){let N=E[xt];y=y.concat(N)}function z(xt,vt,N){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(vt,N)}let B=y.length,it=D.length;function q(xt,vt,N){let Bt,pt,Et,Ct=xt.x-vt.x,Xt=xt.y-vt.y,Rt=N.x-xt.x,F=N.y-xt.y,A=Ct*Ct+Xt*Xt,Y=Ct*F-Xt*Rt;if(Math.abs(Y)>Number.EPSILON){let ot=Math.sqrt(A),X=Math.sqrt(Rt*Rt+F*F),O=vt.x-Xt/ot,et=vt.y+Ct/ot,st=N.x-F/X,ut=N.y+Rt/X,Mt=((st-O)*F-(ut-et)*Rt)/(Ct*F-Xt*Rt);Bt=O+Ct*Mt-xt.x,pt=et+Xt*Mt-xt.y;let lt=Bt*Bt+pt*pt;if(lt<=2)return new At(Bt,pt);Et=Math.sqrt(lt/2)}else{let ot=!1;Ct>Number.EPSILON?Rt>Number.EPSILON&&(ot=!0):Ct<-Number.EPSILON?Rt<-Number.EPSILON&&(ot=!0):Math.sign(Xt)===Math.sign(F)&&(ot=!0),ot?(Bt=-Xt,pt=Ct,Et=Math.sqrt(A)):(Bt=Ct,pt=Xt,Et=Math.sqrt(A/2))}return new At(Bt/Et,pt/Et)}let ct=[];for(let xt=0,vt=L.length,N=vt-1,Bt=xt+1;xt<vt;xt++,N++,Bt++)N===vt&&(N=0),Bt===vt&&(Bt=0),ct[xt]=q(L[xt],L[N],L[Bt]);let Z=[],_t,Ft=ct.concat();for(let xt=0,vt=E.length;xt<vt;xt++){let N=E[xt];_t=[];for(let Bt=0,pt=N.length,Et=pt-1,Ct=Bt+1;Bt<pt;Bt++,Et++,Ct++)Et===pt&&(Et=0),Ct===pt&&(Ct=0),_t[Bt]=q(N[Bt],N[Et],N[Ct]);Z.push(_t),Ft=Ft.concat(_t)}for(let xt=0;xt<g;xt++){let vt=xt/g,N=l*Math.cos(vt*Math.PI/2),Bt=p*Math.sin(vt*Math.PI/2)+x;for(let pt=0,Et=L.length;pt<Et;pt++){let Ct=z(L[pt],ct[pt],Bt);yt(Ct.x,Ct.y,-N)}for(let pt=0,Et=E.length;pt<Et;pt++){let Ct=E[pt];_t=Z[pt];for(let Xt=0,Rt=Ct.length;Xt<Rt;Xt++){let F=z(Ct[Xt],_t[Xt],Bt);yt(F.x,F.y,-N)}}}let nt=p+x;for(let xt=0;xt<B;xt++){let vt=u?z(y[xt],Ft[xt],nt):y[xt];_?(T.copy(P.normals[0]).multiplyScalar(vt.x),M.copy(P.binormals[0]).multiplyScalar(vt.y),S.copy(w[0]).add(T).add(M),yt(S.x,S.y,S.z)):yt(vt.x,vt.y,0)}for(let xt=1;xt<=d;xt++)for(let vt=0;vt<B;vt++){let N=u?z(y[vt],Ft[vt],nt):y[vt];_?(T.copy(P.normals[xt]).multiplyScalar(N.x),M.copy(P.binormals[xt]).multiplyScalar(N.y),S.copy(w[xt]).add(T).add(M),yt(S.x,S.y,S.z)):yt(N.x,N.y,f/d*xt)}for(let xt=g-1;xt>=0;xt--){let vt=xt/g,N=l*Math.cos(vt*Math.PI/2),Bt=p*Math.sin(vt*Math.PI/2)+x;for(let pt=0,Et=L.length;pt<Et;pt++){let Ct=z(L[pt],ct[pt],Bt);yt(Ct.x,Ct.y,f+N)}for(let pt=0,Et=E.length;pt<Et;pt++){let Ct=E[pt];_t=Z[pt];for(let Xt=0,Rt=Ct.length;Xt<Rt;Xt++){let F=z(Ct[Xt],_t[Xt],Bt);_?yt(F.x,F.y+w[d-1].y,w[d-1].x+N):yt(F.x,F.y,f+N)}}}Q(),ft();function Q(){let xt=s.length/3;if(u){let vt=0,N=B*vt;for(let Bt=0;Bt<it;Bt++){let pt=D[Bt];Ot(pt[2]+N,pt[1]+N,pt[0]+N)}vt=d+g*2,N=B*vt;for(let Bt=0;Bt<it;Bt++){let pt=D[Bt];Ot(pt[0]+N,pt[1]+N,pt[2]+N)}}else{for(let vt=0;vt<it;vt++){let N=D[vt];Ot(N[2],N[1],N[0])}for(let vt=0;vt<it;vt++){let N=D[vt];Ot(N[0]+B*d,N[1]+B*d,N[2]+B*d)}}n.addGroup(xt,s.length/3-xt,0)}function ft(){let xt=s.length/3,vt=0;St(L,vt),vt+=L.length;for(let N=0,Bt=E.length;N<Bt;N++){let pt=E[N];St(pt,vt),vt+=pt.length}n.addGroup(xt,s.length/3-xt,1)}function St(xt,vt){let N=xt.length;for(;--N>=0;){let Bt=N,pt=N-1;pt<0&&(pt=xt.length-1);for(let Et=0,Ct=d+g*2;Et<Ct;Et++){let Xt=B*Et,Rt=B*(Et+1),F=vt+Bt+Xt,A=vt+pt+Xt,Y=vt+pt+Rt,ot=vt+Bt+Rt;Ut(F,A,Y,ot)}}}function yt(xt,vt,N){c.push(xt),c.push(vt),c.push(N)}function Ot(xt,vt,N){Zt(xt),Zt(vt),Zt(N);let Bt=s.length/3,pt=v.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);jt(pt[0]),jt(pt[1]),jt(pt[2])}function Ut(xt,vt,N,Bt){Zt(xt),Zt(vt),Zt(Bt),Zt(vt),Zt(N),Zt(Bt);let pt=s.length/3,Et=v.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);jt(Et[0]),jt(Et[1]),jt(Et[3]),jt(Et[1]),jt(Et[2]),jt(Et[3])}function Zt(xt){s.push(c[xt*3+0]),s.push(c[xt*3+1]),s.push(c[xt*3+2])}function jt(xt){r.push(xt.x),r.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return g_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ea[s.type]().fromJSON(s)),new i(n,t.options)}},m_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new At(r,o),new At(a,c),new At(h,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],d=t[n*3+1],f=t[n*3+2],u=t[s*3],l=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-h)?[new At(o,1-c),new At(h,1-f),new At(u,1-p),new At(x,1-m)]:[new At(a,1-c),new At(d,1-f),new At(l,1-p),new At(g,1-m)]}};function g_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Dr=class i extends ia{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sa=class i extends ia{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var nr=class i extends Me{constructor(t=new xn([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function h(d){let f=s.length/3,u=d.extractPoints(e),l=u.shape,p=u.holes;Oi.isClockWise(l)===!1&&(l=l.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Oi.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Oi.triangulateShape(l,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];l=l.concat(v)}for(let g=0,m=l.length;g<m;g++){let v=l[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],w=v[0]+f,_=v[1]+f,P=v[2]+f;n.push(w,_,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return x_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function x_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ge=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,d=[],f=new C,u=new C,l=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],w=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let M=P/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+w*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(M+_,1-w),v.push(h++)}d.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let w=d[m][v+1],_=d[m][v],P=d[m+1][v],M=d[m+1][v+1];(m!==0||o>0)&&l.push(w,_,M),(m!==n-1||c<Math.PI)&&l.push(_,P,M)}this.setIndex(l),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bn=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],d=new C,f=new C,u=new C;for(let l=0;l<=n;l++)for(let p=0;p<=s;p++){let x=p/s*r,g=l/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(p/s),h.push(l/n)}for(let l=1;l<=n;l++)for(let p=1;p<=s;p++){let x=(s+1)*l+p-1,g=(s+1)*(l-1)+p-1,m=(s+1)*(l-1)+p,v=(s+1)*l+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var oi=class i extends Me{constructor(t=new er(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,h=new At,d=new C,f=[],u=[],l=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(l,2));function x(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),v(),m()}function g(w){d=t.getPointAt(w/e,d);let _=o.normals[w],P=o.binormals[w];for(let M=0;M<=s;M++){let T=M/s*Math.PI*2,S=Math.sin(T),b=-Math.cos(T);c.x=b*_.x+S*P.x,c.y=b*_.y+S*P.y,c.z=b*_.z+S*P.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=d.x+n*c.x,a.y=d.y+n*c.y,a.z=d.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let _=1;_<=s;_++){let P=(s+1)*(w-1)+(_-1),M=(s+1)*w+(_-1),T=(s+1)*w+_,S=(s+1)*(w-1)+_;p.push(P,M,S),p.push(M,T,S)}}function v(){for(let w=0;w<=e;w++)for(let _=0;_<=s;_++)h.x=w/e,h.y=_/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wi=class extends Hi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fr=class extends Hi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new wt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function Ro(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function __(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rl=class extends ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,a=2*e-n;break;case qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xh:o=t,c=2*n-e;break;case qh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,l=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-l)*g+(1.5+l)*x+.5*p,_=l*g-l*x;for(let P=0;P!==a;++P)r[P]=m*o[d+P]+v*o[h+P]+w*o[c+P]+_*o[f+P];return r}},Il=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=(n-e)/(s-e),f=1-d;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[c+u]*d;return r}},Pl=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&__(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],d=t[a+1];if(h!==d&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,l=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let l=0;l!==n;++l)e[u+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=rl;var gs=class extends qn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Uo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends qn{};Dl.prototype.ValueTypeName="color";var Fl=class extends qn{};Fl.prototype.ValueTypeName="number";var Ll=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let d=h+a;h!==d;h+=4)ve.slerpFlat(r,0,o,h-a,o,h,c);return r}},ra=class extends qn{InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends qn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Uo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends qn{};Ul.prototype.ValueTypeName="vector";var Nl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return h.push(d,f),this},this.removeHandler=function(d){let f=h.indexOf(d);return f!==-1&&h.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=h.length;f<u;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(d))return p}return null}}},y_=new Nl,Bl=class{constructor(t){this.manager=t!==void 0?t:y_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oa=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yc=new se,$u=new C,Qu=new C,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$u.setFromMatrixPosition(t.matrixWorld),e.position.copy($u),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ju=new se,mr=new C,vc=new C,zl=class extends aa{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(mr),vc.copy(n.position),vc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vc),n.updateMatrixWorld(),s.makeTranslation(-mr.x,-mr.y,-mr.z),ju.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ju)}},ca=class extends Lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ol=class extends aa{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Ol}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jl="\\[\\]\\.:\\/",v_=new RegExp("["+jl+"]","g"),th="[^"+jl+"]",M_="[^"+jl.replace("\\.","")+"]",b_=/((?:WC+[\/:])*)/.source.replace("WC",th),S_=/(WCOD+)?/.source.replace("WCOD",M_),w_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),T_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),A_=new RegExp("^"+b_+S_+w_+T_+"$"),E_=["material","materials","bones","map"],kl=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v_,"")}static parseTrackName(t){let e=A_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=kl;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qi=Math.PI/180,Ne=(i,t,e)=>Math.min(e,Math.max(t,i)),ai=i=>Math.min(1,Math.max(0,i)),me=(i,t,e)=>i+(t-i)*e,Br=i=>i*i*(3-2*i),Yi=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},Yn=(i,t)=>1-Math.exp(-i*t);function _s(i,t,e,n=1,s=128){let r=document.createElement("canvas");r.width=Math.max(2,Math.round(i*s)),r.height=Math.max(2,Math.round(t*s));let o=r.getContext("2d");o.scale(s,s),e(o,i,t);let a=new bi(r);return a.colorSpace=Ye,a.wrapS=a.wrapT=Sr,a.anisotropy=n,a.userData.size=[i,t],a}function fa(i,t){if(!i)return null;let e=new Image;return e.onload=()=>{try{t(e)}catch{}},e.onerror=()=>{},e.decoding="async",e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),e}var ue=(i,t=.9,e)=>new Wi(Object.assign({color:i,roughness:t},e));function we(i,t,e,n=0,s=0,r=0,o=!0){let a=new De(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var tn=(i,t,e,n,s,r,o,a,c)=>we(i,new Xn(e,n,s),t,r,o,a,c);function Si(i,t){i&&(i.traverse(e=>{e.geometry&&e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:e.material?[e.material]:[])n.map&&!(t&&t.has(n.map))&&n.map.dispose(),n.dispose()}),i.removeFromParent())}function eh(i,t=6){let e=/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(i||"");if(!e)return null;let n=parseFloat(e[3]),s=parseFloat(e[4]);if(!(n>0&&s>0))return null;let r=i.replace(/<svg\b/,o=>o+` width="${Math.round(n*t)}" height="${Math.round(s*t)}"`);return r.indexOf("xmlns=")<0&&(r=r.replace(/<svg\b/,o=>o+' xmlns="http://www.w3.org/2000/svg"')),[r,n,s]}function Ad(i,t,e,n){let s=eh(i);if(!s)return null;let r=t*s[1]/s[2],o=new Wi({color:"#ffffff",roughness:1,alphaTest:.5,side:He}),a=new De(new ni(r,t),o);return a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,fa(s[0],c=>{if(!a.parent)return;let h=document.createElement("canvas");h.width=Math.round(s[1]*6),h.height=Math.round(s[2]*6),h.getContext("2d").drawImage(c,0,0,h.width,h.height);let d=new bi(h);d.colorSpace=Ye,d.anisotropy=e,o.map=d,o.needsUpdate=!0,a.visible=!0,n()}),a.userData.w=r,a}var Pd=(i,t=.45)=>{let e=new xn;for(let n=0;n<10;n++){let s=n*Math.PI/5+Math.PI/2,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},Dd=[[0,-17],[3.2,-9.6],[9.6,-13],[7.8,-5.4],[15.4,-4.8],[10,.4],[14.6,4.8],[6.6,4.6],[5.8,13],[0,7.6],[-5.8,13],[-6.6,4.6],[-14.6,4.8],[-10,.4],[-15.4,-4.8],[-7.8,-5.4],[-9.6,-13],[-3.2,-9.6]];function C_(i){if(i==="ball")return new Ge(.075,14,10).translate(0,-.085,0);let t=new xn;if(i==="flag")t.moveTo(-.1,0),t.lineTo(.1,0),t.lineTo(0,-.2),t.closePath();else if(i==="heart")t.moveTo(0,-.2),t.bezierCurveTo(-.15,-.11,-.16,-.03,-.12,0),t.bezierCurveTo(-.08,.03,-.02,.02,0,-.03),t.bezierCurveTo(.02,.02,.08,.03,.12,0),t.bezierCurveTo(.16,-.03,.15,-.11,0,-.2);else{if(i==="star")return new nr(Pd(.1)).translate(0,-.1,0);if(i==="flower")return new si(.085,20).translate(0,-.09,0);if(i==="leaf")Dd.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*.0075,-n*.0075-.13)),t.closePath();else return null}return new nr(t)}var R_=1.134/80,I_={tsuyu:.42/80,summer:.42/40};function $e(){let i=[],t=[],e=[],n=new wt,s=new se,r=new se,o=new ae,a=new C,c=new ve,h=new Un(0,0,0,"YXZ"),d=new C,f=new C,u=new se,l=[],p=m=>{m&&m.isQuaternion?c.copy(m):(h.set(m?m[0]:0,m?m[1]:0,m?m[2]:0),c.setFromEuler(h))},x=m=>{Array.isArray(m)?d.set(m[0],m[1],m[2]):d.setScalar(m??1)},g={add(m,v,w=0,_=0,P=0,M,T){let S=m.index?m.toNonIndexed():m;p(M),x(T),s.compose(f.set(w,_,P),c,d).premultiply(u),o.getNormalMatrix(s);let b=S.attributes.position,y=S.attributes.normal,E=typeof v=="function";E||n.set(v);for(let I=0;I<b.count;I++)a.fromBufferAttribute(b,I),E&&v(a,n),a.applyMatrix4(s),i.push(a.x,a.y,a.z),a.fromBufferAttribute(y,I).applyMatrix3(o).normalize(),t.push(a.x,a.y,a.z),e.push(n.r,n.g,n.b);return S!==m&&S.dispose(),m.dispose(),g},group(m,v,w,_,P,M){return l.push(u.clone()),p(_),x(P),u.multiply(r.compose(f.set(m,v,w),c,d)),M(),u.copy(l.pop()),g},count:()=>i.length/9,mesh(m=.85,v,w=!0){let _=new Me;_.setAttribute("position",new ee(i,3)),_.setAttribute("normal",new ee(t,3)),_.setAttribute("color",new ee(e,3));let P=new De(_,ue("#ffffff",m,Object.assign({vertexColors:!0},v)));return P.castShadow=w,P.receiveShadow=!0,P}};return g}var _e=(i=1,t=14,e=10)=>new Ge(i,t,e),_n=(i,t,e,n=16,s=!1)=>new cn(i,t,e,n,1,s),dn=(i,t,e)=>new Xn(i,t,e),ys=i=>new C(i[0],i[1],i[2]||0),P_=(i,t,e=14,n=6)=>new oi(new Sn(i.map(ys)),e,t,n,!1);function zn(i,t,e,n,s,r){i.add(P_(t,e,s,r),n);let o=t[0],a=t[t.length-1];i.add(_e(e,8,6),n,o[0],o[1],o[2]||0),i.add(_e(e,8,6),n,a[0],a[1],a[2]||0)}function zr(i,t,e,n,s){let r=[[-i/2,s,-t/2],[i/2,s,-t/2],[i/2,s,t/2],[-i/2,s,t/2]],o=[[-e/2,0,-n/2],[e/2,0,-n/2],[e/2,0,n/2],[-e/2,0,n/2]],a=[[r[3],r[2],r[1],r[0]],[o[0],o[1],o[2],o[3]],[o[3],o[2],r[2],r[3]],[o[1],o[0],r[0],r[1]],[o[2],o[1],r[1],r[2]],[o[0],o[3],r[3],r[0]]],c=[];for(let[d,f,u,l]of a)c.push(...d,...f,...u,...d,...u,...l);let h=new Me;return h.setAttribute("position",new ee(c,3)),h.computeVertexNormals(),h}function Fd(i,t){let e=new xn;return i.forEach(([n,s],r)=>e[r?"lineTo":"moveTo"](n,s)),e.closePath(),new ms(e,{depth:t,bevelEnabled:!1,curveSegments:6}).translate(0,0,-t/2)}function Zn(i,t,e,n,s,r=0,o=!1){let a=e*Math.sqrt(Math.max(0,1-(n/i)**2-(s/t)**2));o&&(a=-a);let c=n/(i*i),h=s/(t*t),d=a/(e*e),f=Math.hypot(c,h,d)||1;return{x:n+c/f*r,y:s+h/f*r,z:a+d/f*r,rx:-Math.asin(h/f),ry:Math.atan2(c,d)}}function Ed(i,t,e,n,s,r,o,a=0,c=[0,0,0]){let h=s.map(([d,f])=>{let u=Zn(t,e,n,d,f,a);return[u.x+c[0],u.y+c[1],u.z+c[2]]});zn(i,h,r,o,Math.max(8,s.length*3),5)}var kr=(i,t,e,n=8)=>Array.from({length:n+1},(s,r)=>{let o=r/n,a=1-o;return[a*a*i[0]+2*a*o*t[0]+o*o*e[0],a*a*i[1]+2*a*o*t[1]+o*o*e[1]]}),D_=new C(0,1,0),F_=new C(1,0,0),Cd=(i,t,e=D_)=>new ve().setFromUnitVectors(e,ys(t).sub(ys(i)).normalize()),Rd=(i,t,e,n)=>i.set(t).lerp(L_.set(e),n),L_=new wt,Id=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Or=(i,t=.7)=>Fd(Dd.map(([e,n])=>[e*i,-n*i]),t),nh={halloween(){let i=$e(),t=22,e=16,n=20,s=16,r=(c,h)=>1+.06*Math.cos(c*8)*h,o=new Ge(1,32,16,-Math.PI/2);{let c=o.attributes.position;for(let h=0;h<c.count;h++){let d=c.getX(h),f=c.getY(h),u=c.getZ(h),l=Math.sqrt(Math.max(0,1-f*f)),p=r(Math.atan2(u,d),l);c.setXYZ(h,d*p,f*(.9+.1*l),u*p)}o.computeVertexNormals()}i.add(o,(c,h)=>{let d=Math.sqrt(Math.max(0,1-c.y*c.y));Rd(h,"#F0A04B","#C97A30",Id(.55,1,(1-Math.cos(Math.atan2(c.z,c.x)*8))/2)*d*.9)},0,s,0,null,[t,e,n]);let a=(c,h,d=0)=>{let f=Zn(t,e,n,c,h,d),u=c/t,l=h/e,p=Math.sqrt(Math.max(0,1-u*u-l*l)),x=r(Math.atan2(p,u),Math.sqrt(Math.max(0,1-l*l)));return f.x*=x,f.z*=x,f.y+=s,f};for(let c of[-1,1]){let h=a(c*8.33,1,.2);i.add(Fd([[c*1.67,3],[-c*3.33,-1],[c*1.67,-2]],1.4),"#5A3A24",h.x,h.y,h.z,[h.rx,h.ry,0])}{let c=kr([-9,-7],[0,-13],[9,-7],10).map(([h,d])=>{let f=a(h,d,.3);return[f.x,f.y,f.z]});zn(i,c,1.2,"#5A3A24",24,5)}return zn(i,[[0,s+14.6,0],[.6,s+19,0],[3,s+22.5,0],[7,s+24.5,0]],1.7,"#5C8A3A",12,7),i.add(_e(7,16,12),"#9F8BD6",26,7,8),i.add(_e(6,16,12),"#F7A9C4",-26,6,6),{g:i.mesh(.8),r:.42}},newyear(){let i=$e();return i.add(zr(48,46,60,56,12),"#C9A97A"),i.add(_e(1,24,14),"#FFFFFF",0,21,0,null,[26,10,22]),i.add(_e(1,24,14),"#FFFFFF",0,37,0,null,[19,8,16]),i.add(_e(8,18,12),"#F5A43A",0,51.5,0,null,[1,.92,1]),i.add(_n(.9,.9,2.6,8),"#5C8A3A",0,59.4,0),i.add(_e(1,10,8),"#5C8A3A",4.6,60.2,0,[0,0,.45],[5,1.1,2.6]),{g:i.mesh(.85),r:.46}},valentine(){let i=$e(),t="#FFFFFF";i.add(dn(48,32,42),"#F497B0",0,16,0),i.add(dn(56,12,50),"#F7A9C4",0,36,0),i.add(dn(5,30.6,43),t,0,15.3,0),i.add(dn(48.8,30.6,5),t,0,15.3,0),i.add(dn(5.4,12.8,50.8),t,0,36,0),i.add(dn(56.8,12.8,5.4),t,0,36,0);for(let e of[-1,1])i.add(_e(1,14,10),t,e*7.8,47.4,0,[0,0,e*.42],[7.6,4.6,4]);return i.add(_e(2.9,12,8),t,0,44.8,0),{g:i.mesh(.8),r:.44}},sakura(){let i=$e(),t="#8B5A3C";i.add(_n(10,7,28,20),"#7EC4E8",0,14,0),i.add(new Bn(10,1.1,8,20),"#7EC4E8",0,28,0,[Math.PI/2,0,0]);let e=[[-26,70,6],[28,68,-4],[2,74,-2],[-8,62,20],[10,60,-20]],n=[[-12,48,3],[12,46,-2],[2,50,-1],[-5,46,9],[6,45,-9]];return e.forEach((r,o)=>zn(i,[[0,24,0],n[o],r],1.3,t,12,6)),[[-26,70,6],[-16,62,5],[28,68,-4],[16,58,-3],[2,74,-2],[-6,52,2],[10,46,0],[-8,62,20],[-4,50,12],[10,60,-20],[6,49,-11],[-20,52,-6],[20,50,8]].forEach(([r,o,a],c)=>{let h=Math.hypot(r,a),d=h<5?c*1.9:Math.atan2(r,a),f=h<5?-1.2:-.45;i.group(r,o,a,[f,d,c*.7],1,()=>{for(let u=0;u<5;u++){let l=u*Math.PI*2/5+Math.PI/2;i.add(_e(3.3,8,6),"#F9C6D3",Math.cos(l)*3.5,Math.sin(l)*3.5,0,null,[1,1,.5])}i.add(_e(1.9,8,6),"#E8869E",0,0,.9,null,[1,1,.8])})}),{g:i.mesh(.85),r:.34}},kodomo(){let i=new ge,t=$e(),e=-30;t.add(_n(1.7,1.9,92,10),"#8B5A3C",e,46,0),t.add(_e(4,14,10),"#F5C843",e,93,0),t.add(_n(5,6.6,3,14),"#8B5A3C",e,1.5,0),i.add(t.mesh(.85));let n=[[76,50,"#2E2A33"],[52,44,"#E8505A"],[28,36,"#5B8FD9"]].map(([s,r,o])=>{let a=$e(),c=[[5.4,0],[7.4,2.5],[8,r*.32],[6.8,r*.7],[4.4,r],[6.9,r+8]].map(([d,f])=>new At(d,f));a.group(0,0,0,null,[1,1,.62],()=>{a.add(new ii(c,18),o,0,0,0,[0,0,-Math.PI/2]),a.add(new Bn(5.4,.9,6,18),"#FFFFFF",0,0,0,[0,Math.PI/2,0])});for(let d of[-1,1])a.add(_e(2.7,10,8),"#FFFFFF",8,1.6,d*4.9,null,[1,1,.35]),a.add(_e(1.3,8,6),"#2E2A33",8.3,1.6,d*5.6,null,[1,1,.4]);let h=a.mesh(.85,{side:He});return h.position.set(e+2,s,0),i.add(h),h});return{g:i,r:.45,tick(s){n.forEach((r,o)=>{r.rotation.y=Math.sin(s*1.5+o*1.3)*.15,r.rotation.z=Math.sin(s*1.1+o*.9)*.05-.05})}}},tanabata(){let i=$e(),t="#7CC26A",e=o=>-6*(o/92)**1.6;zn(i,[1.7,30,62,92].map(o=>[e(o),o,0]),1.7,"#5C8A3A",16,7);let n=(o,a)=>{let c=[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],h=ys(a).sub(ys(o)).length();i.add(_e(1,10,6),t,c[0],c[1],c[2],Cd(o,a,F_),[h/2,2.1,2.1])},s=["#F0728E","#F5C843","#7EC4E8","#B8A6EC","#7CC26A","#F0A04B"];[[22,26,6],[52,22,-5],[18,48,-7],[58,46,7],[26,70,3],[56,70,-4]].forEach(([o,a,c],h)=>{let d=o-40,f=98-a,u=d<0?-1:1;n([e(f-2),f-2,0],[d,f,c]),i.add(dn(6,14,.7),s[h],d-u*1,f-9.5,c,[0,h*.9-1.6,0]),i.add(_n(.3,.3,3,5),"#B9A79A",d-u*1,f-1.5,c)}),[[5,84,12],[-9,60,-14],[7,40,13],[-5,30,-12],[-11,87,-7],[3,91,3]].forEach(([o,a,c])=>n([e(a-3),a-3,0],[o+e(a),a,c]));let r=i.mesh(.85);return{g:r,r:.3,tick(o){r.rotation.z=Math.sin(o*.9)*.02,r.rotation.x=Math.sin(o*.7+1)*.012}}},summer(){let i=$e(),t=32,e=.5;i.add(new Ge(t,22,22,-e,e*2,0,Math.PI),(s,r)=>Rd(r,"#3E8A45","#2C6A36",Id(.2,.8,Math.abs(Math.sin(Math.atan2(s.z,-s.x)*9+Math.sin(s.y*.55)*.5)))),0,t,0,[0,0,Math.PI/2]);let n=(s,r)=>{let o=new xn;return o.moveTo(-s,0),o.absarc(0,0,s,Math.PI,Math.PI*2,!1),r>0&&(o.lineTo(r,0),o.absarc(0,0,r,Math.PI*2,Math.PI,!0)),o.closePath(),new nr(o,18)};for(let s of[1,-1]){let r=new C(0,Math.sin(e),s*Math.cos(e)),o=new C(0,Math.cos(e),-s*Math.sin(e)),a=new C().crossVectors(o,r),c=new ve().setFromRotationMatrix(new se().makeBasis(a,o,r));i.group(0,t,0,c,1,()=>{i.add(n(t,t-1.4),"#3E8A45"),i.add(n(t-1.4,t-3.2),"#F2EFC9"),i.add(n(t-3.2,0),"#E8505A"),[[-14,8],[0,12],[14,8]].forEach(([h,d])=>i.add(_e(1,8,6),"#2E2A33",h,-d,.2,null,[1.6,2.6,.8]))})}return{g:i.mesh(.75),r:.4}},tsukimi(){let i=$e(),t="#B9A06A",e="#E7D9B0",n=-13;i.add(_n(5.2,6.4,14,16),"#C9A97A",n,7,0);let s=[[[n,12,0],[n-1.5,30,0],[n-3,48,0]],[[n,12,0],[n-5,45,3],[n-17,66,5]],[[n+1,12,0],[n+7,45,-3],[n+25,62,-4]],[[n,12,1],[n+1,44,8],[n+5,60,18]],[[n,12,-1],[n-3,42,-8],[n-3,58,-16]]],r=[[[n-3,48,0],[n+1,64,0]],[[n-17,66,5],[n-15,52,6]],[[n+25,62,-4],[n+37,61,-5]],[[n+5,60,18],[n+8,47,23]],[[n-3,58,-16],[n-2,45,-21]]];s.forEach(a=>zn(i,a,1.1,t,12,5)),r.forEach(([a,c])=>{let h=ys(c).sub(ys(a)).length();i.add(_e(1,10,8),e,(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2,Cd(a,c),[2.9,h/2+1.5,2.9])});let o=19;return i.add(zr(22,22,30,30,8),"#C9A97A",o,0,0),[[-6.4,3.7],[6.4,3.7],[0,-7.4]].forEach(([a,c])=>i.add(_e(6,14,10),"#FFFFFF",o+a,13.6,c)),i.add(_e(6,14,10),"#FFFFFF",o,23,0),{g:i.mesh(.85),r:.44}},momiji(){let i=new ge,t=$e(),e=32,n=22,s=26;t.add(new Ge(1,24,10,0,Math.PI*2,0,Math.PI/2),"#E7A05A",0,0,0,null,[e,n,s]);let r=[[20,56,"#E8505A",-20],[34,50,"#F5C843",10],[48,52,"#D9772E",-8],[60,58,"#E8505A",24],[28,62,"#F0A04B",0],[52,63,"#F5C843",-30]],o=f=>s*Math.sqrt(Math.max(0,1-(f/e)**2)),a=-Math.PI/2+.16,c=2.4,h=(f,u,l,p,x)=>{let g=p*Math.PI/180;if(u<7){t.add(Or(.42),l,f,c,x?-o(f)-1.5:o(f)+3,[a,x?Math.PI:0,x?g:-g]);return}let m=Zn(e,n,s,f,u,.5,x);t.add(Or(.42),l,m.x,m.y,m.z,[m.rx,m.ry,x?g:-g])};r.forEach(([f,u,l,p],x)=>{h(f-40,66-u,l,p,!1),h(40-f+(x%2?3:-3),66-u+x%3*2-1,r[(x+2)%6][2],p,!0)});{let f=Zn(e,n,s,-2,21.4,.5);t.add(Or(.4),"#F5C843",f.x,f.y,f.z,[f.rx,f.ry,2.2])}t.add(Or(.4),"#F0A04B",-e-2.5,c,5,[a,-Math.PI/2,.5]),t.add(Or(.4),"#D9772E",e+3,c,-4,[a,Math.PI/2,-.4]),t.group(6,27.5,3,[0,.25,.24],1,()=>{t.add(_e(1,18,12),"#9B5C9E",0,0,0,null,[15.5,6.8,6.8]),t.add(_e(1,14,10),"#F7D774",12.6,.2,0,null,[3.4,5,5])}),i.add(t.mesh(.85));let d=$e();return zn(d,[[4,40,3],[1.5,45.5,3],[4,51,3]],1,"#BDB5C8",10,5),zn(d,[[12,42,3],[9.5,47.5,3],[12,53,3]],1,"#BDB5C8",10,5),i.add(d.mesh(1,{transparent:!0,opacity:.7,depthWrite:!1},!1)),{g:i,r:.46}},toshikoshi(){let i=$e(),t=n=>34-6*n/26,e=n=>28-5*n/26;i.add(zr(56,46,68,56,26),"#E8505A");for(let n of[6,16]){for(let s=-t(n)+5;s<t(n)-3;s+=8)for(let r of[-1,1])i.add(dn(4,1.3,.7),"#F7C1C6",s+2,n,r*(e(n)+.12));for(let s=-e(n)+5;s<e(n)-3;s+=8)for(let r of[-1,1])i.add(dn(.7,1.3,4),"#F7C1C6",r*(t(n)+.12),n,s+2)}return i.add(dn(72,7,60),"#C9A97A",0,28.5,0),i.add(_n(11.5,14,7,20),"#E6D2AE",0,35.5,0),[[-7,42.4,2.5],[7,42.4,2.5],[0,42.4,-8.5],[0,50.6,-1]].forEach(([n,s,r])=>{i.add(_e(6,16,12),"#F5A031",n,s,r,null,[1,.9,1]),i.add(_n(.9,1.1,1.3,6),"#3E7A30",n+.4,s+5.6,r)}),{g:i.mesh(.85),r:.5}},setsubun(){let i=$e(),t=-14,e="#D9B886",n="#8B6A3E",s="#EED19A";i.add(zr(40,36,34,30,26),e,t,0,0);for(let a of[-1,1])i.add(dn(41.4,2,2),n,t,25.6,a*17.6),i.add(dn(2,2,37.2),n,t+a*19.7,25.6,0);let r=a=>Math.sin(a*12.9898)*43758.5453%1,o=0;return[[4,27.4,8.2],[3,31.8,8],[2,35.8,7.4]].forEach(([a,c,h])=>{for(let d=0;d<a;d++)for(let f=0;f<a;f++)o++,i.add(_e(3.6,9,7),s,t+(d-(a-1)/2)*h+r(o)*1.2,c+r(o+50)*.8,(f-(a-1)/2)*h+r(o+99)*1.2,null,[1,.86,1])}),i.group(23,18.2,7,[-.22,-.18,-.17],1,()=>{i.add(_e(1,26,16),"#E8505A",0,0,0,null,[16,18,5.5]);for(let d of[-1,1]){i.add(new ri(3.5,11.5,12),"#F5C843",d*9,19,0,[0,0,-d*.3]),Ed(i,16,18,5.5,kr([d*10,4],[d*6,8],[d*2,4],6),1.15,"#2E2A33",.5),zn(i,[[d*14,12,-1],[d*16.6,19.5,-1.5],[d*12.4,26,-1]],1.5,"#5A3A24",10,6);{let f=Zn(16,18,5.5,d*3.6,-9.2,.9);i.add(new ri(1.3,3.2,8),"#FFFFFF",f.x,f.y-1.2,f.z,[Math.PI,0,0])}}Ed(i,16,18,5.5,kr([-7,-7],[0,-12],[7,-7],8),1.1,"#2E2A33",.5)}),{g:i.mesh(.85),r:.46}},hina(){let i=$e(),t="#2E2A33",e="#FBF3EA",n="#F5C843";i.add(zr(68,38,76,44,14),"#E8505A"),i.add(dn(69.8,1.6,39.8),n,0,12.2,0);let s=(r,o,a,c)=>{let h=f=>14-6*(f-14)/26;i.add(_n(8,14,26,20),o,r,27,0),i.add(_e(1,16,8),o,r,40,0,null,[8,2.4,8]);for(let f of[-1,1]){let u=[[f*6,39.6],[f*3,27],[0,14.6]].map(([l,p])=>{let x=h(p)+.3;return[r+l,p,Math.sqrt(Math.max(0,x*x-l*l))]});zn(i,u,.8,a,10,5)}c&&i.add(_n(11.3,12,3,20,!0),n,r,26,0);let d=49;i.add(_e(9,20,14),e,r,d,0),i.add(new Ge(9.5,20,10,0,Math.PI*2,0,c?1.72:1.5),t,r,d,0,[-.55,0,0]),c?(i.add(_e(1,12,10),t,r,d-8,-7.4,null,[6.6,11,2.8]),i.add(new ri(4.6,6.4,6),n,r,d+11.2,-.6)):i.add(_n(2.5,3,9,10),t,r,d+12.4,-1.4);{let f=kr([-2.9,-3.3],[0,-5.6],[2.9,-3.3],6).map(([u,l])=>{let p=Zn(9,9,9,u,l,.25);return[r+p.x,d+p.y,p.z]});zn(i,f,.55,"#3A2A33",10,5)}for(let f of[-1,1]){let u=Zn(9,9,9,f*4.4,-2.6,.05);i.add(_e(1,8,6),"#FF9DB2",r+u.x,d+u.y,u.z,[u.rx,u.ry,0],[2,2,.5]);let l=Zn(9,9,9,f*3.1,.2,.1);i.add(_e(1,8,6),"#3A2A33",r+l.x,d+l.y,l.z,[l.rx,l.ry,0],[.9,.9,.45])}};return s(-16,"#2E3A6E","#5B6FB0",!1),s(16,"#E8505A","#F7C1C6",!0),{g:i.mesh(.85),r:.5}}},ih={tsuyu(){let i=$e(),t=-24;i.add(_n(.5,.5,14,5),"#9AA3B5",0,-7,0),i.add(_e(11,20,14),"#FFFFFF",0,t,0);let e=[[0,-52],[15.5,-52.6],[15.2,-51],[12.4,-44],[9,-37],[6.4,-32.5],[4.5,-31]].map(([s,r])=>new At(s,r));i.add(new ii(e,20),"#FFFFFF"),i.add(new Bn(7.6,1.3,8,18),"#F0728E",0,-34.2,0,[Math.PI/2,0,0]);for(let s of[-1,1]){let r=Zn(11,11,11,s*4,1,.1);i.add(_e(1,8,6),"#3A3147",r.x,t+r.y,r.z,[r.rx,r.ry,0],[1.4,1.4,.6])}{let s=kr([-3,-3],[0,-5.4],[3,-3],6).map(([r,o])=>{let a=Zn(11,11,11,r,o,.3);return[a.x,t+a.y,a.z]});zn(i,s,.7,"#3A3147",10,5)}let n=i.mesh(.9,{side:He},!1);return{g:n,tick(s){n.rotation.z=Math.sin(s*1.7)*.09,n.rotation.x=Math.sin(s*1.1+.8)*.04}}},summer(){let i=new ge,t=$e(),e=$e(),n=$e();t.add(_n(.45,.45,14,5),"#9AA3B5",0,-7,0),t.add(new Bn(12,.7,6,24),"#6FA8C2",0,-26,0,[Math.PI/2,0,0]),t.add(_n(.3,.3,12,5),"#9AA3B5",0,-27,0),t.add(_e(1.6,10,8),"#C9A44C",0,-29,0),[-.9,0,.9].forEach((r,o)=>{let a=Zn(12,12,12,Math.sin(r)*8,4.5+(o===1?1.4:0),.15);t.add(_e(1,8,6),"#F0728E",a.x,-26+a.y,a.z,[a.rx,a.ry,0],[2,1.5,.5])}),i.add(t.mesh(.8,null,!1)),e.add(new Ge(12,24,12,0,Math.PI*2,0,Math.PI/2),"#CDEEF7",0,-26,0),i.add(e.mesh(.25,{transparent:!0,opacity:.72,side:He,depthWrite:!1},!1)),n.add(_n(.3,.3,4,5),"#9AA3B5",0,-2,0),n.add(dn(10,20,.5),"#FFF3C9",0,-14,0),n.add(dn(10.6,1,.6),"#C9A44C",0,-4.2,0),n.add(dn(10.6,1,.6),"#C9A44C",0,-23.8,0);let s=n.mesh(.9,{side:He},!1);return s.position.y=-32,i.add(s),{g:i,tick(r){i.rotation.z=Math.sin(r*2.1)*.07,s.rotation.z=Math.sin(r*2.1-.9)*.22,s.rotation.y=Math.sin(r*.8)*.5}}}},tv={item:Object.keys(nh).concat("christmas"),hang:Object.keys(ih)};function Ld(i,t,e){let n={solid:0,item:null,board:null,hang:null,strings:[],u:0,v:0,n:6,key:"",tick:null,hangTick:null,kind:""},s=new ge;i.add(s);function r(){for(let c of n.strings)Si(c);n.strings=[],Si(n.item),n.item=null,n.board=null,Si(n.hang),n.hang=null,n.solid=0,n.tick=null,n.hangTick=null,n.kind=""}function o(){let c=new ge,h=$e(),d=$e();h.add(new cn(.08,.1,.24,12),"#8B5A3C",0,.12,0),[[.5,.62,.2],[.4,.56,.56],[.29,.5,.9]].forEach(([l,p,x],g)=>h.add(new ri(l,p,24),g%2?"#347A3C":"#3E8A45",0,x+p/2,0)),c.add(h.mesh(.9));let f=we(c,new ms(Pd(.12),{depth:.03,bevelEnabled:!1}),ue("#F5C843",.5,{emissive:"#F5C843",emissiveIntensity:.25}),0,1.47,-.015,!1);f.name="star";let u=["#E8505A","#F5C843","#7EC4E8","#FFFFFF"];return[[.3,.42,.5],[-.34,.5,2.2],[.1,.5,3.9],[.27,.8,1.3],[-.24,.82,3.2],[.02,.86,5.2],[.16,1.12,2.6],[-.15,1.14,.4]].forEach(([l,p,x],g)=>{let m=Math.abs(l)+.02;d.add(new Ge(.052,12,8),u[g%4],Math.cos(x)*m,p,Math.sin(x)*m)}),c.add(d.mesh(.45,null,!1)),c}function a(){if(!n.item||n.board)return;let c=[n.v,n.u,n.n-n.v,n.n-n.u];n.item.rotation.y=[0,Math.PI/2,Math.PI,-Math.PI/2][c.indexOf(Math.min(c[0],c[1],c[2],c[3]))]}return n.set=(c,h,d,f)=>{if(r(),n.n=d,!!c){if(c.garland&&c.garland[0]){let[u,l]=c.garland,p=C_(u);p&&h.forEach(x=>{let g=new ge;g.position.z=.02,x.g.add(g),n.strings.push(g);let m=d*.05,v=d*.95,w=f-.1,_=.1+d*.03,P=new er(new C(m,w,.02),new C((m+v)/2,w-_*2,.02),new C(v,w,.02)),M=we(g,new oi(P,24,.008,5),ue("#B9A79A",.9),0,0,0,!1);M.receiveShadow=!1;let T=l.map(S=>ue(S,.8,{side:He}));for(let S=1;S<11;S++){let b=P.getPoint(S/11),y=we(g,p,T[S%T.length],b.x,b.y,u==="ball"?.06:.03,!1);if(y.receiveShadow=!1,u==="flower"){let E=we(g,new si(.032,12),ue("#F5C04A",.8),b.x,b.y-.09,.034,!1);E.receiveShadow=!1}}g.traverse(S=>{S.castShadow=!1})})}if(c.item){let u=n.item=new ge;s.add(u);let l=null;if(c.id==="christmas")u.add(o()),n.solid=.5,n.kind="solid";else{if(Object.prototype.hasOwnProperty.call(nh,c.id))try{l=nh[c.id]()}catch{l=null}if(l){let p=new ge;p.scale.setScalar(R_),p.add(l.g),u.add(p),n.solid=l.r||.42,n.tick=l.tick||null,n.kind="solid"}else{let p=eh(c.item),x=p?1.05*p[2]/p[1]*1.08:1.2,g=n.board=Ad(c.item,x,t,e);g&&(g.position.y=x/2-x*.04,u.add(g));let m=we(u,new si(.42,24),new In({color:"#3A283C",transparent:!0,opacity:.16,depthWrite:!1}),0,.012,0,!1);m.rotation.x=-Math.PI/2,m.receiveShadow=!1,n.solid=.42,n.kind="board"}}u.position.set(n.u,0,n.v),a()}if(c.hang&&h[0]){let u=n.hang=new ge;h[0].g.add(u);let l=null;if(Object.prototype.hasOwnProperty.call(ih,c.id))try{l=ih[c.id]()}catch{l=null}if(l){u.position.set(h[0].at(d/2-1.25),f-.46-(n.strings.length?.16:0),.2);let x=new ge;x.scale.setScalar(I_[c.id]||.42/80),x.add(l.g),u.add(x);let g=we(u,new cn(.012,.012,.2,6),ue("#B9A79A",.9),0,0,-.2/2,!1);g.rotation.x=Math.PI/2,g.receiveShadow=!1,g.name="peg",n.hangTick=l.tick||null}else{let p=eh(c.hang),x=p?.42*p[2]/p[1]:.63,g=Ad(c.hang,x,t,e);u.position.set(h[0].at(d/2-1.25),f-.46,.06),g&&(g.position.y=-x/2,u.add(g),n.hangTick=m=>{u.rotation.z=Math.sin(m*2.1)*.1})}}e()}},n.place=(c,h)=>{n.u=c,n.v=h,n.item&&(n.item.position.set(c,0,h),a())},n.update=(c,h,d,f)=>{if(n.board&&n.item){let u=Math.atan2(d.position.x-n.item.position.x,d.position.z-n.item.position.z);Math.abs(u-n.item.rotation.y)>.002&&(n.item.rotation.y=u)}return f||(n.tick&&n.tick(h),n.hangTick&&n.hangTick(h)),!1},n.dispose=()=>{r(),i.remove(s)},n}var Zi=3.35,sh=.14,Te=.16,Ki={morning:{hemi:["#fff3e8","#f1e2d2",2.15],sun:["#ffd9b4",1.9,[.9,.62,.5]],fill:.45,lamp:0,glow:0},day:{hemi:["#ffffff","#f3ebdf",2.3],sun:["#fff6e6",1.9,[.5,.9,.75]],fill:.5,lamp:0,glow:0},evening:{hemi:["#ffd9bd","#d9a384",1.55],sun:["#ff9d5e",2.3,[-.95,.5,.5]],fill:.35,lamp:2.5,glow:.35},night:{hemi:["#98a4ea","#3a4078",1.4],sun:["#9db2ff",.7,[-.6,.9,.45]],fill:.15,lamp:13,glow:1}},Ud={morning:["#FFC4A3","#CFE9FF"],day:["#9ED2F4","#DDF2FF"],evening:["#F3906A","#F9D29C"],night:["#141A3A","#323A74"]};function U_(i,t){let e=i.pc,n=(s,r,o)=>_s(s,r,a=>{a.fillStyle=i.base,a.fillRect(0,0,s,r),a.fillStyle=e,o(a)},t);switch(i.pat){case"stripe":return n(.5,.5,s=>s.fillRect(.15,0,.2,.5));case"check":return n(1,1,s=>{s.fillRect(0,0,.5,1),s.fillRect(0,0,1,.5)});case"wood":return n(.7,.5,s=>s.fillRect(0,0,.035,.5));case"star":return n(1,1,s=>{for(let[r,o,a]of[[.25,.25,.05],[.75,.7,.034]]){s.beginPath();for(let c=0;c<10;c++){let h=c*Math.PI/5-Math.PI/2,d=c%2?a*.45:a;s.lineTo(r+Math.cos(h)*d,o+Math.sin(h)*d)}s.fill()}for(let[r,o]of[[.6,.2],[.2,.78]])s.beginPath(),s.arc(r,o,.018,0,7),s.fill()});case"heart":return n(.8,.8,s=>{for(let[r,o]of[[.22,.22],[.62,.62]])s.save(),s.translate(r,o),s.scale(.62,.62),s.beginPath(),s.moveTo(0,.1),s.bezierCurveTo(-.15,0,-.19,-.09,-.12,-.14),s.bezierCurveTo(-.07,-.175,-.02,-.14,0,-.1),s.bezierCurveTo(.02,-.14,.07,-.175,.12,-.14),s.bezierCurveTo(.19,-.09,.15,0,0,.1),s.fill(),s.restore()})}return n(.5,.5,s=>{s.beginPath(),s.arc(.25,.25,.06,0,7),s.fill()})}function N_(i,t){let e="rgba(120,80,40,.16)";return i.pat==="tile"?_s(1,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,1,1),n.fillStyle=i.c2,n.fillRect(0,0,.5,.5),n.fillRect(.5,.5,.5,.5)},t):i.pat==="tatami"?_s(2,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,2,1),n.fillStyle="rgba(90,110,50,.12)";for(let s of[.25,.5,.75])n.fillRect(0,s-.01,2,.02);n.fillStyle="rgba(90,110,50,.4)",n.fillRect(0,0,2,.023),n.fillRect(0,.977,2,.023),n.fillRect(0,0,.023,1),n.fillRect(1.977,0,.023,1)},t):i.pat==="plain"?_s(.5,.5,n=>{n.fillStyle=i.c1,n.fillRect(0,0,.5,.5),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(.25,.25,.028,0,7),n.fill()},t):_s(3,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,3,1),n.fillStyle=i.c2,n.globalAlpha=.28,n.fillRect(0,.5,1,.5),n.fillRect(1,0,2,.5),n.globalAlpha=1,n.fillStyle=e,n.fillRect(0,0,3,.018),n.fillRect(0,.982,3,.018),n.fillRect(0,.482,3,.036),n.fillRect(.982,0,.036,.5),n.fillRect(2.482,.5,.036,.5)},t)}function B_(i,t){return _s(2,2,e=>{if(i.stripe){e.fillStyle=i.stripe[1],e.fillRect(0,0,2,2),e.fillStyle=i.stripe[0];for(let s=0;s<2;s+=.25)e.fillRect(s,0,.15,2);return}let n=i.id==="tricolore"?[[1,"#1F4FA3"],[.86,"#D9272E"],[.76,"#FFFFFF"],[.68,"#1F4FA3"]]:[[1,i.rings[2]],[.63,i.rings[1]],[.58,i.rings[0]]];for(let[s,r]of n)e.fillStyle=r,e.beginPath(),e.arc(1,1,s,0,7),e.fill()},t)}function Nd(i,t){let e=new oa("#ffffff","#e9dccb",2),n=new Ur("#fff6e6",2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-4e-4,n.shadow.normalBias=.03;let s=new Ur("#ffffff",.6),r=new ca("#ffd08a",0,11,1.6);i.add(e,n,n.target,s,s.target,r);let o=256,a=292,c=document.createElement("canvas");c.width=o,c.height=a;let h=document.createElement("canvas");h.width=o,h.height=a;let d=document.createElement("canvas");d.width=o,d.height=a;let f=new bi(c);f.colorSpace=Ye;let u=new Set([f]),l={n:5,tod:"day",room:null,shell:null,items:null,walls:[],posts:[],clock:null,lampShade:null,food:null,viewImg:null,weather:null,wAcc:0,frame:null,spots:{},obstacles:[],bed:{u:3.5,v:1.1,r:.9},season:null,dirty:!0,keys:{},lights:{hemi:e,sun:n,fill:s,lampLight:r}},p=l.season=Ld(i,t,()=>{l.dirty=!0});function x(){let M=h.getContext("2d"),T=Ud[l.tod]||Ud.day,S=M.createLinearGradient(0,0,0,a),b=l.tod==="night";S.addColorStop(0,T[0]),S.addColorStop(1,T[1]),M.globalAlpha=1,M.fillStyle=S,M.fillRect(0,0,o,a);let y=(E,I,D,L,z)=>{M.globalAlpha=z,M.fillStyle=L,M.beginPath(),M.arc(E,I,D,0,7),M.fill(),M.globalAlpha=1};if(b){for(let E=0;E<26;E++)y((E*97+31)%o,(E*61+17)%(a*.8),E%3?1.6:2.3,"#FFFFFF",.8);y(198,62,30,"#F6F0C8",1),M.fillStyle=T[0],M.beginPath(),M.arc(184,55,28,0,7),M.fill()}else y(198,62,44,"#FFE6A1",.35),y(198,62,34,"#FFE6A1",1);if(M.globalAlpha=b?.15:.9,M.fillStyle="#FFFFFF",M.beginPath(),M.ellipse(84,190,50,19,0,0,7),M.fill(),M.beginPath(),M.ellipse(80,176,26,22,0,0,7),M.fill(),M.globalAlpha=1,l.viewImg){let E=Math.max(o/100,a/128),I=100*E,D=128*E;if(b){let L=d.getContext("2d");L.globalCompositeOperation="source-over",L.clearRect(0,0,o,a),L.drawImage(l.viewImg,(o-I)/2,a-D,I,D),L.globalCompositeOperation="source-atop",L.fillStyle="rgba(8,10,30,.5)",L.fillRect(0,0,o,a),M.drawImage(d,0,0)}else M.drawImage(l.viewImg,(o-I)/2,a-D,I,D)}g(0,0)}function g(M){let T=c.getContext("2d");T.globalAlpha=1,T.drawImage(h,0,0);let S=l.weather;if(!S){f.needsUpdate=!0;return}if(S==="rain"){T.strokeStyle="rgba(255,255,255,.55)",T.lineWidth=2,T.beginPath();for(let b=0;b<26;b++){let y=b*53%(o+60)-30,E=(b*89+M*520)%(a+60)-30;T.moveTo(y,E),T.lineTo(y-7,E+26)}T.stroke()}else{let b=S==="snow"?["#FFFFFF","#FFFFFF"]:S==="petals"?["#F9C6D3","#F4B4C6"]:["#E8705A","#F0A04B"],y=S==="snow"?26:S==="petals"?16:20;for(let E=0;E<22;E++){let I=(E*71+23)%o+Math.sin(M*.9+E)*(S==="snow"?5:9),D=(E*131%a+M*y*(1+E%3*.25))%(a+16)-8;T.fillStyle=b[E%2],T.beginPath(),S==="snow"?T.arc(I,D,E%2?3:4,0,7):T.ellipse(I,D,6.5,4.2,M*.8+E,0,7),T.fill()}}f.needsUpdate=!0}function m(M){Si(l.shell,u);let T=l.shell=new ge;i.add(T);let S=l.n,b=ue("#FFFFFF",.8),y=ue("#F3EDE4",.9),E=N_(M.floor,t);E.repeat.set(S/E.userData.size[0],S/E.userData.size[1]);let I=we(T,new ni(S,S),ue("#ffffff",.92,{map:E}),S/2,0,S/2,!1);I.rotation.x=-Math.PI/2;let D=new wt(M.floor.c2).lerp(new wt("#6A4A34"),.28);tn(T,ue(D,.95),S+Te*2,sh,S+Te*2,S/2,-sh/2-.002,S/2,!1);let L=U_(M.wall,t);L.repeat.set(S/L.userData.size[0],Zi/L.userData.size[1]);let z=ue("#ffffff",.95,{map:L}),B=[{id:"A",pos:[0,0,S],ry:Math.PI/2,at:nt=>S-nt},{id:"B",pos:[0,0,0],ry:0,at:nt=>nt},{id:"C",pos:[S,0,0],ry:-Math.PI/2,at:nt=>nt},{id:"D",pos:[S,0,S],ry:Math.PI,at:nt=>S-nt}],it=l.walls;l.walls=B.map((nt,Q)=>{let ft=new ge;return ft.position.set(...nt.pos),ft.rotation.y=nt.ry,T.add(ft),we(ft,new Xn(S,Zi,Te),[y,y,y,y,z,y],S/2,Zi/2,-Te/2,!1),tn(ft,b,S,.1,Te+.06,S/2,Zi+.05,-Te/2,!1),tn(ft,b,S,.17,.035,S/2,.085,.018,!1),{id:nt.id,g:ft,at:nt.at,k:it[Q]?it[Q].k:1,show:!0}});let[q,ct,Z,_t]=l.walls;{let nt=new ge;nt.position.set(q.at(S/2),1.7,0),q.g.add(nt),tn(nt,b,2.04,1.78,.07,0,0,.035),we(nt,new ni(1.78,1.52),new In({map:f,toneMapped:!1}),0,0,.074,!1),tn(nt,b,.07,1.52,.03,0,0,.08,!1),tn(nt,b,1.78,.07,.03,0,0,.08,!1),tn(nt,y,2.24,.1,.22,0,-.94,.11)}{let nt=new ge;nt.position.set(ct.at(S*.26),2.2,.03),ct.g.add(nt);let Q=we(nt,new cn(.36,.36,.05,40),ue("#FFFFFF",.7),0,0,0);Q.rotation.x=Math.PI/2,we(nt,new Bn(.36,.042,10,48),ue("#F2B8C6",.7),0,0,.01);let ft=ue("#3A3147",.6),St=new ge,yt=new ge;St.position.z=yt.position.z=.034,nt.add(St,yt),tn(St,ft,.046,.18,.016,0,.08,0,!1),tn(yt,ft,.032,.27,.016,0,.125,.006,!1),we(nt,new Ge(.03,12,8),ue("#EC6C8A",.6),0,0,.04,!1),l.clock={hour:St,min:yt}}{let nt=new ge;nt.position.set(ct.at(S*.58),1.72,0),nt.rotation.z=-.07,ct.g.add(nt),tn(nt,b,.95,.95,.06,0,0,.03);let Q=ue("#ffffff",.9);we(nt,new ni(.78,.78),Q,0,0,.064,!1),tn(nt,ue("#B9A79A",.8),.02,.2,.02,0,.57,.02,!1),l.frame={g:nt,mat:Q,src:null},nt.visible=!1}{let nt=new ge;nt.position.set(Z.at(Ne(S*.6,1,S-1)),0,0),Z.g.add(nt),tn(nt,b,1.28,2.5,.05,0,1.25,.025),tn(nt,ue("#E7C49A",.85),1.1,2.36,.05,0,1.18,.045);let Q=ue("#F2DBB9",.85);tn(nt,Q,.7,.74,.02,0,1.78,.075,!1),tn(nt,Q,.7,.8,.02,0,.72,.075,!1),we(nt,new Ge(.06,14,10),ue("#F2B544",.35,{metalness:.5}),.4,1.22,.1)}{let nt=new ge;nt.position.set(_t.at(Ne(S*.58,1.2,S-1.2)),1.55,0),_t.g.add(nt),tn(nt,ue("#FFFFFF",.85),1.6,.07,.36,0,0,.18),[["#EC6C8A",.36],["#6FABE3",.43],["#EFB443",.31]].forEach(([ft,St],yt)=>tn(nt,ue(ft,.8),.12,St,.25,-.6+yt*.14,.035+St/2,.17)),we(nt,new cn(.11,.085,.18,16),ue("#E08D6D",.85),.42,.125,.18);let Q=ue("#7CC28F",.85);for(let ft of[-1,1]){let St=we(nt,new Ge(.12,14,10),Q,.42+ft*.07,.33,.18);St.scale.set(.7,1.25,.5),St.rotation.z=-ft*.45}}for(let nt of l.walls)nt.g.traverse(Q=>{Q.castShadow=!1});l.posts=[[0,0,0,1],[S,0,1,2],[S,S,2,3],[0,S,3,0]].map(([nt,Q,ft,St])=>{let yt=tn(T,y,Te+.03,Zi+.1,Te+.03,nt+(nt?Te/2:-Te/2),0,Q+(Q?Te/2:-Te/2),!1);return yt.geometry.translate(0,(Zi+.1)/2,0),{m:yt,a:l.walls[ft],b:l.walls[St]}});let Ft=S*.75+1.6;Object.assign(n.shadow.camera,{left:-Ft,right:Ft,top:Ft,bottom:-Ft,near:1,far:60}),n.shadow.camera.updateProjectionMatrix(),n.target.position.set(S/2,0,S/2),s.target.position.set(S/2,1,S/2),l.keys.frame=null,l.keys.season=null}function v(M){Si(l.items,u);let T=l.items=new ge;i.add(T);let S=y=>{let E=new ge;return E.userData.id=y,T.add(E),E},b=l.it={};if(!M.rug.none){let y=b.rug=S("rug"),E=B_(M.rug,t);E.wrapS=E.wrapT=_i;let I=we(y,new si(1.9,64),ue("#ffffff",1,{map:E}),0,.014,0,!1);I.rotation.x=-Math.PI/2,we(y,new cn(1.9,1.9,.012,64,1,!0),ue(M.rug.stripe?M.rug.stripe[0]:M.rug.id==="tricolore"?"#1F4FA3":M.rug.rings[2],1),0,.008,0,!1)}{let y=b.bed=S("bed"),E=M.bed,I=we(y,new Bn(.62,.25,18,44),ue(E.c,.95),0,.2,0);I.rotation.x=Math.PI/2,I.scale.z=.8;let D=we(y,new Ge(.64,32,16),ue(E.i,1),0,.14,0,!1);D.scale.y=.26}{let y=b.bowl=S("bowl"),E=[[0,0],[.27,0],[.31,.04],[.37,.26],[.39,.29],[.36,.3],[.33,.27],[.3,.2],[0,.2]].map(D=>new At(D[0],D[1]));we(y,new ii(E,36),ue("#6FC3AE",.55));let I=l.food=new ge;y.add(I),[[-.13,.02,"#C98A48"],[-.04,-.1,"#B57638"],[.09,-.08,"#C98A48"],[.15,.05,"#B57638"],[.02,.08,"#D39A5A"],[-.06,.14,"#B57638"]].forEach(([D,L,z])=>{let B=we(I,new Ge(.085,14,10),ue(z,1),D,.215,L,!1);B.scale.y=.7}),I.visible=!!l.filled}{let y=b.plant=S("plant");we(y,new cn(.2,.14,.42,24),ue("#F1A889",.85),0,.21,0),we(y,new cn(.225,.225,.07,24),ue("#E08F70",.85),0,.42,0),we(y,new cn(.18,.18,.02,20),ue("#7A5A44",1),0,.45,0,!1);let E=ue("#7CC28F",.8),I=ue("#5FAE78",.8);[[0,.08,1.02,.34],[1.2,.5,.78,.3],[2.5,.42,.86,.3],[3.8,.55,.7,.28],[5,.3,.92,.3]].forEach(([D,L,z,B],it)=>{let q=new ge;q.position.y=.44,q.rotation.y=D,y.add(q);let ct=new ge;ct.rotation.z=-L,q.add(ct),we(ct,new Ge(.5,14,12),it%2?I:E,0,z/2,0).scale.set(B,z,.12)})}{let y=b.lamp=S("lamp"),E=ue("#8C7A86",.6);we(y,new cn(.2,.22,.05,24),E,0,.025,0),we(y,new cn(.025,.025,1.2,10),E,0,.62,0),l.lampShade=ue("#FFF3D6",.9,{emissive:"#FFD890",emissiveIntensity:0,side:He}),we(y,new cn(.11,.25,.44,28,1,!0),l.lampShade,0,1.42,0)}}function w(M){let T=l.n,S=l.it,b={rug:[T/2,T/2],bed:[T-1.5,1.1],bowl:[1,T-1.5],plant:[.5,T-.5],lamp:[T-.5,.5],deco:[T*.4,.55]},y={};for(let E in b){let I=M&&M[E];y[E]=I&&isFinite(I.u)&&isFinite(I.v)?[Ne(I.u,0,T),Ne(I.v,0,T)]:b[E]}l.spots=y;for(let E of["rug","bed","bowl","plant","lamp"])S[E]&&(S[E].position.x=y[E][0],S[E].position.z=y[E][1]);r.position.set(y.lamp[0],1.42,y.lamp[1]),l.bed={u:y.bed[0],v:y.bed[1],r:.9},l.obstacles=[{id:"bowl",u:y.bowl[0],v:y.bowl[1],r:.42},{id:"plant",u:y.plant[0],v:y.plant[1],r:.3},{id:"lamp",u:y.lamp[0],v:y.lamp[1],r:.26}],p.place(y.deco[0],y.deco[1]),p.solid&&l.obstacles.push({id:"deco",u:y.deco[0],v:y.deco[1],r:p.solid})}function _(){let M=Ki[l.tod]||Ki.day,T=l.n;e.color.set(M.hemi[0]),e.groundColor.set(M.hemi[1]),e.intensity=M.hemi[2],n.color.set(M.sun[0]),n.intensity=M.sun[1];let S=new C(...M.sun[2]).normalize();n.position.set(T/2,0,T/2).addScaledVector(S,24),s.position.set(T/2,1,T/2).add(new C(-S.x,.5,-S.z).multiplyScalar(10)),s.intensity=M.fill,r.intensity=M.lamp,l.lampShade&&(l.lampShade.emissiveIntensity=M.glow),x()}l.tint=()=>{let M=y=>{let E=new wt(y.hemi[0]),I=new wt(y.hemi[1]),D=new wt(y.sun[0]);return L=>(E[L]+I[L])*.5*y.hemi[2]+D[L]*y.sun[1]*.3},T=M(Ki[l.tod]||Ki.day),S=M(Ki.day),b=y=>Math.min(1,T(y)/S(y));return new wt(b("r"),b("g"),b("b"))},l.set=M=>{l.room=M;let T=Ne(Math.round(M.n)||5,3,12),S=l.keys,b=JSON.stringify,y=b([T,M.wall,M.floor]),E=b([M.rug,M.bed]),I=b([M.view||""]),D=b([T,M.season||null]),L=!1;if(S.shell!==y&&(l.n=T,m(M),S.shell=y,L=!0),(S.items!==E||!l.items)&&(v(M),S.items=E,L=!0),S.view!==I){S.view=I,l.viewImg=null,L=!0;let z=I;M.view&&fa(M.view,B=>{S.view===z&&(l.viewImg=B,x(),l.dirty=!0)})}S.season!==D&&(S.season=D,p.set(M.season||null,l.walls,l.n,Zi)),l.weather=M.season&&M.season.weather||null,w(M.spots),M.tod&&M.tod!==l.tod&&(l.tod=M.tod,L=!0),L&&_(),l.setPhoto(M.photo||null),l.dirty=!0},l.setTod=M=>{M&&M!==l.tod&&Ki[M]&&(l.tod=M,_(),l.dirty=!0)},l.setBowl=M=>{l.filled=!!M,l.food&&(l.food.visible=l.filled),l.dirty=!0},l.setPhoto=M=>{let T=l.frame;if(!T||l.keys.frame===M||(l.keys.frame=M,T.mat.map&&(T.mat.map.dispose(),T.mat.map=null,T.mat.needsUpdate=!0),T.g.visible=!1,!M))return;let S=new Image;S.onload=()=>{if(l.keys.frame!==M||l.frame!==T)return;let b=document.createElement("canvas"),y=Math.min(S.naturalWidth,S.naturalHeight)||1;b.width=b.height=256;try{b.getContext("2d").drawImage(S,(S.naturalWidth-y)/2,(S.naturalHeight-y)/2,y,y,0,0,256,256)}catch{return}let E=new bi(b);E.colorSpace=Ye,T.mat.map=E,T.mat.needsUpdate=!0,T.g.visible=!0,l.dirty=!0},S.onerror=()=>{},S.src=M};let P=-1;return l.update=(M,T,S,b,y)=>{let E=l.n,I=S.position,D=.35,L=!1;l.walls.forEach((it,q)=>{it.show=q===0?I.x>D:q===1?I.z>D:q===2?I.x<E-D:I.z<E-D;let ct=it.show?1:0;Math.abs(it.k-ct)>.002?(it.k=y||b?ct:me(it.k,ct,Yn(M,12)),L=!0):it.k=ct,it.g.scale.y=Math.max(.001,it.k),it.g.visible=it.k>.01});for(let it of l.posts){let q=Math.max(it.a.k,it.b.k);it.m.scale.y=Math.max(.001,q),it.m.visible=q>.01}let z=new Date,B=z.getMinutes();if(l.clock&&B!==P){P=B;let it=z.getHours()%12+B/60;l.clock.min.rotation.z=-B/60*Math.PI*2,l.clock.hour.rotation.z=-it/12*Math.PI*2,L=!0}return l.weather&&!b&&(l.wAcc+=M,l.wAcc>.06&&(l.wAcc=0,g(T))),p.update(M,T,S,b)&&(L=!0),l.dirty&&(l.dirty=!1,L=!0),L},l.framePts=()=>{let M=l.n,T=[],S=Zi+.12;for(let D of[-Te,M+Te])for(let L of[-Te,M+Te])T.push(new C(D,-sh,L));let[b,y,E,I]=l.walls;return b&&b.show&&T.push(new C(-Te,S,-Te),new C(-Te,S,M+Te)),y&&y.show&&T.push(new C(-Te,S,-Te),new C(M+Te,S,-Te)),E&&E.show&&T.push(new C(M+Te,S,-Te),new C(M+Te,S,M+Te)),I&&I.show&&T.push(new C(-Te,S,M+Te),new C(M+Te,S,M+Te)),T},l.dispose=()=>{Si(l.shell,u),Si(l.items,u),p.dispose(),l.frame&&l.frame.mat.map&&l.frame.mat.map.dispose(),f.dispose(),i.remove(e,n,n.target,s,s.target,r),n.shadow.map&&n.shadow.map.dispose()},l}var Vr=24,vs=45*qi,pa=30*qi,Bd=6*qi,zd=80*qi,ci=1.6,z_=.7;function Od(i){let t=new an(Vr,1,1,160),e=new an(Vr,1,1,400),n=new C,s=new C,r=new C,o=new C,a=Math.tan(Vr*qi/2),c={cam:t,az:vs,el:pa,z:0,W:1,H:1,cur:{az:vs,el:pa,d:30,t:new C(2.5,1.2,2.5),ready:!1},fit:{c:new C,d:30},pad:{x:12,top:16,bottom:22}},h=(u,l,p)=>p.set(Math.sin(u)*Math.cos(l),Math.sin(l),Math.cos(u)*Math.cos(l));c.resize=(u,l)=>{c.W=Math.max(1,u),c.H=Math.max(1,l),t.aspect=c.W/c.H,t.updateProjectionMatrix()},c.orbit=(u,l)=>{c.az+=u,c.el=Ne(c.el+l,Bd,zd)},c.turn=u=>{let l=Math.round((c.az-vs)/(Math.PI/2));c.az=vs+(l+(u>0?1:-1))*Math.PI/2},c.setView=(u,l)=>{u!=null&&(c.az=u),l!=null&&(c.el=Ne(l,Bd,zd))},c.snap=()=>{c.cur.ready=!1},c.quarter=()=>(Math.round((vs-c.az)/(Math.PI/2))%4+4)%4,c.setQuarter=u=>{c.az+=Yi(vs-(Math.round(+u||0)%4+4)%4*Math.PI/2,c.az),c.el=pa};function d(u,l){let p=i.framePts(),x=i.n,g=c.fit.c.set(x/2,3.35*.3,x/2),m=1-2*c.pad.x/c.W,v=1-2*c.pad.top/c.H,w=1-2*c.pad.bottom/c.H;e.aspect=c.W/c.H,e.updateProjectionMatrix(),h(u,l,o);let _=30;for(let P=0;P<3;P++){let M=2,T=300,S=0,b=0,y=0,E=0,I=D=>{e.position.copy(g).addScaledVector(o,D),e.lookAt(g),e.updateMatrixWorld(),S=y=9,b=E=-9;for(let L of p)n.copy(L).project(e),S=Math.min(S,n.x),b=Math.max(b,n.x),y=Math.min(y,n.y),E=Math.max(E,n.y);return S>=-m&&b<=m&&y>=-w&&E<=v};for(let D=0;D<18;D++){let L=(M+T)/2;I(L)?T=L:M=L}_=T,I(_),s.setFromMatrixColumn(e.matrixWorld,0),r.setFromMatrixColumn(e.matrixWorld,1),g.addScaledVector(s,(S+b)/2*_*a*e.aspect).addScaledVector(r,((y+E)/2-(v-w)/2)*_*a)}return c.fit.d=_,c.fit}let f=new C;return c.update=(u,l,p)=>{let x=d(c.az,c.el),g=Math.min(x.d,ci*1.05/(2*a*(c.W/c.H)*.54)),m=Ne(c.z,0,1),v=c.cur,w=Math.exp(me(Math.log(x.d),Math.log(g),m));f.copy(x.c).lerp(n.set(l.u,ci*z_+(l.y||0),l.v),m);let _=v.ready&&!p?Yn(u,9):1,P=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;v.az=me(v.az,c.az,_),v.el=me(v.el,c.el,_),v.d=me(v.d,w,_),v.t.lerp(f,_),v.ready=!0,h(v.az,v.el,o),t.position.copy(v.t).addScaledVector(o,v.d),t.lookAt(v.t),t.updateMatrixWorld();let M=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;return Math.abs(M-P)>1e-4||Math.abs(c.az-v.az)>.001||Math.abs(w-v.d)>.001},c.yawFrom=(u,l)=>Math.atan2(t.position.x-u,t.position.z-l),c.elevFrom=(u,l,p)=>Math.atan2(t.position.y-l,Math.hypot(t.position.x-u,t.position.z-p)),c.project=(u,l,p,x)=>{n.set(u,l,p).applyMatrix4(t.matrixWorldInverse);let g=-n.z;return n.applyMatrix4(t.projectionMatrix),x.x=(n.x+1)/2*c.W,x.y=(1-n.y)/2*c.H,x.z=g,x},c.ppu=u=>c.H/(2*a*Math.max(.5,u)),c.depthOf=(u,l,p)=>-n.set(u,l,p).applyMatrix4(t.matrixWorldInverse).z,c.turned=()=>Math.abs(Yi(c.az,vs))>.05||Math.abs(c.el-pa)>.05,c}var Uh={};zh(Uh,{PET_ID_LAYER:()=>ga,__dbg:()=>Gy,disposePet3D:()=>Ua,makePet3D:()=>Fh,petGain:()=>Ph,petIdMaterial:()=>Xr,posePet:()=>Na,rollOffset:()=>Lh,setPetGain:()=>Dh,setPetTint:()=>Ih,setPetView:()=>sf});function Vd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Me,h=0;for(let d=0;d<i.length;++d){let f=i[d],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,d),h+=l}}if(e){let d=0,f=[];for(let u=0;u<i.length;++u){let l=i[u].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+d);d+=i[u].attributes.position.count}c.setIndex(f)}for(let d in r){let f=kd(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,f)}for(let d in o){let f=o[d][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<f;++u){let l=[];for(let x=0;x<o[d].length;++x)l.push(o[d][x][u]);let p=kd(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(p)}}return c}function kd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let d=i[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let o=new t(r),a=new Ce(o,e,n),c=0;for(let h=0;h<i.length;++h){let d=i[h];if(d.isInterleavedBufferAttribute){let f=c/e;for(let u=0,l=d.count;u<l;u++)for(let p=0;p<e;p++){let x=d.getComponent(u,p);a.setComponent(u+f,p,x)}}else o.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}var ma=pd.smoothstep,Hd="#3A2A3A",O_=.0085,oh=.42,k_=.05,ah=.3,Gr=.7,Wd=(i,t,e)=>Math.min(e,Math.max(t,i)),V_=i=>Wd(i||0,0,1),Xd=(()=>{let i=Hr(Hd);return`vec3( ${(i[0]/255).toFixed(4)}, ${(i[1]/255).toFixed(4)}, ${(i[2]/255).toFixed(4)} )`})(),G_=`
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
`.replace("__LIT__",oh.toFixed(3)).replace("__SHADE__",k_.toFixed(3)).replace("__FILL__",ah.toFixed(3)).replace("__VIEW__","0.7");var H_=`
{
	float inkK = petInk();
	if ( inkK > 0. ){
		vec3 inkC = pow( max( diffuseColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) );
		inkC = pow( mix( inkC, ${Xd}, .5 ), vec3( 2.2 ) );
		outgoingLight = mix( outgoingLight, inkC * uTint, inkK );
	}
}
`,W_=`
{
	vec3 petL = outgoingLight * uGain / max( diffuseColor.rgb, vec3( .003 ) );
	outgoingLight = diffuseColor.rgb * pow( petL, vec3( ${Gr.toFixed(3)} ) );
}
`;var ga=2;function Hr(i){i=String(i).replace("#",""),i.length===3&&(i=i.split("").map(e=>e+e).join(""));let t=parseInt(i,16);return[t>>16&255,t>>8&255,t&255]}function qd(i,t,e){return"#"+[i,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}function Yd(i,t,e){let n=Hr(i),s=Hr(t);return qd(n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e,n[2]+(s[2]-n[2])*e)}function X_(i){let[t,e,n]=Hr(i).map(s=>(s/=255,s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)));return .2126*t+.7152*e+.0722*n}var q_=(i,t)=>Yd(i,"#ffffff",t);function Y_(i,t,e){let n=i.attributes.normal,s=new C,r=new C;for(let o=0;o<=e;o++){let a=o*(t+1),c=a+t;if(o===0||o===e){for(let h=a;h<=c;h++)n.setXYZ(h,0,o===0?1:-1,0);continue}s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z)}}function Z_(i,t,e,n){let s=new Ge(1,i,t),r=s.attributes.position,o=new C,a=new wt,c=n?new Float32Array(r.count*3):null;for(let h=0;h<r.count;h++)if(o.fromBufferAttribute(r,h).normalize(),n&&(n(o.x,o.y,o.z,a),a.toArray(c,h*3)),e){let d=e(o.x,o.y,o.z);r.setXYZ(h,o.x*d,o.y*d,o.z*d)}return n&&s.setAttribute("color",new Ce(c,3)),s}function K_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=Math.sqrt(1-r*r),a=s*n+t+.3*Math.sin(s*7.3+t);e.push([o*Math.cos(a),r,o*Math.sin(a)])}return e}function J_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let o=0;o<i;o++){let a=1-2*(o+.5)/i,c=Math.sqrt(1-a*a),h=o*n+t;e.push([c*Math.cos(h),a,c*Math.sin(h)])}let s=Math.sqrt(4*Math.PI/(.866*i))*.62,r=Math.cos(Math.min(3,s));return(o,a,c)=>{let h=.3;for(let d of e){let f=o*d[0]+a*d[1]+c*d[2];if(f>r){let u=Math.acos(Math.min(1,f))/s,l=1-u*u;l>h&&(h=l)}}return Math.sqrt(h)}}function $_(i){let t=i?54:73,e=Math.PI*(3-Math.sqrt(5)),n=[];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*e+.13*Math.sin(r*5.1),h=new C(a*Math.cos(c),o,a*Math.sin(c)),d=new C(-Math.sin(c),0,Math.cos(c));n.push({center:h,east:d,north:new C().crossVectors(d,h),phase:r*e})}let s=new C;return(r,o,a)=>{s.set(r,o,a);let c=0,h=0;for(let{center:d,east:f,north:u,phase:l}of n){let p=1-s.dot(d);if(p>=.12)continue;c+=Math.exp(-p*(i?70:89));let x=Math.atan2(s.dot(u),s.dot(f))+l,g=Math.sqrt(2*p)-(.123+.036*Math.cos(x));h=Math.max(h,Math.exp(-g*g/.0017)*(.5+.5*Math.sin(x)))}return{r:1+.088*c-.021*h,v:.93+.07*Math.min(1,c)-.07*h}}}function Q_(i,t,e,n,s,r,o=.18){let a=(i-e)/s,c=(t-n)/r;return 1-ma(a*a+c*c,1-o,1+o)}function j_(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,h=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)),d=i-e-o*h,f=t-n-a*h;return Math.sqrt(d*d+f*f)}function Zd(i,t,e,n,s){let r=new Sn(e.map(a=>new C(...a))),o=new De(new oi(r,8,n,5,!1),s);return t.add(o),o}function ty(i,t,e,n,s){Zd(i,t,e,n,s);for(let r of[e[0],e[e.length-1]])i.dot(t,s,r[0],r[1],r[2],n,n,n)}function ey(i,t,e){let n=i.geometry=i.geometry.clone(),s=n.attributes.position,r=n.attributes.normal,o=i.position,a=i.scale,c=new C,h=new C;for(let d=0;d<s.count;d++)c.set((o.x+s.getX(d)*a.x)/t[0]**2,(o.y+s.getY(d)*a.y)/t[1]**2,(o.z+s.getZ(d)*a.z)/t[2]**2).normalize(),h.set(r.getX(d)/a.x,r.getY(d)/a.y,r.getZ(d)/a.z).normalize().lerp(c,e).normalize(),r.setXYZ(d,h.x*a.x,h.y*a.y,h.z*a.z);return i}function ny(i,t,e,n,s){let r=new Sn(i.map(f=>new C(...f))),o=new oi(r,t,1,e,!1),a=o.attributes.position,c=o.attributes.normal,h=[],d=new wt;for(let f=0;f<=t;f++){let u=f/t,l=r.getPointAt(u);for(let p=0;p<=e;p++){let x=f*(e+1)+p,g=n(u,p/e);a.setXYZ(x,l.x+c.getX(x)*g,l.y+c.getY(x)*g,l.z+c.getZ(x)*g),s(u,p/e,d),d.toArray(h,x*3)}}o.setAttribute("color",new ee(h,3)),o.computeVertexNormals();for(let f=0;f<=t;f++){let u=f*(e+1),l=u+e,p=c.getX(u)+c.getX(l),x=c.getY(u)+c.getY(l),g=c.getZ(u)+c.getZ(l),m=Math.hypot(p,x,g)||1;c.setXYZ(u,p/m,x/m,g/m),c.setXYZ(l,p/m,x/m,g/m)}return o}function iy(i,t,e){i.updateMatrixWorld(!0);let n=new se,s=new se,r=new Set;for(let c of t){s.copy(c.matrixWorld).invert();let h=new Map,d=[],f=u=>{for(let l of u.children)if(!(t.has(l)||e.has(l))){if(l.isMesh){let p=l.geometry.clone();r.add(l.geometry),p.applyMatrix4(n.multiplyMatrices(s,l.matrixWorld)),p.deleteAttribute("uv"),rh(p,l.userData.pid);let x=l.material.uuid+(p.attributes.color?"|c":"");h.has(x)||h.set(x,{mat:l.material,geos:[]}),h.get(x).geos.push(p.index?p:p.setIndex([...Array(p.attributes.position.count).keys()])),d.push(l)}f(l)}};f(c);for(let u of d)u.removeFromParent();for(let{mat:u,geos:l}of h.values()){let p=l.length===1?l[0]:Vd(l,!1);l.length>1&&l.forEach(g=>g.dispose());let x=new De(p,u);x.castShadow=!u.transparent,x.receiveShadow=!1,c.add(x)}}let o=[];i.traverse(c=>{c!==i&&!c.isMesh&&!t.has(c)&&c.children.length===0&&o.push(c)}),o.forEach(c=>c.removeFromParent());for(let c of e)c.traverse(h=>{h.isMesh&&(r.add(h.geometry),h.geometry=rh(h.geometry.clone(),h.userData.pid))});let a=new Set;i.traverse(c=>{c.geometry&&a.add(c.geometry)});for(let c of r)a.has(c)||c.dispose()}function Kd(i){let t=new Set;i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose());let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n)t.has(s)||(t.add(s),s.dispose())}),i.removeFromParent()}function sy(i){let t=(e,n)=>{n=e.userData.pid??n,e.isMesh&&(e.userData.pid=n);for(let s of e.children)t(s,n)};t(i,1)}function rh(i,t){return i.setAttribute("pid",new Ce(new Float32Array(i.attributes.position.count).fill(t||1),1)),i}function ry(i,t){let e=new C,n=new C,s=new C;for(let r of i.children){if(!r.isMesh||!r.material.isMeshToonMaterial)continue;let o=r.geometry,a=o.attributes.position,c=o.attributes.normal;o.setAttribute("normal0",c.clone());for(let h=0;h<a.count;h++){e.set(a.getX(h)/t[0],a.getY(h)/t[1],a.getZ(h)/t[2]).normalize();let d=.9*ma(e.z,0,.45)*(1-ma(e.y,.55,.9));d<=0||(n.fromBufferAttribute(c,h).lerp(s.set(e.x*.4,.3,1).normalize(),d).normalize(),c.setXYZ(h,n.x,n.y,n.z))}}}var Gd=new wt;function Jd(i,t){let e=i.userData.ink;if(e){e.uTint.value.copy(t),Gd.setRGB(Math.pow(t.r,Gr),Math.pow(t.g,Gr),Math.pow(t.b,Gr));for(let n of i.userData.flats||[])n.mat.color.copy(n.base).multiply(Gd)}}function $d(i,t,e,n,s,r=0){let o=a=>Math.PI/Math.max(.001,(i[a]+t[a])*.5*e+oh*n[a]*s+ah*r);return new wt(o("r"),o("g"),o("b"))}function Qd(i,t){let e=i.userData.ink;e&&e.uGain.value.copy(t)}var On={TOON_PARS:G_,SOFT_MAIN:W_,INK_MAIN:H_,INK_GLSL:Xd,INK:Hd,LINE_W:O_,SOFT:Gr,LIT:oh,FILL:ah,SS:ma,clamp:Wd,clamp01:V_,rgb:Hr,hex:qd,mixHex:Yd,lumHex:X_,lightenHex:q_,fixSeam:Y_,ball:Z_,sphereDots:K_,puffField:J_,fleeceField:$_,ell:Q_,seg:j_,stroke:Zd,arc:ty,faceNormals:ey,tube:ny,bake:iy,stampPids:sy,pidAttr:rh,flattenFace:ry};var{TOON_PARS:oy,SOFT_MAIN:ay,INK_MAIN:cy,INK_GLSL:ly,INK:hy,LINE_W:tf,mixHex:uy}=On;var dy=`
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
`;function xa(i,t,e,n){let s=new Fr(Object.assign({toneMapped:!1},i));return s.userData.line=!!e,n&&(s.defines=Object.assign(s.defines||{},{PET_DEPTH_INK:""})),s.onBeforeCompile=r=>{r.uniforms.uGain=t.uGain,r.fragmentShader=r.fragmentShader.replace("#include <lights_toon_pars_fragment>",oy).replace("#include <opaque_fragment>",ay+(e?cy:"")+"#include <opaque_fragment>"),e&&(Object.assign(r.uniforms,{tId:t.tId,uInv:t.uInv,uR:t.uR,uTint:t.uTint,uZk:t.uZk}),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>"+dy))},s.customProgramCacheKey=()=>"uchinoko3-toon"+(e?"-ink":"")+(n?"-z":""),s}var jd=null;function Xr(){return jd||(jd=new Pn({side:He,uniforms:{uZ:{value:new At(0,1)}},vertexShader:`attribute float pid;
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
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }`}))}function ef(i=1){let t={tId:{value:null},uInv:{value:new At(1,1)},uR:{value:0},uTint:{value:new wt(1,1,1)},uThick:{value:tf},uGain:{value:new wt(1,1,1)},uZk:{value:.02}},e=[],n=new Map,s=new Ge(1,16,12),r=new Ge(1,10,8),o={ink:t,flats:e,sphere:s,tiny:r,seg:a=>Math.max(8,Math.round(a*i/2)*2),std(a,c=.9,h=0,d=!0){let f=a+"|"+d;return n.has(f)||n.set(f,xa({color:a},t,d)),n.get(f)},plain(a){return o.std(a,.9,0,!1)},flat(a,c=1){let h="flat|"+a+"|"+c;if(!n.has(h)){let d=new In({color:a,transparent:c<1,opacity:c,depthWrite:c>=1,toneMapped:!1});n.set(h,d),e.push({mat:d,base:d.color.clone()})}return n.get(h)},paint:xa({vertexColors:!0},t,!0),cloth:xa({vertexColors:!0,side:He},t,!0),skin:xa({vertexColors:!0},t,!0,!0),add(a,c,h,d=0,f=0,u=0,l=1,p=l,x=l){let g=new De(c,h);return g.position.set(d,f,u),g.scale.set(l,p,x),g.castShadow=!0,g.receiveShadow=!1,a.add(g),g},oval(a,c,h,d,f,u,l,p){return o.add(a,s,c,h,d,f,u,l,p)},dot(a,c,h,d,f,u,l,p){return o.add(a,r,c,h,d,f,u,l,p)},group(a,c=0,h=0,d=0,f){let u=new ge;return u.position.set(c,h,d),f&&(u.name=f),a.add(u),u}};return o}function nf(i,t){let e=new Map,n=(o,a)=>(o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uThick:t.uThick,uTint:t.uTint,tId:t.tId,uInv:t.uInv,uR:t.uR}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ vec3 c = pow( max( vColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) ); diffuseColor.rgb *= pow( mix( c, ${ly}, .5 ), vec3( 2.2 ) ); }
#endif
diffuseColor.rgb *= uTint;`)},o.customProgramCacheKey=()=>a?"uchinoko3-hull-n0":"uchinoko3-hull",o),s=(o,a)=>{let c=(o.vertexColors?"paint":o.color.getHexString())+(a?"|n0":"");return e.has(c)||e.set(c,n(o.vertexColors?new In({vertexColors:!0,side:rn,toneMapped:!1}):new In({color:uy("#"+o.color.getHexString(),hy,.5),side:rn,toneMapped:!1}),a)),e.get(c)},r=[];i.traverse(o=>{!o.isMesh||!o.material.isMeshToonMaterial||(o.layers.enable(ga),o.material.userData.line&&r.push(o))});for(let o of r){let a=s(o.material,!!o.geometry.attributes.normal0),c;o.isSkinnedMesh?(c=new tr(o.geometry,a),c.bind(o.skeleton,o.bindMatrix),c.frustumCulled=!1):c=new De(o.geometry,a),c.name="line",c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},o.add(c)}}function sf(i,t,e,n,s,r=.9,o=0,a=1,c=.034){let h=i.userData.ink;if(!h)return;let d=Math.max(tf*i.scale.x,r/Math.max(1e-6,s));h.uThick.value=d,h.uR.value=t?1.25*d*s:0,h.tId.value=t,h.uInv.value.set(1/Math.max(1,e),1/Math.max(1,n));let f=Math.max(.001,a-o);Xr().uniforms.uZ.value.set(o,1/f),h.uZk.value=Math.max(3.6/255,c*i.scale.x/f)}var wn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function Kn(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,h=Math.sqrt(o*o+a*a+c*c);if(h<1e-5)return-Math.min(n,s,r);let d=o/n,f=a/s,u=c/r;return h*(h-1)/Math.sqrt(d*d+f*f+u*u)}function ch(i,t,e,n,s,r,o){let a=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],d=a*a+c*c+h*h,f=r-o,u=d-f*f,l=1/d,p=i-n[0],x=t-n[1],g=e-n[2],m=p*a+x*c+g*h,v=m-d,w=p*d-a*m,_=x*d-c*m,P=g*d-h*m,M=w*w+_*_+P*P,T=m*m*d,S=v*v*d,b=Math.sign(f)*f*f*M;return Math.sign(v)*u*S>b?Math.sqrt(M+S)*l-o:Math.sign(m)*u*T<b?Math.sqrt(M+T)*l-r:(Math.sqrt(M*u*l)+m*f)*l-r}function Ji(i,t,e,n,s,r){let o=i(t+s,e-s,n-s),a=i(t-s,e-s,n+s),c=i(t-s,e+s,n-s),h=i(t+s,e+s,n+s),d=o-a-c+h,f=-o-a+c+h,u=-o+a-c+h,l=Math.sqrt(d*d+f*f+u*u)||1;return r[0]=d/l,r[1]=f/l,r[2]=u/l,r[3]=l/(4*s),r[4]=(o+a+c+h)*.25,r}function rf(i,t,e,n,s=4){let r=[0,1,2].map(I=>Math.max(s,Math.ceil((e[I]-t[I])/n/s)*s)),o=r[0]+1,a=r[1]+1,c=o*a,h=r[2]+1,d=new Float32Array(c*h).fill(NaN),f=(I,D,L)=>{let z=I+D*o+L*c,B=d[z];return B!==B&&(B=d[z]=i(t[0]+I*n,t[1]+D*n,t[2]+L*n)),B},u=r[0],l=r[1],p=r[2],x=u*l,g=new Int32Array(x*p).fill(-1),m=[],v=(I,D,L)=>{I>=0&&D>=0&&L>=0&&I<u&&D<l&&L<p&&g[I+D*u+L*x]===-1&&m.push(I,D,L)};for(let I=0;I<=p;I+=s)for(let D=0;D<=l;D+=s)for(let L=0;L<=u;L+=s){let z=f(L,D,I)<0;if(L<u&&f(L+s,D,I)<0!==z){for(let B=L;B<L+s;B++)if(f(B+1,D,I)<0!==z){v(B,Math.min(D,l-1),Math.min(I,p-1));break}}if(D<l&&f(L,D+s,I)<0!==z){for(let B=D;B<D+s;B++)if(f(L,B+1,I)<0!==z){v(Math.min(L,u-1),B,Math.min(I,p-1));break}}if(I<p&&f(L,D,I+s)<0!==z){for(let B=I;B<I+s;B++)if(f(L,D,B+1)<0!==z){v(Math.min(L,u-1),Math.min(D,l-1),B);break}}}let w=[],_=new Float64Array(8),P=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],M=[[85,-1,0,0],[170,1,0,0],[51,0,-1,0],[204,0,1,0],[15,0,0,-1],[240,0,0,1]];for(;m.length;){let I=m.pop(),D=m.pop(),L=m.pop(),z=L+D*u+I*x;if(g[z]!==-1)continue;let B=0;for(let _t=0;_t<8;_t++)(_[_t]=f(L+(_t&1),D+(_t>>1&1),I+(_t>>2)))<0&&(B|=1<<_t);if(B===0||B===255){g[z]=-2;continue}let it=0,q=0,ct=0,Z=0;for(let[_t,Ft]of P){if((B>>_t&1)===(B>>Ft&1))continue;let nt=_[_t]/(_[_t]-_[Ft]);it+=(_t&1)+((Ft&1)-(_t&1))*nt,q+=(_t>>1&1)+((Ft>>1&1)-(_t>>1&1))*nt,ct+=(_t>>2)+((Ft>>2)-(_t>>2))*nt,Z++}g[z]=w.length/3,w.push(t[0]+(L+it/Z)*n,t[1]+(D+q/Z)*n,t[2]+(I+ct/Z)*n);for(let[_t,Ft,nt,Q]of M){let ft=B&_t;ft!==0&&ft!==_t&&v(L+Ft,D+nt,I+Q)}}let T=[],S=0,b=new Float32Array(w),y=(I,D,L,z,B)=>{if(I<0||D<0||L<0||z<0){S++;return}if(B){let ct=D;D=z,z=ct}let it=(b[I*3]-b[L*3])**2+(b[I*3+1]-b[L*3+1])**2+(b[I*3+2]-b[L*3+2])**2,q=(b[D*3]-b[z*3])**2+(b[D*3+1]-b[z*3+1])**2+(b[D*3+2]-b[z*3+2])**2;it<=q?T.push(I,D,L,I,L,z):T.push(I,D,z,D,L,z)},E=(I,D,L)=>I<0||D<0||L<0||I>=u||D>=l||L>=p?-1:g[I+D*u+L*x];for(let I=0;I<p;I++)for(let D=0;D<l;D++)for(let L=0;L<u;L++){if(g[L+D*u+I*x]<0)continue;let z=d[L+D*o+I*c],B=d[L+1+D*o+I*c],it=d[L+(D+1)*o+I*c],q=d[L+D*o+(I+1)*c];z<0!=B<0&&y(E(L,D-1,I-1),E(L,D,I-1),E(L,D,I),E(L,D-1,I),!(z<0)),z<0!=it<0&&y(E(L-1,D,I-1),E(L-1,D,I),E(L,D,I),E(L,D,I-1),!(z<0)),z<0!=q<0&&y(E(L-1,D-1,I),E(L,D-1,I),E(L,D,I),E(L-1,D,I),!(z<0))}return S&&console.warn("meshSDF: \u3042\u306A\u304C \u3042\u308A\u307E\u3059",S),{pos:b,idx:new Uint32Array(T),holes:S}}function of(i,t,e,n=1){let s=[0,0,0,0,0];for(let r=0;r<n;r++)for(let o=0;o<i.length;o+=3){let a=i[o],c=i[o+1],h=i[o+2];Ji(t,a,c,h,e,s);let d=Math.max(-e*2,Math.min(e*2,s[4]/Math.max(.35,s[3])));i[o]=a-s[0]*d,i[o+1]=c-s[1]*d,i[o+2]=h-s[2]*d}}function af(i,t,e,n){let{pos:s,idx:r}=i,o=s.length/3,a=new Float32Array(s.length),c=n?new Float32Array(s.length):null,h=[0,0,0,0,0],d=new wt;for(let u=0;u<o;u++){let l=s[u*3],p=s[u*3+1],x=s[u*3+2];Ji(t,l,p,x,e,h),a[u*3]=h[0],a[u*3+1]=h[1],a[u*3+2]=h[2],n&&(n(l,p,x,h[0],h[1],h[2],d),d.toArray(c,u*3))}let f=new Me;return f.setAttribute("position",new Ce(s,3)),f.setAttribute("normal",new Ce(a,3)),c&&f.setAttribute("color",new Ce(c,3)),f.setIndex(new Ce(r,1)),f}var{SS:cf,mixHex:Ms,ball:qr,puffField:_a,stroke:ya}=On,Tn=1/150,We=Math.PI*2,Re=(i,t,e)=>new C(i,t,e),pf=Re(0,1,0),mh=Re(0,0,1),dh=i=>Ms(i,"#2A1E2A",.42),fy=new se,$i=[0,0,0,0,0];function kn(i,t,e=pf){let n=t.clone().normalize(),s=new C().crossVectors(e,n);return s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),i.quaternion.setFromRotationMatrix(fy.makeBasis(s,new C().crossVectors(n,s),n)),i}function Jr(i){let t=i.index.array,e=i.attributes.normal.array;for(let n=0;n<t.length;n+=3){let s=t[n+1];t[n+1]=t[n+2],t[n+2]=s}for(let n=0;n<e.length;n++)e[n]=-e[n];return i}function Jn(i,t=0,e=0,n=0){let s=i.attributes.position,r=i.attributes.normal,o=0;for(let a=0;a<s.count;a++)o+=r.getX(a)*(s.getX(a)-t)+r.getY(a)*(s.getY(a)-e)+r.getZ(a)*(s.getZ(a)-n);return o<0?Jr(i):i}function bs(i,t,e,n,s,r=24){let o=new De(new oi(new Sn(e),r,n,8,!1),s);o.castShadow=!0,o.receiveShadow=!1,t.add(o);for(let a of[e[0],e[e.length-1]])i.dot(t,s,a.x,a.y,a.z,n,n,n);return o}function Ss(i,t,e=.004){let n=Math.max(.001,t-2*e),s=new ms(i,{depth:n,steps:1,curveSegments:10,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3});return s.translate(0,0,-n/2),s}function gh(i,t){let e=new xn,n=i/2,s=t/2;return e.moveTo(0,-s),e.bezierCurveTo(-n*.45,-s*.55,-n,-s*.15,-n,s*.35),e.bezierCurveTo(-n,s*.9,-n*.18,s*1.15,0,s*.52),e.bezierCurveTo(n*.18,s*1.15,n,s*.9,n,s*.35),e.bezierCurveTo(n,-s*.15,n*.45,-s*.55,0,-s),e}function py(i,t=.42){let e=new xn;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](r*Math.cos(s),r*Math.sin(s))}return e.closePath(),e}function my(i,t,e){let n=new xn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}function lf(i){let t=new xn;return i.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e,n)),t.closePath(),t}var va=i=>{let t=i/2;return[1-6*t*t+4*t*t*t,4*t*(1-t)]},lh=[0,.11,.22,.33,.4,.476,.57,.66,.75,.84,.92,1];function hf(i,t){let[e,n,s]=i.HR,r=i.kit,o=(c,h=new C)=>h.set(c.x/(e*e),c.y/(n*n),c.z/(s*s)).normalize(),a=(c,h)=>{let d=o(c);return{p:c.addScaledVector(d,h),n:d}};return{kit:r,g:t,a:e,b:n,c:s,Q:r.seg,sheet:i.sheet,eyes:i.eyes,nrm:o,toward:(c,h,d,f=0)=>{let u=Re(c,h,d).normalize();return a(Re(u.x*e,u.y*n,u.z*s),f)},arcAt:(c,h,d=0)=>{let f=Math.sqrt(1-(h/s)**2);return a(Re(e*f*Math.sin(c),n*f*Math.cos(c),h),d)},girth:c=>{let h=Math.sqrt(Math.max(.02,1-(c/n)**2));return[e*h,s*h]}}}var Kr=(i,t,e,n,s,r)=>Array.from({length:r},(o,a)=>i.arcAt(t+(e-t)*a/(r-1),n,s).p);function or(i,t,e,n,s,r,o,a={}){let c=t.length-1,h=i.sheet(c,e,(d,f)=>{let u=f*We,[l,p]=r(t[Math.round(d*c)],u);return Re(n*l*Math.sin(u),p,s*l*Math.cos(u))},(d,f,u)=>o(a.hard?Math.floor(d*c+1e-6):t[Math.round(d*c)],f*We,u),!0,{hard:!!a.hard});return Jn(h,0,a.cy??r(.3,0)[1],0)}function uf(i,t,e,n,s,r,o=72,a={}){let c=[-1,-1,-.72,-.38,0,.38,.72,1,1],h=c.length-1,d=i.sheet(h,o,(f,u)=>{let l=Math.round(f*h),p=c[l],x=l===0||l===h,g=u*We,m=t+p*e,[v,w]=i.girth(m),_=x?-.012:n+s*Math.sqrt(1-p*p)+(a.bump?a.bump(g,p):0);return Re((v+_)*Math.sin(g),m,(w+_)*Math.cos(g))},(f,u,l)=>r(c[Math.min(h,Math.round(f*h))],u*We,l,Math.floor(u*o+1e-6)),!0,{hard:!!a.hard});return Jn(d,0,t,0)}function Yr(i,t,e,n,s,r,o={}){let a=n.length-1,c=[],h=[],d=[],f=.001,u=Re(0,0,0);for(let p of n){let x=t(p),g=t(Math.min(1,p+f)).sub(t(Math.max(0,p-f))).normalize(),m=new C().crossVectors(g,o.depth||mh).normalize(),v=new C().crossVectors(m,g).normalize();c.push(x),h.push(m),d.push(v),u.addScaledVector(x,1/n.length)}let l=i.sheet(a,s,(p,x)=>{let g=Math.round(p*a),[m,v]=e(n[g]),w=x*We;return c[g].clone().addScaledVector(h[g],m*Math.sin(w)).addScaledVector(d[g],v*Math.cos(w))},(p,x,g)=>r(o.hard?Math.floor(p*a+1e-6):n[Math.round(p*a)],x*We,g),!0,{hard:!!o.hard});return Jn(l,u.x,u.y,u.z)}var Ma=i=>t=>{let e=1-t,n=e*e*e,s=3*e*e*t,r=3*e*t*t,o=t*t*t;return Re(n*i[0][0]+s*i[1][0]+r*i[2][0]+o*i[3][0],n*i[0][1]+s*i[1][1]+r*i[2][1]+o*i[3][1],n*i[0][2]+s*i[1][2]+r*i[2][2]+o*i[3][2])};function fh(i,t,e,n,s,r={}){let o=i.kit,a=r.n||5,c=o.std(n),h=r.long||1,d=e*(r.dist||1.1);for(let f=0;f<a;f++){let u=Math.PI/2+f/a*We,l=o.dot(t,c,Math.cos(u)*d,Math.sin(u)*d,0,e,e*h,e*.45);h!==1&&(l.rotation.z=u-Math.PI/2)}o.dot(t,o.plain(s),0,0,e*.3,e*(r.core||.72),e*(r.core||.72),e*.4)}function ph(i,t,e){let n=i.kit,s=6,r=12,o=new wt(e.c),a=e.stripes?e.stripes.map(l=>new wt(l)):null,c=e.fat||1,h=l=>l<=.87?.014+(e.h-.014)*(l/.87):e.h*Math.sqrt(Math.max(0,1-((l-.87)/.13)**2)),d=l=>(.011+.021*Math.sin(Math.PI*Math.min(1,l/.92)**.8))*c,f=(l,p)=>{if(!a)return-Math.cos(l*Math.PI);let x=Math.min(.027/p,.8);return[-1,-(1+x)/2,-x,0,x,(1+x)/2,1][Math.round(l*s)]},u=i.sheet(r,2*s,(l,p)=>{let x=Math.round(p*2*s)%(2*s),g=x>s,m=f((g?2*s-x:x)/s,h(l));return Re(l*e.len,m*h(l),(g?-1:1)*d(l)*Math.sqrt(Math.max(0,1-m*m)))},(l,p,x)=>{if(!a)return x.copy(o);let g=Math.floor(p*2*s+1e-6)%(2*s);return x.copy(a[Math.floor((g>=s?2*s-1-g:g)/2)])},!0,{hard:!!a});Jn(u,e.len*.5,0,0);for(let l of[1,-1]){let p=n.add(t,u,a?n.paint:n.std(e.c));l<0&&(p.rotation.y=Math.PI)}if(n.oval(t,n.std(e.knotC),0,0,.012*c,e.knot,e.knot,e.knot*.8),e.knotDot&&n.dot(t,n.plain(e.knotDot),0,0,.012*c+e.knot*.78,e.knot*.4,e.knot*.4,.005),e.dots)for(let l of[1,-1])for(let[p,x,g]of[[.08,.02,.0133],[.093,-.033,.012]]){let m=p/e.len,v=h(m),w=d(m)*Math.sqrt(Math.max(0,1-(x/v)**2));n.dot(t,n.plain(e.dots),l*p,x,w+.001,g,g,.004)}}function hh(i,t){let e=i.toward(.47,.78,.41,t),n=i.kit.group(i.g,e.p.x,e.p.y,e.p.z);return kn(n,e.n.clone().multiplyScalar(.55).add(Re(0,.1,.75))),n}function df(i,t,e){let{kit:n}=i,s=.19;bs(n,i.g,Kr(i,-1.15,1.15,s,.008,30),.0145,n.std(t),40);for(let r of[-1,1]){let o=i.arcAt(r*.494,s,.01),a=n.group(i.g,o.p.x,o.p.y+.094,o.p.z-.012);a.rotation.set(-.14,0,-r*.1),a.userData.pid=5,e==="heart"?n.add(a,Ss(gh(.19,.175),.05,.016),n.std("#F0728E")):n.add(a,Ss(py(.094),.042,.011),n.std("#FFE08A"))}}var mf={ribbon(i,t){let e=hh(i,.03);e.rotateZ(-.24),ph(i,e,{len:.13,h:.067,c:t.c,dots:t.d,knot:.037,knotC:Ms(t.c,"#FFFFFF",.25)})},hishi(i){let t=hh(i,.03);t.rotateZ(-.24),ph(i,t,{len:.137,h:.073,c:"#FFFFFF",stripes:["#8CC26A","#FFFFFF","#F497B0"],knot:.037,knotC:"#FFFFFF",knotDot:"#F497B0"})},flowerpin(i){let t=hh(i,.022);fh(i,t,.04,"#F9C6D3","#E8869E",{long:1.42,dist:1.33,core:.67})},flower(i,t){let e=i.kit,n=.19,s={mix:{petals:["#F7A9C4","#FFFFFF","#C9B6F2","#FFD27A"],center:"#F5C04A",r:.0293},sun:{petals:["#F7C843"],center:"#8B5A2B",r:.032},sakura:{petals:["#F9C6D3","#FBD9E2"],center:"#E8869E",r:.0293}}[t.set]||{petals:["#F7A9C4"],center:"#F5C04A",r:.0293};bs(e,i.g,Kr(i,-1.36,1.36,n,.008,28),.009,e.plain("#6FB583"),36);for(let r=-3;r<=3;r++){let o=i.arcAt(r*.4,n,.02),a=e.group(i.g,o.p.x,o.p.y,o.p.z);kn(a,o.n.clone().add(Re(0,0,.35))),a.userData.pid=(r+3)%2?5:4,fh(i,a,s.r*(Math.abs(r)===3?.88:1),s.petals[(r+3)%s.petals.length],s.center)}for(let r=-2.5;r<=2.5;r++){let o=i.arcAt(r*.4,n-.04,.012),a=e.dot(i.g,e.std("#7CC28F"),o.p.x,o.p.y,o.p.z,.034,.017,.012);kn(a,o.n),a.rotateZ(r>0?-.5:.5)}},heartband(i){df(i,"#F7A9C4","heart")},starband(i){df(i,"#7EC4E8","star")},oni(i){let t=i.kit,e=.19,n=new wt("#F5C843"),s=new wt("#C98A2A");bs(t,i.g,Kr(i,-1.15,1.15,e,.008,30),.0165,t.std("#E8505A"),40);let r=[0,.1,.21,.29,.39,.49,.57,.68,.8,.9,1];for(let o of[-1,1]){let a=Yr(i,d=>Re(-o*.045*d*d,.245*d,0),d=>{let f=.058*(1-d)**.8;return[f,f*.86]},r,14,(d,f,u)=>u.copy(d===2||d===5?s:n),{hard:!0}),c=i.arcAt(o*.45,e,.004),h=t.group(i.g,c.p.x,c.p.y-.012,c.p.z);h.rotation.x=-.1,h.userData.pid=5,t.add(h,a,t.paint)}},usagi(i){let t=i.kit,e=.19,n=qr(i.Q(28),i.Q(20));bs(t,i.g,Kr(i,-1.08,1.08,e,.008,28),.0165,t.std("#FFFFFF"),36);for(let s of[-1,1]){let r=i.arcAt(s*.28,e,0),o=t.group(i.g,r.p.x,r.p.y-.01,r.p.z-.005);o.rotation.set(-.1,0,-s*.21),o.userData.pid=5,t.add(o,n,t.std("#FFFFFF"),0,.21,0,.078,.213,.036),t.oval(o,t.plain("#F9C6D3"),0,.22,.027,.04,.147,.014)}},tiara(i){let t=i.kit,e=.17,n="#E4E8F2";bs(t,i.g,Kr(i,-.92,.92,e,.008,24),.0165,t.std(n),32);let s=i.arcAt(0,e,.006),r=t.group(i.g,0,s.p.y-.014,s.p.z+.004);r.rotation.x=-.12,r.userData.pid=5,t.add(r,Ss(lf([[-.067,0],[.067,0],[.04,.094],[0,.03],[-.04,.094]]),.018,.004),t.std(n));let o=t.add(r,new sa(1,0),t.std("#C9B6F2"),0,.118,.004,.032,.046,.02);o.userData.pid=4;for(let a of[-1,1]){let c=i.arcAt(a*.39,e,.016).p;t.dot(i.g,t.std("#F7A9C4"),c.x,c.y,c.z,.017,.017,.017).userData.pid=5}},hachimaki(i){let{kit:t,a:e,b:n,c:s}=i,r=.173,o=.2326,a=.04,c=new wt("#FFFFFF"),h=new wt("#E0969B"),d=P=>{let M=Math.sin(P),T=Math.cos(P),S=M*M/(e*e)+T*T/(s*s)+o*o*T*T/(n*n),b=2*r*o*T/(n*n),y=r*r/(n*n)-1,E=(-b+Math.sqrt(b*b-4*S*y))/(2*S);return Re(E*M,r+o*E*T,E*T)},f=[[1,0],[.78,0],[.4,0],[0,0],[-.4,0],[-.78,0],[-1,0],[-1,1],[1,1]],u=f.length,l=new C,p=new C,x=i.sheet(u,72,(P,M)=>{let[T,S]=f[Math.round(P*u)%u],b=d(M*We);return i.nrm(b,l),p.copy(pf).addScaledVector(l,-l.y).normalize(),b.addScaledVector(l,S?.004:.02+.006*(1-T*T)).addScaledVector(p,T*a)},(P,M,T)=>{let S=Math.floor(P*u+1e-6);return T.copy(S===0||S===5?h:c)},!0,{loop:!0,hard:!0});t.add(i.g,Jn(x,0,r,0),t.paint);let g=d(0),m=i.nrm(g);kn(t.dot(i.g,t.plain("#E0474C"),g.x+m.x*.0262,g.y+m.y*.0262,g.z+m.z*.0262,.037,.037,.004),m);let v=d(1.85),w=i.nrm(v),_=v.clone().addScaledVector(w,.032);t.oval(i.g,t.std("#FFFFFF"),_.x,_.y,_.z,.03,.03,.026).userData.pid=5;for(let[P,M,T]of[[.22,-.5,.125],[-.38,-.55,.11]]){let S=w.clone().multiplyScalar(.85).add(Re(0,P,M)).normalize(),b=new C().crossVectors(mh,S).normalize(),y=new C().crossVectors(S,b).normalize(),E=i.sheet(6,4,(I,D)=>{let L=Math.round(D*4)%4,z=_.clone().addScaledVector(S,I*T);return z.y-=.03*I*I,z.addScaledVector(b,(L===0||L===3?1:-1)*.02).addScaledVector(y,(L<2?1:-1)*.0045)},(I,D,L)=>L.copy(c),!0);t.add(i.g,Jn(E,_.x+S.x*T*.5,_.y+S.y*T*.5,_.z+S.z*T*.5),t.cloth).userData.pid=5}},crown(i,t){let e=i.kit,n=e.group(i.g,0,.283,.05),s=.15,r=.05,o=.1,a=.185,c=.16,h=.014,d=5,f=60,u=t.gem==="heart";n.rotation.x=.1;let l=_=>{let P=(_*d%1+1)%1,M=(_%1+1)%1;return o+((M<.1||M>.9?a*1.14:a)-o)*Math.abs(1-2*P)},p=new wt("#F5C843"),x=new wt("#F7D774"),g=new wt("#D9A92F"),m=(_,P,M)=>{let T=_.length-1;return i.sheet(T,f,(S,b)=>{let y=Math.round(S*T),E=_[y](b),I=s+c*Math.max(0,E)+P[y],D=b*We;return Re(I*Math.sin(D),E,I*Math.cos(D))},(S,b,y)=>M(Math.floor(S*T+1e-6),y),!0,{hard:!0})};e.add(n,Jn(m([()=>-.03,()=>r,l],[0,0,0],(_,P)=>P.copy(_?p:x)),0,.05,0),e.paint),e.add(n,Jr(Jn(m([l,()=>-.03],[-h,-h],(_,P)=>P.copy(g)),0,.05,0)),e.paint);let v=m([l,l],[0,-h],(_,P)=>P.copy(p));v.attributes.normal.getY(0)<0&&Jr(v),e.add(n,v,e.paint);for(let _=0;_<d;_++){let P=_/d,M=l(P),T=s+c*M-h/2,S=P*We;e.dot(n,e.std(u&&!_?"#F0728E":"#FFFFFF"),T*Math.sin(S),M+.014,T*Math.cos(S),.021,.021,.021).userData.pid=5}let w=_=>s+c*_;if(u){let _=e.add(n,Ss(gh(.086,.08),.022,.007),e.std("#F0728E"),0,.096,w(.096)+.004);_.rotation.x=c,_.userData.pid=5}else{e.dot(n,e.std(t.gem||"#E8505A"),0,.096,w(.096)+.002,.03,.03,.013).userData.pid=5;for(let _ of[-1,1]){let P=_*.68;e.dot(n,e.plain("#6FABE3"),w(.025)*Math.sin(P),.025,w(.025)*Math.cos(P),.0165,.0165,.007).rotation.y=P}}},beret(i,t){let e=i.kit,n=e.group(i.g,-.035,.33,.085);n.rotation.set(.14,0,.21),e.add(n,qr(i.Q(36),i.Q(20),(s,r)=>r<0?1-.3*r*r:1),e.std(t.c),0,0,0,.215,.07,.19),ya(e,n,[[0,.062,0],[.006,.086,0],[.022,.1,0]],.009,e.plain(dh(t.c)))},beanie(i,t){let e=i.kit,n=new wt(t.c),s=t.s?new wt(t.s):null,r=.2,o=.4,[a,c]=i.girth(r),h=_a(26,1.7);e.add(i.g,or(i,lh,48,a+.02,c+.02,u=>{let[l,p]=va(u);return[l,r+(o-r)*p]},(u,l,p)=>p.copy(s&&(u===3||u===4||u===7||u===8)?s:n),{hard:!0}),e.paint);let d=new wt(Ms(t.c,"#2A1E2A",.1)),f=new wt(Ms(Ms(t.c,"#2A1E2A",.1),dh(t.c),.35));e.add(i.g,uf(i,.197,.044,.02,.02,(u,l,p,x)=>p.copy(x%6===0?f:d),144,{hard:!0}),e.paint).userData.pid=5,e.add(i.g,qr(i.Q(24),i.Q(16),(u,l,p)=>1+.16*(h(u,l,p)-.8)),e.std(t.s||t.c),0,o+.046,0,.067).userData.pid=5},straw(i,t,e){e.hideEars=!0;let n=i.kit,s=n.group(i.g,0,.272,.02),r=.2,o=.46,a=.93,c=[0,.3,.6,.85,1],h=new wt("#F2D488");s.rotation.x=.09;let d=l=>l>.23?-.045*((l-.23)/.23)**1.6:0,f=i.sheet(10,64,(l,p)=>{let x=Math.round(l*10)%10,g=x>=5,m=r+(o-r)*c[g?9-x:x],v=p*We;return Re(m*Math.sin(v),d(m)-(g?.016:0),m*a*Math.cos(v))},(l,p,x)=>x.copy(h),!0,{loop:!0});f.attributes.normal.getY(64)<0&&Jr(f),n.add(s,f,n.paint),n.add(s,or(i,lh,44,.232,.216,l=>{let[p,x]=va(l);return[p,.178*x]},(l,p,x)=>x.set("#EBC774")),n.paint).userData.pid=5;let u=new wt("#D9534F");n.add(s,or(i,[0,.5,1],44,.24,.224,l=>l<.75?[1,.004+.1*l]:[.955,.056],(l,p,x)=>x.copy(u),{cy:.03}),n.paint),n.oval(s,n.std("#D9534F"),0,.03,-.232,.024,.022,.018);for(let l of[-1,1])n.oval(s,n.std("#D9534F"),l*.034,.004,-.3,.017,.006,.056).rotation.set(-.1,l*.5,0)},pumpkin(i){let t=i.kit,e=.17,n=.115,s=.16,r=t.group(i.g,0,.385,.045),o=t.plain("#5A3A24"),a=new wt("#F0A04B"),c=new wt("#C97A30");r.rotation.x=.08;let h=(u,l)=>Math.cos(12*Math.atan2(u,l));t.add(r,qr(i.Q(48),i.Q(28),(u,l,p)=>1+.035*h(u,p)*Math.sqrt(Math.max(0,1-l*l)),(u,l,p,x)=>x.copy(a).lerp(c,.75*cf(-h(u,p),.5,.95)*(1-l*l*l*l))),t.paint,0,0,0,e,n,s);let d=(u,l,p)=>{let x=s*Math.sqrt(Math.max(0,1-(u/e)**2-(l/n)**2)),g=Re(u/(e*e),l/(n*n),x/(s*s)).normalize();return{p:Re(u,l,x).addScaledVector(g,p),n:g}};for(let u of[-1,1]){let l=d(u*.047,.016,.006),p=t.add(r,Ss(lf([[-.034,-.016],[.034,-.016],[0,.026]]),.006,0),o,l.p.x,l.p.y,l.p.z);kn(p,l.n)}ya(t,r,[-.067,-.036,0,.036,.067].map(u=>d(u,-.062-.022*(1-(u/.067)**2),.007).p.toArray()),.009,o),t.add(r,Yr(i,Ma([[0,.1,0],[0,.135,0],[.012,.165,0],[.052,.185,0]]),u=>{let l=.02-.006*u;return[l,l]},[0,.2,.4,.6,.8,1],8,(u,l,p)=>p.set("#5C8A3A")),t.std("#5C8A3A")).userData.pid=5;let f=t.dot(r,t.std("#7CC26A"),.095,.176,0,.046,.007,.024);f.rotation.z=-.2,f.userData.pid=5},santa(i){let t=i.kit,e=.267,n=_a(60,4.1),s=_a(22,.6),r=new wt("#FFFFFF"),o=new wt("#E8505A"),[a,c]=i.girth(.29),h=Ma([[0,.29,0],[.02,.5,.005],[.2,.6,-.02],[.3,.465,-.03]]);t.add(i.g,Yr(i,h,f=>{let u=1-.87*f**.85;return[(a+.012)*u,(c+.012)*u]},[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],28,(f,u,l)=>l.copy(o)),t.paint),t.add(i.g,uf(i,e,.053,.028,.03,(f,u,l)=>l.copy(r),72,{bump:(f,u)=>{let l=Math.sqrt(1-.36*u*u);return .022*(n(Math.sin(f)*l,.6*u,Math.cos(f)*l)-.8)}}),t.paint).userData.pid=5;let d=h(1);t.add(i.g,qr(i.Q(24),i.Q(16),(f,u,l)=>1+.15*(s(f,u,l)-.8)),t.std("#FFFFFF"),d.x+.012,d.y-.03,d.z,.062).userData.pid=5},kabuto(i){let t=i.kit,e=.24,n=.41,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new wt("#3E5FA8"),h=new wt("#5B7FC9");t.add(i.g,or(i,lh,48,o,a,T=>{let[S,b]=va(T);return[S,e+(n-e)*b]},(T,S,b)=>b.copy(c)),t.paint);let d=(o+a)/2,f=[.975*d,.045],u=[1.145*d,-.04],l=.0075,p=Math.hypot(u[0]-f[0],u[1]-f[1]),x=(u[0]-f[0])/p,g=(u[1]-f[1])/p,m=-g,v=x,w=[[f[0]+l*m,f[1]+l*v],[u[0]+l*m,u[1]+l*v],[u[0]+l*x,u[1]+l*g],[u[0]-l*m,u[1]-l*v],[f[0]-l*m,f[1]-l*v],[f[0]-l*x,f[1]-l*g]],_=i.sheet(6,48,(T,S)=>{let[b,y]=w[Math.round(T*6)%6],E=b/d,I=S*We;return Re(o*E*Math.sin(I),e+y,a*E*Math.cos(I))},(T,S,b)=>b.copy(h),!0,{loop:!0});t.add(i.g,Jn(_,0,e,0),t.paint).userData.pid=5;for(let T of[-1,1]){let S=new xn;S.moveTo(T*16*Tn,18*Tn),S.bezierCurveTo(T*24*Tn,44*Tn,T*12*Tn,52*Tn,T*8*Tn,52*Tn),S.bezierCurveTo(T*10*Tn,40*Tn,T*8*Tn,28*Tn,T*4*Tn,20*Tn),S.closePath();let b=t.add(i.g,Ss(S,.014,.004),t.std("#F5C843"),0,.262,.125);b.rotation.x=-.1,b.userData.pid=5}let[P]=va(.33),M=a*P;kn(t.dot(i.g,t.std("#F5C843"),0,.333,M+.004,.04,.04,.012),Re(0,.35,1)).userData.pid=5},rainhat(i){let t=i.kit,e=.335,n=.3,s=.457,r=[1,.93,.82,.68,.52,.35,.18,0],o=new wt("#7EC4E8"),a=t.plain("#3E7FA8"),c=(d,f)=>Re(e*d*Math.sin(f),s-.23*d**1.9+.03*Math.sin(4*f)**2*d**4,n*d*Math.cos(f)),h=i.sheet(r.length-1,64,(d,f)=>c(r[Math.round(d*(r.length-1))],f*We),(d,f,u)=>u.copy(o),!0);t.add(i.g,Jn(h,0,.28,0),t.cloth);for(let d=0;d<8;d++)ya(t,i.g,[.04,.25,.5,.75,1].map(f=>{let u=c(f,d*We/8);return u.y+=.003,u.toArray()}),.0055,a);ya(t,i.g,[[0,s-.005,0],[0,s+.05,0]],.011,a),t.dot(i.g,a,0,s+.05,0,.011,.011,.011)},acorn(i){let t=i.kit,e=t.group(i.g,0,0,0),n=.275,s=.48,[r,o]=i.girth(n),a=_a(70,3.3),c=new wt("#9A6A43"),h=new wt("#C99466");e.rotation.set(.1,0,.14);let d=p=>{let x=1-p;return[(120-(82*x*x*x+240*x*x*p+294*x*p*p+120*p*p*p))/38,(84*x*x*p+114*x*p*p+38*p*p*p)/38]},f=(p,x,g)=>{let m=Math.hypot(p,x*.9)||1;return a(p*Math.sin(g)/m,x*.9/m,p*Math.cos(g)/m)},u=Array.from({length:19},(p,x)=>x/18);t.add(e,or(i,u,56,r+.024,o+.024,(p,x)=>{let[g,m]=d(p),v=1+.045*(f(g,m,x)-.8)*Math.min(1,p*6);return[g*v,n+(s-n)*m*v-.03*Math.sin(4*x)**2*(1-p)**4]},(p,x,g)=>{let[m,v]=d(p);return g.copy(c).lerp(h,.85*(1-cf(f(m,v,x),.6,.78)))}),t.paint),t.add(e,Yr(i,Ma([[0,s-.012,0],[.002,s+.03,0],[.012,s+.06,0],[.04,s+.082,0]]),p=>{let x=.019-.003*p;return[x,x]},[0,.25,.5,.75,1],8,(p,x,g)=>g.set("#8B5A3C")),t.std("#8B5A3C")).userData.pid=5;let l=t.dot(e,t.std("#8B5A3C"),.04,s+.082,0,.016,.016,.016);l.userData.pid=5},mikanhat(i){let t=i.kit,e=.265,n=.445,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new wt("#F5A031"),h=u=>{let l=u*Math.PI/2,p=Math.cos(l);return[p,e+(n-e)*(Math.sin(l)**.85-.07*Math.exp(-((p/.16)**2)))]};t.add(i.g,or(i,Array.from({length:13},(u,l)=>l/12),48,o,a,h,(u,l,p)=>p.copy(c)),t.paint);for(let u=0;u<14;u++){let l=.12+.7*(u+.5)/14,p=u*2.39996,[x,g]=h(l),m=Re(o*x*Math.sin(p),g,a*x*Math.cos(p)),v=Re(m.x/(o*o),(m.y-e)/(n-e)**2,m.z/(a*a)).normalize();kn(t.dot(i.g,t.plain("#F7BE5E"),m.x+v.x*.002,m.y+v.y*.002,m.z+v.z*.002,.011,.011,.003),v)}let d=h(1)[1];t.add(i.g,Yr(i,Ma([[0,d-.008,0],[0,d+.02,0],[.008,d+.04,0],[.03,d+.052,0]]),u=>[.014,.014],[0,.25,.5,.75,1],8,(u,l,p)=>p.set("#5C7A2E")),t.std("#5C7A2E")).userData.pid=5;let f=t.dot(i.g,t.std("#6DB35A"),.1,d+.06,0,.07,.007,.033);f.rotation.z=.16,f.userData.pid=5}};function ff(i,t,e){let n=i.kit,s=n.std(t.c),r=e==="round"?.087:e==="heart"?.088:.1,o=[],a=[];i.eyes.forEach((h,d)=>{let f=d?1:-1,u=mh.clone().applyQuaternion(h.quaternion),l=n.group(i.g,0,0,0);if(l.position.copy(h.position).addScaledVector(u,.05),l.quaternion.copy(h.quaternion),e==="round")n.add(l,new Bn(r,.0105,8,32),s),n.add(l,new si(r-.006,24),n.flat("#ffffff",.2));else{n.add(l,Ss(e==="heart"?gh(.185,.165):my(.2,.147,.062),.014,.004),s);let x=n.dot(l,n.flat("#ffffff",.7),-.037,.043,.009,.02,.006,.003);x.rotation.z=.54}let p=(x,g)=>l.position.clone().add(Re(x,g,0).applyQuaternion(l.quaternion));o.push(p(-f*r*.93,.03)),a.push(p(f*r*.98,.02)),bs(n,i.g,[a[d],i.toward(f*.9,.12,.42,.02).p,i.toward(f,.14,.1,.014).p,i.toward(f*.98,.16,-.22,.014).p],.0095,s,20)});let c=o[0].clone().add(o[1]).multiplyScalar(.5);c.y+=.028,c.z+=.012,bs(n,i.g,[o[0],c,o[1]],.0095,s,12)}var gf={glasses(i,t){ff(i,t,"round")},shades(i,t){ff(i,t,t.heart?"heart":"rect")}};function gy(i,t){return{kit:i.kit,g:t,Q:i.kit.seg,sheet:i.sheet,ringPt:i.ringPt,ringOut:i.ringOut,ringTan:i.ringTan,RU:i.RU,RING:i.RING,mane:i.maneSmooth,hang:!!i.hang}}function Zr(i,t,e,n=6){for(let s=0;s<n;s++){let r=i.mane(t.x,t.y,t.z)-e;if(r>=0)break;Ji(i.mane,t.x,t.y,t.z,.008,$i),t.x-=$i[0]*r,t.y-=$i[1]*r,t.z-=$i[2]*r}return t}var xy=(i,t)=>(Ji(i.mane,t.x,t.y,t.z,.02,$i),Re($i[0],$i[1],$i[2]));function uh(i,t,e,n={}){let s=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],r=s.length,o=new C,a=new C,c=i.sheet(r,n.cols||96,(h,d)=>{let[f,u]=s[Math.round(h*r)%r],l=d*We,p=(u?-.014:.011+.005*(1-f*f))-.1*f*t;return i.ringPt(l,a).addScaledVector(i.ringOut(l,o),p).addScaledVector(i.RU,f*t).clone()},(h,d,f)=>{let[u,l]=s[Math.round(h*r)%r];return e(d*We,u,l,f)},!0,{loop:!0});return i.kit.add(i.g,c,i.kit.cloth)}var xf={bandana(i,t,e){let n=i.kit,s=new wt(t.c),r=.78,o=.27,a=16,c=10;uh(i,.022,(w,_,P,M)=>M.copy(s).multiplyScalar(Math.abs(_)>.9?.88:1));let h=i.hang?i.ringPt(.47):null,d=h?n.group(i.g,0,h.y,h.z,"wear-hang"):i.g,f=h?h.y:0,u=h?h.z:0;h&&(e.pivots.push(d),e.hang.push(d));let l=(w,_)=>{let P=i.ringOut(w),M=i.ringPt(w).addScaledVector(P,.02).addScaledVector(i.RU,-.012),T=Re(0,-1,0).addScaledVector(P,.35).normalize(),S=[];for(let b=0;b<=c;b++)b&&(M.addScaledVector(T,_/c),T.lerp(Re(0,-1,0),.25).normalize()),Zr(i,M,.024),S.push({p:M.clone(),n:xy(i,M)});return S},p=Array.from({length:a+1},(w,_)=>{let P=_/a*2-1;return l(P*r,Math.max(.004,o*(1-Math.abs(P)**1.15)))}),x=i.sheet(c,2*a,(w,_)=>{let P=Math.round(_*2*a)%(2*a),M=P>a,T=p[M?2*a-P:P][Math.round(w*c)],S=T.p.clone().addScaledVector(T.n,M?-.007:.007);return h&&(S.y-=f,S.z-=u),S},(w,_,P)=>P.copy(s).multiplyScalar(w>.93?.88:1),!0),g=(c>>1)*2*a+a/2,m=p[a/2][c>>1].n,v=x.attributes.normal;if(v.getX(g)*m.x+v.getY(g)*m.y+v.getZ(g)*m.z<0&&Jr(x),n.add(d,x,n.cloth),t.d)for(let[w,_]of[[-.47,.035],[0,.06],[.47,.035],[0,.153]]){let P=l(w*r,_),M=P[c];kn(n.dot(d,n.plain(t.d),M.p.x+M.n.x*.0085,M.p.y+M.n.y*.0085-f,M.p.z+M.n.z*.0085-u,.016,.016,.003),M.n)}},bell(i,t){let e=i.kit,n=t.c==="rainbow",s=new wt(n?"#FFFFFF":t.c),r=["#F27B7B","#F5C562","#8CC26A","#6FABE3","#B8A6EC"].map(d=>new wt(d));uh(i,.027,(d,f,u,l)=>{if(n){let p=(Math.sin(d)+1)/2*(r.length-1),x=Math.min(r.length-2,Math.floor(p));l.copy(r[x]).lerp(r[x+1],p-x)}else l.copy(s);(Math.abs(f)>.9||u)&&l.multiplyScalar(.84)});for(let d=0;d<8;d++){let f=(d+.5)/8*We,u=i.ringOut(f),l=i.ringPt(f).addScaledVector(u,.0175),p=e.dot(i.g,e.flat("#ffffff",.7),l.x,l.y,l.z,.012,.0035,.002);kn(p,u,i.RU)}let o=i.ringOut(0),a=Zr(i,i.ringPt(0).addScaledVector(o,.045).addScaledVector(i.RU,-.064),.03),c=e.group(i.g,a.x,a.y,a.z),h=e.plain(dh(t.b));kn(c,o.clone().add(Re(0,.2,0))),c.userData.pid=7,e.oval(c,e.std(t.b),0,0,0,.056,.056,.056),e.oval(c,h,0,-.012,.05,.032,.0045,.012),e.oval(c,h,0,-.03,.044,.0065,.014,.009),e.dot(c,e.flat("#ffffff",.75),-.02,.022,.047,.012,.012,.005)},bowtie(i,t){let e=i.kit,n=new wt(Ms(t.c,"#2A1E2A",.12)),s=i.ringOut(0),r=Zr(i,i.ringPt(0).addScaledVector(s,.04),.02),o=e.group(i.g,r.x,r.y,r.z);uh(i,.018,(a,c,h,d)=>d.copy(n)),kn(o,s.clone().add(Re(0,.25,0))),o.userData.pid=7,ph(i,o,{len:.14,h:.067,c:t.c,knot:.04,knotC:Ms(t.c,"#FFFFFF",.18),fat:1.1})},pearls(i){let t=i.kit,e=30,n=t.std("#FBF7F2");for(let r=0;r<e;r++){let o=(r+.5)/e*We,a=Math.max(0,Math.cos(o)),c=i.ringPt(o).addScaledVector(i.ringOut(o),.028).addScaledVector(i.RU,-.03*a*a);t.oval(i.g,n,c.x,c.y,c.z,.029,.029,.029)}let s=Zr(i,i.ringPt(0).addScaledVector(i.ringOut(0),.04).addScaledVector(i.RU,-.082),.022);t.oval(i.g,t.std("#F7C9D6"),s.x,s.y,s.z,.035,.035,.035).userData.pid=7},lei(i){let t=i.kit,e=["#F7A9C4","#FFD27A","#FFFFFF","#C9B6F2","#F28C8C"],n=15;for(let s=0;s<n;s++){let r=s/n*We,o=i.ringOut(r),a=i.ringPt(r).addScaledVector(o,.04).addScaledVector(i.RU,-.012),c=t.group(i.g,a.x,a.y,a.z);kn(c,o.clone().addScaledVector(i.RU,.45)),c.userData.pid=s%2?7:4,fh(i,c,.028,e[s%e.length],"#F5C04A")}},ukiwa(i){let t=i.kit,e=.068,n=96,s=12,r=new wt("#F27B7B"),o=new wt("#FFFFFF"),a=[],c=[];for(let d=0;d<n;d++){let f=d/n*We,u=i.ringOut(f);a.push(Zr(i,i.ringPt(f).addScaledVector(u,.05).addScaledVector(i.RU,-.012),.034)),c.push(u)}let h=i.sheet(s,n,(d,f)=>{let u=Math.round(f*n)%n,l=d*We;return a[u].clone().addScaledVector(c[u],e*Math.cos(l)).addScaledVector(i.RU,e*Math.sin(l))},(d,f,u)=>u.copy(Math.floor((f*We+Math.PI/6)/(Math.PI/3))%2?r:o),!0,{loop:!0,hard:!0});t.add(i.g,Jn(h,i.RING.c[0],i.RING.c[1],i.RING.c[2]),t.paint)}},yv={head:Object.keys(mf),face:Object.keys(gf),neck:Object.keys(xf)};function _f(i,t){let e={pivots:[],hang:[],hideEars:!1};if(!t)return e;let n=(s,r,o,a,c,h)=>{if(!r||typeof r.kind!="string"||!Object.prototype.hasOwnProperty.call(s,r.kind))return;let d=i.kit.group(o,0,0,0,a),f=e.hideEars,u=e.pivots.length,l=e.hang.length;d.userData.pid=c;try{s[r.kind](h(i,d),r.p&&typeof r.p=="object"?r.p:{},e),e.pivots.push(d)}catch{e.hideEars=f,e.pivots.length=u,e.hang.length=l,d.traverse(x=>{x.geometry&&x.geometry.dispose()}),o.remove(d)}};return n(mf,t.head,i.head,"wear-head",4,hf),n(gf,t.face,i.head,"wear-face",7,hf),n(xf,t.neck,i.neckG,"wear-neck",4,gy),e}var{SS:$r,clamp:yh,puffField:ba,fleeceField:yf}=On,Qi=.056,cr={torso:.016,mane:.0215,tail:.02},fn={head:1,earL:2,earR:3,band:4,mane:5,torso:6,tail:7,knot:2,endA:3,endB:7},ar=.07,xh=i=>new C(i[0],i[1],i[2]),wi=new C,Qr=new C;function vh(i,t,e,n,s,r){wi.subVectors(t,i);let o=wi.length()||1e-6;wi.multiplyScalar(1/o);let a=yh(o,Math.abs(e-n)+.012,(e+n)*.992),c=yh((e*e+a*a-n*n)/(2*e*a),-1,1),h=Math.sqrt(1-c*c);return Qr.copy(s).addScaledVector(wi,-s.dot(wi)),Qr.lengthSq()<1e-8&&Qr.set(0,0,1).addScaledVector(wi,-wi.z),Qr.normalize(),r.copy(i).addScaledVector(wi,e*c).addScaledVector(Qr,e*h),t.copy(i).addScaledVector(wi,a),r}function _h(i,t,e){let n=t[0]-i[0],s=t[1]-i[1],r=t[2]-i[2],o=Math.hypot(n,r),a=Math.sqrt(Math.max(0,e*e-s*s));if(o<=a)return t;let c=a/(o||1);return[i[0]+n*c,t[1],i[2]+r*c]}function Mh(i){let t=i.species==="cat",e=i.legs==="short",n=i.coat,s=n==="smooth"?"none":i.ear==="small"&&n!=="curly"?"big":"mid",r=e?-.03:ar,o=t?[.41,.335,.35]:[.4,.34,.355],a=[0,.835+r,.31],c=t?.92:1,h=t?.92:1,d=(t?.95:1)*(e?1.1:1),f=t?.9:1,u=t?.92:1,l=[.285*c,.245*h,.385*d],p=l[2]-.385,x=-2*p,g=[0,.385+r,-.05-p],m=new C(0,.33+r,.19),v=new C(0,.4+r,-.03-p),w=[.115*c,.15,.145],_=[0,.405+r,.09],P=[s==="big"?.4*c:l[0]+(s==="mid"?.05:.012),.24*h,.25],M=e?[.135,.113,.142,.12]:[.19,.16,.2,.17],T=e?.71:1,S=[0,1,2,3].map(G=>{let tt=G%2?-1:1,at=G>=2,ht=at?{j0:[tt*.15*c,.33+r,-.24+x],foot:[tt*.14*c,Qi,-.25+x],a:M[2],b:M[3],r:[.1*f,.072*f,.054*f],pole:[0,0,-1],pawR:[.074*u,.047*u,.086*u]}:{j0:[tt*.125*c,.33+r,.19],foot:[tt*.12*c,Qi,.205],a:M[0],b:M[1],r:[.088*f,.068*f,.054*f],pole:[0,0,1],pawR:[.078*u,.048*u,.09*u]},U=new C,rt=xh(ht.foot);return vh(xh(ht.j0),rt,ht.a,ht.b,xh(ht.pole),U),ht.j1=U.toArray(),ht.j2=rt.toArray(),ht.paw=[ht.j2[0],ht.pawR[1],ht.j2[2]+.03],ht.s=tt,ht.hind=at,ht.hn=at?[tt*.18*c,.3+r,-.215+x]:null,ht}),b=(G,tt,at)=>{let ht=Kn(G-g[0],tt-g[1],at-g[2],l[0],l[1],l[2]);if(at>-.2&&(ht=wn(ht,Kn(G-_[0],tt-_[1],at-_[2],P[0],P[1],P[2]),.07)),at<.05)for(let U of S)U.hn&&(ht=wn(ht,Kn(G-U.hn[0],tt-U.hn[1],at-U.hn[2],w[0],w[1],w[2]),.06));return ht},y=(G,tt,at,ht,U)=>(U[0]=ch(tt,at,ht,G.j0,G.j1,G.r[0],G.r[1]),U[1]=ch(tt,at,ht,G.j1,G.j2,G.r[1],G.r[2]),U[2]=Kn(tt-G.paw[0],at-G.paw[1],ht-G.paw[2],G.pawR[0],G.pawR[1],G.pawR[2]),U),E=[0,0,0],I=.52+r,D=(G,tt,at,ht)=>at>I||tt>0!=G.s>0&&Math.abs(tt)>.12||Math.abs(ht-G.j0[2])>.34?1:(y(G,tt,at,ht,E),wn(wn(E[0],E[1],.02),E[2],.03)),L=(G,tt,at)=>{let ht=b(G,tt,at);for(let U of S)ht=wn(ht,D(U,G,tt,at),.05);return ht},z=n==="fluffy"?ba(44,.4):n==="long"?ba(30,1.1):null,B=n==="fluffy"?.062:.046,it=n==="curly"?yf(!1):null,q=(G,tt,at)=>{let ht=b(G,tt,at),U=1,rt=ht;for(let Lt of S){let Vt=D(Lt,G,tt,at);Vt<U&&(U=Vt),rt=wn(rt,Vt,.05)}if(!z&&!it||rt>.09||rt<-.09)return rt;let W=$r(U-ht,-.01,.05);if(W<=0)return rt;let $=(G-g[0])/l[0],k=(tt-g[1])/l[1],K=(at-g[2])/l[2],mt=Math.sqrt($*$+k*k+K*K)||1;if(it)return rt-.3*W*(it($/mt,k/mt,K/mt).r-1);let Pt=B*W*(1-.55*$r(-k/mt,.3,.8));return rt-Pt*(z($/mt,k/mt,K/mt)-.8)},ct=it?(G,tt,at)=>{let ht=(G-g[0])/l[0],U=(tt-g[1])/l[1],rt=(at-g[2])/l[2],W=Math.sqrt(ht*ht+U*U+rt*rt)||1;return it(ht/W,U/W,rt/W).v}:null,Z=s==="big"?{c:[0,.56+r,.24],a:.325,b:.285,tau:.27}:s==="mid"?{c:[0,.56+r,.24],a:.279,b:.25,tau:.27}:{c:[0,.635+r,.175],a:.24,b:.2,tau:.478},_t=G=>{let tt={c:G.c,a:G.a,b:G.b,hb:.048,U:[0,Math.cos(G.tau),Math.sin(G.tau)],F:[0,-Math.sin(G.tau),Math.cos(G.tau)]};return{RING:tt,RU:new C(...tt.U),ringPt:(at,ht=new C)=>{let U=tt.b*Math.cos(at);return ht.set(tt.a*Math.sin(at),tt.c[1]+U*tt.F[1],tt.c[2]+U*tt.F[2])},ringOut:(at,ht=new C)=>{let U=tt.b*Math.sin(at),rt=tt.a*Math.cos(at),W=Math.hypot(U,rt);return ht.set(U/W,rt/W*tt.F[1],rt/W*tt.F[2])},ringTan:(at,ht=new C)=>{let U=tt.a*Math.cos(at),rt=-tt.b*Math.sin(at),W=Math.hypot(U,rt);return ht.set(U/W,rt/W*tt.F[1],rt/W*tt.F[2])}}},Ft=_t(Z),{RING:nt,ringPt:Q,ringOut:ft,ringTan:St,RU:yt}=Ft,Ot=s!=="none"?Ft:_t(t?{c:[0,.54+r,.15],a:.24,b:.24,tau:.45}:{c:[0,.55+r,.16],a:.25,b:.24,tau:.5}),Ut=s==="big"?{rx:.318,rz:.295,cz:.155,cy:.435,dy:.115,d2:.035,bk:.03,tr:.097,t2:.004,st:1.3,sb:.65,amp:.085}:s==="mid"?{rx:.272,rz:.262,cz:.16,cy:.45,dy:.1,d2:.03,bk:.03,tr:.08,t2:.003,st:1.3,sb:.5,amp:.065}:null,Zt=[];if(Ut)for(let G=0,tt=32;G<tt;G++){let at=G/tt*Math.PI*2,ht=$r(-Math.cos(at),.15,.95);Zt.push([Ut.rx*Math.sin(at),Ut.cy+r-Ut.dy*Math.cos(at)+Ut.d2*Math.cos(2*at)-Ut.bk*ht,Ut.cz+Ut.rz*Math.cos(at),Ut.tr-Ut.t2*Math.cos(2*at),Ut.st+Ut.sb*ht])}function jt(G,tt,at){let ht=Zt.length,U=Math.round(Math.atan2(G/Ut.rx,(at-Ut.cz)/Ut.rz)/(Math.PI*2)*ht),rt=1e9;for(let W=U-3;W<U+3;W++){let $=Zt[(W%ht+ht)%ht],k=Zt[((W+1)%ht+ht)%ht],K=k[0]-$[0],mt=k[1]-$[1],Pt=k[2]-$[2],Lt=G-$[0],Vt=tt-$[1],$t=at-$[2],ie=yh((Lt*K+Vt*mt+$t*Pt)/(K*K+mt*mt+Pt*Pt),0,1),Oe=Vt-mt*ie;Oe<0&&(Oe/=$[4]+(k[4]-$[4])*ie);let Ke=Lt-K*ie,gt=$t-Pt*ie,Gt=Math.sqrt(Ke*Ke+Oe*Oe+gt*gt)-($[3]+(k[3]-$[3])*ie);Gt<rt&&(rt=Gt)}return rt}let xt=.03,vt=.1;function N(G,tt,at){let ht=tt-nt.c[1],U=at-nt.c[2],rt=ht*nt.U[1]+U*nt.U[2],W=ht*nt.F[1]+U*nt.F[2],$=nt.a-.037,k=nt.b-.037,K=G/$,mt=W/k,Pt=Math.sqrt(K*K+mt*mt),Lt=Math.sqrt(K*K/($*$)+mt*mt/(k*k))||1e-6,Vt=Pt*(Pt-1)/Lt,$t=Math.abs(rt+xt)-vt,ie=Math.max(Vt,0),Oe=Math.max($t,0);return Math.min(Math.max(Vt,$t),0)+Math.sqrt(ie*ie+Oe*Oe)-.02}let Bt=Ut?(G,tt,at)=>wn(jt(G,tt,at),N(G,tt,at),.05):N,pt=Ut?ba(n==="long"?34:46,.9):null,Et=Ut&&n==="curly"?yf(!1):null,Ct=(G,tt,at)=>{let ht=tt-nt.c[1],U=at-nt.c[2],rt=ht*nt.U[1]+U*nt.U[2],W=ht*nt.F[1]+U*nt.F[2],$=Math.atan2(G/nt.a,W/nt.b),k=G-nt.a*Math.sin($),K=W-nt.b*Math.cos($);return Math.sqrt(k*k+rt*rt+K*K)},Xt=(G,tt,at,ht)=>{let U=G/.45,rt=(tt-.45-r)/.3,W=(at-.15)/.4,$=Math.sqrt(U*U+rt*rt+W*W)||1;return ht[0]=U/$,ht[1]=rt/$,ht[2]=W/$,ht},Rt=[0,0,0],F=Ut?(G,tt,at)=>{let ht=Bt(G,tt,at);if(ht>.09||ht<-.09)return ht;let U=$r(Ct(G,tt,at),.06,.125);return U<=0?ht:(Xt(G,tt,at,Rt),Et?ht-.3*U*(Et(Rt[0],Rt[1],Rt[2]).r-1):ht-Ut.amp*U*(pt(Rt[0],Rt[1],Rt[2])-.8))}:N,A=Et?(G,tt,at)=>(Xt(G,tt,at,Rt),Et(Rt[0],Rt[1],Rt[2]).v):null,Y=Ut?Bt:(G,tt,at)=>wn(N(G,tt,at),b(G,tt,at),.03),ot=[0,.47+ar,-.4],X=[0,.47+r,-.4+x],O=(G,tt,at)=>(tt-=ar,wn(wn(Kn(G,tt-.52,at+.42,.085,.1,.085),Kn(G,tt-.64,at+.4,.165,.16,.16),.08),Kn(G,tt-.72,at+.3,.15,.13,.15),.08)),et=ba(24,5.2),st=(G,tt,at)=>{let ht=O(G,tt,at);if(ht>.08||ht<-.08)return ht;let U=G/.2,rt=(tt-ar-.64)/.22,W=(at+.37)/.22,$=Math.sqrt(U*U+rt*rt+W*W)||1;return ht-.07*$r(tt-ar,.5,.58)*(et(U/$,rt/$,W/$)-.8)},ut=.13+r+(.245-l[1]),Mt=(G,tt)=>G+(tt-G)*T,lt=(M[0]+M[1])*.992,bt=(M[2]+M[3])*.992,dt=S.map(G=>{let tt=[G.j0[0],G.j0[1]-ut,G.j0[2]];return G.hind?_h(tt,[G.s*(.15*c+.11*T),.045,Mt(-.24,.07)+x],bt):_h(tt,[G.s*.12*c,.045,Mt(.19,.5)],lt)});return{cat:t,short:e,coat:n,ruff:s,UP:r,HR:o,HEAD:a,BC:g,BR:l,back:p,zb:x,kx:c,kleg:T,S0:m,MID:v,HN_R:w,SH:_,SH_R:P,LEGS:S,RING:nt,RU:yt,WEAR:Ot,COL:Ut,TAIL_PIVOT:X,TAIL_PIVOT0:ot,UP0:ar,coreD:b,legParts:y,legD:D,torsoSmooth:L,torsoPuff:q,coatV:ct,ringPt:Q,ringOut:ft,ringTan:St,collarD:jt,plugD:N,maneSmooth:Bt,manePuff:F,maneV:A,drapeD:Y,tailSmooth:O,tailPuff:st,lieDrop:ut,LIE_FOOT:dt,lenF:lt,lenH:bt,reach:_h,fit:a[1]-r+.34+.1,BEG_PAW:s==="big"?[.105*c,Mt(.33,.22),Mt(.19,.47)]:[.1*c,Mt(.33,.13),Mt(.19,.29)],BEG_POLE:s==="big"?[.55,-.5,.65]:[.3,.25,1],STRIDE:.33*T,FAR:.14*T,LEAD:.11*T,FMAX:e?4.4:3.6,LIFT:e?.8:1,bowDrop:Math.min(.17,g[1]-l[1]-.04+1e-9),scrBig:e?.7:.5,scrAt:[nt.a+.175,nt.c[1]-.13,nt.c[2]-.16],groomNod:e?.55:.3,groomDip:e?.08:.03,RC:new C(...nt.c),HEAD_RC:new C(a[0]-nt.c[0],a[1]-nt.c[1],a[2]-nt.c[2])}}var{SS:Ze,mixHex:bh,lumHex:Sa,ball:Sh,puffField:vf,fleeceField:Mf,ell:Ti,seg:_y,stroke:wa,arc:Ta,faceNormals:wh}=On,bf=new C(0,0,1);function yy(i,t,e,n,s,r,o,a){let c=new Sn(i),h=[],d=[],f=[],u=new wt,l=new C,p=new C,x=new C,g=new C;for(let P=0;P<=t;P++){let M=P/t;c.getPointAt(M,g),c.getTangentAt(M,l),p.copy(n).addScaledVector(l,-n.dot(l)).normalize(),x.crossVectors(l,p).normalize();let T=s(M),S=r(M);for(let b=0;b<e;b++){let y=b/e*Math.PI*2,E=o?o(M,y):1,I=Math.cos(y)*T*E,D=Math.sin(y)*S*E;if(h.push(g.x+x.x*I+p.x*D,g.y+x.y*I+p.y*D,g.z+x.z*I+p.z*D),a(M,y,u),d.push(u.r,u.g,u.b),P){let L=(P-1)*e+b,z=(P-1)*e+(b+1)%e,B=L+e,it=z+e;f.push(L,z,B,B,z,it)}}}let m=new Me;m.setAttribute("position",new ee(h,3)),m.setAttribute("color",new ee(d,3)),m.setIndex(f),m.computeVertexNormals();let v=m.attributes.position,w=m.attributes.normal,_=Math.floor(t/2)*e+Math.floor(e/4);if(c.getPointAt(.5,g),(v.getX(_)-g.x)*w.getX(_)+(v.getY(_)-g.y)*w.getY(_)+(v.getZ(_)-g.z)*w.getZ(_)<0){let P=m.index.array;for(let T=0;T<P.length;T+=3){let S=P[T+1];P[T+1]=P[T+2],P[T+2]=S}let M=w.array;for(let T=0;T<M.length;T++)M[T]=-M[T]}return m}function Sf(i){let{kit:t,root:e,L:n,Z:s,col:r,hex:o,M:a}=i,c=n.colors,h=n.marks||{},d=s.cat,f=s.HR,u=t.seg,l=n.coat,p=l==="fluffy",x=l==="long",g=l==="curly",m=l!=="smooth",v=h.patchL&&c.ear===c.main?h.patchL:c.ear,w=h.patchR&&c.ear===c.main?h.patchR:c.ear,_=X=>d?bh(X,"#F4AEBB",.7):bh(X,"#F3C2C9",.55),P=n.face==="mask"?c.face:h.patchL||c.main,M=Sa(P)<.12,T=Sa(h.mask||o.muzzle)<.12?"#F4E6EA":"#3A2A33",S=t.group(e,s.HEAD[0],s.HEAD[1],s.HEAD[2],"head");S.userData.pid=fn.head;let b=t.group(S,0,0,0,"mouth-w"),y=t.group(S,0,0,0,"mouth-o"),E=t.group(S,0,0,0,"blush");y.visible=E.visible=!1;let I=d?.4:.383,D=d?.06:.04,L=(d?{short:109,medium:111,long:113}:{short:112,medium:116,long:119})[n.muzzle]||(d?111:112),z=(100-(L+2))/51,B=d?.6:.58,it=a.spots?[[100,64,4],[140,60,5],[124,72,3.5],[70,94,4],[170,90,4.5]].map(([X,O,et])=>[(X-120)/60,(100-O)/51,et/55]):[],q=d?(100-(L-4))/51:(100-(L+2))/51,ct=d?[.63,.63]:[.52,.51],Z=(X,O,et,st)=>{let ut=X,Mt=O,lt=Ze(et,-.3,.12);st.copy(r.main),a.patchL&&st.lerp(a.patchL,Ti(ut,Mt,-.5,.27,.64,.74,.22)),a.patchR&&st.lerp(a.patchR,Ti(ut,Mt,.5,.27,.64,.74,.22));let bt=0;if(n.face==="lower")bt=Math.max(Ti(ut,Mt,0,-.59,d?.83:.8,.59,.09),Ze(-Mt,.78,.92));else if(n.face==="mask"){bt=Math.max(Ti(ut,Mt,0,-.39,.97,.67),Ti(ut,Mt,-.38,.04,.27,.25),Ti(ut,Mt,.38,.04,.27,.25),Ze(-Mt,.75,.9));let dt=.133-.07*(1.06-Mt)/.9;Mt>.12&&(bt*=Ze(Math.abs(ut),dt-.03,dt+.03))}else if(n.face==="hachiware"){let dt=Math.max(-.25,.71-2.6*Math.abs(ut));bt=1-Ze(Mt-dt,-.05,.05)}else if(n.face==="blaze"){let dt=Mt>.39?.085:.085+(.39-Mt)*.62;bt=(1-Ze(Math.abs(ut)-dt,-.03,.03))*(1-Ze(Mt,1,1.1)),bt=Math.max(bt,Ze(-Mt,.8,.95))}if(bt>0&&st.lerp(r.face,bt*lt),a.stripes){let dt=0;for(let[It,G]of[[-.133,.63],[0,.67],[.133,.63]]){let tt=It*(.75+.25*Ze(Mt,.63,.86));dt=Math.max(dt,1-Ze(Mt>=G?Math.abs(ut-tt):Math.hypot(ut-It*.75,Mt-G),.03,.05))}for(let It of[[-1,-.04,-.77,-.1],[-.97,-.24,-.77,-.24],[1,-.04,.77,-.1],[.97,-.24,.77,-.24]])dt=Math.max(dt,1-Ze(_y(ut,Mt,...It),.03,.05));et<0&&Math.abs(ut)<.42&&(dt=Math.max(dt,(1-Ze(Math.abs(Mt+.667+.088*(1-(ut/.367)**2)),.03,.05))*(1-Ze(Math.abs(ut),.34,.4))*(1-Ze(et,-.4,-.05)))),st.lerp(a.stripes,dt)}if(a.spots){let dt=0;for(let[It,G,tt]of it)dt=Math.max(dt,Ti(ut,Mt,It,G,tt,tt*1.15,.3));st.lerp(a.spots,dt)}a.brows&&st.lerp(a.brows,Math.max(Ti(ut,Mt,-I,.35,.092,.078,.3),Ti(ut,Mt,I,.35,.092,.078,.3))*lt),a.mask&&st.lerp(a.mask,.92*(1-Ze((ut/ct[0])**2+((Mt-q)/ct[1])**2,.25,1.05))*lt)},_t=p||x?vf(56,2.1):null,Ft=g?Mf(!1):null,nt=(X,O)=>Ze(O,.2,.6)*(1-Ze(X,.4,.75)),Q=Ft?(X,O,et)=>1+(Ft(X,O,et).r-1)*(1-nt(O,et))*1.1:_t?(X,O,et)=>1+.2*(_t(X,O,et)-.8)*(1-nt(O,et)):null,ft=Sh(u(88),u(64),Q,(X,O,et,st)=>{Z(X,O,et,st),Ft&&st.multiplyScalar(1-(1-Ft(X,O,et).v)*(1-nt(O,et)))});t.add(S,ft,t.paint,0,0,0,f[0],f[1],f[2]).name="skull";let St=(X,O,et,st=0)=>{let ut=new C(X,O,et??Math.sqrt(Math.max(0,1-X*X-O*O))).normalize(),Mt=new C(ut.x*f[0],ut.y*f[1],ut.z*f[2]),lt=new C(Mt.x/f[0]**2,Mt.y/f[1]**2,Mt.z/f[2]**2).normalize();return{p:Mt.addScaledVector(lt,-st),n:lt}},yt=[],Ot=d?[.068,.076,.03]:[.06,.07,.03],Ut=Sa(c.eye)>.06,Zt=t.plain(M?"#FFF2EA":"#2E2430");for(let X of[-1,1]){let{p:O,n:et}=St(X*I,D,null,.012),st=t.group(S,O.x,O.y,O.z);st.quaternion.setFromUnitVectors(bf,et.clone().add(new C(0,0,.7)).normalize());let ut=t.group(st,0,0,0,"eye-open"),Mt=t.group(st,0,0,.012,"eye-happy"),lt=t.group(st,0,0,.012,"eye-closed");M&&t.oval(ut,t.plain(bh(P,"#ffffff",.42)),0,0,-.004,Ot[0]*1.24,Ot[1]*1.22,Ot[2]*.7),t.oval(ut,t.plain(c.eye),0,0,0,...Ot),Ut&&t.oval(ut,t.plain("#1E1620"),0,-.002,Ot[2]*.72,d?.024:.029,d?.056:.04,.012),t.dot(ut,t.flat("#ffffff"),.022,.028,Ot[2]*.92,.021,.021,.01),t.dot(ut,t.flat("#ffffff",.85),-.022,-.03,Ot[2]*.85,.01,.01,.006),Ta(t,Mt,[[-.06,-.013,0],[-.032,.012,.006],[0,.021,.008],[.032,.012,.006],[.06,-.013,0]],.0125,Zt),Ta(t,lt,[[-.06,.002,0],[-.03,-.0175,.006],[0,-.0233,.008],[.03,-.0175,.006],[.06,.002,0]],.0115,Zt),Mt.visible=lt.visible=!1,st.userData.parts={open:ut,happy:Mt,closed:lt},yt.push(st)}let jt,xt,vt=1;if(d){let X=-f[1]*(L-100+6)/51,O=Math.sqrt(1-(X/f[1])**2)*f[2]-.035;for(let bt of[-1,1])wh(t.oval(S,t.std(o.muzzle),bt*.052,X,O,.068,.055,.06),f,.85);wh(t.oval(S,t.std(o.muzzle),0,X-.04,O-.01,.05,.035,.045),f,.85);let et=-f[1]*(L-100)/51,st=Math.sqrt(1-(et/f[1])**2)*f[2]+.022,ut=t.add(S,new ri(.034,.036,3),t.plain(c.nose),0,et+.004,st);ut.rotation.set(-Math.PI/2+.25,0,Math.PI),ut.scale.set(1,1,.55);let Mt=t.plain(T);wa(t,S,[[0,et-.014,st-.002],[0,et-.03,st+.004]],.006,Mt);for(let bt of[-1,1])Ta(t,b,[[0,et-.03,st+.004],[bt*.02,et-.045,st+.006],[bt*.045,et-.033,st+.002]],.006,Mt);t.oval(y,t.plain("#7A2F43"),0,et-.05,st-.012,.044,.026,.02),t.oval(y,t.plain("#F38BA0"),0,et-.064,st-.004,.024,.017,.014);let lt=Sa(c.main)<.2?t.flat("#ffffff",.65):t.flat("#3C2837",.45);for(let bt of[-1,1])for(let dt of[-1,0,1])wa(t,S,[[bt*.07,X+dt*.012,O+.04],[bt*.2,X+dt*.03+.006,O+.005],[bt*.3,X+dt*.05,O-.05]],.0035,lt);jt=t.oval(S,t.plain("#F38BA0"),0,X-.055,O+.03,.026,.014,.03),xt=[0,et-.04,st+.01],vt=.6}else{let X={short:.085,medium:.095,long:.145}[n.muzzle]??.085,O={short:[.17,.115,.135],medium:[.18,.125,.16],long:[.185,.13,.21]}[n.muzzle]||[.17,.115,.135],et=-f[1]*({short:.4,medium:.43,long:.46}[n.muzzle]??.4),st=Math.sqrt(1-(et/f[1])**2)*f[2]+X-O[2],ut=Sh(u(32),u(24),null,(It,G,tt,at)=>{at.copy(r.muzzle),a.mask&&at.lerp(a.mask,.9*Ze(tt,-.4,.35))});wh(t.add(S,ut,t.paint,0,et,st,...O),f,.85).name="muzzle";let Mt=(It,G,tt)=>[It*O[0],et+G*O[1],st+Math.sqrt(Math.max(0,1-It*It-G*G))*O[2]+tt],lt=Mt(0,.5,-.01),bt=n.muzzle==="short"?.9:1;t.add(S,Sh(u(24),u(16),(It,G)=>1+.13*Math.sin(3*Math.atan2(G,It))*(It*It+G*G)),t.plain(c.nose),lt[0],lt[1]+.003,lt[2],.0585*bt,.0445*bt,.042*bt),t.dot(S,t.flat("#ffffff",.6),-.018*bt,lt[1]+.017,lt[2]+.031,.014,.008,.005);let dt=t.plain(T);wa(t,S,[Mt(0,.18,.002),Mt(0,-.08,.002)],.007,dt);for(let It of[-1,1])Ta(t,b,[Mt(0,-.08,.002),Mt(It*.2,-.24,.002),Mt(It*.42,-.06,.002)],.007,dt);{let It=[],G=[];for(let rt=0;rt<=5;rt++)for(let W=0;W<=12;W++){let $=W/12*2-1,k=-.06-.116*(1-$*$),K=-.06-.52*(1-$*$);if(It.push(...Mt(.39*$,k+(K-k)*rt/5,.005)),rt&&W){let mt=rt*13+W,Pt=mt-1,Lt=mt-13,Vt=Lt-1;G.push(Vt,Pt,Lt,Lt,Pt,mt)}}let ht=new Me;ht.setAttribute("position",new ee(It,3)),ht.setIndex(G),ht.computeVertexNormals(),t.add(y,ht,t.plain("#7A2F43"));let U=Mt(0,-.6,0);t.oval(y,t.plain("#F38BA0"),U[0],U[1],U[2],.037,.028,.014)}jt=t.oval(S,t.plain("#F38BA0"),0,et-O[1]*.72,st+O[2]*.62,.042,.022,.05),xt=n.muzzle==="short"||!n.muzzle?[0,-.14,.42]:[0,et-.08*O[1]+.005,st+O[2]+.01]}jt.rotation.x=.45,jt.visible=!1;for(let X of[-1,1]){let O=St(X*B,z,null,-.003),et=new ve().setFromUnitVectors(bf,O.n);t.dot(S,t.flat("#FF9DB2",.45),O.p.x,O.p.y,O.p.z,.0567,.0333,.005).quaternion.copy(et),t.dot(E,t.flat("#FF8FA8",.42),O.p.x+O.n.x*.002,O.p.y+O.n.y*.002,O.p.z+O.n.z*.002,.058,.036,.005).quaternion.copy(et)}let N=t.group(S,0,0,0,"brow-sad");N.visible=!1;for(let X of[-1,1]){let O=[0,.5,1].map(et=>St(X*(I+.134-.234*et),D+.254+.098*et,null,-.004).p.toArray());wa(t,N,O,.0095,Zt)}let Bt=[],pt=0,Et=g?Mf(!0):null,Ct=p||x?vf(16,3.3):null,Xt=[[1,0],[.94,.2],[.74,.45],[.46,.72],[.16,.94],[.01,1]],Rt=d||n.ear==="small"?Xt:[[.67,0],[.97,.17],[1,.32],[.85,.52],[.54,.78],[.15,.96],[.005,1]],F=X=>{for(let O=1;O<Rt.length;O++)if(X<=Rt[O][1]){let et=Rt[O-1],st=Rt[O];return et[0]+(st[0]-et[0])*(X-et[1])/(st[1]-et[1])}return 0},A=(X,O,et)=>{let Mt=[],lt=[];for(let dt=0;dt<=10;dt++){let It=dt/10,G=.16+.64*It,tt=F(G)*X,at=.66*(1-Math.pow(It,2.2))*tt;for(let ht=0;ht<=8;ht++){let U=(ht/8*2-1)*at;if(Mt.push(U,G*O,Math.sqrt(Math.max(0,tt*tt-U*U))*et+.004),dt&&ht){let rt=dt*9+ht,W=rt-1,$=rt-9,k=$-1;lt.push(k,$,W,W,$,rt)}}}let bt=new Me;return bt.setAttribute("position",new ee(Mt,3)),bt.setIndex(lt),bt.computeVertexNormals(),bt},Y=(X,O,et,st,ut=.55,Mt="patch")=>{let lt=Rt[0][0],bt=[[lt*.92,-.6],[lt*1.02,-.28],...Rt],dt=t.add(X,new ii(bt.map(([It,G])=>new At(It*O,G*et)),22),t.std(st),0,0,0);dt.scale.z=ut,Mt==="oval"?t.oval(X,t.plain(_(st)),0,et*.4,O*ut*.52,O*.5,et*.32,O*.1):Mt==="patch"&&t.add(X,A(O,et,ut),t.plain(_(st)))},ot=n.ear;for(let X of[-1,1]){let O=X<0?v:w,et,st,ut=0,Mt=0,lt=0,bt=!1;if(ot==="pointy"||ot==="big"||ot==="small"){let dt=d?{pointy:[.16,.37,.58,.72,.1,.28],big:[.185,.46,.6,.7,.06,.38],small:[.12,m?.19:.23,.55,.76,.12,.27]}[ot]:{pointy:[.155,.36,.56,.74,.06,.33],big:[.19,.455,.6,.7,.02,.41],small:[.102,.19,.52,.79,.1,.3]}[ot];et=St(X*dt[2],dt[3],dt[4],ot==="small"&&m?0:.045),st=t.group(S,et.p.x,et.p.y,et.p.z),lt=-X*dt[5],Mt=X*.28,Y(st,dt[0],dt[1],O,ot==="small"&&!d?.68:.55,ot==="small"&&!d?"oval":"patch"),pt=Math.max(pt,et.p.y+dt[1]*Math.cos(dt[5]))}else if(ot==="semi"){et=St(X*.6,.72,.04,.04),st=t.group(S,et.p.x,et.p.y,et.p.z),lt=-X*.3,Mt=X*.2,Y(st,.13,.16,O,.55,null);let dt=t.group(st,0,.13,.01);dt.rotation.x=2.05,t.oval(dt,t.std(O),0,.06,.012,.105,.075,.028)}else if(ot==="fold")et=St(X*.45,.84,.25,.01),st=t.group(S,et.p.x,et.p.y,et.p.z),ut=1.2,lt=-X*.25,t.oval(st,t.std(O),0,.035,0,.1,.065,.035);else{let dt=ot==="long",It=dt&&m,G=St(X*.8,.58,-.03,-.012).p,tt=[St(X*.5,.86,-.05,.012).p,G.clone(),St(X,.12,0,-.03).p,new C(X*(f[0]+.042),dt?-.2:-.13,.002),new C(X*(f[0]+(dt?.036:.022)),dt?-.4:-.255,.008)];dt&&tt.push(new C(X*(f[0]+.016),-.475,.014)),st=t.group(S,G.x,G.y,G.z),bt=!0;for(let K of tt)K.sub(G);let at=dt?It?.15:.125:.118,ht=dt?It?.058:.04:.034,U=K=>Math.pow(Ze(K,0,.34),.7)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(K-.7)/.3),2.2))),rt=(K,mt)=>[Math.cos(mt)*.8,1-2*K,Math.sin(mt)*.8],W=Et?(K,mt)=>{let Pt=rt(K,mt),Lt=Math.hypot(Pt[0],Pt[1],Pt[2]);return 1+1.6*(Et(Pt[0]/Lt,Pt[1]/Lt,Pt[2]/Lt).r-1)*Ze(K,.1,.3)}:Ct&&dt?(K,mt)=>{let Pt=rt(K,mt),Lt=Math.hypot(Pt[0],Pt[1],Pt[2]);return 1+.5*(Ct(Pt[0]/Lt,Pt[1]/Lt,Pt[2]/Lt)-.8)*Ze(K,.1,.3)}:null,$=new wt(O),k=yy(tt,u(30),u(16),new C(X,.12,0).normalize(),K=>.012+at*U(K),K=>.01+ht*U(K),W,Et?(K,mt,Pt)=>{let Lt=rt(K,mt),Vt=Math.hypot(Lt[0],Lt[1],Lt[2]);Pt.copy($).multiplyScalar(Et(Lt[0]/Vt,Lt[1]/Vt,Lt[2]/Vt).v)}:(K,mt,Pt)=>Pt.copy($));t.add(st,k,t.paint)}st.rotation.set(ut,Mt,lt),st.userData.pid=X<0?fn.earL:fn.earR,Bt.push({g:st,rx:ut,ry:Mt,rz:lt,floppy:bt})}return{head:S,eyes:yt,ears:Bt,tongue:jt,mouthW:b,mouthO:y,blush:E,brow:N,mouthAt:xt,lickK:vt,onHead:St,earTop:pt}}var{SS:ws,clamp:vy,ball:wf,puffField:My,fleeceField:by,tube:Tf,pidAttr:Sy}=On,Aa=new C(1,0,0),wy=new C(0,1,0),Ty=(i,t,e)=>i+(t-i)*e;function Ra(i,t){return new Sn(i.map(n=>new C(n[0],n[1],n[2]))).getSpacedPoints(t-1)}function Cf(i){let{kit:t,root:e,pelvisG:n,L:s,Z:r,col:o,M:a,sdfMesh:c}=i,h=t.seg,d=s.colors,f=s.coat,u=r.cat,l=t.group(n,...r.TAIL_PIVOT,"tail");l.userData.pid=fn.tail,l.rotation.order="YXZ";let p=d.tailTip?new wt(d.tailTip):null,x=s.tail,g=f==="fluffy"||f==="long",m={tailG:l,kind:x,dyn:null,kit:t,root:e,pelvisG:n,Z:r,cat:u,hz:x==="plume"?1:x==="curl"?1.1:x==="stub"?1.4:x==="straight"?1:.5,amp:x==="straight"?.5:.28},v=_=>a.stripes?1-ws(Math.abs(_/.15%1-.5),.16,.24):0,w=(_,P)=>(M,T,S)=>{S.copy(o.tail),P&&a.stripes&&S.lerp(a.stripes,v(M)*(1-ws(M,.86,.9))*ws(M,.08,.12)),p&&S.lerp(p,ws(M,_,_+.08))};if(x==="plume")if(f==="curly"){t.add(l,Tf([[0,-.03,.03],[0,.08,-.03],[0,.17,-.05]],10,8,()=>.036,w(2,!1)),t.paint);let _=by(!1),P=p||o.tail;t.add(l,wf(h(32),h(24),(M,T,S)=>_(M,T,S).r,(M,T,S,b)=>b.copy(P).multiplyScalar(_(M,T,S).v)),t.paint,0,.25,-.05,.118,.118,.118),m.pom=!0}else{let _=c(r.tailPuff,r.tailSmooth,[-.26,.38+r.UP0,-.64],[.26,.92+r.UP0,-.1],cr.tail,p?(P,M,T,S,b,y,E)=>E.copy(o.tail).lerp(p,ws(M-r.UP0,.66,.76)):(P,M,T,S,b,y,E)=>E.copy(o.tail));_.translate(-r.TAIL_PIVOT0[0],-r.TAIL_PIVOT0[1],-r.TAIL_PIVOT0[2]),t.add(l,_,t.paint).name="plume"}else if(x==="curl"){let _=[[0,-.04,.05],[0,0,0],[-.08,.12,-.1],[-.065,.27,-.14],[.044,.35,-.13],[.17,.32,-.11],[.21,.22,-.11],[.16,.17,-.14],[.12,.19,-.156]],P=f==="fluffy"?1.3:f==="long"?1.2:1;t.add(l,Tf(_,h(46),h(14),M=>P*(.062+.05*Math.pow(Math.sin(Math.PI*M),.55)-.06*ws(M,.79,1)),w(.8,!1)),t.paint).name="curl"}else if(x==="stub"){let _=g?My(12,4.4):null;t.add(l,wf(h(20),h(16),_?(P,M,T)=>1+.2*(_(P,M,T)-.8):null,(P,M,T,S)=>S.copy(p||o.tail)),t.paint,0,.03,-.02,.075,.07,.075).name="stub"}else{let _=x==="straight",P=x==="fluffy",M=_?6:8,T=_?[[0,0,0],[0,.08,-.12],[0,.2,-.2],[0,.33,-.24]]:[[0,0,0],[0,.02,-.15],[0,.12,-.27],[0,.3,-.31],[0,.45,-.25],[0,.5,-.17]],S=_?[[0,0,0],[0,.13,-.05],[0,.27,-.07],[0,.4,-.06]]:[[0,0,0],[0,.15,-.07],[0,.32,-.09],[0,.48,-.09],[0,.62,-.06],[0,.68,.01]],b=_?[[0,0,0],[0,0,-.13],[0,-.01,-.27],[0,-.02,-.4]]:[[0,0,0],[0,0,-.17],[0,-.01,-.34],[0,-.02,-.5],[0,-.02,-.66]],y=_?[[0,0,0],[.1,.08,-.07],[.24,.055,-.05],[.36,.085,.05]]:[[0,0,0],[.14,.075,-.1],[.31,.06,0],[.4,.06,.17],[.41,.1,.33],[.37,.26,.4]],E=_?[[0,0,0],[.05,.12,-.1],[.15,.055,-.19],[.28,.055,-.2]]:[[0,0,0],[.09,.11,-.12],[.25,.055,-.15],[.39,.055,-.02],[.43,.055,.17],[.39,.07,.33]],I=_?g?.068:.052:P?.085:.044,D=_?L=>I*(1-.55*ws(L,.3,1))*(L>.94?Math.sqrt(Math.max(.04,1-((L-.94)/.06)**2)):1):L=>I*(P?1+.25*Math.sin(Math.PI*L):1)*(L>.9?Math.sqrt(Math.max(.03,1-((L-.9)/.1)**2)):1);m.dyn={N:M,dog:_,fat:P,rows:h(_?22:40),radial:h(_?12:14),radius:D,paint:w(_?.78:.82,!_),S:Ra(T,M),U:Ra(S,M),K:Ra(b,M),Ts:y,Ls:E}}return m}function Rf(i,t,e){let n=i.dyn;if(!n)return;let{rows:s,radial:r,N:o}=n,a=(s+1)*r,c=new Float32Array(a*3),h=new Float32Array(a*3),d=new Float32Array(a*3),f=[],u=new wt;n.rad=new Float32Array(s+1);for(let g=0;g<=s;g++){let m=g/s;n.rad[g]=n.radius(m);for(let v=0;v<r;v++)if(n.paint(m,v/r,u),u.toArray(d,(g*r+v)*3),g){let w=(g-1)*r+v,_=(g-1)*r+(v+1)%r,P=w+r,M=_+r;f.push(w,_,P,P,_,M)}}n.rad[s]=.001;let l=new Me;l.setAttribute("position",new Ce(c,3)),l.setAttribute("normal",new Ce(h,3)),l.setAttribute("color",new Ce(d,3)),l.setIndex(f),Sy(l,fn.tail);let p=i.kit.add(i.root,l,i.kit.paint);p.name="tail-tube",p.frustumCulled=!1,p.userData.pid=fn.tail,n.mesh=p,n.geo=l;let x=(g,m)=>Ra(g.map((v,w)=>w?[m.x+v[0],v[1],m.z+v[2]]:[m.x,m.y,m.z]),o);n.T=x(n.Ts,t),n.Lz=x(n.Ls,e),n.B=Array.from({length:o},()=>new C),n.C=Array.from({length:o},()=>new C),n.P=Array.from({length:s+1},()=>new C)}var Af=new C,jr=new C,Th=new C,lr=new C,ji=new C,li=new C,Ea=new C,Ah=new ve,Ca=new ve,Ef=new ve,Eh=new C;function Ay(i,t,e){let n=i.length,s=Math.min(n-2,Math.floor(t)),r=t-s,o=i[Math.max(0,s-1)],a=i[s],c=i[s+1],h=i[Math.min(n-1,s+2)],d=r*r,f=d*r,u=-.5*f+d-.5*r,l=1.5*f-2.5*d+1,p=-1.5*f+2*d+.5*r,x=.5*f-.5*d;return e.set(u*o.x+l*a.x+p*c.x+x*h.x,u*o.y+l*a.y+p*c.y+x*h.y,u*o.z+l*a.z+p*c.z+x*h.z)}function If(i,t){let e=i.tailG,n=i.kind,{thP:s,sit:r,lie:o,wAir:a,bounce:c,sad:h,bow:d,tailUp:f,tailBack:u,wave:l,calm:p,tt:x}=t,g=f*(1-r),m=p?0:.06*f*Math.sin(x*40);if(n==="plume"){e.rotation.set(s*.8+.25*o-.2*a+c*1.2-.35*h-.12*d-.32*g-1.25*u,(l*.3*(1-f)+.5*r)*(1-.6*g),(l*.3*(1-f)-(.95-.22*f)*r-.3*o)*(1-.6*g)*(1-.5*u)+m),e.scale.setScalar(1+.22*f);return}if(n==="curl"){e.rotation.set(s*.85+.2*o-.15*a+c*.9-.4*h-.1*d-.15*g-1.1*u,(l*.22*(1-f)+.45*r)*(1-.5*g),(l*.34*(1-f)-.55*r-.25*o)*(1-.5*u)+m),e.scale.setScalar(1+.1*f);return}if(n==="stub"){e.rotation.set(s*.6+c*.8-.25*h-.3*g,l*.55*(1-f),l*.25*(1-f)+m),e.scale.setScalar(1+.15*f);return}let v=i.dyn;if(!v||!v.mesh)return;let w=Math.max(u,t.roll||0),_=v.N,P=i.pelvisG,M=r,T=o*(1-w),S=w*(1-r),b=g*(1-T)*(1-S),y=Math.max(0,1-M-T-S),E=vy(M+T,0,1);Eh.set(i.Z.TAIL_PIVOT[0],i.Z.TAIL_PIVOT[1],i.Z.TAIL_PIVOT[2]);for(let Z=0;Z<_;Z++)Af.copy(v.S[Z]).lerp(v.U[Z],b),jr.copy(Af).multiplyScalar(y).addScaledVector(v.K[Z],S).multiplyScalar(1/Math.max(1e-6,y+S)),jr.add(Eh).applyQuaternion(P.quaternion).add(P.position),v.B[Z].copy(jr).multiplyScalar(y+S).addScaledVector(v.T[Z],M).addScaledVector(v.Lz[Z],T).multiplyScalar(1/Math.max(1e-6,y+S+M+T));jr.copy(Eh).applyQuaternion(P.quaternion).add(P.position).sub(v.B[0]);for(let Z=0;Z<_;Z++)v.B[Z].addScaledVector(jr,1-Z/(_-1)*E);let I=t.amp,D=v.dog?.55:.85,L=1-E;v.C[0].copy(v.B[0]),Ah.identity();for(let Z=0;Z<_-1;Z++){Th.subVectors(v.B[Z+1],v.B[Z]),lr.crossVectors(Th,Aa);let _t=lr.length();_t>1e-5?lr.multiplyScalar(1/_t):lr.set(0,0,0),lr.multiplyScalar(L).addScaledVector(wy,E).normalize();let Ft=v.dog?Z===0?1:.32:.42,nt=Z/(_-2),Q=I*Ft*Ty(1,.25+.9*nt,E)*Math.sin(t.phase-Z*D)+(Z===0?m*2:0);Ca.setFromAxisAngle(lr,Q),Z===0?Ca.premultiply(Ef.setFromAxisAngle(Aa,L*(c*1.2-.5*h-.25*a-.12*d))):Z<3&&Ca.premultiply(Ef.setFromAxisAngle(Aa,L*(-.12*h+c*.3))),Ah.multiply(Ca),v.C[Z+1].copy(Th).applyQuaternion(Ah).add(v.C[Z])}for(let Z=1;Z<_;Z++){let _t=v.rad[Math.round(Z/(_-1)*v.rows)]+.004;v.C[Z].y<_t&&(v.C[Z].y=_t)}let z=v.rows,B=v.radial,it=v.P,q=v.geo.attributes.position.array,ct=v.geo.attributes.normal.array;for(let Z=0;Z<=z;Z++)Ay(v.C,Z/z*(_-1),it[Z]);for(let Z=0;Z<=z;Z++){ji.subVectors(it[Math.min(z,Z+1)],it[Math.max(0,Z-1)]).normalize(),Z===0?(li.copy(Aa).addScaledVector(ji,-ji.x),li.lengthSq()<1e-4&&li.set(0,1,0).addScaledVector(ji,-ji.y),li.normalize()):li.addScaledVector(ji,-li.dot(ji)).normalize(),Ea.crossVectors(ji,li);let _t=v.rad[Z],Ft=Z*B*3;for(let nt=0;nt<B;nt++){let Q=nt/B*Math.PI*2,ft=Math.cos(Q),St=Math.sin(Q),yt=li.x*ft+Ea.x*St,Ot=li.y*ft+Ea.y*St,Ut=li.z*ft+Ea.z*St;q[Ft+nt*3]=it[Z].x+yt*_t,q[Ft+nt*3+1]=it[Z].y+Ot*_t,q[Ft+nt*3+2]=it[Z].z+Ut*_t,ct[Ft+nt*3]=yt,ct[Ft+nt*3+1]=Ot,ct[Ft+nt*3+2]=Ut}}v.geo.attributes.position.needsUpdate=!0,v.geo.attributes.normal.needsUpdate=!0}var{SS:ne,clamp:ts,clamp01:Be,rgb:Ey,mixHex:Ch,lumHex:Pf,lightenHex:Df,INK:Cy,sphereDots:Ry,stroke:Ff,bake:Iy,stampPids:Py,pidAttr:Dy,flattenFace:Fy}=On;var Ih=Jd,Ph=$d,Dh=Qd,$n=i=>new C(i[0],i[1],i[2]),to=new C,Ly=new C,Dv=new ve,hi=new C(1,0,0),Ia=new C(0,1,0);function La(i,t,e,n,s,r,o){let a=rf(i,e,n,s);if(of(a.pos,i,s*.3,1),o!=null)for(let c=1;c<a.pos.length;c+=3)a.pos[c]<o&&(a.pos[c]=o);return af(a,t,s*.6,r)}function Rh(i,t,e,n,s,r={}){let o=[],a=[],c=[],h=new wt,d=t+(s?0:1),f=r.loop?i:i+1;for(let l=0;l<f;l++)for(let p=0;p<d;p++)e(l/i,p/t).toArray(o,o.length),n(l/i,p/t,h),c.push(h.r,h.g,h.b);for(let l=0;l<i;l++)for(let p=0;p<(s?d:d-1);p++)a.push([l*d+p,(l+1)%f*d+p,l*d+(p+1)%d,(l+1)%f*d+(p+1)%d,l,p]);let u=new Me;if(u.setAttribute("position",new ee(o,3)),u.setAttribute("color",new ee(c,3)),u.setIndex(a.flatMap(([l,p,x,g])=>[l,p,x,x,p,g])),u.computeVertexNormals(),r.hard){let l=u.attributes.normal.array,p=[],x=[],g=[],m=[];a.forEach(([v,w,_,P,M,T],S)=>{n((M+.5)/i,(T+.5)/t,h);for(let b of[v,w,_,P])p.push(o[b*3],o[b*3+1],o[b*3+2]),x.push(l[b*3],l[b*3+1],l[b*3+2]),g.push(h.r,h.g,h.b);m.push(S*4,S*4+1,S*4+2,S*4+2,S*4+1,S*4+3)}),u.dispose(),u=new Me,u.setAttribute("position",new ee(p,3)),u.setAttribute("normal",new ee(x,3)),u.setAttribute("color",new ee(g,3)),u.setIndex(m)}return u}function Fh(i,t){let e=t&&t.kind?{neck:t}:t||{},n=e.neck||null,s=i,r=s.colors,o=s.marks||{},a=ef(1),c=gt=>new wt(gt),h=Mh(s),{UP:d,HR:f,HEAD:u,BC:l,BR:p,S0:x,MID:g,HN_R:m,LEGS:v}=h,{RING:w,RU:_,ringPt:P,ringOut:M,ringTan:T}=h.WEAR,S=h.drapeD,b=new ge;b.name="uchinoko3d";let y=r.chest===r.body?Df(r.body,Pf(r.body)>.7?0:.1):r.chest,E=r.face===r.main?Df(r.main,Pf(r.main)>.7?0:.16):r.face,I=r.chest!==r.body?Ch(r.body,r.chest,.5):r.body,D=r.body!==r.main&&r.chest!==r.body&&r.paws!==r.body,L=D?r.main:r.body,z={main:c(r.main),body:c(r.body),face:c(r.face),chest:c(y),paws:c(r.paws),muzzle:c(E),ruff:c(I),tail:c(r.tail)},B={};for(let gt of["stripes","spots","patchL","patchR","brows","mask","saddle"])o[gt]&&(B[gt]=c(o[gt]));let it=a.group(b,0,0,0,"chest"),q=a.group(b,0,0,0,"pelvis"),ct=a.group(b,0,0,0,"neck"),Z=v.map((gt,Gt)=>a.group(b,0,0,0,"paw"+Gt)),_t=h.ruff==="none"?it:ct,Ft=Sf({kit:a,root:b,L:s,Z:h,col:z,hex:{chest:y,muzzle:E},M:B}),{head:nt,eyes:Q,ears:ft,tongue:St,mouthW:yt,mouthO:Ot,blush:Ut,brow:Zt}=Ft,jt=La(h.manePuff,h.maneSmooth,[-.52,.2+d,-.32],[.52,.8+d,.62],cr.mane,h.COL?(gt,Gt,zt,de,be,xe,Dt)=>{Dt.copy(z.body).lerp(z.ruff,(h.ruff==="big"?0:.7)+(h.ruff==="big"?1:.3)*ne(zt,-.05,.25)),h.maneV&&Dt.multiplyScalar(h.maneV(gt,Gt,zt))}:(gt,Gt,zt,de,be,xe,Dt)=>{Dt.copy(D?z.main:z.body).lerp(z.chest,.9*ne(xe,.45,.85)*(1-ne(Math.abs(gt),.11,.2)))}),xt=a.add(ct,jt,a.skin);xt.name="mane",xt.userData.pid=fn.torso;let vt=n&&n.kind==="scarf"?n.p||{}:null,N=[];if(vt){let gt=(vt.tri||[vt.c,vt.c,vt.c]).map(V=>new wt(V)),Gt=51,zt=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],de=new C,be=new C,xe=Rh(zt.length,Gt*3,(V,j)=>{let[J,H]=zt[Math.round(V*zt.length)%zt.length],Tt=j*Math.PI*2,Nt=(H?-.014:.011+.006*(1-J*J))-.1*J*w.hb;return P(Tt,be).addScaledVector(M(Tt,de),Nt).addScaledVector(_,J*w.hb).clone()},(V,j,J)=>J.copy(gt[Math.floor(j*Gt+1e-6)%3]),!0,{loop:!0,hard:!0}),Dt=a.add(_t,xe,a.cloth);Dt.name="band",Dt.userData.pid=fn.band;let fe=.52,Ht=P(fe).addScaledVector(M(fe),.034).addScaledVector(_,-.012),ce=T(fe),qe=M(fe),yn=a.add(_t,a.sphere,a.std(vt.c||"#ffffff"),Ht.x,Ht.y,Ht.z,.052,.047,.04);yn.quaternion.setFromRotationMatrix(new se().makeBasis(ce,_,qe)),yn.userData.pid=fn.knot;let R=[0,0,0,0,0];[[.25,.25,.085,fn.endA,.012],[-.32,.19,.078,fn.endB,0]].forEach(([V,j,J,H,Tt],Nt)=>{let Wt=[],Qt=[],qt=Ht.clone().addScaledVector(_,-.02).addScaledVector(qe,.012),Yt=new C(0,-1,0).addScaledVector(qe,.5).addScaledVector(ce,V).normalize();for(let Ue=0;Ue<=14;Ue++){Ue&&(qt.addScaledVector(Yt,j/14),Yt.lerp(to.set(0,-1,0).addScaledVector(ce,V*.35),.3).normalize());for(let Ie=0;Ie<4;Ie++){let en=S(qt.x,qt.y,qt.z)-(.03+Tt);Ji(S,qt.x,qt.y,qt.z,.008,R),en<0&&qt.addScaledVector(to.set(R[0],R[1],R[2]),-en)}Ji(S,qt.x,qt.y,qt.z,.02,R),Wt.push(qt.clone()),Qt.push(new C(R[0],R[1],R[2]))}let le=a.group(_t,Ht.x,Ht.y,Ht.z,"scarf-end"+Nt),te=Ue=>Ly.subVectors(Wt[Math.min(14,Ue+1)],Wt[Math.max(0,Ue-1)]).normalize(),oe=Ue=>{let Ie=te(Ue).clone(),en=new C().crossVectors(Ie,Qt[Ue]).normalize(),Ae=new C().crossVectors(en,Ie).normalize();return{t:Ie,w:en,n:Ae}},Le=Wt.map((Ue,Ie)=>oe(Ie)),pe=Ue=>J*(.6+.4*ne(Ue,0,.3))*.5,Jt=Rh(14,8,(Ue,Ie)=>{let en=Math.round(Ue*14),Ae=Math.round(Ie*8)%8,Mn=Ae>=4,Ei=Mn?(7-Ae)/3:Ae/3,pn=Le[en];return Wt[en].clone().sub(Ht).addScaledVector(pn.w,(Ei*2-1)*pe(Ue)).addScaledVector(pn.n,(Mn?-.006:.006)+.008*Math.sin(Ei*Math.PI)*(Mn?0:1))},(Ue,Ie,en)=>en.copy(gt[[1,2,0][Math.floor(Ue*j/.04)%3]]),!0,{hard:!0}),on=a.add(le,Jt,a.cloth);on.userData.pid=H;let Se=a.plain(vt.tri?vt.tri[0]:Ch(vt.c,"#2A1E2A",.3)),vn=Le[14];for(let Ue of[-.6,0,.6]){let Ie=Wt[14].clone().sub(Ht).addScaledVector(vn.w,Ue*pe(1)),en=Ie.clone().addScaledVector(vn.t,.034);Ff(a,le,[Ie.toArray(),en.toArray()],.008,Se).userData.pid=H}le.userData.pid=H,N.push({g:le,ax:0,az:0,vx:0,vz:0,len:j})})}let Bt=_f({kit:a,head:nt,neckG:_t,HR:f,eyes:Q,sheet:Rh,ringPt:P,ringOut:M,ringTan:T,RU:_,RING:w,maneSmooth:S,hang:_t===it},{head:e.head,face:e.face,neck:n&&n.kind!=="scarf"?n:null});if(Bt.hideEars&&s.ear!=="pointy"&&s.ear!=="big")for(let gt of ft)gt.floppy||(gt.g.visible=!1);let pt=Cf({kit:a,root:b,pelvisG:q,L:s,Z:h,col:z,M:B,sdfMesh:La}),Et=pt.tailG,Ct=a.plain(Ch(r.paws,Cy,.36));v.forEach((gt,Gt)=>{if(Z[Gt].userData.pid=fn.torso,!gt.hind)for(let zt of[-1,1]){let de=[.62,.3,-.02,-.3].map(be=>{let xe=zt*.34,Dt=Math.sqrt(Math.max(0,1-xe*xe-be*be));return[gt.paw[0]+xe*gt.pawR[0],gt.paw[1]+be*gt.pawR[1],gt.paw[2]+Dt*gt.pawR[2]+.0015]});Ff(a,Z[Gt],de,.0048,Ct)}}),Py(b),Iy(b,new Set([b,it,ct,q,Et,nt,yt,Ot,Ut,Zt,...Z,...Q,...Q.flatMap(gt=>Object.values(gt.userData.parts)),...ft.map(gt=>gt.g),...N.map(gt=>gt.g),...Bt.pivots]),new Set([St])),Fy(nt,f);let Xt=h.ruff==="none"?[.5,.62]:[.36,.52],Rt=B.spots?Ry(34,1.7).filter(gt=>gt[1]>-.4):[],F=!D&&!B.saddle&&!o.bodyPatch&&!B.stripes&&!B.spots&&r.paws===L&&!h.coatV&&(h.ruff==="big"||y===r.body),A=[0,0,0],Y=(gt,Gt,zt,de)=>((Gt-gt.j0[0])*(gt.j1[0]-gt.j0[0])+(zt-gt.j0[1])*(gt.j1[1]-gt.j0[1])+(de-gt.j0[2])*(gt.j1[2]-gt.j0[2]))/(gt.a*gt.a),ot=(gt,Gt,zt,de)=>gt.hind||h.ruff==="big"?1:ne(Y(gt,Gt,zt,de),.1,.6),X=(gt,Gt,zt,de)=>ne(Y(gt,Gt,zt,de),-.08,.1),O=(gt,Gt,zt,de,be,xe,Dt)=>{let fe=1-ne(Math.abs(gt),.11,.2),Ht=Gt-d,ce=Math.max(ne(-be,.45,.85)*ne(Ht,.1,.17)*fe,ne(xe,.45,.85)*(1-ne(Ht,Xt[0],Xt[1]))*ne(Ht,.16,.22)*fe);if(F){Dt.copy(z.body).lerp(z.chest,.9*ce);return}let qe=h.coreD(gt,Gt,zt),yn=1,R=0;for(let te=0;te<4;te++){let oe=h.legD(v[te],gt,Gt,zt);oe<yn&&(yn=oe,R=te)}let V=ne(qe-yn,-.035,.03),j=R<2&&h.ruff!=="big"?(1-ne(yn-qe,.035,.08))*X(v[R],gt,Gt,zt):0,J=(1-V)*(1-j),H=(gt-l[0])/p[0],Tt=(Gt-l[1])/p[1],Nt=(zt-l[2])/p[2],Kt=Math.sqrt(H*H+Tt*Tt+Nt*Nt)||1,Wt=H/Kt,Qt=Tt/Kt,qt=Nt/Kt;Dt.copy(z.body);let Yt=0,le=0;if(D||B.saddle){for(let te of v)te.hn&&(Yt=Math.max(Yt,1-ne(Kn(gt-te.hn[0],Gt-te.hn[1],zt-te.hn[2],m[0],m[1],m[2]),.02,.09)));V>0&&v[R].hind&&(h.legParts(v[R],gt,Gt,zt,A),le=V*(1-ne(A[0]-A[1],-.03,.03)))}if(D){let te=qt-.15,oe=.07-(te<0?.58:.46)*te*te,Le=ne(Qt-oe,-.1,.1)*(1-ne(qt,.45,.75)*(1-ne(Math.abs(Wt),.3,.55)))*J;Dt.lerp(z.main,1-Math.max(Le,Yt,le))}if(B.saddle){let te=Math.max(0,-qt-.2),oe=.25-.8*te*te;Dt.lerp(B.saddle,Math.max(ne(Qt-oe,-.13,.13)*(1-ne(qt,.62,.9))*J,Yt,le))}if(o.bodyPatch){let te=(oe,Le,pe,Jt)=>{let on=Math.cos(Jt*Math.PI/180);return ne((Wt*oe+Qt*Le+qt*pe)/Math.hypot(oe,Le,pe),on-.05,on+.05)*J};B.patchR&&(Dt.lerp(B.patchR,te(.8,.3,.1,36)),Dt.lerp(B.patchR,te(-.45,.65,-.6,22))),B.patchL&&(Dt.lerp(B.patchL,te(-.8,-.12,-.5,27)),Dt.lerp(B.patchL,te(-.75,-.3,.45,18)))}if(Dt.lerp(z.chest,.9*ce*(1-j)),B.stripes){let te=ne(Qt,-.3,-.05)*(1-ne(qt,.42,.62))*(1-ne(-qt,.72,.9)*(1-ne(Qt,.35,.6))),oe=qt*3.1-.28*(1-Qt)*(1-Qt),Le=1-ne(Math.abs((oe%1+1)%1-.5),.16,.24),pe=(1-ne(Math.abs(Wt),.07,.12))*ne(Qt,.8,.88)*(1-ne(qt,.5,.7));if(Dt.lerp(B.stripes,Math.max(Le*te,pe)*J),!h.short&&V>0){let Jt=v[R],on=(Jt.j0[1]-Gt)/(Jt.j0[1]-Qi);Dt.lerp(B.stripes,Math.max(1-ne(Math.abs(on-.6),.035,.06),1-ne(Math.abs(on-.76),.035,.06))*V)}}if(B.spots){let te=0;for(let oe of Rt){let Le=1-(Wt*oe[0]+Qt*oe[1]+qt*oe[2]);te=Math.max(te,1-ne(Le,.008,.016))}Dt.lerp(B.spots,te*(1-ne(qt,.5,.7))*J)}r.paws!==L&&V>0&&(h.legParts(v[R],gt,Gt,zt,A),Dt.lerp(z.paws,V*ne(A[1]-A[2],-.02,.025))),h.coatV&&Dt.multiplyScalar(1-(1-h.coatV(gt,Gt,zt))*J)},et=La(h.torsoPuff,h.torsoSmooth,[-.46,-.03,-.54+Math.min(0,h.zb)],[.46,.72+d,.46],cr.torso,O,.0015),st=et.attributes.position.count,ut=et.attributes.position.array,Mt=new Uint16Array(st*4),lt=new Float32Array(st*4),bt=16,dt=new Float32Array(bt),It=[0,0,0],G=[9,9,9,9];for(let gt=0;gt<st;gt++){let Gt=ut[gt*3],zt=ut[gt*3+1],de=ut[gt*3+2];dt.fill(0);let be=h.coreD(Gt,zt,de),xe=0;for(let Ht=0;Ht<4;Ht++)G[Ht]=Gt>0!=v[Ht].s>0&&Math.abs(Gt)>.1?9:(h.legParts(v[Ht],Gt,zt,de,It),wn(wn(It[0],It[1],.02),It[2],.03));if(v.forEach((Ht,ce)=>{if(G[ce]>8)return;h.legParts(Ht,Gt,zt,de,It);let qe=G[ce],yn=1;for(let Tt=0;Tt<4;Tt++)Tt!==ce&&(yn*=ne(G[Tt]-qe,-.02,.02));let R=ne(be-qe,-.035,.03)*yn,V=0;R*=ot(Ht,Gt,zt,de),Ht.hn&&(V=1-ne(Kn(Gt-Ht.hn[0],zt-Ht.hn[1],de-Ht.hn[2],m[0],m[1],m[2]),-.03,.05));let j=ne(It[0]-It[1],-.03,.03),J=ne(It[1]-It[2],-.02,.025),H=2+ce*3;dt[H]=R*(1-j),dt[H+1]=R*j*(1-J),dt[H+2]=R*j*J,xe+=dt[H]+dt[H+1]+dt[H+2],Ht.hn&&(dt[12+ce]=V*(1-R),xe+=dt[12+ce])}),xe>1){for(let Ht=2;Ht<bt;Ht++)dt[Ht]/=xe;xe=1}let Dt=1-ne(de+h.back,-.17,.06);dt[0]=(1-xe)*(1-Dt),dt[1]=(1-xe)*Dt;let fe=0;for(let Ht=0;Ht<4;Ht++){let ce=0;for(let qe=1;qe<bt;qe++)dt[qe]>dt[ce]&&(ce=qe);Mt[gt*4+Ht]=ce,lt[gt*4+Ht]=dt[ce],fe+=dt[ce],dt[ce]=-1}for(let Ht=0;Ht<4;Ht++)lt[gt*4+Ht]=Math.max(0,lt[gt*4+Ht])/fe}et.setAttribute("skinIndex",new Ce(Mt,4)),et.setAttribute("skinWeight",new Ce(lt,4)),Dy(et,fn.torso);let tt=[],at=gt=>{let Gt=new Er;return Gt.name=gt,b.add(Gt),tt.push(Gt),Gt},ht=at("b-chest"),U=at("b-pelvis"),rt=v.map((gt,Gt)=>({L:gt,upper:at("b-up"+Gt),lower:at("b-low"+Gt),paw:at("b-paw"+Gt),j0:$n(gt.j0),j1:$n(gt.j1),j2:$n(gt.j2),dirU:$n(gt.j1).sub($n(gt.j0)).normalize(),dirL:$n(gt.j2).sub($n(gt.j1)).normalize(),pole:$n(gt.pole),home:$n(gt.j2)})),W=[at("b-hn2"),at("b-hn3")];b.updateMatrixWorld(!0);let $=new Jo(tt),k=new tr(et,a.skin);k.name="torso",k.castShadow=!0,k.receiveShadow=!1,k.frustumCulled=!1,b.add(k),k.bind($,new se);let K=[];for(let gt=0;gt<st;gt++){let Gt=ut[gt*3],zt=ut[gt*3+1],de=ut[gt*3+2];de<l[2]&&h.coreD(Gt,zt,de)<.015&&K.push(Gt,zt,de)}let mt=.1,Pt=gt=>{let Gt=new ve().setFromAxisAngle(hi,-gt),zt=new ve().setFromAxisAngle(hi,-(gt+mt)),de=g.clone().sub(x).applyQuaternion(Gt).add(x),be=9;for(let xe=0;xe<K.length;xe+=3)to.set(K[xe],K[xe+1],K[xe+2]).sub(g).applyQuaternion(zt).add(de),to.y<be&&(be=to.y);return be},Lt=0,Vt=1.2;for(let gt=0;gt<22;gt++){let Gt=(Lt+Vt)/2;Pt(Gt)>.012?Lt=Gt:Vt=Gt}let $t=Lt,ie=.4,Oe=Math.max(0,.012-Pt($t+ie)),Ke=v.map(gt=>{if(!gt.hind)return[gt.s*.09*h.kx,Qi,gt.foot[2]-.005];let Gt=new ve().setFromAxisAngle(hi,-$t),zt=new ve().setFromAxisAngle(hi,-($t+mt)),de=g.clone().sub(x).applyQuaternion(Gt).add(x),be=$n(gt.j0).sub(g).applyQuaternion(zt).add(de);return h.reach(be.toArray(),[gt.s*(Math.abs(be.x)+.155*h.kleg),Qi,be.z+.17*h.kleg],h.lenH)});{let gt=new ve().setFromAxisAngle(hi,-$t),Gt=new ve().setFromAxisAngle(hi,-($t+mt)),zt=g.clone().sub(x).applyQuaternion(gt).add(x);Rf(pt,$n(h.TAIL_PIVOT).sub(g).applyQuaternion(Gt).add(zt),new C(h.TAIL_PIVOT[0],h.TAIL_PIVOT[1]-h.lieDrop,h.TAIL_PIVOT[2]))}return nf(b,a.ink),b.userData.height=.33+d,b.userData.ink=a.ink,b.userData.flats=a.flats,b.userData.size={H:.33+d,BW:p[0],BH:p[1],BL:p[2],HR:f,headY:u[1],headZ:u[2],top:u[1]+f[1]+.2,fit:h.fit,mouth:Ft.mouthAt,topY:Math.max(.36,Ft.earTop-.11)},b.userData.rig3={Z:h,head:nt,eyes:Q,ears:ft,tongue:St,tongue0:St.position.clone(),lickK:Ft.lickK,mouthAt:Ft.mouthAt,mouthW:yt,mouthO:Ot,blush:Ut,brow:Zt,chestG:it,pelvisG:q,neckG:ct,pawG:Z,tailG:Et,tail:pt,ends:N,hang:Bt.hang,hangK:_t===it?Oy:0,bChest:ht,bPelvis:U,legRig:rt,hnBones:W,skeleton:$,skin:k,sitC:$t,sitP:mt,sitFoot:Ke,begA:ie,begLift:Oe,lieDrop:h.lieDrop,seed:Ey(r.main)[0]%17/10,st:null},Na(b,0,0,{sit:0}),b}function Ua(i){let t=i.userData.rig3;t&&t.skeleton&&t.skeleton.dispose(),Kd(i)}var hr=.58,Uy=[0,.5,.56,.06],Xe=new C,Fe=new C,Pa=new C,Qn=new C,jn=new C,eo=new C,re=new C,Ai=new ve,Ts=new ve,Da=new ve,Fa=new ve,no=new C,Ny=new C,By=new C,zy=.5,Oy=.5,ze=(i,t,e)=>i+(t-i)*e;function ky(i){return{phi:0,v:0,dropF:0,dropH:0,legs:i.legRig.map(t=>({p:t.home.clone(),sw:null,cyc:-1,lift:0,pitch:0})),bounce:0,bounceV:0,lastBy:0,wagT:0}}function Vy(i,t,e,n,s,r,o){let a=Math.max(1,Math.ceil(o/.012)),c=o/a;for(let h=0;h<a;h++)i[e]+=(-s*s*(i[t]-n)-2*r*s*i[e])*c,i[t]+=i[e]*c}function Na(i,t,e,n={}){let s=i.userData.rig3;if(!s)return;let r=s.Z,o=r.S0,a=r.MID,c=r.kleg,h=s.st||(s.st=ky(s)),d=!!n.calm,f=d?0:t;e=ts(e||0,0,.1);let u=Be(n.lie),l=Be(n.sit)*(1-u),p=Be(n.sleep),x=n.happy||0,g=Math.max(0,n.air||0),m=ne(g,.03,.14),v=Be(n.crouch),w=Be(n.land),_=(1-l)*(1-u),P=Be(n.beg)*l,M=Be(n.bow)*_*(1-m),T=Be(n.headDrop)*(1-m),S=Be(n.sad),b=Be(n.wag),y=Be(n.free),E=Be(n.curl),I=Be(n.pawUp),D=Be(n.pawHigh),L=n.pawSide?1:0,z=Be(n.scratch)*l,B=Be(n.tailUp),it=Be(n.tailBack),q=Be(n.groom)*l,ct=ts(n.wipe||0,0,1.2),Z=Be(n.nib),_t=n.dx||0,Ft=n.dz||0,nt=n.dth||0,Q=Math.cos(nt),ft=Math.sin(nt),St=e>0?_t/e:0,yt=e>0?Ft/e:0,Ot=e>0?nt/e:0,Ut=Math.hypot(St,yt),Zt=Ut+Math.abs(Ot)*.2;h.v+=(Ut-h.v)*(1-Math.exp(-e*10));let jt=_<.5||m>.5||y>.5,xt=Zt>.05&&!jt,vt=ts(Zt/r.STRIDE,1.5,r.FMAX);xt&&(h.phi+=vt*e);let N=0;for(let k of h.legs)k.sw&&N++;let Bt=k=>{let K=k.x-_t,mt=k.z-Ft;k.x=K*Q-mt*ft,k.z=K*ft+mt*Q};h.legs.forEach((k,K)=>{let mt=s.legRig[K].home;k.sw?Bt(k.sw.from):Bt(k.p);let Pt=h.phi+Uy[K],Lt=Math.floor(Pt),Vt=Pt-Lt;if(!k.sw){let $t=Math.hypot(k.p.x-mt.x,k.p.z-mt.z);(xt?Vt>=hr&&k.cyc!==Lt||$t>r.FAR:$t>.02&&N===0)?(k.sw={t:0,dur:xt?Math.max(.1,(1-(Vt>=hr?Vt:hr))/vt):.15,from:k.p.clone(),lift:(xt?.034+.04*Be(h.v/.8):.026)*r.LIFT},k.cyc=Lt,N++):(k.pitch=xt?.3*ne(Vt,hr-.1,hr):0,k.lift=0)}if(k.sw){let $t=k.sw;$t.t+=e/$t.dur;let ie=Be($t.t),Oe=ie*ie*(3-2*ie),Ke=0,gt=0;if(xt){let Gt=hr/(2*vt);Ke=(St+Ot*mt.z)*Gt,gt=(yt-Ot*mt.x)*Gt;let zt=Math.hypot(Ke,gt);zt>r.LEAD&&(Ke*=r.LEAD/zt,gt*=r.LEAD/zt)}k.p.x=$t.from.x+(mt.x+Ke-$t.from.x)*Oe,k.p.z=$t.from.z+(mt.z+gt-$t.from.z)*Oe,k.lift=$t.lift*Math.pow(Math.sin(Math.PI*Math.pow(ie,.85)),.9),k.pitch=.55*(1-ie)*Math.sin(Math.PI*Math.pow(ie,.6))+.3*(1-ne(ie,0,.25))-.2*ne(ie,.5,.85)*(1-ne(ie,.88,1)),$t.t>=1&&(k.sw=null,k.lift=0,k.pitch=0)}});let pt=ne(h.v,.04,.35)*_*(1-m),Et=h.phi*Math.PI*2,Ct=d?0:Math.sin(f*(p>.5?1.5:2.3)),Xt=s.sitC*l+s.begA*P,Rt=(s.sitC+s.sitP)*l+s.begA*P,F=Math.cos(Et-.44*Math.PI*2),A=pt*(.012+.014*(1+Math.cos(2*Et-1.04*Math.PI)))*c,Y=-s.lieDrop*u+g-.05*v-.05*Math.sin(Math.PI*w)+.003*Ct*(1-m)-A+s.begLift*P-r.bowDrop*M-.035*T*_;Ai.setFromAxisAngle(hi,-Xt-.04*v+.05*m+.46*M+.1*T*_).premultiply(Da.setFromAxisAngle(Ia,.03*pt*F)),Ts.setFromAxisAngle(hi,-Rt+.06*v-.08*m+.12*M).premultiply(Da.setFromAxisAngle(Ia,-.075*pt*F)),jn.copy(o),jn.x+=.006*pt*Math.sin(Et-.3),jn.y+=Y,jn.z+=-.012*l,eo.copy(a).sub(o).applyQuaternion(Ai).add(jn);let ot=0,X=0;jt||s.legRig.forEach((k,K)=>{let mt=h.legs[K];if(mt.sw)return;let Pt=!k.L.hind,Lt=(k.L.a+k.L.b)*.985;Pt?Xe.copy(k.j0).sub(o).applyQuaternion(Ai).add(jn):Xe.copy(k.j0).sub(a).applyQuaternion(Ts).add(eo);let Vt=(Xe.x-mt.p.x)**2+(Xe.z-mt.p.z)**2,$t=Xe.y-(Qi+Math.sqrt(Math.max(0,Lt*Lt-Vt)));Pt?ot=Math.max(ot,$t):X=Math.max(X,$t)});let O=1-Math.exp(-e*28);h.dropF+=(Math.min(.06,ot)-h.dropF)*O,h.dropH+=(Math.min(.06,X)-h.dropH)*O,jn.y-=h.dropF,eo.y-=h.dropH,s.bChest.quaternion.copy(Ai),s.bChest.position.copy(jn).sub(re.copy(o).applyQuaternion(Ai)),s.bPelvis.quaternion.copy(Ts),s.bPelvis.position.copy(eo).sub(re.copy(a).applyQuaternion(Ts)),s.chestG.position.copy(s.bChest.position),s.chestG.quaternion.copy(Ai),s.pelvisG.position.copy(s.bPelvis.position),s.pelvisG.quaternion.copy(Ts);let et=s.head,st=.13*p;Fa.setFromAxisAngle(hi,-zy*Xt-.04*v+.05*m+.2*M+.3*T).premultiply(Da.setFromAxisAngle(Ia,.03*pt*F)),no.copy(r.RC).sub(o).applyQuaternion(Ai).add(jn),no.y-=.07*p+.07*T,no.z+=.02*p+.03*T,s.neckG.quaternion.copy(Fa),s.neckG.position.copy(no).sub(re.copy(r.RC).applyQuaternion(Fa)),re.copy(r.HEAD_RC).applyQuaternion(Fa).add(no);let ut=Be(n.chew),Mt=Math.sin(f*19);et.position.set(re.x*.5,re.y-(st-.07*p)+.004*Ct-.15*T+.008*ut*Mt,re.z+.03*p+.07*T),n.headOff&&(et.position.x+=n.headOff[0],et.position.y+=n.headOff[1],et.position.z+=n.headOff[2]),et.rotation.set((n.pitch||0)+.028*pt*Math.sin(Et*2+.6)+.1*p+.05*v-.06*m+.62*T+.1*S+.03*ut*Mt+(pt>.1?0:.012*Math.sin(f*1.65)),n.yaw||0,(n.roll||0)+(pt>.1||p>.1?0:.03*Math.sin(f*1.34))),q>0&&(et.position.y-=r.groomDip*q,et.rotation.x+=r.groomNod*q),s.legRig.forEach((k,K)=>{let mt=h.legs[K],Pt=k.L,Lt=!Pt.hind;Lt?Xe.copy(k.j0).sub(o).applyQuaternion(Ai).add(jn):Xe.copy(k.j0).sub(a).applyQuaternion(Ts).add(eo);let Vt=mt.pitch;if(Fe.set(mt.p.x,Qi+mt.lift+Math.max(0,.1*Math.sin(mt.pitch)),mt.p.z),Qn.copy(k.pole),l>0){let zt=s.sitFoot[K];Fe.x=ze(Fe.x,zt[0],l),Fe.z=ze(Fe.z,zt[2],l),Fe.y=ze(Fe.y,zt[1],l)+.03*Math.sin(Math.PI*l),Lt||Qn.lerp(re.set(Pt.s*.6,.7,.2),l)}if(u>0){let zt=r.LIE_FOOT[K];Fe.x=ze(Fe.x,zt[0],u),Fe.z=ze(Fe.z,zt[2],u),Fe.y=ze(Fe.y,zt[1],u),Lt?Qn.lerp(re.set(Pt.s*.3,.9,.3),u):Qn.lerp(re.set(Pt.s*.9,.35,0),u)}if(Lt&&P>0&&(re.set(Pt.s*r.BEG_PAW[0],r.BEG_PAW[1]+r.UP,r.BEG_PAW[2]).sub(o).applyQuaternion(Ai).add(jn),re.y+=.03*Math.sin(f*9+(Pt.s>0?0:Math.PI))*ts(n.paw||0,0,3),Fe.lerp(re,P),Vt=ze(Vt,1.05,P),Qn.lerp(re.set(Pt.s*r.BEG_POLE[0],r.BEG_POLE[1],r.BEG_POLE[2]),P)),Lt&&M>0&&(Fe.z+=.15*c*M,Fe.x+=Pt.s*.02*M),y>0){let zt=E*Be(n.paw)*Math.sin(f*7+(Pt.s>0?0:Math.PI)+(Lt?0:1.3));Lt?re.set(Xe.x+Pt.s*.03*E,Xe.y-ze(.33,.2,E)*c+.03*zt,Xe.z+ze(.07,.14,E)*c+.025*zt):re.set(Xe.x+Pt.s*.09*E,Xe.y-ze(.35,.21,E)*c+.015*zt,Xe.z+ze(-.06,.1,E)*c+.01*zt),Fe.lerp(re,y),Vt=ze(Vt,ze(.3,.95,E),y),Lt?Qn.lerp(re.set(Pt.s*.2,-.2,1),y):Qn.lerp(re.set(Pt.s*.3,.1,-1),y)}let $t=1;if(!Lt&&Pt.s>0&&z>0){let zt=d?0:Math.sin(f*30);$t=1+r.scrBig*z,re.set(r.scrAt[0],r.scrAt[1]+.05*zt,r.scrAt[2]+.03*Math.cos(f*30)),Fe.lerp(re,z),Vt=ze(Vt,-.5,z),Qn.lerp(re.set(.6,-.3,-.6),z)}m>0&&(re.copy(Xe),re.y-=(Lt?.25:.24)*c,re.z+=(Lt?.11:-.12)*c,Fe.lerp(re,m),Vt=ze(Vt,Lt?.5:.65,m)),Lt&&K===L&&I>0&&(re.set(Xe.x+Pt.s*ze(.07,.2,D)*c,Xe.y+ze(-.02,.25,D)*c,Xe.z+ze(.33,.14,D)*c),Fe.lerp(re,I),Vt=ze(Vt,ze(.15,-1.1,D),I),Qn.lerp(re.set(Pt.s*.5,-.8,.3),I));let ie=1,Oe=k.dirU,Ke=k.dirL,gt=1,Gt=1;if(Lt&&K===0&&q>0){let zt=r.HR,de=s.mouthAt,be=Math.min(1,ct),xe=ze(.03,.11,be)+.02*Math.max(0,ct-1),Dt=ze(de[1]-.035,-.01,be)+.05*Math.max(0,ct-1),fe=zt[2]*Math.sqrt(Math.max(.05,1-(xe/zt[0])**2-(Dt/zt[1])**2));re.set(xe,Dt+.02*Z,ze(de[2]+.03,fe+.045,be)+.03*Math.sin(Math.PI*be)).applyQuaternion(et.quaternion).add(et.position),Fe.lerp(re,q),Vt=ze(Vt,-1.4+et.rotation.x,q),Qn.lerp(re.set(.7,-.6,.25),q),ie=ts(Xe.distanceTo(Fe)/((Pt.a+Pt.b)*.94),1,2.2),ie>1&&(Oe=Ny.set(k.dirU.x,k.dirU.y*ie,k.dirU.z),gt=Oe.length(),Oe.multiplyScalar(1/gt),Ke=By.set(k.dirL.x,k.dirL.y*ie,k.dirL.z),Gt=Ke.length(),Ke.multiplyScalar(1/Gt))}if(re.copy(Fe),vh(Xe,Fe,Pt.a*$t*gt,Pt.b*$t*Gt,Qn,Pa),mt.err=re.distanceTo(Fe),k.upper.scale.set($t,$t*ie,$t),k.lower.scale.set($t,$t*ie,$t),k.paw.scale.setScalar($t),k.upper.quaternion.setFromUnitVectors(Oe,re.subVectors(Pa,Xe).normalize()),re.copy(k.j0).multiplyScalar($t),re.y*=ie,k.upper.position.copy(Xe).sub(re.applyQuaternion(k.upper.quaternion)),!Lt){let zt=s.hnBones[K-2],de=1+.36*l;zt.quaternion.copy(Ts).slerp(k.upper.quaternion,.35),zt.scale.setScalar(de),zt.position.copy(Xe).sub(re.copy(k.j0).multiplyScalar(de).applyQuaternion(zt.quaternion)),zt.position.x+=Pt.s*.07*r.kx*l}k.lower.quaternion.setFromUnitVectors(Ke,re.subVectors(Fe,Pa).normalize()),re.copy(k.j1).multiplyScalar($t),re.y*=ie,k.lower.position.copy(Pa).sub(re.applyQuaternion(k.lower.quaternion)),k.paw.quaternion.setFromAxisAngle(hi,Vt),!Lt&&l>0&&k.paw.quaternion.premultiply(Da.setFromAxisAngle(Ia,Pt.s*.32*l)),k.paw.position.copy(Fe).sub(re.copy(k.j2).multiplyScalar($t).applyQuaternion(k.paw.quaternion)),s.pawG[K].position.copy(k.paw.position),s.pawG[K].quaternion.copy(k.paw.quaternion),s.pawG[K].scale.setScalar($t)});let lt=Y-h.dropF,bt=e>0?ts((lt-h.lastBy)/e,-3,3):0;h.lastBy=lt,Vy(h,"bounce","bounceV",d?0:-bt*.05,16,.32,e);let dt=s.tail,It=x>.3||b>.3,G=Be(n.tailSway),tt=(It?7.4:pt>.5?6:3.4)*dt.hz;h.wagT+=e*(G>0?ze(tt,Math.max(tt,2.6),G):tt)*(d?0:1);let at=(1-.9*p)*(1-.7*S),ht=G>0?Math.sin(h.wagT)*Math.max((It?1:.55)*at,G):Math.sin(h.wagT)*(It?1:.55)*(1-.9*p)*(1-.7*S);If(dt,{thP:Rt,sit:l,lie:u,wAir:m,bounce:h.bounce,sad:S,bow:M,tailUp:B,tailBack:it,roll:Be(n.rolled),wave:ht,calm:d,tt:f,phase:h.wagT,amp:Math.max(dt.amp*(It?1:.55)*at,.5*G)*(1-B)}),s.ears.forEach((k,K)=>{let mt=K?1:-1,Pt=n.ear?Math.sin(n.ear*Math.PI*5)*.24*(1-n.ear):0;if(k.floppy){let Lt=ts(h.bounce*2.6+pt*.05*(1+Math.sin(Et*2+K*1.3))+.3*m,-.02,.7);k.g.rotation.set(k.rx+pt*.07*Math.sin(Et*2+.5+K)-.05*S,k.ry,k.rz+mt*Lt+(K===0?Pt*.5:0)+mt*.012*(1+Math.sin(f*1.1+K)))}else k.g.rotation.set(k.rx-h.bounce*2.2-.22*S,k.ry,k.rz+(K===0?Pt:0)-mt*(x>.5?.07:0)-mt*.3*S+mt*.02*Math.sin(f*1.1+K))});let U=s.hangK*Xt;s.ends.forEach((k,K)=>{let mt=ts(h.bounce*3.2+pt*.05*Math.sin(Et*2+K)+.5*m,-.03,.9);k.g.rotation.set(-mt*.8+U,0,mt*.5+pt*.04*Math.sin(Et+K*1.3))});for(let k of s.hang)k.rotation.x=U;let rt=d?0:Math.max(0,1-Math.abs((f+s.seed)%4.3-3.6)/.11),W=p>.5||n.eyes==="closed"?"closed":x>.5||n.eyes==="happy"||n.eyes==="smile"?"happy":"open",$=p>.5?!1:ut>.5?Mt>.1:(n.mouth||0)>.5||W==="happy"&&(x>.5||n.eyes==="happy");for(let k of s.eyes){let K=k.userData.parts;K.open.visible=W==="open",K.happy.visible=W==="happy",K.closed.visible=W==="closed",K.open.scale.y=1-.92*rt}if(s.mouthW.visible=!$,s.mouthO.visible=$,s.blush.visible=W==="happy",s.brow&&(s.brow.visible=S>.5&&W==="open"),s.tongue){let k=Be(n.lick),K=s.tongue,mt=s.tongue0,Pt=s.lickK||1;if(K.visible=k>0&&k<1?!0:(!!n.pant&&W!=="closed"||!!n.tongue)&&!$,k>0&&k<1){let Lt=Math.pow(Math.sin(Math.PI*k),.6),Vt=Math.sin((k-.5)*Math.PI*1.15);K.position.set(mt.x+.055*Vt*Lt*Pt,mt.y+.042*Lt*Pt,mt.z+.03*Lt*Pt),K.rotation.set(.45-.85*Lt,0,-.7*Vt*Lt)}else q>0&&n.tongue?(K.position.set(mt.x+.012,mt.y-.006-.016*(1-Z),mt.z+.014),K.rotation.set(.8,0,0)):(K.position.copy(mt),K.rotation.set(.45,0,0))}}function Lh(i,t,e,n){let s=i.userData.rig3.Z,r=s.BC[1]-s.lieDrop*e,o=Math.sin(t),a=Math.cos(t),c=(1-a)/2,h=r+(.06*o*o+.075*c*c)*e;return n.x=r*o,n.y=h-r*a,n.head[0]=.06*o*e,n.head[1]=-.5*c*e,n.head[2]=.2*c*e,n}var Gy={makeShape:Mh,sdfMesh:La,CELL:cr};var Nf=i=>!!i&&typeof i=="object",Ba={bsit:1,bup:1,bdown:1},Lf={sit:1,down:1,sleep:1,side:1,beg:1,cheer:1,lean:1},Hy=[0,-.14,.42],Uf=.5,za=.62,Wy=.6,Xy={sit:1.1,paw:1.6,down:1.5,spin:1,bigjump:.9,high:1.6,roll:1.3,bow:1.4,dance:1.8,bang:2.2,stretch:1.6,punch:1.5},qy=-(Math.PI-.28),Yy=-1.66;function Bf(i,t,e){let n={g:new js,m:null,S:1,u:2.5,v:2.5,yaw:0,want:0,move:null,pose:null,sit:1,lie:0,sleep:0,beg:0,bow:0,drop:0,sad:0,jump:-1,jumpDur:.62,jumpH:1,land:0,spin:0,spinning:!1,lookAt:0,pitch:0,roll:0,ear:0,earAt:5,bedY:0,mv:[0,0,0],tilt:-1,lean:0,leanTo:0,req:null,air:0,gest:null,gestT:0,trick:null,trickT:0,eatT:0,ball:null,shake:0,faceCam:0,first:!0,tint:null,wasBusy:!1,wasHappy:!1,rollA:0,free:0,curl:0,pawUp:0,pawHigh:0,scr:0,tailUp:0,tailBack:0,side:0,groom:0,wipe:0,ro:{x:0,y:0,head:[0,0,0]}};i.add(n.g);let s=new C,r=new C;n.mount=(u,l)=>{n.m&&(Ua(n.m),n.g.remove(n.m),n.m=null),n.g.overrideMaterial=Xr();let p=n.m=Fh(u,l),x=p.userData.size;n.S=ci/(x.fit||x.headY+x.HR[1]+.1),p.scale.setScalar(n.S),n.g.add(p),n.light()},n.light=()=>{if(!n.m)return;let u=Ki.day;Dh(n.m,Ph(new wt(u.hemi[0]),new wt(u.hemi[1]),u.hemi[2],new wt(u.sun[0]),u.sun[1],u.fill)),Ih(n.m,t.tint())};function o(u,l){let p=t.n;for(let x=0;x<2;x++){for(let g of t.obstacles){let m=g.r+Uf,v=u-g.u,w=l-g.v,_=Math.hypot(v,w);if(!(_>=m)){if(_<.35){let P=g.id==="bowl",M=P?g.u-e.cam.position.x:p/2-g.u,T=P?g.v-e.cam.position.z:p/2-g.v,S=Math.hypot(M,T)||1,b=P?1:1-_/.35;v=me(v/(_||1),M/S,b),w=me(w/(_||1),T/S,b),_=Math.hypot(v,w)||1}u=g.u+v/_*m,l=g.v+w/_*m}}u=Ne(u,za,p-za),l=Ne(l,za,p-za)}return[u,l]}function a(u,l){for(let p of t.obstacles){let x=p.r+Uf,g=u-p.u,m=l-p.v,v=Math.hypot(g,m);v<x&&v>.001&&(u=p.u+g/v*x,l=p.v+m/v*x)}return[u,l]}n.moveTo=(u,l,p)=>{let x=n.req&&Math.hypot(u-n.req[0],l-n.req[1])<.05;if(n.req=[u,l],x&&!n.first&&!(p>0))return;let[g,m]=o(u,l),v=Math.hypot(g-n.u,m-n.v);if(n.first||!(p>0)){n.first=!1,n.move=null,v>.02&&(n.u=g,n.v=m,n.m&&n.m.userData.rig3&&(n.m.userData.rig3.st=null));return}if(v<.02){n.move=null;return}let w=p/1e3,_=Math.abs(Yi(Math.atan2(g-n.u,m-n.v),n.yaw)),P=v<.3,M=P?0:Math.min(w*.35,_/7+(n.sit>.5||n.lie>.5?.18:0));n.move={fu:n.u,fv:n.v,tu:g,tv:m,t:0,dur:w,wait:M,small:P,turn:_}},n.event=(u,l)=>{u==="jump"?(c(.62,1),!n.move&&!Ba[n.pose]&&(n.faceCam=1)):u==="tilt"?(n.tilt=0,!n.move&&!Ba[n.pose]&&(n.faceCam=1)):u==="pounce"?c(.42,.45):u==="spin"?(c(1,.7),n.spinning=!0):u==="trick"?(n.trick=l,n.trickT=0,l==="bigjump"?c(.9,1.9):l==="spin"?(c(1,.7),n.spinning=!0):l==="high"&&c(.5,.5,.25),n.faceCam=1):u==="trickEnd"?n.trick===l&&(n.trick=null):u==="face"&&n.lie<.5&&(n.faceCam=1)};function c(u,l,p){n.jump=-(p||0)/u-1e-6,p||(n.jump=0),n.jumpDur=u,n.jumpH=l,n.jumpWait=p||0}n.setLean=u=>{n.leanTo=u==null?0:Ne(u,-1,1)};function h(u){let p=new Dr(.19,3),x=p.attributes.position,g=new Float32Array(x.count*3),m=new wt,v=new Dr(1,0),w=v.attributes.position,_=u?"#F497B0":"#FFFFFF",P=u?"#B5577A":"#2E2A33";for(let T=0;T<x.count;T++){s.fromBufferAttribute(x,T).normalize();let S=0;for(let b=0;b<w.count;b++){let y=s.dot(r.fromBufferAttribute(w,b).normalize());y>S&&(S=y)}m.set(u?Math.sin(s.y*16+s.x*5)>.55?P:_:S>.935?P:_),g[T*3]=m.r,g[T*3+1]=m.g,g[T*3+2]=m.b}v.dispose(),p.setAttribute("color",new Ce(g,3));let M=new De(p,new Wi({vertexColors:!0,roughness:.6}));return M.castShadow=!0,M.receiveShadow=!1,M}n.toy=(u,l,p,x)=>{let g=t.n;if(u==="add"){n.ball&&n.toy("remove");let m=h(!!x),v=e.yawFrom(n.u,n.v),w=Ne(n.u+Math.sin(v)*1.1,.3,g-.3),_=Ne(n.v+Math.cos(v)*1.1,.3,g-.3);i.add(m),m.position.set(w,2.4,_),n.ball={m,fx:w,fz:_,tx:w,tz:_,fy:2.4,t:0,dur:.55,out:-1,roll:0}}else if(u==="to"&&n.ball){let m=n.ball,v=e.yawFrom(l,p);m.fx=m.m.position.x,m.fz=m.m.position.z,m.fy=m.m.position.y,m.tx=Ne(l+Math.sin(v)*.66,.3,g-.3),m.tz=Ne(p+Math.cos(v)*.66,.3,g-.3),m.t=0,m.dur=.8}else u==="remove"&&n.ball&&n.ball.out<0&&(n.ball.out=0)};function d(u){let l=n.ball;if(!l)return!1;if(l.out>=0)return l.out+=u/.3,l.m.scale.setScalar(Math.max(.001,1-l.out)),l.out>=1&&(i.remove(l.m),l.m.geometry.dispose(),l.m.material.dispose(),n.ball=null),!0;if(l.t>=l.dur)return!1;l.t=Math.min(l.dur,l.t+u);let p=l.t/l.dur,x=1-Math.pow(1-p,2.4),g=me(l.fx,l.tx,x),m=me(l.fz,l.tz,x),v=Math.abs(Math.sin(p*Math.PI*2.5))*.75*(1-p)*(1-p),w=Math.hypot(g-l.m.position.x,m-l.m.position.z);return l.m.position.set(g,.19+me(Math.max(0,l.fy-.19),0,Math.min(1,p*3))+v,m),w>1e-4&&Math.hypot(l.tx-l.fx,l.tz-l.fz)>.001&&l.m.rotateOnWorldAxis(s.set(l.tz-l.fz,0,-(l.tx-l.fx)).normalize(),w/.19),!0}n.update=(u,l,p,x)=>{let g=n.m;if(!g)return!1;let m=n.S,v=t.n,w=p.pose||"sit",_=!1,P=!1,M=n.u,T=n.v,S=n.yaw,b=!1;if(w!==n.pose){let Dt=n.pose;n.pose=w,b=!0,Ba[w]?n.want=-Math.PI/2:Lf[w]&&(!Dt||!Lf[Dt])&&(n.faceCam=w==="sleep"?2:1)}n.gest!==(p.gest||null)&&(n.gest=p.gest||null,n.gestT=0,n.gest==="ear"&&(n.ear=.001)),n.gest&&(n.gestT+=u),n.trick&&(n.trickT+=u,n.trickT>(Xy[n.trick]||1.5)+.4&&(n.trick=null));let y=n.move;if(y){y.t+=u;let Dt=ai((y.t-y.wait)/Math.max(.05,y.dur-y.wait)),fe=me(Dt,Br(Dt),.65),Ht=a(me(y.fu,y.tu,fe),me(y.fv,y.tv,fe));n.u=Ht[0],n.v=Ht[1];let ce=y.tu-n.u,qe=y.tv-n.v;!y.small&&Math.hypot(ce,qe)>.1&&(n.want=Math.atan2(ce,qe)),y.t>=y.dur&&(n.u=y.tu,n.v=y.tv,n.move=null),P=!y.small,_=!0}let E=t.obstacles[0],I=p.expr==="eat"&&E&&Math.hypot(n.u-E.u,n.v-E.v)<1.4,D=e.yawFrom(n.u,n.v),L=p.expr==="happy";L&&!n.wasHappy&&!p.busy&&(n.faceCam=n.faceCam||1),n.move||(I?n.want=Math.atan2(E.u-n.u,E.v-n.v):n.ball&&(w==="bow"||w==="stand")&&p.busy?n.want=Math.atan2(n.ball.tx-n.u,n.ball.tz-n.v):!Ba[w]&&(n.sleep<.5||n.faceCam===2)&&(p.busy&&!n.faceCam&&(!n.wasBusy||y||b||Math.abs(Yi(D,n.want))>.9)&&(n.faceCam=1),n.faceCam&&(n.want=D+(n.faceCam===2?Math.sin(l*7.3)>0?.5:-.5:0))),n.faceCam=0),n.wasBusy=!!p.busy,n.wasHappy=L;let z=Yi(n.want,n.yaw),B=!y||y.small,it=B&&Math.abs(z)>Wy,q=B?3.8*(it?1-.85*Math.max(n.sit,n.lie):1):Math.max(4.2,y.turn/Math.max(.12,y.wait)*1.25);n.yaw+=x?z:Ne(z*8,-q,q)*u,Math.abs(z)>.01&&(_=!0);{let Dt=n.u-M,fe=n.v-T,Ht=Math.cos(n.yaw),ce=Math.sin(n.yaw);n.mv[0]=(Dt*Ht-fe*ce)/m,n.mv[1]=(Dt*ce+fe*Ht)/m,n.mv[2]=n.yaw-S}let ct=0,Z=0,_t=0,Ft=0,nt=0,Q=null,ft=0,St=p.expr==="happy"?1:0,yt=p.wag?1:0,Ot=p.expr==="eat"?1:0,Ut=p.expr==="sad"?1:0,Zt=0,jt=null,xt=0,vt=0,N=0,Bt=0,pt=!0,Et=0,Ct=null,Xt=0,Rt=0,F=0,A=0,Y=0,ot=0,X=0,O=0,et=0,st=0,ut=0,Mt=0,lt=0,bt=0,dt=0,It=0,G=0;switch(w){case"sit":case"lean":ct=1;break;case"down":Z=1;break;case"bdown":Z=1,pt=!1;break;case"sleep":Z=1,Bt=1;break;case"side":Z=1,Et=qy,Xt=1,Rt=1,ft=1,X=1,St=1,yt=1,Q=.4,pt=!1;break;case"beg":ct=1,_t=1,ft=1;break;case"cheer":ct=1,_t=1,ft=2,St=1;break;case"bow":Ft=1,yt=1;break;case"bsit":ct=1,pt=!1;break;case"bup":ct=1,pt=!1,Q=-.4;break}(p.sleeping||p.expr==="sleep")&&(Bt=Z?1:Bt),I?(n.eatT+=u,ct=0,_t=0,nt=n.eatT%1.8<.95?1:0,_=!0):n.eatT=0;let tt=n.gest,at=n.gestT,ht=Dt=>Math.sin(Math.PI*ai(at/Dt));if(tt==="look")N=Math.sin(at/1.8*Math.PI*2)*.6,pt=!1;else if(tt==="yawn"){let Dt=ht(1.6);Zt=Dt>.35?1:0,jt=Dt>.5?"closed":null,Q=-.3*Dt}else if(tt==="shake")n.shake=ht(.8),jt=n.shake>.3?"closed":null;else if(tt==="scratch"){let Dt=ht(1.7);Y=Dt>.1?1:0,vt=-.32*Dt,lt=.12*Dt,N=.1*Dt+.02*Math.sin(at*30)*Dt,jt=Dt>.3?"smile":null,et=.06*Dt,pt=!1}else if(tt==="tailup")ot=1;else if(tt==="pant")xt=1,yt=1;else if(tt==="lick")ut=ai(at/.9);else if(tt==="stretch"){let Dt=ht(1.9);Ft=Dt>.25?1:0,jt=Dt>.45?"closed":null}else if(tt==="sniff")nt=ht(1.6)>.2?.9:0,N=.1*Math.sin(at*8),pt=!1;else if(tt==="lookup")Q=-.45*ht(1.3),pt=!1;else if(tt==="groom"){let Dt=at/2.4,fe=(Ht,ce)=>Br(ai((Dt-Ht)/(ce-Ht)));bt=fe(0,.12)*(1-fe(.88,1)),Dt>.17&&Dt<.47&&(It=.5-.5*Math.cos((Dt-.17)/.1*Math.PI*2),Mt=1),dt=Dt<.5?0:Dt<.56?fe(.5,.56):Dt<.66?1-.85*fe(.56,.66):Dt<.76?.15+.93*fe(.66,.76):1.08*(1-fe(.76,.88)),vt=-(.09*fe(0,.12)*(1-fe(.5,.6))+.16*fe(.5,.6)*(1-fe(.8,1))),jt=n.groom>.3?"closed":null,pt=!1}else tt==="sway"&&(G=ht(2.4));tt!=="shake"&&(n.shake=0);let U=n.trick,rt=n.trickT;if(U){let Dt=(Ht,ce)=>Br(ai((rt-Ht)/(ce-Ht))),fe=(Ht,ce,qe,yn)=>Dt(Ht,ce)*(1-Dt(qe,yn));if(St=1,Et=0,Xt=0,X=0,U==="sit")ct=1,Z=0,rt>=.3&&rt-u<.3&&(n.land=1);else if(U==="paw")ct=1,Z=0,F=fe(.05,.32,1.2,1.5);else if(U==="punch")ct=1,Z=0,F=rt<1.4?Math.abs(Math.sin(rt/.35*Math.PI/2)):0,A=.4;else if(U==="down")Z=1,ct=0;else if(U==="high")ct=1,Z=0,F=fe(.05,.38,1.12,1.45),A=1;else if(U==="roll"){let Ht=Dt(.14,1.16),ce=Math.sin(Math.PI*Ht);Z=1,ct=0,Ct=-2*Math.PI*Ht,Xt=Rt=ce>.2?1:0,O=.3*ce,ft=1,yt=1}else if(U==="bow")Ft=1,ct=0,Z=0,nt=.5*fe(.3,.5,.9,1.1);else if(U==="stretch")Ft=1,ct=0,Z=0,jt="closed";else if(U==="dance"){let Ht=Dt(0,.18)*(1-Dt(1.44,1.62)),ce=Math.sin(rt/.72*Math.PI*2);ct=1,Z=0,_t=1,ft=2.6,et=-.175*ce*Ht,st=.05*Math.abs(ce)*Ht,vt=.09*ce*Ht,N=-.2*ce*Ht}else if(U==="bang"){let Ht=Math.pow(ai((rt-.33)/.42),2.4)*(1-Dt(1.62,2.08));et=.14*Math.sin(Math.PI*ai(rt/.4))*(1-ai((rt-.3)/.12)),Ct=Yy*Ht,Z=Ht>.1?1:0,ct=Z?0:1,Xt=Ht>.25?1:0,Rt=0,Ht>.5&&(Bt=1,St=0,jt="closed",Mt=1),rt>=.75&&rt-u<.75&&(n.land=1)}else(U==="bigjump"||U==="spin")&&(ct=0,Z=0);_=!0}let W=n.jump>=0||n.jumpWait>0;(P||W&&!U)&&(ct=0,Z=0,_t=0,Ft=W?0:Ft),Math.abs(z)>.3&&!P&&U!=="roll"&&U!=="bang"&&((n.sit<.5||it)&&(ct=0),(n.lie<.5||it)&&(Z=0),_t=0),Ct==null&&Et!==0&&!(Z===1&&n.lie>.55)&&(Et=0,Xt=0,Rt=0,X=0);let k=Ct==null&&Et===0&&Math.abs(n.rollA)>.35;k&&(Z=1,ct=0,_t=0,Ft=0);let K=x?1:Yn(u,5),mt=x?1:Yn(u,7),Pt=n.sit+n.lie+n.beg+n.bow+n.drop;n.sit=me(n.sit,ct,K),n.lie=me(n.lie,Z,mt),n.sleep=me(n.sleep,Bt,mt),n.beg=me(n.beg,_t,mt),n.bow=me(n.bow,Ft,mt),n.drop=me(n.drop,nt,mt),n.sad=me(n.sad,Ut,K),Math.abs(n.sit+n.lie+n.beg+n.bow+n.drop-Pt)>2e-4&&(_=!0);{let Dt=x?1:Yn(u,12),fe=n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side;Ct!=null?n.rollA=Ct:(Math.abs(n.rollA)>Math.PI&&(n.rollA-=Math.sign(n.rollA)*Math.PI*2),n.rollA=me(n.rollA,Et,x?1:Yn(u,Et?5:8)),Math.abs(n.rollA-Et)<.002&&(n.rollA=Et)),n.free=me(n.free,Xt,mt),n.curl=me(n.curl,Rt,mt),n.pawUp=me(n.pawUp,F,Dt),n.pawHigh=me(n.pawHigh,A,Dt),n.scr=me(n.scr,Y,Dt),n.tailUp=me(n.tailUp,ot,mt),n.tailBack=me(n.tailBack,X,mt),n.side=me(n.side,O,Dt);let Ht=n.groom+n.wipe;n.groom=me(n.groom,bt,Dt),n.wipe=me(n.wipe,dt,x?1:Yn(u,20)),(Math.abs(n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side-fe)>2e-4||Y||et||st||ut>0&&ut<1||Math.abs(n.groom+n.wipe-Ht)>2e-4||bt||G)&&(_=!0)}let Lt=t.bed,Vt=Math.hypot(n.u-Lt.u,n.v-Lt.v)<.7,$t=n.bedY;n.bedY=me(n.bedY,Vt?.17:0,mt),Math.abs(n.bedY-$t)>1e-4&&(_=!0);let ie=0,Oe=0,Ke=0;if(n.jumpWait>0)n.jumpWait-=u,n.jumpWait<=0&&(n.jumpWait=0,n.jump=0),_=!0;else if(n.jump>=0){n.jump+=u/n.jumpDur;let Dt=n.jump;Dt>=1?(n.jump=-1,n.land=1,n.spinning=!1):(ie=(Dt<.2?0:2*((Dt-.2)/.8)*(1-(Dt-.2)/.8))*n.jumpH,Oe=x?0:Dt<.2?Math.sin(Dt/.2*Math.PI/2):Math.max(0,1-(Dt-.2)*7),n.spinning&&(Ke=Math.PI*2*Br(ai((Dt-.15)/.75)))),_=!0}n.land>0&&(n.land=Math.max(0,n.land-u/.3),_=!0),k&&(ie=0,Oe=0);let gt=Yi(e.yawFrom(n.u,n.v),n.yaw),Gt=!P&&n.lie<.5&&pt&&n.drop<.3,zt=x?1:Yn(u,5);n.lookAt=me(n.lookAt,Gt&&Math.abs(gt)<2?Ne(gt,-.7,.7):0,zt);let de=e.elevFrom(n.u,ci*.8+n.bedY,n.v);n.pitch=me(n.pitch,(Q??(Gt&&Math.abs(gt)<1.6?-Ne(de*.6,-.1,.34):0))+lt,zt),n.tilt>=0&&(n.tilt+=u,n.tilt>=1?n.tilt=-1:(vt+=.3*Math.sin(Math.PI*n.tilt)*(Math.sin(l*3.1)>=0,1),_=!0)),n.lean=me(n.lean,n.leanTo,zt),l>n.earAt&&!x&&!tt&&(n.ear=.001,n.earAt=l+4+Math.random()*6),n.ear>0&&(n.ear+=u/.7,n.ear>=1&&(n.ear=0),_=!0);let be=n.shake?Math.sin(l*46)*.06*n.shake:0;n.shake&&(_=!0);let xe=Lh(g,n.rollA,n.lie,n.ro);return n.g.position.set(n.u,0,n.v),n.g.rotation.y=n.yaw+Ke+be,g.position.set((xe.x+n.side)*m,n.bedY+(xe.y+st)*m,0),g.rotation.set(0,0,n.rollA+et+be*.8),g.scale.setScalar(m),Na(g,l,u,{sit:n.sit,lie:n.lie,sleep:n.sleep,happy:St,yaw:n.lookAt+N+.32*n.lean,pitch:n.pitch,roll:vt+.1*n.lean,ear:n.ear,calm:x,dx:n.mv[0],dz:n.mv[1],dth:n.mv[2],air:ie/m,crouch:Oe,land:x?0:n.land,beg:n.beg,paw:ft,bow:n.bow,headDrop:n.drop,chew:Ot,mouth:Zt,eyes:jt,wag:yt,sad:n.sad,pant:xt,free:n.free,curl:n.curl,pawUp:n.pawUp,pawHigh:n.pawHigh,scratch:n.scr,tailUp:n.tailUp,tailBack:n.tailBack,lick:ut,tongue:Mt,headOff:xe.head,rolled:Math.abs(Math.sin(n.rollA/2)),groom:n.groom,wipe:n.wipe,nib:It,tailSway:G}),d(u)&&(_=!0),(St||yt||Ot||ft&&n.beg>.3)&&(_=!0),n.air=ie,_};let f=new ve;return n.points=u=>{u.feet.set(n.u,n.bedY,n.v),u.mid&&u.mid.set(n.u,ci*.5+n.bedY,n.v);let l=n.m&&n.m.userData.rig3;if(!l)return u.head.set(n.u,ci*.7,n.v),u.mouth.copy(u.head),u.top.set(n.u,ci,n.v),u;l.head.updateWorldMatrix(!0,!1),l.head.getWorldPosition(u.head),l.head.getWorldQuaternion(f);{let p=n.m.userData.size.mouth||Hy;u.mouth.set(p[0],p[1],p[2]).multiplyScalar(n.S).applyQuaternion(f).add(u.head)}return u.top.copy(u.head),u.top.y+=(n.m.userData.size.topY||.36)*n.S,u},n.petScene=n.g,n.dispose=()=>{n.m&&(Ua(n.m),n.g.remove(n.m),n.m=null),n.ball&&(i.remove(n.ball.m),n.ball.m.geometry.dispose(),n.ball.m.material.dispose(),n.ball=null),i.remove(n.g)},n}var Nh=Uh;var zf="r5";function Zy(i){let t=i.canvas,e=new Ko({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.outputColorSpace=Ye,e.shadowMap.enabled=!0,e.shadowMap.type=Vl,e.toneMapping=Gl,e.toneMappingExposure=1,e.setClearColor(0,0);let n=Math.min(8,e.capabilities.getMaxAnisotropy()),s=new js,r=Nd(s,n),o=Od(r),a=Bf(s,r,o),c=new Wn(4,4,{samples:0,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),h=new At,d=new C,f=Math.tan(Vr*qi/2),u={feet:new C,mid:new C,head:new C,mouth:new C,top:new C},l=()=>({x:0,y:0,z:0}),p={feet:l(),mid:l(),head:l(),mouth:l(),top:l(),ppu:1,active:!1},x={u:0,v:0,y:0},g=0,m=!0,v=!1,w=!1,_=1,P=1,M=!0,T={version:zf,lost:!1},S=I=>{I.preventDefault(),T.lost=!0,i.onLost&&i.onLost()};t.addEventListener("webglcontextlost",S);function b(){if(!a.m)return;let I=o.cam;e.getDrawingBufferSize(h),(c.width!==h.x||c.height!==h.y)&&c.setSize(h.x,h.y),d.set(a.u,ci*.5+a.bedY+(a.air||0),a.v);let D=I.position.distanceTo(d),L=-d.applyMatrix4(I.matrixWorldInverse).z;Nh.setPetView(a.m,c.texture,h.x,h.y,h.y/(2*f*D),.9,L-1.3,L+1.3),I.layers.set(Nh.PET_ID_LAYER),e.setRenderTarget(c),e.setClearColor(0,1),e.render(a.petScene,I),e.setClearColor(0,0),e.setRenderTarget(null),I.layers.set(0)}function y(){e.setPixelRatio(Ne(Math.min(_,2)*P,.5,2)),e.setSize(o.W,o.H,!1)}function E(){v||!w||T.lost||(b(),e.render(s,o.cam))}return T.resize=(I,D,L)=>{o.resize(Math.round(I),Math.round(D)),_=L>0?L:1,y()},T.setQuality=(I,D)=>{P=Ne(I||1,.5,1),y(),D!=null&&!!D!==M&&(M=!!D,r.lights.sun.castShadow=M,e.shadowMap.needsUpdate=!0,r.dirty=!0),E()},T.setRoom=I=>{let D=r.n,L=!r.room;r.set(I),a.light(),(L||r.n!==D)&&(m=!0)},T.setTod=I=>{r.setTod(I),a.light()},T.setBowl=I=>r.setBowl(I),T.setPhoto=I=>r.setPhoto(I),T.setPet=(I,D)=>{a.mount(I,D),r.dirty=!0},T.moveTo=(I,D,L)=>a.moveTo(I,D,L),T.event=(I,D)=>a.event(I,D),T.toy=(I,D,L,z)=>a.toy(I,D,L,z),T.setLean=I=>a.setLean(I),T.orbit=(I,D)=>o.orbit(I,D),T.turn=I=>o.turn(I),T.setZoom=I=>{o.z=Ne(+I||0,0,1)},T.setView=(I,D)=>o.setView(I,D),T.setQuarter=I=>o.setQuarter(I),T.view=()=>({az:o.az,el:o.el,z:o.z,quarter:o.quarter(),turned:o.turned()}),T.snap=()=>{m=!0},T.pet=()=>({u:a.u,v:a.v,yaw:a.yaw,moving:!!a.move}),T.frame=(I,D,L)=>{if(v)return p;D=D||{};let z=!!D.calm;I=Ne(+I||0,0,.1),g+=I;let B=!1;return m&&(x.u=a.u,x.v=a.v,x.y=a.bedY,o.snap(),o.update(0,x,!0),r.update(0,g,o.cam,!0,!0),o.snap(),o.update(0,x,!0),m=!1,B=!0),a.update(I,g,D,z)&&(B=!0),x.u=a.u,x.v=a.v,x.y=a.bedY,o.update(I,x,z)&&(B=!0),r.update(I,g,o.cam,z,!1)&&(B=!0),a.points(u),o.project(u.feet.x,u.feet.y,u.feet.z,p.feet),o.project(u.head.x,u.head.y,u.head.z,p.head),o.project(u.mouth.x,u.mouth.y,u.mouth.z,p.mouth),o.project(u.top.x,u.top.y,u.top.z,p.top),o.project(u.mid.x,u.mid.y,u.mid.z,p.mid),p.ppu=o.ppu(p.mid.z),L!==!1&&(b(),e.render(s,o.cam),w=!0),p.active=B,p},T.dispose=()=>{if(!v){v=!0,t.removeEventListener("webglcontextlost",S);try{a.dispose(),r.dispose(),c.dispose(),e.dispose(),e.getContext().isContextLost()||e.forceContextLoss()}catch{}}},T._={renderer:e,scene:s,R:r,C:o,P:a},T}return Hf(Ky);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
