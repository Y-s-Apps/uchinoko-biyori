/* うちのこ日和：3D の おへや（src/room3d/）と Three.js 0.170.0（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */
var UchinokoRoom3D=(()=>{var Ya=Object.defineProperty;var Jd=Object.getOwnPropertyDescriptor;var Qd=Object.getOwnPropertyNames;var jd=Object.prototype.hasOwnProperty;var Zh=(i,t)=>{for(var e in t)Ya(i,e,{get:t[e],enumerable:!0})},tp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Qd(t))!jd.call(i,s)&&s!==e&&Ya(i,s,{get:()=>t[s],enumerable:!(n=Jd(t,s))||n.enumerable});return i};var ep=i=>tp(Ya({},"__esModule",{value:!0}),i);var ov={};Zh(ov,{VERSION:()=>$d,create:()=>rv,supports:()=>Kd});var np=0,Kh=1,ip=2;var uf=1,Kl=2,Si=3,Xi=0,hn=1,Ye=2,Gi=0,Zs=1,$h=2,Jh=3,Qh=4,sp=5,ps=100,rp=101,op=102,ap=103,cp=104,lp=200,hp=201,up=202,fp=203,Rc=204,Ic=205,dp=206,pp=207,mp=208,gp=209,xp=210,yp=211,_p=212,vp=213,Mp=214,Pc=0,Fc=1,Dc=2,Qs=3,Lc=4,Uc=5,Nc=6,Bc=7,ff=0,bp=1,Sp=2,Hi=0,wp=1,Tp=2,Ap=3,Ep=4,Cp=5,Rp=6,$l=7,jh="attached",Ip="detached",df=300,js=301,tr=302,zc=303,Oc=304,ga=306,Rr=1e3,Ti=1001,kc=1002,Dn=1003,Pp=1004;var ho=1005;var bn=1006,Za=1007;var xs=1008;var Ci=1009,pf=1010,mf=1011,Ir=1012,Jl=1013,ys=1014,ui=1015,Gr=1016,Ql=1017,jl=1018,er=1020,gf=35902,xf=1021,yf=1022,Vn=1023,_f=1024,vf=1025,Ks=1026,nr=1027,Mf=1028,th=1029,bf=1030,eh=1031;var nh=1033,Bo=33776,zo=33777,Oo=33778,ko=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,Zc=37808,Kc=37809,$c=37810,Jc=37811,Qc=37812,jc=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,Vo=36492,cl=36494,ll=36495,Sf=36283,hl=36284,ul=36285,fl=36286;var Go=2300,dl=2301,Ka=2302,tu=2400,eu=2401,nu=2402;var Fp=3200,Dp=3201;var ih=0,Lp=1,Vi="",Je="srgb",cr="srgb-linear",xa="linear",Le="srgb";var Ps=7680;var iu=519,Up=512,Np=513,Bp=514,wf=515,zp=516,Op=517,kp=518,Vp=519,su=35044;var ru="300 es",Ai=2e3,Ho=2001,qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ou=1234567,wr=Math.PI/180,Pr=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ln(i,t,e){return Math.max(t,Math.min(e,i))}function sh(i,t){return(i%t+t)%t}function Gp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hp(i,t,e){return i!==t?(e-i)/(t-i):0}function Tr(i,t,e){return(1-e)*i+e*t}function Wp(i,t,e,n){return Tr(i,t,1-Math.exp(-e*n))}function Xp(i,t=1){return t-Math.abs(sh(i,t*2)-t)}function qp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kp(i,t){return i+Math.random()*(t-i)}function $p(i){return i*(.5-Math.random())}function Jp(i){i!==void 0&&(ou=i);let t=ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qp(i){return i*wr}function jp(i){return i*Pr}function tm(i){return(i&i-1)===0&&i!==0}function em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function im(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),h=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*h,a*l);break;case"YXY":i.set(c*h,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tf={DEG2RAD:wr,RAD2DEG:Pr,generateUUID:Ji,clamp:ln,euclideanModulo:sh,mapLinear:Gp,inverseLerp:Hp,lerp:Tr,damp:Wp,pingpong:Xp,smoothstep:qp,smootherstep:Yp,randInt:Zp,randFloat:Kp,randFloatSpread:$p,seededRandom:Jp,degToRad:Qp,radToDeg:jp,isPowerOfTwo:tm,ceilPowerOfTwo:em,floorPowerOfTwo:nm,setQuaternionFromProperEuler:im,normalize:vn,denormalize:Xs},Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],w=s[4],y=s[7],C=s[2],T=s[5],b=s[8];return r[0]=o*x+a*v+c*C,r[3]=o*g+a*w+c*T,r[6]=o*m+a*y+c*b,r[1]=l*x+u*v+f*C,r[4]=l*g+u*w+f*T,r[7]=l*m+u*y+f*b,r[2]=d*x+h*v+p*C,r[5]=d*g+h*w+p*T,r[8]=d*m+h*y+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,d=a*c-u*r,h=l*r-o*c,p=e*f+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($a.makeScale(t,e)),this}rotate(t){return this.premultiply($a.makeRotation(-t)),this}translate(t,e){return this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$a=new ge;function Af(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sm(){let i=Wo("canvas");return i.style.display="block",i}var au={};function br(i){i in au||(au[i]=!0,console.warn(i))}function rm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function om(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function am(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Te={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Le&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Le&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?xa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cu=[.64,.33,.3,.6,.15,.06],lu=[.2126,.7152,.0722],hu=[.3127,.329],uu=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[cr]:{primaries:cu,whitePoint:hu,transfer:xa,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:lu,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:cu,whitePoint:hu,transfer:Le,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:lu,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var Fs,pl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=Wo("canvas")),Fs.width=t.width,Fs.height=t.height;let n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cm=0,Xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ja(s[o].image)):r.push(Ja(s[o]))}else r=Ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lm=0,An=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=bn,o=xs,a=Vn,c=Ci,l=i.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ji(),this.name="",this.source=new Xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=df;An.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,y=(h+1)/2,C=(m+1)/2,T=(u+d)/4,b=(f+x)/4,S=(p+g)/4;return w>y&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=b/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=S/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=b/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new An(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],h=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==d||l!==h||u!==p){let g=1-a,m=c*d+l*h+u*p+f*x,v=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let C=Math.sqrt(w),T=Math.atan2(C,m*v);g=Math.sin(g*T)/C,a=Math.sin(a*T)/C}let y=a*v;if(c=c*g+d*y,l=l*g+h*y,u=u*g+p*y,f=f*g+x*y,g===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=C,l*=C,u*=C,f*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],d=r[o+1],h=r[o+2],p=r[o+3];return t[e]=a*p+u*f+c*h-l*d,t[e+1]=c*p+u*d+l*f-a*h,t[e+2]=l*p+u*h+a*d-c*f,t[e+3]=u*p-a*f-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),h=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f+d*h*p;break;case"YZX":this._x=d*u*f+l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f-d*h*p;break;case"XZY":this._x=d*u*f-l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f+d*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new R,du=new Ae,Yi=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),fo.subVectors(this.max,xr),Ds.subVectors(t.a,xr),Ls.subVectors(t.b,xr),Us.subVectors(t.c,xr),Ui.subVectors(Ls,Ds),Ni.subVectors(Us,Ls),as.subVectors(Ds,Us);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-as.z,as.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,as.z,0,-as.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-as.y,as.x,0];return!ja(e,Ds,Ls,Us,fo)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,Ds,Ls,Us,fo))?!1:(po.crossVectors(Ui,Ni),e=[po.x,po.y,po.z],ja(e,Ds,Ls,Us,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new R,new R,new R,new R,new R,new R,new R,new R],Jn=new R,uo=new Yi,Ds=new R,Ls=new R,Us=new R,Ui=new R,Ni=new R,as=new R,xr=new R,fo=new R,po=new R,cs=new R;function ja(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),l=e.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var hm=new Yi,yr=new R,tc=new R,_s=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(tc)),this.expandByPoint(yr.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new R,ec=new R,mo=new R,Bi=new R,nc=new R,go=new R,ic=new R,Yo=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ec.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(ec);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=Bi.dot(this.direction),c=-Bi.dot(mo),l=Bi.lengthSq(),u=Math.abs(1-o*o),f,d,h,p;if(u>0)if(f=o*c-a,d=o*a-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ec).addScaledVector(mo,d),h}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){nc.subVectors(e,t),go.subVectors(n,t),ic.crossVectors(nc,go);let o=this.direction.dot(ic),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let c=a*this.direction.dot(go.crossVectors(Bi,go));if(c<0)return null;let l=a*this.direction.dot(nc.cross(Bi));if(l<0||c+l>o)return null;let u=-a*Bi.dot(ic);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,o,a,c,l,u,f,d,h,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,d,h,p,x,g)}set(t,e,n,s,r,o,a,c,l,u,f,d,h,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,p=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=h+p*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=p+h*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,h=c*f,p=l*u,x=l*f;e[0]=d+x*a,e[4]=p*a-h,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,h=c*f,p=l*u,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,h=o*f,p=a*u,x=a*f;e[0]=c*u,e[4]=p*l-h,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=h*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,h=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-d*f,e[8]=p*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,h=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+x,e[5]=o*u,e[9]=h*f-p,e[2]=p*f-h,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,fm)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),zi.crossVectors(n,Pn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),zi.crossVectors(n,Pn)),zi.normalize(),xo.crossVectors(Pn,zi),s[0]=zi.x,s[4]=xo.x,s[8]=Pn.x,s[1]=zi.y,s[5]=xo.y,s[9]=Pn.y,s[2]=zi.z,s[6]=xo.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],w=n[7],y=n[11],C=n[15],T=s[0],b=s[4],S=s[8],_=s[12],M=s[1],A=s[5],P=s[9],D=s[13],U=s[2],G=s[6],F=s[10],O=s[14],k=s[3],j=s[7],J=s[11],it=s[15];return r[0]=o*T+a*M+c*U+l*k,r[4]=o*b+a*A+c*G+l*j,r[8]=o*S+a*P+c*F+l*J,r[12]=o*_+a*D+c*O+l*it,r[1]=u*T+f*M+d*U+h*k,r[5]=u*b+f*A+d*G+h*j,r[9]=u*S+f*P+d*F+h*J,r[13]=u*_+f*D+d*O+h*it,r[2]=p*T+x*M+g*U+m*k,r[6]=p*b+x*A+g*G+m*j,r[10]=p*S+x*P+g*F+m*J,r[14]=p*_+x*D+g*O+m*it,r[3]=v*T+w*M+y*U+C*k,r[7]=v*b+w*A+y*G+C*j,r[11]=v*S+w*P+y*F+C*J,r[15]=v*_+w*D+y*O+C*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],h=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*h-n*c*h)+x*(+e*c*h-e*l*d+r*o*d-s*o*h+s*l*u-r*c*u)+g*(+e*l*f-e*a*h-r*o*f+n*o*h+r*a*u-n*l*u)+m*(-s*a*u-e*c*f+e*a*d+s*o*f-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],h=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=f*g*l-x*d*l+x*c*h-a*g*h-f*c*m+a*d*m,w=p*d*l-u*g*l-p*c*h+o*g*h+u*c*m-o*d*m,y=u*x*l-p*f*l+p*a*h-o*x*h-u*a*m+o*f*m,C=p*f*c-u*x*c-p*a*d+o*x*d+u*a*g-o*f*g,T=e*v+n*w+s*y+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return t[0]=v*b,t[1]=(x*d*r-f*g*r-x*s*h+n*g*h+f*s*m-n*d*m)*b,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*m+n*c*m)*b,t[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*h-n*c*h)*b,t[4]=w*b,t[5]=(u*g*r-p*d*r+p*s*h-e*g*h-u*s*m+e*d*m)*b,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*b,t[7]=(o*d*r-u*c*r+u*s*l-e*d*l-o*s*h+e*c*h)*b,t[8]=y*b,t[9]=(p*f*r-u*x*r-p*n*h+e*x*h+u*n*m-e*f*m)*b,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*m+e*a*m)*b,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*h-e*a*h)*b,t[12]=C*b,t[13]=(u*x*s-p*f*s+p*n*d-e*x*d-u*n*g+e*f*g)*b,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*b,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*d+e*a*d)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,d=r*l,h=r*u,p=r*f,x=o*u,g=o*f,m=a*f,v=c*l,w=c*u,y=c*f,C=n.x,T=n.y,b=n.z;return s[0]=(1-(x+m))*C,s[1]=(h+y)*C,s[2]=(p-w)*C,s[3]=0,s[4]=(h-y)*T,s[5]=(1-(d+m))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(p+w)*b,s[9]=(g-v)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let l=1/r,u=1/o,f=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),h,p;if(a===Ai)h=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ho)h=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){let c=this.elements,l=1/(e-t),u=1/(n-s),f=1/(o-r),d=(e+t)*l,h=(n+s)*u,p,x;if(a===Ai)p=(o+r)*f,x=-2*f;else if(a===Ho)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new R,Qn=new fe,um=new R(0,0,0),fm=new R(1,1,1),zi=new R,xo=new R,Pn=new R,pu=new fe,mu=new Ae,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ln(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dm=0,gu=new R,Bs=new Ae,vi=new fe,yo=new R,_r=new R,pm=new R,mm=new Ae,xu=new R(1,0,0),yu=new R(0,1,0),_u=new R(0,0,1),vu={type:"added"},gm={type:"removed"},zs={type:"childadded",child:null},sc={type:"childremoved",child:null},mn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new Hn,n=new Ae,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new ge}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(_r,yo,this.up):vi.lookAt(yo,_r,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(vi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new R(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new R,Mi=new R,rc=new R,bi=new R,Os=new R,ks=new R,Mu=new R,oc=new R,ac=new R,cc=new R,lc=new Ie,hc=new Ie,uc=new Ie,ms=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Mi.subVectors(n,e),rc.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Mi),c=jn.dot(rc),l=Mi.dot(Mi),u=Mi.dot(rc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-h-p,p,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return lc.setScalar(0),hc.setScalar(0),uc.setScalar(0),lc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,n),uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Mi.subVectors(t,e),jn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),jn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),ks.subVectors(r,n),oc.subVectors(t,n);let c=Os.dot(oc),l=ks.dot(oc);if(c<=0&&l<=0)return e.copy(n);ac.subVectors(t,s);let u=Os.dot(ac),f=ks.dot(ac);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Os,o);cc.subVectors(t,r);let h=Os.dot(cc),p=ks.dot(cc);if(p>=0&&h<=p)return e.copy(r);let x=h*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ks,a);let g=u*p-h*f;if(g<=0&&f-u>=0&&h-p>=0)return Mu.subVectors(r,s),a=(f-u)/(f-u+(h-p)),e.copy(s).addScaledVector(Mu,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(Os,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=sh(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fc(o,r,t+1/3),this.g=fc(o,r,t),this.b=fc(o,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Te.fromWorkingColorSpace(pn.copy(this),t),Math.round(ln(pn.r*255,0,255))*65536+Math.round(ln(pn.g*255,0,255))*256+Math.round(ln(pn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Je){Te.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(_o);let n=Tr(Oi.h,_o.h,e),s=Tr(Oi.s,_o.s,e),r=Tr(Oi.l,_o.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Tt;Tt.NAMES=Ef;var xm=0,Zi=class extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ji(),this.name="",this.blending=Zs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Ic,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ln=class extends Zi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new R,vo=new Ct,Pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==su&&(t.usage=this.usage),t}};var Ko=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $o=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ym=0,kn=new fe,dc=new mn,Vs=new R,Fn=new Yi,vr=new Yi,cn=new R,Ee=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Af(t)?$o:Ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Fn.min,vr.min),Fn.expandByPoint(cn),cn.addVectors(Fn.max,vr.max),Fn.expandByPoint(cn)):(Fn.expandByPoint(vr.min),Fn.expandByPoint(vr.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)cn.fromBufferAttribute(a,l),c&&(Vs.fromBufferAttribute(t,l),cn.add(Vs)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new R,c[S]=new R;let l=new R,u=new R,f=new R,d=new Ct,h=new Ct,p=new Ct,x=new R,g=new R;function m(S,_,M){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,_),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,S),h.fromBufferAttribute(r,_),p.fromBufferAttribute(r,M),u.sub(l),f.sub(l),h.sub(d),p.sub(d);let A=1/(h.x*p.y-p.x*h.y);isFinite(A)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(f,-h.y).multiplyScalar(A),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-p.x).multiplyScalar(A),a[S].add(x),a[_].add(x),a[M].add(x),c[S].add(g),c[_].add(g),c[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let S=0,_=v.length;S<_;++S){let M=v[S],A=M.start,P=M.count;for(let D=A,U=A+P;D<U;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new R,y=new R,C=new R,T=new R;function b(S){C.fromBufferAttribute(s,S),T.copy(C);let _=a[S];w.copy(_),w.sub(C.multiplyScalar(C.dot(_))).normalize(),y.crossVectors(T,_);let A=y.dot(c[S])<0?-1:1;o.setXYZW(S,w.x,w.y,w.z,A)}for(let S=0,_=v.length;S<_;++S){let M=v[S],A=M.start,P=M.count;for(let D=A,U=A+P;D<U;D+=3)b(t.getX(D+0)),b(t.getX(D+1)),b(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,u=new R,f=new R;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let m=0;m<u;m++)d[p++]=l[h++]}return new Pe(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=t(d,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bu=new fe,ls=new Yo,Mo=new _s,Su=new R,bo=new R,So=new R,wo=new R,pc=new R,To=new R,wu=new R,Ao=new R,Ue=class extends mn{constructor(t=new Ee,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(pc.fromBufferAttribute(f,t),o?To.addScaledVector(pc,u):To.addScaledVector(pc.sub(e),u))}e.add(To)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Mo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Mo,Su)===null||ls.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(bu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,h.start),w=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let y=v,C=w;y<C;y+=3){let T=a.getX(y),b=a.getX(y+1),S=a.getX(y+2);s=Eo(this,m,t,n,l,u,f,T,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);s=Eo(this,o,t,n,l,u,f,v,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,h.start),w=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let y=v,C=w;y<C;y+=3){let T=y,b=y+1,S=y+2;s=Eo(this,m,t,n,l,u,f,T,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let v=g,w=g+1,y=g+2;s=Eo(this,o,t,n,l,u,f,v,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function _m(i,t,e,n,s,r,o,a){let c;if(t.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Xi,a),c===null)return null;Ao.copy(a),Ao.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ao);return l<e.near||l>e.far?null:{distance:l,point:Ao.clone(),object:i}}function Eo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,bo),i.getVertexPosition(c,So),i.getVertexPosition(l,wo);let u=_m(i,t,e,n,bo,So,wo,wu);if(u){let f=new R;ms.getBarycoord(wu,bo,So,wo,f),s&&(u.uv=ms.getInterpolatedAttribute(s,a,c,l,f,new Ct)),r&&(u.uv1=ms.getInterpolatedAttribute(r,a,c,l,f,new Ct)),o&&(u.normal=ms.getInterpolatedAttribute(o,a,c,l,f,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new R,materialIndex:0};ms.getNormal(bo,So,wo,d.normal),u.face=d,u.barycoord=f}return u}var Un=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function p(x,g,m,v,w,y,C,T,b,S,_){let M=y/b,A=C/S,P=y/2,D=C/2,U=T/2,G=b+1,F=S+1,O=0,k=0,j=new R;for(let J=0;J<F;J++){let it=J*A-D;for(let xt=0;xt<G;xt++){let pt=xt*M-P;j[x]=pt*v,j[g]=it*w,j[m]=U,l.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[m]=T>0?1:-1,u.push(j.x,j.y,j.z),f.push(xt/b),f.push(1-J/S),O+=1}}for(let J=0;J<S;J++)for(let it=0;it<b;it++){let xt=d+it+G*J,pt=d+it+G*(J+1),q=d+(it+1)+G*(J+1),ht=d+(it+1)+G*J;c.push(xt,pt,ht),c.push(pt,q,ht),k+=6}a.addGroup(h,k,_),h+=k,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function vm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Mm={clone:ir,merge:Mn},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Zi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new R,Tu=new Ct,Au=new Ct,un=class extends Jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,Au),e.subVectors(Au,Tu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Hs=1,xl=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Gs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new un(Gs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new un(Gs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new un(Gs,Hs,t,e);a.layers=this.layers,this.add(a);let c=new un(Gs,Hs,t,e);c.layers=this.layers,this.add(c);let l=new un(Gs,Hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qo=class extends An{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yl=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Gi});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=bn),new xl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},mc=new R,wm=new R,Tm=new ge,wi=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mc.subVectors(n,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tm.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new _s,Co=new R,Fr=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],d=s[7],h=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],w=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,g-h,y-m).normalize(),n[1].setComponents(c+r,d+l,g+h,y+m).normalize(),n[2].setComponents(c+o,d+u,g+p,y+v).normalize(),n[3].setComponents(c-o,d-u,g-p,y-v).normalize(),n[4].setComponents(c-a,d-f,g-x,y-w).normalize(),e===Ai)n[5].setComponents(c+a,d+f,g+x,y+w).normalize();else if(e===Ho)n[5].setComponents(a,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Am(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<f.length;h++){let p=f[d],x=f[h];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,p=f.length;h<p;h++){let x=f[h];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var fi=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,d=e/c,h=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*d-o;for(let w=0;w<l;w++){let y=w*f-r;p.push(y,-v,0),x.push(0,0,1),g.push(w/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let w=v+l*m,y=v+l*(m+1),C=v+1+l*(m+1),T=v+1+l*m;h.push(w,y,T),h.push(y,C,T)}this.setIndex(h),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`struct PhysicalMaterial {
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
}`,A0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,jg=`#define TOON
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
}`,t1=`uniform float size;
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
}`,e1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 color;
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
}`,s1=`uniform float rotation;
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
}`,r1=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Em,alphahash_pars_fragment:Cm,alphamap_fragment:Rm,alphamap_pars_fragment:Im,alphatest_fragment:Pm,alphatest_pars_fragment:Fm,aomap_fragment:Dm,aomap_pars_fragment:Lm,batching_pars_vertex:Um,batching_vertex:Nm,begin_vertex:Bm,beginnormal_vertex:zm,bsdfs:Om,iridescence_fragment:km,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:Ym,color_pars_vertex:Zm,color_vertex:Km,common:$m,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:jm,displacementmap_vertex:t0,emissivemap_fragment:e0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:o0,envmap_pars_fragment:a0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:_0,envmap_vertex:l0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:f0,fog_pars_fragment:d0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:x0,lights_pars_begin:y0,lights_toon_fragment:v0,lights_toon_pars_fragment:M0,lights_phong_fragment:b0,lights_phong_pars_fragment:S0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:E0,lights_fragment_end:C0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:F0,map_fragment:D0,map_pars_fragment:L0,map_particle_fragment:U0,map_particle_pars_fragment:N0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:z0,morphinstance_vertex:O0,morphcolor_vertex:k0,morphnormal_vertex:V0,morphtarget_pars_vertex:G0,morphtarget_vertex:H0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:j0,opaque_fragment:tg,packing:eg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:og,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:lg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:fg,skinning_pars_vertex:dg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:xg,tonemapping_fragment:yg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:Mg,uv_pars_fragment:bg,uv_pars_vertex:Sg,uv_vertex:wg,worldpos_vertex:Tg,background_vert:Ag,background_frag:Eg,backgroundCube_vert:Cg,backgroundCube_frag:Rg,cube_vert:Ig,cube_frag:Pg,depth_vert:Fg,depth_frag:Dg,distanceRGBA_vert:Lg,distanceRGBA_frag:Ug,equirect_vert:Ng,equirect_frag:Bg,linedashed_vert:zg,linedashed_frag:Og,meshbasic_vert:kg,meshbasic_frag:Vg,meshlambert_vert:Gg,meshlambert_frag:Hg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:Yg,meshphong_vert:Zg,meshphong_frag:Kg,meshphysical_vert:$g,meshphysical_frag:Jg,meshtoon_vert:Qg,meshtoon_frag:jg,points_vert:t1,points_frag:e1,shadow_vert:n1,shadow_frag:i1,sprite_vert:s1,sprite_frag:r1},Vt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},hi={basic:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Mn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Mn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Mn([Vt.points,Vt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Mn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Mn([Vt.common,Vt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Mn([Vt.sprite,Vt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Mn([Vt.common,Vt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Mn([Vt.lights,Vt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};hi.physical={uniforms:Mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Ro={r:0,b:0,g:0},us=new Hn,o1=new fe;function a1(i,t,e,n,s,r,o){let a=new Tt(0),c=r===!0?0:1,l,u,f=null,d=0,h=null;function p(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?e:t).get(w)),w}function x(v){let w=!1,y=p(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),w=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,w){let y=p(w);y&&(y.isCubeTexture||y.mapping===ga)?(u===void 0&&(u=new Ue(new Un(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ir(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),us.copy(w.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(o1.makeRotationFromEuler(us)),u.material.toneMapped=Te.getTransfer(y.colorSpace)!==Le,(f!==y||d!==y.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,h=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ue(new fi(2,2),new Nn({name:"BackgroundMaterial",uniforms:ir(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Te.getTransfer(y.colorSpace)!==Le,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,w){v.getRGB(Ro,Cf(i)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g}}function c1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,A,P,D,U){let G=!1,F=f(D,P,A);r!==F&&(r=F,l(r.object)),G=h(M,D,P,U),G&&p(M,D,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(M,A,P,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,A,P){let D=P.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let G=U[A.id];G===void 0&&(G={},U[A.id]=G);let F=G[D];return F===void 0&&(F=d(c()),G[D]=F),F}function d(M){let A=[],P=[],D=[];for(let U=0;U<e;U++)A[U]=0,P[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:D,object:M,attributes:{},index:null}}function h(M,A,P,D){let U=r.attributes,G=A.attributes,F=0,O=P.getAttributes();for(let k in O)if(O[k].location>=0){let J=U[k],it=G[k];if(it===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),J===void 0||J.attribute!==it||it&&J.data!==it.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function p(M,A,P,D){let U={},G=A.attributes,F=0,O=P.getAttributes();for(let k in O)if(O[k].location>=0){let J=G[k];J===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let it={};it.attribute=J,J&&J.data&&(it.data=J.data),U[k]=it,F++}r.attributes=U,r.attributesNum=F,r.index=D}function x(){let M=r.newAttributes;for(let A=0,P=M.length;A<P;A++)M[A]=0}function g(M){m(M,0)}function m(M,A){let P=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;P[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),U[M]!==A&&(i.vertexAttribDivisor(M,A),U[M]=A)}function v(){let M=r.newAttributes,A=r.enabledAttributes;for(let P=0,D=A.length;P<D;P++)A[P]!==M[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function w(M,A,P,D,U,G,F){F===!0?i.vertexAttribIPointer(M,A,P,U,G):i.vertexAttribPointer(M,A,P,D,U,G)}function y(M,A,P,D){x();let U=D.attributes,G=P.getAttributes(),F=A.defaultAttributeValues;for(let O in G){let k=G[O];if(k.location>=0){let j=U[O];if(j===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let J=j.normalized,it=j.itemSize,xt=t.get(j);if(xt===void 0)continue;let pt=xt.buffer,q=xt.type,ht=xt.bytesPerElement,bt=q===i.INT||q===i.UNSIGNED_INT||j.gpuType===Jl;if(j.isInterleavedBufferAttribute){let mt=j.data,Ut=mt.stride,It=j.offset;if(mt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<k.locationSize;Xt++)m(k.location+Xt,mt.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Xt=0;Xt<k.locationSize;Xt++)g(k.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Xt=0;Xt<k.locationSize;Xt++)w(k.location+Xt,it/k.locationSize,q,J,Ut*ht,(It+it/k.locationSize*Xt)*ht,bt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<k.locationSize;mt++)m(k.location+mt,j.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<k.locationSize;mt++)g(k.location+mt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let mt=0;mt<k.locationSize;mt++)w(k.location+mt,it/k.locationSize,q,J,it*ht,it/k.locationSize*mt*ht,bt)}}else if(F!==void 0){let J=F[O];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(k.location,J);break;case 3:i.vertexAttrib3fv(k.location,J);break;case 4:i.vertexAttrib4fv(k.location,J);break;default:i.vertexAttrib1fv(k.location,J)}}}}v()}function C(){S();for(let M in n){let A=n[M];for(let P in A){let D=A[P];for(let U in D)u(D[U].object),delete D[U];delete A[P]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let P in A){let D=A[P];for(let U in D)u(D[U].object),delete D[U];delete A[P]}delete n[M.id]}function b(M){for(let A in n){let P=n[A];if(P[M.id]===void 0)continue;let D=P[M.id];for(let U in D)u(D[U].object),delete D[U];delete P[M.id]}}function S(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function l1(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let p=0;p<f;p++)h+=u[p];e.update(h,n,1)}function c(l,u,f,d){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<l.length;p++)o(l[p],u[p],d[p]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function h1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Vn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let S=b===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ci&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ui&&!S)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:C,maxSamples:T}}function u1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wi,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let v=r?0:n,w=v*4,y=m.clippingState||null;c.value=y,y=u(p,d,w,h);for(let C=0;C!==w;++C)y[C]=e[C];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=h+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,y=h;w!==x;++w,y+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function f1(i){let t=new WeakMap;function e(o,a){return a===zc?o.mapping=js:a===Oc&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zc||a===Oc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new yl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jo=class extends Jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qs=4,Eu=[.125,.215,.35,.446,.526,.582],gs=20,gc=new jo,Cu=new Tt,xc=null,yc=0,_c=0,vc=!1,ds=(1+Math.sqrt(5))/2,Ws=1/ds,Ru=[new R(-ds,Ws,0),new R(ds,Ws,0),new R(-Ws,0,ds),new R(Ws,0,ds),new R(0,ds,-Ws),new R(0,ds,Ws),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ta=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xc,yc,_c),this._renderer.xr.enabled=vc,t.scissorTest=!1,Io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Gr,format:Vn,colorSpace:cr,depthBuffer:!1},s=Iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Iu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d1(r)),this._blurMaterial=p1(r,t,e)}return s}_compileMaterial(t){let e=new Ue(this._lodPlanes[0],t);this._renderer.compile(e,gc)}_sceneToCubeUV(t,e,n,s){let a=new un(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Cu),u.toneMapping=Hi,u.autoClear=!1;let h=new Ln({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new Ue(new Un,h),x=!1,g=t.background;g?g.isColor&&(h.color.copy(g),t.background=null,x=!0):(h.color.copy(Cu),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let w=this._cubeSize;Io(s,v*w,m>2?w:0,w,w),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===js||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Io(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,gc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ru[(s-r-1)%Ru.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ue(this._lodPlanes[s],l),d=l.uniforms,h=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*gs-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):gs;g>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);let m=[],v=0;for(let b=0;b<gs;++b){let S=b/x,_=Math.exp(-S*S/2);m.push(_),b===0?v+=_:b<g&&(v+=2*_)}for(let b=0;b<m.length;b++)m[b]=m[b]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=p,d.mipInt.value=w-n;let y=this._sizeLods[s],C=3*y*(s>w-qs?s-w+qs:0),T=4*(this._cubeSize-y);Io(e,C,T,3*y,2*y),c.setRenderTarget(e),c.render(f,gc)}};function d1(i){let t=[],e=[],n=[],s=i,r=i-qs+1+Eu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qs?c=Eu[o-i+qs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*h),w=new Float32Array(g*p*h),y=new Float32Array(m*p*h);for(let T=0;T<h;T++){let b=T%3*2/3-1,S=T>2?0:-1,_=[b,S,0,b+2/3,S,0,b+2/3,S+1,0,b,S,0,b+2/3,S+1,0,b,S+1,0];v.set(_,x*p*T),w.set(d,g*p*T);let M=[T,T,T,T,T,T];y.set(M,m*p*T)}let C=new Ee;C.setAttribute("position",new Pe(v,x)),C.setAttribute("uv",new Pe(w,g)),C.setAttribute("faceIndex",new Pe(y,m)),t.push(C),s>qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Iu(i,t,e){let n=new Gn(i,t,e);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Io(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function p1(i,t,e){let n=new Float32Array(gs),s=new R(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Pu(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Fu(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function m1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===zc||c===Oc,u=c===js||c===tr;if(l||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ta(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new ta(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function g1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function x1(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let h=f.morphAttributes;for(let p in h){let x=h[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(f){let d=[],h=f.index,p=f.attributes.position,x=0;if(h!==null){let v=h.array;x=h.version;for(let w=0,y=v.length;w<y;w+=3){let C=v[w+0],T=v[w+1],b=v[w+2];d.push(C,T,T,b,b,C)}}else if(p!==void 0){let v=p.array;x=p.version;for(let w=0,y=v.length/3-1;w<y;w+=3){let C=w+0,T=w+1,b=w+2;d.push(C,T,T,b,b,C)}}else return;let g=new(Af(d)?$o:Ko)(d,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function y1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function l(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*o,p),e.update(h,n,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=h[m];e.update(g,n,1)}function f(d,h,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,h[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=h[v]*x[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function _1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v1(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let _=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;h===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let y=a.attributes.position.count*w,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*C*4*f),b=new qo(T,y,C,f);b.type=ui,b.needsUpdate=!0;let S=w*4;for(let M=0;M<f;M++){let A=g[M],P=m[M],D=v[M],U=y*C*4*M;for(let G=0;G<A.count;G++){let F=G*S;h===!0&&(s.fromBufferAttribute(A,G),T[U+F+0]=s.x,T[U+F+1]=s.y,T[U+F+2]=s.z,T[U+F+3]=0),p===!0&&(s.fromBufferAttribute(P,G),T[U+F+4]=s.x,T[U+F+5]=s.y,T[U+F+6]=s.z,T[U+F+7]=0),x===!0&&(s.fromBufferAttribute(D,G),T[U+F+8]=s.x,T[U+F+9]=s.y,T[U+F+10]=s.z,T[U+F+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new Ct(y,C)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let p=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function M1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ea=class extends An{constructor(t,e,n,s,r,o,a,c,l,u=Ks){if(u!==Ks&&u!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ks&&(n=ys),n===void 0&&u===nr&&(n=er),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Dn,this.minFilter=c!==void 0?c:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},If=new An,Du=new ea(1,1),Pf=new qo,Ff=new gl,Df=new Qo,Lu=[],Uu=[],Nu=new Float32Array(16),Bu=new Float32Array(9),zu=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lu[s];if(r===void 0&&(r=new Float32Array(s),Lu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=Uu[t];e===void 0&&(e=new Int32Array(t),Uu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;zu.set(n),i.uniformMatrix2fv(this.addr,!1,zu),sn(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Bu.set(n),i.uniformMatrix3fv(this.addr,!1,Bu),sn(e,n)}}function C1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Nu.set(n),i.uniformMatrix4fv(this.addr,!1,Nu),sn(e,n)}}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function D1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Du.compareFunction=wf,r=Du):r=If,e.setTexture2D(t||r,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ff,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Df,s)}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pf,s)}function V1(i){switch(i){case 5126:return b1;case 35664:return S1;case 35665:return w1;case 35666:return T1;case 35674:return A1;case 35675:return E1;case 35676:return C1;case 5124:case 35670:return R1;case 35667:case 35671:return I1;case 35668:case 35672:return P1;case 35669:case 35673:return F1;case 5125:return D1;case 36294:return L1;case 36295:return U1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return k1}}function G1(i,t){i.uniform1fv(this.addr,t)}function H1(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function W1(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function X1(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function q1(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y1(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z1(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K1(i,t){i.uniform1iv(this.addr,t)}function $1(i,t){i.uniform2iv(this.addr,t)}function J1(i,t){i.uniform3iv(this.addr,t)}function Q1(i,t){i.uniform4iv(this.addr,t)}function j1(i,t){i.uniform1uiv(this.addr,t)}function tx(i,t){i.uniform2uiv(this.addr,t)}function ex(i,t){i.uniform3uiv(this.addr,t)}function nx(i,t){i.uniform4uiv(this.addr,t)}function ix(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||If,r[o])}function sx(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ff,r[o])}function rx(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Df,r[o])}function ox(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pf,r[o])}function ax(i){switch(i){case 5126:return G1;case 35664:return H1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return Z1;case 5124:case 35670:return K1;case 35667:case 35671:return $1;case 35668:case 35672:return J1;case 35669:case 35673:return Q1;case 5125:return j1;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var _l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V1(e.type)}},vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},Ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function Ou(i,t){i.seq.push(t),i.map[t.id]=t}function cx(i,t,e){let n=i.name,s=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),o=Mc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ou(e,l===void 0?new _l(a,i,t):new vl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ml(a),Ou(e,f)),e=f}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);cx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ku(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lx=37297,hx=0;function ux(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vu=new ge;function fx(i){Te._getMatrix(Vu,Te.workingColorSpace,i);let t=`mat3( ${Vu.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case xa:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ux(i.getShaderSource(t),o)}else return s}function dx(i,t){let e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(i,t){let e;switch(t){case wp:e="Linear";break;case Tp:e="Reinhard";break;case Ap:e="Cineon";break;case Ep:e="ACESFilmic";break;case Rp:e="AgX";break;case $l:e="Neutral";break;case Cp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Po=new R;function mx(){Te.getLuminanceCoefficients(Po);let i=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Sr(i){return i!==""}function Hu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(_x,Mx)}var vx=new Map;function Mx(i,t){let e=ye[t];if(e===void 0){let n=vx.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bl(e)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(i){return i.replace(bx,Sx)}function Sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case tr:t="ENVMAP_TYPE_CUBE";break;case ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ax(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function Ex(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ff:t="ENVMAP_BLENDING_MULTIPLY";break;case bp:t="ENVMAP_BLENDING_MIX";break;case Sp:t="ENVMAP_BLENDING_ADD";break}return t}function Cx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=wx(e),l=Tx(e),u=Ax(e),f=Ex(e),d=Cx(e),h=gx(e),p=xx(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sr).join(`
`),m.length>0&&(m+=`
`)):(g=[qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),m=[qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?ye.tonemapping_pars_fragment:"",e.toneMapping!==Hi?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=bl(o),o=Hu(o,e),o=Wu(o,e),a=bl(a),a=Hu(a,e),a=Wu(a,e),o=Xu(o),a=Xu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=v+g+o,y=v+m+a,C=ku(s,s.VERTEX_SHADER,w),T=ku(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(C).trim(),U=s.getShaderInfoLog(T).trim(),G=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,T);else{let O=Gu(s,C,"vertex"),k=Gu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+O+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||U==="")&&(F=!1);F&&(A.diagnostics={runnable:G,programLog:P,vertexShader:{log:D,prefix:g},fragmentShader:{log:U,prefix:m}})}s.deleteShader(C),s.deleteShader(T),S=new Js(s,x),_=yx(s,x)}let S;this.getUniforms=function(){return S===void 0&&b(this),S};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,lx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var Ix=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wl(t),e.set(t,n)),n}},wl=class{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}};function Px(i,t,e,n,s,r,o){let a=new Zo,c=new Sl,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,A,P,D){let U=P.fog,G=D.geometry,F=_.isMeshStandardMaterial?P.environment:null,O=(_.isMeshStandardMaterial?e:t).get(_.envMap||F),k=O&&O.mapping===ga?O.image.height:null,j=p[_.type];_.precision!==null&&(h=s.getMaxPrecision(_.precision),h!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let J=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,it=J!==void 0?J.length:0,xt=0;G.morphAttributes.position!==void 0&&(xt=1),G.morphAttributes.normal!==void 0&&(xt=2),G.morphAttributes.color!==void 0&&(xt=3);let pt,q,ht,bt;if(j){let Et=hi[j];pt=Et.vertexShader,q=Et.fragmentShader}else pt=_.vertexShader,q=_.fragmentShader,c.update(_),ht=c.getVertexShaderID(_),bt=c.getFragmentShaderID(_);let mt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,Xt=D.isBatchedMesh===!0,se=!!_.map,lt=!!_.matcap,St=!!O,N=!!_.aoMap,zt=!!_.lightMap,dt=!!_.bumpMap,Rt=!!_.normalMap,wt=!!_.displacementMap,qt=!!_.emissiveMap,Pt=!!_.metalnessMap,L=!!_.roughnessMap,E=_.anisotropy>0,$=_.clearcoat>0,rt=_.dispersion>0,Q=_.iridescence>0,W=_.sheen>0,nt=_.transmission>0,ot=E&&!!_.anisotropyMap,ft=$&&!!_.clearcoatMap,vt=$&&!!_.clearcoatNormalMap,at=$&&!!_.clearcoatRoughnessMap,yt=Q&&!!_.iridescenceMap,gt=Q&&!!_.iridescenceThicknessMap,Ft=W&&!!_.sheenColorMap,_t=W&&!!_.sheenRoughnessMap,Ot=!!_.specularMap,Zt=!!_.specularColorMap,$t=!!_.specularIntensityMap,H=nt&&!!_.transmissionMap,X=nt&&!!_.thicknessMap,B=!!_.gradientMap,V=!!_.alphaMap,z=_.alphaTest>0,Y=!!_.alphaHash,st=!!_.extensions,ut=Hi;_.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Mt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:pt,fragmentShader:q,defines:_.defines,customVertexShaderID:ht,customFragmentShaderID:bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Xt,batchingColor:Xt&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:cr,alphaToCoverage:!!_.alphaToCoverage,map:se,matcap:lt,envMap:St,envMapMode:St&&O.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:zt,bumpMap:dt,normalMap:Rt,displacementMap:d&&wt,emissiveMap:qt,normalMapObjectSpace:Rt&&_.normalMapType===Lp,normalMapTangentSpace:Rt&&_.normalMapType===ih,metalnessMap:Pt,roughnessMap:L,anisotropy:E,anisotropyMap:ot,clearcoat:$,clearcoatMap:ft,clearcoatNormalMap:vt,clearcoatRoughnessMap:at,dispersion:rt,iridescence:Q,iridescenceMap:yt,iridescenceThicknessMap:gt,sheen:W,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:Ot,specularColorMap:Zt,specularIntensityMap:$t,transmission:nt,transmissionMap:H,thicknessMap:X,gradientMap:B,opaque:_.transparent===!1&&_.blending===Zs&&_.alphaToCoverage===!1,alphaMap:V,alphaTest:z,alphaHash:Y,combine:_.combine,mapUv:se&&x(_.map.channel),aoMapUv:N&&x(_.aoMap.channel),lightMapUv:zt&&x(_.lightMap.channel),bumpMapUv:dt&&x(_.bumpMap.channel),normalMapUv:Rt&&x(_.normalMap.channel),displacementMapUv:wt&&x(_.displacementMap.channel),emissiveMapUv:qt&&x(_.emissiveMap.channel),metalnessMapUv:Pt&&x(_.metalnessMap.channel),roughnessMapUv:L&&x(_.roughnessMap.channel),anisotropyMapUv:ot&&x(_.anisotropyMap.channel),clearcoatMapUv:ft&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(_.sheenRoughnessMap.channel),specularMapUv:Ot&&x(_.specularMap.channel),specularColorMapUv:Zt&&x(_.specularColorMap.channel),specularIntensityMapUv:$t&&x(_.specularIntensityMap.channel),transmissionMapUv:H&&x(_.transmissionMap.channel),thicknessMapUv:X&&x(_.thicknessMap.channel),alphaMapUv:V&&x(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Rt||E),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(se||V),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ut,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&Te.getTransfer(_.map.colorSpace)===Le,decodeVideoTextureEmissive:qt&&_.emissiveMap.isVideoTexture===!0&&Te.getTransfer(_.emissiveMap.colorSpace)===Le,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ye,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function m(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)M.push(A),M.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(v(M,_),w(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function w(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let M=p[_.type],A;if(M){let P=hi[M];A=Mm.clone(P.uniforms)}else A=_.uniforms;return A}function C(_,M){let A;for(let P=0,D=u.length;P<D;P++){let U=u[P];if(U.cacheKey===M){A=U,++A.usedTimes;break}}return A===void 0&&(A=new Rx(i,M,_,r),u.push(A)),A}function T(_){if(--_.usedTimes===0){let M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),_.destroy()}}function b(_){c.remove(_)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:b,programs:u,dispose:S}}function Fx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,h,p,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:h,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=h,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,d,h,p,x,g){let m=o(f,d,h,p,x,g);h.transmission>0?n.push(m):h.transparent===!0?s.push(m):e.push(m)}function c(f,d,h,p,x,g){let m=o(f,d,h,p,x,g);h.transmission>0?n.unshift(m):h.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||Dx),n.length>1&&n.sort(d||Yu),s.length>1&&s.sort(d||Yu)}function u(){for(let f=t,d=i.length;f<d;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Lx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zu,i.set(n,[o])):s>=r.length?(o=new Zu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Tt};break;case"SpotLight":e={position:new R,direction:new R,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bx=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ox(i){let t=new Ux,e=Nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new fe,o=new fe;function a(l){let u=0,f=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let h=0,p=0,x=0,g=0,m=0,v=0,w=0,y=0,C=0,T=0,b=0;l.sort(zx);for(let _=0,M=l.length;_<M;_++){let A=l[_],P=A.color,D=A.intensity,U=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=P.r*D,f+=P.g*D,d+=P.b*D;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],D);b++}else if(A.isDirectionalLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,k=e.get(A);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[h]=k,n.directionalShadowMap[h]=G,n.directionalShadowMatrix[h]=A.shadow.matrix,v++}n.directional[h]=F,h++}else if(A.isSpotLight){let F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(P).multiplyScalar(D),F.distance=U,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[x]=F;let O=A.shadow;if(A.map&&(n.spotLightMap[C]=A.map,C++,O.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,A.castShadow){let k=e.get(A);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=G,y++}x++}else if(A.isRectAreaLight){let F=t.get(A);F.color.copy(P).multiplyScalar(D),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=F,g++}else if(A.isPointLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let O=A.shadow,k=e.get(A);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=A.shadow.matrix,w++}n.point[p]=F,p++}else if(A.isHemisphereLight){let F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(D),F.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[m]=F,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==h||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==m||S.numDirectionalShadows!==v||S.numPointShadows!==w||S.numSpotShadows!==y||S.numSpotMaps!==C||S.numLightProbes!==b)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,S.directionalLength=h,S.pointLength=p,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=m,S.numDirectionalShadows=v,S.numPointShadows=w,S.numSpotShadows=y,S.numSpotMaps=C,S.numLightProbes=b,n.version=Bx++)}function c(l,u){let f=0,d=0,h=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let w=l[m];if(w.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(w.isSpotLight){let y=n.spot[h];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(w.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(w.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Ku(i){let t=new Ox(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function kx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ku(i),t.set(s,[a])):r>=o.length?(a=new Ku(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tl=class extends Zi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends Zi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`;function Hx(i,t,e){let n=new Fr,s=new Ct,r=new Ct,o=new Ie,a=new Tl({depthPacking:Dp}),c=new Al,l={},u=e.maxTextureSize,f={[Xi]:hn,[hn]:Xi,[Ye]:Ye},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Vx,fragmentShader:Gx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ue(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uf;let m=this.type;this.render=function(T,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let _=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Gi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=m!==Si&&this.type===Si,U=m===Si&&this.type!==Si;for(let G=0,F=T.length;G<F;G++){let O=T[G],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||D===!0||U===!0){let it=this.type!==Si?{minFilter:Dn,magFilter:Dn}:{};k.map!==null&&k.map.dispose(),k.map=new Gn(s.x,s.y,it),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let J=k.getViewportCount();for(let it=0;it<J;it++){let xt=k.getViewport(it);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),P.viewport(o),k.updateMatrices(O,it),n=k.getFrustum(),y(b,S,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===Si&&v(k,S),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(_,M,A)};function v(T,b){let S=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,S,d,x,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,S,h,x,null)}function w(T,b,S,_){let M=null,A=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)M=A;else if(M=S.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let P=M.uuid,D=b.uuid,U=l[P];U===void 0&&(U={},l[P]=U);let G=U[D];G===void 0&&(G=M.clone(),U[D]=G,b.addEventListener("dispose",C)),M=G}if(M.visible=b.visible,M.wireframe=b.wireframe,_===Si?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:f[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=i.properties.get(M);P.light=S}return M}function y(T,b,S,_,M){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let D=t.update(T),U=T.material;if(Array.isArray(U)){let G=D.groups;for(let F=0,O=G.length;F<O;F++){let k=G[F],j=U[k.materialIndex];if(j&&j.visible){let J=w(T,j,_,M);T.onBeforeShadow(i,T,b,S,D,J,k),i.renderBufferDirect(S,null,D,J,T,k),T.onAfterShadow(i,T,b,S,D,J,k)}}}else if(U.visible){let G=w(T,U,_,M);T.onBeforeShadow(i,T,b,S,D,G,null),i.renderBufferDirect(S,null,D,G,T,null),T.onAfterShadow(i,T,b,S,D,G,null)}}let P=T.children;for(let D=0,U=P.length;D<U;D++)y(P[D],b,S,_,M)}function C(T){T.target.removeEventListener("dispose",C);for(let S in l){let _=l[S],M=T.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var Wx={[Pc]:Fc,[Dc]:Nc,[Lc]:Bc,[Qs]:Uc,[Fc]:Pc,[Nc]:Dc,[Bc]:Lc,[Uc]:Qs};function Xx(i,t){function e(){let H=!1,X=new Ie,B=null,V=new Ie(0,0,0,0);return{setMask:function(z){B!==z&&!H&&(i.colorMask(z,z,z,z),B=z)},setLocked:function(z){H=z},setClear:function(z,Y,st,ut,Mt){Mt===!0&&(z*=ut,Y*=ut,st*=ut),X.set(z,Y,st,ut),V.equals(X)===!1&&(i.clearColor(z,Y,st,ut),V.copy(X))},reset:function(){H=!1,B=null,V.set(-1,0,0,0)}}}function n(){let H=!1,X=!1,B=null,V=null,z=null;return{setReversed:function(Y){if(X!==Y){let st=t.get("EXT_clip_control");X?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);let ut=z;z=null,this.setClear(ut)}X=Y},getReversed:function(){return X},setTest:function(Y){Y?mt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Y){B!==Y&&!H&&(i.depthMask(Y),B=Y)},setFunc:function(Y){if(X&&(Y=Wx[Y]),V!==Y){switch(Y){case Pc:i.depthFunc(i.NEVER);break;case Fc:i.depthFunc(i.ALWAYS);break;case Dc:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Uc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}V=Y}},setLocked:function(Y){H=Y},setClear:function(Y){z!==Y&&(X&&(Y=1-Y),i.clearDepth(Y),z=Y)},reset:function(){H=!1,B=null,V=null,z=null,X=!1}}}function s(){let H=!1,X=null,B=null,V=null,z=null,Y=null,st=null,ut=null,Mt=null;return{setTest:function(Et){H||(Et?mt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Et){X!==Et&&!H&&(i.stencilMask(Et),X=Et)},setFunc:function(Et,Ht,te){(B!==Et||V!==Ht||z!==te)&&(i.stencilFunc(Et,Ht,te),B=Et,V=Ht,z=te)},setOp:function(Et,Ht,te){(Y!==Et||st!==Ht||ut!==te)&&(i.stencilOp(Et,Ht,te),Y=Et,st=Ht,ut=te)},setLocked:function(Et){H=Et},setClear:function(Et){Mt!==Et&&(i.clearStencil(Et),Mt=Et)},reset:function(){H=!1,X=null,B=null,V=null,z=null,Y=null,st=null,ut=null,Mt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],p=null,x=!1,g=null,m=null,v=null,w=null,y=null,C=null,T=null,b=new Tt(0,0,0),S=0,_=!1,M=null,A=null,P=null,D=null,U=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,O=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=O>=2);let j=null,J={},it=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),pt=new Ie().fromArray(it),q=new Ie().fromArray(xt);function ht(H,X,B,V){let z=new Uint8Array(4),Y=i.createTexture();i.bindTexture(H,Y),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<B;st++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,z):i.texImage2D(X+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,z);return Y}let bt={};bt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(Qs),dt(!1),Rt(Kh),mt(i.CULL_FACE),N(Gi);function mt(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function Ut(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function It(H,X){return f[H]!==X?(i.bindFramebuffer(H,X),f[H]=X,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=X),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Xt(H,X){let B=h,V=!1;if(H){B=d.get(X),B===void 0&&(B=[],d.set(X,B));let z=H.textures;if(B.length!==z.length||B[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,st=z.length;Y<st;Y++)B[Y]=i.COLOR_ATTACHMENT0+Y;B.length=z.length,V=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,V=!0);V&&i.drawBuffers(B)}function se(H){return p!==H?(i.useProgram(H),p=H,!0):!1}let lt={[ps]:i.FUNC_ADD,[rp]:i.FUNC_SUBTRACT,[op]:i.FUNC_REVERSE_SUBTRACT};lt[ap]=i.MIN,lt[cp]=i.MAX;let St={[lp]:i.ZERO,[hp]:i.ONE,[up]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[xp]:i.SRC_ALPHA_SATURATE,[mp]:i.DST_COLOR,[dp]:i.DST_ALPHA,[fp]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[gp]:i.ONE_MINUS_DST_COLOR,[pp]:i.ONE_MINUS_DST_ALPHA,[yp]:i.CONSTANT_COLOR,[_p]:i.ONE_MINUS_CONSTANT_COLOR,[vp]:i.CONSTANT_ALPHA,[Mp]:i.ONE_MINUS_CONSTANT_ALPHA};function N(H,X,B,V,z,Y,st,ut,Mt,Et){if(H===Gi){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(mt(i.BLEND),x=!0),H!==sp){if(H!==g||Et!==_){if((m!==ps||y!==ps)&&(i.blendEquation(i.FUNC_ADD),m=ps,y=ps),Et)switch(H){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,w=null,C=null,T=null,b.set(0,0,0),S=0,g=H,_=Et}return}z=z||X,Y=Y||B,st=st||V,(X!==m||z!==y)&&(i.blendEquationSeparate(lt[X],lt[z]),m=X,y=z),(B!==v||V!==w||Y!==C||st!==T)&&(i.blendFuncSeparate(St[B],St[V],St[Y],St[st]),v=B,w=V,C=Y,T=st),(ut.equals(b)===!1||Mt!==S)&&(i.blendColor(ut.r,ut.g,ut.b,Mt),b.copy(ut),S=Mt),g=H,_=!1}function zt(H,X){H.side===Ye?Ut(i.CULL_FACE):mt(i.CULL_FACE);let B=H.side===hn;X&&(B=!B),dt(B),H.blending===Zs&&H.transparent===!1?N(Gi):N(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let V=H.stencilWrite;a.setTest(V),V&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),qt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function Rt(H){H!==np?(mt(i.CULL_FACE),H!==A&&(H===Kh?i.cullFace(i.BACK):H===ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),A=H}function wt(H){H!==P&&(F&&i.lineWidth(H),P=H)}function qt(H,X,B){H?(mt(i.POLYGON_OFFSET_FILL),(D!==X||U!==B)&&(i.polygonOffset(X,B),D=X,U=B)):Ut(i.POLYGON_OFFSET_FILL)}function Pt(H){H?mt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function L(H){H===void 0&&(H=i.TEXTURE0+G-1),j!==H&&(i.activeTexture(H),j=H)}function E(H,X,B){B===void 0&&(j===null?B=i.TEXTURE0+G-1:B=j);let V=J[B];V===void 0&&(V={type:void 0,texture:void 0},J[B]=V),(V.type!==H||V.texture!==X)&&(j!==B&&(i.activeTexture(B),j=B),i.bindTexture(H,X||bt[H]),V.type=H,V.texture=X)}function $(){let H=J[j];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(H){pt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),pt.copy(H))}function _t(H){q.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),q.copy(H))}function Ot(H,X){let B=l.get(X);B===void 0&&(B=new WeakMap,l.set(X,B));let V=B.get(H);V===void 0&&(V=i.getUniformBlockIndex(X,H.name),B.set(H,V))}function Zt(H,X){let V=l.get(X).get(H);c.get(X)!==V&&(i.uniformBlockBinding(X,V,H.__bindingPointIndex),c.set(X,V))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,J={},f={},d=new WeakMap,h=[],p=null,x=!1,g=null,m=null,v=null,w=null,y=null,C=null,T=null,b=new Tt(0,0,0),S=0,_=!1,M=null,A=null,P=null,D=null,U=null,pt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ut,bindFramebuffer:It,drawBuffers:Xt,useProgram:se,setBlending:N,setMaterial:zt,setFlipSided:dt,setCullFace:Rt,setLineWidth:wt,setPolygonOffset:qt,setScissorTest:Pt,activeTexture:L,bindTexture:E,unbindTexture:$,compressedTexImage2D:rt,compressedTexImage3D:Q,texImage2D:yt,texImage3D:gt,updateUBOMapping:Ot,uniformBlockBinding:Zt,texStorage2D:vt,texStorage3D:at,texSubImage2D:W,texSubImage3D:nt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:Ft,viewport:_t,reset:$t}}function $u(i,t,e,n){let s=qx(n);switch(e){case xf:return i*t;case _f:return i*t;case vf:return i*t*2;case Mf:return i*t/s.components*s.byteLength;case th:return i*t/s.components*s.byteLength;case bf:return i*t*2/s.components*s.byteLength;case eh:return i*t*2/s.components*s.byteLength;case yf:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case nh:return i*t*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vo:case cl:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sf:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qx(i){switch(i){case Ci:case pf:return{byteLength:1,components:1};case Ir:case mf:case Gr:return{byteLength:2,components:1};case Ql:case jl:return{byteLength:2,components:4};case ys:case Jl:case ui:return{byteLength:4,components:1};case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Yx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return h?new OffscreenCanvas(L,E):Wo("canvas")}function x(L,E,$){let rt=1,Q=Pt(L);if((Q.width>$||Q.height>$)&&(rt=$/Math.max(Q.width,Q.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let W=Math.floor(rt*Q.width),nt=Math.floor(rt*Q.height);f===void 0&&(f=p(W,nt));let ot=E?p(W,nt):f;return ot.width=W,ot.height=nt,ot.getContext("2d").drawImage(L,0,0,W,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+W+"x"+nt+")."),ot}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,E,$,rt,Q=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let W=E;if(E===i.RED&&($===i.FLOAT&&(W=i.R32F),$===i.HALF_FLOAT&&(W=i.R16F),$===i.UNSIGNED_BYTE&&(W=i.R8)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(W=i.R8UI),$===i.UNSIGNED_SHORT&&(W=i.R16UI),$===i.UNSIGNED_INT&&(W=i.R32UI),$===i.BYTE&&(W=i.R8I),$===i.SHORT&&(W=i.R16I),$===i.INT&&(W=i.R32I)),E===i.RG&&($===i.FLOAT&&(W=i.RG32F),$===i.HALF_FLOAT&&(W=i.RG16F),$===i.UNSIGNED_BYTE&&(W=i.RG8)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(W=i.RG8UI),$===i.UNSIGNED_SHORT&&(W=i.RG16UI),$===i.UNSIGNED_INT&&(W=i.RG32UI),$===i.BYTE&&(W=i.RG8I),$===i.SHORT&&(W=i.RG16I),$===i.INT&&(W=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(W=i.RGB8UI),$===i.UNSIGNED_SHORT&&(W=i.RGB16UI),$===i.UNSIGNED_INT&&(W=i.RGB32UI),$===i.BYTE&&(W=i.RGB8I),$===i.SHORT&&(W=i.RGB16I),$===i.INT&&(W=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),$===i.UNSIGNED_INT&&(W=i.RGBA32UI),$===i.BYTE&&(W=i.RGBA8I),$===i.SHORT&&(W=i.RGBA16I),$===i.INT&&(W=i.RGBA32I)),E===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),E===i.RGBA){let nt=Q?xa:Te.getTransfer(rt);$===i.FLOAT&&(W=i.RGBA32F),$===i.HALF_FLOAT&&(W=i.RGBA16F),$===i.UNSIGNED_BYTE&&(W=nt===Le?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function y(L,E){let $;return L?E===null||E===ys||E===er?$=i.DEPTH24_STENCIL8:E===ui?$=i.DEPTH32F_STENCIL8:E===Ir&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ys||E===er?$=i.DEPTH_COMPONENT24:E===ui?$=i.DEPTH_COMPONENT32F:E===Ir&&($=i.DEPTH_COMPONENT16),$}function C(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dn&&L.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function T(L){let E=L.target;E.removeEventListener("dispose",T),S(E),E.isVideoTexture&&u.delete(E)}function b(L){let E=L.target;E.removeEventListener("dispose",b),M(E)}function S(L){let E=n.get(L);if(E.__webglInit===void 0)return;let $=L.source,rt=d.get($);if(rt){let Q=rt[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(L),Object.keys(rt).length===0&&d.delete($)}n.remove(L)}function _(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let $=L.source,rt=d.get($);delete rt[E.__cacheKey],o.memory.textures--}function M(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let Q=0;Q<E.__webglFramebuffer[rt].length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[rt][Q]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let $=L.textures;for(let rt=0,Q=$.length;rt<Q;rt++){let W=n.get($[rt]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove($[rt])}n.remove(L)}let A=0;function P(){A=0}function D(){let L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function U(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function G(L,E){let $=n.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let rt=L.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q($,L,E);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function F(L,E){let $=n.get(L);if(L.version>0&&$.__version!==L.version){q($,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function O(L,E){let $=n.get(L);if(L.version>0&&$.__version!==L.version){q($,L,E);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function k(L,E){let $=n.get(L);if(L.version>0&&$.__version!==L.version){ht($,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let j={[Rr]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[kc]:i.MIRRORED_REPEAT},J={[Dn]:i.NEAREST,[Pp]:i.NEAREST_MIPMAP_NEAREST,[ho]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},it={[Up]:i.NEVER,[Vp]:i.ALWAYS,[Np]:i.LESS,[wf]:i.LEQUAL,[Bp]:i.EQUAL,[kp]:i.GEQUAL,[zp]:i.GREATER,[Op]:i.NOTEQUAL};function xt(L,E){if(E.type===ui&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===bn||E.magFilter===Za||E.magFilter===ho||E.magFilter===xs||E.minFilter===bn||E.minFilter===Za||E.minFilter===ho||E.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,j[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,j[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,j[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,J[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,it[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dn||E.minFilter!==ho&&E.minFilter!==xs||E.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function pt(L,E){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",T));let rt=E.source,Q=d.get(rt);Q===void 0&&(Q={},d.set(rt,Q));let W=U(E);if(W!==L.__cacheKey){Q[W]===void 0&&(Q[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Q[W].usedTimes++;let nt=Q[L.__cacheKey];nt!==void 0&&(Q[L.__cacheKey].usedTimes--,nt.usedTimes===0&&_(E)),L.__cacheKey=W,L.__webglTexture=Q[W].texture}return $}function q(L,E,$){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let Q=pt(L,E),W=E.source;e.bindTexture(rt,L.__webglTexture,i.TEXTURE0+$);let nt=n.get(W);if(W.version!==nt.__version||Q===!0){e.activeTexture(i.TEXTURE0+$);let ot=Te.getPrimaries(Te.workingColorSpace),ft=E.colorSpace===Vi?null:Te.getPrimaries(E.colorSpace),vt=E.colorSpace===Vi||ot===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let at=x(E.image,!1,s.maxTextureSize);at=qt(E,at);let yt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),Ft=w(E.internalFormat,yt,gt,E.colorSpace,E.isVideoTexture);xt(rt,E);let _t,Ot=E.mipmaps,Zt=E.isVideoTexture!==!0,$t=nt.__version===void 0||Q===!0,H=W.dataReady,X=C(E,at);if(E.isDepthTexture)Ft=y(E.format===nr,E.type),$t&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Ft,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,yt,gt,null));else if(E.isDataTexture)if(Ot.length>0){Zt&&$t&&e.texStorage2D(i.TEXTURE_2D,X,Ft,Ot[0].width,Ot[0].height);for(let B=0,V=Ot.length;B<V;B++)_t=Ot[B],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,_t.width,_t.height,yt,gt,_t.data):e.texImage2D(i.TEXTURE_2D,B,Ft,_t.width,_t.height,0,yt,gt,_t.data);E.generateMipmaps=!1}else Zt?($t&&e.texStorage2D(i.TEXTURE_2D,X,Ft,at.width,at.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,yt,gt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,yt,gt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Zt&&$t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,X,Ft,Ot[0].width,Ot[0].height,at.depth);for(let B=0,V=Ot.length;B<V;B++)if(_t=Ot[B],E.format!==Vn)if(yt!==null)if(Zt){if(H)if(E.layerUpdates.size>0){let z=$u(_t.width,_t.height,E.format,E.type);for(let Y of E.layerUpdates){let st=_t.data.subarray(Y*z/_t.data.BYTES_PER_ELEMENT,(Y+1)*z/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,Y,_t.width,_t.height,1,yt,st)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,_t.width,_t.height,at.depth,yt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,Ft,_t.width,_t.height,at.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,_t.width,_t.height,at.depth,yt,gt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,B,Ft,_t.width,_t.height,at.depth,0,yt,gt,_t.data)}else{Zt&&$t&&e.texStorage2D(i.TEXTURE_2D,X,Ft,Ot[0].width,Ot[0].height);for(let B=0,V=Ot.length;B<V;B++)_t=Ot[B],E.format!==Vn?yt!==null?Zt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,_t.width,_t.height,yt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,B,Ft,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,_t.width,_t.height,yt,gt,_t.data):e.texImage2D(i.TEXTURE_2D,B,Ft,_t.width,_t.height,0,yt,gt,_t.data)}else if(E.isDataArrayTexture)if(Zt){if($t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,X,Ft,at.width,at.height,at.depth),H)if(E.layerUpdates.size>0){let B=$u(at.width,at.height,E.format,E.type);for(let V of E.layerUpdates){let z=at.data.subarray(V*B/at.data.BYTES_PER_ELEMENT,(V+1)*B/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,V,at.width,at.height,1,yt,gt,z)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,yt,gt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,at.width,at.height,at.depth,0,yt,gt,at.data);else if(E.isData3DTexture)Zt?($t&&e.texStorage3D(i.TEXTURE_3D,X,Ft,at.width,at.height,at.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,yt,gt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,at.width,at.height,at.depth,0,yt,gt,at.data);else if(E.isFramebufferTexture){if($t)if(Zt)e.texStorage2D(i.TEXTURE_2D,X,Ft,at.width,at.height);else{let B=at.width,V=at.height;for(let z=0;z<X;z++)e.texImage2D(i.TEXTURE_2D,z,Ft,B,V,0,yt,gt,null),B>>=1,V>>=1}}else if(Ot.length>0){if(Zt&&$t){let B=Pt(Ot[0]);e.texStorage2D(i.TEXTURE_2D,X,Ft,B.width,B.height)}for(let B=0,V=Ot.length;B<V;B++)_t=Ot[B],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,yt,gt,_t):e.texImage2D(i.TEXTURE_2D,B,Ft,yt,gt,_t);E.generateMipmaps=!1}else if(Zt){if($t){let B=Pt(at);e.texStorage2D(i.TEXTURE_2D,X,Ft,B.width,B.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,gt,at)}else e.texImage2D(i.TEXTURE_2D,0,Ft,yt,gt,at);g(E)&&m(rt),nt.__version=W.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ht(L,E,$){if(E.image.length!==6)return;let rt=pt(L,E),Q=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);let W=n.get(Q);if(Q.version!==W.__version||rt===!0){e.activeTexture(i.TEXTURE0+$);let nt=Te.getPrimaries(Te.workingColorSpace),ot=E.colorSpace===Vi?null:Te.getPrimaries(E.colorSpace),ft=E.colorSpace===Vi||nt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let V=0;V<6;V++)!vt&&!at?yt[V]=x(E.image[V],!0,s.maxCubemapSize):yt[V]=at?E.image[V].image:E.image[V],yt[V]=qt(E,yt[V]);let gt=yt[0],Ft=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),Ot=w(E.internalFormat,Ft,_t,E.colorSpace),Zt=E.isVideoTexture!==!0,$t=W.__version===void 0||rt===!0,H=Q.dataReady,X=C(E,gt);xt(i.TEXTURE_CUBE_MAP,E);let B;if(vt){Zt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,X,Ot,gt.width,gt.height);for(let V=0;V<6;V++){B=yt[V].mipmaps;for(let z=0;z<B.length;z++){let Y=B[z];E.format!==Vn?Ft!==null?Zt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,z,0,0,Y.width,Y.height,Ft,Y.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,z,Ot,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,z,0,0,Y.width,Y.height,Ft,_t,Y.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,z,Ot,Y.width,Y.height,0,Ft,_t,Y.data)}}}else{if(B=E.mipmaps,Zt&&$t){B.length>0&&X++;let V=Pt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,X,Ot,V.width,V.height)}for(let V=0;V<6;V++)if(at){Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,yt[V].width,yt[V].height,Ft,_t,yt[V].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,Ot,yt[V].width,yt[V].height,0,Ft,_t,yt[V].data);for(let z=0;z<B.length;z++){let st=B[z].image[V].image;Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,z+1,0,0,st.width,st.height,Ft,_t,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,z+1,Ot,st.width,st.height,0,Ft,_t,st.data)}}else{Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Ft,_t,yt[V]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,Ot,Ft,_t,yt[V]);for(let z=0;z<B.length;z++){let Y=B[z];Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,z+1,0,0,Ft,_t,Y.image[V]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,z+1,Ot,Ft,_t,Y.image[V])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),W.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function bt(L,E,$,rt,Q,W){let nt=r.convert($.format,$.colorSpace),ot=r.convert($.type),ft=w($.internalFormat,nt,ot,$.colorSpace),vt=n.get(E),at=n.get($);if(at.__renderTarget=E,!vt.__hasExternalTextures){let yt=Math.max(1,E.width>>W),gt=Math.max(1,E.height>>W);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,W,ft,yt,gt,E.depth,0,nt,ot,null):e.texImage2D(Q,W,ft,yt,gt,0,nt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Q,at.__webglTexture,0,dt(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,Q,at.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(L,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let rt=E.depthTexture,Q=rt&&rt.isDepthTexture?rt.type:null,W=y(E.stencilBuffer,Q),nt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=dt(E);Rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,W,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,W,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,W,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,L)}else{let rt=E.textures;for(let Q=0;Q<rt.length;Q++){let W=rt[Q],nt=r.convert(W.format,W.colorSpace),ot=r.convert(W.type),ft=w(W.internalFormat,nt,ot,W.colorSpace),vt=dt(E);$&&Rt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ft,E.width,E.height):Rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,ft,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ft,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(E.depthTexture);rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let Q=rt.__webglTexture,W=dt(E);if(E.depthTexture.format===Ks)Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(E.depthTexture.format===nr)Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function It(L){let E=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let rt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",Q)};rt.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=rt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Ut(E.__webglFramebuffer,L)}else if($){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),mt(E.__webglDepthbuffer[rt],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,W)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),mt(E.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(L,E,$){let rt=n.get(L);E!==void 0&&bt(rt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&It(L)}function se(L){let E=L.texture,$=n.get(L),rt=n.get(E);L.addEventListener("dispose",b);let Q=L.textures,W=L.isWebGLCubeRenderTarget===!0,nt=Q.length>1;if(nt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,o.memory.textures++),W){$.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[ot]=[];for(let ft=0;ft<E.mipmaps.length;ft++)$.__webglFramebuffer[ot][ft]=i.createFramebuffer()}else $.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let ot=0;ot<E.mipmaps.length;ot++)$.__webglFramebuffer[ot]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(nt)for(let ot=0,ft=Q.length;ot<ft;ot++){let vt=n.get(Q[ot]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Rt(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){let ft=Q[ot];$.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ot]);let vt=r.convert(ft.format,ft.colorSpace),at=r.convert(ft.type),yt=w(ft.internalFormat,vt,at,ft.colorSpace,L.isXRRenderTarget===!0),gt=dt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,yt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,$.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),mt($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,E);for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)bt($.__webglFramebuffer[ot][ft],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else bt($.__webglFramebuffer[ot],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let ot=0,ft=Q.length;ot<ft;ot++){let vt=Q[ot],at=n.get(vt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),xt(i.TEXTURE_2D,vt),bt($.__webglFramebuffer,L,vt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),g(vt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,rt.__webglTexture),xt(ot,E),E.mipmaps&&E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)bt($.__webglFramebuffer[ft],L,E,i.COLOR_ATTACHMENT0,ot,ft);else bt($.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,ot,0);g(E)&&m(ot),e.unbindTexture()}L.depthBuffer&&It(L)}function lt(L){let E=L.textures;for(let $=0,rt=E.length;$<rt;$++){let Q=E[$];if(g(Q)){let W=v(L),nt=n.get(Q).__webglTexture;e.bindTexture(W,nt),m(W),e.unbindTexture()}}}let St=[],N=[];function zt(L){if(L.samples>0){if(Rt(L)===!1){let E=L.textures,$=L.width,rt=L.height,Q=i.COLOR_BUFFER_BIT,W=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=n.get(L),ot=E.length>1;if(ot)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,nt.__webglColorRenderbuffer[ft]);let vt=n.get(E[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,$,rt,0,0,$,rt,Q,i.NEAREST),c===!0&&(St.length=0,N.length=0,St.push(i.COLOR_ATTACHMENT0+ft),L.depthBuffer&&L.resolveDepthBuffer===!1&&(St.push(W),N.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,nt.__webglColorRenderbuffer[ft]);let vt=n.get(E[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function dt(L){return Math.min(s.maxSamples,L.samples)}function Rt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function wt(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function qt(L,E){let $=L.colorSpace,rt=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==cr&&$!==Vi&&(Te.getTransfer($)===Le?(rt!==Vn||Q!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function Pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=Xt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Rt}function Zx(i,t){function e(n,s=Vi){let r,o=Te.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Gr)return i.HALF_FLOAT;if(n===xf)return i.ALPHA;if(n===yf)return i.RGB;if(n===Vn)return i.RGBA;if(n===_f)return i.LUMINANCE;if(n===vf)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Mf)return i.RED;if(n===th)return i.RED_INTEGER;if(n===bf)return i.RG;if(n===eh)return i.RG_INTEGER;if(n===nh)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Oo||n===ko)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===Kc||n===$c||n===Jc||n===Qc||n===jc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===cl||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sf||n===hl||n===ul||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var El=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kx={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;l.inputState.pinching&&d>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:$x,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,p=null,x=new Cl,g=e.getContextAttributes(),m=null,v=null,w=[],y=[],C=new Ct,T=null,b=new un;b.viewport=new Ie;let S=new un;S.viewport=new Ie;let _=[b,S],M=new El,A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ht=w[q];return ht===void 0&&(ht=new Ar,w[q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(q){let ht=w[q];return ht===void 0&&(ht=new Ar,w[q]=ht),ht.getGripSpace()},this.getHand=function(q){let ht=w[q];return ht===void 0&&(ht=new Ar,w[q]=ht),ht.getHandSpace()};function D(q){let ht=y.indexOf(q.inputSource);if(ht===-1)return;let bt=w[ht];bt!==void 0&&(bt.update(q.inputSource,q.frame,l||o),bt.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let q=0;q<w.length;q++){let ht=y[q];ht!==null&&(y[q]=null,w[q].disconnect(ht))}A=null,P=null,x.reset(),t.setRenderTarget(m),h=null,d=null,f=null,s=null,v=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Gn(h.framebufferWidth,h.framebufferHeight,{format:Vn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,bt=null,mt=null;g.depth&&(mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?nr:Ks,bt=g.stencil?er:ys);let Ut={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Gn(d.textureWidth,d.textureHeight,{format:Vn,type:Ci,depthTexture:new ea(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(q){for(let ht=0;ht<q.removed.length;ht++){let bt=q.removed[ht],mt=y.indexOf(bt);mt>=0&&(y[mt]=null,w[mt].disconnect(bt))}for(let ht=0;ht<q.added.length;ht++){let bt=q.added[ht],mt=y.indexOf(bt);if(mt===-1){for(let It=0;It<w.length;It++)if(It>=y.length){y.push(bt),mt=It;break}else if(y[It]===null){y[It]=bt,mt=It;break}if(mt===-1)break}let Ut=w[mt];Ut&&Ut.connect(bt)}}let F=new R,O=new R;function k(q,ht,bt){F.setFromMatrixPosition(ht.matrixWorld),O.setFromMatrixPosition(bt.matrixWorld);let mt=F.distanceTo(O),Ut=ht.projectionMatrix.elements,It=bt.projectionMatrix.elements,Xt=Ut[14]/(Ut[10]-1),se=Ut[14]/(Ut[10]+1),lt=(Ut[9]+1)/Ut[5],St=(Ut[9]-1)/Ut[5],N=(Ut[8]-1)/Ut[0],zt=(It[8]+1)/It[0],dt=Xt*N,Rt=Xt*zt,wt=mt/(-N+zt),qt=wt*-N;if(ht.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(qt),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ut[10]===-1)q.projectionMatrix.copy(ht.projectionMatrix),q.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Pt=Xt+wt,L=se+wt,E=dt-qt,$=Rt+(mt-qt),rt=lt*se/L*Pt,Q=St*se/L*Pt;q.projectionMatrix.makePerspective(E,$,rt,Q,Pt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function j(q,ht){ht===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ht.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ht=q.near,bt=q.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),M.near=S.near=b.near=ht,M.far=S.far=b.far=bt,(A!==M.near||P!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,P=M.far),b.layers.mask=q.layers.mask|2,S.layers.mask=q.layers.mask|4,M.layers.mask=b.layers.mask|S.layers.mask;let mt=q.parent,Ut=M.cameras;j(M,mt);for(let It=0;It<Ut.length;It++)j(Ut[It],mt);Ut.length===2?k(M,b,S):M.projectionMatrix.copy(b.projectionMatrix),J(q,M,mt)};function J(q,ht,bt){bt===null?q.matrix.copy(ht.matrixWorld):(q.matrix.copy(bt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ht.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ht.projectionMatrix),q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Pr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let it=null;function xt(q,ht){if(u=ht.getViewerPose(l||o),p=ht,u!==null){let bt=u.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let mt=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,mt=!0);for(let It=0;It<bt.length;It++){let Xt=bt[It],se=null;if(h!==null)se=h.getViewport(Xt);else{let St=f.getViewSubImage(d,Xt);se=St.viewport,It===0&&(t.setRenderTargetTextures(v,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(v))}let lt=_[It];lt===void 0&&(lt=new un,lt.layers.enable(It),lt.viewport=new Ie,_[It]=lt),lt.matrix.fromArray(Xt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Xt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(se.x,se.y,se.width,se.height),It===0&&(M.matrix.copy(lt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),mt===!0&&M.cameras.push(lt)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let It=f.getDepthInformation(bt[0]);It&&It.isValid&&It.texture&&x.init(t,It,s.renderState)}}for(let bt=0;bt<w.length;bt++){let mt=y[bt],Ut=w[bt];mt!==null&&Ut!==void 0&&Ut.update(mt,ht,l||o)}it&&it(q,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let pt=new Rf;pt.setAnimationLoop(xt),this.setAnimationLoop=function(q){it=q},this.dispose=function(){}}},fs=new Hn,Qx=new fe;function jx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Cf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,w):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,y=v.envMapRotation;w&&(g.envMap.value=w,fs.copy(y),fs.x*=-1,fs.y*=-1,fs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(fs)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ty(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let y=w.program;n.uniformBlockBinding(v,y)}function l(v,w){let y=s[v.id];y===void 0&&(p(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",g));let C=w.program;n.updateUBOMapping(v,C);let T=t.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function u(v){let w=f();v.__bindingPointIndex=w;let y=i.createBuffer(),C=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],y=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,b=y.length;T<b;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,M=S.length;_<M;_++){let A=S[_];if(h(A,T,_,C)===!0){let P=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],U=0;for(let G=0;G<D.length;G++){let F=D[G],O=x(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+U,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,y,C){let T=v.value,b=w+"_"+y;if(C[b]===void 0)return typeof T=="number"||typeof T=="boolean"?C[b]=T:C[b]=T.clone(),!0;{let S=C[b];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return C[b]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function p(v){let w=v.uniforms,y=0,C=16;for(let b=0,S=w.length;b<S;b++){let _=Array.isArray(w[b])?w[b]:[w[b]];for(let M=0,A=_.length;M<A;M++){let P=_[M],D=Array.isArray(P.value)?P.value:[P.value];for(let U=0,G=D.length;U<G;U++){let F=D[U],O=x(F),k=y%C,j=k%O.boundary,J=k+j;y+=j,J!==0&&C-J<O.storage&&(y+=C-J),P.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=O.storage}}}let T=y%C;return T>0&&(y+=C-T),v.__size=y,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function g(v){let w=v.target;w.removeEventListener("dispose",g);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var na=class{constructor(t={}){let{canvas:e=sm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Hi,this.toneMappingExposure=1;let y=this,C=!1,T=0,b=0,S=null,_=-1,M=null,A=new Ie,P=new Ie,D=null,U=new Tt(0),G=0,F=e.width,O=e.height,k=1,j=null,J=null,it=new Ie(0,0,F,O),xt=new Ie(0,0,F,O),pt=!1,q=new Fr,ht=!1,bt=!1,mt=new fe,Ut=new fe,It=new R,Xt=new Ie,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function St(){return S===null?k:1}let N=n;function zt(I,Z){return e.getContext(I,Z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",V,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",Y,!1),N===null){let Z="webgl2";if(N=zt(Z,I),N===null)throw zt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let dt,Rt,wt,qt,Pt,L,E,$,rt,Q,W,nt,ot,ft,vt,at,yt,gt,Ft,_t,Ot,Zt,$t,H;function X(){dt=new g1(N),dt.init(),Zt=new Zx(N,dt),Rt=new h1(N,dt,t,Zt),wt=new Xx(N,dt),Rt.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),qt=new _1(N),Pt=new Fx,L=new Yx(N,dt,wt,Pt,Rt,Zt,qt),E=new f1(y),$=new m1(y),rt=new Am(N),$t=new c1(N,rt),Q=new x1(N,rt,qt,$t),W=new M1(N,Q,rt,qt),Ft=new v1(N,Rt,L),at=new u1(Pt),nt=new Px(y,E,$,dt,Rt,$t,at),ot=new jx(y,Pt),ft=new Lx,vt=new kx(dt),gt=new a1(y,E,$,wt,W,h,c),yt=new Hx(y,W,Rt),H=new ty(N,qt,Rt,wt),_t=new l1(N,dt,qt),Ot=new y1(N,dt,qt),qt.programs=nt.programs,y.capabilities=Rt,y.extensions=dt,y.properties=Pt,y.renderLists=ft,y.shadowMap=yt,y.state=wt,y.info=qt}X();let B=new Rl(y,N);this.xr=B,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let I=dt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=dt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(F,O,!1))},this.getSize=function(I){return I.set(F,O)},this.setSize=function(I,Z,et=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,O=Z,e.width=Math.floor(I*k),e.height=Math.floor(Z*k),et===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(F*k,O*k).floor()},this.setDrawingBufferSize=function(I,Z,et){F=I,O=Z,k=et,e.width=Math.floor(I*et),e.height=Math.floor(Z*et),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(it)},this.setViewport=function(I,Z,et,tt){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,Z,et,tt),wt.viewport(A.copy(it).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(xt)},this.setScissor=function(I,Z,et,tt){I.isVector4?xt.set(I.x,I.y,I.z,I.w):xt.set(I,Z,et,tt),wt.scissor(P.copy(xt).multiplyScalar(k).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(I){wt.setScissorTest(pt=I)},this.setOpaqueSort=function(I){j=I},this.setTransparentSort=function(I){J=I},this.getClearColor=function(I){return I.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(I=!0,Z=!0,et=!0){let tt=0;if(I){let K=!1;if(S!==null){let At=S.texture.format;K=At===nh||At===eh||At===th}if(K){let At=S.texture.type,Nt=At===Ci||At===ys||At===Ir||At===er||At===Ql||At===jl,kt=gt.getClearColor(),Wt=gt.getClearAlpha(),ne=kt.r,le=kt.g,Yt=kt.b;Nt?(p[0]=ne,p[1]=le,p[2]=Yt,p[3]=Wt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=ne,x[1]=le,x[2]=Yt,x[3]=Wt,N.clearBufferiv(N.COLOR,0,x))}else tt|=N.COLOR_BUFFER_BIT}Z&&(tt|=N.DEPTH_BUFFER_BIT),et&&(tt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",V,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),ft.dispose(),vt.dispose(),Pt.dispose(),E.dispose(),$.dispose(),W.dispose(),$t.dispose(),H.dispose(),nt.dispose(),B.dispose(),B.removeEventListener("sessionstart",Re),B.removeEventListener("sessionend",_e),be.stop()};function V(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let I=qt.autoReset,Z=yt.enabled,et=yt.autoUpdate,tt=yt.needsUpdate,K=yt.type;X(),qt.autoReset=I,yt.enabled=Z,yt.autoUpdate=et,yt.needsUpdate=tt,yt.type=K}function Y(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function st(I){let Z=I.target;Z.removeEventListener("dispose",st),ut(Z)}function ut(I){Mt(I),Pt.remove(I)}function Mt(I){let Z=Pt.get(I).programs;Z!==void 0&&(Z.forEach(function(et){nt.releaseProgram(et)}),I.isShaderMaterial&&nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,et,tt,K,At){Z===null&&(Z=se);let Nt=K.isMesh&&K.matrixWorld.determinant()<0,kt=jt(I,Z,et,tt,K);wt.setMaterial(tt,Nt);let Wt=et.index,ne=1;if(tt.wireframe===!0){if(Wt=Q.getWireframeAttribute(et),Wt===void 0)return;ne=2}let le=et.drawRange,Yt=et.attributes.position,he=le.start*ne,ie=(le.start+le.count)*ne;At!==null&&(he=Math.max(he,At.start*ne),ie=Math.min(ie,(At.start+At.count)*ne)),Wt!==null?(he=Math.max(he,0),ie=Math.min(ie,Wt.count)):Yt!=null&&(he=Math.max(he,0),ie=Math.min(ie,Yt.count));let we=ie-he;if(we<0||we===1/0)return;$t.setup(K,tt,kt,et,Wt);let Xe,Jt=_t;if(Wt!==null&&(Xe=rt.get(Wt),Jt=Ot,Jt.setIndex(Xe)),K.isMesh)tt.wireframe===!0?(wt.setLineWidth(tt.wireframeLinewidth*St()),Jt.setMode(N.LINES)):Jt.setMode(N.TRIANGLES);else if(K.isLine){let Gt=tt.linewidth;Gt===void 0&&(Gt=1),wt.setLineWidth(Gt*St()),K.isLineSegments?Jt.setMode(N.LINES):K.isLineLoop?Jt.setMode(N.LINE_LOOP):Jt.setMode(N.LINE_STRIP)}else K.isPoints?Jt.setMode(N.POINTS):K.isSprite&&Jt.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Jt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Gt=K._multiDrawStarts,$e=K._multiDrawCounts,ve=K._multiDrawCount,rn=Wt?rt.get(Wt).bytesPerElement:1,Tn=Pt.get(tt).currentProgram.getUniforms();for(let _n=0;_n<ve;_n++)Tn.setValue(N,"_gl_DrawID",_n),Jt.render(Gt[_n]/rn,$e[_n])}else if(K.isInstancedMesh)Jt.renderInstances(he,we,K.count);else if(et.isInstancedBufferGeometry){let Gt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,$e=Math.min(et.instanceCount,Gt);Jt.renderInstances(he,we,$e)}else Jt.render(he,we)};function Et(I,Z,et){I.transparent===!0&&I.side===Ye&&I.forceSinglePass===!1?(I.side=hn,I.needsUpdate=!0,re(I,Z,et),I.side=Xi,I.needsUpdate=!0,re(I,Z,et),I.side=Ye):re(I,Z,et)}this.compile=function(I,Z,et=null){et===null&&(et=I),m=vt.get(et),m.init(Z),w.push(m),et.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),I!==et&&I.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();let tt=new Set;return I.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let At=K.material;if(At)if(Array.isArray(At))for(let Nt=0;Nt<At.length;Nt++){let kt=At[Nt];Et(kt,et,K),tt.add(kt)}else Et(At,et,K),tt.add(At)}),w.pop(),m=null,tt},this.compileAsync=function(I,Z,et=null){let tt=this.compile(I,Z,et);return new Promise(K=>{function At(){if(tt.forEach(function(Nt){Pt.get(Nt).currentProgram.isReady()&&tt.delete(Nt)}),tt.size===0){K(I);return}setTimeout(At,10)}dt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ht=null;function te(I){Ht&&Ht(I)}function Re(){be.stop()}function _e(){be.start()}let be=new Rf;be.setAnimationLoop(te),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(I){Ht=I,B.setAnimationLoop(I),I===null?be.stop():be.start()},B.addEventListener("sessionstart",Re),B.addEventListener("sessionend",_e),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(Z),Z=B.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Z,S),m=vt.get(I,w.length),m.init(Z),w.push(m),Ut.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),q.setFromProjectionMatrix(Ut),bt=this.localClippingEnabled,ht=at.init(this.clippingPlanes,bt),g=ft.get(I,v.length),g.init(),v.push(g),B.enabled===!0&&B.isPresenting===!0){let At=y.xr.getDepthSensingMesh();At!==null&&Oe(At,Z,-1/0,y.sortObjects)}Oe(I,Z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(j,J),lt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,lt&&gt.addToRenderList(g,I),this.info.render.frame++,ht===!0&&at.beginShadows();let et=m.state.shadowsArray;yt.render(et,I,Z),ht===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=g.opaque,K=g.transmissive;if(m.setupLights(),Z.isArrayCamera){let At=Z.cameras;if(K.length>0)for(let Nt=0,kt=At.length;Nt<kt;Nt++){let Wt=At[Nt];ct(tt,K,I,Wt)}lt&&gt.render(I);for(let Nt=0,kt=At.length;Nt<kt;Nt++){let Wt=At[Nt];oe(g,I,Wt,Wt.viewport)}}else K.length>0&&ct(tt,K,I,Z),lt&&gt.render(I),oe(g,I,Z);S!==null&&(L.updateMultisampleRenderTarget(S),L.updateRenderTargetMipmap(S)),I.isScene===!0&&I.onAfterRender(y,I,Z),$t.resetDefaultState(),_=-1,M=null,w.pop(),w.length>0?(m=w[w.length-1],ht===!0&&at.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Oe(I,Z,et,tt){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)et=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||q.intersectsSprite(I)){tt&&Xt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ut);let Nt=W.update(I),kt=I.material;kt.visible&&g.push(I,Nt,kt,et,Xt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||q.intersectsObject(I))){let Nt=W.update(I),kt=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Xt.copy(I.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Xt.copy(Nt.boundingSphere.center)),Xt.applyMatrix4(I.matrixWorld).applyMatrix4(Ut)),Array.isArray(kt)){let Wt=Nt.groups;for(let ne=0,le=Wt.length;ne<le;ne++){let Yt=Wt[ne],he=kt[Yt.materialIndex];he&&he.visible&&g.push(I,Nt,he,et,Xt.z,Yt)}}else kt.visible&&g.push(I,Nt,kt,et,Xt.z,null)}}let At=I.children;for(let Nt=0,kt=At.length;Nt<kt;Nt++)Oe(At[Nt],Z,et,tt)}function oe(I,Z,et,tt){let K=I.opaque,At=I.transmissive,Nt=I.transparent;m.setupLightsView(et),ht===!0&&at.setGlobalState(y.clippingPlanes,et),tt&&wt.viewport(A.copy(tt)),K.length>0&&Dt(K,Z,et),At.length>0&&Dt(At,Z,et),Nt.length>0&&Dt(Nt,Z,et),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ct(I,Z,et,tt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[tt.id]===void 0&&(m.state.transmissionRenderTarget[tt.id]=new Gn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Gr:Ci,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));let At=m.state.transmissionRenderTarget[tt.id],Nt=tt.viewport||A;At.setSize(Nt.z,Nt.w);let kt=y.getRenderTarget();y.setRenderTarget(At),y.getClearColor(U),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),lt&&gt.render(et);let Wt=y.toneMapping;y.toneMapping=Hi;let ne=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),m.setupLightsView(tt),ht===!0&&at.setGlobalState(y.clippingPlanes,tt),Dt(I,et,tt),L.updateMultisampleRenderTarget(At),L.updateRenderTargetMipmap(At),dt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Yt=0,he=Z.length;Yt<he;Yt++){let ie=Z[Yt],we=ie.object,Xe=ie.geometry,Jt=ie.material,Gt=ie.group;if(Jt.side===Ye&&we.layers.test(tt.layers)){let $e=Jt.side;Jt.side=hn,Jt.needsUpdate=!0,Qt(we,et,tt,Xe,Jt,Gt),Jt.side=$e,Jt.needsUpdate=!0,le=!0}}le===!0&&(L.updateMultisampleRenderTarget(At),L.updateRenderTargetMipmap(At))}y.setRenderTarget(kt),y.setClearColor(U,G),ne!==void 0&&(tt.viewport=ne),y.toneMapping=Wt}function Dt(I,Z,et){let tt=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,At=I.length;K<At;K++){let Nt=I[K],kt=Nt.object,Wt=Nt.geometry,ne=tt===null?Nt.material:tt,le=Nt.group;kt.layers.test(et.layers)&&Qt(kt,Z,et,Wt,ne,le)}}function Qt(I,Z,et,tt,K,At){I.onBeforeRender(y,Z,et,tt,K,At),I.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),K.onBeforeRender(y,Z,et,tt,I,At),K.transparent===!0&&K.side===Ye&&K.forceSinglePass===!1?(K.side=hn,K.needsUpdate=!0,y.renderBufferDirect(et,Z,tt,K,I,At),K.side=Xi,K.needsUpdate=!0,y.renderBufferDirect(et,Z,tt,K,I,At),K.side=Ye):y.renderBufferDirect(et,Z,tt,K,I,At),I.onAfterRender(y,Z,et,tt,K,At)}function re(I,Z,et){Z.isScene!==!0&&(Z=se);let tt=Pt.get(I),K=m.state.lights,At=m.state.shadowsArray,Nt=K.state.version,kt=nt.getParameters(I,K.state,At,Z,et),Wt=nt.getProgramCacheKey(kt),ne=tt.programs;tt.environment=I.isMeshStandardMaterial?Z.environment:null,tt.fog=Z.fog,tt.envMap=(I.isMeshStandardMaterial?$:E).get(I.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,ne===void 0&&(I.addEventListener("dispose",st),ne=new Map,tt.programs=ne);let le=ne.get(Wt);if(le!==void 0){if(tt.currentProgram===le&&tt.lightsStateVersion===Nt)return Lt(I,kt),le}else kt.uniforms=nt.getUniforms(I),I.onBeforeCompile(kt,y),le=nt.acquireProgram(kt,Wt),ne.set(Wt,le),tt.uniforms=kt.uniforms;let Yt=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Yt.clippingPlanes=at.uniform),Lt(I,kt),tt.needsLights=Kt(I),tt.lightsStateVersion=Nt,tt.needsLights&&(Yt.ambientLightColor.value=K.state.ambient,Yt.lightProbe.value=K.state.probe,Yt.directionalLights.value=K.state.directional,Yt.directionalLightShadows.value=K.state.directionalShadow,Yt.spotLights.value=K.state.spot,Yt.spotLightShadows.value=K.state.spotShadow,Yt.rectAreaLights.value=K.state.rectArea,Yt.ltc_1.value=K.state.rectAreaLTC1,Yt.ltc_2.value=K.state.rectAreaLTC2,Yt.pointLights.value=K.state.point,Yt.pointLightShadows.value=K.state.pointShadow,Yt.hemisphereLights.value=K.state.hemi,Yt.directionalShadowMap.value=K.state.directionalShadowMap,Yt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Yt.spotShadowMap.value=K.state.spotShadowMap,Yt.spotLightMatrix.value=K.state.spotLightMatrix,Yt.spotLightMap.value=K.state.spotLightMap,Yt.pointShadowMap.value=K.state.pointShadowMap,Yt.pointShadowMatrix.value=K.state.pointShadowMatrix),tt.currentProgram=le,tt.uniformsList=null,le}function Me(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=Js.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function Lt(I,Z){let et=Pt.get(I);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.batchingColor=Z.batchingColor,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.instancingMorph=Z.instancingMorph,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function jt(I,Z,et,tt,K){Z.isScene!==!0&&(Z=se),L.resetTextureUnits();let At=Z.fog,Nt=tt.isMeshStandardMaterial?Z.environment:null,kt=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:cr,Wt=(tt.isMeshStandardMaterial?$:E).get(tt.envMap||Nt),ne=tt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,le=!!et.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Yt=!!et.morphAttributes.position,he=!!et.morphAttributes.normal,ie=!!et.morphAttributes.color,we=Hi;tt.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(we=y.toneMapping);let Xe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Jt=Xe!==void 0?Xe.length:0,Gt=Pt.get(tt),$e=m.state.lights;if(ht===!0&&(bt===!0||I!==M)){let an=I===M&&tt.id===_;at.setState(tt,I,an)}let ve=!1;tt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==$e.state.version||Gt.outputColorSpace!==kt||K.isBatchedMesh&&Gt.batching===!1||!K.isBatchedMesh&&Gt.batching===!0||K.isBatchedMesh&&Gt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Gt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Gt.instancing===!1||!K.isInstancedMesh&&Gt.instancing===!0||K.isSkinnedMesh&&Gt.skinning===!1||!K.isSkinnedMesh&&Gt.skinning===!0||K.isInstancedMesh&&Gt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Gt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Gt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Gt.instancingMorph===!1&&K.morphTexture!==null||Gt.envMap!==Wt||tt.fog===!0&&Gt.fog!==At||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==at.numPlanes||Gt.numIntersection!==at.numIntersection)||Gt.vertexAlphas!==ne||Gt.vertexTangents!==le||Gt.morphTargets!==Yt||Gt.morphNormals!==he||Gt.morphColors!==ie||Gt.toneMapping!==we||Gt.morphTargetsCount!==Jt)&&(ve=!0):(ve=!0,Gt.__version=tt.version);let rn=Gt.currentProgram;ve===!0&&(rn=re(tt,Z,K));let Tn=!1,_n=!1,Li=!1,ue=rn.getUniforms(),ke=Gt.uniforms;if(wt.useProgram(rn.program)&&(Tn=!0,_n=!0,Li=!0),tt.id!==_&&(_=tt.id,_n=!0),Tn||M!==I){wt.buffers.depth.getReversed()?(mt.copy(I.projectionMatrix),om(mt),am(mt),ue.setValue(N,"projectionMatrix",mt)):ue.setValue(N,"projectionMatrix",I.projectionMatrix),ue.setValue(N,"viewMatrix",I.matrixWorldInverse);let On=ue.map.cameraPosition;On!==void 0&&On.setValue(N,It.setFromMatrixPosition(I.matrixWorld)),Rt.logarithmicDepthBuffer&&ue.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ue.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,_n=!0,Li=!0)}if(K.isSkinnedMesh){ue.setOptional(N,K,"bindMatrix"),ue.setOptional(N,K,"bindMatrixInverse");let an=K.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ue.setValue(N,"boneTexture",an.boneTexture,L))}K.isBatchedMesh&&(ue.setOptional(N,K,"batchingTexture"),ue.setValue(N,"batchingTexture",K._matricesTexture,L),ue.setOptional(N,K,"batchingIdTexture"),ue.setValue(N,"batchingIdTexture",K._indirectTexture,L),ue.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&ue.setValue(N,"batchingColorTexture",K._colorsTexture,L));let on=et.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Ft.update(K,et,rn),(_n||Gt.receiveShadow!==K.receiveShadow)&&(Gt.receiveShadow=K.receiveShadow,ue.setValue(N,"receiveShadow",K.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(ke.envMap.value=Wt,ke.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Z.environment!==null&&(ke.envMapIntensity.value=Z.environmentIntensity),_n&&(ue.setValue(N,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&me(ke,Li),At&&tt.fog===!0&&ot.refreshFogUniforms(ke,At),ot.refreshMaterialUniforms(ke,tt,k,O,m.state.transmissionRenderTarget[I.id]),Js.upload(N,Me(Gt),ke,L)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Js.upload(N,Me(Gt),ke,L),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ue.setValue(N,"center",K.center),ue.setValue(N,"modelViewMatrix",K.modelViewMatrix),ue.setValue(N,"normalMatrix",K.normalMatrix),ue.setValue(N,"modelMatrix",K.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let an=tt.uniformsGroups;for(let On=0,$n=an.length;On<$n;On++){let gr=an[On];H.update(gr,rn),H.bind(gr,rn)}}return rn}function me(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function Kt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(I,Z,et){Pt.get(I.texture).__webglTexture=Z,Pt.get(I.depthTexture).__webglTexture=et;let tt=Pt.get(I);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=et===void 0,tt.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Z){let et=Pt.get(I);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,et=0){S=I,T=Z,b=et;let tt=!0,K=null,At=!1,Nt=!1;if(I){let Wt=Pt.get(I);if(Wt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(N.FRAMEBUFFER,null),tt=!1;else if(Wt.__webglFramebuffer===void 0)L.setupRenderTarget(I);else if(Wt.__hasExternalTextures)L.rebindTextures(I,Pt.get(I.texture).__webglTexture,Pt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Yt=I.depthTexture;if(Wt.__boundDepthTexture!==Yt){if(Yt!==null&&Pt.has(Yt)&&(I.width!==Yt.image.width||I.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(I)}}let ne=I.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Nt=!0);let le=Pt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(le[Z])?K=le[Z][et]:K=le[Z],At=!0):I.samples>0&&L.useMultisampledRTT(I)===!1?K=Pt.get(I).__webglMultisampledFramebuffer:Array.isArray(le)?K=le[et]:K=le,A.copy(I.viewport),P.copy(I.scissor),D=I.scissorTest}else A.copy(it).multiplyScalar(k).floor(),P.copy(xt).multiplyScalar(k).floor(),D=pt;if(wt.bindFramebuffer(N.FRAMEBUFFER,K)&&tt&&wt.drawBuffers(I,K),wt.viewport(A),wt.scissor(P),wt.setScissorTest(D),At){let Wt=Pt.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Wt.__webglTexture,et)}else if(Nt){let Wt=Pt.get(I.texture),ne=Z||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.__webglTexture,et||0,ne)}_=-1},this.readRenderTargetPixels=function(I,Z,et,tt,K,At,Nt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){wt.bindFramebuffer(N.FRAMEBUFFER,kt);try{let Wt=I.texture,ne=Wt.format,le=Wt.type;if(!Rt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-tt&&et>=0&&et<=I.height-K&&N.readPixels(Z,et,tt,K,Zt.convert(ne),Zt.convert(le),At)}finally{let Wt=S!==null?Pt.get(S).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(I,Z,et,tt,K,At,Nt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){let Wt=I.texture,ne=Wt.format,le=Wt.type;if(!Rt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=I.width-tt&&et>=0&&et<=I.height-K){wt.bindFramebuffer(N.FRAMEBUFFER,kt);let Yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.bufferData(N.PIXEL_PACK_BUFFER,At.byteLength,N.STREAM_READ),N.readPixels(Z,et,tt,K,Zt.convert(ne),Zt.convert(le),0);let he=S!==null?Pt.get(S).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,he);let ie=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await rm(N,ie,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,At),N.deleteBuffer(Yt),N.deleteSync(ie),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Z=null,et=0){I.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,I=arguments[1]);let tt=Math.pow(2,-et),K=Math.floor(I.image.width*tt),At=Math.floor(I.image.height*tt),Nt=Z!==null?Z.x:0,kt=Z!==null?Z.y:0;L.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,et,0,0,Nt,kt,K,At),wt.unbindTexture()},this.copyTextureToTexture=function(I,Z,et=null,tt=null,K=0){I.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,I=arguments[1],Z=arguments[2],K=arguments[3]||0,et=null);let At,Nt,kt,Wt,ne,le,Yt,he,ie,we=I.isCompressedTexture?I.mipmaps[K]:I.image;et!==null?(At=et.max.x-et.min.x,Nt=et.max.y-et.min.y,kt=et.isBox3?et.max.z-et.min.z:1,Wt=et.min.x,ne=et.min.y,le=et.isBox3?et.min.z:0):(At=we.width,Nt=we.height,kt=we.depth||1,Wt=0,ne=0,le=0),tt!==null?(Yt=tt.x,he=tt.y,ie=tt.z):(Yt=0,he=0,ie=0);let Xe=Zt.convert(Z.format),Jt=Zt.convert(Z.type),Gt;Z.isData3DTexture?(L.setTexture3D(Z,0),Gt=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(L.setTexture2DArray(Z,0),Gt=N.TEXTURE_2D_ARRAY):(L.setTexture2D(Z,0),Gt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);let $e=N.getParameter(N.UNPACK_ROW_LENGTH),ve=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rn=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),_n=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ne),N.pixelStorei(N.UNPACK_SKIP_IMAGES,le);let Li=I.isDataArrayTexture||I.isData3DTexture,ue=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let ke=Pt.get(I),on=Pt.get(Z),an=Pt.get(ke.__renderTarget),On=Pt.get(on.__renderTarget);wt.bindFramebuffer(N.READ_FRAMEBUFFER,an.__webglFramebuffer),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let $n=0;$n<kt;$n++)Li&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(I).__webglTexture,K,le+$n),I.isDepthTexture?(ue&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(Z).__webglTexture,K,ie+$n),N.blitFramebuffer(Wt,ne,At,Nt,Yt,he,At,Nt,N.DEPTH_BUFFER_BIT,N.NEAREST)):ue?N.copyTexSubImage3D(Gt,K,Yt,he,ie+$n,Wt,ne,At,Nt):N.copyTexSubImage2D(Gt,K,Yt,he,ie+$n,Wt,ne,At,Nt);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ue?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(Gt,K,Yt,he,ie,At,Nt,kt,Xe,Jt,we.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D(Gt,K,Yt,he,ie,At,Nt,kt,Xe,we.data):N.texSubImage3D(Gt,K,Yt,he,ie,At,Nt,kt,Xe,Jt,we):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,K,Yt,he,At,Nt,Xe,Jt,we.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,K,Yt,he,we.width,we.height,Xe,we.data):N.texSubImage2D(N.TEXTURE_2D,K,Yt,he,At,Nt,Xe,Jt,we);N.pixelStorei(N.UNPACK_ROW_LENGTH,$e),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,_n),K===0&&Z.generateMipmaps&&N.generateMipmap(Gt),wt.unbindTexture()},this.copyTextureToTexture3D=function(I,Z,et=null,tt=null,K=0){return I.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,tt=arguments[1]||null,I=arguments[2],Z=arguments[3],K=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Z,et,tt,K)},this.initRenderTarget=function(I){Pt.get(I).__webglFramebuffer===void 0&&L.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?L.setTextureCube(I,0):I.isData3DTexture?L.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?L.setTexture2DArray(I,0):L.setTexture2D(I,0),wt.unbindTexture()},this.resetState=function(){T=0,b=0,S=null,wt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var sr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ju=new R,Qu=new Ie,ju=new Ie,ey=new R,tf=new fe,Fo=new R,bc=new _s,ef=new fe,Sc=new Yo,rr=class extends Ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fo),this.boundingBox.expandByPoint(Fo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _s),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fo),this.boundingSphere.expandByPoint(Fo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bc.copy(this.boundingSphere),bc.applyMatrix4(s),t.ray.intersectsSphere(bc)!==!1&&(ef.copy(s).invert(),Sc.copy(t.ray).applyMatrix4(ef),!(this.boundingBox!==null&&Sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Sc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Qu.fromBufferAttribute(s.attributes.skinIndex,t),ju.fromBufferAttribute(s.attributes.skinWeight,t),Ju.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=ju.getComponent(r);if(o!==0){let a=Qu.getComponent(r);tf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ey.copy(Ju).applyMatrix4(tf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Il=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Dn,u=Dn,f,d){super(null,o,a,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=new fe,ny=new fe,ia=class i{constructor(t=[],e=[]){this.uuid=Ji(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new fe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ny;nf.multiplyMatrices(a,e[r]),nf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Il(e,t,t,Vn,ui);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Dr),this.bones.push(o),this.boneInverses.push(new fe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var Ri=class extends An{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ct:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,s=[],r=[],o=[],a=new R,c=new fe;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ln(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(ln(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pl=class extends Lr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Do=new R,wc=new oh,Tc=new oh,Ac=new oh,En=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Do.subVectors(s[0],s[1]).add(s[0]),l=Do);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Do.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Do),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),wc.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,p,x,g),Tc.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,p,x,g),Ac.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Tc.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Ac.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(wc.calc(c),Tc.calc(c),Ac.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function iy(i,t){let e=1-i;return e*e*t}function sy(i,t){return 2*(1-i)*i*t}function ry(i,t){return i*i*t}function Er(i,t,e,n){return iy(i,t)+sy(i,e)+ry(i,n)}function oy(i,t){let e=1-i;return e*e*e*t}function ay(i,t){let e=1-i;return 3*e*e*i*t}function cy(i,t){return 3*(1-i)*i*i*t}function ly(i,t){return i*i*i*t}function Cr(i,t,e,n,s){return oy(i,t)+ay(i,e)+cy(i,n)+ly(i,s)}var sa=class extends Wn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends Wn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y),Cr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends Wn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends Wn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Wn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends Wn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y),Er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(sf(a,c.x,l.x,u.x,f.x),sf(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:En,CubicBezierCurve:sa,CubicBezierCurve3:Fl,EllipseCurve:Lr,LineCurve:ra,LineCurve3:Dl,QuadraticBezierCurve:oa,QuadraticBezierCurve3:or,SplineCurve:aa}),Ll=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ca[s.type]().fromJSON(s))}return this}},la=class extends Ll{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oa(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new sa(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Lr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},di=class i extends Ee{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ln(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,f=new R,d=new Ct,h=new R,p=new R,x=new R,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,h.x=m*1,h.y=-g,h.z=m*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,h.x=m*1,h.y=-g,h.z=m*0,p.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(p)}for(let v=0;v<=e;v++){let w=n+v*u*s,y=Math.sin(w),C=Math.cos(w);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*y,f.y=t[T].y,f.z=t[T].x*C,o.push(f.x,f.y,f.z),d.x=v/e,d.y=T/(t.length-1),a.push(d.x,d.y);let b=c[3*T+0]*y,S=c[3*T+1],_=c[3*T+0]*C;l.push(b,S,_)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let y=w+v*t.length,C=y,T=y+t.length,b=y+t.length+1,S=y+1;r.push(C,T,S),r.push(b,S,T)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Xn=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new R,u=new Ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=n+f/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(h,2));function v(){let y=new R,C=new R,T=0,b=(e-t)/n;for(let S=0;S<=r;S++){let _=[],M=S/r,A=M*(e-t)+t;for(let P=0;P<=s;P++){let D=P/s,U=D*c+a,G=Math.sin(U),F=Math.cos(U);C.x=A*G,C.y=-M*n+g,C.z=A*F,f.push(C.x,C.y,C.z),y.set(G,b,F).normalize(),d.push(y.x,y.y,y.z),h.push(D,1-M),_.push(p++)}x.push(_)}for(let S=0;S<s;S++)for(let _=0;_<r;_++){let M=x[_][S],A=x[_+1][S],P=x[_+1][S+1],D=x[_][S+1];(t>0||_!==0)&&(u.push(M,A,D),T+=3),(e>0||_!==r-1)&&(u.push(A,P,D),T+=3)}l.addGroup(m,T,0),m+=T}function w(y){let C=p,T=new Ct,b=new R,S=0,_=y===!0?t:e,M=y===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,g*M,0),d.push(0,M,0),h.push(.5,.5),p++;let A=p;for(let P=0;P<=s;P++){let U=P/s*c+a,G=Math.cos(U),F=Math.sin(U);b.x=_*F,b.y=g*M,b.z=_*G,f.push(b.x,b.y,b.z),d.push(0,M,0),T.x=G*.5+.5,T.y=F*.5*M+.5,h.push(T.x,T.y),p++}for(let P=0;P<s;P++){let D=C+P,U=A+P;y===!0?u.push(U,U+1,D):u.push(U+1,U,D),S+=3}l.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pi=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new R,y=new R,C=new R;for(let T=0;T<e.length;T+=3)h(e[T+0],w),h(e[T+1],y),h(e[T+2],C),c(w,y,C,v)}function c(v,w,y,C){let T=C+1,b=[];for(let S=0;S<=T;S++){b[S]=[];let _=v.clone().lerp(y,S/T),M=w.clone().lerp(y,S/T),A=T-S;for(let P=0;P<=A;P++)P===0&&S===T?b[S][P]=_:b[S][P]=_.clone().lerp(M,P/A)}for(let S=0;S<T;S++)for(let _=0;_<2*(T-S)-1;_++){let M=Math.floor(_/2);_%2===0?(d(b[S][M+1]),d(b[S+1][M]),d(b[S][M])):(d(b[S][M+1]),d(b[S+1][M+1]),d(b[S+1][M]))}}function l(v){let w=new R;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(v),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function u(){let v=new R;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let y=g(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;o.push(y,1-C)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let w=o[v+0],y=o[v+2],C=o[v+4],T=Math.max(w,y,C),b=Math.min(w,y,C);T>.9&&b<.1&&(w<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function h(v,w){let y=v*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function p(){let v=new R,w=new R,y=new R,C=new R,T=new Ct,b=new Ct,S=new Ct;for(let _=0,M=0;_<r.length;_+=9,M+=6){v.set(r[_+0],r[_+1],r[_+2]),w.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),T.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),C.copy(v).add(w).add(y).divideScalar(3);let A=g(C);x(T,M+0,v,A),x(b,M+2,w,A),x(S,M+4,y,A)}}function x(v,w,y,C){C<0&&v.x===1&&(o[w]=v.x-1),y.x===0&&y.z===0&&(o[w]=C/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var fn=class extends la{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}},hy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,d,h;if(n&&(r=my(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let p=e;p<s;p+=e)f=i[p],d=i[p+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>u&&(u=d);h=Math.max(l-a,u-c),h=h!==0?32767/h:0}return Ur(r,o,e,a,c,h,0),o}};function Lf(i,t,e,n,s){let r,o;if(s===Ay(i,t,e,n)>0)for(r=t;r<e;r+=n)o=rf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=rf(r,i[r],i[r+1],o);return o&&_a(o,o.next)&&(Br(o),o=o.next),o}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_a(e,e.next)||qe(e.prev,e,e.next)===0)){if(Br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ur(i,t,e,n,s,r,o){if(!i)return;!o&&r&&vy(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?fy(i,n,s,r):uy(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Br(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=dy(vs(i),t,e),Ur(i,t,e,n,s,r,2)):o===2&&py(i,t,e,n,s,r):Ur(vs(i),t,e,n,s,r,1);break}}}function uy(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&Ys(s,a,r,c,o,l,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,d=o.y,h=a<c?a<l?a:l:c<l?c:l,p=u<f?u<d?u:d:f<d?f:d,x=a>c?a>l?a:l:c>l?c:l,g=u>f?u>d?u:d:f>d?f:d,m=Ul(h,p,t,e,n),v=Ul(x,g,t,e,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=m&&y&&y.z<=v;){if(w.x>=h&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Ys(a,u,c,f,l,d,w.x,w.y)&&qe(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=h&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ys(a,u,c,f,l,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=h&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Ys(a,u,c,f,l,d,w.x,w.y)&&qe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ys(a,u,c,f,l,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!_a(s,r)&&Uf(s,n,n.next,r)&&Nr(s,r)&&Nr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Br(n),Br(n.next),n=i=r),n=n.next}while(n!==i);return vs(n)}function py(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sy(o,a)){let c=Nf(o,a);o=vs(o,o.next),c=vs(c,c.next),Ur(o,t,e,n,s,r,0),Ur(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function my(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Lf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(by(l));for(s.sort(gy),r=0;r<s.length;r++)e=xy(s[r],e);return e}function gy(i,t){return i.x-t.x}function xy(i,t){let e=yy(i,t);if(!e)return t;let n=Nf(e,i);return vs(n,n.next),vs(e,e.next)}function yy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ys(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Nr(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&_y(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function _y(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function vy(i,t,e,n){let s=i;do s.z===0&&(s.z=Ul(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,My(s)}function My(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Ul(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function by(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ys(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Sy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!wy(i,t)&&(Nr(i,t)&&Nr(t,i)&&Ty(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||_a(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _a(i,t){return i.x===t.x&&i.y===t.y}function Uf(i,t,e,n){let s=Uo(qe(i,t,e)),r=Uo(qe(i,t,n)),o=Uo(qe(e,n,i)),a=Uo(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Lo(i,e,t)||r===0&&Lo(i,n,t)||o===0&&Lo(e,i,n)||a===0&&Lo(e,t,n))}function Lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Uo(i){return i>0?1:i<0?-1:0}function wy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Nr(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Ty(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nf(i,t){let e=new Nl(i.i,i.x,i.y),n=new Nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rf(i,t,e,n){let s=new Nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ay(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];of(t),af(n,t);let o=t.length;e.forEach(of);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,af(n,e[c]);let a=hy.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function of(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function af(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ii=class i extends Ee{constructor(t=new fn([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ey,w,y=!1,C,T,b,S;m&&(w=m.getSpacedPoints(u),y=!0,d=!1,C=m.computeFrenetFrames(u,!1),T=new R,b=new R,S=new R),d||(g=0,h=0,p=0,x=0);let _=a.extractPoints(l),M=_.shape,A=_.holes;if(!Wi.isClockWise(M)){M=M.reverse();for(let lt=0,St=A.length;lt<St;lt++){let N=A[lt];Wi.isClockWise(N)&&(A[lt]=N.reverse())}}let D=Wi.triangulateShape(M,A),U=M;for(let lt=0,St=A.length;lt<St;lt++){let N=A[lt];M=M.concat(N)}function G(lt,St,N){return St||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(St,N)}let F=M.length,O=D.length;function k(lt,St,N){let zt,dt,Rt,wt=lt.x-St.x,qt=lt.y-St.y,Pt=N.x-lt.x,L=N.y-lt.y,E=wt*wt+qt*qt,$=wt*L-qt*Pt;if(Math.abs($)>Number.EPSILON){let rt=Math.sqrt(E),Q=Math.sqrt(Pt*Pt+L*L),W=St.x-qt/rt,nt=St.y+wt/rt,ot=N.x-L/Q,ft=N.y+Pt/Q,vt=((ot-W)*L-(ft-nt)*Pt)/(wt*L-qt*Pt);zt=W+wt*vt-lt.x,dt=nt+qt*vt-lt.y;let at=zt*zt+dt*dt;if(at<=2)return new Ct(zt,dt);Rt=Math.sqrt(at/2)}else{let rt=!1;wt>Number.EPSILON?Pt>Number.EPSILON&&(rt=!0):wt<-Number.EPSILON?Pt<-Number.EPSILON&&(rt=!0):Math.sign(qt)===Math.sign(L)&&(rt=!0),rt?(zt=-qt,dt=wt,Rt=Math.sqrt(E)):(zt=wt,dt=qt,Rt=Math.sqrt(E/2))}return new Ct(zt/Rt,dt/Rt)}let j=[];for(let lt=0,St=U.length,N=St-1,zt=lt+1;lt<St;lt++,N++,zt++)N===St&&(N=0),zt===St&&(zt=0),j[lt]=k(U[lt],U[N],U[zt]);let J=[],it,xt=j.concat();for(let lt=0,St=A.length;lt<St;lt++){let N=A[lt];it=[];for(let zt=0,dt=N.length,Rt=dt-1,wt=zt+1;zt<dt;zt++,Rt++,wt++)Rt===dt&&(Rt=0),wt===dt&&(wt=0),it[zt]=k(N[zt],N[Rt],N[wt]);J.push(it),xt=xt.concat(it)}for(let lt=0;lt<g;lt++){let St=lt/g,N=h*Math.cos(St*Math.PI/2),zt=p*Math.sin(St*Math.PI/2)+x;for(let dt=0,Rt=U.length;dt<Rt;dt++){let wt=G(U[dt],j[dt],zt);mt(wt.x,wt.y,-N)}for(let dt=0,Rt=A.length;dt<Rt;dt++){let wt=A[dt];it=J[dt];for(let qt=0,Pt=wt.length;qt<Pt;qt++){let L=G(wt[qt],it[qt],zt);mt(L.x,L.y,-N)}}}let pt=p+x;for(let lt=0;lt<F;lt++){let St=d?G(M[lt],xt[lt],pt):M[lt];y?(b.copy(C.normals[0]).multiplyScalar(St.x),T.copy(C.binormals[0]).multiplyScalar(St.y),S.copy(w[0]).add(b).add(T),mt(S.x,S.y,S.z)):mt(St.x,St.y,0)}for(let lt=1;lt<=u;lt++)for(let St=0;St<F;St++){let N=d?G(M[St],xt[St],pt):M[St];y?(b.copy(C.normals[lt]).multiplyScalar(N.x),T.copy(C.binormals[lt]).multiplyScalar(N.y),S.copy(w[lt]).add(b).add(T),mt(S.x,S.y,S.z)):mt(N.x,N.y,f/u*lt)}for(let lt=g-1;lt>=0;lt--){let St=lt/g,N=h*Math.cos(St*Math.PI/2),zt=p*Math.sin(St*Math.PI/2)+x;for(let dt=0,Rt=U.length;dt<Rt;dt++){let wt=G(U[dt],j[dt],zt);mt(wt.x,wt.y,f+N)}for(let dt=0,Rt=A.length;dt<Rt;dt++){let wt=A[dt];it=J[dt];for(let qt=0,Pt=wt.length;qt<Pt;qt++){let L=G(wt[qt],it[qt],zt);y?mt(L.x,L.y+w[u-1].y,w[u-1].x+N):mt(L.x,L.y,f+N)}}}q(),ht();function q(){let lt=s.length/3;if(d){let St=0,N=F*St;for(let zt=0;zt<O;zt++){let dt=D[zt];Ut(dt[2]+N,dt[1]+N,dt[0]+N)}St=u+g*2,N=F*St;for(let zt=0;zt<O;zt++){let dt=D[zt];Ut(dt[0]+N,dt[1]+N,dt[2]+N)}}else{for(let St=0;St<O;St++){let N=D[St];Ut(N[2],N[1],N[0])}for(let St=0;St<O;St++){let N=D[St];Ut(N[0]+F*u,N[1]+F*u,N[2]+F*u)}}n.addGroup(lt,s.length/3-lt,0)}function ht(){let lt=s.length/3,St=0;bt(U,St),St+=U.length;for(let N=0,zt=A.length;N<zt;N++){let dt=A[N];bt(dt,St),St+=dt.length}n.addGroup(lt,s.length/3-lt,1)}function bt(lt,St){let N=lt.length;for(;--N>=0;){let zt=N,dt=N-1;dt<0&&(dt=lt.length-1);for(let Rt=0,wt=u+g*2;Rt<wt;Rt++){let qt=F*Rt,Pt=F*(Rt+1),L=St+zt+qt,E=St+dt+qt,$=St+dt+Pt,rt=St+zt+Pt;It(L,E,$,rt)}}}function mt(lt,St,N){c.push(lt),c.push(St),c.push(N)}function Ut(lt,St,N){Xt(lt),Xt(St),Xt(N);let zt=s.length/3,dt=v.generateTopUV(n,s,zt-3,zt-2,zt-1);se(dt[0]),se(dt[1]),se(dt[2])}function It(lt,St,N,zt){Xt(lt),Xt(St),Xt(zt),Xt(St),Xt(N),Xt(zt);let dt=s.length/3,Rt=v.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);se(Rt[0]),se(Rt[1]),se(Rt[3]),se(Rt[1]),se(Rt[2]),se(Rt[3])}function Xt(lt){s.push(c[lt*3+0]),s.push(c[lt*3+1]),s.push(c[lt*3+2])}function se(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ca[s.type]().fromJSON(s)),new i(n,t.options)}},Ey={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ct(r,o),new Ct(a,c),new Ct(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],h=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ct(o,1-c),new Ct(l,1-f),new Ct(d,1-p),new Ct(x,1-m)]:[new Ct(a,1-c),new Ct(u,1-f),new Ct(h,1-p),new Ct(g,1-m)]}};function Cy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zr=class i extends ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ua=class i extends ha{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ki=class i extends Ee{constructor(t=new fn([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function l(u){let f=s.length/3,d=u.extractPoints(e),h=d.shape,p=d.holes;Wi.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Wi.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Wi.triangulateShape(h,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];h=h.concat(v)}for(let g=0,m=h.length;g<m;g++){let v=h[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],w=v[0]+f,y=v[1]+f,C=v[2]+f;n.push(w,y,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ry(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ry(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Be=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new R,d=new R,h=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],w=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let T=C/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+w*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(T+y,1-w),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let w=u[m][v+1],y=u[m][v],C=u[m+1][v],T=u[m+1][v+1];(m!==0||o>0)&&h.push(w,y,T),(m!==n-1||c<Math.PI)&&h.push(y,C,T)}this.setIndex(h),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sn=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new R,f=new R,d=new R;for(let h=0;h<=n;h++)for(let p=0;p<=s;p++){let x=p/s*r,g=h/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let p=1;p<=s;p++){let x=(s+1)*h+p-1,g=(s+1)*(h-1)+p-1,m=(s+1)*(h-1)+p,v=(s+1)*h+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var mi=class i extends Ee{constructor(t=new or(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,c=new R,l=new Ct,u=new R,f=[],d=[],h=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(h,2));function x(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),v(),m()}function g(w){u=t.getPointAt(w/e,u);let y=o.normals[w],C=o.binormals[w];for(let T=0;T<=s;T++){let b=T/s*Math.PI*2,S=Math.sin(b),_=-Math.cos(b);c.x=_*y.x+S*C.x,c.y=_*y.y+S*C.y,c.z=_*y.z+S*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){let C=(s+1)*(w-1)+(y-1),T=(s+1)*w+(y-1),b=(s+1)*w+y,S=(s+1)*(w-1)+y;p.push(C,T,S),p.push(T,b,S)}}function v(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)l.x=w/e,l.y=y/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var $i=class extends Zi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Or=class extends Zi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Tt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function No(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Iy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends ar{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eu:r=t,a=2*e-n;break;case nu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eu:o=t,c=2*n-e;break;case nu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-h)*g+(1.5+h)*x+.5*p,y=h*g-h*x;for(let C=0;C!==a;++C)r[C]=m*o[u+C]+v*o[l+C]+w*o[c+C]+y*o[f+C];return r}},zl=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},Ol=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case dl:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Iy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[h+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=dl;var Ms=class extends ti{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Go;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends ti{};kl.prototype.ValueTypeName="color";var Vl=class extends ti{};Vl.prototype.ValueTypeName="number";var Gl=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ae.slerpFlat(r,0,o,l-a,o,l,c);return r}},fa=class extends ti{InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends ti{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Go;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends ti{};Hl.prototype.ValueTypeName="vector";var Wl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],p=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null}}},Py=new Wl,Xl=class{constructor(t){this.manager=t!==void 0?t:Py,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ec=new fe,cf=new R,lf=new R,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hf=new fe,Mr=new R,Cc=new R,ql=class extends pa{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mr),Cc.copy(n.position),Cc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Cc),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hf)}},ma=class extends kr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Yl=class extends pa{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ah="\\[\\]\\.:\\/",Fy=new RegExp("["+ah+"]","g"),ch="[^"+ah+"]",Dy="[^"+ah.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",ch),Uy=/(WCOD+)?/.source.replace("WCOD",Dy),Ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),zy=new RegExp("^"+Ly+Uy+Ny+By+"$"),Oy=["material","materials","bones","map"],Zl=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fy,"")}static parseTrackName(t){let e=zy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Oy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Zl;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Qi=Math.PI/180,Fe=(i,t,e)=>Math.min(e,Math.max(t,i)),ei=i=>Math.min(1,Math.max(0,i)),xe=(i,t,e)=>i+(t-i)*e,Hr=i=>i*i*(3-2*i),ji=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},ni=(i,t)=>1-Math.exp(-i*t);function Ss(i,t,e,n=1,s=128){let r=document.createElement("canvas");r.width=Math.max(2,Math.round(i*s)),r.height=Math.max(2,Math.round(t*s));let o=r.getContext("2d");o.scale(s,s),e(o,i,t);let a=new Ri(r);return a.colorSpace=Je,a.wrapS=a.wrapT=Rr,a.anisotropy=n,a.userData.size=[i,t],a}function va(i,t){if(!i)return null;let e=new Image;return e.onload=()=>{try{t(e)}catch{}},e.onerror=()=>{},e.decoding="async",e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),e}var Bt=(i,t=.9,e)=>new $i(Object.assign({color:i,roughness:t},e));function ae(i,t,e,n=0,s=0,r=0,o=!0){let a=new Ue(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var We=(i,t,e,n,s,r,o,a,c)=>ae(i,new Un(e,n,s),t,r,o,a,c);function ii(i,t){i&&(i.traverse(e=>{e.geometry&&e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:e.material?[e.material]:[])n.map&&!(t&&t.has(n.map))&&n.map.dispose(),n.dispose()}),i.removeFromParent())}function lh(i,t=6){let e=/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(i||"");if(!e)return null;let n=parseFloat(e[3]),s=parseFloat(e[4]);if(!(n>0&&s>0))return null;let r=i.replace(/<svg\b/,o=>o+` width="${Math.round(n*t)}" height="${Math.round(s*t)}"`);return r.indexOf("xmlns=")<0&&(r=r.replace(/<svg\b/,o=>o+' xmlns="http://www.w3.org/2000/svg"')),[r,n,s]}function Bf(i,t,e,n){let s=lh(i);if(!s)return null;let r=t*s[1]/s[2],o=new $i({color:"#ffffff",roughness:1,alphaTest:.5,side:Ye}),a=new Ue(new fi(r,t),o);return a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,va(s[0],c=>{if(!a.parent)return;let l=document.createElement("canvas");l.width=Math.round(s[1]*6),l.height=Math.round(s[2]*6),l.getContext("2d").drawImage(c,0,0,l.width,l.height);let u=new Ri(l);u.colorSpace=Je,u.anisotropy=e,o.map=u,o.needsUpdate=!0,a.visible=!0,n()}),a.userData.w=r,a}var Gf=(i,t=.45)=>{let e=new fn;for(let n=0;n<10;n++){let s=n*Math.PI/5+Math.PI/2,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},Hf=[[0,-17],[3.2,-9.6],[9.6,-13],[7.8,-5.4],[15.4,-4.8],[10,.4],[14.6,4.8],[6.6,4.6],[5.8,13],[0,7.6],[-5.8,13],[-6.6,4.6],[-14.6,4.8],[-10,.4],[-15.4,-4.8],[-7.8,-5.4],[-9.6,-13],[-3.2,-9.6]];function ky(i){if(i==="ball")return new Be(.075,14,10).translate(0,-.085,0);let t=new fn;if(i==="flag")t.moveTo(-.1,0),t.lineTo(.1,0),t.lineTo(0,-.2),t.closePath();else if(i==="heart")t.moveTo(0,-.2),t.bezierCurveTo(-.15,-.11,-.16,-.03,-.12,0),t.bezierCurveTo(-.08,.03,-.02,.02,0,-.03),t.bezierCurveTo(.02,.02,.08,.03,.12,0),t.bezierCurveTo(.16,-.03,.15,-.11,0,-.2);else{if(i==="star")return new Ki(Gf(.1)).translate(0,-.1,0);if(i==="flower")return new Xn(.085,20).translate(0,-.09,0);if(i==="leaf")Hf.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*.0075,-n*.0075-.13)),t.closePath();else return null}return new Ki(t)}var Vy=1.134/80,Gy={tsuyu:.42/80,summer:.42/40};function tn(){let i=[],t=[],e=[],n=new Tt,s=new fe,r=new fe,o=new ge,a=new R,c=new Ae,l=new Hn(0,0,0,"YXZ"),u=new R,f=new R,d=new fe,h=[],p=m=>{m&&m.isQuaternion?c.copy(m):(l.set(m?m[0]:0,m?m[1]:0,m?m[2]:0),c.setFromEuler(l))},x=m=>{Array.isArray(m)?u.set(m[0],m[1],m[2]):u.setScalar(m??1)},g={add(m,v,w=0,y=0,C=0,T,b){let S=m.index?m.toNonIndexed():m;p(T),x(b),s.compose(f.set(w,y,C),c,u).premultiply(d),o.getNormalMatrix(s);let _=S.attributes.position,M=S.attributes.normal,A=typeof v=="function";A||n.set(v);for(let P=0;P<_.count;P++)a.fromBufferAttribute(_,P),A&&v(a,n),a.applyMatrix4(s),i.push(a.x,a.y,a.z),a.fromBufferAttribute(M,P).applyMatrix3(o).normalize(),t.push(a.x,a.y,a.z),e.push(n.r,n.g,n.b);return S!==m&&S.dispose(),m.dispose(),g},group(m,v,w,y,C,T){return h.push(d.clone()),p(y),x(C),d.multiply(r.compose(f.set(m,v,w),c,u)),T(),d.copy(h.pop()),g},count:()=>i.length/9,mesh(m=.85,v,w=!0){let y=new Ee;y.setAttribute("position",new ee(i,3)),y.setAttribute("normal",new ee(t,3)),y.setAttribute("color",new ee(e,3));let C=new Ue(y,Bt("#ffffff",m,Object.assign({vertexColors:!0},v)));return C.castShadow=w,C.receiveShadow=!0,C}};return g}var Se=(i=1,t=14,e=10)=>new Be(i,t,e),wn=(i,t,e,n=16,s=!1)=>new He(i,t,e,n,1,s),gn=(i,t,e)=>new Un(i,t,e),ws=i=>new R(i[0],i[1],i[2]||0),Hy=(i,t,e=14,n=6)=>new mi(new En(i.map(ws)),e,t,n,!1);function qn(i,t,e,n,s,r){i.add(Hy(t,e,s,r),n);let o=t[0],a=t[t.length-1];i.add(Se(e,8,6),n,o[0],o[1],o[2]||0),i.add(Se(e,8,6),n,a[0],a[1],a[2]||0)}function Wr(i,t,e,n,s){let r=[[-i/2,s,-t/2],[i/2,s,-t/2],[i/2,s,t/2],[-i/2,s,t/2]],o=[[-e/2,0,-n/2],[e/2,0,-n/2],[e/2,0,n/2],[-e/2,0,n/2]],a=[[r[3],r[2],r[1],r[0]],[o[0],o[1],o[2],o[3]],[o[3],o[2],r[2],r[3]],[o[1],o[0],r[0],r[1]],[o[2],o[1],r[1],r[2]],[o[0],o[3],r[3],r[0]]],c=[];for(let[u,f,d,h]of a)c.push(...u,...f,...d,...u,...d,...h);let l=new Ee;return l.setAttribute("position",new ee(c,3)),l.computeVertexNormals(),l}function Wf(i,t){let e=new fn;return i.forEach(([n,s],r)=>e[r?"lineTo":"moveTo"](n,s)),e.closePath(),new Ii(e,{depth:t,bevelEnabled:!1,curveSegments:6}).translate(0,0,-t/2)}function si(i,t,e,n,s,r=0,o=!1){let a=e*Math.sqrt(Math.max(0,1-(n/i)**2-(s/t)**2));o&&(a=-a);let c=n/(i*i),l=s/(t*t),u=a/(e*e),f=Math.hypot(c,l,u)||1;return{x:n+c/f*r,y:s+l/f*r,z:a+u/f*r,rx:-Math.asin(l/f),ry:Math.atan2(c,u)}}function zf(i,t,e,n,s,r,o,a=0,c=[0,0,0]){let l=s.map(([u,f])=>{let d=si(t,e,n,u,f,a);return[d.x+c[0],d.y+c[1],d.z+c[2]]});qn(i,l,r,o,Math.max(8,s.length*3),5)}var qr=(i,t,e,n=8)=>Array.from({length:n+1},(s,r)=>{let o=r/n,a=1-o;return[a*a*i[0]+2*a*o*t[0]+o*o*e[0],a*a*i[1]+2*a*o*t[1]+o*o*e[1]]}),Wy=new R(0,1,0),Xy=new R(1,0,0),Of=(i,t,e=Wy)=>new Ae().setFromUnitVectors(e,ws(t).sub(ws(i)).normalize()),kf=(i,t,e,n)=>i.set(t).lerp(qy.set(e),n),qy=new Tt,Vf=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Xr=(i,t=.7)=>Wf(Hf.map(([e,n])=>[e*i,-n*i]),t),hh={halloween(){let i=tn(),t=22,e=16,n=20,s=16,r=(c,l)=>1+.06*Math.cos(c*8)*l,o=new Be(1,32,16,-Math.PI/2);{let c=o.attributes.position;for(let l=0;l<c.count;l++){let u=c.getX(l),f=c.getY(l),d=c.getZ(l),h=Math.sqrt(Math.max(0,1-f*f)),p=r(Math.atan2(d,u),h);c.setXYZ(l,u*p,f*(.9+.1*h),d*p)}o.computeVertexNormals()}i.add(o,(c,l)=>{let u=Math.sqrt(Math.max(0,1-c.y*c.y));kf(l,"#F0A04B","#C97A30",Vf(.55,1,(1-Math.cos(Math.atan2(c.z,c.x)*8))/2)*u*.9)},0,s,0,null,[t,e,n]);let a=(c,l,u=0)=>{let f=si(t,e,n,c,l,u),d=c/t,h=l/e,p=Math.sqrt(Math.max(0,1-d*d-h*h)),x=r(Math.atan2(p,d),Math.sqrt(Math.max(0,1-h*h)));return f.x*=x,f.z*=x,f.y+=s,f};for(let c of[-1,1]){let l=a(c*8.33,1,.2);i.add(Wf([[c*1.67,3],[-c*3.33,-1],[c*1.67,-2]],1.4),"#5A3A24",l.x,l.y,l.z,[l.rx,l.ry,0])}{let c=qr([-9,-7],[0,-13],[9,-7],10).map(([l,u])=>{let f=a(l,u,.3);return[f.x,f.y,f.z]});qn(i,c,1.2,"#5A3A24",24,5)}return qn(i,[[0,s+14.6,0],[.6,s+19,0],[3,s+22.5,0],[7,s+24.5,0]],1.7,"#5C8A3A",12,7),i.add(Se(7,16,12),"#9F8BD6",26,7,8),i.add(Se(6,16,12),"#F7A9C4",-26,6,6),{g:i.mesh(.8),r:.42}},newyear(){let i=tn();return i.add(Wr(48,46,60,56,12),"#C9A97A"),i.add(Se(1,24,14),"#FFFFFF",0,21,0,null,[26,10,22]),i.add(Se(1,24,14),"#FFFFFF",0,37,0,null,[19,8,16]),i.add(Se(8,18,12),"#F5A43A",0,51.5,0,null,[1,.92,1]),i.add(wn(.9,.9,2.6,8),"#5C8A3A",0,59.4,0),i.add(Se(1,10,8),"#5C8A3A",4.6,60.2,0,[0,0,.45],[5,1.1,2.6]),{g:i.mesh(.85),r:.46}},valentine(){let i=tn(),t="#FFFFFF";i.add(gn(48,32,42),"#F497B0",0,16,0),i.add(gn(56,12,50),"#F7A9C4",0,36,0),i.add(gn(5,30.6,43),t,0,15.3,0),i.add(gn(48.8,30.6,5),t,0,15.3,0),i.add(gn(5.4,12.8,50.8),t,0,36,0),i.add(gn(56.8,12.8,5.4),t,0,36,0);for(let e of[-1,1])i.add(Se(1,14,10),t,e*7.8,47.4,0,[0,0,e*.42],[7.6,4.6,4]);return i.add(Se(2.9,12,8),t,0,44.8,0),{g:i.mesh(.8),r:.44}},sakura(){let i=tn(),t="#8B5A3C";i.add(wn(10,7,28,20),"#7EC4E8",0,14,0),i.add(new Sn(10,1.1,8,20),"#7EC4E8",0,28,0,[Math.PI/2,0,0]);let e=[[-26,70,6],[28,68,-4],[2,74,-2],[-8,62,20],[10,60,-20]],n=[[-12,48,3],[12,46,-2],[2,50,-1],[-5,46,9],[6,45,-9]];return e.forEach((r,o)=>qn(i,[[0,24,0],n[o],r],1.3,t,12,6)),[[-26,70,6],[-16,62,5],[28,68,-4],[16,58,-3],[2,74,-2],[-6,52,2],[10,46,0],[-8,62,20],[-4,50,12],[10,60,-20],[6,49,-11],[-20,52,-6],[20,50,8]].forEach(([r,o,a],c)=>{let l=Math.hypot(r,a),u=l<5?c*1.9:Math.atan2(r,a),f=l<5?-1.2:-.45;i.group(r,o,a,[f,u,c*.7],1,()=>{for(let d=0;d<5;d++){let h=d*Math.PI*2/5+Math.PI/2;i.add(Se(3.3,8,6),"#F9C6D3",Math.cos(h)*3.5,Math.sin(h)*3.5,0,null,[1,1,.5])}i.add(Se(1.9,8,6),"#E8869E",0,0,.9,null,[1,1,.8])})}),{g:i.mesh(.85),r:.34}},kodomo(){let i=new de,t=tn(),e=-30;t.add(wn(1.7,1.9,92,10),"#8B5A3C",e,46,0),t.add(Se(4,14,10),"#F5C843",e,93,0),t.add(wn(5,6.6,3,14),"#8B5A3C",e,1.5,0),i.add(t.mesh(.85));let n=[[76,50,"#2E2A33"],[52,44,"#E8505A"],[28,36,"#5B8FD9"]].map(([s,r,o])=>{let a=tn(),c=[[5.4,0],[7.4,2.5],[8,r*.32],[6.8,r*.7],[4.4,r],[6.9,r+8]].map(([u,f])=>new Ct(u,f));a.group(0,0,0,null,[1,1,.62],()=>{a.add(new di(c,18),o,0,0,0,[0,0,-Math.PI/2]),a.add(new Sn(5.4,.9,6,18),"#FFFFFF",0,0,0,[0,Math.PI/2,0])});for(let u of[-1,1])a.add(Se(2.7,10,8),"#FFFFFF",8,1.6,u*4.9,null,[1,1,.35]),a.add(Se(1.3,8,6),"#2E2A33",8.3,1.6,u*5.6,null,[1,1,.4]);let l=a.mesh(.85,{side:Ye});return l.position.set(e+2,s,0),i.add(l),l});return{g:i,r:.45,tick(s){n.forEach((r,o)=>{r.rotation.y=Math.sin(s*1.5+o*1.3)*.15,r.rotation.z=Math.sin(s*1.1+o*.9)*.05-.05})}}},tanabata(){let i=tn(),t="#7CC26A",e=o=>-6*(o/92)**1.6;qn(i,[1.7,30,62,92].map(o=>[e(o),o,0]),1.7,"#5C8A3A",16,7);let n=(o,a)=>{let c=[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],l=ws(a).sub(ws(o)).length();i.add(Se(1,10,6),t,c[0],c[1],c[2],Of(o,a,Xy),[l/2,2.1,2.1])},s=["#F0728E","#F5C843","#7EC4E8","#B8A6EC","#7CC26A","#F0A04B"];[[22,26,6],[52,22,-5],[18,48,-7],[58,46,7],[26,70,3],[56,70,-4]].forEach(([o,a,c],l)=>{let u=o-40,f=98-a,d=u<0?-1:1;n([e(f-2),f-2,0],[u,f,c]),i.add(gn(6,14,.7),s[l],u-d*1,f-9.5,c,[0,l*.9-1.6,0]),i.add(wn(.3,.3,3,5),"#B9A79A",u-d*1,f-1.5,c)}),[[5,84,12],[-9,60,-14],[7,40,13],[-5,30,-12],[-11,87,-7],[3,91,3]].forEach(([o,a,c])=>n([e(a-3),a-3,0],[o+e(a),a,c]));let r=i.mesh(.85);return{g:r,r:.3,tick(o){r.rotation.z=Math.sin(o*.9)*.02,r.rotation.x=Math.sin(o*.7+1)*.012}}},summer(){let i=tn(),t=32,e=.5;i.add(new Be(t,22,22,-e,e*2,0,Math.PI),(s,r)=>kf(r,"#3E8A45","#2C6A36",Vf(.2,.8,Math.abs(Math.sin(Math.atan2(s.z,-s.x)*9+Math.sin(s.y*.55)*.5)))),0,t,0,[0,0,Math.PI/2]);let n=(s,r)=>{let o=new fn;return o.moveTo(-s,0),o.absarc(0,0,s,Math.PI,Math.PI*2,!1),r>0&&(o.lineTo(r,0),o.absarc(0,0,r,Math.PI*2,Math.PI,!0)),o.closePath(),new Ki(o,18)};for(let s of[1,-1]){let r=new R(0,Math.sin(e),s*Math.cos(e)),o=new R(0,Math.cos(e),-s*Math.sin(e)),a=new R().crossVectors(o,r),c=new Ae().setFromRotationMatrix(new fe().makeBasis(a,o,r));i.group(0,t,0,c,1,()=>{i.add(n(t,t-1.4),"#3E8A45"),i.add(n(t-1.4,t-3.2),"#F2EFC9"),i.add(n(t-3.2,0),"#E8505A"),[[-14,8],[0,12],[14,8]].forEach(([l,u])=>i.add(Se(1,8,6),"#2E2A33",l,-u,.2,null,[1.6,2.6,.8]))})}return{g:i.mesh(.75),r:.4}},tsukimi(){let i=tn(),t="#B9A06A",e="#E7D9B0",n=-13;i.add(wn(5.2,6.4,14,16),"#C9A97A",n,7,0);let s=[[[n,12,0],[n-1.5,30,0],[n-3,48,0]],[[n,12,0],[n-5,45,3],[n-17,66,5]],[[n+1,12,0],[n+7,45,-3],[n+25,62,-4]],[[n,12,1],[n+1,44,8],[n+5,60,18]],[[n,12,-1],[n-3,42,-8],[n-3,58,-16]]],r=[[[n-3,48,0],[n+1,64,0]],[[n-17,66,5],[n-15,52,6]],[[n+25,62,-4],[n+37,61,-5]],[[n+5,60,18],[n+8,47,23]],[[n-3,58,-16],[n-2,45,-21]]];s.forEach(a=>qn(i,a,1.1,t,12,5)),r.forEach(([a,c])=>{let l=ws(c).sub(ws(a)).length();i.add(Se(1,10,8),e,(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2,Of(a,c),[2.9,l/2+1.5,2.9])});let o=19;return i.add(Wr(22,22,30,30,8),"#C9A97A",o,0,0),[[-6.4,3.7],[6.4,3.7],[0,-7.4]].forEach(([a,c])=>i.add(Se(6,14,10),"#FFFFFF",o+a,13.6,c)),i.add(Se(6,14,10),"#FFFFFF",o,23,0),{g:i.mesh(.85),r:.44}},momiji(){let i=new de,t=tn(),e=32,n=22,s=26;t.add(new Be(1,24,10,0,Math.PI*2,0,Math.PI/2),"#E7A05A",0,0,0,null,[e,n,s]);let r=[[20,56,"#E8505A",-20],[34,50,"#F5C843",10],[48,52,"#D9772E",-8],[60,58,"#E8505A",24],[28,62,"#F0A04B",0],[52,63,"#F5C843",-30]],o=f=>s*Math.sqrt(Math.max(0,1-(f/e)**2)),a=-Math.PI/2+.16,c=2.4,l=(f,d,h,p,x)=>{let g=p*Math.PI/180;if(d<7){t.add(Xr(.42),h,f,c,x?-o(f)-1.5:o(f)+3,[a,x?Math.PI:0,x?g:-g]);return}let m=si(e,n,s,f,d,.5,x);t.add(Xr(.42),h,m.x,m.y,m.z,[m.rx,m.ry,x?g:-g])};r.forEach(([f,d,h,p],x)=>{l(f-40,66-d,h,p,!1),l(40-f+(x%2?3:-3),66-d+x%3*2-1,r[(x+2)%6][2],p,!0)});{let f=si(e,n,s,-2,21.4,.5);t.add(Xr(.4),"#F5C843",f.x,f.y,f.z,[f.rx,f.ry,2.2])}t.add(Xr(.4),"#F0A04B",-e-2.5,c,5,[a,-Math.PI/2,.5]),t.add(Xr(.4),"#D9772E",e+3,c,-4,[a,Math.PI/2,-.4]),t.group(6,27.5,3,[0,.25,.24],1,()=>{t.add(Se(1,18,12),"#9B5C9E",0,0,0,null,[15.5,6.8,6.8]),t.add(Se(1,14,10),"#F7D774",12.6,.2,0,null,[3.4,5,5])}),i.add(t.mesh(.85));let u=tn();return qn(u,[[4,40,3],[1.5,45.5,3],[4,51,3]],1,"#BDB5C8",10,5),qn(u,[[12,42,3],[9.5,47.5,3],[12,53,3]],1,"#BDB5C8",10,5),i.add(u.mesh(1,{transparent:!0,opacity:.7,depthWrite:!1},!1)),{g:i,r:.46}},toshikoshi(){let i=tn(),t=n=>34-6*n/26,e=n=>28-5*n/26;i.add(Wr(56,46,68,56,26),"#E8505A");for(let n of[6,16]){for(let s=-t(n)+5;s<t(n)-3;s+=8)for(let r of[-1,1])i.add(gn(4,1.3,.7),"#F7C1C6",s+2,n,r*(e(n)+.12));for(let s=-e(n)+5;s<e(n)-3;s+=8)for(let r of[-1,1])i.add(gn(.7,1.3,4),"#F7C1C6",r*(t(n)+.12),n,s+2)}return i.add(gn(72,7,60),"#C9A97A",0,28.5,0),i.add(wn(11.5,14,7,20),"#E6D2AE",0,35.5,0),[[-7,42.4,2.5],[7,42.4,2.5],[0,42.4,-8.5],[0,50.6,-1]].forEach(([n,s,r])=>{i.add(Se(6,16,12),"#F5A031",n,s,r,null,[1,.9,1]),i.add(wn(.9,1.1,1.3,6),"#3E7A30",n+.4,s+5.6,r)}),{g:i.mesh(.85),r:.5}},setsubun(){let i=tn(),t=-14,e="#D9B886",n="#8B6A3E",s="#EED19A";i.add(Wr(40,36,34,30,26),e,t,0,0);for(let a of[-1,1])i.add(gn(41.4,2,2),n,t,25.6,a*17.6),i.add(gn(2,2,37.2),n,t+a*19.7,25.6,0);let r=a=>Math.sin(a*12.9898)*43758.5453%1,o=0;return[[4,27.4,8.2],[3,31.8,8],[2,35.8,7.4]].forEach(([a,c,l])=>{for(let u=0;u<a;u++)for(let f=0;f<a;f++)o++,i.add(Se(3.6,9,7),s,t+(u-(a-1)/2)*l+r(o)*1.2,c+r(o+50)*.8,(f-(a-1)/2)*l+r(o+99)*1.2,null,[1,.86,1])}),i.group(23,18.2,7,[-.22,-.18,-.17],1,()=>{i.add(Se(1,26,16),"#E8505A",0,0,0,null,[16,18,5.5]);for(let u of[-1,1]){i.add(new pi(3.5,11.5,12),"#F5C843",u*9,19,0,[0,0,-u*.3]),zf(i,16,18,5.5,qr([u*10,4],[u*6,8],[u*2,4],6),1.15,"#2E2A33",.5),qn(i,[[u*14,12,-1],[u*16.6,19.5,-1.5],[u*12.4,26,-1]],1.5,"#5A3A24",10,6);{let f=si(16,18,5.5,u*3.6,-9.2,.9);i.add(new pi(1.3,3.2,8),"#FFFFFF",f.x,f.y-1.2,f.z,[Math.PI,0,0])}}zf(i,16,18,5.5,qr([-7,-7],[0,-12],[7,-7],8),1.1,"#2E2A33",.5)}),{g:i.mesh(.85),r:.46}},hina(){let i=tn(),t="#2E2A33",e="#FBF3EA",n="#F5C843";i.add(Wr(68,38,76,44,14),"#E8505A"),i.add(gn(69.8,1.6,39.8),n,0,12.2,0);let s=(r,o,a,c)=>{let l=f=>14-6*(f-14)/26;i.add(wn(8,14,26,20),o,r,27,0),i.add(Se(1,16,8),o,r,40,0,null,[8,2.4,8]);for(let f of[-1,1]){let d=[[f*6,39.6],[f*3,27],[0,14.6]].map(([h,p])=>{let x=l(p)+.3;return[r+h,p,Math.sqrt(Math.max(0,x*x-h*h))]});qn(i,d,.8,a,10,5)}c&&i.add(wn(11.3,12,3,20,!0),n,r,26,0);let u=49;i.add(Se(9,20,14),e,r,u,0),i.add(new Be(9.5,20,10,0,Math.PI*2,0,c?1.72:1.5),t,r,u,0,[-.55,0,0]),c?(i.add(Se(1,12,10),t,r,u-8,-7.4,null,[6.6,11,2.8]),i.add(new pi(4.6,6.4,6),n,r,u+11.2,-.6)):i.add(wn(2.5,3,9,10),t,r,u+12.4,-1.4);{let f=qr([-2.9,-3.3],[0,-5.6],[2.9,-3.3],6).map(([d,h])=>{let p=si(9,9,9,d,h,.25);return[r+p.x,u+p.y,p.z]});qn(i,f,.55,"#3A2A33",10,5)}for(let f of[-1,1]){let d=si(9,9,9,f*4.4,-2.6,.05);i.add(Se(1,8,6),"#FF9DB2",r+d.x,u+d.y,d.z,[d.rx,d.ry,0],[2,2,.5]);let h=si(9,9,9,f*3.1,.2,.1);i.add(Se(1,8,6),"#3A2A33",r+h.x,u+h.y,h.z,[h.rx,h.ry,0],[.9,.9,.45])}};return s(-16,"#2E3A6E","#5B6FB0",!1),s(16,"#E8505A","#F7C1C6",!0),{g:i.mesh(.85),r:.5}}},uh={tsuyu(){let i=tn(),t=-24;i.add(wn(.5,.5,14,5),"#9AA3B5",0,-7,0),i.add(Se(11,20,14),"#FFFFFF",0,t,0);let e=[[0,-52],[15.5,-52.6],[15.2,-51],[12.4,-44],[9,-37],[6.4,-32.5],[4.5,-31]].map(([s,r])=>new Ct(s,r));i.add(new di(e,20),"#FFFFFF"),i.add(new Sn(7.6,1.3,8,18),"#F0728E",0,-34.2,0,[Math.PI/2,0,0]);for(let s of[-1,1]){let r=si(11,11,11,s*4,1,.1);i.add(Se(1,8,6),"#3A3147",r.x,t+r.y,r.z,[r.rx,r.ry,0],[1.4,1.4,.6])}{let s=qr([-3,-3],[0,-5.4],[3,-3],6).map(([r,o])=>{let a=si(11,11,11,r,o,.3);return[a.x,t+a.y,a.z]});qn(i,s,.7,"#3A3147",10,5)}let n=i.mesh(.9,{side:Ye},!1);return{g:n,tick(s){n.rotation.z=Math.sin(s*1.7)*.09,n.rotation.x=Math.sin(s*1.1+.8)*.04}}},summer(){let i=new de,t=tn(),e=tn(),n=tn();t.add(wn(.45,.45,14,5),"#9AA3B5",0,-7,0),t.add(new Sn(12,.7,6,24),"#6FA8C2",0,-26,0,[Math.PI/2,0,0]),t.add(wn(.3,.3,12,5),"#9AA3B5",0,-27,0),t.add(Se(1.6,10,8),"#C9A44C",0,-29,0),[-.9,0,.9].forEach((r,o)=>{let a=si(12,12,12,Math.sin(r)*8,4.5+(o===1?1.4:0),.15);t.add(Se(1,8,6),"#F0728E",a.x,-26+a.y,a.z,[a.rx,a.ry,0],[2,1.5,.5])}),i.add(t.mesh(.8,null,!1)),e.add(new Be(12,24,12,0,Math.PI*2,0,Math.PI/2),"#CDEEF7",0,-26,0),i.add(e.mesh(.25,{transparent:!0,opacity:.72,side:Ye,depthWrite:!1},!1)),n.add(wn(.3,.3,4,5),"#9AA3B5",0,-2,0),n.add(gn(10,20,.5),"#FFF3C9",0,-14,0),n.add(gn(10.6,1,.6),"#C9A44C",0,-4.2,0),n.add(gn(10.6,1,.6),"#C9A44C",0,-23.8,0);let s=n.mesh(.9,{side:Ye},!1);return s.position.y=-32,i.add(s),{g:i,tick(r){i.rotation.z=Math.sin(r*2.1)*.07,s.rotation.z=Math.sin(r*2.1-.9)*.22,s.rotation.y=Math.sin(r*.8)*.5}}}},uv={item:Object.keys(hh).concat("christmas"),hang:Object.keys(uh)};function Xf(i,t,e){let n={solid:0,item:null,board:null,hang:null,strings:[],u:0,v:0,n:6,key:"",tick:null,hangTick:null,kind:""},s=new de;i.add(s);function r(){for(let c of n.strings)ii(c);n.strings=[],ii(n.item),n.item=null,n.board=null,ii(n.hang),n.hang=null,n.solid=0,n.tick=null,n.hangTick=null,n.kind=""}function o(){let c=new de,l=tn(),u=tn();l.add(new He(.08,.1,.24,12),"#8B5A3C",0,.12,0),[[.5,.62,.2],[.4,.56,.56],[.29,.5,.9]].forEach(([h,p,x],g)=>l.add(new pi(h,p,24),g%2?"#347A3C":"#3E8A45",0,x+p/2,0)),c.add(l.mesh(.9));let f=ae(c,new Ii(Gf(.12),{depth:.03,bevelEnabled:!1}),Bt("#F5C843",.5,{emissive:"#F5C843",emissiveIntensity:.25}),0,1.47,-.015,!1);f.name="star";let d=["#E8505A","#F5C843","#7EC4E8","#FFFFFF"];return[[.3,.42,.5],[-.34,.5,2.2],[.1,.5,3.9],[.27,.8,1.3],[-.24,.82,3.2],[.02,.86,5.2],[.16,1.12,2.6],[-.15,1.14,.4]].forEach(([h,p,x],g)=>{let m=Math.abs(h)+.02;u.add(new Be(.052,12,8),d[g%4],Math.cos(x)*m,p,Math.sin(x)*m)}),c.add(u.mesh(.45,null,!1)),c}function a(){if(!n.item||n.board)return;let c=[n.v,n.u,n.n-n.v,n.n-n.u];n.item.rotation.y=[0,Math.PI/2,Math.PI,-Math.PI/2][c.indexOf(Math.min(c[0],c[1],c[2],c[3]))]}return n.set=(c,l,u,f)=>{if(r(),n.n=u,!!c){if(c.garland&&c.garland[0]){let[d,h]=c.garland,p=ky(d);p&&l.forEach(x=>{let g=new de;g.position.z=.02,x.g.add(g),n.strings.push(g);let m=u*.05,v=u*.95,w=f-.1,y=.1+u*.03,C=new or(new R(m,w,.02),new R((m+v)/2,w-y*2,.02),new R(v,w,.02)),T=ae(g,new mi(C,24,.008,5),Bt("#B9A79A",.9),0,0,0,!1);T.receiveShadow=!1;let b=h.map(S=>Bt(S,.8,{side:Ye}));for(let S=1;S<11;S++){let _=C.getPoint(S/11),M=ae(g,p,b[S%b.length],_.x,_.y,d==="ball"?.06:.03,!1);if(M.receiveShadow=!1,d==="flower"){let A=ae(g,new Xn(.032,12),Bt("#F5C04A",.8),_.x,_.y-.09,.034,!1);A.receiveShadow=!1}}g.traverse(S=>{S.castShadow=!1})})}if(c.item){let d=n.item=new de;s.add(d);let h=null;if(c.id==="christmas")d.add(o()),n.solid=.5,n.kind="solid";else{if(Object.prototype.hasOwnProperty.call(hh,c.id))try{h=hh[c.id]()}catch{h=null}if(h){let p=new de;p.scale.setScalar(Vy),p.add(h.g),d.add(p),n.solid=h.r||.42,n.tick=h.tick||null,n.kind="solid"}else{let p=lh(c.item),x=p?1.05*p[2]/p[1]*1.08:1.2,g=n.board=Bf(c.item,x,t,e);g&&(g.position.y=x/2-x*.04,d.add(g));let m=ae(d,new Xn(.42,24),new Ln({color:"#3A283C",transparent:!0,opacity:.16,depthWrite:!1}),0,.012,0,!1);m.rotation.x=-Math.PI/2,m.receiveShadow=!1,n.solid=.42,n.kind="board"}}d.position.set(n.u,0,n.v),a()}if(c.hang&&l[0]){let d=n.hang=new de;l[0].g.add(d);let h=null;if(Object.prototype.hasOwnProperty.call(uh,c.id))try{h=uh[c.id]()}catch{h=null}if(h){d.position.set(l[0].at(u/2-1.25),f-.46-(n.strings.length?.16:0),.2);let x=new de;x.scale.setScalar(Gy[c.id]||.42/80),x.add(h.g),d.add(x);let g=ae(d,new He(.012,.012,.2,6),Bt("#B9A79A",.9),0,0,-.2/2,!1);g.rotation.x=Math.PI/2,g.receiveShadow=!1,g.name="peg",n.hangTick=h.tick||null}else{let p=lh(c.hang),x=p?.42*p[2]/p[1]:.63,g=Bf(c.hang,x,t,e);d.position.set(l[0].at(u/2-1.25),f-.46,.06),g&&(g.position.y=-x/2,d.add(g),n.hangTick=m=>{d.rotation.z=Math.sin(m*2.1)*.1})}}e()}},n.place=(c,l)=>{n.u=c,n.v=l,n.item&&(n.item.position.set(c,0,l),a())},n.update=(c,l,u,f)=>{if(n.board&&n.item){let d=Math.atan2(u.position.x-n.item.position.x,u.position.z-n.item.position.z);Math.abs(d-n.item.rotation.y)>.002&&(n.item.rotation.y=d)}return f||(n.tick&&n.tick(l),n.hangTick&&n.hangTick(l)),!1},n.dispose=()=>{r(),i.remove(s)},n}var Yr=new R;function Yn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Yr.copy(t),Yr[n]=0,Yr.normalize();let l=.5*o/(o+a),u=1-Yr.angleTo(i)/c;return Math.sign(Yr[e])===1?u*l:a/(o+a)+l+l*(1-u)}var Ma=class extends Un{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new R,c=new R,l=new R(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,h=u.length/6,p=new R,x=.5/s;for(let g=0,m=0;g<u.length;g+=3,m+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*r,u[g+1]=l.y*Math.sign(a.y)+c.y*r,u[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/h)){case 0:p.set(1,0,0),d[m+0]=Yn(p,c,"z","y",r,n),d[m+1]=1-Yn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),d[m+0]=1-Yn(p,c,"z","y",r,n),d[m+1]=1-Yn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),d[m+0]=1-Yn(p,c,"x","z",r,t),d[m+1]=Yn(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),d[m+0]=1-Yn(p,c,"x","z",r,t),d[m+1]=1-Yn(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),d[m+0]=1-Yn(p,c,"x","y",r,t),d[m+1]=1-Yn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),d[m+0]=Yn(p,c,"x","y",r,t),d[m+1]=1-Yn(p,c,"y","x",r,e);break}}};var Bn=(i,t,e,n,s,r,o,a,c=.04)=>ae(i,new Ma(e,n,s,3,Math.min(c,e/2-.001,n/2-.001,s/2-.001)),t,r,o,a),en=(i,t,e,n,s,r,o=1,a=1,c=1,l=18)=>{let u=ae(i,new Be(e,l,Math.max(8,l*.7|0)),t,n,s,r);return u.scale.set(o,a,c),u},Rn=(i,t,e,n,s,r,o,a,c=24)=>ae(i,new He(e,n,s,c),t,r,o,a),fh={bear(i){let t=Bt("#C98A5C",.95),e=Bt("#F0D2B0",.95),n=Bt("#3A2F3A",.5),s=Bt("#F0728E",.7);en(i,t,.2,0,.225,0,1,1.05,.9),en(i,e,.12,0,.21,.12,1,1,.5);for(let r of[-1,1])en(i,t,.085,r*.11,.07,.1,1,.8,1.3),en(i,t,.07,r*.19,.25,.03,.9,1.35,.9),en(i,t,.062,r*.12,.62,-.01,1,1,.7),en(i,e,.035,r*.12,.62,.03,1,1,.5,12),en(i,n,.02,r*.06,.51,.145,1,1,1,10),en(i,s,.045,r*.055,.355,.16,1.2,.8,.6,12);en(i,t,.16,0,.48,0),en(i,e,.07,0,.45,.13,1.1,.85,.7),en(i,n,.026,0,.475,.19,1.2,.9,1,10),en(i,s,.025,0,.355,.175,1,1,1,10)},toybox(i){let t=Bt("#F5C562",.85),e=Bt("#F8D584",.85),n=Bt("#E0A63C",.85),s=Bt("#6FABE3",.6),r=Bt("#FFFFFF",.7),o=Bt("#FFF6E6",.8);Bn(i,t,.76,.44,.54,0,.22,0,.05),Bn(i,e,.8,.09,.58,0,.45,0,.035);let a=new de;a.position.set(0,.2,.272),i.add(a);let c=(f,d,h)=>{let p=ae(a,new He(f,f,.012,20),n,d,h,0,!1);p.rotation.x=Math.PI/2,p.scale.z=.86};c(.07,0,-.02);for(let[f,d]of[[-.08,.07],[-.03,.1],[.03,.1],[.08,.07]])c(.028,f,d);en(i,s,.13,-.16,.55,-.06);for(let f of[-1,1]){let d=ae(i,new Sn(.13,.012,8,32),r,-.16,.55,-.06,!1);d.rotation.y=f*.45}let l=new de;l.position.set(.15,.58,.04),l.rotation.set(.2,.3,-.65),i.add(l);let u=ae(l,new He(.04,.04,.26,14),o,0,0,0);u.rotation.z=Math.PI/2;for(let f of[-.14,.14])for(let d of[-.035,.035])en(l,o,.045,f,0,d,1,1,1,12)},table(i){let t=Bt("#F0C997",.75),e=Bt("#E0B07A",.8),n=Bt("#8A5A3B",.8),s=Bt("#FFFFFF",.5),r=Bt("#A6E0D2",.45),o=Bt("#3F8A57",.8),a=Bt("#F0728E",.7);Rn(i,n,.19,.21,.035,0,.018,0,28),Rn(i,n,.045,.045,.46,0,.26,0,14),Rn(i,e,.4,.4,.04,0,.49,0,40),Rn(i,t,.41,.41,.035,0,.528,0,40),Rn(i,s,.065,.055,.11,-.16,.6,.02,20);let c=ae(i,new Sn(.035,.012,8,16,Math.PI),s,-.225,.6,.02,!1);c.rotation.z=Math.PI/2,Rn(i,r,.055,.065,.15,.14,.62,-.06,20),Rn(i,o,.008,.008,.16,.14,.76,-.06,6),en(i,a,.05,.14,.85,-.06,1,1,1,14)},shelf(i){let t=Bt("#E0B07A",.8),e=Bt("#B98552",.9),n=1.15,s=1,r=.42;We(i,e,s-.06,n-.06,.04,0,n/2,-r/2+.03);for(let l of[-1,1])Bn(i,t,.06,n,r,l*(s/2-.03),n/2,0,.02);for(let l of[.03,n/2,n-.03])Bn(i,t,s,.06,r,0,l,0,.02);let o=[["#F0728E",.09,.42],["#6FABE3",.08,.48],["#7CC28F",.1,.38],["#F5C562",.07,.45]],a=-.4;for(let[l,u,f]of o)We(i,Bt(l,.8),u,f,.3,a+u/2,n/2+.03+f/2,-.02),a+=u+.01;let c=We(i,Bt("#B8A6EC",.8),.08,.4,.3,a+.1,n/2+.03+.19,-.02);c.rotation.z=-.32,Rn(i,Bt("#F1A889",.85),.07,.055,.1,.36,n/2+.08,0,16);for(let l of[-1,1]){let u=en(i,Bt("#7CC28F",.85),.06,.36+l*.03,n/2+.19,0,.6,1.4,.5,12);u.rotation.z=-l*.4}We(i,Bt("#F3D9A4",.85),.34,.26,.3,-.24,.06+.13,0),en(i,Bt("#F0728E",.7),.1,.25,.06+.1,.02)},tower(i){let t=Bt("#E9CFA0",1),e=Bt("#C9B3E8",.95),n=Bt("#6E5A92",.9),s=Bt("#F0728E",.8),r=Bt("#8C7A86",.7);Bn(i,e,.9,.1,.9,0,.05,0,.04),Rn(i,t,.07,.07,1.36,-.22,.78,-.15,16),Rn(i,t,.07,.07,.72,.2,.46,.15,16),Bn(i,e,.5,.42,.5,.2,1.03,.15,.06),ae(i,new Xn(.12,28),n,.2,1.01,.402,!1).rotation.set(0,0,0),Bn(i,e,.52,.08,.52,-.22,1.5,-.15,.035),Rn(i,r,.006,.006,.3,-.44,1.33,.05,6),en(i,s,.06,-.44,1.17,.05,1,1,1,14)},sofa(i){let t=Bt("#F2A7A0",.95),e=Bt("#F6BDB6",.95),n=Bt("#8A5A3B",.8),s=Bt("#FFF3D6",.95);for(let o of[-.66,.66])for(let a of[-.26,.26])Rn(i,n,.035,.03,.17,o,.085,a,12);Bn(i,t,1.5,.24,.74,0,.29,0,.06);for(let o of[-1,1])Bn(i,e,.66,.13,.6,o*.34,.47,.05,.06);Bn(i,t,1.5,.6,.22,0,.66,-.27,.09);for(let o of[-1,1])Bn(i,t,.22,.52,.78,o*.78,.43,0,.09);Bn(i,s,.3,.27,.09,-.38,.67,-.12,.05).rotation.set(-.25,0,-.14)},house(i){let t=Bt("#B8D9F2",.85),e=Bt("#9CC5E8",.85),n=Bt("#3F5C80",.9),s=Bt("#F3B9C6",.95),r=Bt("#F5C562",.6);Bn(i,e,1.08,.08,.98,0,.04,0,.035);let o=(l,u)=>{let f=new fn,d=l/2;return f.moveTo(-d,0),f.absarc(0,u-d,d,Math.PI,0,!0),f.lineTo(d,0),f},a=new Ii(o(1,.92),{depth:.86,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:28});a.translate(0,0,-.43),ae(i,a,t,0,.08,0);let c=ae(i,new Ki(o(.42,.5),20),n,0,.085,.462,!1);c.position.z=.462,en(i,s,.2,0,.1,.36,1,.22,.55),en(i,r,.065,0,1.06,0,1,1,1,14)},bigplant(i){let t=Bt("#EDE3D6",.85),e=Bt("#E2D5C4",.85),n=Bt("#7A5A44",1),s=Bt("#5DAE74",.8),r=Bt("#3F8A57",.8);Rn(i,t,.24,.18,.46,0,.23,0,28),Rn(i,e,.27,.27,.07,0,.46,0,28),ae(i,new He(.22,.22,.02,24),n,0,.49,0,!1),[[0,.05,1.1,.3],[1.3,.45,.9,.32],[2.6,.4,.95,.3],[3.9,.5,.85,.3],[5.1,.35,1,.32]].forEach(([o,a,c,l],u)=>{let f=new de;f.position.y=.48,f.rotation.y=o,i.add(f);let d=new de;d.rotation.z=-a,f.add(d),ae(d,new Be(.5,16,12),u%2?r:s,0,c/2,0).scale.set(l,c,.1)})}};function qf(i){let t=Object.prototype.hasOwnProperty.call(fh,i)?fh[i]:null;if(!t)return null;let e=new de;return e.userData.id=i,t(e),e}var xv=Object.keys(fh);var ts=3.35,dh=.14,Ce=.16,es={morning:{hemi:["#fff3e8","#f1e2d2",2.15],sun:["#ffd9b4",1.9,[.9,.62,.5]],fill:.45,lamp:0,glow:0},day:{hemi:["#ffffff","#f3ebdf",2.3],sun:["#fff6e6",1.9,[.5,.9,.75]],fill:.5,lamp:0,glow:0},evening:{hemi:["#ffd9bd","#d9a384",1.55],sun:["#ff9d5e",2.3,[-.95,.5,.5]],fill:.35,lamp:2.5,glow:.35},night:{hemi:["#98a4ea","#3a4078",1.4],sun:["#9db2ff",.7,[-.6,.9,.45]],fill:.15,lamp:13,glow:1}},Yf={morning:["#FFC4A3","#CFE9FF"],day:["#9ED2F4","#DDF2FF"],evening:["#F3906A","#F9D29C"],night:["#141A3A","#323A74"]};function Yy(i,t){let e=i.pc,n=(s,r,o)=>Ss(s,r,a=>{a.fillStyle=i.base,a.fillRect(0,0,s,r),a.fillStyle=e,o(a)},t);switch(i.pat){case"stripe":return n(.5,.5,s=>s.fillRect(.15,0,.2,.5));case"check":return n(1,1,s=>{s.fillRect(0,0,.5,1),s.fillRect(0,0,1,.5)});case"wood":return n(.7,.5,s=>s.fillRect(0,0,.035,.5));case"star":return n(1,1,s=>{for(let[r,o,a]of[[.25,.25,.05],[.75,.7,.034]]){s.beginPath();for(let c=0;c<10;c++){let l=c*Math.PI/5-Math.PI/2,u=c%2?a*.45:a;s.lineTo(r+Math.cos(l)*u,o+Math.sin(l)*u)}s.fill()}for(let[r,o]of[[.6,.2],[.2,.78]])s.beginPath(),s.arc(r,o,.018,0,7),s.fill()});case"heart":return n(.8,.8,s=>{for(let[r,o]of[[.22,.22],[.62,.62]])s.save(),s.translate(r,o),s.scale(.62,.62),s.beginPath(),s.moveTo(0,.1),s.bezierCurveTo(-.15,0,-.19,-.09,-.12,-.14),s.bezierCurveTo(-.07,-.175,-.02,-.14,0,-.1),s.bezierCurveTo(.02,-.14,.07,-.175,.12,-.14),s.bezierCurveTo(.19,-.09,.15,0,0,.1),s.fill(),s.restore()})}return n(.5,.5,s=>{s.beginPath(),s.arc(.25,.25,.06,0,7),s.fill()})}function Zy(i,t){let e="rgba(120,80,40,.16)";return i.pat==="tile"?Ss(1,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,1,1),n.fillStyle=i.c2,n.fillRect(0,0,.5,.5),n.fillRect(.5,.5,.5,.5)},t):i.pat==="tatami"?Ss(2,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,2,1),n.fillStyle="rgba(90,110,50,.12)";for(let s of[.25,.5,.75])n.fillRect(0,s-.01,2,.02);n.fillStyle="rgba(90,110,50,.4)",n.fillRect(0,0,2,.023),n.fillRect(0,.977,2,.023),n.fillRect(0,0,.023,1),n.fillRect(1.977,0,.023,1)},t):i.pat==="plain"?Ss(.5,.5,n=>{n.fillStyle=i.c1,n.fillRect(0,0,.5,.5),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(.25,.25,.028,0,7),n.fill()},t):Ss(3,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,3,1),n.fillStyle=i.c2,n.globalAlpha=.28,n.fillRect(0,.5,1,.5),n.fillRect(1,0,2,.5),n.globalAlpha=1,n.fillStyle=e,n.fillRect(0,0,3,.018),n.fillRect(0,.982,3,.018),n.fillRect(0,.482,3,.036),n.fillRect(.982,0,.036,.5),n.fillRect(2.482,.5,.036,.5)},t)}function Ky(i,t){return Ss(2,2,e=>{if(i.stripe){e.fillStyle=i.stripe[1],e.fillRect(0,0,2,2),e.fillStyle=i.stripe[0];for(let s=0;s<2;s+=.25)e.fillRect(s,0,.15,2);return}let n=i.id==="tricolore"?[[1,"#1F4FA3"],[.86,"#D9272E"],[.76,"#FFFFFF"],[.68,"#1F4FA3"]]:[[1,i.rings[2]],[.63,i.rings[1]],[.58,i.rings[0]]];for(let[s,r]of n)e.fillStyle=r,e.beginPath(),e.arc(1,1,s,0,7),e.fill()},t)}function Zf(i,t){let e=new da("#ffffff","#e9dccb",2),n=new Vr("#fff6e6",2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-4e-4,n.shadow.normalBias=.03;let s=new Vr("#ffffff",.6),r=new ma("#ffd08a",0,11,1.6);i.add(e,n,n.target,s,s.target,r);let o=256,a=292,c=document.createElement("canvas");c.width=o,c.height=a;let l=document.createElement("canvas");l.width=o,l.height=a;let u=document.createElement("canvas");u.width=o,u.height=a;let f=new Ri(c);f.colorSpace=Je;let d=new Set([f]),h={n:5,tod:"day",room:null,shell:null,items:null,oki:null,okiIt:{},walls:[],posts:[],clock:null,lampShade:null,foods:{},fill:{},viewImg:null,weather:null,wAcc:0,frame:null,spots:{},obstacles:[],bed:{u:3.5,v:1.1,r:.9},season:null,dirty:!0,keys:{},lights:{hemi:e,sun:n,fill:s,lampLight:r}},p=h.season=Xf(i,t,()=>{h.dirty=!0});function x(){let b=l.getContext("2d"),S=Yf[h.tod]||Yf.day,_=b.createLinearGradient(0,0,0,a),M=h.tod==="night";_.addColorStop(0,S[0]),_.addColorStop(1,S[1]),b.globalAlpha=1,b.fillStyle=_,b.fillRect(0,0,o,a);let A=(P,D,U,G,F)=>{b.globalAlpha=F,b.fillStyle=G,b.beginPath(),b.arc(P,D,U,0,7),b.fill(),b.globalAlpha=1};if(M){for(let P=0;P<26;P++)A((P*97+31)%o,(P*61+17)%(a*.8),P%3?1.6:2.3,"#FFFFFF",.8);A(198,62,30,"#F6F0C8",1),b.fillStyle=S[0],b.beginPath(),b.arc(184,55,28,0,7),b.fill()}else A(198,62,44,"#FFE6A1",.35),A(198,62,34,"#FFE6A1",1);if(b.globalAlpha=M?.15:.9,b.fillStyle="#FFFFFF",b.beginPath(),b.ellipse(84,190,50,19,0,0,7),b.fill(),b.beginPath(),b.ellipse(80,176,26,22,0,0,7),b.fill(),b.globalAlpha=1,h.viewImg){let P=Math.max(o/100,a/128),D=100*P,U=128*P;if(M){let G=u.getContext("2d");G.globalCompositeOperation="source-over",G.clearRect(0,0,o,a),G.drawImage(h.viewImg,(o-D)/2,a-U,D,U),G.globalCompositeOperation="source-atop",G.fillStyle="rgba(8,10,30,.5)",G.fillRect(0,0,o,a),b.drawImage(u,0,0)}else b.drawImage(h.viewImg,(o-D)/2,a-U,D,U)}g(0,0)}function g(b){let S=c.getContext("2d");S.globalAlpha=1,S.drawImage(l,0,0);let _=h.weather;if(!_){f.needsUpdate=!0;return}if(_==="rain"){S.strokeStyle="rgba(255,255,255,.55)",S.lineWidth=2,S.beginPath();for(let M=0;M<26;M++){let A=M*53%(o+60)-30,P=(M*89+b*520)%(a+60)-30;S.moveTo(A,P),S.lineTo(A-7,P+26)}S.stroke()}else{let M=_==="snow"?["#FFFFFF","#FFFFFF"]:_==="petals"?["#F9C6D3","#F4B4C6"]:["#E8705A","#F0A04B"],A=_==="snow"?26:_==="petals"?16:20;for(let P=0;P<22;P++){let D=(P*71+23)%o+Math.sin(b*.9+P)*(_==="snow"?5:9),U=(P*131%a+b*A*(1+P%3*.25))%(a+16)-8;S.fillStyle=M[P%2],S.beginPath(),_==="snow"?S.arc(D,U,P%2?3:4,0,7):S.ellipse(D,U,6.5,4.2,b*.8+P,0,7),S.fill()}}f.needsUpdate=!0}function m(b){ii(h.shell,d);let S=h.shell=new de;i.add(S);let _=h.n,M=Bt("#FFFFFF",.8),A=Bt("#F3EDE4",.9),P=Zy(b.floor,t);P.repeat.set(_/P.userData.size[0],_/P.userData.size[1]);let D=ae(S,new fi(_,_),Bt("#ffffff",.92,{map:P}),_/2,0,_/2,!1);D.rotation.x=-Math.PI/2;let U=new Tt(b.floor.c2).lerp(new Tt("#6A4A34"),.28);We(S,Bt(U,.95),_+Ce*2,dh,_+Ce*2,_/2,-dh/2-.002,_/2,!1);let G=Yy(b.wall,t);G.repeat.set(_/G.userData.size[0],ts/G.userData.size[1]);let F=Bt("#ffffff",.95,{map:G}),O=[{id:"A",pos:[0,0,_],ry:Math.PI/2,at:q=>_-q},{id:"B",pos:[0,0,0],ry:0,at:q=>q},{id:"C",pos:[_,0,0],ry:-Math.PI/2,at:q=>q},{id:"D",pos:[_,0,_],ry:Math.PI,at:q=>_-q}],k=h.walls;h.walls=O.map((q,ht)=>{let bt=new de;return bt.position.set(...q.pos),bt.rotation.y=q.ry,S.add(bt),ae(bt,new Un(_,ts,Ce),[A,A,A,A,F,A],_/2,ts/2,-Ce/2,!1),We(bt,M,_,.1,Ce+.06,_/2,ts+.05,-Ce/2,!1),We(bt,M,_,.17,.035,_/2,.085,.018,!1),{id:q.id,g:bt,at:q.at,k:k[ht]?k[ht].k:1,show:!0}});let[j,J,it,xt]=h.walls;{let q=new de;q.position.set(j.at(_/2),1.7,0),j.g.add(q),We(q,M,2.04,1.78,.07,0,0,.035),ae(q,new fi(1.78,1.52),new Ln({map:f,toneMapped:!1}),0,0,.074,!1),We(q,M,.07,1.52,.03,0,0,.08,!1),We(q,M,1.78,.07,.03,0,0,.08,!1),We(q,A,2.24,.1,.22,0,-.94,.11)}{let q=new de;q.position.set(J.at(_*.26),2.2,.03),J.g.add(q);let ht=ae(q,new He(.36,.36,.05,40),Bt("#FFFFFF",.7),0,0,0);ht.rotation.x=Math.PI/2,ae(q,new Sn(.36,.042,10,48),Bt("#F2B8C6",.7),0,0,.01);let bt=Bt("#3A3147",.6),mt=new de,Ut=new de;mt.position.z=Ut.position.z=.034,q.add(mt,Ut),We(mt,bt,.046,.18,.016,0,.08,0,!1),We(Ut,bt,.032,.27,.016,0,.125,.006,!1),ae(q,new Be(.03,12,8),Bt("#EC6C8A",.6),0,0,.04,!1),h.clock={hour:mt,min:Ut}}{let q=new de;q.position.set(J.at(_*.58),1.72,0),q.rotation.z=-.07,J.g.add(q),We(q,M,.95,.95,.06,0,0,.03);let ht=Bt("#ffffff",.9);ae(q,new fi(.78,.78),ht,0,0,.064,!1),We(q,Bt("#B9A79A",.8),.02,.2,.02,0,.57,.02,!1),h.frame={g:q,mat:ht,src:null},q.visible=!1}{let q=new de;q.position.set(it.at(Fe(_*.6,1,_-1)),0,0),it.g.add(q),We(q,M,1.28,2.5,.05,0,1.25,.025),We(q,Bt("#E7C49A",.85),1.1,2.36,.05,0,1.18,.045);let ht=Bt("#F2DBB9",.85);We(q,ht,.7,.74,.02,0,1.78,.075,!1),We(q,ht,.7,.8,.02,0,.72,.075,!1),ae(q,new Be(.06,14,10),Bt("#F2B544",.35,{metalness:.5}),.4,1.22,.1)}{let q=new de;q.position.set(xt.at(Fe(_*.58,1.2,_-1.2)),1.55,0),xt.g.add(q),We(q,Bt("#FFFFFF",.85),1.6,.07,.36,0,0,.18),[["#EC6C8A",.36],["#6FABE3",.43],["#EFB443",.31]].forEach(([bt,mt],Ut)=>We(q,Bt(bt,.8),.12,mt,.25,-.6+Ut*.14,.035+mt/2,.17)),ae(q,new He(.11,.085,.18,16),Bt("#E08D6D",.85),.42,.125,.18);let ht=Bt("#7CC28F",.85);for(let bt of[-1,1]){let mt=ae(q,new Be(.12,14,10),ht,.42+bt*.07,.33,.18);mt.scale.set(.7,1.25,.5),mt.rotation.z=-bt*.45}}for(let q of h.walls)q.g.traverse(ht=>{ht.castShadow=!1});h.posts=[[0,0,0,1],[_,0,1,2],[_,_,2,3],[0,_,3,0]].map(([q,ht,bt,mt])=>{let Ut=We(S,A,Ce+.03,ts+.1,Ce+.03,q+(q?Ce/2:-Ce/2),0,ht+(ht?Ce/2:-Ce/2),!1);return Ut.geometry.translate(0,(ts+.1)/2,0),{m:Ut,a:h.walls[bt],b:h.walls[mt]}});let pt=_*.75+1.6;Object.assign(n.shadow.camera,{left:-pt,right:pt,top:pt,bottom:-pt,near:1,far:60}),n.shadow.camera.updateProjectionMatrix(),n.target.position.set(_/2,0,_/2),s.target.position.set(_/2,1,_/2),h.keys.frame=null,h.keys.season=null}function v(b){ii(h.items,d);let S=h.items=new de;i.add(S);let _=A=>{let P=new de;return P.userData.id=A,S.add(P),P},M=h.it={};if(!b.rug.none){let A=M.rug=_("rug"),P=Ky(b.rug,t);P.wrapS=P.wrapT=Ti;let D=ae(A,new Xn(1.9,64),Bt("#ffffff",1,{map:P}),0,.014,0,!1);D.rotation.x=-Math.PI/2,ae(A,new He(1.9,1.9,.012,64,1,!0),Bt(b.rug.stripe?b.rug.stripe[0]:b.rug.id==="tricolore"?"#1F4FA3":b.rug.rings[2],1),0,.008,0,!1)}{let A=M.bed=_("bed"),P=b.bed,D=ae(A,new Sn(.62,.25,18,44),Bt(P.c,.95),0,.2,0);D.rotation.x=Math.PI/2,D.scale.z=.8;let U=ae(A,new Be(.64,32,16),Bt(P.i,1),0,.14,0,!1);U.scale.y=.26}{let A=U=>typeof U=="string"&&/^#[0-9A-Fa-f]{6}$/.test(U)?U:null,P=Array.isArray(b.bowls)&&b.bowls.length?b.bowls:[{no:1,c:"#6FC3AE"}],D=[[0,0],[.27,0],[.31,.04],[.37,.26],[.39,.29],[.36,.3],[.33,.27],[.3,.2],[0,.2]].map(U=>new Ct(U[0],U[1]));M.bowls=[],h.foods={},P.forEach((U,G)=>{let F=_("bowl");G||(M.bowl=F),M.bowls.push(F),ae(F,new di(D,36),Bt(A(U.c)||"#6FC3AE",.55));let O=Array.isArray(U.band)?U.band.map(A):[];O[0]&&ae(F,new He(.3576,.344,.05,36,1,!0),Bt(O[0],.55),0,.175,0,!1),O[1]&&ae(F,new He(.344,.3304,.05,36,1,!0),Bt(O[1],.55),0,.125,0,!1);let k=new de;F.add(k),[[-.13,.02,"#C98A48"],[-.04,-.1,"#B57638"],[.09,-.08,"#C98A48"],[.15,.05,"#B57638"],[.02,.08,"#D39A5A"],[-.06,.14,"#B57638"]].forEach(([J,it,xt])=>{let pt=ae(k,new Be(.085,14,10),Bt(xt,1),J,.215,it,!1);pt.scale.y=.7});let j=Number.isInteger(U.no)?U.no:G+1;h.foods[j]=k,k.visible=!!h.fill[j],P.length>1&&F.scale.setScalar(.82)})}{let A=M.plant=_("plant");ae(A,new He(.2,.14,.42,24),Bt("#F1A889",.85),0,.21,0),ae(A,new He(.225,.225,.07,24),Bt("#E08F70",.85),0,.42,0),ae(A,new He(.18,.18,.02,20),Bt("#7A5A44",1),0,.45,0,!1);let P=Bt("#7CC28F",.8),D=Bt("#5FAE78",.8);[[0,.08,1.02,.34],[1.2,.5,.78,.3],[2.5,.42,.86,.3],[3.8,.55,.7,.28],[5,.3,.92,.3]].forEach(([U,G,F,O],k)=>{let j=new de;j.position.y=.44,j.rotation.y=U,A.add(j);let J=new de;J.rotation.z=-G,j.add(J),ae(J,new Be(.5,14,12),k%2?D:P,0,F/2,0).scale.set(O,F,.12)})}{let A=M.lamp=_("lamp"),P=Bt("#8C7A86",.6);ae(A,new He(.2,.22,.05,24),P,0,.025,0),ae(A,new He(.025,.025,1.2,10),P,0,.62,0),h.lampShade=Bt("#FFF3D6",.9,{emissive:"#FFD890",emissiveIntensity:0,side:Ye}),ae(A,new He(.11,.25,.44,28,1,!0),h.lampShade,0,1.42,0)}}function w(b){ii(h.oki,d);let S=h.oki=new de;i.add(S),h.okiIt={};for(let _ of b){let M=qf(_);M&&(S.add(M),h.okiIt[_]=M)}}function y(b,S,_){let M=h.n,A=h.it,P={rug:[M/2,M/2],bed:[M-1.5,1.1],bowl:[1,M-1.5],plant:[.5,M-.5],lamp:[M-.5,.5],deco:[M*.4,.55]},D={};for(let F in P){let O=b&&b[F];D[F]=O&&isFinite(O.u)&&isFinite(O.v)?[Fe(O.u,0,M),Fe(O.v,0,M)]:P[F]}h.spots=D;for(let F of["rug","bed","bowl","plant","lamp"])A[F]&&(A[F].position.x=D[F][0],A[F].position.z=D[F][1]);r.position.set(D.lamp[0],1.42,D.lamp[1]),h.bed={u:D.bed[0],v:D.bed[1],r:.9};let U=[{id:"bowl",u:D.bowl[0],v:D.bowl[1],r:.42}],G=Array.isArray(_)?_.filter(F=>F&&isFinite(F.u)&&isFinite(F.v)):[];if(G.length&&A.bowls&&A.bowls.length===G.length){let F=G.length>1?.82:1;U=G.map((O,k)=>{let j=Fe(O.u,0,M),J=Fe(O.v,0,M);return A.bowls[k].position.x=j,A.bowls[k].position.z=J,{id:O.sel?"bowl":"bowlx",u:j,v:J,r:(O.sel?.42:.26)*F}}),U.sort((O,k)=>(O.id==="bowl"?0:1)-(k.id==="bowl"?0:1)),U[0].id!=="bowl"&&(U[0].id="bowl",U[0].r=.42*F)}h.obstacles=U.concat([{id:"plant",u:D.plant[0],v:D.plant[1],r:.3},{id:"lamp",u:D.lamp[0],v:D.lamp[1],r:.26}]),p.place(D.deco[0],D.deco[1]),p.solid&&h.obstacles.push({id:"deco",u:D.deco[0],v:D.deco[1],r:p.solid});for(let F of S||[]){let O=h.okiIt[F.id];if(!O||!isFinite(F.u)||!isFinite(F.v))continue;let k=Fe(F.u,0,M),j=Fe(F.v,0,M),J=[[k,1,0],[j,0,1],[M-k,-1,0],[M-j,0,-1]].sort((it,xt)=>it[0]-xt[0])[0];O.position.set(k,0,j),O.rotation.y=J[0]<1.6?Math.atan2(J[1],J[2]):Math.atan2(1,1),h.obstacles.push({id:"oki",u:k,v:j,r:Fe(Number(F.r)||.4,.2,1)})}}function C(){let b=es[h.tod]||es.day,S=h.n;e.color.set(b.hemi[0]),e.groundColor.set(b.hemi[1]),e.intensity=b.hemi[2],n.color.set(b.sun[0]),n.intensity=b.sun[1];let _=new R(...b.sun[2]).normalize();n.position.set(S/2,0,S/2).addScaledVector(_,24),s.position.set(S/2,1,S/2).add(new R(-_.x,.5,-_.z).multiplyScalar(10)),s.intensity=b.fill,r.intensity=b.lamp,h.lampShade&&(h.lampShade.emissiveIntensity=b.glow),x()}h.tint=()=>{let b=A=>{let P=new Tt(A.hemi[0]),D=new Tt(A.hemi[1]),U=new Tt(A.sun[0]);return G=>(P[G]+D[G])*.5*A.hemi[2]+U[G]*A.sun[1]*.3},S=b(es[h.tod]||es.day),_=b(es.day),M=A=>Math.min(1,S(A)/_(A));return new Tt(M("r"),M("g"),M("b"))},h.set=b=>{h.room=b;let S=Fe(Math.round(b.n)||5,3,12),_=h.keys,M=JSON.stringify,A=Array.isArray(b.bowls)?b.bowls:null,P=M([S,b.wall,b.floor]),D=M([b.rug,b.bed,A?A.map(j=>[j&&j.no,j&&j.c,j&&j.band||0]):0]),U=M([b.view||""]),G=M([S,b.season||null]),F=!1;if(_.shell!==P&&(h.n=S,m(b),_.shell=P,F=!0),(_.items!==D||!h.items)&&(v(b),_.items=D,F=!0),_.view!==U){_.view=U,h.viewImg=null,F=!0;let j=U;b.view&&va(b.view,J=>{_.view===j&&(h.viewImg=J,x(),h.dirty=!0)})}_.season!==G&&(_.season=G,p.set(b.season||null,h.walls,h.n,ts)),h.weather=b.season&&b.season.weather||null;let O=Array.isArray(b.oki)?b.oki.filter(j=>j&&typeof j.id=="string"):[],k=M(O.map(j=>j.id));_.oki!==k&&(w(O.map(j=>j.id)),_.oki=k),y(b.spots,O,A),b.tod&&b.tod!==h.tod&&(h.tod=b.tod,F=!0),F&&C(),h.setPhoto(b.photo||null),h.dirty=!0},h.setTod=b=>{b&&b!==h.tod&&es[b]&&(h.tod=b,C(),h.dirty=!0)},h.setBowl=(b,S)=>{if(S==null)for(let _ in h.foods)h.fill[_]=!!b;else h.fill[S]=!!b;for(let _ in h.foods)h.foods[_].visible=!!h.fill[_];h.dirty=!0},h.setPhoto=b=>{let S=h.frame;if(!S||h.keys.frame===b||(h.keys.frame=b,S.mat.map&&(S.mat.map.dispose(),S.mat.map=null,S.mat.needsUpdate=!0),S.g.visible=!1,!b))return;let _=new Image;_.onload=()=>{if(h.keys.frame!==b||h.frame!==S)return;let M=document.createElement("canvas"),A=Math.min(_.naturalWidth,_.naturalHeight)||1;M.width=M.height=256;try{M.getContext("2d").drawImage(_,(_.naturalWidth-A)/2,(_.naturalHeight-A)/2,A,A,0,0,256,256)}catch{return}let P=new Ri(M);P.colorSpace=Je,S.mat.map=P,S.mat.needsUpdate=!0,S.g.visible=!0,h.dirty=!0},_.onerror=()=>{},_.src=b};let T=-1;return h.update=(b,S,_,M,A)=>{let P=h.n,D=_.position,U=.35,G=!1;h.walls.forEach((k,j)=>{k.show=j===0?D.x>U:j===1?D.z>U:j===2?D.x<P-U:D.z<P-U;let J=k.show?1:0;Math.abs(k.k-J)>.002?(k.k=A||M?J:xe(k.k,J,ni(b,12)),G=!0):k.k=J,k.g.scale.y=Math.max(.001,k.k),k.g.visible=k.k>.01});for(let k of h.posts){let j=Math.max(k.a.k,k.b.k);k.m.scale.y=Math.max(.001,j),k.m.visible=j>.01}let F=new Date,O=F.getMinutes();if(h.clock&&O!==T){T=O;let k=F.getHours()%12+O/60;h.clock.min.rotation.z=-O/60*Math.PI*2,h.clock.hour.rotation.z=-k/12*Math.PI*2,G=!0}return h.weather&&!M&&(h.wAcc+=b,h.wAcc>.06&&(h.wAcc=0,g(S))),p.update(b,S,_,M)&&(G=!0),h.dirty&&(h.dirty=!1,G=!0),G},h.framePts=()=>{let b=h.n,S=[],_=ts+.12;for(let U of[-Ce,b+Ce])for(let G of[-Ce,b+Ce])S.push(new R(U,-dh,G));let[M,A,P,D]=h.walls;return M&&M.show&&S.push(new R(-Ce,_,-Ce),new R(-Ce,_,b+Ce)),A&&A.show&&S.push(new R(-Ce,_,-Ce),new R(b+Ce,_,-Ce)),P&&P.show&&S.push(new R(b+Ce,_,-Ce),new R(b+Ce,_,b+Ce)),D&&D.show&&S.push(new R(-Ce,_,b+Ce),new R(b+Ce,_,b+Ce)),S},h.dispose=()=>{ii(h.shell,d),ii(h.items,d),ii(h.oki,d),p.dispose(),h.frame&&h.frame.mat.map&&h.frame.mat.map.dispose(),f.dispose(),i.remove(e,n,n.target,s,s.target,r),n.shadow.map&&n.shadow.map.dispose()},h}var Zr=24,Ts=45*Qi,ba=30*Qi,Kf=6*Qi,$f=80*Qi,zn=1.6,Jf=.7;function Qf(i){let t=new un(Zr,1,1,160),e=new un(Zr,1,1,400),n=new R,s=new R,r=new R,o=new R,a=Math.tan(Zr*Qi/2),c={cam:t,az:Ts,el:ba,z:0,W:1,H:1,cur:{az:Ts,el:ba,d:30,t:new R(2.5,1.2,2.5),ready:!1},fit:{c:new R,d:30},pad:{x:12,top:16,bottom:22}},l=(h,p,x)=>x.set(Math.sin(h)*Math.cos(p),Math.sin(p),Math.cos(h)*Math.cos(p));c.resize=(h,p)=>{c.W=Math.max(1,h),c.H=Math.max(1,p),t.aspect=c.W/c.H,t.updateProjectionMatrix()},c.orbit=(h,p)=>{c.az+=h,c.el=Fe(c.el+p,Kf,$f)},c.turn=h=>{let p=Math.round((c.az-Ts)/(Math.PI/2));c.az=Ts+(p+(h>0?1:-1))*Math.PI/2},c.setView=(h,p)=>{h!=null&&(c.az=h),p!=null&&(c.el=Fe(p,Kf,$f))},c.snap=()=>{c.cur.ready=!1},c.quarter=()=>(Math.round((Ts-c.az)/(Math.PI/2))%4+4)%4,c.setQuarter=h=>{c.az+=ji(Ts-(Math.round(+h||0)%4+4)%4*Math.PI/2,c.az),c.el=ba};function u(h,p){let x=i.framePts(),g=i.n,m=c.fit.c.set(g/2,3.35*.3,g/2),v=1-2*c.pad.x/c.W,w=1-2*c.pad.top/c.H,y=1-2*c.pad.bottom/c.H;e.aspect=c.W/c.H,e.updateProjectionMatrix(),l(h,p,o);let C=30;for(let T=0;T<3;T++){let b=2,S=300,_=0,M=0,A=0,P=0,D=U=>{e.position.copy(m).addScaledVector(o,U),e.lookAt(m),e.updateMatrixWorld(),_=A=9,M=P=-9;for(let G of x)n.copy(G).project(e),_=Math.min(_,n.x),M=Math.max(M,n.x),A=Math.min(A,n.y),P=Math.max(P,n.y);return _>=-v&&M<=v&&A>=-y&&P<=w};for(let U=0;U<18;U++){let G=(b+S)/2;D(G)?S=G:b=G}C=S,D(C),s.setFromMatrixColumn(e.matrixWorld,0),r.setFromMatrixColumn(e.matrixWorld,1),m.addScaledVector(s,(_+M)/2*C*a*e.aspect).addScaledVector(r,((A+P)/2-(w-y)/2)*C*a)}return c.fit.d=C,c.fit}let f=new R,d=h=>Math.exp(xe(Math.log(c.fit.d),Math.log(Math.min(c.fit.d,zn*1.05/(2*a*(c.W/c.H)*.54))),h));return c.camAt=(h,p)=>{let x=Fe(c.z,0,1),g=c.fit.c,m=d(x),v=Math.cos(c.el)*m;return{u:xe(g.x,h,x)+Math.sin(c.az)*v,v:xe(g.z,p,x)+Math.cos(c.az)*v,h:xe(g.y,zn*Jf,x)+Math.sin(c.el)*m}},c.update=(h,p,x)=>{let g=u(c.az,c.el),m=Fe(c.z,0,1),v=c.cur,w=d(m);f.copy(g.c).lerp(n.set(p.u,zn*Jf+(p.y||0),p.v),m);let y=v.ready&&!x?ni(h,9):1,C=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;v.az=xe(v.az,c.az,y),v.el=xe(v.el,c.el,y),v.d=xe(v.d,w,y),v.t.lerp(f,y),v.ready=!0,l(v.az,v.el,o),t.position.copy(v.t).addScaledVector(o,v.d),t.lookAt(v.t),t.updateMatrixWorld();let T=v.az+v.el*3+v.d+v.t.x+v.t.y+v.t.z;return Math.abs(T-C)>1e-4||Math.abs(c.az-v.az)>.001||Math.abs(w-v.d)>.001},c.yawFrom=(h,p)=>Math.atan2(t.position.x-h,t.position.z-p),c.elevFrom=(h,p,x)=>Math.atan2(t.position.y-p,Math.hypot(t.position.x-h,t.position.z-x)),c.project=(h,p,x,g)=>{n.set(h,p,x).applyMatrix4(t.matrixWorldInverse);let m=-n.z;return n.applyMatrix4(t.projectionMatrix),g.x=(n.x+1)/2*c.W,g.y=(1-n.y)/2*c.H,g.z=m,g},c.ppu=h=>c.H/(2*a*Math.max(.5,h)),c.depthOf=(h,p,x)=>-n.set(h,p,x).applyMatrix4(t.matrixWorldInverse).z,c.turned=()=>Math.abs(ji(c.az,Ts))>.05||Math.abs(c.el-ba)>.05,c}var Xh={};Zh(Xh,{PET_ID_LAYER:()=>wa,__dbg:()=>j_,disposePet3D:()=>Ha,makePet3D:()=>Hh,petGain:()=>Vh,petIdMaterial:()=>Qr,posePet:()=>Wa,rollOffset:()=>Wh,setPetGain:()=>Gh,setPetTint:()=>kh,setPetView:()=>gd});function td(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ee,l=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+u);u+=i[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=jf(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][d]);let p=jf(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function jf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Pe(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/e;for(let d=0,h=u.count;d<h;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);a.setComponent(d+f,p,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Sa=Tf.smoothstep,nd="#3A2A3A",$y=.0085,mh=.42,Jy=.05,gh=.3,Kr=.7,id=(i,t,e)=>Math.min(e,Math.max(t,i)),Qy=i=>id(i||0,0,1),sd=(()=>{let i=$r(nd);return`vec3( ${(i[0]/255).toFixed(4)}, ${(i[1]/255).toFixed(4)}, ${(i[2]/255).toFixed(4)} )`})(),jy=`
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
`.replace("__LIT__",mh.toFixed(3)).replace("__SHADE__",Jy.toFixed(3)).replace("__FILL__",gh.toFixed(3)).replace("__VIEW__","0.7");var t_=`
{
	float inkK = petInk();
	if ( inkK > 0. ){
		vec3 inkC = pow( max( diffuseColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) );
		inkC = pow( mix( inkC, ${sd}, .5 ), vec3( 2.2 ) );
		outgoingLight = mix( outgoingLight, inkC * uTint, inkK );
	}
}
`,e_=`
{
	vec3 petL = outgoingLight * uGain / max( diffuseColor.rgb, vec3( .003 ) );
	outgoingLight = diffuseColor.rgb * pow( petL, vec3( ${Kr.toFixed(3)} ) );
}
`;var wa=2;function $r(i){i=String(i).replace("#",""),i.length===3&&(i=i.split("").map(e=>e+e).join(""));let t=parseInt(i,16);return[t>>16&255,t>>8&255,t&255]}function rd(i,t,e){return"#"+[i,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}function od(i,t,e){let n=$r(i),s=$r(t);return rd(n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e,n[2]+(s[2]-n[2])*e)}function n_(i){let[t,e,n]=$r(i).map(s=>(s/=255,s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)));return .2126*t+.7152*e+.0722*n}var i_=(i,t)=>od(i,"#ffffff",t);function s_(i,t,e){let n=i.attributes.normal,s=new R,r=new R;for(let o=0;o<=e;o++){let a=o*(t+1),c=a+t;if(o===0||o===e){for(let l=a;l<=c;l++)n.setXYZ(l,0,o===0?1:-1,0);continue}s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z)}}function r_(i,t,e,n){let s=new Be(1,i,t),r=s.attributes.position,o=new R,a=new Tt,c=n?new Float32Array(r.count*3):null;for(let l=0;l<r.count;l++)if(o.fromBufferAttribute(r,l).normalize(),n&&(n(o.x,o.y,o.z,a),a.toArray(c,l*3)),e){let u=e(o.x,o.y,o.z);r.setXYZ(l,o.x*u,o.y*u,o.z*u)}return n&&s.setAttribute("color",new Pe(c,3)),s}function o_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=Math.sqrt(1-r*r),a=s*n+t+.3*Math.sin(s*7.3+t);e.push([o*Math.cos(a),r,o*Math.sin(a)])}return e}function a_(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let o=0;o<i;o++){let a=1-2*(o+.5)/i,c=Math.sqrt(1-a*a),l=o*n+t;e.push([c*Math.cos(l),a,c*Math.sin(l)])}let s=Math.sqrt(4*Math.PI/(.866*i))*.62,r=Math.cos(Math.min(3,s));return(o,a,c)=>{let l=.3;for(let u of e){let f=o*u[0]+a*u[1]+c*u[2];if(f>r){let d=Math.acos(Math.min(1,f))/s,h=1-d*d;h>l&&(l=h)}}return Math.sqrt(l)}}function c_(i){let t=i?54:73,e=Math.PI*(3-Math.sqrt(5)),n=[];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*e+.13*Math.sin(r*5.1),l=new R(a*Math.cos(c),o,a*Math.sin(c)),u=new R(-Math.sin(c),0,Math.cos(c));n.push({center:l,east:u,north:new R().crossVectors(u,l),phase:r*e})}let s=new R;return(r,o,a)=>{s.set(r,o,a);let c=0,l=0;for(let{center:u,east:f,north:d,phase:h}of n){let p=1-s.dot(u);if(p>=.12)continue;c+=Math.exp(-p*(i?70:89));let x=Math.atan2(s.dot(d),s.dot(f))+h,g=Math.sqrt(2*p)-(.123+.036*Math.cos(x));l=Math.max(l,Math.exp(-g*g/.0017)*(.5+.5*Math.sin(x)))}return{r:1+.088*c-.021*l,v:.93+.07*Math.min(1,c)-.07*l}}}function l_(i,t,e,n,s,r,o=.18){let a=(i-e)/s,c=(t-n)/r;return 1-Sa(a*a+c*c,1-o,1+o)}function h_(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,l=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)),u=i-e-o*l,f=t-n-a*l;return Math.sqrt(u*u+f*f)}function ad(i,t,e,n,s){let r=new En(e.map(a=>new R(...a))),o=new Ue(new mi(r,8,n,5,!1),s);return t.add(o),o}function u_(i,t,e,n,s){ad(i,t,e,n,s);for(let r of[e[0],e[e.length-1]])i.dot(t,s,r[0],r[1],r[2],n,n,n)}function f_(i,t,e){let n=i.geometry=i.geometry.clone(),s=n.attributes.position,r=n.attributes.normal,o=i.position,a=i.scale,c=new R,l=new R;for(let u=0;u<s.count;u++)c.set((o.x+s.getX(u)*a.x)/t[0]**2,(o.y+s.getY(u)*a.y)/t[1]**2,(o.z+s.getZ(u)*a.z)/t[2]**2).normalize(),l.set(r.getX(u)/a.x,r.getY(u)/a.y,r.getZ(u)/a.z).normalize().lerp(c,e).normalize(),r.setXYZ(u,l.x*a.x,l.y*a.y,l.z*a.z);return i}function d_(i,t,e,n,s){let r=new En(i.map(f=>new R(...f))),o=new mi(r,t,1,e,!1),a=o.attributes.position,c=o.attributes.normal,l=[],u=new Tt;for(let f=0;f<=t;f++){let d=f/t,h=r.getPointAt(d);for(let p=0;p<=e;p++){let x=f*(e+1)+p,g=n(d,p/e);a.setXYZ(x,h.x+c.getX(x)*g,h.y+c.getY(x)*g,h.z+c.getZ(x)*g),s(d,p/e,u),u.toArray(l,x*3)}}o.setAttribute("color",new ee(l,3)),o.computeVertexNormals();for(let f=0;f<=t;f++){let d=f*(e+1),h=d+e,p=c.getX(d)+c.getX(h),x=c.getY(d)+c.getY(h),g=c.getZ(d)+c.getZ(h),m=Math.hypot(p,x,g)||1;c.setXYZ(d,p/m,x/m,g/m),c.setXYZ(h,p/m,x/m,g/m)}return o}function p_(i,t,e){i.updateMatrixWorld(!0);let n=new fe,s=new fe,r=new Set;for(let c of t){s.copy(c.matrixWorld).invert();let l=new Map,u=[],f=d=>{for(let h of d.children)if(!(t.has(h)||e.has(h))){if(h.isMesh){let p=h.geometry.clone();r.add(h.geometry),p.applyMatrix4(n.multiplyMatrices(s,h.matrixWorld)),p.deleteAttribute("uv"),ph(p,h.userData.pid);let x=h.material.uuid+(p.attributes.color?"|c":"");l.has(x)||l.set(x,{mat:h.material,geos:[]}),l.get(x).geos.push(p.index?p:p.setIndex([...Array(p.attributes.position.count).keys()])),u.push(h)}f(h)}};f(c);for(let d of u)d.removeFromParent();for(let{mat:d,geos:h}of l.values()){let p=h.length===1?h[0]:td(h,!1);h.length>1&&h.forEach(g=>g.dispose());let x=new Ue(p,d);x.castShadow=!d.transparent,x.receiveShadow=!1,c.add(x)}}let o=[];i.traverse(c=>{c!==i&&!c.isMesh&&!t.has(c)&&c.children.length===0&&o.push(c)}),o.forEach(c=>c.removeFromParent());for(let c of e)c.traverse(l=>{l.isMesh&&(r.add(l.geometry),l.geometry=ph(l.geometry.clone(),l.userData.pid))});let a=new Set;i.traverse(c=>{c.geometry&&a.add(c.geometry)});for(let c of r)a.has(c)||c.dispose()}function cd(i){let t=new Set;i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose());let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n)t.has(s)||(t.add(s),s.dispose())}),i.removeFromParent()}function m_(i){let t=(e,n)=>{n=e.userData.pid??n,e.isMesh&&(e.userData.pid=n);for(let s of e.children)t(s,n)};t(i,1)}function ph(i,t){return i.setAttribute("pid",new Pe(new Float32Array(i.attributes.position.count).fill(t||1),1)),i}function g_(i,t){let e=new R,n=new R,s=new R;for(let r of i.children){if(!r.isMesh||!r.material.isMeshToonMaterial)continue;let o=r.geometry,a=o.attributes.position,c=o.attributes.normal;o.setAttribute("normal0",c.clone());for(let l=0;l<a.count;l++){e.set(a.getX(l)/t[0],a.getY(l)/t[1],a.getZ(l)/t[2]).normalize();let u=.9*Sa(e.z,0,.45)*(1-Sa(e.y,.55,.9));u<=0||(n.fromBufferAttribute(c,l).lerp(s.set(e.x*.4,.3,1).normalize(),u).normalize(),c.setXYZ(l,n.x,n.y,n.z))}}}var ed=new Tt;function ld(i,t){let e=i.userData.ink;if(e){e.uTint.value.copy(t),ed.setRGB(Math.pow(t.r,Kr),Math.pow(t.g,Kr),Math.pow(t.b,Kr));for(let n of i.userData.flats||[])n.mat.color.copy(n.base).multiply(ed)}}function hd(i,t,e,n,s,r=0){let o=a=>Math.PI/Math.max(.001,(i[a]+t[a])*.5*e+mh*n[a]*s+gh*r);return new Tt(o("r"),o("g"),o("b"))}function ud(i,t){let e=i.userData.ink;e&&e.uGain.value.copy(t)}var Zn={TOON_PARS:jy,SOFT_MAIN:e_,INK_MAIN:t_,INK_GLSL:sd,INK:nd,LINE_W:$y,SOFT:Kr,LIT:mh,FILL:gh,SS:Sa,clamp:id,clamp01:Qy,rgb:$r,hex:rd,mixHex:od,lumHex:n_,lightenHex:i_,fixSeam:s_,ball:r_,sphereDots:o_,puffField:a_,fleeceField:c_,ell:l_,seg:h_,stroke:ad,arc:u_,faceNormals:f_,tube:d_,bake:p_,stampPids:m_,pidAttr:ph,flattenFace:g_};var{TOON_PARS:x_,SOFT_MAIN:y_,INK_MAIN:__,INK_GLSL:v_,INK:M_,LINE_W:dd,mixHex:b_}=Zn;var S_=`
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
`;function Ta(i,t,e,n){let s=new Or(Object.assign({toneMapped:!1},i));return s.userData.line=!!e,n&&(s.defines=Object.assign(s.defines||{},{PET_DEPTH_INK:""})),s.onBeforeCompile=r=>{r.uniforms.uGain=t.uGain,r.fragmentShader=r.fragmentShader.replace("#include <lights_toon_pars_fragment>",x_).replace("#include <opaque_fragment>",y_+(e?__:"")+"#include <opaque_fragment>"),e&&(Object.assign(r.uniforms,{tId:t.tId,uInv:t.uInv,uR:t.uR,uTint:t.uTint,uZk:t.uZk}),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>"+S_))},s.customProgramCacheKey=()=>"uchinoko3-toon"+(e?"-ink":"")+(n?"-z":""),s}var fd=null;function Qr(){return fd||(fd=new Nn({side:Ye,uniforms:{uZ:{value:new Ct(0,1)}},vertexShader:`attribute float pid;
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
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }`}))}function pd(i=1){let t={tId:{value:null},uInv:{value:new Ct(1,1)},uR:{value:0},uTint:{value:new Tt(1,1,1)},uThick:{value:dd},uGain:{value:new Tt(1,1,1)},uZk:{value:.02}},e=[],n=new Map,s=new Be(1,16,12),r=new Be(1,10,8),o={ink:t,flats:e,sphere:s,tiny:r,seg:a=>Math.max(8,Math.round(a*i/2)*2),std(a,c=.9,l=0,u=!0){let f=a+"|"+u;return n.has(f)||n.set(f,Ta({color:a},t,u)),n.get(f)},plain(a){return o.std(a,.9,0,!1)},flat(a,c=1){let l="flat|"+a+"|"+c;if(!n.has(l)){let u=new Ln({color:a,transparent:c<1,opacity:c,depthWrite:c>=1,toneMapped:!1});n.set(l,u),e.push({mat:u,base:u.color.clone()})}return n.get(l)},paint:Ta({vertexColors:!0},t,!0),cloth:Ta({vertexColors:!0,side:Ye},t,!0),skin:Ta({vertexColors:!0},t,!0,!0),add(a,c,l,u=0,f=0,d=0,h=1,p=h,x=h){let g=new Ue(c,l);return g.position.set(u,f,d),g.scale.set(h,p,x),g.castShadow=!0,g.receiveShadow=!1,a.add(g),g},oval(a,c,l,u,f,d,h,p){return o.add(a,s,c,l,u,f,d,h,p)},dot(a,c,l,u,f,d,h,p){return o.add(a,r,c,l,u,f,d,h,p)},group(a,c=0,l=0,u=0,f){let d=new de;return d.position.set(c,l,u),f&&(d.name=f),a.add(d),d}};return o}function md(i,t){let e=new Map,n=(o,a)=>(o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uThick:t.uThick,uTint:t.uTint,tId:t.tId,uInv:t.uInv,uR:t.uR}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ vec3 c = pow( max( vColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) ); diffuseColor.rgb *= pow( mix( c, ${v_}, .5 ), vec3( 2.2 ) ); }
#endif
diffuseColor.rgb *= uTint;`)},o.customProgramCacheKey=()=>a?"uchinoko3-hull-n0":"uchinoko3-hull",o),s=(o,a)=>{let c=(o.vertexColors?"paint":o.color.getHexString())+(a?"|n0":"");return e.has(c)||e.set(c,n(o.vertexColors?new Ln({vertexColors:!0,side:hn,toneMapped:!1}):new Ln({color:b_("#"+o.color.getHexString(),M_,.5),side:hn,toneMapped:!1}),a)),e.get(c)},r=[];i.traverse(o=>{!o.isMesh||!o.material.isMeshToonMaterial||(o.layers.enable(wa),o.material.userData.line&&r.push(o))});for(let o of r){let a=s(o.material,!!o.geometry.attributes.normal0),c;o.isSkinnedMesh?(c=new rr(o.geometry,a),c.bind(o.skeleton,o.bindMatrix),c.frustumCulled=!1):c=new Ue(o.geometry,a),c.name="line",c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},o.add(c)}}function gd(i,t,e,n,s,r=.9,o=0,a=1,c=.034){let l=i.userData.ink;if(!l)return;let u=Math.max(dd*i.scale.x,r/Math.max(1e-6,s));l.uThick.value=u,l.uR.value=t?1.25*u*s:0,l.tId.value=t,l.uInv.value.set(1/Math.max(1,e),1/Math.max(1,n));let f=Math.max(.001,a-o);Qr().uniforms.uZ.value.set(o,1/f),l.uZk.value=Math.max(3.6/255,c*i.scale.x/f)}var xn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function ri(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,l=Math.sqrt(o*o+a*a+c*c);if(l<1e-5)return-Math.min(n,s,r);let u=o/n,f=a/s,d=c/r;return l*(l-1)/Math.sqrt(u*u+f*f+d*d)}function xh(i,t,e,n,s,r,o){let a=s[0]-n[0],c=s[1]-n[1],l=s[2]-n[2],u=a*a+c*c+l*l,f=r-o,d=u-f*f,h=1/u,p=i-n[0],x=t-n[1],g=e-n[2],m=p*a+x*c+g*l,v=m-u,w=p*u-a*m,y=x*u-c*m,C=g*u-l*m,T=w*w+y*y+C*C,b=m*m*u,S=v*v*u,_=Math.sign(f)*f*f*T;return Math.sign(v)*d*S>_?Math.sqrt(T+S)*h-o:Math.sign(m)*d*b<_?Math.sqrt(T+b)*h-r:(Math.sqrt(T*d*h)+m*f)*h-r}function ns(i,t,e,n,s,r){let o=i(t+s,e-s,n-s),a=i(t-s,e-s,n+s),c=i(t-s,e+s,n-s),l=i(t+s,e+s,n+s),u=o-a-c+l,f=-o-a+c+l,d=-o+a-c+l,h=Math.sqrt(u*u+f*f+d*d)||1;return r[0]=u/h,r[1]=f/h,r[2]=d/h,r[3]=h/(4*s),r[4]=(o+a+c+l)*.25,r}function xd(i,t,e,n,s=4){let r=[0,1,2].map(P=>Math.max(s,Math.ceil((e[P]-t[P])/n/s)*s)),o=r[0]+1,a=r[1]+1,c=o*a,l=r[2]+1,u=new Float32Array(c*l).fill(NaN),f=(P,D,U)=>{let G=P+D*o+U*c,F=u[G];return F!==F&&(F=u[G]=i(t[0]+P*n,t[1]+D*n,t[2]+U*n)),F},d=r[0],h=r[1],p=r[2],x=d*h,g=new Int32Array(x*p).fill(-1),m=[],v=(P,D,U)=>{P>=0&&D>=0&&U>=0&&P<d&&D<h&&U<p&&g[P+D*d+U*x]===-1&&m.push(P,D,U)};for(let P=0;P<=p;P+=s)for(let D=0;D<=h;D+=s)for(let U=0;U<=d;U+=s){let G=f(U,D,P)<0;if(U<d&&f(U+s,D,P)<0!==G){for(let F=U;F<U+s;F++)if(f(F+1,D,P)<0!==G){v(F,Math.min(D,h-1),Math.min(P,p-1));break}}if(D<h&&f(U,D+s,P)<0!==G){for(let F=D;F<D+s;F++)if(f(U,F+1,P)<0!==G){v(Math.min(U,d-1),F,Math.min(P,p-1));break}}if(P<p&&f(U,D,P+s)<0!==G){for(let F=P;F<P+s;F++)if(f(U,D,F+1)<0!==G){v(Math.min(U,d-1),Math.min(D,h-1),F);break}}}let w=[],y=new Float64Array(8),C=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],T=[[85,-1,0,0],[170,1,0,0],[51,0,-1,0],[204,0,1,0],[15,0,0,-1],[240,0,0,1]];for(;m.length;){let P=m.pop(),D=m.pop(),U=m.pop(),G=U+D*d+P*x;if(g[G]!==-1)continue;let F=0;for(let it=0;it<8;it++)(y[it]=f(U+(it&1),D+(it>>1&1),P+(it>>2)))<0&&(F|=1<<it);if(F===0||F===255){g[G]=-2;continue}let O=0,k=0,j=0,J=0;for(let[it,xt]of C){if((F>>it&1)===(F>>xt&1))continue;let pt=y[it]/(y[it]-y[xt]);O+=(it&1)+((xt&1)-(it&1))*pt,k+=(it>>1&1)+((xt>>1&1)-(it>>1&1))*pt,j+=(it>>2)+((xt>>2)-(it>>2))*pt,J++}g[G]=w.length/3,w.push(t[0]+(U+O/J)*n,t[1]+(D+k/J)*n,t[2]+(P+j/J)*n);for(let[it,xt,pt,q]of T){let ht=F&it;ht!==0&&ht!==it&&v(U+xt,D+pt,P+q)}}let b=[],S=0,_=new Float32Array(w),M=(P,D,U,G,F)=>{if(P<0||D<0||U<0||G<0){S++;return}if(F){let j=D;D=G,G=j}let O=(_[P*3]-_[U*3])**2+(_[P*3+1]-_[U*3+1])**2+(_[P*3+2]-_[U*3+2])**2,k=(_[D*3]-_[G*3])**2+(_[D*3+1]-_[G*3+1])**2+(_[D*3+2]-_[G*3+2])**2;O<=k?b.push(P,D,U,P,U,G):b.push(P,D,G,D,U,G)},A=(P,D,U)=>P<0||D<0||U<0||P>=d||D>=h||U>=p?-1:g[P+D*d+U*x];for(let P=0;P<p;P++)for(let D=0;D<h;D++)for(let U=0;U<d;U++){if(g[U+D*d+P*x]<0)continue;let G=u[U+D*o+P*c],F=u[U+1+D*o+P*c],O=u[U+(D+1)*o+P*c],k=u[U+D*o+(P+1)*c];G<0!=F<0&&M(A(U,D-1,P-1),A(U,D,P-1),A(U,D,P),A(U,D-1,P),!(G<0)),G<0!=O<0&&M(A(U-1,D,P-1),A(U-1,D,P),A(U,D,P),A(U,D,P-1),!(G<0)),G<0!=k<0&&M(A(U-1,D-1,P),A(U,D-1,P),A(U,D,P),A(U-1,D,P),!(G<0))}return S&&console.warn("meshSDF: \u3042\u306A\u304C \u3042\u308A\u307E\u3059",S),{pos:_,idx:new Uint32Array(b),holes:S}}function yd(i,t,e,n=1){let s=[0,0,0,0,0];for(let r=0;r<n;r++)for(let o=0;o<i.length;o+=3){let a=i[o],c=i[o+1],l=i[o+2];ns(t,a,c,l,e,s);let u=Math.max(-e*2,Math.min(e*2,s[4]/Math.max(.35,s[3])));i[o]=a-s[0]*u,i[o+1]=c-s[1]*u,i[o+2]=l-s[2]*u}}function _d(i,t,e,n){let{pos:s,idx:r}=i,o=s.length/3,a=new Float32Array(s.length),c=n?new Float32Array(s.length):null,l=[0,0,0,0,0],u=new Tt;for(let d=0;d<o;d++){let h=s[d*3],p=s[d*3+1],x=s[d*3+2];ns(t,h,p,x,e,l),a[d*3]=l[0],a[d*3+1]=l[1],a[d*3+2]=l[2],n&&(n(h,p,x,l[0],l[1],l[2],u),u.toArray(c,d*3))}let f=new Ee;return f.setAttribute("position",new Pe(s,3)),f.setAttribute("normal",new Pe(a,3)),c&&f.setAttribute("color",new Pe(c,3)),f.setIndex(new Pe(r,1)),f}var{SS:vd,mixHex:As,ball:jr,puffField:Aa,stroke:Ea}=Zn,In=1/150,Ze=Math.PI*2,De=(i,t,e)=>new R(i,t,e),Ad=De(0,1,0),wh=De(0,0,1),Mh=i=>As(i,"#2A1E2A",.42),w_=new fe,is=[0,0,0,0,0];function Kn(i,t,e=Ad){let n=t.clone().normalize(),s=new R().crossVectors(e,n);return s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),i.quaternion.setFromRotationMatrix(w_.makeBasis(s,new R().crossVectors(n,s),n)),i}function io(i){let t=i.index.array,e=i.attributes.normal.array;for(let n=0;n<t.length;n+=3){let s=t[n+1];t[n+1]=t[n+2],t[n+2]=s}for(let n=0;n<e.length;n++)e[n]=-e[n];return i}function oi(i,t=0,e=0,n=0){let s=i.attributes.position,r=i.attributes.normal,o=0;for(let a=0;a<s.count;a++)o+=r.getX(a)*(s.getX(a)-t)+r.getY(a)*(s.getY(a)-e)+r.getZ(a)*(s.getZ(a)-n);return o<0?io(i):i}function Es(i,t,e,n,s,r=24){let o=new Ue(new mi(new En(e),r,n,8,!1),s);o.castShadow=!0,o.receiveShadow=!1,t.add(o);for(let a of[e[0],e[e.length-1]])i.dot(t,s,a.x,a.y,a.z,n,n,n);return o}function Cs(i,t,e=.004){let n=Math.max(.001,t-2*e),s=new Ii(i,{depth:n,steps:1,curveSegments:10,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3});return s.translate(0,0,-n/2),s}function Th(i,t){let e=new fn,n=i/2,s=t/2;return e.moveTo(0,-s),e.bezierCurveTo(-n*.45,-s*.55,-n,-s*.15,-n,s*.35),e.bezierCurveTo(-n,s*.9,-n*.18,s*1.15,0,s*.52),e.bezierCurveTo(n*.18,s*1.15,n,s*.9,n,s*.35),e.bezierCurveTo(n,-s*.15,n*.45,-s*.55,0,-s),e}function T_(i,t=.42){let e=new fn;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](r*Math.cos(s),r*Math.sin(s))}return e.closePath(),e}function A_(i,t,e){let n=new fn,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}function Md(i){let t=new fn;return i.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e,n)),t.closePath(),t}var Ca=i=>{let t=i/2;return[1-6*t*t+4*t*t*t,4*t*(1-t)]},yh=[0,.11,.22,.33,.4,.476,.57,.66,.75,.84,.92,1];function bd(i,t){let[e,n,s]=i.HR,r=i.kit,o=(c,l=new R)=>l.set(c.x/(e*e),c.y/(n*n),c.z/(s*s)).normalize(),a=(c,l)=>{let u=o(c);return{p:c.addScaledVector(u,l),n:u}};return{kit:r,g:t,a:e,b:n,c:s,Q:r.seg,sheet:i.sheet,eyes:i.eyes,nrm:o,toward:(c,l,u,f=0)=>{let d=De(c,l,u).normalize();return a(De(d.x*e,d.y*n,d.z*s),f)},arcAt:(c,l,u=0)=>{let f=Math.sqrt(1-(l/s)**2);return a(De(e*f*Math.sin(c),n*f*Math.cos(c),l),u)},girth:c=>{let l=Math.sqrt(Math.max(.02,1-(c/n)**2));return[e*l,s*l]}}}var no=(i,t,e,n,s,r)=>Array.from({length:r},(o,a)=>i.arcAt(t+(e-t)*a/(r-1),n,s).p);function hr(i,t,e,n,s,r,o,a={}){let c=t.length-1,l=i.sheet(c,e,(u,f)=>{let d=f*Ze,[h,p]=r(t[Math.round(u*c)],d);return De(n*h*Math.sin(d),p,s*h*Math.cos(d))},(u,f,d)=>o(a.hard?Math.floor(u*c+1e-6):t[Math.round(u*c)],f*Ze,d),!0,{hard:!!a.hard});return oi(l,0,a.cy??r(.3,0)[1],0)}function Sd(i,t,e,n,s,r,o=72,a={}){let c=[-1,-1,-.72,-.38,0,.38,.72,1,1],l=c.length-1,u=i.sheet(l,o,(f,d)=>{let h=Math.round(f*l),p=c[h],x=h===0||h===l,g=d*Ze,m=t+p*e,[v,w]=i.girth(m),y=x?-.012:n+s*Math.sqrt(1-p*p)+(a.bump?a.bump(g,p):0);return De((v+y)*Math.sin(g),m,(w+y)*Math.cos(g))},(f,d,h)=>r(c[Math.min(l,Math.round(f*l))],d*Ze,h,Math.floor(d*o+1e-6)),!0,{hard:!!a.hard});return oi(u,0,t,0)}function to(i,t,e,n,s,r,o={}){let a=n.length-1,c=[],l=[],u=[],f=.001,d=De(0,0,0);for(let p of n){let x=t(p),g=t(Math.min(1,p+f)).sub(t(Math.max(0,p-f))).normalize(),m=new R().crossVectors(g,o.depth||wh).normalize(),v=new R().crossVectors(m,g).normalize();c.push(x),l.push(m),u.push(v),d.addScaledVector(x,1/n.length)}let h=i.sheet(a,s,(p,x)=>{let g=Math.round(p*a),[m,v]=e(n[g]),w=x*Ze;return c[g].clone().addScaledVector(l[g],m*Math.sin(w)).addScaledVector(u[g],v*Math.cos(w))},(p,x,g)=>r(o.hard?Math.floor(p*a+1e-6):n[Math.round(p*a)],x*Ze,g),!0,{hard:!!o.hard});return oi(h,d.x,d.y,d.z)}var Ra=i=>t=>{let e=1-t,n=e*e*e,s=3*e*e*t,r=3*e*t*t,o=t*t*t;return De(n*i[0][0]+s*i[1][0]+r*i[2][0]+o*i[3][0],n*i[0][1]+s*i[1][1]+r*i[2][1]+o*i[3][1],n*i[0][2]+s*i[1][2]+r*i[2][2]+o*i[3][2])};function bh(i,t,e,n,s,r={}){let o=i.kit,a=r.n||5,c=o.std(n),l=r.long||1,u=e*(r.dist||1.1);for(let f=0;f<a;f++){let d=Math.PI/2+f/a*Ze,h=o.dot(t,c,Math.cos(d)*u,Math.sin(d)*u,0,e,e*l,e*.45);l!==1&&(h.rotation.z=d-Math.PI/2)}o.dot(t,o.plain(s),0,0,e*.3,e*(r.core||.72),e*(r.core||.72),e*.4)}function Sh(i,t,e){let n=i.kit,s=6,r=12,o=new Tt(e.c),a=e.stripes?e.stripes.map(h=>new Tt(h)):null,c=e.fat||1,l=h=>h<=.87?.014+(e.h-.014)*(h/.87):e.h*Math.sqrt(Math.max(0,1-((h-.87)/.13)**2)),u=h=>(.011+.021*Math.sin(Math.PI*Math.min(1,h/.92)**.8))*c,f=(h,p)=>{if(!a)return-Math.cos(h*Math.PI);let x=Math.min(.027/p,.8);return[-1,-(1+x)/2,-x,0,x,(1+x)/2,1][Math.round(h*s)]},d=i.sheet(r,2*s,(h,p)=>{let x=Math.round(p*2*s)%(2*s),g=x>s,m=f((g?2*s-x:x)/s,l(h));return De(h*e.len,m*l(h),(g?-1:1)*u(h)*Math.sqrt(Math.max(0,1-m*m)))},(h,p,x)=>{if(!a)return x.copy(o);let g=Math.floor(p*2*s+1e-6)%(2*s);return x.copy(a[Math.floor((g>=s?2*s-1-g:g)/2)])},!0,{hard:!!a});oi(d,e.len*.5,0,0);for(let h of[1,-1]){let p=n.add(t,d,a?n.paint:n.std(e.c));h<0&&(p.rotation.y=Math.PI)}if(n.oval(t,n.std(e.knotC),0,0,.012*c,e.knot,e.knot,e.knot*.8),e.knotDot&&n.dot(t,n.plain(e.knotDot),0,0,.012*c+e.knot*.78,e.knot*.4,e.knot*.4,.005),e.dots)for(let h of[1,-1])for(let[p,x,g]of[[.08,.02,.0133],[.093,-.033,.012]]){let m=p/e.len,v=l(m),w=u(m)*Math.sqrt(Math.max(0,1-(x/v)**2));n.dot(t,n.plain(e.dots),h*p,x,w+.001,g,g,.004)}}function _h(i,t){let e=i.toward(.47,.78,.41,t),n=i.kit.group(i.g,e.p.x,e.p.y,e.p.z);return Kn(n,e.n.clone().multiplyScalar(.55).add(De(0,.1,.75))),n}function wd(i,t,e){let{kit:n}=i,s=.19;Es(n,i.g,no(i,-1.15,1.15,s,.008,30),.0145,n.std(t),40);for(let r of[-1,1]){let o=i.arcAt(r*.494,s,.01),a=n.group(i.g,o.p.x,o.p.y+.094,o.p.z-.012);a.rotation.set(-.14,0,-r*.1),a.userData.pid=5,e==="heart"?n.add(a,Cs(Th(.19,.175),.05,.016),n.std("#F0728E")):n.add(a,Cs(T_(.094),.042,.011),n.std("#FFE08A"))}}var Ed={ribbon(i,t){let e=_h(i,.03);e.rotateZ(-.24),Sh(i,e,{len:.13,h:.067,c:t.c,dots:t.d,knot:.037,knotC:As(t.c,"#FFFFFF",.25)})},hishi(i){let t=_h(i,.03);t.rotateZ(-.24),Sh(i,t,{len:.137,h:.073,c:"#FFFFFF",stripes:["#8CC26A","#FFFFFF","#F497B0"],knot:.037,knotC:"#FFFFFF",knotDot:"#F497B0"})},flowerpin(i){let t=_h(i,.022);bh(i,t,.04,"#F9C6D3","#E8869E",{long:1.42,dist:1.33,core:.67})},flower(i,t){let e=i.kit,n=.19,s={mix:{petals:["#F7A9C4","#FFFFFF","#C9B6F2","#FFD27A"],center:"#F5C04A",r:.0293},sun:{petals:["#F7C843"],center:"#8B5A2B",r:.032},sakura:{petals:["#F9C6D3","#FBD9E2"],center:"#E8869E",r:.0293}}[t.set]||{petals:["#F7A9C4"],center:"#F5C04A",r:.0293};Es(e,i.g,no(i,-1.36,1.36,n,.008,28),.009,e.plain("#6FB583"),36);for(let r=-3;r<=3;r++){let o=i.arcAt(r*.4,n,.02),a=e.group(i.g,o.p.x,o.p.y,o.p.z);Kn(a,o.n.clone().add(De(0,0,.35))),a.userData.pid=(r+3)%2?5:4,bh(i,a,s.r*(Math.abs(r)===3?.88:1),s.petals[(r+3)%s.petals.length],s.center)}for(let r=-2.5;r<=2.5;r++){let o=i.arcAt(r*.4,n-.04,.012),a=e.dot(i.g,e.std("#7CC28F"),o.p.x,o.p.y,o.p.z,.034,.017,.012);Kn(a,o.n),a.rotateZ(r>0?-.5:.5)}},heartband(i){wd(i,"#F7A9C4","heart")},starband(i){wd(i,"#7EC4E8","star")},oni(i){let t=i.kit,e=.19,n=new Tt("#F5C843"),s=new Tt("#C98A2A");Es(t,i.g,no(i,-1.15,1.15,e,.008,30),.0165,t.std("#E8505A"),40);let r=[0,.1,.21,.29,.39,.49,.57,.68,.8,.9,1];for(let o of[-1,1]){let a=to(i,u=>De(-o*.045*u*u,.245*u,0),u=>{let f=.058*(1-u)**.8;return[f,f*.86]},r,14,(u,f,d)=>d.copy(u===2||u===5?s:n),{hard:!0}),c=i.arcAt(o*.45,e,.004),l=t.group(i.g,c.p.x,c.p.y-.012,c.p.z);l.rotation.x=-.1,l.userData.pid=5,t.add(l,a,t.paint)}},usagi(i){let t=i.kit,e=.19,n=jr(i.Q(28),i.Q(20));Es(t,i.g,no(i,-1.08,1.08,e,.008,28),.0165,t.std("#FFFFFF"),36);for(let s of[-1,1]){let r=i.arcAt(s*.28,e,0),o=t.group(i.g,r.p.x,r.p.y-.01,r.p.z-.005);o.rotation.set(-.1,0,-s*.21),o.userData.pid=5,t.add(o,n,t.std("#FFFFFF"),0,.21,0,.078,.213,.036),t.oval(o,t.plain("#F9C6D3"),0,.22,.027,.04,.147,.014)}},tiara(i){let t=i.kit,e=.17,n="#E4E8F2";Es(t,i.g,no(i,-.92,.92,e,.008,24),.0165,t.std(n),32);let s=i.arcAt(0,e,.006),r=t.group(i.g,0,s.p.y-.014,s.p.z+.004);r.rotation.x=-.12,r.userData.pid=5,t.add(r,Cs(Md([[-.067,0],[.067,0],[.04,.094],[0,.03],[-.04,.094]]),.018,.004),t.std(n));let o=t.add(r,new ua(1,0),t.std("#C9B6F2"),0,.118,.004,.032,.046,.02);o.userData.pid=4;for(let a of[-1,1]){let c=i.arcAt(a*.39,e,.016).p;t.dot(i.g,t.std("#F7A9C4"),c.x,c.y,c.z,.017,.017,.017).userData.pid=5}},hachimaki(i){let{kit:t,a:e,b:n,c:s}=i,r=.173,o=.2326,a=.04,c=new Tt("#FFFFFF"),l=new Tt("#E0969B"),u=C=>{let T=Math.sin(C),b=Math.cos(C),S=T*T/(e*e)+b*b/(s*s)+o*o*b*b/(n*n),_=2*r*o*b/(n*n),M=r*r/(n*n)-1,A=(-_+Math.sqrt(_*_-4*S*M))/(2*S);return De(A*T,r+o*A*b,A*b)},f=[[1,0],[.78,0],[.4,0],[0,0],[-.4,0],[-.78,0],[-1,0],[-1,1],[1,1]],d=f.length,h=new R,p=new R,x=i.sheet(d,72,(C,T)=>{let[b,S]=f[Math.round(C*d)%d],_=u(T*Ze);return i.nrm(_,h),p.copy(Ad).addScaledVector(h,-h.y).normalize(),_.addScaledVector(h,S?.004:.02+.006*(1-b*b)).addScaledVector(p,b*a)},(C,T,b)=>{let S=Math.floor(C*d+1e-6);return b.copy(S===0||S===5?l:c)},!0,{loop:!0,hard:!0});t.add(i.g,oi(x,0,r,0),t.paint);let g=u(0),m=i.nrm(g);Kn(t.dot(i.g,t.plain("#E0474C"),g.x+m.x*.0262,g.y+m.y*.0262,g.z+m.z*.0262,.037,.037,.004),m);let v=u(1.85),w=i.nrm(v),y=v.clone().addScaledVector(w,.032);t.oval(i.g,t.std("#FFFFFF"),y.x,y.y,y.z,.03,.03,.026).userData.pid=5;for(let[C,T,b]of[[.22,-.5,.125],[-.38,-.55,.11]]){let S=w.clone().multiplyScalar(.85).add(De(0,C,T)).normalize(),_=new R().crossVectors(wh,S).normalize(),M=new R().crossVectors(S,_).normalize(),A=i.sheet(6,4,(P,D)=>{let U=Math.round(D*4)%4,G=y.clone().addScaledVector(S,P*b);return G.y-=.03*P*P,G.addScaledVector(_,(U===0||U===3?1:-1)*.02).addScaledVector(M,(U<2?1:-1)*.0045)},(P,D,U)=>U.copy(c),!0);t.add(i.g,oi(A,y.x+S.x*b*.5,y.y+S.y*b*.5,y.z+S.z*b*.5),t.cloth).userData.pid=5}},crown(i,t){let e=i.kit,n=e.group(i.g,0,.283,.05),s=.15,r=.05,o=.1,a=.185,c=.16,l=.014,u=5,f=60,d=t.gem==="heart";n.rotation.x=.1;let h=y=>{let C=(y*u%1+1)%1,T=(y%1+1)%1;return o+((T<.1||T>.9?a*1.14:a)-o)*Math.abs(1-2*C)},p=new Tt("#F5C843"),x=new Tt("#F7D774"),g=new Tt("#D9A92F"),m=(y,C,T)=>{let b=y.length-1;return i.sheet(b,f,(S,_)=>{let M=Math.round(S*b),A=y[M](_),P=s+c*Math.max(0,A)+C[M],D=_*Ze;return De(P*Math.sin(D),A,P*Math.cos(D))},(S,_,M)=>T(Math.floor(S*b+1e-6),M),!0,{hard:!0})};e.add(n,oi(m([()=>-.03,()=>r,h],[0,0,0],(y,C)=>C.copy(y?p:x)),0,.05,0),e.paint),e.add(n,io(oi(m([h,()=>-.03],[-l,-l],(y,C)=>C.copy(g)),0,.05,0)),e.paint);let v=m([h,h],[0,-l],(y,C)=>C.copy(p));v.attributes.normal.getY(0)<0&&io(v),e.add(n,v,e.paint);for(let y=0;y<u;y++){let C=y/u,T=h(C),b=s+c*T-l/2,S=C*Ze;e.dot(n,e.std(d&&!y?"#F0728E":"#FFFFFF"),b*Math.sin(S),T+.014,b*Math.cos(S),.021,.021,.021).userData.pid=5}let w=y=>s+c*y;if(d){let y=e.add(n,Cs(Th(.086,.08),.022,.007),e.std("#F0728E"),0,.096,w(.096)+.004);y.rotation.x=c,y.userData.pid=5}else{e.dot(n,e.std(t.gem||"#E8505A"),0,.096,w(.096)+.002,.03,.03,.013).userData.pid=5;for(let y of[-1,1]){let C=y*.68;e.dot(n,e.plain("#6FABE3"),w(.025)*Math.sin(C),.025,w(.025)*Math.cos(C),.0165,.0165,.007).rotation.y=C}}},beret(i,t){let e=i.kit,n=e.group(i.g,-.035,.33,.085);n.rotation.set(.14,0,.21),e.add(n,jr(i.Q(36),i.Q(20),(s,r)=>r<0?1-.3*r*r:1),e.std(t.c),0,0,0,.215,.07,.19),Ea(e,n,[[0,.062,0],[.006,.086,0],[.022,.1,0]],.009,e.plain(Mh(t.c)))},beanie(i,t){let e=i.kit,n=new Tt(t.c),s=t.s?new Tt(t.s):null,r=.2,o=.4,[a,c]=i.girth(r),l=Aa(26,1.7);e.add(i.g,hr(i,yh,48,a+.02,c+.02,d=>{let[h,p]=Ca(d);return[h,r+(o-r)*p]},(d,h,p)=>p.copy(s&&(d===3||d===4||d===7||d===8)?s:n),{hard:!0}),e.paint);let u=new Tt(As(t.c,"#2A1E2A",.1)),f=new Tt(As(As(t.c,"#2A1E2A",.1),Mh(t.c),.35));e.add(i.g,Sd(i,.197,.044,.02,.02,(d,h,p,x)=>p.copy(x%6===0?f:u),144,{hard:!0}),e.paint).userData.pid=5,e.add(i.g,jr(i.Q(24),i.Q(16),(d,h,p)=>1+.16*(l(d,h,p)-.8)),e.std(t.s||t.c),0,o+.046,0,.067).userData.pid=5},straw(i,t,e){e.hideEars=!0;let n=i.kit,s=n.group(i.g,0,.272,.02),r=.2,o=.46,a=.93,c=[0,.3,.6,.85,1],l=new Tt("#F2D488");s.rotation.x=.09;let u=h=>h>.23?-.045*((h-.23)/.23)**1.6:0,f=i.sheet(10,64,(h,p)=>{let x=Math.round(h*10)%10,g=x>=5,m=r+(o-r)*c[g?9-x:x],v=p*Ze;return De(m*Math.sin(v),u(m)-(g?.016:0),m*a*Math.cos(v))},(h,p,x)=>x.copy(l),!0,{loop:!0});f.attributes.normal.getY(64)<0&&io(f),n.add(s,f,n.paint),n.add(s,hr(i,yh,44,.232,.216,h=>{let[p,x]=Ca(h);return[p,.178*x]},(h,p,x)=>x.set("#EBC774")),n.paint).userData.pid=5;let d=new Tt("#D9534F");n.add(s,hr(i,[0,.5,1],44,.24,.224,h=>h<.75?[1,.004+.1*h]:[.955,.056],(h,p,x)=>x.copy(d),{cy:.03}),n.paint),n.oval(s,n.std("#D9534F"),0,.03,-.232,.024,.022,.018);for(let h of[-1,1])n.oval(s,n.std("#D9534F"),h*.034,.004,-.3,.017,.006,.056).rotation.set(-.1,h*.5,0)},pumpkin(i){let t=i.kit,e=.17,n=.115,s=.16,r=t.group(i.g,0,.385,.045),o=t.plain("#5A3A24"),a=new Tt("#F0A04B"),c=new Tt("#C97A30");r.rotation.x=.08;let l=(d,h)=>Math.cos(12*Math.atan2(d,h));t.add(r,jr(i.Q(48),i.Q(28),(d,h,p)=>1+.035*l(d,p)*Math.sqrt(Math.max(0,1-h*h)),(d,h,p,x)=>x.copy(a).lerp(c,.75*vd(-l(d,p),.5,.95)*(1-h*h*h*h))),t.paint,0,0,0,e,n,s);let u=(d,h,p)=>{let x=s*Math.sqrt(Math.max(0,1-(d/e)**2-(h/n)**2)),g=De(d/(e*e),h/(n*n),x/(s*s)).normalize();return{p:De(d,h,x).addScaledVector(g,p),n:g}};for(let d of[-1,1]){let h=u(d*.047,.016,.006),p=t.add(r,Cs(Md([[-.034,-.016],[.034,-.016],[0,.026]]),.006,0),o,h.p.x,h.p.y,h.p.z);Kn(p,h.n)}Ea(t,r,[-.067,-.036,0,.036,.067].map(d=>u(d,-.062-.022*(1-(d/.067)**2),.007).p.toArray()),.009,o),t.add(r,to(i,Ra([[0,.1,0],[0,.135,0],[.012,.165,0],[.052,.185,0]]),d=>{let h=.02-.006*d;return[h,h]},[0,.2,.4,.6,.8,1],8,(d,h,p)=>p.set("#5C8A3A")),t.std("#5C8A3A")).userData.pid=5;let f=t.dot(r,t.std("#7CC26A"),.095,.176,0,.046,.007,.024);f.rotation.z=-.2,f.userData.pid=5},santa(i){let t=i.kit,e=.267,n=Aa(60,4.1),s=Aa(22,.6),r=new Tt("#FFFFFF"),o=new Tt("#E8505A"),[a,c]=i.girth(.29),l=Ra([[0,.29,0],[.02,.5,.005],[.2,.6,-.02],[.3,.465,-.03]]);t.add(i.g,to(i,l,f=>{let d=1-.87*f**.85;return[(a+.012)*d,(c+.012)*d]},[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1],28,(f,d,h)=>h.copy(o)),t.paint),t.add(i.g,Sd(i,e,.053,.028,.03,(f,d,h)=>h.copy(r),72,{bump:(f,d)=>{let h=Math.sqrt(1-.36*d*d);return .022*(n(Math.sin(f)*h,.6*d,Math.cos(f)*h)-.8)}}),t.paint).userData.pid=5;let u=l(1);t.add(i.g,jr(i.Q(24),i.Q(16),(f,d,h)=>1+.15*(s(f,d,h)-.8)),t.std("#FFFFFF"),u.x+.012,u.y-.03,u.z,.062).userData.pid=5},kabuto(i){let t=i.kit,e=.24,n=.41,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new Tt("#3E5FA8"),l=new Tt("#5B7FC9");t.add(i.g,hr(i,yh,48,o,a,b=>{let[S,_]=Ca(b);return[S,e+(n-e)*_]},(b,S,_)=>_.copy(c)),t.paint);let u=(o+a)/2,f=[.975*u,.045],d=[1.145*u,-.04],h=.0075,p=Math.hypot(d[0]-f[0],d[1]-f[1]),x=(d[0]-f[0])/p,g=(d[1]-f[1])/p,m=-g,v=x,w=[[f[0]+h*m,f[1]+h*v],[d[0]+h*m,d[1]+h*v],[d[0]+h*x,d[1]+h*g],[d[0]-h*m,d[1]-h*v],[f[0]-h*m,f[1]-h*v],[f[0]-h*x,f[1]-h*g]],y=i.sheet(6,48,(b,S)=>{let[_,M]=w[Math.round(b*6)%6],A=_/u,P=S*Ze;return De(o*A*Math.sin(P),e+M,a*A*Math.cos(P))},(b,S,_)=>_.copy(l),!0,{loop:!0});t.add(i.g,oi(y,0,e,0),t.paint).userData.pid=5;for(let b of[-1,1]){let S=new fn;S.moveTo(b*16*In,18*In),S.bezierCurveTo(b*24*In,44*In,b*12*In,52*In,b*8*In,52*In),S.bezierCurveTo(b*10*In,40*In,b*8*In,28*In,b*4*In,20*In),S.closePath();let _=t.add(i.g,Cs(S,.014,.004),t.std("#F5C843"),0,.262,.125);_.rotation.x=-.1,_.userData.pid=5}let[C]=Ca(.33),T=a*C;Kn(t.dot(i.g,t.std("#F5C843"),0,.333,T+.004,.04,.04,.012),De(0,.35,1)).userData.pid=5},rainhat(i){let t=i.kit,e=.335,n=.3,s=.457,r=[1,.93,.82,.68,.52,.35,.18,0],o=new Tt("#7EC4E8"),a=t.plain("#3E7FA8"),c=(u,f)=>De(e*u*Math.sin(f),s-.23*u**1.9+.03*Math.sin(4*f)**2*u**4,n*u*Math.cos(f)),l=i.sheet(r.length-1,64,(u,f)=>c(r[Math.round(u*(r.length-1))],f*Ze),(u,f,d)=>d.copy(o),!0);t.add(i.g,oi(l,0,.28,0),t.cloth);for(let u=0;u<8;u++)Ea(t,i.g,[.04,.25,.5,.75,1].map(f=>{let d=c(f,u*Ze/8);return d.y+=.003,d.toArray()}),.0055,a);Ea(t,i.g,[[0,s-.005,0],[0,s+.05,0]],.011,a),t.dot(i.g,a,0,s+.05,0,.011,.011,.011)},acorn(i){let t=i.kit,e=t.group(i.g,0,0,0),n=.275,s=.48,[r,o]=i.girth(n),a=Aa(70,3.3),c=new Tt("#9A6A43"),l=new Tt("#C99466");e.rotation.set(.1,0,.14);let u=p=>{let x=1-p;return[(120-(82*x*x*x+240*x*x*p+294*x*p*p+120*p*p*p))/38,(84*x*x*p+114*x*p*p+38*p*p*p)/38]},f=(p,x,g)=>{let m=Math.hypot(p,x*.9)||1;return a(p*Math.sin(g)/m,x*.9/m,p*Math.cos(g)/m)},d=Array.from({length:19},(p,x)=>x/18);t.add(e,hr(i,d,56,r+.024,o+.024,(p,x)=>{let[g,m]=u(p),v=1+.045*(f(g,m,x)-.8)*Math.min(1,p*6);return[g*v,n+(s-n)*m*v-.03*Math.sin(4*x)**2*(1-p)**4]},(p,x,g)=>{let[m,v]=u(p);return g.copy(c).lerp(l,.85*(1-vd(f(m,v,x),.6,.78)))}),t.paint),t.add(e,to(i,Ra([[0,s-.012,0],[.002,s+.03,0],[.012,s+.06,0],[.04,s+.082,0]]),p=>{let x=.019-.003*p;return[x,x]},[0,.25,.5,.75,1],8,(p,x,g)=>g.set("#8B5A3C")),t.std("#8B5A3C")).userData.pid=5;let h=t.dot(e,t.std("#8B5A3C"),.04,s+.082,0,.016,.016,.016);h.userData.pid=5},mikanhat(i){let t=i.kit,e=.265,n=.445,[s,r]=i.girth(e),o=s+.02,a=r+.02,c=new Tt("#F5A031"),l=d=>{let h=d*Math.PI/2,p=Math.cos(h);return[p,e+(n-e)*(Math.sin(h)**.85-.07*Math.exp(-((p/.16)**2)))]};t.add(i.g,hr(i,Array.from({length:13},(d,h)=>h/12),48,o,a,l,(d,h,p)=>p.copy(c)),t.paint);for(let d=0;d<14;d++){let h=.12+.7*(d+.5)/14,p=d*2.39996,[x,g]=l(h),m=De(o*x*Math.sin(p),g,a*x*Math.cos(p)),v=De(m.x/(o*o),(m.y-e)/(n-e)**2,m.z/(a*a)).normalize();Kn(t.dot(i.g,t.plain("#F7BE5E"),m.x+v.x*.002,m.y+v.y*.002,m.z+v.z*.002,.011,.011,.003),v)}let u=l(1)[1];t.add(i.g,to(i,Ra([[0,u-.008,0],[0,u+.02,0],[.008,u+.04,0],[.03,u+.052,0]]),d=>[.014,.014],[0,.25,.5,.75,1],8,(d,h,p)=>p.set("#5C7A2E")),t.std("#5C7A2E")).userData.pid=5;let f=t.dot(i.g,t.std("#6DB35A"),.1,u+.06,0,.07,.007,.033);f.rotation.z=.16,f.userData.pid=5}};function Td(i,t,e){let n=i.kit,s=n.std(t.c),r=e==="round"?.087:e==="heart"?.088:.1,o=[],a=[];i.eyes.forEach((l,u)=>{let f=u?1:-1,d=wh.clone().applyQuaternion(l.quaternion),h=n.group(i.g,0,0,0);if(h.position.copy(l.position).addScaledVector(d,.05),h.quaternion.copy(l.quaternion),e==="round")n.add(h,new Sn(r,.0105,8,32),s),n.add(h,new Xn(r-.006,24),n.flat("#ffffff",.2));else{n.add(h,Cs(e==="heart"?Th(.185,.165):A_(.2,.147,.062),.014,.004),s);let x=n.dot(h,n.flat("#ffffff",.7),-.037,.043,.009,.02,.006,.003);x.rotation.z=.54}let p=(x,g)=>h.position.clone().add(De(x,g,0).applyQuaternion(h.quaternion));o.push(p(-f*r*.93,.03)),a.push(p(f*r*.98,.02)),Es(n,i.g,[a[u],i.toward(f*.9,.12,.42,.02).p,i.toward(f,.14,.1,.014).p,i.toward(f*.98,.16,-.22,.014).p],.0095,s,20)});let c=o[0].clone().add(o[1]).multiplyScalar(.5);c.y+=.028,c.z+=.012,Es(n,i.g,[o[0],c,o[1]],.0095,s,12)}var Cd={glasses(i,t){Td(i,t,"round")},shades(i,t){Td(i,t,t.heart?"heart":"rect")}};function E_(i,t){return{kit:i.kit,g:t,Q:i.kit.seg,sheet:i.sheet,ringPt:i.ringPt,ringOut:i.ringOut,ringTan:i.ringTan,RU:i.RU,RING:i.RING,mane:i.maneSmooth,hang:!!i.hang}}function eo(i,t,e,n=6){for(let s=0;s<n;s++){let r=i.mane(t.x,t.y,t.z)-e;if(r>=0)break;ns(i.mane,t.x,t.y,t.z,.008,is),t.x-=is[0]*r,t.y-=is[1]*r,t.z-=is[2]*r}return t}var C_=(i,t)=>(ns(i.mane,t.x,t.y,t.z,.02,is),De(is[0],is[1],is[2]));function vh(i,t,e,n={}){let s=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],r=s.length,o=new R,a=new R,c=i.sheet(r,n.cols||96,(l,u)=>{let[f,d]=s[Math.round(l*r)%r],h=u*Ze,p=(d?-.014:.011+.005*(1-f*f))-.1*f*t;return i.ringPt(h,a).addScaledVector(i.ringOut(h,o),p).addScaledVector(i.RU,f*t).clone()},(l,u,f)=>{let[d,h]=s[Math.round(l*r)%r];return e(u*Ze,d,h,f)},!0,{loop:!0});return i.kit.add(i.g,c,i.kit.cloth)}var Rd={bandana(i,t,e){let n=i.kit,s=new Tt(t.c),r=.78,o=.27,a=16,c=10;vh(i,.022,(w,y,C,T)=>T.copy(s).multiplyScalar(Math.abs(y)>.9?.88:1));let l=i.hang?i.ringPt(.47):null,u=l?n.group(i.g,0,l.y,l.z,"wear-hang"):i.g,f=l?l.y:0,d=l?l.z:0;l&&(e.pivots.push(u),e.hang.push(u));let h=(w,y)=>{let C=i.ringOut(w),T=i.ringPt(w).addScaledVector(C,.02).addScaledVector(i.RU,-.012),b=De(0,-1,0).addScaledVector(C,.35).normalize(),S=[];for(let _=0;_<=c;_++)_&&(T.addScaledVector(b,y/c),b.lerp(De(0,-1,0),.25).normalize()),eo(i,T,.024),S.push({p:T.clone(),n:C_(i,T)});return S},p=Array.from({length:a+1},(w,y)=>{let C=y/a*2-1;return h(C*r,Math.max(.004,o*(1-Math.abs(C)**1.15)))}),x=i.sheet(c,2*a,(w,y)=>{let C=Math.round(y*2*a)%(2*a),T=C>a,b=p[T?2*a-C:C][Math.round(w*c)],S=b.p.clone().addScaledVector(b.n,T?-.007:.007);return l&&(S.y-=f,S.z-=d),S},(w,y,C)=>C.copy(s).multiplyScalar(w>.93?.88:1),!0),g=(c>>1)*2*a+a/2,m=p[a/2][c>>1].n,v=x.attributes.normal;if(v.getX(g)*m.x+v.getY(g)*m.y+v.getZ(g)*m.z<0&&io(x),n.add(u,x,n.cloth),t.d)for(let[w,y]of[[-.47,.035],[0,.06],[.47,.035],[0,.153]]){let C=h(w*r,y),T=C[c];Kn(n.dot(u,n.plain(t.d),T.p.x+T.n.x*.0085,T.p.y+T.n.y*.0085-f,T.p.z+T.n.z*.0085-d,.016,.016,.003),T.n)}},bell(i,t){let e=i.kit,n=t.c==="rainbow",s=new Tt(n?"#FFFFFF":t.c),r=["#F27B7B","#F5C562","#8CC26A","#6FABE3","#B8A6EC"].map(u=>new Tt(u));vh(i,.027,(u,f,d,h)=>{if(n){let p=(Math.sin(u)+1)/2*(r.length-1),x=Math.min(r.length-2,Math.floor(p));h.copy(r[x]).lerp(r[x+1],p-x)}else h.copy(s);(Math.abs(f)>.9||d)&&h.multiplyScalar(.84)});for(let u=0;u<8;u++){let f=(u+.5)/8*Ze,d=i.ringOut(f),h=i.ringPt(f).addScaledVector(d,.0175),p=e.dot(i.g,e.flat("#ffffff",.7),h.x,h.y,h.z,.012,.0035,.002);Kn(p,d,i.RU)}let o=i.ringOut(0),a=eo(i,i.ringPt(0).addScaledVector(o,.045).addScaledVector(i.RU,-.064),.03),c=e.group(i.g,a.x,a.y,a.z),l=e.plain(Mh(t.b));Kn(c,o.clone().add(De(0,.2,0))),c.userData.pid=7,e.oval(c,e.std(t.b),0,0,0,.056,.056,.056),e.oval(c,l,0,-.012,.05,.032,.0045,.012),e.oval(c,l,0,-.03,.044,.0065,.014,.009),e.dot(c,e.flat("#ffffff",.75),-.02,.022,.047,.012,.012,.005)},bowtie(i,t){let e=i.kit,n=new Tt(As(t.c,"#2A1E2A",.12)),s=i.ringOut(0),r=eo(i,i.ringPt(0).addScaledVector(s,.04),.02),o=e.group(i.g,r.x,r.y,r.z);vh(i,.018,(a,c,l,u)=>u.copy(n)),Kn(o,s.clone().add(De(0,.25,0))),o.userData.pid=7,Sh(i,o,{len:.14,h:.067,c:t.c,knot:.04,knotC:As(t.c,"#FFFFFF",.18),fat:1.1})},pearls(i){let t=i.kit,e=30,n=t.std("#FBF7F2");for(let r=0;r<e;r++){let o=(r+.5)/e*Ze,a=Math.max(0,Math.cos(o)),c=i.ringPt(o).addScaledVector(i.ringOut(o),.028).addScaledVector(i.RU,-.03*a*a);t.oval(i.g,n,c.x,c.y,c.z,.029,.029,.029)}let s=eo(i,i.ringPt(0).addScaledVector(i.ringOut(0),.04).addScaledVector(i.RU,-.082),.022);t.oval(i.g,t.std("#F7C9D6"),s.x,s.y,s.z,.035,.035,.035).userData.pid=7},lei(i){let t=i.kit,e=["#F7A9C4","#FFD27A","#FFFFFF","#C9B6F2","#F28C8C"],n=15;for(let s=0;s<n;s++){let r=s/n*Ze,o=i.ringOut(r),a=i.ringPt(r).addScaledVector(o,.04).addScaledVector(i.RU,-.012),c=t.group(i.g,a.x,a.y,a.z);Kn(c,o.clone().addScaledVector(i.RU,.45)),c.userData.pid=s%2?7:4,bh(i,c,.028,e[s%e.length],"#F5C04A")}},ukiwa(i){let t=i.kit,e=.068,n=96,s=12,r=new Tt("#F27B7B"),o=new Tt("#FFFFFF"),a=[],c=[];for(let u=0;u<n;u++){let f=u/n*Ze,d=i.ringOut(f);a.push(eo(i,i.ringPt(f).addScaledVector(d,.05).addScaledVector(i.RU,-.012),.034)),c.push(d)}let l=i.sheet(s,n,(u,f)=>{let d=Math.round(f*n)%n,h=u*Ze;return a[d].clone().addScaledVector(c[d],e*Math.cos(h)).addScaledVector(i.RU,e*Math.sin(h))},(u,f,d)=>d.copy(Math.floor((f*Ze+Math.PI/6)/(Math.PI/3))%2?r:o),!0,{loop:!0,hard:!0});t.add(i.g,oi(l,i.RING.c[0],i.RING.c[1],i.RING.c[2]),t.paint)}},Bv={head:Object.keys(Ed),face:Object.keys(Cd),neck:Object.keys(Rd)};function Id(i,t){let e={pivots:[],hang:[],hideEars:!1};if(!t)return e;let n=(s,r,o,a,c,l)=>{if(!r||typeof r.kind!="string"||!Object.prototype.hasOwnProperty.call(s,r.kind))return;let u=i.kit.group(o,0,0,0,a),f=e.hideEars,d=e.pivots.length,h=e.hang.length;u.userData.pid=c;try{s[r.kind](l(i,u),r.p&&typeof r.p=="object"?r.p:{},e),e.pivots.push(u)}catch{e.hideEars=f,e.pivots.length=d,e.hang.length=h,u.traverse(x=>{x.geometry&&x.geometry.dispose()}),o.remove(u)}};return n(Ed,t.head,i.head,"wear-head",4,bd),n(Cd,t.face,i.head,"wear-face",7,bd),n(Rd,t.neck,i.neckG,"wear-neck",4,E_),e}var{SS:so,clamp:Ch,puffField:Ia,fleeceField:Pd}=Zn,ss=.056,fr={torso:.016,mane:.0215,tail:.02},yn={head:1,earL:2,earR:3,band:4,mane:5,torso:6,tail:7,knot:2,endA:3,endB:7},ur=.07,Rh=i=>!!i&&i.species==="dog"&&i.breedId==="pomeranian",Fd=i=>Rh(i)&&(i.ear!=="small"||i.coat!=="fluffy"||i.tail!=="plume"||i.legs!=="normal")?Object.assign({},i,{ear:"small",coat:"fluffy",tail:"plume",legs:"normal"}):i,Ah=i=>new R(i[0],i[1],i[2]),Pi=new R,ro=new R;function Ih(i,t,e,n,s,r){Pi.subVectors(t,i);let o=Pi.length()||1e-6;Pi.multiplyScalar(1/o);let a=Ch(o,Math.abs(e-n)+.012,(e+n)*.992),c=Ch((e*e+a*a-n*n)/(2*e*a),-1,1),l=Math.sqrt(1-c*c);return ro.copy(s).addScaledVector(Pi,-s.dot(Pi)),ro.lengthSq()<1e-8&&ro.set(0,0,1).addScaledVector(Pi,-Pi.z),ro.normalize(),r.copy(i).addScaledVector(Pi,e*c).addScaledVector(ro,e*l),t.copy(i).addScaledVector(Pi,a),r}function Eh(i,t,e){let n=t[0]-i[0],s=t[1]-i[1],r=t[2]-i[2],o=Math.hypot(n,r),a=Math.sqrt(Math.max(0,e*e-s*s));if(o<=a)return t;let c=a/(o||1);return[i[0]+n*c,t[1],i[2]+r*c]}function Ph(i){let t=i.species==="cat",e=i.legs==="short",n=i.coat,s=n==="smooth"?"none":i.ear==="small"&&n!=="curly"?"big":"mid",r=e?-.03:ur,o=t?[.41,.335,.35]:[.4,.34,.355],a=[0,.835+r,.31],c=t?.92:1,l=t?.92:1,u=(t?.95:1)*(e?1.1:1),f=t?.9:1,d=t?.92:1,h=[.285*c,.245*l,.385*u],p=h[2]-.385,x=-2*p,g=[0,.385+r,-.05-p],m=new R(0,.33+r,.19),v=new R(0,.4+r,-.03-p),w=[.115*c,.15,.145],y=[0,.405+r,.09],C=[s==="big"?.4*c:h[0]+(s==="mid"?.05:.012),.24*l,.25],T=e?[.135,.113,.142,.12]:[.19,.16,.2,.17],b=e?.71:1,S=[0,1,2,3].map(X=>{let B=X%2?-1:1,V=X>=2,z=V?{j0:[B*.15*c,.33+r,-.24+x],foot:[B*.14*c,ss,-.25+x],a:T[2],b:T[3],r:[.1*f,.072*f,.054*f],pole:[0,0,-1],pawR:[.074*d,.047*d,.086*d]}:{j0:[B*.125*c,.33+r,.19],foot:[B*.12*c,ss,.205],a:T[0],b:T[1],r:[.088*f,.068*f,.054*f],pole:[0,0,1],pawR:[.078*d,.048*d,.09*d]},Y=new R,st=Ah(z.foot);return Ih(Ah(z.j0),st,z.a,z.b,Ah(z.pole),Y),z.j1=Y.toArray(),z.j2=st.toArray(),z.paw=[z.j2[0],z.pawR[1],z.j2[2]+.03],z.s=B,z.hind=V,z.hn=V?[B*.18*c,.3+r,-.215+x]:null,z}),_=(X,B,V)=>{let z=ri(X-g[0],B-g[1],V-g[2],h[0],h[1],h[2]);if(V>-.2&&(z=xn(z,ri(X-y[0],B-y[1],V-y[2],C[0],C[1],C[2]),.07)),V<.05)for(let Y of S)Y.hn&&(z=xn(z,ri(X-Y.hn[0],B-Y.hn[1],V-Y.hn[2],w[0],w[1],w[2]),.06));return z},M=(X,B,V,z,Y)=>(Y[0]=xh(B,V,z,X.j0,X.j1,X.r[0],X.r[1]),Y[1]=xh(B,V,z,X.j1,X.j2,X.r[1],X.r[2]),Y[2]=ri(B-X.paw[0],V-X.paw[1],z-X.paw[2],X.pawR[0],X.pawR[1],X.pawR[2]),Y),A=[0,0,0],P=.52+r,D=(X,B,V,z)=>V>P||B>0!=X.s>0&&Math.abs(B)>.12||Math.abs(z-X.j0[2])>.34?1:(M(X,B,V,z,A),xn(xn(A[0],A[1],.02),A[2],.03)),U=(X,B,V)=>{let z=_(X,B,V);for(let Y of S)z=xn(z,D(Y,X,B,V),.05);return z},G=n==="fluffy"?Ia(44,.4):n==="long"?Ia(30,1.1):null,F=n==="fluffy"?.062:.046,O=n==="curly"?Pd(!1):null,k=(X,B,V)=>{let z=_(X,B,V),Y=1,st=z;for(let _e of S){let be=D(_e,X,B,V);be<Y&&(Y=be),st=xn(st,be,.05)}if(!G&&!O||st>.09||st<-.09)return st;let ut=so(Y-z,-.01,.05);if(ut<=0)return st;let Mt=(X-g[0])/h[0],Et=(B-g[1])/h[1],Ht=(V-g[2])/h[2],te=Math.sqrt(Mt*Mt+Et*Et+Ht*Ht)||1;if(O)return st-.3*ut*(O(Mt/te,Et/te,Ht/te).r-1);let Re=F*ut*(1-.55*so(-Et/te,.3,.8));return st-Re*(G(Mt/te,Et/te,Ht/te)-.8)},j=O?(X,B,V)=>{let z=(X-g[0])/h[0],Y=(B-g[1])/h[1],st=(V-g[2])/h[2],ut=Math.sqrt(z*z+Y*Y+st*st)||1;return O(z/ut,Y/ut,st/ut).v}:null,J=s==="big"?{c:[0,.56+r,.24],a:.325,b:.285,tau:.27}:s==="mid"?{c:[0,.56+r,.24],a:.279,b:.25,tau:.27}:{c:[0,.635+r,.175],a:.24,b:.2,tau:.478},it=X=>{let B={c:X.c,a:X.a,b:X.b,hb:.048,U:[0,Math.cos(X.tau),Math.sin(X.tau)],F:[0,-Math.sin(X.tau),Math.cos(X.tau)]};return{RING:B,RU:new R(...B.U),ringPt:(V,z=new R)=>{let Y=B.b*Math.cos(V);return z.set(B.a*Math.sin(V),B.c[1]+Y*B.F[1],B.c[2]+Y*B.F[2])},ringOut:(V,z=new R)=>{let Y=B.b*Math.sin(V),st=B.a*Math.cos(V),ut=Math.hypot(Y,st);return z.set(Y/ut,st/ut*B.F[1],st/ut*B.F[2])},ringTan:(V,z=new R)=>{let Y=B.a*Math.cos(V),st=-B.b*Math.sin(V),ut=Math.hypot(Y,st);return z.set(Y/ut,st/ut*B.F[1],st/ut*B.F[2])}}},xt=it(J),{RING:pt,ringPt:q,ringOut:ht,ringTan:bt,RU:mt}=xt,Ut=s!=="none"?xt:it(t?{c:[0,.54+r,.15],a:.24,b:.24,tau:.45}:{c:[0,.55+r,.16],a:.25,b:.24,tau:.5}),It=s==="big"?{rx:.318,rz:.295,cz:.155,cy:.435,dy:.115,d2:.035,bk:.03,tr:.097,t2:.004,st:1.3,sb:.65,amp:.085}:s==="mid"?{rx:.272,rz:.262,cz:.16,cy:.45,dy:.1,d2:.03,bk:.03,tr:.08,t2:.003,st:1.3,sb:.5,amp:.065}:null,Xt={kf:1.8,ks:2.4,kb:1.9,lf:.26,ls:.26,lb:.65,inq:.92,thin:.06},se=(X,B,V)=>((X-a[0])/o[0])**2+((B-a[1])/o[1])**2+((V-a[2])/o[2])**2,lt=[0,pt.c[1]+pt.U[1]*.07,pt.c[2]+pt.U[2]*.07],St=[];if(It)for(let X=0,B=32;X<B;X++){let V=X/B*Math.PI*2,z=so(-Math.cos(V),.15,.95),Y=Math.max(0,Math.cos(V))**2,st=Math.max(0,-Math.cos(V))**2,ut=Math.sin(V)**2,Mt=Xt.lf*Y+Xt.ls*ut+Xt.lb*st,Et=Math.hypot(It.rx*Math.sin(V),It.rz*Math.cos(V)),Ht=It.rx*Math.sin(V),te=It.cy+r-It.dy*Math.cos(V)+It.d2*Math.cos(2*V)-It.bk*z,Re=It.cz+It.rz*Math.cos(V),_e=It.tr-It.t2*Math.cos(2*V),be=1+(Xt.kf-1)*Y+(Xt.ks-1)*ut+(Xt.kb-1)*st,Oe=Mt*It.rx*Math.sin(V)/Et,oe=Mt*It.rz*Math.cos(V)/Et,ct=_e*be,Dt=ct*ct/(ct+.06),Qt=Ht-Oe*Dt,re=te+ct,Me=Re-oe*Dt;if(se(Qt,re,Me)>Xt.inq){let Lt=0,jt=1;for(let Z=0;Z<24;Z++){let et=(Lt+jt)/2;se(Qt+(lt[0]-Qt)*et,re+(lt[1]-re)*et,Me+(lt[2]-Me)*et)>Xt.inq?Lt=et:jt=et}let me=Qt+(lt[0]-Qt)*jt,Kt=re+(lt[1]-re)*jt,I=Me+(lt[2]-Me)*jt;Kt-te>_e*.8&&(ct=Kt-te,be=ct/_e,Dt=ct*ct/(ct+.06),Oe=(Ht-me)/Dt,oe=(Re-I)/Dt)}St.push([Ht,te,Re,_e,It.st+It.sb*z,be,Oe,oe])}function N(X,B,V,z){let Y=St.length,st=Math.round(Math.atan2(X/It.rx,(V-It.cz)/It.rz)/(Math.PI*2)*Y),ut=1e9;for(let Mt=st-3;Mt<st+3;Mt++){let Et=St[(Mt%Y+Y)%Y],Ht=St[((Mt+1)%Y+Y)%Y],te=Ht[0]-Et[0],Re=Ht[1]-Et[1],_e=Ht[2]-Et[2],be=X-Et[0],Oe=B-Et[1],oe=V-Et[2],ct=Ch((be*te+Oe*Re+oe*_e)/(te*te+Re*Re+_e*_e),0,1),Dt=Oe-Re*ct;Dt<0&&(Dt/=Et[4]+(Ht[4]-Et[4])*ct);let Qt=be-te*ct,re=oe-_e*ct;if(z&&Dt>0){let Lt=Dt*Dt/(Dt+.06);Qt+=(Et[6]+(Ht[6]-Et[6])*ct)*Lt,re+=(Et[7]+(Ht[7]-Et[7])*ct)*Lt,Dt/=Et[5]+(Ht[5]-Et[5])*ct}let Me=Math.sqrt(Qt*Qt+Dt*Dt+re*re)-(Et[3]+(Ht[3]-Et[3])*ct);Me<ut&&(ut=Me)}return ut}let zt=.03,dt=.1;function Rt(X,B,V,z){let Y=B-pt.c[1],st=V-pt.c[2],ut=Y*pt.U[1]+st*pt.U[2],Mt=Y*pt.F[1]+st*pt.F[2],Et=pt.a-.037-(z||0),Ht=pt.b-.037-(z||0),te=X/Et,Re=Mt/Ht,_e=Math.sqrt(te*te+Re*Re),be=Math.sqrt(te*te/(Et*Et)+Re*Re/(Ht*Ht))||1e-6,Oe=_e*(_e-1)/be,oe=Math.abs(ut+zt)-dt,ct=Math.max(Oe,0),Dt=Math.max(oe,0);return Math.min(Math.max(Oe,oe),0)+Math.sqrt(ct*ct+Dt*Dt)-.02}let wt=It?(X,B,V)=>xn(N(X,B,V),Rt(X,B,V),.05):Rt,qt=It?Ia(n==="long"?34:46,.9):null,Pt=It&&n==="curly"?Pd(!1):null,L=(X,B,V)=>{let z=B-pt.c[1],Y=V-pt.c[2],st=z*pt.U[1]+Y*pt.U[2],ut=z*pt.F[1]+Y*pt.F[2],Mt=Math.atan2(X/pt.a,ut/pt.b),Et=X-pt.a*Math.sin(Mt),Ht=ut-pt.b*Math.cos(Mt);return Math.sqrt(Et*Et+st*st+Ht*Ht)},E=(X,B,V,z)=>{let Y=X/.45,st=(B-.45-r)/.3,ut=(V-.15)/.4,Mt=Math.sqrt(Y*Y+st*st+ut*ut)||1;return z[0]=Y/Mt,z[1]=st/Mt,z[2]=ut/Mt,z},$=[0,0,0],rt=It?(X,B,V)=>{let z=wt(X,B,V);if(z>.09||z<-.09)return z;let Y=so(L(X,B,V),.06,.125);return Y<=0?z:(E(X,B,V,$),Pt?z-.3*Y*(Pt($[0],$[1],$[2]).r-1):z-It.amp*Y*(qt($[0],$[1],$[2])-.8))}:Rt,Q=It?(X,B,V)=>xn(N(X,B,V,!0),Rt(X,B,V,Xt.thin),.05):null,W=It?(X,B,V)=>{let z=N(X,B,V,!0);return z<.09&&z>-.09&&(E(X,B,V,$),z-=Pt?.3*(Pt($[0],$[1],$[2]).r-1):It.amp*(qt($[0],$[1],$[2])-.8)),xn(z,Rt(X,B,V,Xt.thin),.05)}:null,nt=Pt?(X,B,V)=>(E(X,B,V,$),Pt($[0],$[1],$[2]).v):null,ot=It?wt:(X,B,V)=>xn(Rt(X,B,V),_(X,B,V),.03),ft=[0,.47+ur,-.4],vt=[0,.47+r,-.4+x],at=(X,B,V)=>(B-=ur,xn(xn(ri(X,B-.52,V+.42,.085,.1,.085),ri(X,B-.64,V+.4,.165,.16,.16),.08),ri(X,B-.72,V+.3,.15,.13,.15),.08)),yt=Ia(24,5.2),gt=(X,B,V)=>{let z=at(X,B,V);if(z>.08||z<-.08)return z;let Y=X/.2,st=(B-ur-.64)/.22,ut=(V+.37)/.22,Mt=Math.sqrt(Y*Y+st*st+ut*ut)||1;return z-.07*so(B-ur,.5,.58)*(yt(Y/Mt,st/Mt,ut/Mt)-.8)},Ft=.13+r+(.245-h[1]),_t=(X,B)=>X+(B-X)*b,Ot=(T[0]+T[1])*.992,Zt=(T[2]+T[3])*.992,$t=S.map(X=>{let B=[X.j0[0],X.j0[1]-Ft,X.j0[2]];return X.hind?Eh(B,[X.s*(.15*c+.11*b),.045,_t(-.24,.07)+x],Zt):Eh(B,[X.s*.12*c,.045,_t(.19,.5)],Ot)});return{cat:t,short:e,coat:n,ruff:s,UP:r,HR:o,HEAD:a,BC:g,BR:h,back:p,zb:x,kx:c,kleg:b,S0:m,MID:v,HN_R:w,SH:y,SH_R:C,LEGS:S,RING:pt,RU:mt,WEAR:Ut,COL:It,TAIL_PIVOT:vt,TAIL_PIVOT0:ft,UP0:ur,coreD:_,legParts:M,legD:D,torsoSmooth:U,torsoPuff:k,coatV:j,ringPt:q,ringOut:ht,ringTan:bt,collarD:N,plugD:Rt,maneSmooth:wt,manePuff:rt,maneSmoothBare:Q,manePuffBare:W,maneV:nt,drapeD:ot,tailSmooth:at,tailPuff:gt,lieDrop:Ft,LIE_FOOT:$t,lenF:Ot,lenH:Zt,reach:Eh,fit:a[1]-r+.34+.1,BEG_PAW:s==="big"?[.105*c,_t(.33,.22),_t(.19,.47)]:[.1*c,_t(.33,.13),_t(.19,.29)],BEG_POLE:s==="big"?[.55,-.5,.65]:[.3,.25,1],STRIDE:.33*b,FAR:.14*b,LEAD:.11*b,FMAX:e?4.4:3.6,LIFT:e?.8:1,bowDrop:Math.min(.17,g[1]-h[1]-.04+1e-9),scrBig:e?.7:.5,scrAt:[pt.a+.175,pt.c[1]-.13,pt.c[2]-.16],groomNod:e?.55:.3,groomDip:e?.08:.03,RC:new R(...pt.c),HEAD_RC:new R(a[0]-pt.c[0],a[1]-pt.c[1],a[2]-pt.c[2])}}var{SS:Qe,mixHex:Fh,lumHex:Pa,ball:Dh,puffField:Dd,fleeceField:Ld,ell:Fi,seg:R_,stroke:Fa,arc:Da,faceNormals:Lh}=Zn,Ud=new R(0,0,1);function I_(i,t,e,n,s,r,o,a){let c=new En(i),l=[],u=[],f=[],d=new Tt,h=new R,p=new R,x=new R,g=new R;for(let C=0;C<=t;C++){let T=C/t;c.getPointAt(T,g),c.getTangentAt(T,h),p.copy(n).addScaledVector(h,-n.dot(h)).normalize(),x.crossVectors(h,p).normalize();let b=s(T),S=r(T);for(let _=0;_<e;_++){let M=_/e*Math.PI*2,A=o?o(T,M):1,P=Math.cos(M)*b*A,D=Math.sin(M)*S*A;if(l.push(g.x+x.x*P+p.x*D,g.y+x.y*P+p.y*D,g.z+x.z*P+p.z*D),a(T,M,d),u.push(d.r,d.g,d.b),C){let U=(C-1)*e+_,G=(C-1)*e+(_+1)%e,F=U+e,O=G+e;f.push(U,G,F,F,G,O)}}}let m=new Ee;m.setAttribute("position",new ee(l,3)),m.setAttribute("color",new ee(u,3)),m.setIndex(f),m.computeVertexNormals();let v=m.attributes.position,w=m.attributes.normal,y=Math.floor(t/2)*e+Math.floor(e/4);if(c.getPointAt(.5,g),(v.getX(y)-g.x)*w.getX(y)+(v.getY(y)-g.y)*w.getY(y)+(v.getZ(y)-g.z)*w.getZ(y)<0){let C=m.index.array;for(let b=0;b<C.length;b+=3){let S=C[b+1];C[b+1]=C[b+2],C[b+2]=S}let T=w.array;for(let b=0;b<T.length;b++)T[b]=-T[b]}return m}function Nd(i){let{kit:t,root:e,L:n,Z:s,col:r,hex:o,M:a}=i,c=n.colors,l=n.marks||{},u=s.cat,f=s.HR,d=t.seg,h=n.coat,p=h==="fluffy",x=h==="long",g=h==="curly",m=h!=="smooth",v=l.patchL&&c.ear===c.main?l.patchL:c.ear,w=l.patchR&&c.ear===c.main?l.patchR:c.ear,y=Q=>u?Fh(Q,"#F4AEBB",.7):Fh(Q,"#F3C2C9",.55),C=n.face==="mask"?c.face:l.patchL||c.main,T=Pa(C)<.12,b=Pa(l.mask||o.muzzle)<.12?"#F4E6EA":"#3A2A33",S=t.group(e,s.HEAD[0],s.HEAD[1],s.HEAD[2],"head");S.userData.pid=yn.head;let _=t.group(S,0,0,0,"mouth-w"),M=t.group(S,0,0,0,"mouth-o"),A=t.group(S,0,0,0,"blush");M.visible=A.visible=!1;let P=u?.4:.383,D=u?.06:.04,U=(u?{short:109,medium:111,long:113}:{short:112,medium:116,long:119})[n.muzzle]||(u?111:112),G=(100-(U+2))/51,F=u?.6:.58,O=a.spots?[[100,64,4],[140,60,5],[124,72,3.5],[70,94,4],[170,90,4.5]].map(([Q,W,nt])=>[(Q-120)/60,(100-W)/51,nt/55]):[],k=u?(100-(U-4))/51:(100-(U+2))/51,j=u?[.63,.63]:[.52,.51],J=(Q,W,nt,ot)=>{let ft=Q,vt=W,at=Qe(nt,-.3,.12);ot.copy(r.main),a.patchL&&ot.lerp(a.patchL,Fi(ft,vt,-.5,.27,.64,.74,.22)),a.patchR&&ot.lerp(a.patchR,Fi(ft,vt,.5,.27,.64,.74,.22));let yt=0;if(n.face==="lower")yt=Math.max(Fi(ft,vt,0,-.59,u?.83:.8,.59,.09),Qe(-vt,.78,.92));else if(n.face==="mask"){yt=Math.max(Fi(ft,vt,0,-.39,.97,.67),Fi(ft,vt,-.38,.04,.27,.25),Fi(ft,vt,.38,.04,.27,.25),Qe(-vt,.75,.9));let gt=.133-.07*(1.06-vt)/.9;vt>.12&&(yt*=Qe(Math.abs(ft),gt-.03,gt+.03))}else if(n.face==="hachiware"){let gt=Math.max(-.25,.71-2.6*Math.abs(ft));yt=1-Qe(vt-gt,-.05,.05)}else if(n.face==="blaze"){let gt=vt>.39?.085:.085+(.39-vt)*.62;yt=(1-Qe(Math.abs(ft)-gt,-.03,.03))*(1-Qe(vt,1,1.1)),yt=Math.max(yt,Qe(-vt,.8,.95))}if(yt>0&&ot.lerp(r.face,yt*at),a.stripes){let gt=0;for(let[Ft,_t]of[[-.133,.63],[0,.67],[.133,.63]]){let Ot=Ft*(.75+.25*Qe(vt,.63,.86));gt=Math.max(gt,1-Qe(vt>=_t?Math.abs(ft-Ot):Math.hypot(ft-Ft*.75,vt-_t),.03,.05))}for(let Ft of[[-1,-.04,-.77,-.1],[-.97,-.24,-.77,-.24],[1,-.04,.77,-.1],[.97,-.24,.77,-.24]])gt=Math.max(gt,1-Qe(R_(ft,vt,...Ft),.03,.05));nt<0&&Math.abs(ft)<.42&&(gt=Math.max(gt,(1-Qe(Math.abs(vt+.667+.088*(1-(ft/.367)**2)),.03,.05))*(1-Qe(Math.abs(ft),.34,.4))*(1-Qe(nt,-.4,-.05)))),ot.lerp(a.stripes,gt)}if(a.spots){let gt=0;for(let[Ft,_t,Ot]of O)gt=Math.max(gt,Fi(ft,vt,Ft,_t,Ot,Ot*1.15,.3));ot.lerp(a.spots,gt)}a.brows&&ot.lerp(a.brows,Math.max(Fi(ft,vt,-P,.35,.092,.078,.3),Fi(ft,vt,P,.35,.092,.078,.3))*at),a.mask&&ot.lerp(a.mask,.92*(1-Qe((ft/j[0])**2+((vt-k)/j[1])**2,.25,1.05))*at)},it=p||x?Dd(56,2.1):null,xt=g?Ld(!1):null,pt=(Q,W)=>Qe(W,.2,.6)*(1-Qe(Q,.4,.75)),q=xt?(Q,W,nt)=>1+(xt(Q,W,nt).r-1)*(1-pt(W,nt))*1.1:it?(Q,W,nt)=>1+.2*(it(Q,W,nt)-.8)*(1-pt(W,nt)):null,ht=Dh(d(88),d(64),q,(Q,W,nt,ot)=>{J(Q,W,nt,ot),xt&&ot.multiplyScalar(1-(1-xt(Q,W,nt).v)*(1-pt(W,nt)))});t.add(S,ht,t.paint,0,0,0,f[0],f[1],f[2]).name="skull";let bt=(Q,W,nt,ot=0)=>{let ft=new R(Q,W,nt??Math.sqrt(Math.max(0,1-Q*Q-W*W))).normalize(),vt=new R(ft.x*f[0],ft.y*f[1],ft.z*f[2]),at=new R(vt.x/f[0]**2,vt.y/f[1]**2,vt.z/f[2]**2).normalize();return{p:vt.addScaledVector(at,-ot),n:at}},mt=[],Ut=u?[.068,.076,.03]:[.06,.07,.03],It=Pa(c.eye)>.06,Xt=t.plain(T?"#FFF2EA":"#2E2430");for(let Q of[-1,1]){let{p:W,n:nt}=bt(Q*P,D,null,.012),ot=t.group(S,W.x,W.y,W.z);ot.quaternion.setFromUnitVectors(Ud,nt.clone().add(new R(0,0,.7)).normalize());let ft=t.group(ot,0,0,0,"eye-open"),vt=t.group(ot,0,0,.012,"eye-happy"),at=t.group(ot,0,0,.012,"eye-closed");T&&t.oval(ft,t.plain(Fh(C,"#ffffff",.42)),0,0,-.004,Ut[0]*1.24,Ut[1]*1.22,Ut[2]*.7),t.oval(ft,t.plain(c.eye),0,0,0,...Ut),It&&t.oval(ft,t.plain("#1E1620"),0,-.002,Ut[2]*.72,u?.024:.029,u?.056:.04,.012),t.dot(ft,t.flat("#ffffff"),.022,.028,Ut[2]*.92,.021,.021,.01),t.dot(ft,t.flat("#ffffff",.85),-.022,-.03,Ut[2]*.85,.01,.01,.006),Da(t,vt,[[-.06,-.013,0],[-.032,.012,.006],[0,.021,.008],[.032,.012,.006],[.06,-.013,0]],.0125,Xt),Da(t,at,[[-.06,.002,0],[-.03,-.0175,.006],[0,-.0233,.008],[.03,-.0175,.006],[.06,.002,0]],.0115,Xt),vt.visible=at.visible=!1,ot.userData.parts={open:ft,happy:vt,closed:at},mt.push(ot)}let se,lt,St=1;if(u){let Q=-f[1]*(U-100+6)/51,W=Math.sqrt(1-(Q/f[1])**2)*f[2]-.035;for(let yt of[-1,1])Lh(t.oval(S,t.std(o.muzzle),yt*.052,Q,W,.068,.055,.06),f,.85);Lh(t.oval(S,t.std(o.muzzle),0,Q-.04,W-.01,.05,.035,.045),f,.85);let nt=-f[1]*(U-100)/51,ot=Math.sqrt(1-(nt/f[1])**2)*f[2]+.022,ft=t.add(S,new pi(.034,.036,3),t.plain(c.nose),0,nt+.004,ot);ft.rotation.set(-Math.PI/2+.25,0,Math.PI),ft.scale.set(1,1,.55);let vt=t.plain(b);Fa(t,S,[[0,nt-.014,ot-.002],[0,nt-.03,ot+.004]],.006,vt);for(let yt of[-1,1])Da(t,_,[[0,nt-.03,ot+.004],[yt*.02,nt-.045,ot+.006],[yt*.045,nt-.033,ot+.002]],.006,vt);t.oval(M,t.plain("#7A2F43"),0,nt-.05,ot-.012,.044,.026,.02),t.oval(M,t.plain("#F38BA0"),0,nt-.064,ot-.004,.024,.017,.014);let at=Pa(c.main)<.2?t.flat("#ffffff",.65):t.flat("#3C2837",.45);for(let yt of[-1,1])for(let gt of[-1,0,1])Fa(t,S,[[yt*.07,Q+gt*.012,W+.04],[yt*.2,Q+gt*.03+.006,W+.005],[yt*.3,Q+gt*.05,W-.05]],.0035,at);se=t.oval(S,t.plain("#F38BA0"),0,Q-.055,W+.03,.026,.014,.03),lt=[0,nt-.04,ot+.01],St=.6}else{let Q={short:.085,medium:.095,long:.145}[n.muzzle]??.085,W={short:[.17,.115,.135],medium:[.18,.125,.16],long:[.185,.13,.21]}[n.muzzle]||[.17,.115,.135],nt=-f[1]*({short:.4,medium:.43,long:.46}[n.muzzle]??.4),ot=Math.sqrt(1-(nt/f[1])**2)*f[2]+Q-W[2],ft=Dh(d(32),d(24),null,(Ft,_t,Ot,Zt)=>{Zt.copy(r.muzzle),a.mask&&Zt.lerp(a.mask,.9*Qe(Ot,-.4,.35))});Lh(t.add(S,ft,t.paint,0,nt,ot,...W),f,.85).name="muzzle";let vt=(Ft,_t,Ot)=>[Ft*W[0],nt+_t*W[1],ot+Math.sqrt(Math.max(0,1-Ft*Ft-_t*_t))*W[2]+Ot],at=vt(0,.5,-.01),yt=n.muzzle==="short"?.9:1;t.add(S,Dh(d(24),d(16),(Ft,_t)=>1+.13*Math.sin(3*Math.atan2(_t,Ft))*(Ft*Ft+_t*_t)),t.plain(c.nose),at[0],at[1]+.003,at[2],.0585*yt,.0445*yt,.042*yt),t.dot(S,t.flat("#ffffff",.6),-.018*yt,at[1]+.017,at[2]+.031,.014,.008,.005);let gt=t.plain(b);Fa(t,S,[vt(0,.18,.002),vt(0,-.08,.002)],.007,gt);for(let Ft of[-1,1])Da(t,_,[vt(0,-.08,.002),vt(Ft*.2,-.24,.002),vt(Ft*.42,-.06,.002)],.007,gt);{let Ft=[],_t=[];for(let X=0;X<=5;X++)for(let B=0;B<=12;B++){let V=B/12*2-1,z=-.06-.116*(1-V*V),Y=-.06-.52*(1-V*V);if(Ft.push(...vt(.39*V,z+(Y-z)*X/5,.005)),X&&B){let st=X*13+B,ut=st-1,Mt=st-13,Et=Mt-1;_t.push(Et,ut,Mt,Mt,ut,st)}}let $t=new Ee;$t.setAttribute("position",new ee(Ft,3)),$t.setIndex(_t),$t.computeVertexNormals(),t.add(M,$t,t.plain("#7A2F43"));let H=vt(0,-.6,0);t.oval(M,t.plain("#F38BA0"),H[0],H[1],H[2],.037,.028,.014)}se=t.oval(S,t.plain("#F38BA0"),0,nt-W[1]*.72,ot+W[2]*.62,.042,.022,.05),lt=n.muzzle==="short"||!n.muzzle?[0,-.14,.42]:[0,nt-.08*W[1]+.005,ot+W[2]+.01]}se.rotation.x=.45,se.visible=!1;for(let Q of[-1,1]){let W=bt(Q*F,G,null,-.003),nt=new Ae().setFromUnitVectors(Ud,W.n);t.dot(S,t.flat("#FF9DB2",.45),W.p.x,W.p.y,W.p.z,.0567,.0333,.005).quaternion.copy(nt),t.dot(A,t.flat("#FF8FA8",.42),W.p.x+W.n.x*.002,W.p.y+W.n.y*.002,W.p.z+W.n.z*.002,.058,.036,.005).quaternion.copy(nt)}let N=t.group(S,0,0,0,"brow-sad");N.visible=!1;for(let Q of[-1,1]){let W=[0,.5,1].map(nt=>bt(Q*(P+.134-.234*nt),D+.254+.098*nt,null,-.004).p.toArray());Fa(t,N,W,.0095,Xt)}let zt=[],dt=0,Rt=g?Ld(!0):null,wt=p||x?Dd(16,3.3):null,qt=[[1,0],[.94,.2],[.74,.45],[.46,.72],[.16,.94],[.01,1]],Pt=u||n.ear==="small"?qt:[[.67,0],[.97,.17],[1,.32],[.85,.52],[.54,.78],[.15,.96],[.005,1]],L=Q=>{for(let W=1;W<Pt.length;W++)if(Q<=Pt[W][1]){let nt=Pt[W-1],ot=Pt[W];return nt[0]+(ot[0]-nt[0])*(Q-nt[1])/(ot[1]-nt[1])}return 0},E=(Q,W,nt)=>{let vt=[],at=[];for(let gt=0;gt<=10;gt++){let Ft=gt/10,_t=.16+.64*Ft,Ot=L(_t)*Q,Zt=.66*(1-Math.pow(Ft,2.2))*Ot;for(let $t=0;$t<=8;$t++){let H=($t/8*2-1)*Zt;if(vt.push(H,_t*W,Math.sqrt(Math.max(0,Ot*Ot-H*H))*nt+.004),gt&&$t){let X=gt*9+$t,B=X-1,V=X-9,z=V-1;at.push(z,V,B,B,V,X)}}}let yt=new Ee;return yt.setAttribute("position",new ee(vt,3)),yt.setIndex(at),yt.computeVertexNormals(),yt},$=(Q,W,nt,ot,ft=.55,vt="patch")=>{let at=Pt[0][0],yt=[[at*.92,-.6],[at*1.02,-.28],...Pt],gt=t.add(Q,new di(yt.map(([Ft,_t])=>new Ct(Ft*W,_t*nt)),22),t.std(ot),0,0,0);gt.scale.z=ft,vt==="oval"?t.oval(Q,t.plain(y(ot)),0,nt*.4,W*ft*.52,W*.5,nt*.32,W*.1):vt==="patch"&&t.add(Q,E(W,nt,ft),t.plain(y(ot)))},rt=n.ear;for(let Q of[-1,1]){let W=Q<0?v:w,nt,ot,ft=0,vt=0,at=0,yt=!1;if(rt==="pointy"||rt==="big"||rt==="small"){let gt=u?{pointy:[.16,.37,.58,.72,.1,.28],big:[.185,.46,.6,.7,.06,.38],small:[.12,m?.19:.23,.55,.76,.12,.27]}[rt]:{pointy:[.155,.36,.56,.74,.06,.33],big:[.19,.455,.6,.7,.02,.41],small:[.102,.19,.52,.79,.1,.3]}[rt];nt=bt(Q*gt[2],gt[3],gt[4],rt==="small"&&m?0:.045),ot=t.group(S,nt.p.x,nt.p.y,nt.p.z),at=-Q*gt[5],vt=Q*.28,$(ot,gt[0],gt[1],W,rt==="small"&&!u?.68:.55,rt==="small"&&!u?"oval":"patch"),dt=Math.max(dt,nt.p.y+gt[1]*Math.cos(gt[5]))}else if(rt==="semi"){nt=bt(Q*.6,.72,.04,.04),ot=t.group(S,nt.p.x,nt.p.y,nt.p.z),at=-Q*.3,vt=Q*.2,$(ot,.13,.16,W,.55,null);let gt=t.group(ot,0,.13,.01);gt.rotation.x=2.05,t.oval(gt,t.std(W),0,.06,.012,.105,.075,.028)}else if(rt==="fold")nt=bt(Q*.45,.84,.25,.01),ot=t.group(S,nt.p.x,nt.p.y,nt.p.z),ft=1.2,at=-Q*.25,t.oval(ot,t.std(W),0,.035,0,.1,.065,.035);else{let gt=rt==="long",Ft=gt&&m,_t=bt(Q*.8,.58,-.03,-.012).p,Ot=[bt(Q*.5,.86,-.05,.012).p,_t.clone(),bt(Q,.12,0,-.03).p,new R(Q*(f[0]+.042),gt?-.2:-.13,.002),new R(Q*(f[0]+(gt?.036:.022)),gt?-.4:-.255,.008)];gt&&Ot.push(new R(Q*(f[0]+.016),-.475,.014)),ot=t.group(S,_t.x,_t.y,_t.z),yt=!0;for(let Y of Ot)Y.sub(_t);let Zt=gt?Ft?.15:.125:.118,$t=gt?Ft?.058:.04:.034,H=Y=>Math.pow(Qe(Y,0,.34),.7)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Y-.7)/.3),2.2))),X=(Y,st)=>[Math.cos(st)*.8,1-2*Y,Math.sin(st)*.8],B=Rt?(Y,st)=>{let ut=X(Y,st),Mt=Math.hypot(ut[0],ut[1],ut[2]);return 1+1.6*(Rt(ut[0]/Mt,ut[1]/Mt,ut[2]/Mt).r-1)*Qe(Y,.1,.3)}:wt&&gt?(Y,st)=>{let ut=X(Y,st),Mt=Math.hypot(ut[0],ut[1],ut[2]);return 1+.5*(wt(ut[0]/Mt,ut[1]/Mt,ut[2]/Mt)-.8)*Qe(Y,.1,.3)}:null,V=new Tt(W),z=I_(Ot,d(30),d(16),new R(Q,.12,0).normalize(),Y=>.012+Zt*H(Y),Y=>.01+$t*H(Y),B,Rt?(Y,st,ut)=>{let Mt=X(Y,st),Et=Math.hypot(Mt[0],Mt[1],Mt[2]);ut.copy(V).multiplyScalar(Rt(Mt[0]/Et,Mt[1]/Et,Mt[2]/Et).v)}:(Y,st,ut)=>ut.copy(V));t.add(ot,z,t.paint)}ot.rotation.set(ft,vt,at),ot.userData.pid=Q<0?yn.earL:yn.earR,zt.push({g:ot,rx:ft,ry:vt,rz:at,floppy:yt})}return{head:S,eyes:mt,ears:zt,tongue:se,mouthW:_,mouthO:M,blush:A,brow:N,mouthAt:lt,lickK:St,onHead:bt,earTop:dt}}var{SS:Rs,clamp:P_,ball:Bd,puffField:F_,fleeceField:D_,tube:zd,pidAttr:L_}=Zn,La=new R(1,0,0),U_=new R(0,1,0),N_=(i,t,e)=>i+(t-i)*e;function Ba(i,t){return new En(i.map(n=>new R(n[0],n[1],n[2]))).getSpacedPoints(t-1)}function Vd(i){let{kit:t,root:e,pelvisG:n,L:s,Z:r,col:o,M:a,sdfMesh:c}=i,l=t.seg,u=s.colors,f=s.coat,d=r.cat,h=t.group(n,...r.TAIL_PIVOT,"tail");h.userData.pid=yn.tail,h.rotation.order="YXZ";let p=u.tailTip?new Tt(u.tailTip):null,x=s.tail,g=f==="fluffy"||f==="long",m={tailG:h,kind:x,dyn:null,kit:t,root:e,pelvisG:n,Z:r,cat:d,hz:x==="plume"?1:x==="curl"?1.1:x==="stub"?1.4:x==="straight"?1:.5,amp:x==="straight"?.5:.28},v=y=>a.stripes?1-Rs(Math.abs(y/.15%1-.5),.16,.24):0,w=(y,C)=>(T,b,S)=>{S.copy(o.tail),C&&a.stripes&&S.lerp(a.stripes,v(T)*(1-Rs(T,.86,.9))*Rs(T,.08,.12)),p&&S.lerp(p,Rs(T,y,y+.08))};if(x==="plume")if(f==="curly"){t.add(h,zd([[0,-.03,.03],[0,.08,-.03],[0,.17,-.05]],10,8,()=>.036,w(2,!1)),t.paint);let y=D_(!1),C=p||o.tail;t.add(h,Bd(l(32),l(24),(T,b,S)=>y(T,b,S).r,(T,b,S,_)=>_.copy(C).multiplyScalar(y(T,b,S).v)),t.paint,0,.25,-.05,.118,.118,.118),m.pom=!0}else{let y=c(r.tailPuff,r.tailSmooth,[-.26,.38+r.UP0,-.64],[.26,.92+r.UP0,-.1],fr.tail,p?(C,T,b,S,_,M,A)=>A.copy(o.tail).lerp(p,Rs(T-r.UP0,.66,.76)):(C,T,b,S,_,M,A)=>A.copy(o.tail));y.translate(-r.TAIL_PIVOT0[0],-r.TAIL_PIVOT0[1],-r.TAIL_PIVOT0[2]),t.add(h,y,t.paint).name="plume"}else if(x==="curl"){let y=[[0,-.04,.05],[0,0,0],[-.08,.12,-.1],[-.065,.27,-.14],[.044,.35,-.13],[.17,.32,-.11],[.21,.22,-.11],[.16,.17,-.14],[.12,.19,-.156]],C=f==="fluffy"?1.3:f==="long"?1.2:1;t.add(h,zd(y,l(46),l(14),T=>C*(.062+.05*Math.pow(Math.sin(Math.PI*T),.55)-.06*Rs(T,.79,1)),w(.8,!1)),t.paint).name="curl"}else if(x==="stub"){let y=g?F_(12,4.4):null;t.add(h,Bd(l(20),l(16),y?(C,T,b)=>1+.2*(y(C,T,b)-.8):null,(C,T,b,S)=>S.copy(p||o.tail)),t.paint,0,.03,-.02,.075,.07,.075).name="stub"}else{let y=x==="straight",C=x==="fluffy",T=y?6:8,b=y?[[0,0,0],[0,.08,-.12],[0,.2,-.2],[0,.33,-.24]]:[[0,0,0],[0,.02,-.15],[0,.12,-.27],[0,.3,-.31],[0,.45,-.25],[0,.5,-.17]],S=y?[[0,0,0],[0,.13,-.05],[0,.27,-.07],[0,.4,-.06]]:[[0,0,0],[0,.15,-.07],[0,.32,-.09],[0,.48,-.09],[0,.62,-.06],[0,.68,.01]],_=y?[[0,0,0],[0,0,-.13],[0,-.01,-.27],[0,-.02,-.4]]:[[0,0,0],[0,0,-.17],[0,-.01,-.34],[0,-.02,-.5],[0,-.02,-.66]],M=y?[[0,0,0],[.1,.08,-.07],[.24,.055,-.05],[.36,.085,.05]]:[[0,0,0],[.14,.075,-.1],[.31,.06,0],[.4,.06,.17],[.41,.1,.33],[.37,.26,.4]],A=y?[[0,0,0],[.05,.12,-.1],[.15,.055,-.19],[.28,.055,-.2]]:[[0,0,0],[.09,.11,-.12],[.25,.055,-.15],[.39,.055,-.02],[.43,.055,.17],[.39,.07,.33]],P=y?g?.068:.052:C?.085:.044,D=y?U=>P*(1-.55*Rs(U,.3,1))*(U>.94?Math.sqrt(Math.max(.04,1-((U-.94)/.06)**2)):1):U=>P*(C?1+.25*Math.sin(Math.PI*U):1)*(U>.9?Math.sqrt(Math.max(.03,1-((U-.9)/.1)**2)):1);m.dyn={N:T,dog:y,fat:C,rows:l(y?22:40),radial:l(y?12:14),radius:D,paint:w(y?.78:.82,!y),S:Ba(b,T),U:Ba(S,T),K:Ba(_,T),Ts:M,Ls:A}}return m}function Gd(i,t,e){let n=i.dyn;if(!n)return;let{rows:s,radial:r,N:o}=n,a=(s+1)*r,c=new Float32Array(a*3),l=new Float32Array(a*3),u=new Float32Array(a*3),f=[],d=new Tt;n.rad=new Float32Array(s+1);for(let g=0;g<=s;g++){let m=g/s;n.rad[g]=n.radius(m);for(let v=0;v<r;v++)if(n.paint(m,v/r,d),d.toArray(u,(g*r+v)*3),g){let w=(g-1)*r+v,y=(g-1)*r+(v+1)%r,C=w+r,T=y+r;f.push(w,y,C,C,y,T)}}n.rad[s]=.001;let h=new Ee;h.setAttribute("position",new Pe(c,3)),h.setAttribute("normal",new Pe(l,3)),h.setAttribute("color",new Pe(u,3)),h.setIndex(f),L_(h,yn.tail);let p=i.kit.add(i.root,h,i.kit.paint);p.name="tail-tube",p.frustumCulled=!1,p.userData.pid=yn.tail,n.mesh=p,n.geo=h;let x=(g,m)=>Ba(g.map((v,w)=>w?[m.x+v[0],v[1],m.z+v[2]]:[m.x,m.y,m.z]),o);n.T=x(n.Ts,t),n.Lz=x(n.Ls,e),n.B=Array.from({length:o},()=>new R),n.C=Array.from({length:o},()=>new R),n.P=Array.from({length:s+1},()=>new R)}var Od=new R,oo=new R,Uh=new R,dr=new R,rs=new R,gi=new R,Ua=new R,Nh=new Ae,Na=new Ae,kd=new Ae,Bh=new R;function B_(i,t,e){let n=i.length,s=Math.min(n-2,Math.floor(t)),r=t-s,o=i[Math.max(0,s-1)],a=i[s],c=i[s+1],l=i[Math.min(n-1,s+2)],u=r*r,f=u*r,d=-.5*f+u-.5*r,h=1.5*f-2.5*u+1,p=-1.5*f+2*u+.5*r,x=.5*f-.5*u;return e.set(d*o.x+h*a.x+p*c.x+x*l.x,d*o.y+h*a.y+p*c.y+x*l.y,d*o.z+h*a.z+p*c.z+x*l.z)}function Hd(i,t){let e=i.tailG,n=i.kind,{thP:s,sit:r,lie:o,wAir:a,bounce:c,sad:l,bow:u,tailUp:f,tailBack:d,wave:h,calm:p,tt:x}=t,g=f*(1-r),m=p?0:.06*f*Math.sin(x*40);if(n==="plume"){e.rotation.set(s*.8+.25*o-.2*a+c*1.2-.35*l-.12*u-.32*g-1.25*d,(h*.3*(1-f)+.5*r)*(1-.6*g),(h*.3*(1-f)-(.95-.22*f)*r-.3*o)*(1-.6*g)*(1-.5*d)+m),e.scale.setScalar(1+.22*f);return}if(n==="curl"){e.rotation.set(s*.85+.2*o-.15*a+c*.9-.4*l-.1*u-.15*g-1.1*d,(h*.22*(1-f)+.45*r)*(1-.5*g),(h*.34*(1-f)-.55*r-.25*o)*(1-.5*d)+m),e.scale.setScalar(1+.1*f);return}if(n==="stub"){e.rotation.set(s*.6+c*.8-.25*l-.3*g,h*.55*(1-f),h*.25*(1-f)+m),e.scale.setScalar(1+.15*f);return}let v=i.dyn;if(!v||!v.mesh)return;let w=Math.max(d,t.roll||0),y=v.N,C=i.pelvisG,T=r,b=o*(1-w),S=w*(1-r),_=g*(1-b)*(1-S),M=Math.max(0,1-T-b-S),A=P_(T+b,0,1);Bh.set(i.Z.TAIL_PIVOT[0],i.Z.TAIL_PIVOT[1],i.Z.TAIL_PIVOT[2]);for(let J=0;J<y;J++)Od.copy(v.S[J]).lerp(v.U[J],_),oo.copy(Od).multiplyScalar(M).addScaledVector(v.K[J],S).multiplyScalar(1/Math.max(1e-6,M+S)),oo.add(Bh).applyQuaternion(C.quaternion).add(C.position),v.B[J].copy(oo).multiplyScalar(M+S).addScaledVector(v.T[J],T).addScaledVector(v.Lz[J],b).multiplyScalar(1/Math.max(1e-6,M+S+T+b));oo.copy(Bh).applyQuaternion(C.quaternion).add(C.position).sub(v.B[0]);for(let J=0;J<y;J++)v.B[J].addScaledVector(oo,1-J/(y-1)*A);let P=t.amp,D=v.dog?.55:.85,U=1-A;v.C[0].copy(v.B[0]),Nh.identity();for(let J=0;J<y-1;J++){Uh.subVectors(v.B[J+1],v.B[J]),dr.crossVectors(Uh,La);let it=dr.length();it>1e-5?dr.multiplyScalar(1/it):dr.set(0,0,0),dr.multiplyScalar(U).addScaledVector(U_,A).normalize();let xt=v.dog?J===0?1:.32:.42,pt=J/(y-2),q=P*xt*N_(1,.25+.9*pt,A)*Math.sin(t.phase-J*D)+(J===0?m*2:0);Na.setFromAxisAngle(dr,q),J===0?Na.premultiply(kd.setFromAxisAngle(La,U*(c*1.2-.5*l-.25*a-.12*u))):J<3&&Na.premultiply(kd.setFromAxisAngle(La,U*(-.12*l+c*.3))),Nh.multiply(Na),v.C[J+1].copy(Uh).applyQuaternion(Nh).add(v.C[J])}for(let J=1;J<y;J++){let it=v.rad[Math.round(J/(y-1)*v.rows)]+.004;v.C[J].y<it&&(v.C[J].y=it)}let G=v.rows,F=v.radial,O=v.P,k=v.geo.attributes.position.array,j=v.geo.attributes.normal.array;for(let J=0;J<=G;J++)B_(v.C,J/G*(y-1),O[J]);for(let J=0;J<=G;J++){rs.subVectors(O[Math.min(G,J+1)],O[Math.max(0,J-1)]).normalize(),J===0?(gi.copy(La).addScaledVector(rs,-rs.x),gi.lengthSq()<1e-4&&gi.set(0,1,0).addScaledVector(rs,-rs.y),gi.normalize()):gi.addScaledVector(rs,-gi.dot(rs)).normalize(),Ua.crossVectors(rs,gi);let it=v.rad[J],xt=J*F*3;for(let pt=0;pt<F;pt++){let q=pt/F*Math.PI*2,ht=Math.cos(q),bt=Math.sin(q),mt=gi.x*ht+Ua.x*bt,Ut=gi.y*ht+Ua.y*bt,It=gi.z*ht+Ua.z*bt;k[xt+pt*3]=O[J].x+mt*it,k[xt+pt*3+1]=O[J].y+Ut*it,k[xt+pt*3+2]=O[J].z+It*it,j[xt+pt*3]=mt,j[xt+pt*3+1]=Ut,j[xt+pt*3+2]=It}}v.geo.attributes.position.needsUpdate=!0,v.geo.attributes.normal.needsUpdate=!0}var{SS:ce,clamp:os,clamp01:ze,rgb:z_,mixHex:zh,lumHex:Wd,lightenHex:Xd,INK:O_,sphereDots:k_,stroke:qd,bake:V_,stampPids:G_,pidAttr:H_,flattenFace:W_}=Zn;var kh=ld,Vh=hd,Gh=ud,ai=i=>new R(i[0],i[1],i[2]),ao=new R,X_=new R,$v=new Ae,xi=new R(1,0,0),za=new R(0,1,0);function Ga(i,t,e,n,s,r,o){let a=xd(i,e,n,s);if(yd(a.pos,i,s*.3,1),o!=null)for(let c=1;c<a.pos.length;c+=3)a.pos[c]<o&&(a.pos[c]=o);return _d(a,t,s*.6,r)}function Oh(i,t,e,n,s,r={}){let o=[],a=[],c=[],l=new Tt,u=t+(s?0:1),f=r.loop?i:i+1;for(let h=0;h<f;h++)for(let p=0;p<u;p++)e(h/i,p/t).toArray(o,o.length),n(h/i,p/t,l),c.push(l.r,l.g,l.b);for(let h=0;h<i;h++)for(let p=0;p<(s?u:u-1);p++)a.push([h*u+p,(h+1)%f*u+p,h*u+(p+1)%u,(h+1)%f*u+(p+1)%u,h,p]);let d=new Ee;if(d.setAttribute("position",new ee(o,3)),d.setAttribute("color",new ee(c,3)),d.setIndex(a.flatMap(([h,p,x,g])=>[h,p,x,x,p,g])),d.computeVertexNormals(),r.hard){let h=d.attributes.normal.array,p=[],x=[],g=[],m=[];a.forEach(([v,w,y,C,T,b],S)=>{n((T+.5)/i,(b+.5)/t,l);for(let _ of[v,w,y,C])p.push(o[_*3],o[_*3+1],o[_*3+2]),x.push(h[_*3],h[_*3+1],h[_*3+2]),g.push(l.r,l.g,l.b);m.push(S*4,S*4+1,S*4+2,S*4+2,S*4+1,S*4+3)}),d.dispose(),d=new Ee,d.setAttribute("position",new ee(p,3)),d.setAttribute("normal",new ee(x,3)),d.setAttribute("color",new ee(g,3)),d.setIndex(m)}return d}function Hh(i,t){let e=t&&t.kind?{neck:t}:t||{},n=e.neck||null,s=Fd(i),r=s.colors,o=s.marks||{},a=pd(1),c=ct=>new Tt(ct),l=Rh(s),u=Ph(s),{UP:f,HR:d,HEAD:h,BC:p,BR:x,S0:g,MID:m,HN_R:v,LEGS:w}=u,{RING:y,RU:C,ringPt:T,ringOut:b,ringTan:S}=u.WEAR,_=u.drapeD,M=new de;M.name="uchinoko3d";let A=r.chest===r.body?Xd(r.body,Wd(r.body)>.7?0:.1):r.chest,P=r.face===r.main?Xd(r.main,Wd(r.main)>.7?0:.16):r.face,D=r.chest!==r.body?zh(r.body,r.chest,.5):r.body,U=r.body!==r.main&&r.chest!==r.body&&r.paws!==r.body,G=U?r.main:r.body,F={main:c(r.main),body:c(r.body),face:c(r.face),chest:c(A),paws:c(r.paws),muzzle:c(P),ruff:c(D),tail:c(r.tail)},O={};for(let ct of["stripes","spots","patchL","patchR","brows","mask","saddle"])o[ct]&&(O[ct]=c(o[ct]));let k=a.group(M,0,0,0,"chest"),j=a.group(M,0,0,0,"pelvis"),J=a.group(M,0,0,0,"neck"),it=w.map((ct,Dt)=>a.group(M,0,0,0,"paw"+Dt)),xt=u.ruff==="none"?k:J,pt=Nd({kit:a,root:M,L:s,Z:u,col:F,hex:{chest:A,muzzle:P},M:O}),{head:q,eyes:ht,ears:bt,tongue:mt,mouthW:Ut,mouthO:It,blush:Xt,brow:se}=pt,lt=!n&&!!u.COL,St=Ga(lt?u.manePuffBare:u.manePuff,lt?u.maneSmoothBare:u.maneSmooth,[-.52,.2+f,-.32],[.52,.8+f,.62],fr.mane,u.COL?(ct,Dt,Qt,re,Me,Lt,jt)=>{jt.copy(F.body).lerp(F.ruff,(u.ruff==="big"?0:.7)+(u.ruff==="big"?1:.3)*ce(Qt,-.05,.25)),u.maneV&&jt.multiplyScalar(u.maneV(ct,Dt,Qt))}:(ct,Dt,Qt,re,Me,Lt,jt)=>{jt.copy(U?F.main:F.body).lerp(F.chest,.9*ce(Lt,.45,.85)*(1-ce(Math.abs(ct),.11,.2)))}),N=a.add(J,St,a.skin);N.name="mane",N.userData.pid=yn.torso;let zt=n&&n.kind==="scarf"?n.p||{}:null,dt=[];if(zt){let ct=(zt.tri||[zt.c,zt.c,zt.c]).map(K=>new Tt(K)),Dt=51,Qt=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],re=new R,Me=new R,Lt=Oh(Qt.length,Dt*3,(K,At)=>{let[Nt,kt]=Qt[Math.round(K*Qt.length)%Qt.length],Wt=At*Math.PI*2,ne=(kt?-.014:.011+.006*(1-Nt*Nt))-.1*Nt*y.hb;return T(Wt,Me).addScaledVector(b(Wt,re),ne).addScaledVector(C,Nt*y.hb).clone()},(K,At,Nt)=>Nt.copy(ct[Math.floor(At*Dt+1e-6)%3]),!0,{loop:!0,hard:!0}),jt=a.add(xt,Lt,a.cloth);jt.name="band",jt.userData.pid=yn.band;let me=.52,Kt=T(me).addScaledVector(b(me),.034).addScaledVector(C,-.012),I=S(me),Z=b(me),et=a.add(xt,a.sphere,a.std(zt.c||"#ffffff"),Kt.x,Kt.y,Kt.z,.052,.047,.04);et.quaternion.setFromRotationMatrix(new fe().makeBasis(I,C,Z)),et.userData.pid=yn.knot;let tt=[0,0,0,0,0];[[.25,.25,.085,yn.endA,.012],[-.32,.19,.078,yn.endB,0]].forEach(([K,At,Nt,kt,Wt],ne)=>{let Yt=[],he=[],ie=Kt.clone().addScaledVector(C,-.02).addScaledVector(Z,.012),we=new R(0,-1,0).addScaledVector(Z,.5).addScaledVector(I,K).normalize();for(let ue=0;ue<=14;ue++){ue&&(ie.addScaledVector(we,At/14),we.lerp(ao.set(0,-1,0).addScaledVector(I,K*.35),.3).normalize());for(let ke=0;ke<4;ke++){let on=_(ie.x,ie.y,ie.z)-(.03+Wt);ns(_,ie.x,ie.y,ie.z,.008,tt),on<0&&ie.addScaledVector(ao.set(tt[0],tt[1],tt[2]),-on)}ns(_,ie.x,ie.y,ie.z,.02,tt),Yt.push(ie.clone()),he.push(new R(tt[0],tt[1],tt[2]))}let Xe=a.group(xt,Kt.x,Kt.y,Kt.z,"scarf-end"+ne),Jt=ue=>X_.subVectors(Yt[Math.min(14,ue+1)],Yt[Math.max(0,ue-1)]).normalize(),Gt=ue=>{let ke=Jt(ue).clone(),on=new R().crossVectors(ke,he[ue]).normalize(),an=new R().crossVectors(on,ke).normalize();return{t:ke,w:on,n:an}},$e=Yt.map((ue,ke)=>Gt(ke)),ve=ue=>Nt*(.6+.4*ce(ue,0,.3))*.5,rn=Oh(14,8,(ue,ke)=>{let on=Math.round(ue*14),an=Math.round(ke*8)%8,On=an>=4,$n=On?(7-an)/3:an/3,gr=$e[on];return Yt[on].clone().sub(Kt).addScaledVector(gr.w,($n*2-1)*ve(ue)).addScaledVector(gr.n,(On?-.006:.006)+.008*Math.sin($n*Math.PI)*(On?0:1))},(ue,ke,on)=>on.copy(ct[[1,2,0][Math.floor(ue*At/.04)%3]]),!0,{hard:!0}),Tn=a.add(Xe,rn,a.cloth);Tn.userData.pid=kt;let _n=a.plain(zt.tri?zt.tri[0]:zh(zt.c,"#2A1E2A",.3)),Li=$e[14];for(let ue of[-.6,0,.6]){let ke=Yt[14].clone().sub(Kt).addScaledVector(Li.w,ue*ve(1)),on=ke.clone().addScaledVector(Li.t,.034);qd(a,Xe,[ke.toArray(),on.toArray()],.008,_n).userData.pid=kt}Xe.userData.pid=kt,dt.push({g:Xe,ax:0,az:0,vx:0,vz:0,len:At})})}let Rt=Id({kit:a,head:q,neckG:xt,HR:d,eyes:ht,sheet:Oh,ringPt:T,ringOut:b,ringTan:S,RU:C,RING:y,maneSmooth:_,hang:xt===k},{head:e.head,face:e.face,neck:n&&n.kind!=="scarf"?n:null});if(Rt.hideEars&&s.ear!=="pointy"&&s.ear!=="big")for(let ct of bt)ct.floppy||(ct.g.visible=!1);let wt=Vd({kit:a,root:M,pelvisG:j,L:s,Z:u,col:F,M:O,sdfMesh:Ga}),qt=wt.tailG,Pt=a.plain(zh(r.paws,O_,.36));w.forEach((ct,Dt)=>{if(it[Dt].userData.pid=yn.torso,!ct.hind)for(let Qt of[-1,1]){let re=[.62,.3,-.02,-.3].map(Me=>{let Lt=Qt*.34,jt=Math.sqrt(Math.max(0,1-Lt*Lt-Me*Me));return[ct.paw[0]+Lt*ct.pawR[0],ct.paw[1]+Me*ct.pawR[1],ct.paw[2]+jt*ct.pawR[2]+.0015]});qd(a,it[Dt],re,.0048,Pt)}}),G_(M),V_(M,new Set([M,k,J,j,qt,q,Ut,It,Xt,se,...it,...ht,...ht.flatMap(ct=>Object.values(ct.userData.parts)),...bt.map(ct=>ct.g),...dt.map(ct=>ct.g),...Rt.pivots]),new Set([mt])),W_(q,d);let L=u.ruff==="none"?[.5,.62]:[.36,.52],E=O.spots?k_(34,1.7).filter(ct=>ct[1]>-.4):[],$=!!(O.saddle||o.bodyPatch||O.stripes||O.spots),rt=l&&!$||!U&&!$&&r.paws===G&&!u.coatV&&(u.ruff==="big"||A===r.body),Q=[0,0,0],W=(ct,Dt,Qt,re)=>((Dt-ct.j0[0])*(ct.j1[0]-ct.j0[0])+(Qt-ct.j0[1])*(ct.j1[1]-ct.j0[1])+(re-ct.j0[2])*(ct.j1[2]-ct.j0[2]))/(ct.a*ct.a),nt=(ct,Dt,Qt,re)=>ct.hind||u.ruff==="big"?1:ce(W(ct,Dt,Qt,re),.1,.6),ot=(ct,Dt,Qt,re)=>ce(W(ct,Dt,Qt,re),-.08,.1),ft=(ct,Dt,Qt,re,Me,Lt,jt)=>{let me=1-ce(Math.abs(ct),.11,.2),Kt=Dt-f,I=Math.max(ce(-Me,.45,.85)*ce(Kt,.1,.17)*me,ce(Lt,.45,.85)*(1-ce(Kt,L[0],L[1]))*ce(Kt,.16,.22)*me);if(rt){jt.copy(F.body).lerp(F.chest,.9*I);return}let Z=u.coreD(ct,Dt,Qt),et=1,tt=0;for(let Jt=0;Jt<4;Jt++){let Gt=u.legD(w[Jt],ct,Dt,Qt);Gt<et&&(et=Gt,tt=Jt)}let K=ce(Z-et,-.035,.03),At=tt<2&&u.ruff!=="big"?(1-ce(et-Z,.035,.08))*ot(w[tt],ct,Dt,Qt):0,Nt=(1-K)*(1-At),kt=(ct-p[0])/x[0],Wt=(Dt-p[1])/x[1],ne=(Qt-p[2])/x[2],le=Math.sqrt(kt*kt+Wt*Wt+ne*ne)||1,Yt=kt/le,he=Wt/le,ie=ne/le;jt.copy(F.body);let we=0,Xe=0;if(U||O.saddle){for(let Jt of w)Jt.hn&&(we=Math.max(we,1-ce(ri(ct-Jt.hn[0],Dt-Jt.hn[1],Qt-Jt.hn[2],v[0],v[1],v[2]),.02,.09)));K>0&&w[tt].hind&&(u.legParts(w[tt],ct,Dt,Qt,Q),Xe=K*(1-ce(Q[0]-Q[1],-.03,.03)))}if(U){let Jt=ie-.15,Gt=.07-(Jt<0?.58:.46)*Jt*Jt,$e=ce(he-Gt,-.1,.1)*(1-ce(ie,.45,.75)*(1-ce(Math.abs(Yt),.3,.55)))*Nt;jt.lerp(F.main,1-Math.max($e,we,Xe))}if(O.saddle){let Jt=Math.max(0,-ie-.2),Gt=.25-.8*Jt*Jt;jt.lerp(O.saddle,Math.max(ce(he-Gt,-.13,.13)*(1-ce(ie,.62,.9))*Nt,we,Xe))}if(o.bodyPatch){let Jt=(Gt,$e,ve,rn)=>{let Tn=Math.cos(rn*Math.PI/180);return ce((Yt*Gt+he*$e+ie*ve)/Math.hypot(Gt,$e,ve),Tn-.05,Tn+.05)*Nt};O.patchR&&(jt.lerp(O.patchR,Jt(.8,.3,.1,36)),jt.lerp(O.patchR,Jt(-.45,.65,-.6,22))),O.patchL&&(jt.lerp(O.patchL,Jt(-.8,-.12,-.5,27)),jt.lerp(O.patchL,Jt(-.75,-.3,.45,18)))}if(jt.lerp(F.chest,.9*I*(1-At)),O.stripes){let Jt=ce(he,-.3,-.05)*(1-ce(ie,.42,.62))*(1-ce(-ie,.72,.9)*(1-ce(he,.35,.6))),Gt=ie*3.1-.28*(1-he)*(1-he),$e=1-ce(Math.abs((Gt%1+1)%1-.5),.16,.24),ve=(1-ce(Math.abs(Yt),.07,.12))*ce(he,.8,.88)*(1-ce(ie,.5,.7));if(jt.lerp(O.stripes,Math.max($e*Jt,ve)*Nt),!u.short&&K>0){let rn=w[tt],Tn=(rn.j0[1]-Dt)/(rn.j0[1]-ss);jt.lerp(O.stripes,Math.max(1-ce(Math.abs(Tn-.6),.035,.06),1-ce(Math.abs(Tn-.76),.035,.06))*K)}}if(O.spots){let Jt=0;for(let Gt of E){let $e=1-(Yt*Gt[0]+he*Gt[1]+ie*Gt[2]);Jt=Math.max(Jt,1-ce($e,.008,.016))}jt.lerp(O.spots,Jt*(1-ce(ie,.5,.7))*Nt)}r.paws!==G&&K>0&&(u.legParts(w[tt],ct,Dt,Qt,Q),jt.lerp(F.paws,K*ce(Q[1]-Q[2],-.02,.025))),u.coatV&&jt.multiplyScalar(1-(1-u.coatV(ct,Dt,Qt))*Nt)},vt=Ga(u.torsoPuff,u.torsoSmooth,[-.46,-.03,-.54+Math.min(0,u.zb)],[.46,.72+f,.46],fr.torso,ft,.0015),at=vt.attributes.position.count,yt=vt.attributes.position.array,gt=new Uint16Array(at*4),Ft=new Float32Array(at*4),_t=16,Ot=new Float32Array(_t),Zt=[0,0,0],$t=[9,9,9,9];for(let ct=0;ct<at;ct++){let Dt=yt[ct*3],Qt=yt[ct*3+1],re=yt[ct*3+2];Ot.fill(0);let Me=u.coreD(Dt,Qt,re),Lt=0;for(let Kt=0;Kt<4;Kt++)$t[Kt]=Dt>0!=w[Kt].s>0&&Math.abs(Dt)>.1?9:(u.legParts(w[Kt],Dt,Qt,re,Zt),xn(xn(Zt[0],Zt[1],.02),Zt[2],.03));if(w.forEach((Kt,I)=>{if($t[I]>8)return;u.legParts(Kt,Dt,Qt,re,Zt);let Z=$t[I],et=1;for(let Wt=0;Wt<4;Wt++)Wt!==I&&(et*=ce($t[Wt]-Z,-.02,.02));let tt=ce(Me-Z,-.035,.03)*et,K=0;tt*=nt(Kt,Dt,Qt,re),Kt.hn&&(K=1-ce(ri(Dt-Kt.hn[0],Qt-Kt.hn[1],re-Kt.hn[2],v[0],v[1],v[2]),-.03,.05));let At=ce(Zt[0]-Zt[1],-.03,.03),Nt=ce(Zt[1]-Zt[2],-.02,.025),kt=2+I*3;Ot[kt]=tt*(1-At),Ot[kt+1]=tt*At*(1-Nt),Ot[kt+2]=tt*At*Nt,Lt+=Ot[kt]+Ot[kt+1]+Ot[kt+2],Kt.hn&&(Ot[12+I]=K*(1-tt),Lt+=Ot[12+I])}),Lt>1){for(let Kt=2;Kt<_t;Kt++)Ot[Kt]/=Lt;Lt=1}let jt=1-ce(re+u.back,-.17,.06);Ot[0]=(1-Lt)*(1-jt),Ot[1]=(1-Lt)*jt;let me=0;for(let Kt=0;Kt<4;Kt++){let I=0;for(let Z=1;Z<_t;Z++)Ot[Z]>Ot[I]&&(I=Z);gt[ct*4+Kt]=I,Ft[ct*4+Kt]=Ot[I],me+=Ot[I],Ot[I]=-1}for(let Kt=0;Kt<4;Kt++)Ft[ct*4+Kt]=Math.max(0,Ft[ct*4+Kt])/me}vt.setAttribute("skinIndex",new Pe(gt,4)),vt.setAttribute("skinWeight",new Pe(Ft,4)),H_(vt,yn.torso);let H=[],X=ct=>{let Dt=new Dr;return Dt.name=ct,M.add(Dt),H.push(Dt),Dt},B=X("b-chest"),V=X("b-pelvis"),z=w.map((ct,Dt)=>({L:ct,upper:X("b-up"+Dt),lower:X("b-low"+Dt),paw:X("b-paw"+Dt),j0:ai(ct.j0),j1:ai(ct.j1),j2:ai(ct.j2),dirU:ai(ct.j1).sub(ai(ct.j0)).normalize(),dirL:ai(ct.j2).sub(ai(ct.j1)).normalize(),pole:ai(ct.pole),home:ai(ct.j2)})),Y=[X("b-hn2"),X("b-hn3")];M.updateMatrixWorld(!0);let st=new ia(H),ut=new rr(vt,a.skin);ut.name="torso",ut.castShadow=!0,ut.receiveShadow=!1,ut.frustumCulled=!1,M.add(ut),ut.bind(st,new fe);let Mt=[];for(let ct=0;ct<at;ct++){let Dt=yt[ct*3],Qt=yt[ct*3+1],re=yt[ct*3+2];re<p[2]&&u.coreD(Dt,Qt,re)<.015&&Mt.push(Dt,Qt,re)}let Et=.1,Ht=ct=>{let Dt=new Ae().setFromAxisAngle(xi,-ct),Qt=new Ae().setFromAxisAngle(xi,-(ct+Et)),re=m.clone().sub(g).applyQuaternion(Dt).add(g),Me=9;for(let Lt=0;Lt<Mt.length;Lt+=3)ao.set(Mt[Lt],Mt[Lt+1],Mt[Lt+2]).sub(m).applyQuaternion(Qt).add(re),ao.y<Me&&(Me=ao.y);return Me},te=0,Re=1.2;for(let ct=0;ct<22;ct++){let Dt=(te+Re)/2;Ht(Dt)>.012?te=Dt:Re=Dt}let _e=te,be=.4,Oe=Math.max(0,.012-Ht(_e+be)),oe=w.map(ct=>{if(!ct.hind)return[ct.s*.09*u.kx,ss,ct.foot[2]-.005];let Dt=new Ae().setFromAxisAngle(xi,-_e),Qt=new Ae().setFromAxisAngle(xi,-(_e+Et)),re=m.clone().sub(g).applyQuaternion(Dt).add(g),Me=ai(ct.j0).sub(m).applyQuaternion(Qt).add(re);return u.reach(Me.toArray(),[ct.s*(Math.abs(Me.x)+.155*u.kleg),ss,Me.z+.17*u.kleg],u.lenH)});{let ct=new Ae().setFromAxisAngle(xi,-_e),Dt=new Ae().setFromAxisAngle(xi,-(_e+Et)),Qt=m.clone().sub(g).applyQuaternion(ct).add(g);Gd(wt,ai(u.TAIL_PIVOT).sub(m).applyQuaternion(Dt).add(Qt),new R(u.TAIL_PIVOT[0],u.TAIL_PIVOT[1]-u.lieDrop,u.TAIL_PIVOT[2]))}return md(M,a.ink),M.userData.height=.33+f,M.userData.ink=a.ink,M.userData.flats=a.flats,M.userData.size={H:.33+f,BW:x[0],BH:x[1],BL:x[2],HR:d,headY:h[1],headZ:h[2],top:h[1]+d[1]+.2,fit:u.fit,mouth:pt.mouthAt,topY:Math.max(.36,pt.earTop-.11)},M.userData.rig3={Z:u,head:q,eyes:ht,ears:bt,tongue:mt,tongue0:mt.position.clone(),lickK:pt.lickK,mouthAt:pt.mouthAt,mouthW:Ut,mouthO:It,blush:Xt,brow:se,chestG:k,pelvisG:j,neckG:J,pawG:it,tailG:qt,tail:wt,ends:dt,hang:Rt.hang,hangK:xt===k?$_:0,bChest:B,bPelvis:V,legRig:z,hnBones:Y,skeleton:st,skin:ut,sitC:_e,sitP:Et,sitFoot:oe,begA:be,begLift:Oe,lieDrop:u.lieDrop,seed:z_(r.main)[0]%17/10,st:null},Wa(M,0,0,{sit:0}),M}function Ha(i){let t=i.userData.rig3;t&&t.skeleton&&t.skeleton.dispose(),cd(i)}var pr=.58,q_=[0,.5,.56,.06],Ke=new R,Ne=new R,Oa=new R,ci=new R,li=new R,co=new R,pe=new R,Di=new Ae,Is=new Ae,ka=new Ae,Va=new Ae,lo=new R,Y_=new R,Z_=new R,K_=.5,$_=.5,Ve=(i,t,e)=>i+(t-i)*e;function J_(i){return{phi:0,v:0,dropF:0,dropH:0,legs:i.legRig.map(t=>({p:t.home.clone(),sw:null,cyc:-1,lift:0,pitch:0})),bounce:0,bounceV:0,lastBy:0,wagT:0}}function Q_(i,t,e,n,s,r,o){let a=Math.max(1,Math.ceil(o/.012)),c=o/a;for(let l=0;l<a;l++)i[e]+=(-s*s*(i[t]-n)-2*r*s*i[e])*c,i[t]+=i[e]*c}function Wa(i,t,e,n={}){let s=i.userData.rig3;if(!s)return;let r=s.Z,o=r.S0,a=r.MID,c=r.kleg,l=s.st||(s.st=J_(s)),u=!!n.calm,f=u?0:t;e=os(e||0,0,.1);let d=ze(n.lie),h=ze(n.sit)*(1-d),p=ze(n.sleep),x=n.happy||0,g=Math.max(0,n.air||0),m=ce(g,.03,.14),v=ze(n.crouch),w=ze(n.land),y=(1-h)*(1-d),C=ze(n.beg)*h,T=ze(n.bow)*y*(1-m),b=ze(n.headDrop)*(1-m),S=ze(n.sad),_=ze(n.wag),M=ze(n.free),A=ze(n.curl),P=ze(n.pawUp),D=ze(n.pawHigh),U=n.pawSide?1:0,G=ze(n.scratch)*h,F=ze(n.tailUp),O=ze(n.tailBack),k=ze(n.groom)*h,j=os(n.wipe||0,0,1.2),J=ze(n.nib),it=n.dx||0,xt=n.dz||0,pt=n.dth||0,q=Math.cos(pt),ht=Math.sin(pt),bt=e>0?it/e:0,mt=e>0?xt/e:0,Ut=e>0?pt/e:0,It=Math.hypot(bt,mt),Xt=It+Math.abs(Ut)*.2;l.v+=(It-l.v)*(1-Math.exp(-e*10));let se=y<.5||m>.5||M>.5,lt=Xt>.05&&!se,St=os(Xt/r.STRIDE,1.5,r.FMAX);lt&&(l.phi+=St*e);let N=0;for(let z of l.legs)z.sw&&N++;let zt=z=>{let Y=z.x-it,st=z.z-xt;z.x=Y*q-st*ht,z.z=Y*ht+st*q};l.legs.forEach((z,Y)=>{let st=s.legRig[Y].home;z.sw?zt(z.sw.from):zt(z.p);let ut=l.phi+q_[Y],Mt=Math.floor(ut),Et=ut-Mt;if(!z.sw){let Ht=Math.hypot(z.p.x-st.x,z.p.z-st.z);(lt?Et>=pr&&z.cyc!==Mt||Ht>r.FAR:Ht>.02&&N===0)?(z.sw={t:0,dur:lt?Math.max(.1,(1-(Et>=pr?Et:pr))/St):.15,from:z.p.clone(),lift:(lt?.034+.04*ze(l.v/.8):.026)*r.LIFT},z.cyc=Mt,N++):(z.pitch=lt?.3*ce(Et,pr-.1,pr):0,z.lift=0)}if(z.sw){let Ht=z.sw;Ht.t+=e/Ht.dur;let te=ze(Ht.t),Re=te*te*(3-2*te),_e=0,be=0;if(lt){let Oe=pr/(2*St);_e=(bt+Ut*st.z)*Oe,be=(mt-Ut*st.x)*Oe;let oe=Math.hypot(_e,be);oe>r.LEAD&&(_e*=r.LEAD/oe,be*=r.LEAD/oe)}z.p.x=Ht.from.x+(st.x+_e-Ht.from.x)*Re,z.p.z=Ht.from.z+(st.z+be-Ht.from.z)*Re,z.lift=Ht.lift*Math.pow(Math.sin(Math.PI*Math.pow(te,.85)),.9),z.pitch=.55*(1-te)*Math.sin(Math.PI*Math.pow(te,.6))+.3*(1-ce(te,0,.25))-.2*ce(te,.5,.85)*(1-ce(te,.88,1)),Ht.t>=1&&(z.sw=null,z.lift=0,z.pitch=0)}});let dt=ce(l.v,.04,.35)*y*(1-m),Rt=l.phi*Math.PI*2,wt=u?0:Math.sin(f*(p>.5?1.5:2.3)),qt=s.sitC*h+s.begA*C,Pt=(s.sitC+s.sitP)*h+s.begA*C,L=Math.cos(Rt-.44*Math.PI*2),E=dt*(.012+.014*(1+Math.cos(2*Rt-1.04*Math.PI)))*c,$=-s.lieDrop*d+g-.05*v-.05*Math.sin(Math.PI*w)+.003*wt*(1-m)-E+s.begLift*C-r.bowDrop*T-.035*b*y;Di.setFromAxisAngle(xi,-qt-.04*v+.05*m+.46*T+.1*b*y).premultiply(ka.setFromAxisAngle(za,.03*dt*L)),Is.setFromAxisAngle(xi,-Pt+.06*v-.08*m+.12*T).premultiply(ka.setFromAxisAngle(za,-.075*dt*L)),li.copy(o),li.x+=.006*dt*Math.sin(Rt-.3),li.y+=$,li.z+=-.012*h,co.copy(a).sub(o).applyQuaternion(Di).add(li);let rt=0,Q=0;se||s.legRig.forEach((z,Y)=>{let st=l.legs[Y];if(st.sw)return;let ut=!z.L.hind,Mt=(z.L.a+z.L.b)*.985;ut?Ke.copy(z.j0).sub(o).applyQuaternion(Di).add(li):Ke.copy(z.j0).sub(a).applyQuaternion(Is).add(co);let Et=(Ke.x-st.p.x)**2+(Ke.z-st.p.z)**2,Ht=Ke.y-(ss+Math.sqrt(Math.max(0,Mt*Mt-Et)));ut?rt=Math.max(rt,Ht):Q=Math.max(Q,Ht)});let W=1-Math.exp(-e*28);l.dropF+=(Math.min(.06,rt)-l.dropF)*W,l.dropH+=(Math.min(.06,Q)-l.dropH)*W,li.y-=l.dropF,co.y-=l.dropH,s.bChest.quaternion.copy(Di),s.bChest.position.copy(li).sub(pe.copy(o).applyQuaternion(Di)),s.bPelvis.quaternion.copy(Is),s.bPelvis.position.copy(co).sub(pe.copy(a).applyQuaternion(Is)),s.chestG.position.copy(s.bChest.position),s.chestG.quaternion.copy(Di),s.pelvisG.position.copy(s.bPelvis.position),s.pelvisG.quaternion.copy(Is);let nt=s.head,ot=.13*p;Va.setFromAxisAngle(xi,-K_*qt-.04*v+.05*m+.2*T+.3*b).premultiply(ka.setFromAxisAngle(za,.03*dt*L)),lo.copy(r.RC).sub(o).applyQuaternion(Di).add(li),lo.y-=.07*p+.07*b,lo.z+=.02*p+.03*b,s.neckG.quaternion.copy(Va),s.neckG.position.copy(lo).sub(pe.copy(r.RC).applyQuaternion(Va)),pe.copy(r.HEAD_RC).applyQuaternion(Va).add(lo);let ft=ze(n.chew),vt=Math.sin(f*19);nt.position.set(pe.x*.5,pe.y-(ot-.07*p)+.004*wt-.15*b+.008*ft*vt,pe.z+.03*p+.07*b),n.headOff&&(nt.position.x+=n.headOff[0],nt.position.y+=n.headOff[1],nt.position.z+=n.headOff[2]),nt.rotation.set((n.pitch||0)+.028*dt*Math.sin(Rt*2+.6)+.1*p+.05*v-.06*m+.62*b+.1*S+.03*ft*vt+(dt>.1?0:.012*Math.sin(f*1.65)),n.yaw||0,(n.roll||0)+(dt>.1||p>.1?0:.03*Math.sin(f*1.34))),k>0&&(nt.position.y-=r.groomDip*k,nt.rotation.x+=r.groomNod*k),s.legRig.forEach((z,Y)=>{let st=l.legs[Y],ut=z.L,Mt=!ut.hind;Mt?Ke.copy(z.j0).sub(o).applyQuaternion(Di).add(li):Ke.copy(z.j0).sub(a).applyQuaternion(Is).add(co);let Et=st.pitch;if(Ne.set(st.p.x,ss+st.lift+Math.max(0,.1*Math.sin(st.pitch)),st.p.z),ci.copy(z.pole),h>0){let oe=s.sitFoot[Y];Ne.x=Ve(Ne.x,oe[0],h),Ne.z=Ve(Ne.z,oe[2],h),Ne.y=Ve(Ne.y,oe[1],h)+.03*Math.sin(Math.PI*h),Mt||ci.lerp(pe.set(ut.s*.6,.7,.2),h)}if(d>0){let oe=r.LIE_FOOT[Y];Ne.x=Ve(Ne.x,oe[0],d),Ne.z=Ve(Ne.z,oe[2],d),Ne.y=Ve(Ne.y,oe[1],d),Mt?ci.lerp(pe.set(ut.s*.3,.9,.3),d):ci.lerp(pe.set(ut.s*.9,.35,0),d)}if(Mt&&C>0&&(pe.set(ut.s*r.BEG_PAW[0],r.BEG_PAW[1]+r.UP,r.BEG_PAW[2]).sub(o).applyQuaternion(Di).add(li),pe.y+=.03*Math.sin(f*9+(ut.s>0?0:Math.PI))*os(n.paw||0,0,3),Ne.lerp(pe,C),Et=Ve(Et,1.05,C),ci.lerp(pe.set(ut.s*r.BEG_POLE[0],r.BEG_POLE[1],r.BEG_POLE[2]),C)),Mt&&T>0&&(Ne.z+=.15*c*T,Ne.x+=ut.s*.02*T),M>0){let oe=A*ze(n.paw)*Math.sin(f*7+(ut.s>0?0:Math.PI)+(Mt?0:1.3));Mt?pe.set(Ke.x+ut.s*.03*A,Ke.y-Ve(.33,.2,A)*c+.03*oe,Ke.z+Ve(.07,.14,A)*c+.025*oe):pe.set(Ke.x+ut.s*.09*A,Ke.y-Ve(.35,.21,A)*c+.015*oe,Ke.z+Ve(-.06,.1,A)*c+.01*oe),Ne.lerp(pe,M),Et=Ve(Et,Ve(.3,.95,A),M),Mt?ci.lerp(pe.set(ut.s*.2,-.2,1),M):ci.lerp(pe.set(ut.s*.3,.1,-1),M)}let Ht=1;if(!Mt&&ut.s>0&&G>0){let oe=u?0:Math.sin(f*30);Ht=1+r.scrBig*G,pe.set(r.scrAt[0],r.scrAt[1]+.05*oe,r.scrAt[2]+.03*Math.cos(f*30)),Ne.lerp(pe,G),Et=Ve(Et,-.5,G),ci.lerp(pe.set(.6,-.3,-.6),G)}m>0&&(pe.copy(Ke),pe.y-=(Mt?.25:.24)*c,pe.z+=(Mt?.11:-.12)*c,Ne.lerp(pe,m),Et=Ve(Et,Mt?.5:.65,m)),Mt&&Y===U&&P>0&&(pe.set(Ke.x+ut.s*Ve(.07,.2,D)*c,Ke.y+Ve(-.02,.25,D)*c,Ke.z+Ve(.33,.14,D)*c),Ne.lerp(pe,P),Et=Ve(Et,Ve(.15,-1.1,D),P),ci.lerp(pe.set(ut.s*.5,-.8,.3),P));let te=1,Re=z.dirU,_e=z.dirL,be=1,Oe=1;if(Mt&&Y===0&&k>0){let oe=r.HR,ct=s.mouthAt,Dt=Math.min(1,j),Qt=Ve(.03,.11,Dt)+.02*Math.max(0,j-1),re=Ve(ct[1]-.035,-.01,Dt)+.05*Math.max(0,j-1),Me=oe[2]*Math.sqrt(Math.max(.05,1-(Qt/oe[0])**2-(re/oe[1])**2));pe.set(Qt,re+.02*J,Ve(ct[2]+.03,Me+.045,Dt)+.03*Math.sin(Math.PI*Dt)).applyQuaternion(nt.quaternion).add(nt.position),Ne.lerp(pe,k),Et=Ve(Et,-1.4+nt.rotation.x,k),ci.lerp(pe.set(.7,-.6,.25),k),te=os(Ke.distanceTo(Ne)/((ut.a+ut.b)*.94),1,2.2),te>1&&(Re=Y_.set(z.dirU.x,z.dirU.y*te,z.dirU.z),be=Re.length(),Re.multiplyScalar(1/be),_e=Z_.set(z.dirL.x,z.dirL.y*te,z.dirL.z),Oe=_e.length(),_e.multiplyScalar(1/Oe))}if(pe.copy(Ne),Ih(Ke,Ne,ut.a*Ht*be,ut.b*Ht*Oe,ci,Oa),st.err=pe.distanceTo(Ne),z.upper.scale.set(Ht,Ht*te,Ht),z.lower.scale.set(Ht,Ht*te,Ht),z.paw.scale.setScalar(Ht),z.upper.quaternion.setFromUnitVectors(Re,pe.subVectors(Oa,Ke).normalize()),pe.copy(z.j0).multiplyScalar(Ht),pe.y*=te,z.upper.position.copy(Ke).sub(pe.applyQuaternion(z.upper.quaternion)),!Mt){let oe=s.hnBones[Y-2],ct=1+.36*h;oe.quaternion.copy(Is).slerp(z.upper.quaternion,.35),oe.scale.setScalar(ct),oe.position.copy(Ke).sub(pe.copy(z.j0).multiplyScalar(ct).applyQuaternion(oe.quaternion)),oe.position.x+=ut.s*.07*r.kx*h}z.lower.quaternion.setFromUnitVectors(_e,pe.subVectors(Ne,Oa).normalize()),pe.copy(z.j1).multiplyScalar(Ht),pe.y*=te,z.lower.position.copy(Oa).sub(pe.applyQuaternion(z.lower.quaternion)),z.paw.quaternion.setFromAxisAngle(xi,Et),!Mt&&h>0&&z.paw.quaternion.premultiply(ka.setFromAxisAngle(za,ut.s*.32*h)),z.paw.position.copy(Ne).sub(pe.copy(z.j2).multiplyScalar(Ht).applyQuaternion(z.paw.quaternion)),s.pawG[Y].position.copy(z.paw.position),s.pawG[Y].quaternion.copy(z.paw.quaternion),s.pawG[Y].scale.setScalar(Ht)});let at=$-l.dropF,yt=e>0?os((at-l.lastBy)/e,-3,3):0;l.lastBy=at,Q_(l,"bounce","bounceV",u?0:-yt*.05,16,.32,e);let gt=s.tail,Ft=x>.3||_>.3,_t=ze(n.tailSway),Ot=(Ft?7.4:dt>.5?6:3.4)*gt.hz;l.wagT+=e*(_t>0?Ve(Ot,Math.max(Ot,2.6),_t):Ot)*(u?0:1);let Zt=(1-.9*p)*(1-.7*S),$t=_t>0?Math.sin(l.wagT)*Math.max((Ft?1:.55)*Zt,_t):Math.sin(l.wagT)*(Ft?1:.55)*(1-.9*p)*(1-.7*S);Hd(gt,{thP:Pt,sit:h,lie:d,wAir:m,bounce:l.bounce,sad:S,bow:T,tailUp:F,tailBack:O,roll:ze(n.rolled),wave:$t,calm:u,tt:f,phase:l.wagT,amp:Math.max(gt.amp*(Ft?1:.55)*Zt,.5*_t)*(1-F)}),s.ears.forEach((z,Y)=>{let st=Y?1:-1,ut=n.ear?Math.sin(n.ear*Math.PI*5)*.24*(1-n.ear):0;if(z.floppy){let Mt=os(l.bounce*2.6+dt*.05*(1+Math.sin(Rt*2+Y*1.3))+.3*m,-.02,.7);z.g.rotation.set(z.rx+dt*.07*Math.sin(Rt*2+.5+Y)-.05*S,z.ry,z.rz+st*Mt+(Y===0?ut*.5:0)+st*.012*(1+Math.sin(f*1.1+Y)))}else z.g.rotation.set(z.rx-l.bounce*2.2-.22*S,z.ry,z.rz+(Y===0?ut:0)-st*(x>.5?.07:0)-st*.3*S+st*.02*Math.sin(f*1.1+Y))});let H=s.hangK*qt;s.ends.forEach((z,Y)=>{let st=os(l.bounce*3.2+dt*.05*Math.sin(Rt*2+Y)+.5*m,-.03,.9);z.g.rotation.set(-st*.8+H,0,st*.5+dt*.04*Math.sin(Rt+Y*1.3))});for(let z of s.hang)z.rotation.x=H;let X=u?0:Math.max(0,1-Math.abs((f+s.seed)%4.3-3.6)/.11),B=p>.5||n.eyes==="closed"?"closed":x>.5||n.eyes==="happy"||n.eyes==="smile"?"happy":"open",V=p>.5?!1:ft>.5?vt>.1:(n.mouth||0)>.5||B==="happy"&&(x>.5||n.eyes==="happy");for(let z of s.eyes){let Y=z.userData.parts;Y.open.visible=B==="open",Y.happy.visible=B==="happy",Y.closed.visible=B==="closed",Y.open.scale.y=1-.92*X}if(s.mouthW.visible=!V,s.mouthO.visible=V,s.blush.visible=B==="happy",s.brow&&(s.brow.visible=S>.5&&B==="open"),s.tongue){let z=ze(n.lick),Y=s.tongue,st=s.tongue0,ut=s.lickK||1;if(Y.visible=z>0&&z<1?!0:(!!n.pant&&B!=="closed"||!!n.tongue)&&!V,z>0&&z<1){let Mt=Math.pow(Math.sin(Math.PI*z),.6),Et=Math.sin((z-.5)*Math.PI*1.15);Y.position.set(st.x+.055*Et*Mt*ut,st.y+.042*Mt*ut,st.z+.03*Mt*ut),Y.rotation.set(.45-.85*Mt,0,-.7*Et*Mt)}else k>0&&n.tongue?(Y.position.set(st.x+.012,st.y-.006-.016*(1-J),st.z+.014),Y.rotation.set(.8,0,0)):(Y.position.copy(st),Y.rotation.set(.45,0,0))}}function Wh(i,t,e,n){let s=i.userData.rig3.Z,r=s.BC[1]-s.lieDrop*e,o=Math.sin(t),a=Math.cos(t),c=(1-a)/2,l=r+(.06*o*o+.075*c*c)*e;return n.x=r*o,n.y=l-r*a,n.head[0]=.06*o*e,n.head[1]=-.5*c*e,n.head[2]=.2*c*e,n}var j_={makeShape:Ph,sdfMesh:Ga,CELL:fr};var Kd=i=>!!i&&typeof i=="object",Xa={bsit:1,bup:1,bdown:1},Yd={sit:1,down:1,sleep:1,side:1,beg:1,cheer:1,lean:1},tv=[0,-.14,.42],Zd=.5,qa=.62,mr=.19,ev=.6,nv={sit:1.1,paw:1.6,down:1.5,spin:1,bigjump:.9,high:1.6,roll:1.3,bow:1.4,dance:1.8,bang:2.2,stretch:1.6,punch:1.5},iv=-(Math.PI-.28),sv=-1.66;function qh(i,t,e){let n={g:new sr,m:null,S:1,u:2.5,v:2.5,yaw:0,want:0,move:null,pose:null,sit:1,lie:0,sleep:0,beg:0,bow:0,drop:0,sad:0,jump:-1,jumpDur:.62,jumpH:1,land:0,spin:0,spinning:!1,lookAt:0,pitch:0,roll:0,ear:0,earAt:5,bedY:0,mv:[0,0,0],tilt:-1,lean:0,leanTo:0,req:null,air:0,gest:null,gestT:0,trick:null,trickT:0,eatT:0,ball:null,shake:0,faceCam:0,first:!0,tint:null,wasBusy:!1,wasHappy:!1,rollA:0,free:0,curl:0,pawUp:0,pawHigh:0,scr:0,tailUp:0,tailBack:0,side:0,groom:0,wipe:0,ro:{x:0,y:0,head:[0,0,0]}};i.add(n.g);let s=new R,r=new R;n.mount=(p,x)=>{n.m&&(Ha(n.m),n.g.remove(n.m),n.m=null),n.g.overrideMaterial=Qr();let g=n.m=Hh(p,x),m=g.userData.size;n.S=zn/(m.fit||m.headY+m.HR[1]+.1),g.scale.setScalar(n.S),n.g.add(g),n.light()},n.light=()=>{if(!n.m)return;let p=es.day;Gh(n.m,Vh(new Tt(p.hemi[0]),new Tt(p.hemi[1]),p.hemi[2],new Tt(p.sun[0]),p.sun[1],p.fill)),kh(n.m,t.tint())};function o(p,x){let g=t.n;for(let m=0;m<2;m++){for(let v of t.obstacles){let w=v.r+Zd,y=p-v.u,C=x-v.v,T=Math.hypot(y,C);if(!(T>=w)){if(T<.35){let b=v.id==="bowl",S=b?v.u-e.cam.position.x:g/2-v.u,_=b?v.v-e.cam.position.z:g/2-v.v,M=Math.hypot(S,_)||1,A=b?1:1-T/.35;y=xe(y/(T||1),S/M,A),C=xe(C/(T||1),_/M,A),T=Math.hypot(y,C)||1}p=v.u+y/T*w,x=v.v+C/T*w}}p=Fe(p,qa,g-qa),x=Fe(x,qa,g-qa)}return[p,x]}function a(p,x){for(let g of t.obstacles){let m=g.r+Zd,v=p-g.u,w=x-g.v,y=Math.hypot(v,w);y<m&&y>.001&&(p=g.u+v/y*m,x=g.v+w/y*m)}return[p,x]}n.moveTo=(p,x,g)=>{let m=n.req&&Math.hypot(p-n.req[0],x-n.req[1])<.05;if(n.req=[p,x],m&&!n.first&&!(g>0))return;let[v,w]=o(p,x),y=Math.hypot(v-n.u,w-n.v);if(n.first||!(g>0)){n.first=!1,n.move=null,y>.02&&(n.u=v,n.v=w,n.m&&n.m.userData.rig3&&(n.m.userData.rig3.st=null));return}if(y<.02){n.move=null;return}let C=g/1e3,T=Math.abs(ji(Math.atan2(v-n.u,w-n.v),n.yaw)),b=y<.3,S=b?0:Math.min(C*.35,T/7+(n.sit>.5||n.lie>.5?.18:0));n.move={fu:n.u,fv:n.v,tu:v,tv:w,t:0,dur:C,wait:S,small:b,turn:T}},n.event=(p,x)=>{p==="jump"?(c(.62,1),!n.move&&!Xa[n.pose]&&(n.faceCam=1)):p==="tilt"?(n.tilt=0,!n.move&&!Xa[n.pose]&&(n.faceCam=1)):p==="pounce"?c(.42,.45):p==="spin"?(c(1,.7),n.spinning=!0):p==="trick"?(n.trick=x,n.trickT=0,x==="bigjump"?c(.9,1.9):x==="spin"?(c(1,.7),n.spinning=!0):x==="high"&&c(.5,.5,.25),n.faceCam=1):p==="trickEnd"?n.trick===x&&(n.trick=null):p==="face"&&n.lie<.5&&(n.faceCam=1)};function c(p,x,g){n.jump=-(g||0)/p-1e-6,g||(n.jump=0),n.jumpDur=p,n.jumpH=x,n.jumpWait=g||0}n.setLean=p=>{n.leanTo=p==null?0:Fe(p,-1,1)};function l(p){let x=new zr(mr,3),g=x.attributes.position,m=new Float32Array(g.count*3),v=new Tt,w=new zr(1,0),y=w.attributes.position,C=p?"#F497B0":"#FFFFFF",T=p?"#B5577A":"#2E2A33";for(let S=0;S<g.count;S++){s.fromBufferAttribute(g,S).normalize();let _=0;for(let M=0;M<y.count;M++){let A=s.dot(r.fromBufferAttribute(y,M).normalize());A>_&&(_=A)}v.set(p?Math.sin(s.y*16+s.x*5)>.55?T:C:_>.935?T:C),m[S*3]=v.r,m[S*3+1]=v.g,m[S*3+2]=v.b}w.dispose(),x.setAttribute("color",new Pe(m,3));let b=new Ue(x,new $i({vertexColors:!0,roughness:.6}));return b.castShadow=!0,b.receiveShadow=!1,b}n.toy=(p,x,g,m)=>{let v=t.n,w=y=>Fe(+y||0,mr,v-mr);if(p==="add"){n.ball&&n.toy("remove",!0);let y=l(!!m),C=w(x),T=w(g);i.add(y),y.position.set(C,2.4,T),n.ball={m:y,at:[[C,T],[C,T]],len:[0,0],i:1,fy:2.4,t:0,dur:.55,out:-1}}else if(p==="roll"&&n.ball&&Array.isArray(x)&&x.length>1){let y=n.ball,C=y.m.position,T=[[C.x,C.z]].concat(x.slice(1).map(S=>[w(S[0]),w(S[1])])),b=[0];for(let S=1;S<T.length;S++)b.push(b[S-1]+Math.hypot(T[S][0]-T[S-1][0],T[S][1]-T[S-1][1]));y.at=T,y.len=b,y.i=1,y.fy=C.y,y.t=0,y.dur=Fe((+g||800)/1e3,.1,5)}else p==="remove"&&n.ball&&(x?u():n.ball.out<0&&(n.ball.out=0))};function u(){let p=n.ball;p&&(i.remove(p.m),p.m.geometry.dispose(),p.m.material.dispose(),n.ball=null)}function f(p){let x=n.ball;if(!x)return!1;if(x.out>=0)return x.out+=p/.3,x.m.scale.setScalar(Math.max(.001,1-x.out)),x.out>=1&&u(),!0;if(x.t>=x.dur)return!1;x.t=Math.min(x.dur,x.t+p);let g=x.t/x.dur,m=x.len,v=m[m.length-1],w=v*(1-Math.pow(1-g,2.4)),y=x.m.position,C=Math.abs(Math.sin(g*Math.PI*2.5))*.75*(1-g)*(1-g);for(;;){let T=x.i,b=m[T]-m[T-1],S=b>0?ei((w-m[T-1])/b):1;if(d(x.m,xe(x.at[T-1][0],x.at[T][0],S),xe(x.at[T-1][1],x.at[T][1],S)),S<1||T===m.length-1)break;x.i++}return y.y=mr+xe(Math.max(0,x.fy-mr),0,Math.min(1,g*3))+C,!0}function d(p,x,g){let m=x-p.position.x,v=g-p.position.z,w=Math.hypot(m,v);w>1e-4&&p.rotateOnWorldAxis(s.set(v/w,0,-m/w),w/mr),p.position.x=x,p.position.z=g}n.update=(p,x,g,m)=>{let v=n.m;if(!v)return!1;let w=n.S,y=t.n,C=g.pose||"sit",T=!1,b=!1,S=n.u,_=n.v,M=n.yaw,A=!1;if(C!==n.pose){let Lt=n.pose;n.pose=C,A=!0,Xa[C]?n.want=-Math.PI/2:Yd[C]&&(!Lt||!Yd[Lt])&&(n.faceCam=C==="sleep"?2:1)}n.gest!==(g.gest||null)&&(n.gest=g.gest||null,n.gestT=0,n.gest==="ear"&&(n.ear=.001)),n.gest&&(n.gestT+=p),n.trick&&(n.trickT+=p,n.trickT>(nv[n.trick]||1.5)+.4&&(n.trick=null));let P=n.move;if(P){P.t+=p;let Lt=ei((P.t-P.wait)/Math.max(.05,P.dur-P.wait)),jt=xe(Lt,Hr(Lt),.65),me=a(xe(P.fu,P.tu,jt),xe(P.fv,P.tv,jt));n.u=me[0],n.v=me[1];let Kt=P.tu-n.u,I=P.tv-n.v;!P.small&&Math.hypot(Kt,I)>.1&&(n.want=Math.atan2(Kt,I)),P.t>=P.dur&&(n.u=P.tu,n.v=P.tv,n.move=null),b=!P.small,T=!0}let D=t.obstacles[0],U=g.expr==="eat"&&D&&Math.hypot(n.u-D.u,n.v-D.v)<1.4,G=e.yawFrom(n.u,n.v),F=g.expr==="happy";F&&!n.wasHappy&&!g.busy&&(n.faceCam=n.faceCam||1),n.move||(U?n.want=Math.atan2(D.u-n.u,D.v-n.v):n.ball&&(C==="bow"||C==="stand")&&g.busy?n.want=Math.atan2(n.ball.m.position.x-n.u,n.ball.m.position.z-n.v):!Xa[C]&&(n.sleep<.5||n.faceCam===2)&&(g.busy&&!n.faceCam&&(!n.wasBusy||P||A||Math.abs(ji(G,n.want))>.9)&&(n.faceCam=1),n.faceCam&&(n.want=G+(n.faceCam===2?Math.sin(x*7.3)>0?.5:-.5:0))),n.faceCam=0),n.wasBusy=!!g.busy,n.wasHappy=F;let O=ji(n.want,n.yaw),k=!P||P.small,j=k&&Math.abs(O)>ev,J=k?3.8*(j?1-.85*Math.max(n.sit,n.lie):1):Math.max(4.2,P.turn/Math.max(.12,P.wait)*1.25);n.yaw+=m?O:Fe(O*8,-J,J)*p,Math.abs(O)>.01&&(T=!0);{let Lt=n.u-S,jt=n.v-_,me=Math.cos(n.yaw),Kt=Math.sin(n.yaw);n.mv[0]=(Lt*me-jt*Kt)/w,n.mv[1]=(Lt*Kt+jt*me)/w,n.mv[2]=n.yaw-M}let it=0,xt=0,pt=0,q=0,ht=0,bt=null,mt=0,Ut=g.expr==="happy"?1:0,It=g.wag?1:0,Xt=g.expr==="eat"?1:0,se=g.expr==="sad"?1:0,lt=0,St=null,N=0,zt=0,dt=0,Rt=0,wt=!0,qt=0,Pt=null,L=0,E=0,$=0,rt=0,Q=0,W=0,nt=0,ot=0,ft=0,vt=0,at=0,yt=0,gt=0,Ft=0,_t=0,Ot=0,Zt=0;switch(C){case"sit":case"lean":it=1;break;case"down":xt=1;break;case"bdown":xt=1,wt=!1;break;case"sleep":xt=1,Rt=1;break;case"side":xt=1,qt=iv,L=1,E=1,mt=1,nt=1,Ut=1,It=1,bt=.4,wt=!1;break;case"beg":it=1,pt=1,mt=1;break;case"cheer":it=1,pt=1,mt=2,Ut=1;break;case"bow":q=1,It=1;break;case"bsit":it=1,wt=!1;break;case"bup":it=1,wt=!1,bt=-.4;break}(g.sleeping||g.expr==="sleep")&&(Rt=xt?1:Rt),U?(n.eatT+=p,it=0,pt=0,ht=n.eatT%1.8<.95?1:0,T=!0):n.eatT=0;let $t=n.gest,H=n.gestT,X=Lt=>Math.sin(Math.PI*ei(H/Lt));if($t==="look")dt=Math.sin(H/1.8*Math.PI*2)*.6,wt=!1;else if($t==="yawn"){let Lt=X(1.6);lt=Lt>.35?1:0,St=Lt>.5?"closed":null,bt=-.3*Lt}else if($t==="shake")n.shake=X(.8),St=n.shake>.3?"closed":null;else if($t==="scratch"){let Lt=X(1.7);Q=Lt>.1?1:0,zt=-.32*Lt,gt=.12*Lt,dt=.1*Lt+.02*Math.sin(H*30)*Lt,St=Lt>.3?"smile":null,ft=.06*Lt,wt=!1}else if($t==="tailup")W=1;else if($t==="pant")N=1,It=1;else if($t==="lick")at=ei(H/.9);else if($t==="stretch"){let Lt=X(1.9);q=Lt>.25?1:0,St=Lt>.45?"closed":null}else if($t==="sniff")ht=X(1.6)>.2?.9:0,dt=.1*Math.sin(H*8),wt=!1;else if($t==="lookup")bt=-.45*X(1.3),wt=!1;else if($t==="groom"){let Lt=H/2.4,jt=(me,Kt)=>Hr(ei((Lt-me)/(Kt-me)));Ft=jt(0,.12)*(1-jt(.88,1)),Lt>.17&&Lt<.47&&(Ot=.5-.5*Math.cos((Lt-.17)/.1*Math.PI*2),yt=1),_t=Lt<.5?0:Lt<.56?jt(.5,.56):Lt<.66?1-.85*jt(.56,.66):Lt<.76?.15+.93*jt(.66,.76):1.08*(1-jt(.76,.88)),zt=-(.09*jt(0,.12)*(1-jt(.5,.6))+.16*jt(.5,.6)*(1-jt(.8,1))),St=n.groom>.3?"closed":null,wt=!1}else $t==="sway"&&(Zt=X(2.4));$t!=="shake"&&(n.shake=0);let B=n.trick,V=n.trickT;if(B){let Lt=(me,Kt)=>Hr(ei((V-me)/(Kt-me))),jt=(me,Kt,I,Z)=>Lt(me,Kt)*(1-Lt(I,Z));if(Ut=1,qt=0,L=0,nt=0,B==="sit")it=1,xt=0,V>=.3&&V-p<.3&&(n.land=1);else if(B==="paw")it=1,xt=0,$=jt(.05,.32,1.2,1.5);else if(B==="punch")it=1,xt=0,$=V<1.4?Math.abs(Math.sin(V/.35*Math.PI/2)):0,rt=.4;else if(B==="down")xt=1,it=0;else if(B==="high")it=1,xt=0,$=jt(.05,.38,1.12,1.45),rt=1;else if(B==="roll"){let me=Lt(.14,1.16),Kt=Math.sin(Math.PI*me);xt=1,it=0,Pt=-2*Math.PI*me,L=E=Kt>.2?1:0,ot=.3*Kt,mt=1,It=1}else if(B==="bow")q=1,it=0,xt=0,ht=.5*jt(.3,.5,.9,1.1);else if(B==="stretch")q=1,it=0,xt=0,St="closed";else if(B==="dance"){let me=Lt(0,.18)*(1-Lt(1.44,1.62)),Kt=Math.sin(V/.72*Math.PI*2);it=1,xt=0,pt=1,mt=2.6,ft=-.175*Kt*me,vt=.05*Math.abs(Kt)*me,zt=.09*Kt*me,dt=-.2*Kt*me}else if(B==="bang"){let me=Math.pow(ei((V-.33)/.42),2.4)*(1-Lt(1.62,2.08));ft=.14*Math.sin(Math.PI*ei(V/.4))*(1-ei((V-.3)/.12)),Pt=sv*me,xt=me>.1?1:0,it=xt?0:1,L=me>.25?1:0,E=0,me>.5&&(Rt=1,Ut=0,St="closed",yt=1),V>=.75&&V-p<.75&&(n.land=1)}else(B==="bigjump"||B==="spin")&&(it=0,xt=0);T=!0}let z=n.jump>=0||n.jumpWait>0;(b||z&&!B)&&(it=0,xt=0,pt=0,q=z?0:q),Math.abs(O)>.3&&!b&&B!=="roll"&&B!=="bang"&&((n.sit<.5||j)&&(it=0),(n.lie<.5||j)&&(xt=0),pt=0),Pt==null&&qt!==0&&!(xt===1&&n.lie>.55)&&(qt=0,L=0,E=0,nt=0);let st=Pt==null&&qt===0&&Math.abs(n.rollA)>.35;st&&(xt=1,it=0,pt=0,q=0);let ut=m?1:ni(p,5),Mt=m?1:ni(p,7),Et=n.sit+n.lie+n.beg+n.bow+n.drop;n.sit=xe(n.sit,it,ut),n.lie=xe(n.lie,xt,Mt),n.sleep=xe(n.sleep,Rt,Mt),n.beg=xe(n.beg,pt,Mt),n.bow=xe(n.bow,q,Mt),n.drop=xe(n.drop,ht,Mt),n.sad=xe(n.sad,se,ut),Math.abs(n.sit+n.lie+n.beg+n.bow+n.drop-Et)>2e-4&&(T=!0);{let Lt=m?1:ni(p,12),jt=n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side;Pt!=null?n.rollA=Pt:(Math.abs(n.rollA)>Math.PI&&(n.rollA-=Math.sign(n.rollA)*Math.PI*2),n.rollA=xe(n.rollA,qt,m?1:ni(p,qt?5:8)),Math.abs(n.rollA-qt)<.002&&(n.rollA=qt)),n.free=xe(n.free,L,Mt),n.curl=xe(n.curl,E,Mt),n.pawUp=xe(n.pawUp,$,Lt),n.pawHigh=xe(n.pawHigh,rt,Lt),n.scr=xe(n.scr,Q,Lt),n.tailUp=xe(n.tailUp,W,Mt),n.tailBack=xe(n.tailBack,nt,Mt),n.side=xe(n.side,ot,Lt);let me=n.groom+n.wipe;n.groom=xe(n.groom,Ft,Lt),n.wipe=xe(n.wipe,_t,m?1:ni(p,20)),(Math.abs(n.rollA+n.free+n.curl+n.pawUp+n.pawHigh+n.scr+n.tailUp+n.tailBack+n.side-jt)>2e-4||Q||ft||vt||at>0&&at<1||Math.abs(n.groom+n.wipe-me)>2e-4||Ft||Zt)&&(T=!0)}let Ht=t.bed,te=Math.hypot(n.u-Ht.u,n.v-Ht.v)<.7,Re=n.bedY;n.bedY=xe(n.bedY,te?.17:0,Mt),Math.abs(n.bedY-Re)>1e-4&&(T=!0);let _e=0,be=0,Oe=0;if(n.jumpWait>0)n.jumpWait-=p,n.jumpWait<=0&&(n.jumpWait=0,n.jump=0),T=!0;else if(n.jump>=0){n.jump+=p/n.jumpDur;let Lt=n.jump;Lt>=1?(n.jump=-1,n.land=1,n.spinning=!1):(_e=(Lt<.2?0:2*((Lt-.2)/.8)*(1-(Lt-.2)/.8))*n.jumpH,be=m?0:Lt<.2?Math.sin(Lt/.2*Math.PI/2):Math.max(0,1-(Lt-.2)*7),n.spinning&&(Oe=Math.PI*2*Hr(ei((Lt-.15)/.75)))),T=!0}n.land>0&&(n.land=Math.max(0,n.land-p/.3),T=!0),st&&(_e=0,be=0);let oe=ji(e.yawFrom(n.u,n.v),n.yaw),ct=!b&&n.lie<.5&&wt&&n.drop<.3,Dt=m?1:ni(p,5);n.lookAt=xe(n.lookAt,ct&&Math.abs(oe)<2?Fe(oe,-.7,.7):0,Dt);let Qt=e.elevFrom(n.u,zn*.8+n.bedY,n.v);n.pitch=xe(n.pitch,(bt??(ct&&Math.abs(oe)<1.6?-Fe(Qt*.6,-.1,.34):0))+gt,Dt),n.tilt>=0&&(n.tilt+=p,n.tilt>=1?n.tilt=-1:(zt+=.3*Math.sin(Math.PI*n.tilt)*(Math.sin(x*3.1)>=0,1),T=!0)),n.lean=xe(n.lean,n.leanTo,Dt),x>n.earAt&&!m&&!$t&&(n.ear=.001,n.earAt=x+4+Math.random()*6),n.ear>0&&(n.ear+=p/.7,n.ear>=1&&(n.ear=0),T=!0);let re=n.shake?Math.sin(x*46)*.06*n.shake:0;n.shake&&(T=!0);let Me=Wh(v,n.rollA,n.lie,n.ro);return n.g.position.set(n.u,0,n.v),n.g.rotation.y=n.yaw+Oe+re,v.position.set((Me.x+n.side)*w,n.bedY+(Me.y+vt)*w,0),v.rotation.set(0,0,n.rollA+ft+re*.8),v.scale.setScalar(w),Wa(v,x,p,{sit:n.sit,lie:n.lie,sleep:n.sleep,happy:Ut,yaw:n.lookAt+dt+.32*n.lean,pitch:n.pitch,roll:zt+.1*n.lean,ear:n.ear,calm:m,dx:n.mv[0],dz:n.mv[1],dth:n.mv[2],air:_e/w,crouch:be,land:m?0:n.land,beg:n.beg,paw:mt,bow:n.bow,headDrop:n.drop,chew:Xt,mouth:lt,eyes:St,wag:It,sad:n.sad,pant:N,free:n.free,curl:n.curl,pawUp:n.pawUp,pawHigh:n.pawHigh,scratch:n.scr,tailUp:n.tailUp,tailBack:n.tailBack,lick:at,tongue:yt,headOff:Me.head,rolled:Math.abs(Math.sin(n.rollA/2)),groom:n.groom,wipe:n.wipe,nib:Ot,tailSway:Zt}),f(p)&&(T=!0),(Ut||It||Xt||mt&&n.beg>.3)&&(T=!0),n.air=_e,T};let h=new Ae;return n.points=p=>{p.feet.set(n.u,n.bedY,n.v),p.mid&&p.mid.set(n.u,zn*.5+n.bedY,n.v);let x=n.m&&n.m.userData.rig3;if(!x)return p.head.set(n.u,zn*.7,n.v),p.mouth.copy(p.head),p.top.set(n.u,zn,n.v),p;x.head.updateWorldMatrix(!0,!1),x.head.getWorldPosition(p.head),x.head.getWorldQuaternion(h);{let g=n.m.userData.size.mouth||tv;p.mouth.set(g[0],g[1],g[2]).multiplyScalar(n.S).applyQuaternion(h).add(p.head)}return p.top.copy(p.head),p.top.y+=(n.m.userData.size.topY||.36)*n.S,p},n.petScene=n.g,n.dispose=()=>{n.m&&(Ha(n.m),n.g.remove(n.m),n.m=null),u(),i.remove(n.g)},n}var Yh=Xh;var $d="r9";function rv(i){let t=i.canvas,e=new na({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.outputColorSpace=Je,e.shadowMap.enabled=!0,e.shadowMap.type=Kl,e.toneMapping=$l,e.toneMappingExposure=1,e.setClearColor(0,0);let n=Math.min(8,e.capabilities.getMaxAnisotropy()),s=new sr,r=Zf(s,n),o=Qf(r),a=qh(s,r,o),c=[],l=new Gn(4,4,{samples:0,minFilter:bn,magFilter:bn,generateMipmaps:!1}),u=new Ct,f=new R,d=Math.tan(Zr*Qi/2),h={feet:new R,mid:new R,head:new R,mouth:new R,top:new R},p=()=>({x:0,y:0,z:0}),x={feet:p(),mid:p(),head:p(),mouth:p(),top:p(),ppu:1,active:!1},g={u:0,v:0,y:0},m=0,v=!0,w=!1,y=!1,C=1,T=1,b=!0,S={version:$d,lost:!1},_=F=>{F.preventDefault(),S.lost=!0,i.onLost&&i.onLost()};t.addEventListener("webglcontextlost",_);function M(){e.getDrawingBufferSize(u),A(a,l);for(let F of c)F&&F.P.m&&A(F.P,F.rt)}function A(F,O){if(!F.m)return;let k=o.cam;(O.width!==u.x||O.height!==u.y)&&O.setSize(u.x,u.y),f.set(F.u,zn*.5+F.bedY+(F.air||0),F.v);let j=k.position.distanceTo(f),J=-f.applyMatrix4(k.matrixWorldInverse).z;Yh.setPetView(F.m,O.texture,u.x,u.y,u.y/(2*d*j),.9,J-1.3,J+1.3),k.layers.set(Yh.PET_ID_LAYER),e.setRenderTarget(O),e.setClearColor(0,1),e.render(F.petScene,k),e.setClearColor(0,0),e.setRenderTarget(null),k.layers.set(0)}function P(){e.setPixelRatio(Fe(Math.min(C,2)*T,.5,2)),e.setSize(o.W,o.H,!1)}function D(){w||!y||S.lost||(M(),e.render(s,o.cam))}S.resize=(F,O,k)=>{o.resize(Math.round(F),Math.round(O)),C=k>0?k:1,P()},S.setQuality=(F,O)=>{T=Fe(F||1,.5,1),P(),O!=null&&!!O!==b&&(b=!!O,r.lights.sun.castShadow=b,e.shadowMap.needsUpdate=!0,r.dirty=!0),D()},S.setRoom=F=>{let O=r.n,k=!r.room;r.set(F),a.light();for(let j of c)j&&j.P.light();(k||r.n!==O)&&(v=!0)},S.setTod=F=>{r.setTod(F),a.light();for(let O of c)O&&O.P.light()},S.setBowl=(F,O)=>r.setBowl(F,O),S.setPhoto=F=>r.setPhoto(F),S.setPet=(F,O)=>{a.mount(F,O),r.dirty=!0},S.moveTo=(F,O,k)=>a.moveTo(F,O,k),S.event=(F,O)=>a.event(F,O),S.toy=(F,O,k,j)=>a.toy(F,O,k,j),S.setLean=F=>a.setLean(F),S.orbit=(F,O)=>o.orbit(F,O),S.turn=F=>o.turn(F),S.setZoom=F=>{o.z=Fe(+F||0,0,1)},S.setView=(F,O)=>o.setView(F,O),S.setQuarter=F=>o.setQuarter(F),S.camAt=(F,O)=>o.camAt(F,O),S.view=()=>({az:o.az,el:o.el,z:o.z,quarter:o.quarter(),turned:o.turned()}),S.snap=()=>{v=!0},S.pet=()=>({u:a.u,v:a.v,yaw:a.yaw,moving:!!a.move});let U=F=>(c[F]||(c[F]={P:qh(s,r,o),rt:new Gn(4,4,{samples:0,minFilter:bn,magFilter:bn,generateMipmaps:!1})}),c[F]);S.setMate=(F,O,k)=>{U(F).P.mount(O,k),r.dirty=!0},S.dropMate=F=>{let O=c[F];if(O){for(O.P.dispose(),O.rt.dispose(),c[F]=null;c.length&&!c[c.length-1];)c.pop();r.dirty=!0}},S.mateTo=(F,O,k,j)=>{let J=c[F];J&&J.P.moveTo(O,k,j)},S.mateEvent=(F,O,k)=>{let j=c[F];j&&j.P.event(O,k)},S.swapMate=F=>{let O=c[F];if(!O||!O.P.m)return!1;let k=O.P;if(O.P=a,a=k,a.setLean(null),O.P.setLean(null),a.ball||O.P.ball){let j=O.P.ball;O.P.ball=a.ball,a.ball=j}return!0},S.mates=()=>c.map(F=>F&&F.P.m?{u:F.P.u,v:F.P.v,yaw:F.P.yaw,moving:!!F.P.move}:null);let G=p();return S.mateAt=(F,O)=>{let k=-1,j=1/0;return c.forEach((J,it)=>{if(!J||!J.P.m)return;o.project(J.P.u,zn*.5+J.P.bedY,J.P.v,G);let xt=o.ppu(G.z)*zn*.62,pt=Math.hypot(F-G.x,O-G.y);pt<xt&&pt<j&&(j=pt,k=it)}),k},S.frame=(F,O,k)=>{if(w)return x;O=O||{};let j=!!O.calm;F=Fe(+F||0,0,.1),m+=F;let J=!1;v&&(g.u=a.u,g.v=a.v,g.y=a.bedY,o.snap(),o.update(0,g,!0),r.update(0,m,o.cam,!0,!0),o.snap(),o.update(0,g,!0),v=!1,J=!0),a.update(F,m,O,j)&&(J=!0);for(let it=0;it<c.length;it++){let xt=c[it];if(!xt||!xt.P.m)continue;let pt=O.mates&&O.mates[it]||{};xt.P.update(F,m,{pose:pt.pose,expr:pt.expr,sleeping:pt.sleeping,busy:!1,gest:pt.gest,wag:pt.wag,calm:j},j)&&(J=!0)}return g.u=a.u,g.v=a.v,g.y=a.bedY,o.update(F,g,j)&&(J=!0),r.update(F,m,o.cam,j,!1)&&(J=!0),a.points(h),o.project(h.feet.x,h.feet.y,h.feet.z,x.feet),o.project(h.head.x,h.head.y,h.head.z,x.head),o.project(h.mouth.x,h.mouth.y,h.mouth.z,x.mouth),o.project(h.top.x,h.top.y,h.top.z,x.top),o.project(h.mid.x,h.mid.y,h.mid.z,x.mid),x.ppu=o.ppu(x.mid.z),k!==!1&&(M(),e.render(s,o.cam),y=!0),x.active=J,x},S.dispose=()=>{if(!w){w=!0,t.removeEventListener("webglcontextlost",_);try{for(let F of c)F&&(F.P.dispose(),F.rt.dispose());a.dispose(),r.dispose(),l.dispose(),e.dispose(),e.getContext().isContextLost()||e.forceContextLoss()}catch{}}},S._={renderer:e,scene:s,R:r,C:o,get P(){return a},mates:c},S}return ep(ov);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
