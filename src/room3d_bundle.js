/* うちのこ日和：3D の おへや（src/room3d/）と Three.js 0.170.0（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */
var UchinokoRoom3D=(()=>{var ra=Object.defineProperty;var Rf=Object.getOwnPropertyDescriptor;var If=Object.getOwnPropertyNames;var Pf=Object.prototype.hasOwnProperty;var Yl=(i,t)=>{for(var e in t)ra(i,e,{get:t[e],enumerable:!0})},Df=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of If(t))!Pf.call(i,s)&&s!==e&&ra(i,s,{get:()=>t[s],enumerable:!(n=Rf(t,s))||n.enumerable});return i};var Lf=i=>Df(ra({},"__esModule",{value:!0}),i);var by={};Yl(by,{VERSION:()=>Cf,create:()=>My,supports:()=>Af});var Uf=0,Zl=1,Ff=2;var lu=1,cl=2,Gn=3,mi=0,Ve=1,ke=2,fi=0,_s=1,$l=2,Jl=3,Kl=4,Nf=5,Bi=100,Bf=101,Of=102,zf=103,kf=104,Vf=200,Hf=201,Gf=202,Wf=203,Va=204,Ha=205,Xf=206,qf=207,Yf=208,Zf=209,$f=210,Jf=211,Kf=212,Qf=213,jf=214,Ga=0,Wa=1,Xa=2,Ms=3,qa=4,Ya=5,Za=6,$a=7,hu=0,td=1,ed=2,di=0,nd=1,id=2,sd=3,rd=4,od=5,ad=6,ll=7,Ql="attached",cd="detached",uu=300,bs=301,Ss=302,Ja=303,Ka=304,Uo=306,nr=1e3,Xn=1001,Qa=1002,ln=1003,ld=1004;var Rr=1005;var cn=1006,oa=1007;var ki=1008;var Zn=1009,fu=1010,du=1011,ir=1012,hl=1013,Vi=1014,Ln=1015,xr=1016,ul=1017,fl=1018,ws=1020,pu=35902,mu=1021,gu=1022,_n=1023,_u=1024,xu=1025,xs=1026,Ts=1027,yu=1028,dl=1029,vu=1030,pl=1031;var ml=1033,eo=33776,no=33777,io=33778,so=33779,ja=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37808,ac=37809,cc=37810,lc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,_c=37819,xc=37820,yc=37821,ro=36492,vc=36494,Mc=36495,Mu=36283,bc=36284,Sc=36285,wc=36286;var oo=2300,Tc=2301,aa=2302,jl=2400,th=2401,eh=2402;var hd=3200,ud=3201;var gl=0,fd=1,ui="",Ie="srgb",Ds="srgb-linear",Fo="linear",me="srgb";var ts=7680;var nh=519,dd=512,pd=513,md=514,bu=515,gd=516,_d=517,xd=518,yd=519,ih=35044;var sh="300 es",qn=2e3,ao=2001,gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,Ks=Math.PI/180,sr=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function _l(i,t){return(i%t+t)%t}function vd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Md(i,t,e){return i!==t?(e-i)/(t-i):0}function Qs(i,t,e){return(1-e)*i+e*t}function bd(i,t,e,n){return Qs(i,t,1-Math.exp(-e*n))}function Sd(i,t=1){return t-Math.abs(_l(i,t*2)-t)}function wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ad(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ed(i,t){return i+Math.random()*(t-i)}function Cd(i){return i*(.5-Math.random())}function Rd(i){i!==void 0&&(rh=i);let t=rh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Id(i){return i*Ks}function Pd(i){return i*sr}function Dd(i){return(i&i-1)===0&&i!==0}function Ld(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),f=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),l=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*d,c*u,a*h);break;case"YZY":i.set(c*u,a*f,c*d,a*h);break;case"ZXZ":i.set(c*d,c*u,a*f,a*h);break;case"XZX":i.set(a*f,c*m,c*l,a*h);break;case"YXY":i.set(c*l,a*f,c*m,a*h);break;case"ZYZ":i.set(c*m,c*l,a*f,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Su={DEG2RAD:Ks,RAD2DEG:sr,generateUUID:Mi,clamp:ze,euclideanModulo:_l,mapLinear:vd,inverseLerp:Md,lerp:Qs,damp:bd,pingpong:Sd,smoothstep:wd,smootherstep:Td,randInt:Ad,randFloat:Ed,randFloatSpread:Cd,seededRandom:Rd,degToRad:Id,radToDeg:Pd,isPowerOfTwo:Dd,ceilPowerOfTwo:Ld,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:Fd,normalize:Ke,denormalize:ps},ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],f=n[4],d=n[7],u=n[2],l=n[5],m=n[8],_=s[0],g=s[3],p=s[6],M=s[1],v=s[4],y=s[7],F=s[2],S=s[5],T=s[8];return r[0]=o*_+a*M+c*F,r[3]=o*g+a*v+c*S,r[6]=o*p+a*y+c*T,r[1]=h*_+f*M+d*F,r[4]=h*g+f*v+d*S,r[7]=h*p+f*y+d*T,r[2]=u*_+l*M+m*F,r[5]=u*g+l*v+m*S,r[8]=u*p+l*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],f=t[8];return e*o*f-e*a*h-n*r*f+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],f=t[8],d=f*o-a*h,u=a*c-f*r,l=h*r-o*c,m=e*d+n*u+s*l;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*h-f*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=l*_,t[7]=(n*c-h*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ca.makeScale(t,e)),this}rotate(t){return this.premultiply(ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ca=new te;function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){let i=co("canvas");return i.style.display="block",i}var oh={};function $s(i){i in oh||(oh[i]=!0,console.warn(i))}function Bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Od(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?Fo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ah=[.64,.33,.3,.6,.15,.06],ch=[.2126,.7152,.0722],lh=[.3127,.329],hh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[Ds]:{primaries:ah,whitePoint:lh,transfer:Fo,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:ch,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:ah,whitePoint:lh,transfer:me,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:ch,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var es,Ac=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=co("canvas")),es.width=t.width,es.height=t.height;let n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kd=0,lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(la(s[o].image)):r.push(la(s[o]))}else r=la(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function la(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vd=0,en=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=cn,o=ki,a=_n,c=Zn,h=i.DEFAULT_ANISOTROPY,f=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Mi(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=uu;en.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],d=c[8],u=c[1],l=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+l+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,y=(l+1)/2,F=(p+1)/2,S=(f+u)/4,T=(d+_)/4,A=(m+g)/4;return v>y&&v>F?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=T/n):y>F?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=A/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=T/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(u-f)/M,this.w=Math.acos((h+l+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new lo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Ec{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ho=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],f=n[s+2],d=n[s+3],u=r[o+0],l=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=f,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=l,t[e+2]=m,t[e+3]=_;return}if(d!==_||c!==u||h!==l||f!==m){let g=1-a,p=c*u+h*l+f*m+d*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let F=Math.sqrt(v),S=Math.atan2(F,p*M);g=Math.sin(g*S)/F,a=Math.sin(a*S)/F}let y=a*M;if(c=c*g+u*y,h=h*g+l*y,f=f*g+m*y,d=d*g+_*y,g===1-a){let F=1/Math.sqrt(c*c+h*h+f*f+d*d);c*=F,h*=F,f*=F,d*=F}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o],u=r[o+1],l=r[o+2],m=r[o+3];return t[e]=a*m+f*d+c*l-h*u,t[e+1]=c*m+f*u+h*d-a*l,t[e+2]=h*m+f*l+a*u-c*d,t[e+3]=f*m-a*d-c*u-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),f=a(s/2),d=a(r/2),u=c(n/2),l=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*f*d+h*l*m,this._y=h*l*d-u*f*m,this._z=h*f*m+u*l*d,this._w=h*f*d-u*l*m;break;case"YXZ":this._x=u*f*d+h*l*m,this._y=h*l*d-u*f*m,this._z=h*f*m-u*l*d,this._w=h*f*d+u*l*m;break;case"ZXY":this._x=u*f*d-h*l*m,this._y=h*l*d+u*f*m,this._z=h*f*m+u*l*d,this._w=h*f*d-u*l*m;break;case"ZYX":this._x=u*f*d-h*l*m,this._y=h*l*d+u*f*m,this._z=h*f*m-u*l*d,this._w=h*f*d+u*l*m;break;case"YZX":this._x=u*f*d+h*l*m,this._y=h*l*d+u*f*m,this._z=h*f*m-u*l*d,this._w=h*f*d-u*l*m;break;case"XZY":this._x=u*f*d-h*l*m,this._y=h*l*d-u*f*m,this._z=h*f*m+u*l*d,this._w=h*f*d+u*l*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],f=e[6],d=e[10],u=n+a+d;if(u>0){let l=.5/Math.sqrt(u+1);this._w=.25/l,this._x=(f-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(n>a&&n>d){let l=2*Math.sqrt(1+n-a-d);this._w=(f-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>d){let l=2*Math.sqrt(1+a-n-d);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+f)/l}else{let l=2*Math.sqrt(1+d-n-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+o*a+s*h-r*c,this._y=s*f+o*c+r*a-n*h,this._z=r*f+o*h+n*c-s*a,this._w=o*f-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let l=1-e;return this._w=l*o+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),f=Math.atan2(h,a),d=Math.sin((1-e)*f)/h,u=Math.sin(e*f)/h;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),f=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*h+o*d-a*f,this.y=n+c*f+a*h-r*d,this.z=s+c*d+r*f-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ha=new I,fh=new Ae,_i=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Pr.subVectors(this.max,Ws),ns.subVectors(t.a,Ws),is.subVectors(t.b,Ws),ss.subVectors(t.c,Ws),ri.subVectors(is,ns),oi.subVectors(ss,is),Ii.subVectors(ns,ss);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Ii.z,Ii.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Ii.z,0,-Ii.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Ii.y,Ii.x,0];return!ua(e,ns,is,ss,Pr)||(e=[1,0,0,0,1,0,0,0,1],!ua(e,ns,is,ss,Pr))?!1:(Dr.crossVectors(ri,oi),e=[Dr.x,Dr.y,Dr.z],ua(e,ns,is,ss,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},On=[new I,new I,new I,new I,new I,new I,new I,new I],bn=new I,Ir=new _i,ns=new I,is=new I,ss=new I,ri=new I,oi=new I,Ii=new I,Ws=new I,Pr=new I,Dr=new I,Pi=new I;function ua(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=t.dot(Pi),h=e.dot(Pi),f=n.dot(Pi);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>a)return!1}return!0}var Hd=new _i,Xs=new I,fa=new I,Hi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(fa)),this.expandByPoint(Xs.copy(t.center).sub(fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new I,da=new I,Lr=new I,ai=new I,pa=new I,Ur=new I,ma=new I,uo=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){da.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(da);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lr),a=ai.dot(this.direction),c=-ai.dot(Lr),h=ai.lengthSq(),f=Math.abs(1-o*o),d,u,l,m;if(f>0)if(d=o*c-a,u=o*a-c,m=r*f,d>=0)if(u>=-m)if(u<=m){let _=1/f;d*=_,u*=_,l=d*(d+o*u+2*a)+u*(o*d+u+2*c)+h}else u=r,d=Math.max(0,-(o*u+a)),l=-d*d+u*(u+2*c)+h;else u=-r,d=Math.max(0,-(o*u+a)),l=-d*d+u*(u+2*c)+h;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),l=-d*d+u*(u+2*c)+h):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),l=u*(u+2*c)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),l=-d*d+u*(u+2*c)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),l=-d*d+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(da).addScaledVector(Lr,u),l}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){pa.subVectors(e,t),Ur.subVectors(n,t),ma.crossVectors(pa,Ur);let o=this.direction.dot(ma),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,t);let c=a*this.direction.dot(Ur.crossVectors(ai,Ur));if(c<0)return null;let h=a*this.direction.dot(pa.cross(ai));if(h<0||c+h>o)return null;let f=-a*ai.dot(ma);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,c,h,f,d,u,l,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,f,d,u,l,m,_,g)}set(t,e,n,s,r,o,a,c,h,f,d,u,l,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=f,p[10]=d,p[14]=u,p[3]=l,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*f,l=o*d,m=a*f,_=a*d;e[0]=c*f,e[4]=-c*d,e[8]=h,e[1]=l+m*h,e[5]=u-_*h,e[9]=-a*c,e[2]=_-u*h,e[6]=m+l*h,e[10]=o*c}else if(t.order==="YXZ"){let u=c*f,l=c*d,m=h*f,_=h*d;e[0]=u+_*a,e[4]=m*a-l,e[8]=o*h,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=l*a-m,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*f,l=c*d,m=h*f,_=h*d;e[0]=u-_*a,e[4]=-o*d,e[8]=m+l*a,e[1]=l+m*a,e[5]=o*f,e[9]=_-u*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*f,l=o*d,m=a*f,_=a*d;e[0]=c*f,e[4]=m*h-l,e[8]=u*h+_,e[1]=c*d,e[5]=_*h+u,e[9]=l*h-m,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,l=o*h,m=a*c,_=a*h;e[0]=c*f,e[4]=_-u*d,e[8]=m*d+l,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-h*f,e[6]=l*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*c,l=o*h,m=a*c,_=a*h;e[0]=c*f,e[4]=-d,e[8]=h*f,e[1]=u*d+_,e[5]=o*f,e[9]=l*d-m,e[2]=m*d-l,e[6]=a*f,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Wd)}lookAt(t,e,n){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),ci.crossVectors(n,on),ci.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ci.crossVectors(n,on)),ci.normalize(),Fr.crossVectors(on,ci),s[0]=ci.x,s[4]=Fr.x,s[8]=on.x,s[1]=ci.y,s[5]=Fr.y,s[9]=on.y,s[2]=ci.z,s[6]=Fr.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],f=n[1],d=n[5],u=n[9],l=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],v=n[7],y=n[11],F=n[15],S=s[0],T=s[4],A=s[8],b=s[12],x=s[1],C=s[5],R=s[9],D=s[13],L=s[2],V=s[6],B=s[10],J=s[14],W=s[3],tt=s[7],ut=s[11],nt=s[15];return r[0]=o*S+a*x+c*L+h*W,r[4]=o*T+a*C+c*V+h*tt,r[8]=o*A+a*R+c*B+h*ut,r[12]=o*b+a*D+c*J+h*nt,r[1]=f*S+d*x+u*L+l*W,r[5]=f*T+d*C+u*V+l*tt,r[9]=f*A+d*R+u*B+l*ut,r[13]=f*b+d*D+u*J+l*nt,r[2]=m*S+_*x+g*L+p*W,r[6]=m*T+_*C+g*V+p*tt,r[10]=m*A+_*R+g*B+p*ut,r[14]=m*b+_*D+g*J+p*nt,r[3]=M*S+v*x+y*L+F*W,r[7]=M*T+v*C+y*V+F*tt,r[11]=M*A+v*R+y*B+F*ut,r[15]=M*b+v*D+y*J+F*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],f=t[2],d=t[6],u=t[10],l=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*h*d-r*a*u+n*h*u+s*a*l-n*c*l)+_*(+e*c*l-e*h*u+r*o*u-s*o*l+s*h*f-r*c*f)+g*(+e*h*d-e*a*l-r*o*d+n*o*l+r*a*f-n*h*f)+p*(-s*a*f-e*c*d+e*a*u+s*o*d-n*o*u+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],f=t[8],d=t[9],u=t[10],l=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=d*g*h-_*u*h+_*c*l-a*g*l-d*c*p+a*u*p,v=m*u*h-f*g*h-m*c*l+o*g*l+f*c*p-o*u*p,y=f*_*h-m*d*h+m*a*l-o*_*l-f*a*p+o*d*p,F=m*d*c-f*_*c-m*a*u+o*_*u+f*a*g-o*d*g,S=e*M+n*v+s*y+r*F;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=M*T,t[1]=(_*u*r-d*g*r-_*s*l+n*g*l+d*s*p-n*u*p)*T,t[2]=(a*g*r-_*c*r+_*s*h-n*g*h-a*s*p+n*c*p)*T,t[3]=(d*c*r-a*u*r-d*s*h+n*u*h+a*s*l-n*c*l)*T,t[4]=v*T,t[5]=(f*g*r-m*u*r+m*s*l-e*g*l-f*s*p+e*u*p)*T,t[6]=(m*c*r-o*g*r-m*s*h+e*g*h+o*s*p-e*c*p)*T,t[7]=(o*u*r-f*c*r+f*s*h-e*u*h-o*s*l+e*c*l)*T,t[8]=y*T,t[9]=(m*d*r-f*_*r-m*n*l+e*_*l+f*n*p-e*d*p)*T,t[10]=(o*_*r-m*a*r+m*n*h-e*_*h-o*n*p+e*a*p)*T,t[11]=(f*a*r-o*d*r-f*n*h+e*d*h+o*n*l-e*a*l)*T,t[12]=F*T,t[13]=(f*_*s-m*d*s+m*n*u-e*_*u-f*n*g+e*d*g)*T,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*T,t[15]=(o*d*s-f*a*s+f*n*c-e*d*c-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,f=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,f*a+n,f*c-s*o,0,h*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,f=o+o,d=a+a,u=r*h,l=r*f,m=r*d,_=o*f,g=o*d,p=a*d,M=c*h,v=c*f,y=c*d,F=n.x,S=n.y,T=n.z;return s[0]=(1-(_+p))*F,s[1]=(l+y)*F,s[2]=(m-v)*F,s[3]=0,s[4]=(l-y)*S,s[5]=(1-(u+p))*S,s[6]=(g+M)*S,s[7]=0,s[8]=(m+v)*T,s[9]=(g-M)*T,s[10]=(1-(u+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);let h=1/r,f=1/o,d=1/a;return Sn.elements[0]*=h,Sn.elements[1]*=h,Sn.elements[2]*=h,Sn.elements[4]*=f,Sn.elements[5]*=f,Sn.elements[6]*=f,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=qn){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),l,m;if(a===qn)l=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ao)l=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=qn){let c=this.elements,h=1/(e-t),f=1/(n-s),d=1/(o-r),u=(e+t)*h,l=(n+s)*f,m,_;if(a===qn)m=(o+r)*d,_=-2*d;else if(a===ao)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new I,Sn=new re,Gd=new I(0,0,0),Wd=new I(1,1,1),ci=new I,Fr=new I,on=new I,dh=new re,ph=new Ae,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],f=s[9],d=s[2],u=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ph.setFromEuler(this),this.setFromQuaternion(ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xd=0,mh=new I,os=new Ae,kn=new re,Nr=new I,qs=new I,qd=new I,Yd=new Ae,gh=new I(1,0,0),_h=new I(0,1,0),xh=new I(0,0,1),yh={type:"added"},Zd={type:"removed"},as={type:"childadded",child:null},ga={type:"childremoved",child:null},$e=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Un,n=new Ae,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new te}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(gh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return mh.copy(t).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(qs,Nr,this.up):kn.lookAt(Nr,qs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(kn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zd),ga.child=t,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),f=o(t.images),d=o(t.shapes),u=o(t.skeletons),l=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),l.length>0&&(n.animations=l),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let h in a){let f=a[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new I(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new I,Vn=new I,_a=new I,Hn=new I,cs=new I,ls=new I,vh=new I,xa=new I,ya=new I,va=new I,Ma=new fe,ba=new fe,Sa=new fe,Oi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Vn.subVectors(n,e),_a.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(Vn),c=wn.dot(_a),h=Vn.dot(Vn),f=Vn.dot(_a),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,l=(h*c-a*f)*u,m=(o*f-a*c)*u;return r.set(1-l-m,m,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(o,Hn.y),c.addScaledVector(a,Hn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ma.setScalar(0),ba.setScalar(0),Sa.setScalar(0),Ma.fromBufferAttribute(t,e),ba.fromBufferAttribute(t,n),Sa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ma,r.x),o.addScaledVector(ba,r.y),o.addScaledVector(Sa,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Vn.subVectors(t,e),wn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),wn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,n),ls.subVectors(r,n),xa.subVectors(t,n);let c=cs.dot(xa),h=ls.dot(xa);if(c<=0&&h<=0)return e.copy(n);ya.subVectors(t,s);let f=cs.dot(ya),d=ls.dot(ya);if(f>=0&&d<=f)return e.copy(s);let u=c*d-f*h;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(cs,o);va.subVectors(t,r);let l=cs.dot(va),m=ls.dot(va);if(m>=0&&l<=m)return e.copy(r);let _=l*h-c*m;if(_<=0&&h>=0&&m<=0)return a=h/(h-m),e.copy(n).addScaledVector(ls,a);let g=f*m-l*d;if(g<=0&&d-f>=0&&l-m>=0)return vh.subVectors(r,s),a=(d-f)/(d-f+(l-m)),e.copy(s).addScaledVector(vh,a);let p=1/(g+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(cs,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Br={h:0,s:0,l:0};function wa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=_l(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wa(o,r,t+1/3),this.g=wa(o,r,t),this.b=wa(o,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return le.fromWorkingColorSpace(Ze.copy(this),t),Math.round(ze(Ze.r*255,0,255))*65536+Math.round(ze(Ze.g*255,0,255))*256+Math.round(ze(Ze.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,f=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=f<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ie){le.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Br);let n=Qs(li.h,Br.h,e),s=Qs(li.s,Br.s,e),r=Qs(li.l,Br.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Pt;Pt.NAMES=Tu;var $d=0,xi=class extends gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Mi(),this.name="",this.blending=_s,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ha,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},hn=class extends xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new I,Or=new ht,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ih&&(t.usage=this.usage),t}};var po=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mo=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jd=0,gn=new re,Ta=new $e,hs=new I,an=new _i,Ys=new _i,Oe=new I,be=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?mo:po)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(an.min,Ys.min),an.expandByPoint(Oe),Oe.addVectors(an.max,Ys.max),an.expandByPoint(Oe)):(an.expandByPoint(Ys.min),an.expandByPoint(Ys.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)Oe.fromBufferAttribute(a,h),c&&(hs.fromBufferAttribute(t,h),Oe.add(hs)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new I,c[A]=new I;let h=new I,f=new I,d=new I,u=new ht,l=new ht,m=new ht,_=new I,g=new I;function p(A,b,x){h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,b),d.fromBufferAttribute(n,x),u.fromBufferAttribute(r,A),l.fromBufferAttribute(r,b),m.fromBufferAttribute(r,x),f.sub(h),d.sub(h),l.sub(u),m.sub(u);let C=1/(l.x*m.y-m.x*l.y);isFinite(C)&&(_.copy(f).multiplyScalar(m.y).addScaledVector(d,-l.y).multiplyScalar(C),g.copy(d).multiplyScalar(l.x).addScaledVector(f,-m.x).multiplyScalar(C),a[A].add(_),a[b].add(_),a[x].add(_),c[A].add(g),c[b].add(g),c[x].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,b=M.length;A<b;++A){let x=M[A],C=x.start,R=x.count;for(let D=C,L=C+R;D<L;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new I,y=new I,F=new I,S=new I;function T(A){F.fromBufferAttribute(s,A),S.copy(F);let b=a[A];v.copy(b),v.sub(F.multiplyScalar(F.dot(b))).normalize(),y.crossVectors(S,b);let C=y.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,b=M.length;A<b;++A){let x=M[A],C=x.start,R=x.count;for(let D=C,L=C+R;D<L;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,l=n.count;u<l;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,h=new I,f=new I,d=new I;if(t)for(let u=0,l=t.count;u<l;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),a.add(f),c.add(f),h.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,l=e.count;u<l;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){let h=a.array,f=a.itemSize,d=a.normalized,u=new h.constructor(c.length*f),l=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?l=c[_]*a.data.stride+a.offset:l=c[_]*f;for(let p=0;p<f;p++)u[m++]=h[l++]}return new ge(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let f=0,d=h.length;f<d;f++){let u=h[f],l=t(u,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let d=0,u=h.length;d<u;d++){let l=h[d];f.push(l.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],d=r[h];for(let u=0,l=d.length;u<l;u++)f.push(d[u].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,f=o.length;h<f;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mh=new re,Di=new uo,zr=new Hi,bh=new I,kr=new I,Vr=new I,Hr=new I,Aa=new I,Gr=new I,Sh=new I,Wr=new I,we=class extends $e{constructor(t=new be,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=a[c],d=r[c];f!==0&&(Aa.fromBufferAttribute(d,t),o?Gr.addScaledVector(Aa,f):Gr.addScaledVector(Aa.sub(e),f))}e.add(Gr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(zr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(zr,bh)===null||Di.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Mh.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,l.start),v=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let y=M,F=v;y<F;y+=3){let S=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);s=Xr(this,p,t,n,h,f,d,S,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,l.start),_=Math.min(a.count,l.start+l.count);for(let g=m,p=_;g<p;g+=3){let M=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=Xr(this,o,t,n,h,f,d,M,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,l.start),v=Math.min(c.count,Math.min(g.start+g.count,l.start+l.count));for(let y=M,F=v;y<F;y+=3){let S=y,T=y+1,A=y+2;s=Xr(this,p,t,n,h,f,d,S,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,l.start),_=Math.min(c.count,l.start+l.count);for(let g=m,p=_;g<p;g+=3){let M=g,v=g+1,y=g+2;s=Xr(this,o,t,n,h,f,d,M,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Kd(i,t,e,n,s,r,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===mi,a),c===null)return null;Wr.copy(a),Wr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Wr);return h<e.near||h>e.far?null:{distance:h,point:Wr.clone(),object:i}}function Xr(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,kr),i.getVertexPosition(c,Vr),i.getVertexPosition(h,Hr);let f=Kd(i,t,e,n,kr,Vr,Hr,Sh);if(f){let d=new I;Oi.getBarycoord(Sh,kr,Vr,Hr,d),s&&(f.uv=Oi.getInterpolatedAttribute(s,a,c,h,d,new ht)),r&&(f.uv1=Oi.getInterpolatedAttribute(r,a,c,h,d,new ht)),o&&(f.normal=Oi.getInterpolatedAttribute(o,a,c,h,d,new I),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new I,materialIndex:0};Oi.getNormal(kr,Vr,Hr,u.normal),f.face=u,f.barycoord=d}return f}var $n=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],f=[],d=[],u=0,l=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function m(_,g,p,M,v,y,F,S,T,A,b){let x=y/T,C=F/A,R=y/2,D=F/2,L=S/2,V=T+1,B=A+1,J=0,W=0,tt=new I;for(let ut=0;ut<B;ut++){let nt=ut*C-D;for(let Mt=0;Mt<V;Mt++){let ot=Mt*x-R;tt[_]=ot*M,tt[g]=nt*v,tt[p]=L,h.push(tt.x,tt.y,tt.z),tt[_]=0,tt[g]=0,tt[p]=S>0?1:-1,f.push(tt.x,tt.y,tt.z),d.push(Mt/T),d.push(1-ut/A),J+=1}}for(let ut=0;ut<A;ut++)for(let nt=0;nt<T;nt++){let Mt=u+nt+V*ut,ot=u+nt+V*(ut+1),X=u+(nt+1)+V*(ut+1),j=u+(nt+1)+V*ut;c.push(Mt,ot,j),c.push(ot,X,j),W+=6}a.addGroup(l,W,b),l+=W,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function Qd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var jd={clone:As,merge:Qe},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},go=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new I,wh=new ht,Th=new ht,He=class extends go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,wh,Th),e.subVectors(Th,wh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,fs=1,Rc=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(us,fs,t,e);s.layers=this.layers,this.add(s);let r=new He(us,fs,t,e);r.layers=this.layers,this.add(r);let o=new He(us,fs,t,e);o.layers=this.layers,this.add(o);let a=new He(us,fs,t,e);a.layers=this.layers,this.add(a);let c=new He(us,fs,t,e);c.layers=this.layers,this.add(c);let h=new He(us,fs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,f]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,u,l),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},_o=class extends en{constructor(t,e,n,s,r,o,a,c,h,f){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,s,r,o,a,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ic=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:fi});r.uniforms.tEquirect.value=e;let o=new we(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=cn),new Rc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ea=new I,np=new I,ip=new te,Wn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ea.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ea),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ip.getNormalMatrix(t),s=this.coplanarPoint(Ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Hi,qr=new I,rr=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],f=s[5],d=s[6],u=s[7],l=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-r,u-h,g-l,y-p).normalize(),n[1].setComponents(c+r,u+h,g+l,y+p).normalize(),n[2].setComponents(c+o,u+f,g+m,y+M).normalize(),n[3].setComponents(c-o,u-f,g-m,y-M).normalize(),n[4].setComponents(c-a,u-d,g-_,y-v).normalize(),e===qn)n[5].setComponents(c+a,u+d,g+_,y+v).normalize();else if(e===ao)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Eu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sp(i){let t=new WeakMap;function e(a,c){let h=a.array,f=a.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,f);else{d.sort((l,m)=>l.start-m.start);let u=0;for(let l=1;l<d.length;l++){let m=d[u],_=d[l];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let l=0,m=d.length;l<m;l++){let _=d[l];i.bufferSubData(h,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Fn=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,f=c+1,d=t/a,u=e/c,l=[],m=[],_=[],g=[];for(let p=0;p<f;p++){let M=p*u-o;for(let v=0;v<h;v++){let y=v*d-r;m.push(y,-M,0),_.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let v=M+h*p,y=M+h*(p+1),F=M+1+h*(p+1),S=M+1+h*p;l.push(v,y,S),l.push(y,F,S)}this.setIndex(l),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,S0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,P0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,N0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:rp,alphahash_pars_fragment:op,alphamap_fragment:ap,alphamap_pars_fragment:cp,alphatest_fragment:lp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:fp,batching_pars_vertex:dp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:_p,iridescence_fragment:xp,bumpmap_pars_fragment:yp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Sp,color_fragment:wp,color_pars_fragment:Tp,color_pars_vertex:Ap,color_vertex:Ep,common:Cp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Pp,displacementmap_vertex:Dp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Up,colorspace_fragment:Fp,colorspace_pars_fragment:Np,envmap_fragment:Bp,envmap_common_pars_fragment:Op,envmap_pars_fragment:zp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:Kp,envmap_vertex:Vp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:$p,lights_pars_begin:Jp,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:fm,map_particle_fragment:dm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:_m,morphcolor_vertex:xm,morphnormal_vertex:ym,morphtarget_pars_vertex:vm,morphtarget_vertex:Mm,normal_fragment_begin:bm,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:Tm,normal_vertex:Am,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Pm,opaque_fragment:Dm,packing:Lm,premultiplied_alpha_fragment:Um,project_vertex:Fm,dithering_fragment:Nm,dithering_pars_fragment:Bm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Vm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:$m,tonemapping_fragment:Jm,tonemapping_pars_fragment:Km,transmission_fragment:Qm,transmission_pars_fragment:jm,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:r0,backgroundCube_vert:o0,backgroundCube_frag:a0,cube_vert:c0,cube_frag:l0,depth_vert:h0,depth_frag:u0,distanceRGBA_vert:f0,distanceRGBA_frag:d0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:_0,meshbasic_vert:x0,meshbasic_frag:y0,meshlambert_vert:v0,meshlambert_frag:M0,meshmatcap_vert:b0,meshmatcap_frag:S0,meshnormal_vert:w0,meshnormal_frag:T0,meshphong_vert:A0,meshphong_frag:E0,meshphysical_vert:C0,meshphysical_frag:R0,meshtoon_vert:I0,meshtoon_frag:P0,points_vert:D0,points_frag:L0,shadow_vert:U0,shadow_frag:F0,sprite_vert:N0,sprite_frag:B0},bt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Dn={basic:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Qe([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Qe([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Qe([bt.points,bt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Qe([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Qe([bt.common,bt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Qe([bt.sprite,bt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Qe([bt.common,bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Qe([bt.lights,bt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Dn.physical={uniforms:Qe([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Yr={r:0,b:0,g:0},Ui=new Un,O0=new re;function z0(i,t,e,n,s,r,o){let a=new Pt(0),c=r===!0?0:1,h,f,d=null,u=0,l=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1,y=m(M);y===null?p(a,c):y&&y.isColor&&(p(y,1),v=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Uo)?(f===void 0&&(f=new we(new $n(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:As(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(F,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ui.copy(v.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(Ui)),f.material.toneMapped=le.getTransfer(y.colorSpace)!==me,(d!==y||u!==y.version||l!==i.toneMapping)&&(f.material.needsUpdate=!0,d=y,u=y.version,l=i.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new we(new Fn(2,2),new un({name:"BackgroundMaterial",uniforms:As(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=le.getTransfer(y.colorSpace)!==me,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,l=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function p(M,v){M.getRGB(Yr,Au(i)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g}}function k0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(x,C,R,D,L){let V=!1,B=d(D,R,C);r!==B&&(r=B,h(r.object)),V=l(x,D,R,L),V&&m(x,D,R,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(x,C,R,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function h(x){return i.bindVertexArray(x)}function f(x){return i.deleteVertexArray(x)}function d(x,C,R){let D=R.wireframe===!0,L=n[x.id];L===void 0&&(L={},n[x.id]=L);let V=L[C.id];V===void 0&&(V={},L[C.id]=V);let B=V[D];return B===void 0&&(B=u(c()),V[D]=B),B}function u(x){let C=[],R=[],D=[];for(let L=0;L<e;L++)C[L]=0,R[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:D,object:x,attributes:{},index:null}}function l(x,C,R,D){let L=r.attributes,V=C.attributes,B=0,J=R.getAttributes();for(let W in J)if(J[W].location>=0){let ut=L[W],nt=V[W];if(nt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor)),ut===void 0||ut.attribute!==nt||nt&&ut.data!==nt.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function m(x,C,R,D){let L={},V=C.attributes,B=0,J=R.getAttributes();for(let W in J)if(J[W].location>=0){let ut=V[W];ut===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(ut=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(ut=x.instanceColor));let nt={};nt.attribute=ut,ut&&ut.data&&(nt.data=ut.data),L[W]=nt,B++}r.attributes=L,r.attributesNum=B,r.index=D}function _(){let x=r.newAttributes;for(let C=0,R=x.length;C<R;C++)x[C]=0}function g(x){p(x,0)}function p(x,C){let R=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;R[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),L[x]!==C&&(i.vertexAttribDivisor(x,C),L[x]=C)}function M(){let x=r.newAttributes,C=r.enabledAttributes;for(let R=0,D=C.length;R<D;R++)C[R]!==x[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function v(x,C,R,D,L,V,B){B===!0?i.vertexAttribIPointer(x,C,R,L,V):i.vertexAttribPointer(x,C,R,D,L,V)}function y(x,C,R,D){_();let L=D.attributes,V=R.getAttributes(),B=C.defaultAttributeValues;for(let J in V){let W=V[J];if(W.location>=0){let tt=L[J];if(tt===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(tt=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(tt=x.instanceColor)),tt!==void 0){let ut=tt.normalized,nt=tt.itemSize,Mt=t.get(tt);if(Mt===void 0)continue;let ot=Mt.buffer,X=Mt.type,j=Mt.bytesPerElement,pt=X===i.INT||X===i.UNSIGNED_INT||tt.gpuType===hl;if(tt.isInterleavedBufferAttribute){let at=tt.data,It=at.stride,kt=tt.offset;if(at.isInstancedInterleavedBuffer){for(let zt=0;zt<W.locationSize;zt++)p(W.location+zt,at.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let zt=0;zt<W.locationSize;zt++)g(W.location+zt);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let zt=0;zt<W.locationSize;zt++)v(W.location+zt,nt/W.locationSize,X,ut,It*j,(kt+nt/W.locationSize*zt)*j,pt)}else{if(tt.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)p(W.location+at,tt.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let at=0;at<W.locationSize;at++)g(W.location+at);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let at=0;at<W.locationSize;at++)v(W.location+at,nt/W.locationSize,X,ut,nt*j,nt/W.locationSize*at*j,pt)}}else if(B!==void 0){let ut=B[J];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(W.location,ut);break;case 3:i.vertexAttrib3fv(W.location,ut);break;case 4:i.vertexAttrib4fv(W.location,ut);break;default:i.vertexAttrib1fv(W.location,ut)}}}}M()}function F(){A();for(let x in n){let C=n[x];for(let R in C){let D=C[R];for(let L in D)f(D[L].object),delete D[L];delete C[R]}delete n[x]}}function S(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let R in C){let D=C[R];for(let L in D)f(D[L].object),delete D[L];delete C[R]}delete n[x.id]}function T(x){for(let C in n){let R=n[C];if(R[x.id]===void 0)continue;let D=R[x.id];for(let L in D)f(D[L].object),delete D[L];delete R[x.id]}}function A(){b(),o=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function V0(i,t,e){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),e.update(f,n,1)}function o(h,f,d){d!==0&&(i.drawArraysInstanced(n,h,f,d),e.update(f,n,d))}function a(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,d);let l=0;for(let m=0;m<d;m++)l+=f[m];e.update(l,n,1)}function c(h,f,d,u){if(d===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let m=0;m<h.length;m++)o(h[m],f[m],u[m]);else{l.multiDrawArraysInstancedWEBGL(n,h,0,f,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=f[_]*u[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function H0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==_n&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ln&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:l,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:F,maxSamples:S}}function G0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Wn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let l=d.length!==0||u||n!==0||s;return s=u,n=d.length,l},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=f(d,u,0)},this.setState=function(d,u,l){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?f(null):h();else{let M=r?0:n,v=M*4,y=p.clippingState||null;c.value=y,y=f(m,u,v,l);for(let F=0;F!==v;++F)y[F]=e[F];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,u,l,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=l+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=l;v!==_;++v,y+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function W0(i){let t=new WeakMap;function e(o,a){return a===Ja?o.mapping=bs:a===Ka&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ja||a===Ka)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Ic(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xo=class extends go{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,Ah=[.125,.215,.35,.446,.526,.582],zi=20,Ca=new xo,Eh=new Pt,Ra=null,Ia=0,Pa=0,Da=!1,Ni=(1+Math.sqrt(5))/2,ds=1/Ni,Ch=[new I(-Ni,ds,0),new I(Ni,ds,0),new I(-ds,0,Ni),new I(ds,0,Ni),new I(0,Ni,-ds),new I(0,Ni,ds),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ra=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,Ia,Pa),this._renderer.xr.enabled=Da,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:xr,format:_n,colorSpace:Ds,depthBuffer:!1},s=Rh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X0(r)),this._blurMaterial=q0(r,t,e)}return s}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,s){let a=new He(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Eh),f.toneMapping=di,f.autoClear=!1;let l=new hn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new we(new $n,l),_=!1,g=t.background;g?g.isColor&&(l.color.copy(g),t.background=null,_=!0):(l.color.copy(Eh),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let v=this._cubeSize;Zr(s,M*v,p>2?v:0,v,v),f.setRenderTarget(s),_&&f.render(m,a),f.render(t,a)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bs||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Zr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ca)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ch[(s-r-1)%Ch.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new we(this._lodPlanes[s],h),u=h.uniforms,l=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*zi-1),_=r/m,g=isFinite(r)?1+Math.floor(f*_):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);let p=[],M=0;for(let T=0;T<zi;++T){let A=T/_,b=Math.exp(-A*A/2);p.push(b),T===0?M+=b:T<g&&(M+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let y=this._sizeLods[s],F=3*y*(s>v-ms?s-v+ms:0),S=4*(this._cubeSize-y);Zr(e,F,S,3*y,2*y),c.setRenderTarget(e),c.render(d,Ca)}};function X0(i){let t=[],e=[],n=[],s=i,r=i-ms+1+Ah.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ms?c=Ah[o-i+ms-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),f=-h,d=1+h,u=[f,f,d,f,d,d,f,f,d,d,f,d],l=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*l),v=new Float32Array(g*m*l),y=new Float32Array(p*m*l);for(let S=0;S<l;S++){let T=S%3*2/3-1,A=S>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];M.set(b,_*m*S),v.set(u,g*m*S);let x=[S,S,S,S,S,S];y.set(x,p*m*S)}let F=new be;F.setAttribute("position",new ge(M,_)),F.setAttribute("uv",new ge(v,g)),F.setAttribute("faceIndex",new ge(y,p)),t.push(F),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rh(i,t,e){let n=new Tn(i,t,e);return n.texture.mapping=Uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function q0(i,t,e){let n=new Float32Array(zi),s=new I(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ih(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ph(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function xl(){return`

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
	`}function Y0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Ja||c===Ka,f=c===bs||c===Ss;if(h||f){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new yo(i)),d=h?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let l=a.image;return h&&l&&l.height>0||f&&l&&s(l)?(e===null&&(e=new yo(i)),d=h?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let f=0;f<h;f++)a[f]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Z0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $0(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];let l=r.get(u);l&&(t.remove(l),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let l=d.morphAttributes;for(let m in l){let _=l[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],i.ARRAY_BUFFER)}}function h(d){let u=[],l=d.index,m=d.attributes.position,_=0;if(l!==null){let M=l.array;_=l.version;for(let v=0,y=M.length;v<y;v+=3){let F=M[v+0],S=M[v+1],T=M[v+2];u.push(F,S,S,T,T,F)}}else if(m!==void 0){let M=m.array;_=m.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let F=v+0,S=v+1,T=v+2;u.push(F,S,S,T,T,F)}}else return;let g=new(wu(u)?mo:po)(u,1);g.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function f(d){let u=r.get(d);if(u){let l=d.index;l!==null&&u.version<l.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function J0(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,l){i.drawElements(n,l,r,u*o),e.update(l,n,1)}function h(u,l,m){m!==0&&(i.drawElementsInstanced(n,l,r,u*o,m),e.update(l,n,m))}function f(u,l,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=l[p];e.update(g,n,1)}function d(u,l,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)h(u[p]/o,l[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,r,u,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=l[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function K0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Q0(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,c){let h=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==d){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let l=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;l===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,F=1;y>t.maxTextureSize&&(F=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*F*4*d),T=new ho(S,y,F,d);T.type=Ln,T.needsUpdate=!0;let A=v*4;for(let x=0;x<d;x++){let C=g[x],R=p[x],D=M[x],L=y*F*4*x;for(let V=0;V<C.count;V++){let B=V*A;l===!0&&(s.fromBufferAttribute(C,V),S[L+B+0]=s.x,S[L+B+1]=s.y,S[L+B+2]=s.z,S[L+B+3]=0),m===!0&&(s.fromBufferAttribute(R,V),S[L+B+4]=s.x,S[L+B+5]=s.y,S[L+B+6]=s.z,S[L+B+7]=0),_===!0&&(s.fromBufferAttribute(D,V),S[L+B+8]=s.x,S[L+B+9]=s.y,S[L+B+10]=s.z,S[L+B+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new ht(y,F)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let _=0;_<h.length;_++)l+=h[_];let m=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function j0(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var vo=class extends en{constructor(t,e,n,s,r,o,a,c,h,f=xs){if(f!==xs&&f!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===xs&&(n=Vi),n===void 0&&f===Ts&&(n=ws),super(null,s,r,o,a,c,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Cu=new en,Dh=new vo(1,1),Ru=new ho,Iu=new Cc,Pu=new _o,Lh=[],Uh=[],Fh=new Float32Array(16),Nh=new Float32Array(9),Bh=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function No(i,t){let e=Uh[t];e===void 0&&(e=new Int32Array(t),Uh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Fe(e,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),Ne(e,n)}}function rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Fe(e,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),Ne(e,n)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Fe(e,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Ne(e,n)}}function ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dh.compareFunction=bu,r=Dh):r=Cu,e.setTexture2D(t||r,s)}function gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Iu,s)}function _g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pu,s)}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ru,s)}function yg(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}function vg(i,t){i.uniform1fv(this.addr,t)}function Mg(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function bg(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function Sg(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function wg(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tg(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ag(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Eg(i,t){i.uniform1iv(this.addr,t)}function Cg(i,t){i.uniform2iv(this.addr,t)}function Rg(i,t){i.uniform3iv(this.addr,t)}function Ig(i,t){i.uniform4iv(this.addr,t)}function Pg(i,t){i.uniform1uiv(this.addr,t)}function Dg(i,t){i.uniform2uiv(this.addr,t)}function Lg(i,t){i.uniform3uiv(this.addr,t)}function Ug(i,t){i.uniform4uiv(this.addr,t)}function Fg(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cu,r[o])}function Ng(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Iu,r[o])}function Bg(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pu,r[o])}function Og(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ru,r[o])}function zg(i){switch(i){case 5126:return vg;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Eg;case 35667:case 35671:return Cg;case 35668:case 35672:return Rg;case 35669:case 35673:return Ig;case 5125:return Pg;case 36294:return Dg;case 36295:return Lg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Og}}var Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yg(e.type)}},Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}},Lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},La=/(\w+)(\])?(\[|\.)?/g;function Oh(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){let n=i.name,s=n.length;for(La.lastIndex=0;;){let r=La.exec(n),o=La.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Oh(e,h===void 0?new Pc(a,i,t):new Dc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Lc(a),Oh(e,d)),e=d}}}var vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function zh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vg=37297,Hg=0;function Gg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kh=new te;function Wg(i){le._getMatrix(kh,le.workingColorSpace,i);let t=`mat3( ${kh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Fo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Gg(i.getShaderSource(t),o)}else return s}function Xg(i,t){let e=Wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qg(i,t){let e;switch(t){case nd:e="Linear";break;case id:e="Reinhard";break;case sd:e="Cineon";break;case rd:e="ACESFilmic";break;case ad:e="AgX";break;case ll:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $r=new I;function Yg(){le.getLuminanceCoefficients($r);let i=$r.x.toFixed(4),t=$r.y.toFixed(4),e=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function $g(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Js(i){return i!==""}function Hh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(Kg,jg)}var Qg=new Map;function jg(i,t){let e=ne[t];if(e===void 0){let n=Qg.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uc(e)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(i){return i.replace(t_,e_)}function e_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function n_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function i_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case Ss:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function r_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hu:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case ed:t="ENVMAP_BLENDING_ADD";break}return t}function o_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function a_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=n_(e),h=i_(e),f=s_(e),d=r_(e),u=o_(e),l=Zg(e),m=$g(r),_=s.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Js).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(g=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?ne.tonemapping_pars_fragment:"",e.toneMapping!==di?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),o=Uc(o),o=Hh(o,e),o=Gh(o,e),a=Uc(a),a=Hh(a,e),a=Gh(a,e),o=Wh(o),a=Wh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+g+o,y=M+p+a,F=zh(s,s.VERTEX_SHADER,v),S=zh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,F),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(F).trim(),L=s.getShaderInfoLog(S).trim(),V=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,F,S);else{let J=Vh(s,F,"vertex"),W=Vh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+J+`
`+W)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(D===""||L==="")&&(B=!1);B&&(C.diagnostics={runnable:V,programLog:R,vertexShader:{log:D,prefix:g},fragmentShader:{log:L,prefix:p}})}s.deleteShader(F),s.deleteShader(S),A=new vs(s,_),b=Jg(s,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,Vg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=S,this}var c_=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nc(t),e.set(t,n)),n}},Nc=class{constructor(t){this.id=c_++,this.code=t,this.usedTimes=0}};function l_(i,t,e,n,s,r,o){let a=new fo,c=new Fc,h=new Set,f=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,l=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return h.add(b),b===0?"uv":`uv${b}`}function g(b,x,C,R,D){let L=R.fog,V=D.geometry,B=b.isMeshStandardMaterial?R.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),W=J&&J.mapping===Uo?J.image.height:null,tt=m[b.type];b.precision!==null&&(l=s.getMaxPrecision(b.precision),l!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",l,"instead."));let ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,nt=ut!==void 0?ut.length:0,Mt=0;V.morphAttributes.position!==void 0&&(Mt=1),V.morphAttributes.normal!==void 0&&(Mt=2),V.morphAttributes.color!==void 0&&(Mt=3);let ot,X,j,pt;if(tt){let Et=Dn[tt];ot=Et.vertexShader,X=Et.fragmentShader}else ot=b.vertexShader,X=b.fragmentShader,c.update(b),j=c.getVertexShaderID(b),pt=c.getFragmentShaderID(b);let at=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,zt=D.isBatchedMesh===!0,Kt=!!b.map,et=!!b.matcap,lt=!!J,U=!!b.aoMap,Ct=!!b.lightMap,rt=!!b.bumpMap,_t=!!b.normalMap,ft=!!b.displacementMap,Dt=!!b.emissiveMap,dt=!!b.metalnessMap,P=!!b.roughnessMap,w=b.anisotropy>0,G=b.clearcoat>0,N=b.dispersion>0,Z=b.iridescence>0,q=b.sheen>0,gt=b.transmission>0,ct=w&&!!b.anisotropyMap,xt=G&&!!b.clearcoatMap,wt=G&&!!b.clearcoatNormalMap,st=G&&!!b.clearcoatRoughnessMap,Tt=Z&&!!b.iridescenceMap,Nt=Z&&!!b.iridescenceThicknessMap,Lt=q&&!!b.sheenColorMap,vt=q&&!!b.sheenRoughnessMap,$t=!!b.specularMap,qt=!!b.specularColorMap,Vt=!!b.specularIntensityMap,O=gt&&!!b.transmissionMap,yt=gt&&!!b.thicknessMap,K=!!b.gradientMap,it=!!b.alphaMap,At=b.alphaTest>0,H=!!b.alphaHash,Q=!!b.extensions,Rt=di;b.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let Ht={shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:ot,fragmentShader:X,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:l,batching:zt,batchingColor:zt&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ds,alphaToCoverage:!!b.alphaToCoverage,map:Kt,matcap:et,envMap:lt,envMapMode:lt&&J.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:Ct,bumpMap:rt,normalMap:_t,displacementMap:u&&ft,emissiveMap:Dt,normalMapObjectSpace:_t&&b.normalMapType===fd,normalMapTangentSpace:_t&&b.normalMapType===gl,metalnessMap:dt,roughnessMap:P,anisotropy:w,anisotropyMap:ct,clearcoat:G,clearcoatMap:xt,clearcoatNormalMap:wt,clearcoatRoughnessMap:st,dispersion:N,iridescence:Z,iridescenceMap:Tt,iridescenceThicknessMap:Nt,sheen:q,sheenColorMap:Lt,sheenRoughnessMap:vt,specularMap:$t,specularColorMap:qt,specularIntensityMap:Vt,transmission:gt,transmissionMap:O,thicknessMap:yt,gradientMap:K,opaque:b.transparent===!1&&b.blending===_s&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:At,alphaHash:H,combine:b.combine,mapUv:Kt&&_(b.map.channel),aoMapUv:U&&_(b.aoMap.channel),lightMapUv:Ct&&_(b.lightMap.channel),bumpMapUv:rt&&_(b.bumpMap.channel),normalMapUv:_t&&_(b.normalMap.channel),displacementMapUv:ft&&_(b.displacementMap.channel),emissiveMapUv:Dt&&_(b.emissiveMap.channel),metalnessMapUv:dt&&_(b.metalnessMap.channel),roughnessMapUv:P&&_(b.roughnessMap.channel),anisotropyMapUv:ct&&_(b.anisotropyMap.channel),clearcoatMapUv:xt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:wt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(b.sheenRoughnessMap.channel),specularMapUv:$t&&_(b.specularMap.channel),specularColorMapUv:qt&&_(b.specularColorMap.channel),specularIntensityMapUv:Vt&&_(b.specularIntensityMap.channel),transmissionMapUv:O&&_(b.transmissionMap.channel),thicknessMapUv:yt&&_(b.thicknessMap.channel),alphaMapUv:it&&_(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(_t||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Kt||it),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Mt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Kt&&b.map.isVideoTexture===!0&&le.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&le.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ke,flipSided:b.side===Ve,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Q&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&b.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ht.vertexUv1s=h.has(1),Ht.vertexUv2s=h.has(2),Ht.vertexUv3s=h.has(3),h.clear(),Ht}function p(b){let x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)x.push(C),x.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(M(x,b),v(x,b),x.push(i.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function M(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function v(b,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let x=m[b.type],C;if(x){let R=Dn[x];C=jd.clone(R.uniforms)}else C=b.uniforms;return C}function F(b,x){let C;for(let R=0,D=f.length;R<D;R++){let L=f[R];if(L.cacheKey===x){C=L,++C.usedTimes;break}}return C===void 0&&(C=new a_(i,x,b,r),f.push(C)),C}function S(b){if(--b.usedTimes===0){let x=f.indexOf(b);f[x]=f[f.length-1],f.pop(),b.destroy()}}function T(b){c.remove(b)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:F,releaseProgram:S,releaseShaderCache:T,programs:f,dispose:A}}function h_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function u_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,l,m,_,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:l,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=l,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function a(d,u,l,m,_,g){let p=o(d,u,l,m,_,g);l.transmission>0?n.push(p):l.transparent===!0?s.push(p):e.push(p)}function c(d,u,l,m,_,g){let p=o(d,u,l,m,_,g);l.transmission>0?n.unshift(p):l.transparent===!0?s.unshift(p):e.unshift(p)}function h(d,u){e.length>1&&e.sort(d||u_),n.length>1&&n.sort(u||qh),s.length>1&&s.sort(u||qh)}function f(){for(let d=t,u=i.length;d<u;d++){let l=i[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:h}}function f_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yh,i.set(n,[o])):s>=r.length?(o=new Yh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function d_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Pt};break;case"SpotLight":e={position:new I,direction:new I,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m_=0;function g_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function __(i){let t=new d_,e=p_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new I);let s=new I,r=new re,o=new re;function a(h){let f=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let l=0,m=0,_=0,g=0,p=0,M=0,v=0,y=0,F=0,S=0,T=0;h.sort(g_);for(let b=0,x=h.length;b<x;b++){let C=h[b],R=C.color,D=C.intensity,L=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=R.r*D,d+=R.g*D,u+=R.b*D;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],D);T++}else if(C.isDirectionalLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,W=e.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[l]=W,n.directionalShadowMap[l]=V,n.directionalShadowMatrix[l]=C.shadow.matrix,M++}n.directional[l]=B,l++}else if(C.isSpotLight){let B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(R).multiplyScalar(D),B.distance=L,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[_]=B;let J=C.shadow;if(C.map&&(n.spotLightMap[F]=C.map,F++,J.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[_]=J.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=V,y++}_++}else if(C.isRectAreaLight){let B=t.get(C);B.color.copy(R).multiplyScalar(D),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=B,g++}else if(C.isPointLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let J=C.shadow,W=e.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=C.shadow.matrix,v++}n.point[m]=B,m++}else if(C.isHemisphereLight){let B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(D),B.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.directionalLength!==l||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==F||A.numLightProbes!==T)&&(n.directional.length=l,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+F-S,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=l,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=F,A.numLightProbes=T,n.version=m_++)}function c(h,f){let d=0,u=0,l=0,m=0,_=0,g=f.matrixWorldInverse;for(let p=0,M=h.length;p<M;p++){let v=h[p];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isSpotLight){let y=n.spot[l];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),l++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Zh(i){let t=new __(i),e=[],n=[];function s(f){h.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function x_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zh(i),t.set(s,[a])):r>=o.length?(a=new Zh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bc=class extends xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oc=class extends xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`;function M_(i,t,e){let n=new rr,s=new ht,r=new ht,o=new fe,a=new Bc({depthPacking:ud}),c=new Oc,h={},f=e.maxTextureSize,d={[mi]:Ve,[Ve]:mi,[ke]:ke},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:y_,fragmentShader:v_}),l=u.clone();l.defines.HORIZONTAL_PASS=1;let m=new be;m.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new we(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let p=this.type;this.render=function(S,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(fi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=p!==Gn&&this.type===Gn,L=p===Gn&&this.type!==Gn;for(let V=0,B=S.length;V<B;V++){let J=S[V],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let tt=W.getFrameExtents();if(s.multiply(tt),r.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y)),W.map===null||D===!0||L===!0){let nt=this.type!==Gn?{minFilter:ln,magFilter:ln}:{};W.map!==null&&W.map.dispose(),W.map=new Tn(s.x,s.y,nt),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ut=W.getViewportCount();for(let nt=0;nt<ut;nt++){let Mt=W.getViewport(nt);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),R.viewport(o),W.updateMatrices(J,nt),n=W.getFrustum(),y(T,A,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Gn&&M(W,A),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,x,C)};function M(S,T){let A=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,l.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,l.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Tn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,A,u,_,null),l.uniforms.shadow_pass.value=S.mapPass.texture,l.uniforms.resolution.value=S.mapSize,l.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,A,l,_,null)}function v(S,T,A,b){let x=null,C=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)x=C;else if(x=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let R=x.uuid,D=T.uuid,L=h[R];L===void 0&&(L={},h[R]=L);let V=L[D];V===void 0&&(V=x.clone(),L[D]=V,T.addEventListener("dispose",F)),x=V}if(x.visible=T.visible,x.wireframe=T.wireframe,b===Gn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let R=i.properties.get(x);R.light=A}return x}function y(S,T,A,b,x){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Gn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let D=t.update(S),L=S.material;if(Array.isArray(L)){let V=D.groups;for(let B=0,J=V.length;B<J;B++){let W=V[B],tt=L[W.materialIndex];if(tt&&tt.visible){let ut=v(S,tt,b,x);S.onBeforeShadow(i,S,T,A,D,ut,W),i.renderBufferDirect(A,null,D,ut,S,W),S.onAfterShadow(i,S,T,A,D,ut,W)}}}else if(L.visible){let V=v(S,L,b,x);S.onBeforeShadow(i,S,T,A,D,V,null),i.renderBufferDirect(A,null,D,V,S,null),S.onAfterShadow(i,S,T,A,D,V,null)}}let R=S.children;for(let D=0,L=R.length;D<L;D++)y(R[D],T,A,b,x)}function F(S){S.target.removeEventListener("dispose",F);for(let A in h){let b=h[A],x=S.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}var b_={[Ga]:Wa,[Xa]:Za,[qa]:$a,[Ms]:Ya,[Wa]:Ga,[Za]:Xa,[$a]:qa,[Ya]:Ms};function S_(i,t){function e(){let O=!1,yt=new fe,K=null,it=new fe(0,0,0,0);return{setMask:function(At){K!==At&&!O&&(i.colorMask(At,At,At,At),K=At)},setLocked:function(At){O=At},setClear:function(At,H,Q,Rt,Ht){Ht===!0&&(At*=Rt,H*=Rt,Q*=Rt),yt.set(At,H,Q,Rt),it.equals(yt)===!1&&(i.clearColor(At,H,Q,Rt),it.copy(yt))},reset:function(){O=!1,K=null,it.set(-1,0,0,0)}}}function n(){let O=!1,yt=!1,K=null,it=null,At=null;return{setReversed:function(H){if(yt!==H){let Q=t.get("EXT_clip_control");yt?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT);let Rt=At;At=null,this.setClear(Rt)}yt=H},getReversed:function(){return yt},setTest:function(H){H?at(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(H){K!==H&&!O&&(i.depthMask(H),K=H)},setFunc:function(H){if(yt&&(H=b_[H]),it!==H){switch(H){case Ga:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=H}},setLocked:function(H){O=H},setClear:function(H){At!==H&&(yt&&(H=1-H),i.clearDepth(H),At=H)},reset:function(){O=!1,K=null,it=null,At=null,yt=!1}}}function s(){let O=!1,yt=null,K=null,it=null,At=null,H=null,Q=null,Rt=null,Ht=null;return{setTest:function(Et){O||(Et?at(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Et){yt!==Et&&!O&&(i.stencilMask(Et),yt=Et)},setFunc:function(Et,Gt,Qt){(K!==Et||it!==Gt||At!==Qt)&&(i.stencilFunc(Et,Gt,Qt),K=Et,it=Gt,At=Qt)},setOp:function(Et,Gt,Qt){(H!==Et||Q!==Gt||Rt!==Qt)&&(i.stencilOp(Et,Gt,Qt),H=Et,Q=Gt,Rt=Qt)},setLocked:function(Et){O=Et},setClear:function(Et){Ht!==Et&&(i.clearStencil(Et),Ht=Et)},reset:function(){O=!1,yt=null,K=null,it=null,At=null,H=null,Q=null,Rt=null,Ht=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,f={},d={},u=new WeakMap,l=[],m=null,_=!1,g=null,p=null,M=null,v=null,y=null,F=null,S=null,T=new Pt(0,0,0),A=0,b=!1,x=null,C=null,R=null,D=null,L=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let tt=null,ut={},nt=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),ot=new fe().fromArray(nt),X=new fe().fromArray(Mt);function j(O,yt,K,it){let At=new Uint8Array(4),H=i.createTexture();i.bindTexture(O,H),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<K;Q++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(yt+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return H}let pt={};pt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(Ms),rt(!1),_t(Zl),at(i.CULL_FACE),U(fi);function at(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function It(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function kt(O,yt){return d[O]!==yt?(i.bindFramebuffer(O,yt),d[O]=yt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=yt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function zt(O,yt){let K=l,it=!1;if(O){K=u.get(yt),K===void 0&&(K=[],u.set(yt,K));let At=O.textures;if(K.length!==At.length||K[0]!==i.COLOR_ATTACHMENT0){for(let H=0,Q=At.length;H<Q;H++)K[H]=i.COLOR_ATTACHMENT0+H;K.length=At.length,it=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,it=!0);it&&i.drawBuffers(K)}function Kt(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let et={[Bi]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};et[zf]=i.MIN,et[kf]=i.MAX;let lt={[Vf]:i.ZERO,[Hf]:i.ONE,[Gf]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[Xf]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[Ha]:i.ONE_MINUS_SRC_ALPHA,[Zf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[Jf]:i.CONSTANT_COLOR,[Kf]:i.ONE_MINUS_CONSTANT_COLOR,[Qf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function U(O,yt,K,it,At,H,Q,Rt,Ht,Et){if(O===fi){_===!0&&(It(i.BLEND),_=!1);return}if(_===!1&&(at(i.BLEND),_=!0),O!==Nf){if(O!==g||Et!==b){if((p!==Bi||y!==Bi)&&(i.blendEquation(i.FUNC_ADD),p=Bi,y=Bi),Et)switch(O){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,v=null,F=null,S=null,T.set(0,0,0),A=0,g=O,b=Et}return}At=At||yt,H=H||K,Q=Q||it,(yt!==p||At!==y)&&(i.blendEquationSeparate(et[yt],et[At]),p=yt,y=At),(K!==M||it!==v||H!==F||Q!==S)&&(i.blendFuncSeparate(lt[K],lt[it],lt[H],lt[Q]),M=K,v=it,F=H,S=Q),(Rt.equals(T)===!1||Ht!==A)&&(i.blendColor(Rt.r,Rt.g,Rt.b,Ht),T.copy(Rt),A=Ht),g=O,b=!1}function Ct(O,yt){O.side===ke?It(i.CULL_FACE):at(i.CULL_FACE);let K=O.side===Ve;yt&&(K=!K),rt(K),O.blending===_s&&O.transparent===!1?U(fi):U(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let it=O.stencilWrite;a.setTest(it),it&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(O){x!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),x=O)}function _t(O){O!==Uf?(at(i.CULL_FACE),O!==C&&(O===Zl?i.cullFace(i.BACK):O===Ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),C=O}function ft(O){O!==R&&(B&&i.lineWidth(O),R=O)}function Dt(O,yt,K){O?(at(i.POLYGON_OFFSET_FILL),(D!==yt||L!==K)&&(i.polygonOffset(yt,K),D=yt,L=K)):It(i.POLYGON_OFFSET_FILL)}function dt(O){O?at(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+V-1),tt!==O&&(i.activeTexture(O),tt=O)}function w(O,yt,K){K===void 0&&(tt===null?K=i.TEXTURE0+V-1:K=tt);let it=ut[K];it===void 0&&(it={type:void 0,texture:void 0},ut[K]=it),(it.type!==O||it.texture!==yt)&&(tt!==K&&(i.activeTexture(K),tt=K),i.bindTexture(O,yt||pt[O]),it.type=O,it.texture=yt)}function G(){let O=ut[tt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function N(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(O){ot.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ot.copy(O))}function vt(O){X.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function $t(O,yt){let K=h.get(yt);K===void 0&&(K=new WeakMap,h.set(yt,K));let it=K.get(O);it===void 0&&(it=i.getUniformBlockIndex(yt,O.name),K.set(O,it))}function qt(O,yt){let it=h.get(yt).get(O);c.get(yt)!==it&&(i.uniformBlockBinding(yt,it,O.__bindingPointIndex),c.set(yt,it))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},tt=null,ut={},d={},u=new WeakMap,l=[],m=null,_=!1,g=null,p=null,M=null,v=null,y=null,F=null,S=null,T=new Pt(0,0,0),A=0,b=!1,x=null,C=null,R=null,D=null,L=null,ot.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:It,bindFramebuffer:kt,drawBuffers:zt,useProgram:Kt,setBlending:U,setMaterial:Ct,setFlipSided:rt,setCullFace:_t,setLineWidth:ft,setPolygonOffset:Dt,setScissorTest:dt,activeTexture:P,bindTexture:w,unbindTexture:G,compressedTexImage2D:N,compressedTexImage3D:Z,texImage2D:Tt,texImage3D:Nt,updateUBOMapping:$t,uniformBlockBinding:qt,texStorage2D:wt,texStorage3D:st,texSubImage2D:q,texSubImage3D:gt,compressedTexSubImage2D:ct,compressedTexSubImage3D:xt,scissor:Lt,viewport:vt,reset:Vt}}function $h(i,t,e,n){let s=w_(n);switch(e){case mu:return i*t;case _u:return i*t;case xu:return i*t*2;case yu:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case vu:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case gu:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(i,16)*Math.max(t,8)/4;case ja:case ec:return Math.max(i,8)*Math.max(t,8)/2;case ic:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ro:case vc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mu:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w_(i){switch(i){case Zn:case fu:return{byteLength:1,components:1};case ir:case du:case xr:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case Vi:case hl:case Ln:return{byteLength:4,components:1};case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function T_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,f=new WeakMap,d,u=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return l?new OffscreenCanvas(P,w):co("canvas")}function _(P,w,G){let N=1,Z=dt(P);if((Z.width>G||Z.height>G)&&(N=G/Math.max(Z.width,Z.height)),N<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let q=Math.floor(N*Z.width),gt=Math.floor(N*Z.height);d===void 0&&(d=m(q,gt));let ct=w?m(q,gt):d;return ct.width=q,ct.height=gt,ct.getContext("2d").drawImage(P,0,0,q,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+gt+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,w,G,N,Z=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=w;if(w===i.RED&&(G===i.FLOAT&&(q=i.R32F),G===i.HALF_FLOAT&&(q=i.R16F),G===i.UNSIGNED_BYTE&&(q=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.R8UI),G===i.UNSIGNED_SHORT&&(q=i.R16UI),G===i.UNSIGNED_INT&&(q=i.R32UI),G===i.BYTE&&(q=i.R8I),G===i.SHORT&&(q=i.R16I),G===i.INT&&(q=i.R32I)),w===i.RG&&(G===i.FLOAT&&(q=i.RG32F),G===i.HALF_FLOAT&&(q=i.RG16F),G===i.UNSIGNED_BYTE&&(q=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RG8UI),G===i.UNSIGNED_SHORT&&(q=i.RG16UI),G===i.UNSIGNED_INT&&(q=i.RG32UI),G===i.BYTE&&(q=i.RG8I),G===i.SHORT&&(q=i.RG16I),G===i.INT&&(q=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(q=i.RGB16UI),G===i.UNSIGNED_INT&&(q=i.RGB32UI),G===i.BYTE&&(q=i.RGB8I),G===i.SHORT&&(q=i.RGB16I),G===i.INT&&(q=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),G===i.UNSIGNED_INT&&(q=i.RGBA32UI),G===i.BYTE&&(q=i.RGBA8I),G===i.SHORT&&(q=i.RGBA16I),G===i.INT&&(q=i.RGBA32I)),w===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),w===i.RGBA){let gt=Z?Fo:le.getTransfer(N);G===i.FLOAT&&(q=i.RGBA32F),G===i.HALF_FLOAT&&(q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(q=gt===me?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(P,w){let G;return P?w===null||w===Vi||w===ws?G=i.DEPTH24_STENCIL8:w===Ln?G=i.DEPTH32F_STENCIL8:w===ir&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vi||w===ws?G=i.DEPTH_COMPONENT24:w===Ln?G=i.DEPTH_COMPONENT32F:w===ir&&(G=i.DEPTH_COMPONENT16),G}function F(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==cn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){let w=P.target;w.removeEventListener("dispose",S),A(w),w.isVideoTexture&&f.delete(w)}function T(P){let w=P.target;w.removeEventListener("dispose",T),x(w)}function A(P){let w=n.get(P);if(w.__webglInit===void 0)return;let G=P.source,N=u.get(G);if(N){let Z=N[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(P),Object.keys(N).length===0&&u.delete(G)}n.remove(P)}function b(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let G=P.source,N=u.get(G);delete N[w.__cacheKey],o.memory.textures--}function x(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(w.__webglFramebuffer[N]))for(let Z=0;Z<w.__webglFramebuffer[N].length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[N][Z]);else i.deleteFramebuffer(w.__webglFramebuffer[N]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[N])}else{if(Array.isArray(w.__webglFramebuffer))for(let N=0;N<w.__webglFramebuffer.length;N++)i.deleteFramebuffer(w.__webglFramebuffer[N]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let N=0;N<w.__webglColorRenderbuffer.length;N++)w.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[N]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=P.textures;for(let N=0,Z=G.length;N<Z;N++){let q=n.get(G[N]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(G[N])}n.remove(P)}let C=0;function R(){C=0}function D(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function L(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function V(P,w){let G=n.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let N=P.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,P,w);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function B(P,w){let G=n.get(P);if(P.version>0&&G.__version!==P.version){X(G,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function J(P,w){let G=n.get(P);if(P.version>0&&G.__version!==P.version){X(G,P,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function W(P,w){let G=n.get(P);if(P.version>0&&G.__version!==P.version){j(G,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let tt={[nr]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},ut={[ln]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},nt={[dd]:i.NEVER,[yd]:i.ALWAYS,[pd]:i.LESS,[bu]:i.LEQUAL,[md]:i.EQUAL,[xd]:i.GEQUAL,[gd]:i.GREATER,[_d]:i.NOTEQUAL};function Mt(P,w){if(w.type===Ln&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===cn||w.magFilter===oa||w.magFilter===Rr||w.magFilter===ki||w.minFilter===cn||w.minFilter===oa||w.minFilter===Rr||w.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,tt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,tt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,tt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ut[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ut[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ln||w.minFilter!==Rr&&w.minFilter!==ki||w.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ot(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",S));let N=w.source,Z=u.get(N);Z===void 0&&(Z={},u.set(N,Z));let q=L(w);if(q!==P.__cacheKey){Z[q]===void 0&&(Z[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Z[q].usedTimes++;let gt=Z[P.__cacheKey];gt!==void 0&&(Z[P.__cacheKey].usedTimes--,gt.usedTimes===0&&b(w)),P.__cacheKey=q,P.__webglTexture=Z[q].texture}return G}function X(P,w,G){let N=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(N=i.TEXTURE_3D);let Z=ot(P,w),q=w.source;e.bindTexture(N,P.__webglTexture,i.TEXTURE0+G);let gt=n.get(q);if(q.version!==gt.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);let ct=le.getPrimaries(le.workingColorSpace),xt=w.colorSpace===ui?null:le.getPrimaries(w.colorSpace),wt=w.colorSpace===ui||ct===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let st=_(w.image,!1,s.maxTextureSize);st=Dt(w,st);let Tt=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type),Lt=v(w.internalFormat,Tt,Nt,w.colorSpace,w.isVideoTexture);Mt(N,w);let vt,$t=w.mipmaps,qt=w.isVideoTexture!==!0,Vt=gt.__version===void 0||Z===!0,O=q.dataReady,yt=F(w,st);if(w.isDepthTexture)Lt=y(w.format===Ts,w.type),Vt&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Lt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Lt,st.width,st.height,0,Tt,Nt,null));else if(w.isDataTexture)if($t.length>0){qt&&Vt&&e.texStorage2D(i.TEXTURE_2D,yt,Lt,$t[0].width,$t[0].height);for(let K=0,it=$t.length;K<it;K++)vt=$t[K],qt?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,vt.width,vt.height,Tt,Nt,vt.data):e.texImage2D(i.TEXTURE_2D,K,Lt,vt.width,vt.height,0,Tt,Nt,vt.data);w.generateMipmaps=!1}else qt?(Vt&&e.texStorage2D(i.TEXTURE_2D,yt,Lt,st.width,st.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,Tt,Nt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,st.width,st.height,0,Tt,Nt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){qt&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Lt,$t[0].width,$t[0].height,st.depth);for(let K=0,it=$t.length;K<it;K++)if(vt=$t[K],w.format!==_n)if(Tt!==null)if(qt){if(O)if(w.layerUpdates.size>0){let At=$h(vt.width,vt.height,w.format,w.type);for(let H of w.layerUpdates){let Q=vt.data.subarray(H*At/vt.data.BYTES_PER_ELEMENT,(H+1)*At/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,H,vt.width,vt.height,1,Tt,Q)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,vt.width,vt.height,st.depth,Tt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Lt,vt.width,vt.height,st.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,vt.width,vt.height,st.depth,Tt,Nt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Lt,vt.width,vt.height,st.depth,0,Tt,Nt,vt.data)}else{qt&&Vt&&e.texStorage2D(i.TEXTURE_2D,yt,Lt,$t[0].width,$t[0].height);for(let K=0,it=$t.length;K<it;K++)vt=$t[K],w.format!==_n?Tt!==null?qt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,vt.width,vt.height,Tt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Lt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,vt.width,vt.height,Tt,Nt,vt.data):e.texImage2D(i.TEXTURE_2D,K,Lt,vt.width,vt.height,0,Tt,Nt,vt.data)}else if(w.isDataArrayTexture)if(qt){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Lt,st.width,st.height,st.depth),O)if(w.layerUpdates.size>0){let K=$h(st.width,st.height,w.format,w.type);for(let it of w.layerUpdates){let At=st.data.subarray(it*K/st.data.BYTES_PER_ELEMENT,(it+1)*K/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,st.width,st.height,1,Tt,Nt,At)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Tt,Nt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,st.width,st.height,st.depth,0,Tt,Nt,st.data);else if(w.isData3DTexture)qt?(Vt&&e.texStorage3D(i.TEXTURE_3D,yt,Lt,st.width,st.height,st.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Tt,Nt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,st.width,st.height,st.depth,0,Tt,Nt,st.data);else if(w.isFramebufferTexture){if(Vt)if(qt)e.texStorage2D(i.TEXTURE_2D,yt,Lt,st.width,st.height);else{let K=st.width,it=st.height;for(let At=0;At<yt;At++)e.texImage2D(i.TEXTURE_2D,At,Lt,K,it,0,Tt,Nt,null),K>>=1,it>>=1}}else if($t.length>0){if(qt&&Vt){let K=dt($t[0]);e.texStorage2D(i.TEXTURE_2D,yt,Lt,K.width,K.height)}for(let K=0,it=$t.length;K<it;K++)vt=$t[K],qt?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Tt,Nt,vt):e.texImage2D(i.TEXTURE_2D,K,Lt,Tt,Nt,vt);w.generateMipmaps=!1}else if(qt){if(Vt){let K=dt(st);e.texStorage2D(i.TEXTURE_2D,yt,Lt,K.width,K.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Nt,st)}else e.texImage2D(i.TEXTURE_2D,0,Lt,Tt,Nt,st);g(w)&&p(N),gt.__version=q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function j(P,w,G){if(w.image.length!==6)return;let N=ot(P,w),Z=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let q=n.get(Z);if(Z.version!==q.__version||N===!0){e.activeTexture(i.TEXTURE0+G);let gt=le.getPrimaries(le.workingColorSpace),ct=w.colorSpace===ui?null:le.getPrimaries(w.colorSpace),xt=w.colorSpace===ui||gt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let wt=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,Tt=[];for(let it=0;it<6;it++)!wt&&!st?Tt[it]=_(w.image[it],!0,s.maxCubemapSize):Tt[it]=st?w.image[it].image:w.image[it],Tt[it]=Dt(w,Tt[it]);let Nt=Tt[0],Lt=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),$t=v(w.internalFormat,Lt,vt,w.colorSpace),qt=w.isVideoTexture!==!0,Vt=q.__version===void 0||N===!0,O=Z.dataReady,yt=F(w,Nt);Mt(i.TEXTURE_CUBE_MAP,w);let K;if(wt){qt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,$t,Nt.width,Nt.height);for(let it=0;it<6;it++){K=Tt[it].mipmaps;for(let At=0;At<K.length;At++){let H=K[At];w.format!==_n?Lt!==null?qt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,H.width,H.height,Lt,H.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,$t,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,H.width,H.height,Lt,vt,H.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,$t,H.width,H.height,0,Lt,vt,H.data)}}}else{if(K=w.mipmaps,qt&&Vt){K.length>0&&yt++;let it=dt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,$t,it.width,it.height)}for(let it=0;it<6;it++)if(st){qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Tt[it].width,Tt[it].height,Lt,vt,Tt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,$t,Tt[it].width,Tt[it].height,0,Lt,vt,Tt[it].data);for(let At=0;At<K.length;At++){let Q=K[At].image[it].image;qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,Q.width,Q.height,Lt,vt,Q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,$t,Q.width,Q.height,0,Lt,vt,Q.data)}}else{qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Lt,vt,Tt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,$t,Lt,vt,Tt[it]);for(let At=0;At<K.length;At++){let H=K[At];qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,Lt,vt,H.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,$t,Lt,vt,H.image[it])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),q.__version=Z.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function pt(P,w,G,N,Z,q){let gt=r.convert(G.format,G.colorSpace),ct=r.convert(G.type),xt=v(G.internalFormat,gt,ct,G.colorSpace),wt=n.get(w),st=n.get(G);if(st.__renderTarget=w,!wt.__hasExternalTextures){let Tt=Math.max(1,w.width>>q),Nt=Math.max(1,w.height>>q);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,xt,Tt,Nt,w.depth,0,gt,ct,null):e.texImage2D(Z,q,xt,Tt,Nt,0,gt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),_t(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,Z,st.__webglTexture,0,rt(w)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,Z,st.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(P,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let N=w.depthTexture,Z=N&&N.isDepthTexture?N.type:null,q=y(w.stencilBuffer,Z),gt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=rt(w);_t(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,q,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,P)}else{let N=w.textures;for(let Z=0;Z<N.length;Z++){let q=N[Z],gt=r.convert(q.format,q.colorSpace),ct=r.convert(q.type),xt=v(q.internalFormat,gt,ct,q.colorSpace),wt=rt(w);G&&_t(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,xt,w.width,w.height):_t(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(w.depthTexture);N.__renderTarget=w,(!N.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let Z=N.__webglTexture,q=rt(w);if(w.depthTexture.format===xs)_t(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(w.depthTexture.format===Ts)_t(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function kt(P){let w=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let N=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),N){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,N.removeEventListener("dispose",Z)};N.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=N}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");It(w.__webglFramebuffer,P)}else if(G){w.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[N]),w.__webglDepthbuffer[N]===void 0)w.__webglDepthbuffer[N]=i.createRenderbuffer(),at(w.__webglDepthbuffer[N],P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),at(w.__webglDepthbuffer,P,!1);else{let N=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(P,w,G){let N=n.get(P);w!==void 0&&pt(N.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&kt(P)}function Kt(P){let w=P.texture,G=n.get(P),N=n.get(w);P.addEventListener("dispose",T);let Z=P.textures,q=P.isWebGLCubeRenderTarget===!0,gt=Z.length>1;if(gt||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=w.version,o.memory.textures++),q){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let xt=0;xt<w.mipmaps.length;xt++)G.__webglFramebuffer[ct][xt]=i.createFramebuffer()}else G.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<w.mipmaps.length;ct++)G.__webglFramebuffer[ct]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(gt)for(let ct=0,xt=Z.length;ct<xt;ct++){let wt=n.get(Z[ct]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&_t(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ct=0;ct<Z.length;ct++){let xt=Z[ct];G.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);let wt=r.convert(xt.format,xt.colorSpace),st=r.convert(xt.type),Tt=v(xt.internalFormat,wt,st,xt.colorSpace,P.isXRRenderTarget===!0),Nt=rt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Tt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,G.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),at(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,w);for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)pt(G.__webglFramebuffer[ct][xt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt);else pt(G.__webglFramebuffer[ct],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let ct=0,xt=Z.length;ct<xt;ct++){let wt=Z[ct],st=n.get(wt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Mt(i.TEXTURE_2D,wt),pt(G.__webglFramebuffer,P,wt,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),g(wt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,N.__webglTexture),Mt(ct,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)pt(G.__webglFramebuffer[xt],P,w,i.COLOR_ATTACHMENT0,ct,xt);else pt(G.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ct,0);g(w)&&p(ct),e.unbindTexture()}P.depthBuffer&&kt(P)}function et(P){let w=P.textures;for(let G=0,N=w.length;G<N;G++){let Z=w[G];if(g(Z)){let q=M(P),gt=n.get(Z).__webglTexture;e.bindTexture(q,gt),p(q),e.unbindTexture()}}}let lt=[],U=[];function Ct(P){if(P.samples>0){if(_t(P)===!1){let w=P.textures,G=P.width,N=P.height,Z=i.COLOR_BUFFER_BIT,q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(P),ct=w.length>1;if(ct)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[xt]);let wt=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,G,N,0,0,G,N,Z,i.NEAREST),c===!0&&(lt.length=0,U.length=0,lt.push(i.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(lt.push(q),U.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[xt]);let wt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function rt(P){return Math.min(s.maxSamples,P.samples)}function _t(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ft(P){let w=o.render.frame;f.get(P)!==w&&(f.set(P,w),P.update())}function Dt(P,w){let G=P.colorSpace,N=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ds&&G!==ui&&(le.getTransfer(G)===me?(N!==_n||Z!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=zt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=_t}function A_(i,t){function e(n,s=ui){let r,o=le.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.BYTE;if(n===du)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===xr)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===_n)return i.RGBA;if(n===_u)return i.LUMINANCE;if(n===xu)return i.LUMINANCE_ALPHA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===vu)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===vc||n===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mu||n===bc||n===Sc||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zc=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},E_={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(h,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=f.position.distanceTo(d.position),l=.02,m=.005;h.inputState.pinching&&u>l+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=l-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:C_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,f=null,d=null,u=null,l=null,m=null,_=new kc,g=e.getContextAttributes(),p=null,M=null,v=[],y=[],F=new ht,S=null,T=new He;T.viewport=new fe;let A=new He;A.viewport=new fe;let b=[T,A],x=new zc,C=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=v[X];return j===void 0&&(j=new js,v[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=v[X];return j===void 0&&(j=new js,v[X]=j),j.getGripSpace()},this.getHand=function(X){let j=v[X];return j===void 0&&(j=new js,v[X]=j),j.getHandSpace()};function D(X){let j=y.indexOf(X.inputSource);if(j===-1)return;let pt=v[j];pt!==void 0&&(pt.update(X.inputSource,X.frame,h||o),pt.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let X=0;X<v.length;X++){let j=y[X];j!==null&&(y[X]=null,v[X].disconnect(j))}C=null,R=null,_.reset(),t.setRenderTarget(p),l=null,u=null,d=null,s=null,M=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return u!==null?u:l},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let j={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),M=new Tn(l.framebufferWidth,l.framebufferHeight,{format:_n,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,pt=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=g.stencil?Ts:xs,pt=g.stencil?ws:Vi);let It={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Tn(u.textureWidth,u.textureHeight,{format:_n,type:Zn,depthTexture:new vo(u.textureWidth,u.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(X){for(let j=0;j<X.removed.length;j++){let pt=X.removed[j],at=y.indexOf(pt);at>=0&&(y[at]=null,v[at].disconnect(pt))}for(let j=0;j<X.added.length;j++){let pt=X.added[j],at=y.indexOf(pt);if(at===-1){for(let kt=0;kt<v.length;kt++)if(kt>=y.length){y.push(pt),at=kt;break}else if(y[kt]===null){y[kt]=pt,at=kt;break}if(at===-1)break}let It=v[at];It&&It.connect(pt)}}let B=new I,J=new I;function W(X,j,pt){B.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(pt.matrixWorld);let at=B.distanceTo(J),It=j.projectionMatrix.elements,kt=pt.projectionMatrix.elements,zt=It[14]/(It[10]-1),Kt=It[14]/(It[10]+1),et=(It[9]+1)/It[5],lt=(It[9]-1)/It[5],U=(It[8]-1)/It[0],Ct=(kt[8]+1)/kt[0],rt=zt*U,_t=zt*Ct,ft=at/(-U+Ct),Dt=ft*-U;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Dt),X.translateZ(ft),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),It[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let dt=zt+ft,P=Kt+ft,w=rt-Dt,G=_t+(at-Dt),N=et*Kt/P*dt,Z=lt*Kt/P*dt;X.projectionMatrix.makePerspective(w,G,N,Z,dt,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function tt(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,pt=X.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),x.near=A.near=T.near=j,x.far=A.far=T.far=pt,(C!==x.near||R!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,R=x.far),T.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,x.layers.mask=T.layers.mask|A.layers.mask;let at=X.parent,It=x.cameras;tt(x,at);for(let kt=0;kt<It.length;kt++)tt(It[kt],at);It.length===2?W(x,T,A):x.projectionMatrix.copy(T.projectionMatrix),ut(X,x,at)};function ut(X,j,pt){pt===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(pt.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=sr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&l===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let nt=null;function Mt(X,j){if(f=j.getViewerPose(h||o),m=j,f!==null){let pt=f.views;l!==null&&(t.setRenderTargetFramebuffer(M,l.framebuffer),t.setRenderTarget(M));let at=!1;pt.length!==x.cameras.length&&(x.cameras.length=0,at=!0);for(let kt=0;kt<pt.length;kt++){let zt=pt[kt],Kt=null;if(l!==null)Kt=l.getViewport(zt);else{let lt=d.getViewSubImage(u,zt);Kt=lt.viewport,kt===0&&(t.setRenderTargetTextures(M,lt.colorTexture,u.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(M))}let et=b[kt];et===void 0&&(et=new He,et.layers.enable(kt),et.viewport=new fe,b[kt]=et),et.matrix.fromArray(zt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(zt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),kt===0&&(x.matrix.copy(et.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),at===!0&&x.cameras.push(et)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let kt=d.getDepthInformation(pt[0]);kt&&kt.isValid&&kt.texture&&_.init(t,kt,s.renderState)}}for(let pt=0;pt<v.length;pt++){let at=y[pt],It=v[pt];at!==null&&It!==void 0&&It.update(at,j,h||o)}nt&&nt(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let ot=new Eu;ot.setAnimationLoop(Mt),this.setAnimationLoop=function(X){nt=X},this.dispose=function(){}}},Fi=new Un,I_=new re;function P_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Au(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&l(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,v):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ve&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ve&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,y=M.envMapRotation;v&&(g.envMap.value=v,Fi.copy(y),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),g.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(Fi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function l(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let y=v.program;n.uniformBlockBinding(M,y)}function h(M,v){let y=s[M.id];y===void 0&&(m(M),y=f(M),s[M.id]=y,M.addEventListener("dispose",g));let F=v.program;n.updateUBOMapping(M,F);let S=t.render.frame;r[M.id]!==S&&(u(M),r[M.id]=S)}function f(M){let v=d();M.__bindingPointIndex=v;let y=i.createBuffer(),F=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,F,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=s[M.id],y=M.uniforms,F=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,x=A.length;b<x;b++){let C=A[b];if(l(C,S,b,F)===!0){let R=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],L=0;for(let V=0;V<D.length;V++){let B=D[V],J=_(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,R+L,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(M,v,y,F){let S=M.value,T=v+"_"+y;if(F[T]===void 0)return typeof S=="number"||typeof S=="boolean"?F[T]=S:F[T]=S.clone(),!0;{let A=F[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return F[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function m(M){let v=M.uniforms,y=0,F=16;for(let T=0,A=v.length;T<A;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let x=0,C=b.length;x<C;x++){let R=b[x],D=Array.isArray(R.value)?R.value:[R.value];for(let L=0,V=D.length;L<V;L++){let B=D[L],J=_(B),W=y%F,tt=W%J.boundary,ut=W+tt;y+=tt,ut!==0&&F-ut<J.storage&&(y+=F-ut),R.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=J.storage}}}let S=y%F;return S>0&&(y+=F-S),M.__size=y,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var Mo=class{constructor(t={}){let{canvas:e=Nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=di,this.toneMappingExposure=1;let y=this,F=!1,S=0,T=0,A=null,b=-1,x=null,C=new fe,R=new fe,D=null,L=new Pt(0),V=0,B=e.width,J=e.height,W=1,tt=null,ut=null,nt=new fe(0,0,B,J),Mt=new fe(0,0,B,J),ot=!1,X=new rr,j=!1,pt=!1,at=new re,It=new re,kt=new I,zt=new fe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function lt(){return A===null?W:1}let U=n;function Ct(E,z){return e.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",H,!1),U===null){let z="webgl2";if(U=Ct(z,E),U===null)throw Ct(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let rt,_t,ft,Dt,dt,P,w,G,N,Z,q,gt,ct,xt,wt,st,Tt,Nt,Lt,vt,$t,qt,Vt,O;function yt(){rt=new Z0(U),rt.init(),qt=new A_(U,rt),_t=new H0(U,rt,t,qt),ft=new S_(U,rt),_t.reverseDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),Dt=new K0(U),dt=new h_,P=new T_(U,rt,ft,dt,_t,qt,Dt),w=new W0(y),G=new Y0(y),N=new sp(U),Vt=new k0(U,N),Z=new $0(U,N,Dt,Vt),q=new j0(U,Z,N,Dt),Lt=new Q0(U,_t,P),st=new G0(dt),gt=new l_(y,w,G,rt,_t,Vt,st),ct=new P_(y,dt),xt=new f_,wt=new x_(rt),Nt=new z0(y,w,G,ft,q,l,c),Tt=new M_(y,q,_t),O=new D_(U,Dt,_t,ft),vt=new V0(U,rt,Dt),$t=new J0(U,rt,Dt),Dt.programs=gt.programs,y.capabilities=_t,y.extensions=rt,y.properties=dt,y.renderLists=xt,y.shadowMap=Tt,y.state=ft,y.info=Dt}yt();let K=new Vc(y,U);this.xr=K,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(B,J,!1))},this.getSize=function(E){return E.set(B,J)},this.setSize=function(E,z,$=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,J=z,e.width=Math.floor(E*W),e.height=Math.floor(z*W),$===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(B*W,J*W).floor()},this.setDrawingBufferSize=function(E,z,$){B=E,J=z,W=$,e.width=Math.floor(E*$),e.height=Math.floor(z*$),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(nt)},this.setViewport=function(E,z,$,Y){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,z,$,Y),ft.viewport(C.copy(nt).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Mt)},this.setScissor=function(E,z,$,Y){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,z,$,Y),ft.scissor(R.copy(Mt).multiplyScalar(W).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){ft.setScissorTest(ot=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){ut=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(E=!0,z=!0,$=!0){let Y=0;if(E){let k=!1;if(A!==null){let mt=A.texture.format;k=mt===ml||mt===pl||mt===dl}if(k){let mt=A.texture.type,St=mt===Zn||mt===Vi||mt===ir||mt===ws||mt===ul||mt===fl,Ut=Nt.getClearColor(),Bt=Nt.getClearAlpha(),Yt=Ut.r,Jt=Ut.g,Ft=Ut.b;St?(m[0]=Yt,m[1]=Jt,m[2]=Ft,m[3]=Bt,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=Yt,_[1]=Jt,_[2]=Ft,_[3]=Bt,U.clearBufferiv(U.COLOR,0,_))}else Y|=U.COLOR_BUFFER_BIT}z&&(Y|=U.DEPTH_BUFFER_BIT),$&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",H,!1),xt.dispose(),wt.dispose(),dt.dispose(),w.dispose(),G.dispose(),q.dispose(),Vt.dispose(),O.dispose(),gt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ee),K.removeEventListener("sessionend",Xt),ce.stop()};function it(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let E=Dt.autoReset,z=Tt.enabled,$=Tt.autoUpdate,Y=Tt.needsUpdate,k=Tt.type;yt(),Dt.autoReset=E,Tt.enabled=z,Tt.autoUpdate=$,Tt.needsUpdate=Y,Tt.type=k}function H(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let z=E.target;z.removeEventListener("dispose",Q),Rt(z)}function Rt(E){Ht(E),dt.remove(E)}function Ht(E){let z=dt.get(E).programs;z!==void 0&&(z.forEach(function($){gt.releaseProgram($)}),E.isShaderMaterial&&gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,$,Y,k,mt){z===null&&(z=Kt);let St=k.isMesh&&k.matrixWorld.determinant()<0,Ut=Vs(E,z,$,Y,k);ft.setMaterial(Y,St);let Bt=$.index,Yt=1;if(Y.wireframe===!0){if(Bt=Z.getWireframeAttribute($),Bt===void 0)return;Yt=2}let Jt=$.drawRange,Ft=$.attributes.position,Wt=Jt.start*Yt,jt=(Jt.start+Jt.count)*Yt;mt!==null&&(Wt=Math.max(Wt,mt.start*Yt),jt=Math.min(jt,(mt.start+mt.count)*Yt)),Bt!==null?(Wt=Math.max(Wt,0),jt=Math.min(jt,Bt.count)):Ft!=null&&(Wt=Math.max(Wt,0),jt=Math.min(jt,Ft.count));let se=jt-Wt;if(se<0||se===1/0)return;Vt.setup(k,Y,Ut,$,Bt);let De,oe=vt;if(Bt!==null&&(De=N.get(Bt),oe=$t,oe.setIndex(De)),k.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*lt()),oe.setMode(U.LINES)):oe.setMode(U.TRIANGLES);else if(k.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),ft.setLineWidth(Ot*lt()),k.isLineSegments?oe.setMode(U.LINES):k.isLineLoop?oe.setMode(U.LINE_LOOP):oe.setMode(U.LINE_STRIP)}else k.isPoints?oe.setMode(U.POINTS):k.isSprite&&oe.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)oe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))oe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ot=k._multiDrawStarts,pn=k._multiDrawCounts,de=k._multiDrawCount,Mn=Bt?N.get(Bt).bytesPerElement:1,ji=dt.get(Y).currentProgram.getUniforms();for(let rn=0;rn<de;rn++)ji.setValue(U,"_gl_DrawID",rn),oe.render(Ot[rn]/Mn,pn[rn])}else if(k.isInstancedMesh)oe.renderInstances(Wt,se,k.count);else if($.isInstancedBufferGeometry){let Ot=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,pn=Math.min($.instanceCount,Ot);oe.renderInstances(Wt,se,pn)}else oe.render(Wt,se)};function Et(E,z,$){E.transparent===!0&&E.side===ke&&E.forceSinglePass===!1?(E.side=Ve,E.needsUpdate=!0,qe(E,z,$),E.side=mi,E.needsUpdate=!0,qe(E,z,$),E.side=ke):qe(E,z,$)}this.compile=function(E,z,$=null){$===null&&($=E),p=wt.get($),p.init(z),v.push(p),$.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==$&&E.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Y=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let mt=k.material;if(mt)if(Array.isArray(mt))for(let St=0;St<mt.length;St++){let Ut=mt[St];Et(Ut,$,k),Y.add(Ut)}else Et(mt,$,k),Y.add(mt)}),v.pop(),p=null,Y},this.compileAsync=function(E,z,$=null){let Y=this.compile(E,z,$);return new Promise(k=>{function mt(){if(Y.forEach(function(St){dt.get(St).currentProgram.isReady()&&Y.delete(St)}),Y.size===0){k(E);return}setTimeout(mt,10)}rt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Gt=null;function Qt(E){Gt&&Gt(E)}function Ee(){ce.stop()}function Xt(){ce.start()}let ce=new Eu;ce.setAnimationLoop(Qt),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(E){Gt=E,K.setAnimationLoop(E),E===null?ce.stop():ce.start()},K.addEventListener("sessionstart",Ee),K.addEventListener("sessionend",Xt),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(z),z=K.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,A),p=wt.get(E,v.length),p.init(z),v.push(p),It.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),X.setFromProjectionMatrix(It),pt=this.localClippingEnabled,j=st.init(this.clippingPlanes,pt),g=xt.get(E,M.length),g.init(),M.push(g),K.enabled===!0&&K.isPresenting===!0){let mt=y.xr.getDepthSensingMesh();mt!==null&&Pe(mt,z,-1/0,y.sortObjects)}Pe(E,z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(tt,ut),et=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,et&&Nt.addToRenderList(g,E),this.info.render.frame++,j===!0&&st.beginShadows();let $=p.state.shadowsArray;Tt.render($,E,z),j===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,k=g.transmissive;if(p.setupLights(),z.isArrayCamera){let mt=z.cameras;if(k.length>0)for(let St=0,Ut=mt.length;St<Ut;St++){let Bt=mt[St];Re(Y,k,E,Bt)}et&&Nt.render(E);for(let St=0,Ut=mt.length;St<Ut;St++){let Bt=mt[St];tn(g,E,Bt,Bt.viewport)}}else k.length>0&&Re(Y,k,E,z),et&&Nt.render(E),tn(g,E,z);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,z),Vt.resetDefaultState(),b=-1,x=null,v.pop(),v.length>0?(p=v[v.length-1],j===!0&&st.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Pe(E,z,$,Y){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){Y&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(It);let St=q.update(E),Ut=E.material;Ut.visible&&g.push(E,St,Ut,$,zt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){let St=q.update(E),Ut=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),zt.copy(St.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(It)),Array.isArray(Ut)){let Bt=St.groups;for(let Yt=0,Jt=Bt.length;Yt<Jt;Yt++){let Ft=Bt[Yt],Wt=Ut[Ft.materialIndex];Wt&&Wt.visible&&g.push(E,St,Wt,$,zt.z,Ft)}}else Ut.visible&&g.push(E,St,Ut,$,zt.z,null)}}let mt=E.children;for(let St=0,Ut=mt.length;St<Ut;St++)Pe(mt[St],z,$,Y)}function tn(E,z,$,Y){let k=E.opaque,mt=E.transmissive,St=E.transparent;p.setupLightsView($),j===!0&&st.setGlobalState(y.clippingPlanes,$),Y&&ft.viewport(C.copy(Y)),k.length>0&&Ue(k,z,$),mt.length>0&&Ue(mt,z,$),St.length>0&&Ue(St,z,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Re(E,z,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Tn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?xr:Zn,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let mt=p.state.transmissionRenderTarget[Y.id],St=Y.viewport||C;mt.setSize(St.z,St.w);let Ut=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(L),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),et&&Nt.render($);let Bt=y.toneMapping;y.toneMapping=di;let Yt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),j===!0&&st.setGlobalState(y.clippingPlanes,Y),Ue(E,$,Y),P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ft=0,Wt=z.length;Ft<Wt;Ft++){let jt=z[Ft],se=jt.object,De=jt.geometry,oe=jt.material,Ot=jt.group;if(oe.side===ke&&se.layers.test(Y.layers)){let pn=oe.side;oe.side=Ve,oe.needsUpdate=!0,Xe(se,$,Y,De,oe,Ot),oe.side=pn,oe.needsUpdate=!0,Jt=!0}}Jt===!0&&(P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt))}y.setRenderTarget(Ut),y.setClearColor(L,V),Yt!==void 0&&(Y.viewport=Yt),y.toneMapping=Bt}function Ue(E,z,$){let Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,mt=E.length;k<mt;k++){let St=E[k],Ut=St.object,Bt=St.geometry,Yt=Y===null?St.material:Y,Jt=St.group;Ut.layers.test($.layers)&&Xe(Ut,z,$,Bt,Yt,Jt)}}function Xe(E,z,$,Y,k,mt){E.onBeforeRender(y,z,$,Y,k,mt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(y,z,$,Y,E,mt),k.transparent===!0&&k.side===ke&&k.forceSinglePass===!1?(k.side=Ve,k.needsUpdate=!0,y.renderBufferDirect($,z,Y,k,E,mt),k.side=mi,k.needsUpdate=!0,y.renderBufferDirect($,z,Y,k,E,mt),k.side=ke):y.renderBufferDirect($,z,Y,k,E,mt),E.onAfterRender(y,z,$,Y,k,mt)}function qe(E,z,$){z.isScene!==!0&&(z=Kt);let Y=dt.get(E),k=p.state.lights,mt=p.state.shadowsArray,St=k.state.version,Ut=gt.getParameters(E,k.state,mt,z,$),Bt=gt.getProgramCacheKey(Ut),Yt=Y.programs;Y.environment=E.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(E.isMeshStandardMaterial?G:w).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",Q),Yt=new Map,Y.programs=Yt);let Jt=Yt.get(Bt);if(Jt!==void 0){if(Y.currentProgram===Jt&&Y.lightsStateVersion===St)return dn(E,Ut),Jt}else Ut.uniforms=gt.getUniforms(E),E.onBeforeCompile(Ut,y),Jt=gt.acquireProgram(Ut,Bt),Yt.set(Bt,Jt),Y.uniforms=Ut.uniforms;let Ft=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=st.uniform),dn(E,Ut),Y.needsLights=ni(E),Y.lightsStateVersion=St,Y.needsLights&&(Ft.ambientLightColor.value=k.state.ambient,Ft.lightProbe.value=k.state.probe,Ft.directionalLights.value=k.state.directional,Ft.directionalLightShadows.value=k.state.directionalShadow,Ft.spotLights.value=k.state.spot,Ft.spotLightShadows.value=k.state.spotShadow,Ft.rectAreaLights.value=k.state.rectArea,Ft.ltc_1.value=k.state.rectAreaLTC1,Ft.ltc_2.value=k.state.rectAreaLTC2,Ft.pointLights.value=k.state.point,Ft.pointLightShadows.value=k.state.pointShadow,Ft.hemisphereLights.value=k.state.hemi,Ft.directionalShadowMap.value=k.state.directionalShadowMap,Ft.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ft.spotShadowMap.value=k.state.spotShadowMap,Ft.spotLightMatrix.value=k.state.spotLightMatrix,Ft.spotLightMap.value=k.state.spotLightMap,Ft.pointShadowMap.value=k.state.pointShadowMap,Ft.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Jt,Y.uniformsList=null,Jt}function Je(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=vs.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function dn(E,z){let $=dt.get(E);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Vs(E,z,$,Y,k){z.isScene!==!0&&(z=Kt),P.resetTextureUnits();let mt=z.fog,St=Y.isMeshStandardMaterial?z.environment:null,Ut=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ds,Bt=(Y.isMeshStandardMaterial?G:w).get(Y.envMap||St),Yt=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Jt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!$.morphAttributes.position,Wt=!!$.morphAttributes.normal,jt=!!$.morphAttributes.color,se=di;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(se=y.toneMapping);let De=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,oe=De!==void 0?De.length:0,Ot=dt.get(Y),pn=p.state.lights;if(j===!0&&(pt===!0||E!==x)){let mn=E===x&&Y.id===b;st.setState(Y,E,mn)}let de=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==pn.state.version||Ot.outputColorSpace!==Ut||k.isBatchedMesh&&Ot.batching===!1||!k.isBatchedMesh&&Ot.batching===!0||k.isBatchedMesh&&Ot.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ot.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ot.instancing===!1||!k.isInstancedMesh&&Ot.instancing===!0||k.isSkinnedMesh&&Ot.skinning===!1||!k.isSkinnedMesh&&Ot.skinning===!0||k.isInstancedMesh&&Ot.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ot.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ot.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ot.instancingMorph===!1&&k.morphTexture!==null||Ot.envMap!==Bt||Y.fog===!0&&Ot.fog!==mt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==st.numPlanes||Ot.numIntersection!==st.numIntersection)||Ot.vertexAlphas!==Yt||Ot.vertexTangents!==Jt||Ot.morphTargets!==Ft||Ot.morphNormals!==Wt||Ot.morphColors!==jt||Ot.toneMapping!==se||Ot.morphTargetsCount!==oe)&&(de=!0):(de=!0,Ot.__version=Y.version);let Mn=Ot.currentProgram;de===!0&&(Mn=qe(Y,z,k));let ji=!1,rn=!1,Hs=!1,Me=Mn.getUniforms(),Pn=Ot.uniforms;if(ft.useProgram(Mn.program)&&(ji=!0,rn=!0,Hs=!0),Y.id!==b&&(b=Y.id,rn=!0),ji||x!==E){ft.buffers.depth.getReversed()?(at.copy(E.projectionMatrix),Od(at),zd(at),Me.setValue(U,"projectionMatrix",at)):Me.setValue(U,"projectionMatrix",E.projectionMatrix),Me.setValue(U,"viewMatrix",E.matrixWorldInverse);let ii=Me.map.cameraPosition;ii!==void 0&&ii.setValue(U,kt.setFromMatrixPosition(E.matrixWorld)),_t.logarithmicDepthBuffer&&Me.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,rn=!0,Hs=!0)}if(k.isSkinnedMesh){Me.setOptional(U,k,"bindMatrix"),Me.setOptional(U,k,"bindMatrixInverse");let mn=k.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Me.setValue(U,"boneTexture",mn.boneTexture,P))}k.isBatchedMesh&&(Me.setOptional(U,k,"batchingTexture"),Me.setValue(U,"batchingTexture",k._matricesTexture,P),Me.setOptional(U,k,"batchingIdTexture"),Me.setValue(U,"batchingIdTexture",k._indirectTexture,P),Me.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&Me.setValue(U,"batchingColorTexture",k._colorsTexture,P));let Gs=$.morphAttributes;if((Gs.position!==void 0||Gs.normal!==void 0||Gs.color!==void 0)&&Lt.update(k,$,Mn),(rn||Ot.receiveShadow!==k.receiveShadow)&&(Ot.receiveShadow=k.receiveShadow,Me.setValue(U,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Pn.envMap.value=Bt,Pn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Pn.envMapIntensity.value=z.environmentIntensity),rn&&(Me.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&Xl(Pn,Hs),mt&&Y.fog===!0&&ct.refreshFogUniforms(Pn,mt),ct.refreshMaterialUniforms(Pn,Y,W,J,p.state.transmissionRenderTarget[E.id]),vs.upload(U,Je(Ot),Pn,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(vs.upload(U,Je(Ot),Pn,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(U,"center",k.center),Me.setValue(U,"modelViewMatrix",k.modelViewMatrix),Me.setValue(U,"normalMatrix",k.normalMatrix),Me.setValue(U,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let mn=Y.uniformsGroups;for(let ii=0,si=mn.length;ii<si;ii++){let ql=mn[ii];O.update(ql,Mn),O.bind(ql,Mn)}}return Mn}function Xl(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function ni(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,z,$){dt.get(E.texture).__webglTexture=z,dt.get(E.depthTexture).__webglTexture=$;let Y=dt.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=$===void 0,Y.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let $=dt.get(E);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,$=0){A=E,S=z,T=$;let Y=!0,k=null,mt=!1,St=!1;if(E){let Bt=dt.get(E);if(Bt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Bt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Bt.__hasExternalTextures)P.rebindTextures(E,dt.get(E.texture).__webglTexture,dt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ft=E.depthTexture;if(Bt.__boundDepthTexture!==Ft){if(Ft!==null&&dt.has(Ft)&&(E.width!==Ft.image.width||E.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let Yt=E.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(St=!0);let Jt=dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[z])?k=Jt[z][$]:k=Jt[z],mt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?k=dt.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?k=Jt[$]:k=Jt,C.copy(E.viewport),R.copy(E.scissor),D=E.scissorTest}else C.copy(nt).multiplyScalar(W).floor(),R.copy(Mt).multiplyScalar(W).floor(),D=ot;if(ft.bindFramebuffer(U.FRAMEBUFFER,k)&&Y&&ft.drawBuffers(E,k),ft.viewport(C),ft.scissor(R),ft.setScissorTest(D),mt){let Bt=dt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Bt.__webglTexture,$)}else if(St){let Bt=dt.get(E.texture),Yt=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,$||0,Yt)}b=-1},this.readRenderTargetPixels=function(E,z,$,Y,k,mt,St){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Ut=Ut[St]),Ut){ft.bindFramebuffer(U.FRAMEBUFFER,Ut);try{let Bt=E.texture,Yt=Bt.format,Jt=Bt.type;if(!_t.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Y&&$>=0&&$<=E.height-k&&U.readPixels(z,$,Y,k,qt.convert(Yt),qt.convert(Jt),mt)}finally{let Bt=A!==null?dt.get(A).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,z,$,Y,k,mt,St){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Ut=Ut[St]),Ut){let Bt=E.texture,Yt=Bt.format,Jt=Bt.type;if(!_t.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-Y&&$>=0&&$<=E.height-k){ft.bindFramebuffer(U.FRAMEBUFFER,Ut);let Ft=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ft),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(z,$,Y,k,qt.convert(Yt),qt.convert(Jt),0);let Wt=A!==null?dt.get(A).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,Wt);let jt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bd(U,jt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ft),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.deleteBuffer(Ft),U.deleteSync(jt),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,$=0){E.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-$),k=Math.floor(E.image.width*Y),mt=Math.floor(E.image.height*Y),St=z!==null?z.x:0,Ut=z!==null?z.y:0;P.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,St,Ut,k,mt),ft.unbindTexture()},this.copyTextureToTexture=function(E,z,$=null,Y=null,k=0){E.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],z=arguments[2],k=arguments[3]||0,$=null);let mt,St,Ut,Bt,Yt,Jt,Ft,Wt,jt,se=E.isCompressedTexture?E.mipmaps[k]:E.image;$!==null?(mt=$.max.x-$.min.x,St=$.max.y-$.min.y,Ut=$.isBox3?$.max.z-$.min.z:1,Bt=$.min.x,Yt=$.min.y,Jt=$.isBox3?$.min.z:0):(mt=se.width,St=se.height,Ut=se.depth||1,Bt=0,Yt=0,Jt=0),Y!==null?(Ft=Y.x,Wt=Y.y,jt=Y.z):(Ft=0,Wt=0,jt=0);let De=qt.convert(z.format),oe=qt.convert(z.type),Ot;z.isData3DTexture?(P.setTexture3D(z,0),Ot=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),Ot=U.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),Ot=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let pn=U.getParameter(U.UNPACK_ROW_LENGTH),de=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Mn=U.getParameter(U.UNPACK_SKIP_PIXELS),ji=U.getParameter(U.UNPACK_SKIP_ROWS),rn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,se.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);let Hs=E.isDataArrayTexture||E.isData3DTexture,Me=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Pn=dt.get(E),Gs=dt.get(z),mn=dt.get(Pn.__renderTarget),ii=dt.get(Gs.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,mn.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<Ut;si++)Hs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(E).__webglTexture,k,Jt+si),E.isDepthTexture?(Me&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(z).__webglTexture,k,jt+si),U.blitFramebuffer(Bt,Yt,mt,St,Ft,Wt,mt,St,U.DEPTH_BUFFER_BIT,U.NEAREST)):Me?U.copyTexSubImage3D(Ot,k,Ft,Wt,jt+si,Bt,Yt,mt,St):U.copyTexSubImage2D(Ot,k,Ft,Wt,jt+si,Bt,Yt,mt,St);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Me?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ot,k,Ft,Wt,jt,mt,St,Ut,De,oe,se.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ot,k,Ft,Wt,jt,mt,St,Ut,De,se.data):U.texSubImage3D(Ot,k,Ft,Wt,jt,mt,St,Ut,De,oe,se):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,k,Ft,Wt,mt,St,De,oe,se.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,k,Ft,Wt,se.width,se.height,De,se.data):U.texSubImage2D(U.TEXTURE_2D,k,Ft,Wt,mt,St,De,oe,se);U.pixelStorei(U.UNPACK_ROW_LENGTH,pn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ji),U.pixelStorei(U.UNPACK_SKIP_IMAGES,rn),k===0&&z.generateMipmaps&&U.generateMipmap(Ot),ft.unbindTexture()},this.copyTextureToTexture3D=function(E,z,$=null,Y=null,k=0){return E.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],z=arguments[3],k=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,$,Y,k)},this.initRenderTarget=function(E){dt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,ft.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Es=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jh=new I,Kh=new fe,Qh=new fe,L_=new I,jh=new re,Jr=new I,Ua=new Hi,tu=new re,Fa=new uo,Cs=class extends we{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ql,this.bindMatrix=new re,this.bindMatrixInverse=new re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _i),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jr),this.boundingBox.expandByPoint(Jr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jr),this.boundingSphere.expandByPoint(Jr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(s),t.ray.intersectsSphere(Ua)!==!1&&(tu.copy(s).invert(),Fa.copy(t.ray).applyMatrix4(tu),!(this.boundingBox!==null&&Fa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Kh.fromBufferAttribute(s.attributes.skinIndex,t),Qh.fromBufferAttribute(s.attributes.skinWeight,t),Jh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Qh.getComponent(r);if(o!==0){let a=Kh.getComponent(r);jh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(L_.copy(Jh).applyMatrix4(jh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},or=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hc=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,c,h=ln,f=ln,d,u){super(null,o,a,c,h,f,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eu=new re,U_=new re,bo=class i{constructor(t=[],e=[]){this.uuid=Mi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new re)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new re;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:U_;eu.multiplyMatrices(a,e[r]),eu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Hc(e,t,t,_n,Ln);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new or),this.bones.push(o),this.boneInverses.push(new re().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var Jn=class extends en{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],u=n[s+1]-f,l=(o-f)/u;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ht:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,c=new re;for(let l=0;l<=t;l++){let m=l/t;s[l]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),u<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ze(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,m))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(ze(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],l*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ar=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,l=h-this.aY;c=u*f-l*d+this.aX,h=u*d+l*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gc=class extends ar{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,f,d){let u=(o-r)/h-(a-r)/(h+f)+(a-o)/f,l=(a-o)/f-(c-o)/(f+d)+(c-a)/d;u*=f,l*=f,s(o,a,u,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Kr=new I,Na=new yl,Ba=new yl,Oa=new yl,Rs=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,f;this.closed||a>0?h=s[(a-1)%r]:(Kr.subVectors(s[0],s[1]).add(s[0]),h=Kr);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(d),l),_=Math.pow(d.distanceToSquared(u),l),g=Math.pow(u.distanceToSquared(f),l);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Na.initNonuniformCatmullRom(h.x,d.x,u.x,f.x,m,_,g),Ba.initNonuniformCatmullRom(h.y,d.y,u.y,f.y,m,_,g),Oa.initNonuniformCatmullRom(h.z,d.z,u.z,f.z,m,_,g)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(h.x,d.x,u.x,f.x,this.tension),Ba.initCatmullRom(h.y,d.y,u.y,f.y,this.tension),Oa.initCatmullRom(h.z,d.z,u.z,f.z,this.tension));return n.set(Na.calc(c),Ba.calc(c),Oa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function F_(i,t){let e=1-i;return e*e*t}function N_(i,t){return 2*(1-i)*i*t}function B_(i,t){return i*i*t}function tr(i,t,e,n){return F_(i,t)+N_(i,e)+B_(i,n)}function O_(i,t){let e=1-i;return e*e*e*t}function z_(i,t){let e=1-i;return 3*e*e*i*t}function k_(i,t){return 3*(1-i)*i*i*t}function V_(i,t){return i*i*i*t}function er(i,t,e,n,s){return O_(i,t)+z_(i,e)+k_(i,n)+V_(i,s)}var So=class extends xn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wc=class extends xn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y),er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends xn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends xn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends xn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Is=class extends xn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y),tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(nu(a,c.x,h.x,f.x,d.x),nu(a,c.y,h.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Eo=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:Rs,CubicBezierCurve:So,CubicBezierCurve3:Wc,EllipseCurve:ar,LineCurve:wo,LineCurve3:Xc,QuadraticBezierCurve:To,QuadraticBezierCurve3:Is,SplineCurve:Ao}),qc=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Eo[s.type]().fromJSON(s))}return this}},Co=class extends qc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wo(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new To(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new So(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new ar(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gi=class i extends be{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],f=1/e,d=new I,u=new ht,l=new I,m=new I,_=new I,g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,l.x=p*1,l.y=-g,l.z=p*0,_.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,l.x=p*1,l.y=-g,l.z=p*0,m.copy(l),l.x+=_.x,l.y+=_.y,l.z+=_.z,l.normalize(),c.push(l.x,l.y,l.z),_.copy(m)}for(let M=0;M<=e;M++){let v=n+M*f*s,y=Math.sin(v),F=Math.cos(v);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*y,d.y=t[S].y,d.z=t[S].x*F,o.push(d.x,d.y,d.z),u.x=M/e,u.y=S/(t.length-1),a.push(u.x,u.y);let T=c[3*S+0]*y,A=c[3*S+1],b=c[3*S+0]*F;h.push(T,A,b)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let y=v+M*t.length,F=y,S=y+t.length,T=y+t.length+1,A=y+1;r.push(F,S,A),r.push(T,A,S)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var yi=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new I,f=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let l=n+d/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},je=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],l=[],m=0,_=[],g=n/2,p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(l,2));function M(){let y=new I,F=new I,S=0,T=(e-t)/n;for(let A=0;A<=r;A++){let b=[],x=A/r,C=x*(e-t)+t;for(let R=0;R<=s;R++){let D=R/s,L=D*c+a,V=Math.sin(L),B=Math.cos(L);F.x=C*V,F.y=-x*n+g,F.z=C*B,d.push(F.x,F.y,F.z),y.set(V,T,B).normalize(),u.push(y.x,y.y,y.z),l.push(D,1-x),b.push(m++)}_.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let x=_[b][A],C=_[b+1][A],R=_[b+1][A+1],D=_[b][A+1];(t>0||b!==0)&&(f.push(x,C,D),S+=3),(e>0||b!==r-1)&&(f.push(C,R,D),S+=3)}h.addGroup(p,S,0),p+=S}function v(y){let F=m,S=new ht,T=new I,A=0,b=y===!0?t:e,x=y===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,g*x,0),u.push(0,x,0),l.push(.5,.5),m++;let C=m;for(let R=0;R<=s;R++){let L=R/s*c+a,V=Math.cos(L),B=Math.sin(L);T.x=b*B,T.y=g*x,T.z=b*V,d.push(T.x,T.y,T.z),u.push(0,x,0),S.x=V*.5+.5,S.y=B*.5*x+.5,l.push(S.x,S.y),m++}for(let R=0;R<s;R++){let D=F+R,L=C+R;y===!0?f.push(L,L+1,D):f.push(L+1,L,D),A+=3}h.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cr=class i extends je{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yc=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),f(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new I,y=new I,F=new I;for(let S=0;S<e.length;S+=3)l(e[S+0],v),l(e[S+1],y),l(e[S+2],F),c(v,y,F,M)}function c(M,v,y,F){let S=F+1,T=[];for(let A=0;A<=S;A++){T[A]=[];let b=M.clone().lerp(y,A/S),x=v.clone().lerp(y,A/S),C=S-A;for(let R=0;R<=C;R++)R===0&&A===S?T[A][R]=b:T[A][R]=b.clone().lerp(x,R/C)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){let x=Math.floor(b/2);b%2===0?(u(T[A][x+1]),u(T[A+1][x]),u(T[A][x])):(u(T[A][x+1]),u(T[A+1][x+1]),u(T[A+1][x]))}}function h(M){let v=new I;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function f(){let M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=g(M)/2/Math.PI+.5,F=p(M)/Math.PI+.5;o.push(y,1-F)}m(),d()}function d(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],F=o[M+4],S=Math.max(v,y,F),T=Math.min(v,y,F);S>.9&&T<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),F<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function l(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let M=new I,v=new I,y=new I,F=new I,S=new ht,T=new ht,A=new ht;for(let b=0,x=0;b<r.length;b+=9,x+=6){M.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[x+0],o[x+1]),T.set(o[x+2],o[x+3]),A.set(o[x+4],o[x+5]),F.copy(M).add(v).add(y).divideScalar(3);let C=g(F);_(S,x+0,M,C),_(T,x+2,v,C),_(A,x+4,y,C)}}function _(M,v,y,F){F<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=F/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Wi=class extends Co{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Co().fromJSON(s))}return this}},H_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Du(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,f,d,u,l;if(n&&(r=Y_(i,t,r,e)),i.length>80*e){a=h=i[0],c=f=i[1];for(let m=e;m<s;m+=e)d=i[m],u=i[m+1],d<a&&(a=d),u<c&&(c=u),d>h&&(h=d),u>f&&(f=u);l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return lr(r,o,e,a,c,l,0),o}};function Du(i,t,e,n,s){let r,o;if(s===sx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=iu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=iu(r,i[r],i[r+1],o);return o&&Bo(o,o.next)&&(ur(o),o=o.next),o}function Xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Bo(e,e.next)||Te(e.prev,e,e.next)===0)){if(ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Q_(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?W_(i,n,s,r):G_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),ur(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=X_(Xi(i),t,e),lr(i,t,e,n,s,r,2)):o===2&&q_(i,t,e,n,s,r):lr(Xi(i),t,e,n,s,r,1);break}}}function G_(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,f=s<r?s<o?s:o:r<o?r:o,d=a<c?a<h?a:h:c<h?c:h,u=s>r?s>o?s:o:r>o?r:o,l=a>c?a>h?a:h:c>h?c:h,m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=u&&m.y>=d&&m.y<=l&&gs(s,a,r,c,o,h,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function W_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,f=s.y,d=r.y,u=o.y,l=a<c?a<h?a:h:c<h?c:h,m=f<d?f<u?f:u:d<u?d:u,_=a>c?a>h?a:h:c>h?c:h,g=f>d?f>u?f:u:d>u?d:u,p=Zc(l,m,t,e,n),M=Zc(_,g,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=M;){if(v.x>=l&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&gs(a,f,c,d,h,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=l&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&gs(a,f,c,d,h,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=l&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&gs(a,f,c,d,h,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=l&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&gs(a,f,c,d,h,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function X_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Bo(s,r)&&Lu(s,n,n.next,r)&&hr(s,r)&&hr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ur(n),ur(n.next),n=i=r),n=n.next}while(n!==i);return Xi(n)}function q_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ex(o,a)){let c=Uu(o,a);o=Xi(o,o.next),c=Xi(c,c.next),lr(o,t,e,n,s,r,0),lr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Y_(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=Du(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(tx(h));for(s.sort(Z_),r=0;r<s.length;r++)e=$_(s[r],e);return e}function Z_(i,t){return i.x-t.x}function $_(i,t){let e=J_(i,t);if(!e)return t;let n=Uu(e,i);return Xi(n,n.next),Xi(e,e.next)}function J_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,f=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&gs(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),hr(e,i)&&(d<f||d===f&&(e.x>s.x||e.x===s.x&&K_(s,e)))&&(s=e,f=d)),e=e.next;while(e!==a);return s}function K_(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function Q_(i,t,e,n){let s=i;do s.z===0&&(s.z=Zc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,j_(s)}function j_(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function Zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ex(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nx(i,t)&&(hr(i,t)&&hr(t,i)&&ix(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Bo(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Bo(i,t){return i.x===t.x&&i.y===t.y}function Lu(i,t,e,n){let s=jr(Te(i,t,e)),r=jr(Te(i,t,n)),o=jr(Te(e,n,i)),a=jr(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&Qr(i,e,t)||r===0&&Qr(i,n,t)||o===0&&Qr(e,i,n)||a===0&&Qr(e,t,n))}function Qr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jr(i){return i>0?1:i<0?-1:0}function nx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function hr(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function ix(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uu(i,t){let e=new $c(i.i,i.x,i.y),n=new $c(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function iu(i,t,e,n){let s=new $c(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];su(t),ru(n,t);let o=t.length;e.forEach(su);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ru(n,e[c]);let a=H_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function su(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ru(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ro=class i extends be{constructor(t=new Wi([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:l-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:rx,v,y=!1,F,S,T,A;p&&(v=p.getSpacedPoints(f),y=!0,u=!1,F=p.computeFrenetFrames(f,!1),S=new I,T=new I,A=new I),u||(g=0,l=0,m=0,_=0);let b=a.extractPoints(h),x=b.shape,C=b.holes;if(!pi.isClockWise(x)){x=x.reverse();for(let et=0,lt=C.length;et<lt;et++){let U=C[et];pi.isClockWise(U)&&(C[et]=U.reverse())}}let D=pi.triangulateShape(x,C),L=x;for(let et=0,lt=C.length;et<lt;et++){let U=C[et];x=x.concat(U)}function V(et,lt,U){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(lt,U)}let B=x.length,J=D.length;function W(et,lt,U){let Ct,rt,_t,ft=et.x-lt.x,Dt=et.y-lt.y,dt=U.x-et.x,P=U.y-et.y,w=ft*ft+Dt*Dt,G=ft*P-Dt*dt;if(Math.abs(G)>Number.EPSILON){let N=Math.sqrt(w),Z=Math.sqrt(dt*dt+P*P),q=lt.x-Dt/N,gt=lt.y+ft/N,ct=U.x-P/Z,xt=U.y+dt/Z,wt=((ct-q)*P-(xt-gt)*dt)/(ft*P-Dt*dt);Ct=q+ft*wt-et.x,rt=gt+Dt*wt-et.y;let st=Ct*Ct+rt*rt;if(st<=2)return new ht(Ct,rt);_t=Math.sqrt(st/2)}else{let N=!1;ft>Number.EPSILON?dt>Number.EPSILON&&(N=!0):ft<-Number.EPSILON?dt<-Number.EPSILON&&(N=!0):Math.sign(Dt)===Math.sign(P)&&(N=!0),N?(Ct=-Dt,rt=ft,_t=Math.sqrt(w)):(Ct=ft,rt=Dt,_t=Math.sqrt(w/2))}return new ht(Ct/_t,rt/_t)}let tt=[];for(let et=0,lt=L.length,U=lt-1,Ct=et+1;et<lt;et++,U++,Ct++)U===lt&&(U=0),Ct===lt&&(Ct=0),tt[et]=W(L[et],L[U],L[Ct]);let ut=[],nt,Mt=tt.concat();for(let et=0,lt=C.length;et<lt;et++){let U=C[et];nt=[];for(let Ct=0,rt=U.length,_t=rt-1,ft=Ct+1;Ct<rt;Ct++,_t++,ft++)_t===rt&&(_t=0),ft===rt&&(ft=0),nt[Ct]=W(U[Ct],U[_t],U[ft]);ut.push(nt),Mt=Mt.concat(nt)}for(let et=0;et<g;et++){let lt=et/g,U=l*Math.cos(lt*Math.PI/2),Ct=m*Math.sin(lt*Math.PI/2)+_;for(let rt=0,_t=L.length;rt<_t;rt++){let ft=V(L[rt],tt[rt],Ct);at(ft.x,ft.y,-U)}for(let rt=0,_t=C.length;rt<_t;rt++){let ft=C[rt];nt=ut[rt];for(let Dt=0,dt=ft.length;Dt<dt;Dt++){let P=V(ft[Dt],nt[Dt],Ct);at(P.x,P.y,-U)}}}let ot=m+_;for(let et=0;et<B;et++){let lt=u?V(x[et],Mt[et],ot):x[et];y?(T.copy(F.normals[0]).multiplyScalar(lt.x),S.copy(F.binormals[0]).multiplyScalar(lt.y),A.copy(v[0]).add(T).add(S),at(A.x,A.y,A.z)):at(lt.x,lt.y,0)}for(let et=1;et<=f;et++)for(let lt=0;lt<B;lt++){let U=u?V(x[lt],Mt[lt],ot):x[lt];y?(T.copy(F.normals[et]).multiplyScalar(U.x),S.copy(F.binormals[et]).multiplyScalar(U.y),A.copy(v[et]).add(T).add(S),at(A.x,A.y,A.z)):at(U.x,U.y,d/f*et)}for(let et=g-1;et>=0;et--){let lt=et/g,U=l*Math.cos(lt*Math.PI/2),Ct=m*Math.sin(lt*Math.PI/2)+_;for(let rt=0,_t=L.length;rt<_t;rt++){let ft=V(L[rt],tt[rt],Ct);at(ft.x,ft.y,d+U)}for(let rt=0,_t=C.length;rt<_t;rt++){let ft=C[rt];nt=ut[rt];for(let Dt=0,dt=ft.length;Dt<dt;Dt++){let P=V(ft[Dt],nt[Dt],Ct);y?at(P.x,P.y+v[f-1].y,v[f-1].x+U):at(P.x,P.y,d+U)}}}X(),j();function X(){let et=s.length/3;if(u){let lt=0,U=B*lt;for(let Ct=0;Ct<J;Ct++){let rt=D[Ct];It(rt[2]+U,rt[1]+U,rt[0]+U)}lt=f+g*2,U=B*lt;for(let Ct=0;Ct<J;Ct++){let rt=D[Ct];It(rt[0]+U,rt[1]+U,rt[2]+U)}}else{for(let lt=0;lt<J;lt++){let U=D[lt];It(U[2],U[1],U[0])}for(let lt=0;lt<J;lt++){let U=D[lt];It(U[0]+B*f,U[1]+B*f,U[2]+B*f)}}n.addGroup(et,s.length/3-et,0)}function j(){let et=s.length/3,lt=0;pt(L,lt),lt+=L.length;for(let U=0,Ct=C.length;U<Ct;U++){let rt=C[U];pt(rt,lt),lt+=rt.length}n.addGroup(et,s.length/3-et,1)}function pt(et,lt){let U=et.length;for(;--U>=0;){let Ct=U,rt=U-1;rt<0&&(rt=et.length-1);for(let _t=0,ft=f+g*2;_t<ft;_t++){let Dt=B*_t,dt=B*(_t+1),P=lt+Ct+Dt,w=lt+rt+Dt,G=lt+rt+dt,N=lt+Ct+dt;kt(P,w,G,N)}}}function at(et,lt,U){c.push(et),c.push(lt),c.push(U)}function It(et,lt,U){zt(et),zt(lt),zt(U);let Ct=s.length/3,rt=M.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);Kt(rt[0]),Kt(rt[1]),Kt(rt[2])}function kt(et,lt,U,Ct){zt(et),zt(lt),zt(Ct),zt(lt),zt(U),zt(Ct);let rt=s.length/3,_t=M.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Kt(_t[0]),Kt(_t[1]),Kt(_t[3]),Kt(_t[1]),Kt(_t[2]),Kt(_t[3])}function zt(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function Kt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ox(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Eo[s.type]().fromJSON(s)),new i(n,t.options)}},rx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],f=t[s*3+1];return[new ht(r,o),new ht(a,c),new ht(h,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],f=t[n*3+1],d=t[n*3+2],u=t[s*3],l=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-h)?[new ht(o,1-c),new ht(h,1-d),new ht(u,1-m),new ht(_,1-p)]:[new ht(a,1-c),new ht(f,1-d),new ht(l,1-m),new ht(g,1-p)]}};function ox(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fr=class i extends Yc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var dr=class i extends be{constructor(t=new Wi([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function h(f){let d=s.length/3,u=f.extractPoints(e),l=u.shape,m=u.holes;pi.isClockWise(l)===!1&&(l=l.reverse());for(let g=0,p=m.length;g<p;g++){let M=m[g];pi.isClockWise(M)===!0&&(m[g]=M.reverse())}let _=pi.triangulateShape(l,m);for(let g=0,p=m.length;g<p;g++){let M=m[g];l=l.concat(M)}for(let g=0,p=l.length;g<p;g++){let M=l[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,p=_.length;g<p;g++){let M=_[g],v=M[0]+d,y=M[1]+d,F=M[2]+d;n.push(v,y,F),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ax(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ax(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ge=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,f=[],d=new I,u=new I,l=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let M=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let F=0;F<=e;F++){let S=F/e;d.x=-t*Math.cos(s+S*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+S*r)*Math.sin(o+v*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(S+y,1-v),M.push(h++)}f.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let v=f[p][M+1],y=f[p][M],F=f[p+1][M],S=f[p+1][M+1];(p!==0||o>0)&&l.push(v,y,S),(p!==n-1||c<Math.PI)&&l.push(y,F,S)}this.setIndex(l),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pr=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],f=new I,d=new I,u=new I;for(let l=0;l<=n;l++)for(let m=0;m<=s;m++){let _=m/s*r,g=l/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(m/s),h.push(l/n)}for(let l=1;l<=n;l++)for(let m=1;m<=s;m++){let _=(s+1)*l+m-1,g=(s+1)*(l-1)+m-1,p=(s+1)*(l-1)+m,M=(s+1)*l+m;o.push(_,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qi=class i extends be{constructor(t=new Is(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,h=new ht,f=new I,d=[],u=[],l=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(l,2));function _(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),M(),p()}function g(v){f=t.getPointAt(v/e,f);let y=o.normals[v],F=o.binormals[v];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,A=Math.sin(T),b=-Math.cos(T);c.x=b*y.x+A*F.x,c.y=b*y.y+A*F.y,c.z=b*y.z+A*F.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let F=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),T=(s+1)*v+y,A=(s+1)*(v-1)+y;m.push(F,S,A),m.push(S,T,A)}}function M(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)h.x=v/e,h.y=y/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vi=class extends xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mr=class extends xi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Pt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function to(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends Ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:r=t,a=2*e-n;break;case eh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case th:o=t,c=2*n-e;break;case eh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,l=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,M=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,v=(-1-l)*g+(1.5+l)*_+.5*m,y=l*g-l*_;for(let F=0;F!==a;++F)r[F]=p*o[f+F]+M*o[h+F]+v*o[c+F]+y*o[d+F];return r}},Kc=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,f=(n-e)/(s-e),d=1-f;for(let u=0;u!==a;++u)r[u]=o[h+u]*d+o[c+u]*f;return r}},Qc=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case Tc:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&cx(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],f=t[a+1];if(h!==f&&(a!==1||h!==t[0]))if(s)c=!0;else{let d=a*n,u=d-n,l=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[l+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let l=0;l!==n;++l)e[u+l]=e[d+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Tc;var Yi=class extends An{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=oo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends An{};jc.prototype.ValueTypeName="color";var tl=class extends An{};tl.prototype.ValueTypeName="number";var el=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let f=h+a;h!==f;h+=4)Ae.slerpFlat(r,0,o,h-a,o,h,c);return r}},Io=class extends An{InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends An{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=oo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends An{};nl.prototype.ValueTypeName="vector";var il=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=h.length;d<u;d+=2){let l=h[d],m=h[d+1];if(l.global&&(l.lastIndex=0),l.test(f))return m}return null}}},lx=new il,sl=class{constructor(t){this.manager=t!==void 0?t:lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Po=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},za=new re,ou=new I,au=new I,Do=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var cu=new re,Zs=new I,ka=new I,rl=class extends Do{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zs),ka.copy(n.position),ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ka),n.updateMatrixWorld(),s.makeTranslation(-Zs.x,-Zs.y,-Zs.z),cu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu)}},Lo=class extends gr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ol=class extends Do{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new ol}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vl="\\[\\]\\.:\\/",hx=new RegExp("["+vl+"]","g"),Ml="[^"+vl+"]",ux="[^"+vl.replace("\\.","")+"]",fx=/((?:WC+[\/:])*)/.source.replace("WC",Ml),dx=/(WCOD+)?/.source.replace("WCOD",ux),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),gx=new RegExp("^"+fx+dx+px+mx+"$"),_x=["material","materials","bones","map"],al=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hx,"")}static parseTrackName(t){let e=gx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=al;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var bi=Math.PI/180,ye=(i,t,e)=>Math.min(e,Math.max(t,i)),Oo=i=>Math.min(1,Math.max(0,i)),_e=(i,t,e)=>i+(t-i)*e,bl=i=>i*i*(3-2*i),Si=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},wi=(i,t)=>1-Math.exp(-i*t);function $i(i,t,e,n=1,s=128){let r=document.createElement("canvas");r.width=Math.max(2,Math.round(i*s)),r.height=Math.max(2,Math.round(t*s));let o=r.getContext("2d");o.scale(s,s),e(o,i,t);let a=new Jn(r);return a.colorSpace=Ie,a.wrapS=a.wrapT=nr,a.anisotropy=n,a.userData.size=[i,t],a}function zo(i,t){if(!i)return null;let e=new Image;return e.onload=()=>{try{t(e)}catch{}},e.onerror=()=>{},e.decoding="async",e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),e}var ee=(i,t=.9,e)=>new vi(Object.assign({color:i,roughness:t},e));function ae(i,t,e,n=0,s=0,r=0,o=!0){let a=new we(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var Be=(i,t,e,n,s,r,o,a,c)=>ae(i,new $n(e,n,s),t,r,o,a,c);function Qn(i,t){i&&(i.traverse(e=>{e.geometry&&e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:e.material?[e.material]:[])n.map&&!(t&&t.has(n.map))&&n.map.dispose(),n.dispose()}),i.removeFromParent())}function Sl(i,t=6){let e=/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(i||"");if(!e)return null;let n=parseFloat(e[3]),s=parseFloat(e[4]);if(!(n>0&&s>0))return null;let r=i.replace(/<svg\b/,o=>o+` width="${Math.round(n*t)}" height="${Math.round(s*t)}"`);return r.indexOf("xmlns=")<0&&(r=r.replace(/<svg\b/,o=>o+' xmlns="http://www.w3.org/2000/svg"')),[r,n,s]}function Fu(i,t,e,n){let s=Sl(i);if(!s)return null;let r=t*s[1]/s[2],o=new vi({color:"#ffffff",roughness:1,alphaTest:.5,side:ke}),a=new we(new Fn(r,t),o);return a.visible=!1,a.castShadow=!1,a.receiveShadow=!1,zo(s[0],c=>{if(!a.parent)return;let h=document.createElement("canvas");h.width=Math.round(s[1]*6),h.height=Math.round(s[2]*6),h.getContext("2d").drawImage(c,0,0,h.width,h.height);let f=new Jn(h);f.colorSpace=Ie,f.anisotropy=e,o.map=f,o.needsUpdate=!0,a.visible=!0,n()}),a.userData.w=r,a}var Nu=(i,t=.45)=>{let e=new Wi;for(let n=0;n<10;n++){let s=n*Math.PI/5+Math.PI/2,r=n%2?i*t:i;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},xx=[[0,-17],[3.2,-9.6],[9.6,-13],[7.8,-5.4],[15.4,-4.8],[10,.4],[14.6,4.8],[6.6,4.6],[5.8,13],[0,7.6],[-5.8,13],[-6.6,4.6],[-14.6,4.8],[-10,.4],[-15.4,-4.8],[-7.8,-5.4],[-9.6,-13],[-3.2,-9.6]];function yx(i){if(i==="ball")return new Ge(.075,14,10).translate(0,-.085,0);let t=new Wi;if(i==="flag")t.moveTo(-.1,0),t.lineTo(.1,0),t.lineTo(0,-.2),t.closePath();else if(i==="heart")t.moveTo(0,-.2),t.bezierCurveTo(-.15,-.11,-.16,-.03,-.12,0),t.bezierCurveTo(-.08,.03,-.02,.02,0,-.03),t.bezierCurveTo(.02,.02,.08,.03,.12,0),t.bezierCurveTo(.16,-.03,.15,-.11,0,-.2);else{if(i==="star")return new dr(Nu(.1)).translate(0,-.1,0);if(i==="flower")return new yi(.085,20).translate(0,-.09,0);if(i==="leaf")xx.forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*.0075,-n*.0075-.13)),t.closePath();else return null}return new dr(t)}function Bu(i,t,e){let n={solid:0,item:null,board:null,hang:null,strings:[],u:0,v:0,key:""},s=new he;i.add(s);function r(){for(let a of n.strings)Qn(a);n.strings=[],Qn(n.item),n.item=null,n.board=null,Qn(n.hang),n.hang=null,n.solid=0}function o(){let a=new he,c=ee("#3E8A45",.9),h=ee("#347A3C",.9);ae(a,new je(.08,.1,.24,12),ee("#8B5A3C",.9),0,.12,0),[[.5,.62,.2],[.4,.56,.56],[.29,.5,.9]].forEach(([u,l,m],_)=>ae(a,new cr(u,l,24),_%2?h:c,0,m+l/2,0));let f=ae(a,new Ro(Nu(.12),{depth:.03,bevelEnabled:!1}),ee("#F5C843",.5,{emissive:"#F5C843",emissiveIntensity:.25}),0,1.47,-.015,!1);f.name="star";let d=["#E8505A","#F5C843","#7EC4E8","#FFFFFF"];return[[.3,.42,.5],[-.34,.5,2.2],[.1,.5,3.9],[.27,.8,1.3],[-.24,.82,3.2],[.02,.86,5.2],[.16,1.12,2.6],[-.15,1.14,.4]].forEach(([u,l,m],_)=>{let g=Math.abs(u)+.02;ae(a,new Ge(.052,12,8),ee(d[_%4],.45),Math.cos(m)*g,l,Math.sin(m)*g,!1)}),a}return n.set=(a,c,h,f)=>{if(r(),!!a){if(a.garland&&a.garland[0]){let[d,u]=a.garland,l=yx(d);l&&c.forEach(m=>{let _=new he;_.position.z=.02,m.g.add(_),n.strings.push(_);let g=h*.05,p=h*.95,M=f-.1,v=.1+h*.03,y=new Is(new I(g,M,.02),new I((g+p)/2,M-v*2,.02),new I(p,M,.02)),F=ae(_,new qi(y,24,.008,5),ee("#B9A79A",.9),0,0,0,!1);F.receiveShadow=!1;let S=u.map(T=>ee(T,.8,{side:ke}));for(let T=1;T<11;T++){let A=y.getPoint(T/11),b=ae(_,l,S[T%S.length],A.x,A.y,d==="ball"?.06:.03,!1);if(b.receiveShadow=!1,d==="flower"){let x=ae(_,new yi(.032,12),ee("#F5C04A",.8),A.x,A.y-.09,.034,!1);x.receiveShadow=!1}}_.traverse(T=>{T.castShadow=!1})})}if(a.item){let d=n.item=new he;if(s.add(d),a.id==="christmas")d.add(o()),n.solid=.5;else{let u=Sl(a.item),l=u?1.05*u[2]/u[1]*1.08:1.2,m=n.board=Fu(a.item,l,t,e);m&&(m.position.y=l/2-l*.04,d.add(m));let _=ae(d,new yi(.42,24),new hn({color:"#3A283C",transparent:!0,opacity:.16,depthWrite:!1}),0,.012,0,!1);_.rotation.x=-Math.PI/2,_.receiveShadow=!1,n.solid=.42}d.position.set(n.u,0,n.v)}if(a.hang&&c[0]){let d=Sl(a.hang),u=d?.42*d[2]/d[1]:.63,l=Fu(a.hang,u,t,e);if(l){let m=n.hang=new he;m.position.set(c[0].at(h/2-1.25),f-.46,.06),c[0].g.add(m),l.position.y=-u/2,m.add(l)}}e()}},n.place=(a,c)=>{n.u=a,n.v=c,n.item&&n.item.position.set(a,0,c)},n.update=(a,c,h,f)=>{let d=!1;if(n.board&&n.item){let u=Math.atan2(h.position.x-n.item.position.x,h.position.z-n.item.position.z);Math.abs(u-n.item.rotation.y)>.002&&(n.item.rotation.y=u)}return n.hang&&!f&&(n.hang.rotation.z=Math.sin(c*2.1)*.1,d=!0),d},n.dispose=()=>{r(),i.remove(s)},n}var Ti=3.35,wl=.14,ue=.16,Ai={morning:{hemi:["#fff3e8","#f1e2d2",2.15],sun:["#ffd9b4",1.9,[.9,.62,.5]],fill:.45,lamp:0,glow:0},day:{hemi:["#ffffff","#f3ebdf",2.3],sun:["#fff6e6",1.9,[.5,.9,.75]],fill:.5,lamp:0,glow:0},evening:{hemi:["#ffd9bd","#d9a384",1.55],sun:["#ff9d5e",2.3,[-.95,.5,.5]],fill:.35,lamp:2.5,glow:.35},night:{hemi:["#98a4ea","#3a4078",1.4],sun:["#9db2ff",.7,[-.6,.9,.45]],fill:.15,lamp:13,glow:1}},Ou={morning:["#FFC4A3","#CFE9FF"],day:["#9ED2F4","#DDF2FF"],evening:["#F3906A","#F9D29C"],night:["#141A3A","#323A74"]};function vx(i,t){let e=i.pc,n=(s,r,o)=>$i(s,r,a=>{a.fillStyle=i.base,a.fillRect(0,0,s,r),a.fillStyle=e,o(a)},t);switch(i.pat){case"stripe":return n(.5,.5,s=>s.fillRect(.15,0,.2,.5));case"check":return n(1,1,s=>{s.fillRect(0,0,.5,1),s.fillRect(0,0,1,.5)});case"wood":return n(.7,.5,s=>s.fillRect(0,0,.035,.5));case"star":return n(1,1,s=>{for(let[r,o,a]of[[.25,.25,.05],[.75,.7,.034]]){s.beginPath();for(let c=0;c<10;c++){let h=c*Math.PI/5-Math.PI/2,f=c%2?a*.45:a;s.lineTo(r+Math.cos(h)*f,o+Math.sin(h)*f)}s.fill()}for(let[r,o]of[[.6,.2],[.2,.78]])s.beginPath(),s.arc(r,o,.018,0,7),s.fill()});case"heart":return n(.8,.8,s=>{for(let[r,o]of[[.22,.22],[.62,.62]])s.save(),s.translate(r,o),s.scale(.62,.62),s.beginPath(),s.moveTo(0,.1),s.bezierCurveTo(-.15,0,-.19,-.09,-.12,-.14),s.bezierCurveTo(-.07,-.175,-.02,-.14,0,-.1),s.bezierCurveTo(.02,-.14,.07,-.175,.12,-.14),s.bezierCurveTo(.19,-.09,.15,0,0,.1),s.fill(),s.restore()})}return n(.5,.5,s=>{s.beginPath(),s.arc(.25,.25,.06,0,7),s.fill()})}function Mx(i,t){let e="rgba(120,80,40,.16)";return i.pat==="tile"?$i(1,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,1,1),n.fillStyle=i.c2,n.fillRect(0,0,.5,.5),n.fillRect(.5,.5,.5,.5)},t):i.pat==="tatami"?$i(2,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,2,1),n.fillStyle="rgba(90,110,50,.12)";for(let s of[.25,.5,.75])n.fillRect(0,s-.01,2,.02);n.fillStyle="rgba(90,110,50,.4)",n.fillRect(0,0,2,.023),n.fillRect(0,.977,2,.023),n.fillRect(0,0,.023,1),n.fillRect(1.977,0,.023,1)},t):i.pat==="plain"?$i(.5,.5,n=>{n.fillStyle=i.c1,n.fillRect(0,0,.5,.5),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(.25,.25,.028,0,7),n.fill()},t):$i(3,1,n=>{n.fillStyle=i.c1,n.fillRect(0,0,3,1),n.fillStyle=i.c2,n.globalAlpha=.28,n.fillRect(0,.5,1,.5),n.fillRect(1,0,2,.5),n.globalAlpha=1,n.fillStyle=e,n.fillRect(0,0,3,.018),n.fillRect(0,.982,3,.018),n.fillRect(0,.482,3,.036),n.fillRect(.982,0,.036,.5),n.fillRect(2.482,.5,.036,.5)},t)}function bx(i,t){return $i(2,2,e=>{if(i.stripe){e.fillStyle=i.stripe[1],e.fillRect(0,0,2,2),e.fillStyle=i.stripe[0];for(let s=0;s<2;s+=.25)e.fillRect(s,0,.15,2);return}let n=i.id==="tricolore"?[[1,"#1F4FA3"],[.86,"#D9272E"],[.76,"#FFFFFF"],[.68,"#1F4FA3"]]:[[1,i.rings[2]],[.63,i.rings[1]],[.58,i.rings[0]]];for(let[s,r]of n)e.fillStyle=r,e.beginPath(),e.arc(1,1,s,0,7),e.fill()},t)}function zu(i,t){let e=new Po("#ffffff","#e9dccb",2),n=new _r("#fff6e6",2);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-4e-4,n.shadow.normalBias=.03;let s=new _r("#ffffff",.6),r=new Lo("#ffd08a",0,11,1.6);i.add(e,n,n.target,s,s.target,r);let o=256,a=292,c=document.createElement("canvas");c.width=o,c.height=a;let h=document.createElement("canvas");h.width=o,h.height=a;let f=document.createElement("canvas");f.width=o,f.height=a;let d=new Jn(c);d.colorSpace=Ie;let u=new Set([d]),l={n:5,tod:"day",room:null,shell:null,items:null,walls:[],posts:[],clock:null,lampShade:null,food:null,viewImg:null,weather:null,wAcc:0,frame:null,spots:{},obstacles:[],bed:{u:3.5,v:1.1,r:.9},season:null,dirty:!0,keys:{},lights:{hemi:e,sun:n,fill:s,lampLight:r}},m=l.season=Bu(i,t,()=>{l.dirty=!0});function _(){let S=h.getContext("2d"),T=Ou[l.tod]||Ou.day,A=S.createLinearGradient(0,0,0,a),b=l.tod==="night";A.addColorStop(0,T[0]),A.addColorStop(1,T[1]),S.globalAlpha=1,S.fillStyle=A,S.fillRect(0,0,o,a);let x=(C,R,D,L,V)=>{S.globalAlpha=V,S.fillStyle=L,S.beginPath(),S.arc(C,R,D,0,7),S.fill(),S.globalAlpha=1};if(b){for(let C=0;C<26;C++)x((C*97+31)%o,(C*61+17)%(a*.8),C%3?1.6:2.3,"#FFFFFF",.8);x(198,62,30,"#F6F0C8",1),S.fillStyle=T[0],S.beginPath(),S.arc(184,55,28,0,7),S.fill()}else x(198,62,44,"#FFE6A1",.35),x(198,62,34,"#FFE6A1",1);if(S.globalAlpha=b?.15:.9,S.fillStyle="#FFFFFF",S.beginPath(),S.ellipse(84,190,50,19,0,0,7),S.fill(),S.beginPath(),S.ellipse(80,176,26,22,0,0,7),S.fill(),S.globalAlpha=1,l.viewImg){let C=Math.max(o/100,a/128),R=100*C,D=128*C;if(b){let L=f.getContext("2d");L.globalCompositeOperation="source-over",L.clearRect(0,0,o,a),L.drawImage(l.viewImg,(o-R)/2,a-D,R,D),L.globalCompositeOperation="source-atop",L.fillStyle="rgba(8,10,30,.5)",L.fillRect(0,0,o,a),S.drawImage(f,0,0)}else S.drawImage(l.viewImg,(o-R)/2,a-D,R,D)}g(0,0)}function g(S){let T=c.getContext("2d");T.globalAlpha=1,T.drawImage(h,0,0);let A=l.weather;if(!A){d.needsUpdate=!0;return}if(A==="rain"){T.strokeStyle="rgba(255,255,255,.55)",T.lineWidth=2,T.beginPath();for(let b=0;b<26;b++){let x=b*53%(o+60)-30,C=(b*89+S*520)%(a+60)-30;T.moveTo(x,C),T.lineTo(x-7,C+26)}T.stroke()}else{let b=A==="snow"?["#FFFFFF","#FFFFFF"]:A==="petals"?["#F9C6D3","#F4B4C6"]:["#E8705A","#F0A04B"],x=A==="snow"?26:A==="petals"?16:20;for(let C=0;C<22;C++){let R=(C*71+23)%o+Math.sin(S*.9+C)*(A==="snow"?5:9),D=(C*131%a+S*x*(1+C%3*.25))%(a+16)-8;T.fillStyle=b[C%2],T.beginPath(),A==="snow"?T.arc(R,D,C%2?3:4,0,7):T.ellipse(R,D,6.5,4.2,S*.8+C,0,7),T.fill()}}d.needsUpdate=!0}function p(S){Qn(l.shell,u);let T=l.shell=new he;i.add(T);let A=l.n,b=ee("#FFFFFF",.8),x=ee("#F3EDE4",.9),C=Mx(S.floor,t);C.repeat.set(A/C.userData.size[0],A/C.userData.size[1]);let R=ae(T,new Fn(A,A),ee("#ffffff",.92,{map:C}),A/2,0,A/2,!1);R.rotation.x=-Math.PI/2;let D=new Pt(S.floor.c2).lerp(new Pt("#6A4A34"),.28);Be(T,ee(D,.95),A+ue*2,wl,A+ue*2,A/2,-wl/2-.002,A/2,!1);let L=vx(S.wall,t);L.repeat.set(A/L.userData.size[0],Ti/L.userData.size[1]);let V=ee("#ffffff",.95,{map:L}),B=[{id:"A",pos:[0,0,A],ry:Math.PI/2,at:ot=>A-ot},{id:"B",pos:[0,0,0],ry:0,at:ot=>ot},{id:"C",pos:[A,0,0],ry:-Math.PI/2,at:ot=>ot},{id:"D",pos:[A,0,A],ry:Math.PI,at:ot=>A-ot}],J=l.walls;l.walls=B.map((ot,X)=>{let j=new he;return j.position.set(...ot.pos),j.rotation.y=ot.ry,T.add(j),ae(j,new $n(A,Ti,ue),[x,x,x,x,V,x],A/2,Ti/2,-ue/2,!1),Be(j,b,A,.1,ue+.06,A/2,Ti+.05,-ue/2,!1),Be(j,b,A,.17,.035,A/2,.085,.018,!1),{id:ot.id,g:j,at:ot.at,k:J[X]?J[X].k:1,show:!0}});let[W,tt,ut,nt]=l.walls;{let ot=new he;ot.position.set(W.at(A/2),1.7,0),W.g.add(ot),Be(ot,b,2.04,1.78,.07,0,0,.035),ae(ot,new Fn(1.78,1.52),new hn({map:d,toneMapped:!1}),0,0,.074,!1),Be(ot,b,.07,1.52,.03,0,0,.08,!1),Be(ot,b,1.78,.07,.03,0,0,.08,!1),Be(ot,x,2.24,.1,.22,0,-.94,.11)}{let ot=new he;ot.position.set(tt.at(A*.26),2.2,.03),tt.g.add(ot);let X=ae(ot,new je(.36,.36,.05,40),ee("#FFFFFF",.7),0,0,0);X.rotation.x=Math.PI/2,ae(ot,new pr(.36,.042,10,48),ee("#F2B8C6",.7),0,0,.01);let j=ee("#3A3147",.6),pt=new he,at=new he;pt.position.z=at.position.z=.034,ot.add(pt,at),Be(pt,j,.046,.18,.016,0,.08,0,!1),Be(at,j,.032,.27,.016,0,.125,.006,!1),ae(ot,new Ge(.03,12,8),ee("#EC6C8A",.6),0,0,.04,!1),l.clock={hour:pt,min:at}}{let ot=new he;ot.position.set(tt.at(A*.58),1.72,0),ot.rotation.z=-.07,tt.g.add(ot),Be(ot,b,.95,.95,.06,0,0,.03);let X=ee("#ffffff",.9);ae(ot,new Fn(.78,.78),X,0,0,.064,!1),Be(ot,ee("#B9A79A",.8),.02,.2,.02,0,.57,.02,!1),l.frame={g:ot,mat:X,src:null},ot.visible=!1}{let ot=new he;ot.position.set(ut.at(ye(A*.6,1,A-1)),0,0),ut.g.add(ot),Be(ot,b,1.28,2.5,.05,0,1.25,.025),Be(ot,ee("#E7C49A",.85),1.1,2.36,.05,0,1.18,.045);let X=ee("#F2DBB9",.85);Be(ot,X,.7,.74,.02,0,1.78,.075,!1),Be(ot,X,.7,.8,.02,0,.72,.075,!1),ae(ot,new Ge(.06,14,10),ee("#F2B544",.35,{metalness:.5}),.4,1.22,.1)}{let ot=new he;ot.position.set(nt.at(ye(A*.58,1.2,A-1.2)),1.55,0),nt.g.add(ot),Be(ot,ee("#FFFFFF",.85),1.6,.07,.36,0,0,.18),[["#EC6C8A",.36],["#6FABE3",.43],["#EFB443",.31]].forEach(([j,pt],at)=>Be(ot,ee(j,.8),.12,pt,.25,-.6+at*.14,.035+pt/2,.17)),ae(ot,new je(.11,.085,.18,16),ee("#E08D6D",.85),.42,.125,.18);let X=ee("#7CC28F",.85);for(let j of[-1,1]){let pt=ae(ot,new Ge(.12,14,10),X,.42+j*.07,.33,.18);pt.scale.set(.7,1.25,.5),pt.rotation.z=-j*.45}}for(let ot of l.walls)ot.g.traverse(X=>{X.castShadow=!1});l.posts=[[0,0,0,1],[A,0,1,2],[A,A,2,3],[0,A,3,0]].map(([ot,X,j,pt])=>{let at=Be(T,x,ue+.03,Ti+.1,ue+.03,ot+(ot?ue/2:-ue/2),0,X+(X?ue/2:-ue/2),!1);return at.geometry.translate(0,(Ti+.1)/2,0),{m:at,a:l.walls[j],b:l.walls[pt]}});let Mt=A*.75+1.6;Object.assign(n.shadow.camera,{left:-Mt,right:Mt,top:Mt,bottom:-Mt,near:1,far:60}),n.shadow.camera.updateProjectionMatrix(),n.target.position.set(A/2,0,A/2),s.target.position.set(A/2,1,A/2),l.keys.frame=null,l.keys.season=null}function M(S){Qn(l.items,u);let T=l.items=new he;i.add(T);let A=x=>{let C=new he;return C.userData.id=x,T.add(C),C},b=l.it={};if(!S.rug.none){let x=b.rug=A("rug"),C=bx(S.rug,t);C.wrapS=C.wrapT=Xn;let R=ae(x,new yi(1.9,64),ee("#ffffff",1,{map:C}),0,.014,0,!1);R.rotation.x=-Math.PI/2,ae(x,new je(1.9,1.9,.012,64,1,!0),ee(S.rug.stripe?S.rug.stripe[0]:S.rug.id==="tricolore"?"#1F4FA3":S.rug.rings[2],1),0,.008,0,!1)}{let x=b.bed=A("bed"),C=S.bed,R=ae(x,new pr(.62,.25,18,44),ee(C.c,.95),0,.2,0);R.rotation.x=Math.PI/2,R.scale.z=.8;let D=ae(x,new Ge(.64,32,16),ee(C.i,1),0,.14,0,!1);D.scale.y=.26}{let x=b.bowl=A("bowl"),C=[[0,0],[.27,0],[.31,.04],[.37,.26],[.39,.29],[.36,.3],[.33,.27],[.3,.2],[0,.2]].map(D=>new ht(D[0],D[1]));ae(x,new Gi(C,36),ee("#6FC3AE",.55));let R=l.food=new he;x.add(R),[[-.13,.02,"#C98A48"],[-.04,-.1,"#B57638"],[.09,-.08,"#C98A48"],[.15,.05,"#B57638"],[.02,.08,"#D39A5A"],[-.06,.14,"#B57638"]].forEach(([D,L,V])=>{let B=ae(R,new Ge(.085,14,10),ee(V,1),D,.215,L,!1);B.scale.y=.7}),R.visible=!!l.filled}{let x=b.plant=A("plant");ae(x,new je(.2,.14,.42,24),ee("#F1A889",.85),0,.21,0),ae(x,new je(.225,.225,.07,24),ee("#E08F70",.85),0,.42,0),ae(x,new je(.18,.18,.02,20),ee("#7A5A44",1),0,.45,0,!1);let C=ee("#7CC28F",.8),R=ee("#5FAE78",.8);[[0,.08,1.02,.34],[1.2,.5,.78,.3],[2.5,.42,.86,.3],[3.8,.55,.7,.28],[5,.3,.92,.3]].forEach(([D,L,V,B],J)=>{let W=new he;W.position.y=.44,W.rotation.y=D,x.add(W);let tt=new he;tt.rotation.z=-L,W.add(tt),ae(tt,new Ge(.5,14,12),J%2?R:C,0,V/2,0).scale.set(B,V,.12)})}{let x=b.lamp=A("lamp"),C=ee("#8C7A86",.6);ae(x,new je(.2,.22,.05,24),C,0,.025,0),ae(x,new je(.025,.025,1.2,10),C,0,.62,0),l.lampShade=ee("#FFF3D6",.9,{emissive:"#FFD890",emissiveIntensity:0,side:ke}),ae(x,new je(.11,.25,.44,28,1,!0),l.lampShade,0,1.42,0)}}function v(S){let T=l.n,A=l.it,b={rug:[T/2,T/2],bed:[T-1.5,1.1],bowl:[1,T-1.5],plant:[.5,T-.5],lamp:[T-.5,.5],deco:[T*.4,.55]},x={};for(let C in b){let R=S&&S[C];x[C]=R&&isFinite(R.u)&&isFinite(R.v)?[ye(R.u,0,T),ye(R.v,0,T)]:b[C]}l.spots=x;for(let C of["rug","bed","bowl","plant","lamp"])A[C]&&(A[C].position.x=x[C][0],A[C].position.z=x[C][1]);r.position.set(x.lamp[0],1.42,x.lamp[1]),l.bed={u:x.bed[0],v:x.bed[1],r:.9},l.obstacles=[{id:"bowl",u:x.bowl[0],v:x.bowl[1],r:.42},{id:"plant",u:x.plant[0],v:x.plant[1],r:.3},{id:"lamp",u:x.lamp[0],v:x.lamp[1],r:.26}],m.place(x.deco[0],x.deco[1]),m.solid&&l.obstacles.push({id:"deco",u:x.deco[0],v:x.deco[1],r:m.solid})}function y(){let S=Ai[l.tod]||Ai.day,T=l.n;e.color.set(S.hemi[0]),e.groundColor.set(S.hemi[1]),e.intensity=S.hemi[2],n.color.set(S.sun[0]),n.intensity=S.sun[1];let A=new I(...S.sun[2]).normalize();n.position.set(T/2,0,T/2).addScaledVector(A,24),s.position.set(T/2,1,T/2).add(new I(-A.x,.5,-A.z).multiplyScalar(10)),s.intensity=S.fill,r.intensity=S.lamp,l.lampShade&&(l.lampShade.emissiveIntensity=S.glow),_()}l.tint=()=>{let S=x=>{let C=new Pt(x.hemi[0]),R=new Pt(x.hemi[1]),D=new Pt(x.sun[0]);return L=>(C[L]+R[L])*.5*x.hemi[2]+D[L]*x.sun[1]*.3},T=S(Ai[l.tod]||Ai.day),A=S(Ai.day),b=x=>Math.min(1,T(x)/A(x));return new Pt(b("r"),b("g"),b("b"))},l.set=S=>{l.room=S;let T=ye(Math.round(S.n)||5,3,12),A=l.keys,b=JSON.stringify,x=b([T,S.wall,S.floor]),C=b([S.rug,S.bed]),R=b([S.view||""]),D=b([T,S.season||null]),L=!1;if(A.shell!==x&&(l.n=T,p(S),A.shell=x,L=!0),(A.items!==C||!l.items)&&(M(S),A.items=C,L=!0),A.view!==R){A.view=R,l.viewImg=null,L=!0;let V=R;S.view&&zo(S.view,B=>{A.view===V&&(l.viewImg=B,_(),l.dirty=!0)})}A.season!==D&&(A.season=D,m.set(S.season||null,l.walls,l.n,Ti)),l.weather=S.season&&S.season.weather||null,v(S.spots),S.tod&&S.tod!==l.tod&&(l.tod=S.tod,L=!0),L&&y(),l.setPhoto(S.photo||null),l.dirty=!0},l.setTod=S=>{S&&S!==l.tod&&Ai[S]&&(l.tod=S,y(),l.dirty=!0)},l.setBowl=S=>{l.filled=!!S,l.food&&(l.food.visible=l.filled),l.dirty=!0},l.setPhoto=S=>{let T=l.frame;if(!T||l.keys.frame===S||(l.keys.frame=S,T.mat.map&&(T.mat.map.dispose(),T.mat.map=null,T.mat.needsUpdate=!0),T.g.visible=!1,!S))return;let A=new Image;A.onload=()=>{if(l.keys.frame!==S||l.frame!==T)return;let b=document.createElement("canvas"),x=Math.min(A.naturalWidth,A.naturalHeight)||1;b.width=b.height=256;try{b.getContext("2d").drawImage(A,(A.naturalWidth-x)/2,(A.naturalHeight-x)/2,x,x,0,0,256,256)}catch{return}let C=new Jn(b);C.colorSpace=Ie,T.mat.map=C,T.mat.needsUpdate=!0,T.g.visible=!0,l.dirty=!0},A.onerror=()=>{},A.src=S};let F=-1;return l.update=(S,T,A,b,x)=>{let C=l.n,R=A.position,D=.35,L=!1;l.walls.forEach((J,W)=>{J.show=W===0?R.x>D:W===1?R.z>D:W===2?R.x<C-D:R.z<C-D;let tt=J.show?1:0;Math.abs(J.k-tt)>.002?(J.k=x||b?tt:_e(J.k,tt,wi(S,12)),L=!0):J.k=tt,J.g.scale.y=Math.max(.001,J.k),J.g.visible=J.k>.01});for(let J of l.posts){let W=Math.max(J.a.k,J.b.k);J.m.scale.y=Math.max(.001,W),J.m.visible=W>.01}let V=new Date,B=V.getMinutes();if(l.clock&&B!==F){F=B;let J=V.getHours()%12+B/60;l.clock.min.rotation.z=-B/60*Math.PI*2,l.clock.hour.rotation.z=-J/12*Math.PI*2,L=!0}return l.weather&&!b&&(l.wAcc+=S,l.wAcc>.066&&(l.wAcc=0,g(T),L=!0)),m.update(S,T,A,b)&&(L=!0),l.dirty&&(l.dirty=!1,L=!0),L},l.framePts=()=>{let S=l.n,T=[],A=Ti+.12;for(let D of[-ue,S+ue])for(let L of[-ue,S+ue])T.push(new I(D,-wl,L));let[b,x,C,R]=l.walls;return b&&b.show&&T.push(new I(-ue,A,-ue),new I(-ue,A,S+ue)),x&&x.show&&T.push(new I(-ue,A,-ue),new I(S+ue,A,-ue)),C&&C.show&&T.push(new I(S+ue,A,-ue),new I(S+ue,A,S+ue)),R&&R.show&&T.push(new I(-ue,A,S+ue),new I(S+ue,A,S+ue)),T},l.dispose=()=>{Qn(l.shell,u),Qn(l.items,u),m.dispose(),l.frame&&l.frame.mat.map&&l.frame.mat.map.dispose(),d.dispose(),i.remove(e,n,n.target,s,s.target,r),n.shadow.map&&n.shadow.map.dispose()},l}var yr=24,Ji=45*bi,ko=30*bi,ku=6*bi,Vu=80*bi,Nn=1.6,Sx=.7;function Hu(i){let t=new He(yr,1,1,160),e=new He(yr,1,1,400),n=new I,s=new I,r=new I,o=new I,a=Math.tan(yr*bi/2),c={cam:t,az:Ji,el:ko,z:0,W:1,H:1,cur:{az:Ji,el:ko,d:30,t:new I(2.5,1.2,2.5),ready:!1},fit:{c:new I,d:30},pad:{x:12,top:16,bottom:22}},h=(u,l,m)=>m.set(Math.sin(u)*Math.cos(l),Math.sin(l),Math.cos(u)*Math.cos(l));c.resize=(u,l)=>{c.W=Math.max(1,u),c.H=Math.max(1,l),t.aspect=c.W/c.H,t.updateProjectionMatrix()},c.orbit=(u,l)=>{c.az+=u,c.el=ye(c.el+l,ku,Vu)},c.turn=u=>{let l=Math.round((c.az-Ji)/(Math.PI/2));c.az=Ji+(l+(u>0?1:-1))*Math.PI/2},c.setView=(u,l)=>{u!=null&&(c.az=u),l!=null&&(c.el=ye(l,ku,Vu))},c.snap=()=>{c.cur.ready=!1},c.quarter=()=>(Math.round((Ji-c.az)/(Math.PI/2))%4+4)%4,c.setQuarter=u=>{c.az+=Si(Ji-(Math.round(+u||0)%4+4)%4*Math.PI/2,c.az),c.el=ko};function f(u,l){let m=i.framePts(),_=i.n,g=c.fit.c.set(_/2,3.35*.3,_/2),p=1-2*c.pad.x/c.W,M=1-2*c.pad.top/c.H,v=1-2*c.pad.bottom/c.H;e.aspect=c.W/c.H,e.updateProjectionMatrix(),h(u,l,o);let y=30;for(let F=0;F<3;F++){let S=2,T=300,A=0,b=0,x=0,C=0,R=D=>{e.position.copy(g).addScaledVector(o,D),e.lookAt(g),e.updateMatrixWorld(),A=x=9,b=C=-9;for(let L of m)n.copy(L).project(e),A=Math.min(A,n.x),b=Math.max(b,n.x),x=Math.min(x,n.y),C=Math.max(C,n.y);return A>=-p&&b<=p&&x>=-v&&C<=M};for(let D=0;D<18;D++){let L=(S+T)/2;R(L)?T=L:S=L}y=T,R(y),s.setFromMatrixColumn(e.matrixWorld,0),r.setFromMatrixColumn(e.matrixWorld,1),g.addScaledVector(s,(A+b)/2*y*a*e.aspect).addScaledVector(r,((x+C)/2-(M-v)/2)*y*a)}return c.fit.d=y,c.fit}let d=new I;return c.update=(u,l,m)=>{let _=f(c.az,c.el),g=Math.min(_.d,Nn*1.05/(2*a*(c.W/c.H)*.54)),p=ye(c.z,0,1),M=c.cur,v=Math.exp(_e(Math.log(_.d),Math.log(g),p));d.copy(_.c).lerp(n.set(l.u,Nn*Sx+(l.y||0),l.v),p);let y=M.ready&&!m?wi(u,9):1,F=M.az+M.el*3+M.d+M.t.x+M.t.y+M.t.z;M.az=_e(M.az,c.az,y),M.el=_e(M.el,c.el,y),M.d=_e(M.d,v,y),M.t.lerp(d,y),M.ready=!0,h(M.az,M.el,o),t.position.copy(M.t).addScaledVector(o,M.d),t.lookAt(M.t),t.updateMatrixWorld();let S=M.az+M.el*3+M.d+M.t.x+M.t.y+M.t.z;return Math.abs(S-F)>1e-4||Math.abs(c.az-M.az)>.001||Math.abs(v-M.d)>.001},c.yawFrom=(u,l)=>Math.atan2(t.position.x-u,t.position.z-l),c.elevFrom=(u,l,m)=>Math.atan2(t.position.y-l,Math.hypot(t.position.x-u,t.position.z-m)),c.project=(u,l,m,_)=>{n.set(u,l,m).applyMatrix4(t.matrixWorldInverse);let g=-n.z;return n.applyMatrix4(t.projectionMatrix),_.x=(n.x+1)/2*c.W,_.y=(1-n.y)/2*c.H,_.z=g,_},c.ppu=u=>c.H/(2*a*Math.max(.5,u)),c.depthOf=(u,l,m)=>-n.set(u,l,m).applyMatrix4(t.matrixWorldInverse).z,c.turned=()=>Math.abs(Si(c.az,Ji))>.05||Math.abs(c.el-ko)>.05,c}var Gl={};Yl(Gl,{PET_ID_LAYER:()=>Ho,__dbg:()=>xy,disposePet3D:()=>ea,makePet3D:()=>Hl,petGain:()=>zl,petIdMaterial:()=>br,poseDaizu:()=>na,setPetGain:()=>kl,setPetTint:()=>Ol,setPetView:()=>af});function Wu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new be,h=0;for(let f=0;f<i.length;++f){let d=i[f],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in d.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(d.attributes[l]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in d.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(d.morphAttributes[l])}if(t){let l;if(e)l=d.index.count;else if(d.attributes.position!==void 0)l=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,f),h+=l}}if(e){let f=0,d=[];for(let u=0;u<i.length;++u){let l=i[u].index;for(let m=0;m<l.count;++m)d.push(l.getX(m)+f);f+=i[u].attributes.position.count}c.setIndex(d)}for(let f in r){let d=Gu(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,d)}for(let f in o){let d=o[f][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<d;++u){let l=[];for(let _=0;_<o[f].length;++_)l.push(o[f][_][u]);let m=Gu(l);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}return c}function Gu(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let f=i[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new ge(o,e,n),c=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let d=c/e;for(let u=0,l=f.count;u<l;u++)for(let m=0;m<e;m++){let _=f.getComponent(u,m);a.setComponent(u+d,m,_)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}var Vo=Su.smoothstep,qu="#3A2A3A",wx=.0085,Al=.42,Tx=.05,El=.3,vr=.7,Yu=(i,t,e)=>Math.min(e,Math.max(t,i)),Ax=i=>Yu(i||0,0,1),Zu=(()=>{let i=Mr(qu);return`vec3( ${(i[0]/255).toFixed(4)}, ${(i[1]/255).toFixed(4)}, ${(i[2]/255).toFixed(4)} )`})(),Ex=`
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
`.replace("__LIT__",Al.toFixed(3)).replace("__SHADE__",Tx.toFixed(3)).replace("__FILL__",El.toFixed(3)).replace("__VIEW__","0.7");var Cx=`
{
	float inkK = petInk();
	if ( inkK > 0. ){
		vec3 inkC = pow( max( diffuseColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) );
		inkC = pow( mix( inkC, ${Zu}, .5 ), vec3( 2.2 ) );
		outgoingLight = mix( outgoingLight, inkC * uTint, inkK );
	}
}
`,Rx=`
{
	vec3 petL = outgoingLight * uGain / max( diffuseColor.rgb, vec3( .003 ) );
	outgoingLight = diffuseColor.rgb * pow( petL, vec3( ${vr.toFixed(3)} ) );
}
`;var Ho=2;function Mr(i){i=String(i).replace("#",""),i.length===3&&(i=i.split("").map(e=>e+e).join(""));let t=parseInt(i,16);return[t>>16&255,t>>8&255,t&255]}function $u(i,t,e){return"#"+[i,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}function Ju(i,t,e){let n=Mr(i),s=Mr(t);return $u(n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e,n[2]+(s[2]-n[2])*e)}function Ix(i){let[t,e,n]=Mr(i).map(s=>(s/=255,s<=.03928?s/12.92:Math.pow((s+.055)/1.055,2.4)));return .2126*t+.7152*e+.0722*n}var Px=(i,t)=>Ju(i,"#ffffff",t);function Dx(i,t,e){let n=i.attributes.normal,s=new I,r=new I;for(let o=0;o<=e;o++){let a=o*(t+1),c=a+t;if(o===0||o===e){for(let h=a;h<=c;h++)n.setXYZ(h,0,o===0?1:-1,0);continue}s.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,s.x,s.y,s.z),n.setXYZ(c,s.x,s.y,s.z)}}function Lx(i,t,e,n){let s=new Ge(1,i,t),r=s.attributes.position,o=new I,a=new Pt,c=n?new Float32Array(r.count*3):null;for(let h=0;h<r.count;h++)if(o.fromBufferAttribute(r,h).normalize(),n&&(n(o.x,o.y,o.z,a),a.toArray(c,h*3)),e){let f=e(o.x,o.y,o.z);r.setXYZ(h,o.x*f,o.y*f,o.z*f)}return n&&s.setAttribute("color",new ge(c,3)),s}function Ux(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let s=0;s<i;s++){let r=1-2*(s+.5)/i,o=Math.sqrt(1-r*r),a=s*n+t+.3*Math.sin(s*7.3+t);e.push([o*Math.cos(a),r,o*Math.sin(a)])}return e}function Fx(i,t){let e=[],n=Math.PI*(3-Math.sqrt(5));for(let o=0;o<i;o++){let a=1-2*(o+.5)/i,c=Math.sqrt(1-a*a),h=o*n+t;e.push([c*Math.cos(h),a,c*Math.sin(h)])}let s=Math.sqrt(4*Math.PI/(.866*i))*.62,r=Math.cos(Math.min(3,s));return(o,a,c)=>{let h=.3;for(let f of e){let d=o*f[0]+a*f[1]+c*f[2];if(d>r){let u=Math.acos(Math.min(1,d))/s,l=1-u*u;l>h&&(h=l)}}return Math.sqrt(h)}}function Nx(i,t,e,n,s,r,o=.18){let a=(i-e)/s,c=(t-n)/r;return 1-Vo(a*a+c*c,1-o,1+o)}function Bx(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,h=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/c)),f=i-e-o*h,d=t-n-a*h;return Math.sqrt(f*f+d*d)}function Ku(i,t,e,n,s){let r=new Rs(e.map(a=>new I(...a))),o=new we(new qi(r,8,n,5,!1),s);return t.add(o),o}function Ox(i,t,e,n,s){Ku(i,t,e,n,s);for(let r of[e[0],e[e.length-1]])i.dot(t,s,r[0],r[1],r[2],n,n,n)}function zx(i,t,e){let n=i.geometry=i.geometry.clone(),s=n.attributes.position,r=n.attributes.normal,o=i.position,a=i.scale,c=new I,h=new I;for(let f=0;f<s.count;f++)c.set((o.x+s.getX(f)*a.x)/t[0]**2,(o.y+s.getY(f)*a.y)/t[1]**2,(o.z+s.getZ(f)*a.z)/t[2]**2).normalize(),h.set(r.getX(f)/a.x,r.getY(f)/a.y,r.getZ(f)/a.z).normalize().lerp(c,e).normalize(),r.setXYZ(f,h.x*a.x,h.y*a.y,h.z*a.z);return i}function kx(i,t,e,n,s){let r=new Rs(i.map(d=>new I(...d))),o=new qi(r,t,1,e,!1),a=o.attributes.position,c=o.attributes.normal,h=[],f=new Pt;for(let d=0;d<=t;d++){let u=d/t,l=r.getPointAt(u);for(let m=0;m<=e;m++){let _=d*(e+1)+m,g=n(u,m/e);a.setXYZ(_,l.x+c.getX(_)*g,l.y+c.getY(_)*g,l.z+c.getZ(_)*g),s(u,m/e,f),f.toArray(h,_*3)}}o.setAttribute("color",new Zt(h,3)),o.computeVertexNormals();for(let d=0;d<=t;d++){let u=d*(e+1),l=u+e,m=c.getX(u)+c.getX(l),_=c.getY(u)+c.getY(l),g=c.getZ(u)+c.getZ(l),p=Math.hypot(m,_,g)||1;c.setXYZ(u,m/p,_/p,g/p),c.setXYZ(l,m/p,_/p,g/p)}return o}function Vx(i,t,e){i.updateMatrixWorld(!0);let n=new re,s=new re,r=new Set;for(let c of t){s.copy(c.matrixWorld).invert();let h=new Map,f=[],d=u=>{for(let l of u.children)if(!(t.has(l)||e.has(l))){if(l.isMesh){let m=l.geometry.clone();r.add(l.geometry),m.applyMatrix4(n.multiplyMatrices(s,l.matrixWorld)),m.deleteAttribute("uv"),Tl(m,l.userData.pid);let _=l.material.uuid+(m.attributes.color?"|c":"");h.has(_)||h.set(_,{mat:l.material,geos:[]}),h.get(_).geos.push(m.index?m:m.setIndex([...Array(m.attributes.position.count).keys()])),f.push(l)}d(l)}};d(c);for(let u of f)u.removeFromParent();for(let{mat:u,geos:l}of h.values()){let m=l.length===1?l[0]:Wu(l,!1);l.length>1&&l.forEach(g=>g.dispose());let _=new we(m,u);_.castShadow=!u.transparent,_.receiveShadow=!1,c.add(_)}}let o=[];i.traverse(c=>{c!==i&&!c.isMesh&&!t.has(c)&&c.children.length===0&&o.push(c)}),o.forEach(c=>c.removeFromParent());for(let c of e)c.traverse(h=>{h.isMesh&&(r.add(h.geometry),h.geometry=Tl(h.geometry.clone(),h.userData.pid))});let a=new Set;i.traverse(c=>{c.geometry&&a.add(c.geometry)});for(let c of r)a.has(c)||c.dispose()}function Qu(i){let t=new Set;i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose());let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n)t.has(s)||(t.add(s),s.dispose())}),i.removeFromParent()}function Hx(i){let t=(e,n)=>{n=e.userData.pid??n,e.isMesh&&(e.userData.pid=n);for(let s of e.children)t(s,n)};t(i,1)}function Tl(i,t){return i.setAttribute("pid",new ge(new Float32Array(i.attributes.position.count).fill(t||1),1)),i}function Gx(i,t){let e=new I,n=new I,s=new I;for(let r of i.children){if(!r.isMesh||!r.material.isMeshToonMaterial)continue;let o=r.geometry,a=o.attributes.position,c=o.attributes.normal;o.setAttribute("normal0",c.clone());for(let h=0;h<a.count;h++){e.set(a.getX(h)/t[0],a.getY(h)/t[1],a.getZ(h)/t[2]).normalize();let f=.9*Vo(e.z,0,.45)*(1-Vo(e.y,.55,.9));f<=0||(n.fromBufferAttribute(c,h).lerp(s.set(e.x*.4,.3,1).normalize(),f).normalize(),c.setXYZ(h,n.x,n.y,n.z))}}}var Xu=new Pt;function ju(i,t){let e=i.userData.ink;if(e){e.uTint.value.copy(t),Xu.setRGB(Math.pow(t.r,vr),Math.pow(t.g,vr),Math.pow(t.b,vr));for(let n of i.userData.flats||[])n.mat.color.copy(n.base).multiply(Xu)}}function tf(i,t,e,n,s,r=0){let o=a=>Math.PI/Math.max(.001,(i[a]+t[a])*.5*e+Al*n[a]*s+El*r);return new Pt(o("r"),o("g"),o("b"))}function ef(i,t){let e=i.userData.ink;e&&e.uGain.value.copy(t)}var Go={TOON_PARS:Ex,SOFT_MAIN:Rx,INK_MAIN:Cx,INK_GLSL:Zu,INK:qu,LINE_W:wx,SOFT:vr,LIT:Al,FILL:El,SS:Vo,clamp:Yu,clamp01:Ax,rgb:Mr,hex:$u,mixHex:Ju,lumHex:Ix,lightenHex:Px,fixSeam:Dx,ball:Lx,sphereDots:Ux,puffField:Fx,ell:Nx,seg:Bx,stroke:Ku,arc:Ox,faceNormals:zx,tube:kx,bake:Vx,stampPids:Hx,pidAttr:Tl,flattenFace:Gx};var{TOON_PARS:Xx,SOFT_MAIN:qx,INK_MAIN:Yx,INK_GLSL:Zx,INK:$x,LINE_W:sf,mixHex:Jx}=Go;var Kx=`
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
`;function Wo(i,t,e,n){let s=new mr(Object.assign({toneMapped:!1},i));return s.userData.line=!!e,n&&(s.defines=Object.assign(s.defines||{},{PET_DEPTH_INK:""})),s.onBeforeCompile=r=>{r.uniforms.uGain=t.uGain,r.fragmentShader=r.fragmentShader.replace("#include <lights_toon_pars_fragment>",Xx).replace("#include <opaque_fragment>",qx+(e?Yx:"")+"#include <opaque_fragment>"),e&&(Object.assign(r.uniforms,{tId:t.tId,uInv:t.uInv,uR:t.uR,uTint:t.uTint,uZk:t.uZk}),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>"+Kx))},s.customProgramCacheKey=()=>"uchinoko3-toon"+(e?"-ink":"")+(n?"-z":""),s}var nf=null;function br(){return nf||(nf=new un({side:ke,uniforms:{uZ:{value:new ht(0,1)}},vertexShader:`attribute float pid;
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
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }`}))}function rf(i=1){let t={tId:{value:null},uInv:{value:new ht(1,1)},uR:{value:0},uTint:{value:new Pt(1,1,1)},uThick:{value:sf},uGain:{value:new Pt(1,1,1)},uZk:{value:.02}},e=[],n=new Map,s=new Ge(1,16,12),r=new Ge(1,10,8),o={ink:t,flats:e,sphere:s,tiny:r,seg:a=>Math.max(8,Math.round(a*i/2)*2),std(a,c=.9,h=0,f=!0){let d=a+"|"+f;return n.has(d)||n.set(d,Wo({color:a},t,f)),n.get(d)},plain(a){return o.std(a,.9,0,!1)},flat(a,c=1){let h="flat|"+a+"|"+c;if(!n.has(h)){let f=new hn({color:a,transparent:c<1,opacity:c,depthWrite:c>=1,toneMapped:!1});n.set(h,f),e.push({mat:f,base:f.color.clone()})}return n.get(h)},paint:Wo({vertexColors:!0},t,!0),cloth:Wo({vertexColors:!0,side:ke},t,!0),skin:Wo({vertexColors:!0},t,!0,!0),add(a,c,h,f=0,d=0,u=0,l=1,m=l,_=l){let g=new we(c,h);return g.position.set(f,d,u),g.scale.set(l,m,_),g.castShadow=!0,g.receiveShadow=!1,a.add(g),g},oval(a,c,h,f,d,u,l,m){return o.add(a,s,c,h,f,d,u,l,m)},dot(a,c,h,f,d,u,l,m){return o.add(a,r,c,h,f,d,u,l,m)},group(a,c=0,h=0,f=0,d){let u=new he;return u.position.set(c,h,f),d&&(u.name=d),a.add(u),u}};return o}function of(i,t){let e=new Map,n=(o,a)=>(o.onBeforeCompile=c=>{Object.assign(c.uniforms,{uThick:t.uThick,uTint:t.uTint,tId:t.tId,uInv:t.uInv,uR:t.uR}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ vec3 c = pow( max( vColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) ); diffuseColor.rgb *= pow( mix( c, ${Zx}, .5 ), vec3( 2.2 ) ); }
#endif
diffuseColor.rgb *= uTint;`)},o.customProgramCacheKey=()=>a?"uchinoko3-hull-n0":"uchinoko3-hull",o),s=(o,a)=>{let c=(o.vertexColors?"paint":o.color.getHexString())+(a?"|n0":"");return e.has(c)||e.set(c,n(o.vertexColors?new hn({vertexColors:!0,side:Ve,toneMapped:!1}):new hn({color:Jx("#"+o.color.getHexString(),$x,.5),side:Ve,toneMapped:!1}),a)),e.get(c)},r=[];i.traverse(o=>{!o.isMesh||!o.material.isMeshToonMaterial||(o.layers.enable(Ho),o.material.userData.line&&r.push(o))});for(let o of r){let a=s(o.material,!!o.geometry.attributes.normal0),c;o.isSkinnedMesh?(c=new Cs(o.geometry,a),c.bind(o.skeleton,o.bindMatrix),c.frustumCulled=!1):c=new we(o.geometry,a),c.name="line",c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},o.add(c)}}function af(i,t,e,n,s,r=.9,o=0,a=1,c=.034){let h=i.userData.ink;if(!h)return;let f=Math.max(sf*i.scale.x,r/Math.max(1e-6,s));h.uThick.value=f,h.uR.value=t?1.25*f*s:0,h.tId.value=t,h.uInv.value.set(1/Math.max(1,e),1/Math.max(1,n));let d=Math.max(.001,a-o);br().uniforms.uZ.value.set(o,1/d),h.uZk.value=Math.max(3.6/255,c*i.scale.x/d)}var yn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function jn(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,h=Math.sqrt(o*o+a*a+c*c);if(h<1e-5)return-Math.min(n,s,r);let f=o/n,d=a/s,u=c/r;return h*(h-1)/Math.sqrt(f*f+d*d+u*u)}function Cl(i,t,e,n,s,r,o){let a=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],f=a*a+c*c+h*h,d=r-o,u=f-d*d,l=1/f,m=i-n[0],_=t-n[1],g=e-n[2],p=m*a+_*c+g*h,M=p-f,v=m*f-a*p,y=_*f-c*p,F=g*f-h*p,S=v*v+y*y+F*F,T=p*p*f,A=M*M*f,b=Math.sign(d)*d*d*S;return Math.sign(M)*u*A>b?Math.sqrt(S+A)*l-o:Math.sign(p)*u*T<b?Math.sqrt(S+T)*l-r:(Math.sqrt(S*u*l)+p*d)*l-r}function Sr(i,t,e,n,s,r){let o=i(t+s,e-s,n-s),a=i(t-s,e-s,n+s),c=i(t-s,e+s,n-s),h=i(t+s,e+s,n+s),f=o-a-c+h,d=-o-a+c+h,u=-o+a-c+h,l=Math.sqrt(f*f+d*d+u*u)||1;return r[0]=f/l,r[1]=d/l,r[2]=u/l,r[3]=l/(4*s),r[4]=(o+a+c+h)*.25,r}function cf(i,t,e,n,s=4){let r=[0,1,2].map(R=>Math.max(s,Math.ceil((e[R]-t[R])/n/s)*s)),o=r[0]+1,a=r[1]+1,c=o*a,h=r[2]+1,f=new Float32Array(c*h).fill(NaN),d=(R,D,L)=>{let V=R+D*o+L*c,B=f[V];return B!==B&&(B=f[V]=i(t[0]+R*n,t[1]+D*n,t[2]+L*n)),B},u=r[0],l=r[1],m=r[2],_=u*l,g=new Int32Array(_*m).fill(-1),p=[],M=(R,D,L)=>{R>=0&&D>=0&&L>=0&&R<u&&D<l&&L<m&&g[R+D*u+L*_]===-1&&p.push(R,D,L)};for(let R=0;R<=m;R+=s)for(let D=0;D<=l;D+=s)for(let L=0;L<=u;L+=s){let V=d(L,D,R)<0;if(L<u&&d(L+s,D,R)<0!==V){for(let B=L;B<L+s;B++)if(d(B+1,D,R)<0!==V){M(B,Math.min(D,l-1),Math.min(R,m-1));break}}if(D<l&&d(L,D+s,R)<0!==V){for(let B=D;B<D+s;B++)if(d(L,B+1,R)<0!==V){M(Math.min(L,u-1),B,Math.min(R,m-1));break}}if(R<m&&d(L,D,R+s)<0!==V){for(let B=R;B<R+s;B++)if(d(L,D,B+1)<0!==V){M(Math.min(L,u-1),Math.min(D,l-1),B);break}}}let v=[],y=new Float64Array(8),F=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],S=[[85,-1,0,0],[170,1,0,0],[51,0,-1,0],[204,0,1,0],[15,0,0,-1],[240,0,0,1]];for(;p.length;){let R=p.pop(),D=p.pop(),L=p.pop(),V=L+D*u+R*_;if(g[V]!==-1)continue;let B=0;for(let nt=0;nt<8;nt++)(y[nt]=d(L+(nt&1),D+(nt>>1&1),R+(nt>>2)))<0&&(B|=1<<nt);if(B===0||B===255){g[V]=-2;continue}let J=0,W=0,tt=0,ut=0;for(let[nt,Mt]of F){if((B>>nt&1)===(B>>Mt&1))continue;let ot=y[nt]/(y[nt]-y[Mt]);J+=(nt&1)+((Mt&1)-(nt&1))*ot,W+=(nt>>1&1)+((Mt>>1&1)-(nt>>1&1))*ot,tt+=(nt>>2)+((Mt>>2)-(nt>>2))*ot,ut++}g[V]=v.length/3,v.push(t[0]+(L+J/ut)*n,t[1]+(D+W/ut)*n,t[2]+(R+tt/ut)*n);for(let[nt,Mt,ot,X]of S){let j=B&nt;j!==0&&j!==nt&&M(L+Mt,D+ot,R+X)}}let T=[],A=0,b=new Float32Array(v),x=(R,D,L,V,B)=>{if(R<0||D<0||L<0||V<0){A++;return}if(B){let tt=D;D=V,V=tt}let J=(b[R*3]-b[L*3])**2+(b[R*3+1]-b[L*3+1])**2+(b[R*3+2]-b[L*3+2])**2,W=(b[D*3]-b[V*3])**2+(b[D*3+1]-b[V*3+1])**2+(b[D*3+2]-b[V*3+2])**2;J<=W?T.push(R,D,L,R,L,V):T.push(R,D,V,D,L,V)},C=(R,D,L)=>R<0||D<0||L<0||R>=u||D>=l||L>=m?-1:g[R+D*u+L*_];for(let R=0;R<m;R++)for(let D=0;D<l;D++)for(let L=0;L<u;L++){if(g[L+D*u+R*_]<0)continue;let V=f[L+D*o+R*c],B=f[L+1+D*o+R*c],J=f[L+(D+1)*o+R*c],W=f[L+D*o+(R+1)*c];V<0!=B<0&&x(C(L,D-1,R-1),C(L,D,R-1),C(L,D,R),C(L,D-1,R),!(V<0)),V<0!=J<0&&x(C(L-1,D,R-1),C(L-1,D,R),C(L,D,R),C(L,D,R-1),!(V<0)),V<0!=W<0&&x(C(L-1,D-1,R),C(L,D-1,R),C(L,D,R),C(L-1,D,R),!(V<0))}return A&&console.warn("meshSDF: \u3042\u306A\u304C \u3042\u308A\u307E\u3059",A),{pos:b,idx:new Uint32Array(T),holes:A}}function lf(i,t,e,n=1){let s=[0,0,0,0,0];for(let r=0;r<n;r++)for(let o=0;o<i.length;o+=3){let a=i[o],c=i[o+1],h=i[o+2];Sr(t,a,c,h,e,s);let f=Math.max(-e*2,Math.min(e*2,s[4]/Math.max(.35,s[3])));i[o]=a-s[0]*f,i[o+1]=c-s[1]*f,i[o+2]=h-s[2]*f}}function hf(i,t,e,n){let{pos:s,idx:r}=i,o=s.length/3,a=new Float32Array(s.length),c=n?new Float32Array(s.length):null,h=[0,0,0,0,0],f=new Pt;for(let u=0;u<o;u++){let l=s[u*3],m=s[u*3+1],_=s[u*3+2];Sr(t,l,m,_,e,h),a[u*3]=h[0],a[u*3+1]=h[1],a[u*3+2]=h[2],n&&(n(l,m,_,h[0],h[1],h[2],f),f.toArray(c,u*3))}let d=new be;return d.setAttribute("position",new ge(s,3)),d.setAttribute("normal",new ge(a,3)),c&&d.setAttribute("color",new ge(c,3)),d.setIndex(new ge(r,1)),d}var{SS:pe,clamp:Qi,clamp01:nn,rgb:Qx,mixHex:wr,lumHex:Tr,lightenHex:uf,INK:jx,ball:Rl,puffField:ta,ell:ty,stroke:Il,arc:Pl,faceNormals:ey,bake:ny,stampPids:iy,pidAttr:sy,flattenFace:ry}=Go;var Ol=ju,zl=tf,kl=ef,xe=.07,We=[.4,.34,.355],Bn=[0,.835+xe,.31],Os=[0,.385+xe,-.05],ei=[.285,.245,.385],ks=.056,Qo={torso:.016,mane:.0215,tail:.02},Rn=new I(0,.33+xe,.19),Ci=new I(0,.4+xe,-.03),zs=[.115,.15,.145],Dl=[0,.405+xe,.09],Ll=[.4,.24,.25],En={head:1,earL:2,earR:3,band:4,mane:5,torso:6,tail:7,knot:2,endA:3,endB:7},fn=i=>new I(i[0],i[1],i[2]),sn=new I,Ns=new I,Xy=new I,qy=new I,Yy=new Ae,Zy=new Ae,Ri=new I(1,0,0),Xo=new I(0,1,0),ff=new I(0,0,1);function gf(i,t,e,n,s,r){sn.subVectors(t,i);let o=sn.length()||1e-6;sn.multiplyScalar(1/o);let a=Qi(o,Math.abs(e-n)+.012,(e+n)*.992),c=Qi((e*e+a*a-n*n)/(2*e*a),-1,1),h=Math.sqrt(1-c*c);return Ns.copy(s).addScaledVector(sn,-s.dot(sn)),Ns.lengthSq()<1e-8&&Ns.set(0,0,1).addScaledVector(sn,-sn.z),Ns.normalize(),r.copy(i).addScaledVector(sn,e*c).addScaledVector(Ns,e*h),t.copy(i).addScaledVector(sn,a),r}var In=[0,1,2,3].map(i=>{let t=i%2?-1:1,e=i>=2,n=e?{j0:[t*.15,.33+xe,-.24],foot:[t*.14,ks,-.25],a:.2,b:.17,r:[.1,.072,.054],pole:[0,0,-1],pawR:[.074,.047,.086]}:{j0:[t*.125,.33+xe,.19],foot:[t*.12,ks,.205],a:.19,b:.16,r:[.088,.068,.054],pole:[0,0,1],pawR:[.078,.048,.09]},s=new I,r=fn(n.foot);return gf(fn(n.j0),r,n.a,n.b,fn(n.pole),s),n.j1=s.toArray(),n.j2=r.toArray(),n.paw=[n.j2[0],n.pawR[1],n.j2[2]+.03],n.s=t,n.hind=e,n.hn=e?[t*.18,.3+xe,-.215]:null,n}),Cr=(i,t,e)=>{let n=jn(i-Os[0],t-Os[1],e-Os[2],ei[0],ei[1],ei[2]);if(e>-.2&&(n=yn(n,jn(i-Dl[0],t-Dl[1],e-Dl[2],Ll[0],Ll[1],Ll[2]),.07)),e<.05)for(let s of In)s.hn&&(n=yn(n,jn(i-s.hn[0],t-s.hn[1],e-s.hn[2],zs[0],zs[1],zs[2]),.06));return n},Bl=(i,t,e,n,s)=>(s[0]=Cl(t,e,n,i.j0,i.j1,i.r[0],i.r[1]),s[1]=Cl(t,e,n,i.j1,i.j2,i.r[1],i.r[2]),s[2]=jn(t-i.paw[0],e-i.paw[1],n-i.paw[2],i.pawR[0],i.pawR[1],i.pawR[2]),s),qo=[0,0,0],_f=(i,t,e,n)=>e>.52+xe||t>0!=i.s>0&&Math.abs(t)>.12||Math.abs(n-i.j0[2])>.34?1:(Bl(i,t,e,n,qo),yn(yn(qo[0],qo[1],.02),qo[2],.03)),xf=(i,t,e)=>{let n=Cr(i,t,e);for(let s of In)n=yn(n,_f(s,i,t,e),.05);return n},oy=ta(44,.4),yf=(i,t,e)=>{let n=Cr(i,t,e),s=1,r=n;for(let u of In){let l=_f(u,i,t,e);l<s&&(s=l),r=yn(r,l,.05)}if(r>.09||r<-.09)return r;let o=pe(s-n,-.01,.05);if(o<=0)return r;let a=(i-Os[0])/ei[0],c=(t-Os[1])/ei[1],h=(e-Os[2])/ei[2],f=Math.sqrt(a*a+c*c+h*h)||1,d=.062*o*(1-.55*pe(-c/f,.3,.8));return r-d*(oy(a/f,c/f,h/f)-.8)},ie={c:[0,.56+xe,.24],a:.325,b:.285,hb:.048,U:[0,Math.cos(.27),Math.sin(.27)],F:[0,-Math.sin(.27),Math.cos(.27)]},df=(i,t=new I)=>{let e=ie.b*Math.cos(i);return t.set(ie.a*Math.sin(i),ie.c[1]+e*ie.F[1],ie.c[2]+e*ie.F[2])},Ul=(i,t=new I)=>{let e=ie.b*Math.sin(i),n=ie.a*Math.cos(i),s=Math.hypot(e,n);return t.set(e/s,n/s*ie.F[1],n/s*ie.F[2])},ay=(i,t=new I)=>{let e=ie.a*Math.cos(i),n=-ie.b*Math.sin(i),s=Math.hypot(e,n);return t.set(e/s,n/s*ie.F[1],n/s*ie.F[2])},Yo=new I(...ie.U),Fl=(()=>{let t=[];for(let e=0;e<32;e++){let n=e/32*Math.PI*2,s=pe(-Math.cos(n),.15,.95);t.push([.318*Math.sin(n),.435+xe-.115*Math.cos(n)+.035*Math.cos(2*n)-.03*s,.155+.295*Math.cos(n),.097-.004*Math.cos(2*n),1.3+.65*s])}return t})();function vf(i,t,e){let n=Fl.length,s=Math.round(Math.atan2(i/.318,(e-.155)/.295)/(Math.PI*2)*n),r=1e9;for(let o=s-3;o<s+3;o++){let a=Fl[(o%n+n)%n],c=Fl[((o+1)%n+n)%n],h=c[0]-a[0],f=c[1]-a[1],d=c[2]-a[2],u=i-a[0],l=t-a[1],m=e-a[2],_=Qi((u*h+l*f+m*d)/(h*h+f*f+d*d),0,1),g=l-f*_;g<0&&(g/=a[4]+(c[4]-a[4])*_);let p=u-h*_,M=m-d*_,v=Math.sqrt(p*p+g*g+M*M)-(a[3]+(c[3]-a[3])*_);v<r&&(r=v)}return r}function Mf(i,t,e){let n=t-ie.c[1],s=e-ie.c[2],r=n*ie.U[1]+s*ie.U[2],o=n*ie.F[1]+s*ie.F[2],a=ie.a-.037,c=ie.b-.037,h=i/a,f=o/c,d=Math.sqrt(h*h+f*f),u=Math.sqrt(h*h/(a*a)+f*f/(c*c))||1e-6,l=d*(d-1)/u,m=Math.abs(r+.03)-.1,_=Math.max(l,0),g=Math.max(m,0);return Math.min(Math.max(l,m),0)+Math.sqrt(_*_+g*g)-.02}var Bs=(i,t,e)=>yn(vf(i,t,e),Mf(i,t,e),.05),cy=ta(46,.9),ly=(i,t,e)=>{let n=t-ie.c[1],s=e-ie.c[2],r=n*ie.U[1]+s*ie.U[2],o=n*ie.F[1]+s*ie.F[2],a=Math.atan2(i/ie.a,o/ie.b),c=i-ie.a*Math.sin(a),h=o-ie.b*Math.cos(a);return Math.sqrt(c*c+r*r+h*h)},bf=(i,t,e)=>{let n=Bs(i,t,e);if(n>.09||n<-.09)return n;let s=pe(ly(i,t,e),.06,.125);if(s<=0)return n;let r=i/.45,o=(t-.45-xe)/.3,a=(e-.15)/.4,c=Math.sqrt(r*r+o*o+a*a)||1;return n-.085*s*(cy(r/c,o/c,a/c)-.8)},Zo=[0,.47+xe,-.4],Vl=(i,t,e)=>(t-=xe,yn(yn(jn(i,t-.52,e+.42,.085,.1,.085),jn(i,t-.64,e+.4,.165,.16,.16),.08),jn(i,t-.72,e+.3,.15,.13,.15),.08)),hy=ta(24,5.2),Sf=(i,t,e)=>{let n=Vl(i,t,e);if(n>.08||n<-.08)return n;let s=i/.2,r=(t-xe-.64)/.22,o=(e+.37)/.22,a=Math.sqrt(s*s+r*r+o*o)||1;return n-.07*pe(t-xe,.5,.58)*(hy(s/a,r/a,o/a)-.8)};function jo(i,t,e,n,s,r,o){let a=cf(i,e,n,s);if(lf(a.pos,i,s*.3,1),o!=null)for(let c=1;c<a.pos.length;c+=3)a.pos[c]<o&&(a.pos[c]=o);return hf(a,t,s*.6,r)}function pf(i,t,e,n,s,r={}){let o=[],a=[],c=[],h=new Pt,f=t+(s?0:1),d=r.loop?i:i+1;for(let l=0;l<d;l++)for(let m=0;m<f;m++)e(l/i,m/t).toArray(o,o.length),n(l/i,m/t,h),c.push(h.r,h.g,h.b);for(let l=0;l<i;l++)for(let m=0;m<(s?f:f-1);m++)a.push([l*f+m,(l+1)%d*f+m,l*f+(m+1)%f,(l+1)%d*f+(m+1)%f,l,m]);let u=new be;if(u.setAttribute("position",new Zt(o,3)),u.setAttribute("color",new Zt(c,3)),u.setIndex(a.flatMap(([l,m,_,g])=>[l,m,_,_,m,g])),u.computeVertexNormals(),r.hard){let l=u.attributes.normal.array,m=[],_=[],g=[],p=[];a.forEach(([M,v,y,F,S,T],A)=>{n((S+.5)/i,(T+.5)/t,h);for(let b of[M,v,y,F])m.push(o[b*3],o[b*3+1],o[b*3+2]),_.push(l[b*3],l[b*3+1],l[b*3+2]),g.push(h.r,h.g,h.b);p.push(A*4,A*4+1,A*4+2,A*4+2,A*4+1,A*4+3)}),u.dispose(),u=new be,u.setAttribute("position",new Zt(m,3)),u.setAttribute("normal",new Zt(_,3)),u.setAttribute("color",new Zt(g,3)),u.setIndex(p)}return u}function Hl(i,t){let e=i,n=e.colors,s=rf(1),r=H=>new Pt(H),o=s.seg,a=new he;a.name="daizu3d";let c=n.chest===n.body?uf(n.body,Tr(n.body)>.7?0:.1):n.chest,h=n.face===n.main?uf(n.main,Tr(n.main)>.7?0:.16):n.face,f=n.chest!==n.body?wr(n.body,n.chest,.5):n.body,d=H=>wr(H,"#F3C2C9",.55),u=Tr(n.main)<.12,l=Tr(h)<.12?"#F4E6EA":"#3A2A33",m={main:r(n.main),body:r(n.body),face:r(n.face),chest:r(c),paws:r(n.paws),muzzle:r(h),ruff:r(f),tail:r(n.tail)},_=s.group(a,0,0,0,"chest"),g=s.group(a,0,0,0,"pelvis"),p=s.group(a,0,0,0,"neck"),M=In.map((H,Q)=>s.group(a,0,0,0,"paw"+Q)),v=s.group(a,Bn[0],Bn[1],Bn[2],"head");v.userData.pid=En.head;let y=s.group(v,0,0,0,"mouth-w"),F=s.group(v,0,0,0,"mouth-o"),S=s.group(v,0,0,0,"blush");F.visible=S.visible=!1;let T=.383,A=.04,b={short:112,medium:116,long:119}[e.muzzle]||112,x=(100-(b+2))/51,C=.58,R=ta(56,2.1),D=(H,Q)=>pe(Q,.2,.6)*(1-pe(H,.4,.75)),L=Rl(o(88),o(64),(H,Q,Rt)=>1+.2*(R(H,Q,Rt)-.8)*(1-D(Q,Rt)),(H,Q,Rt,Ht)=>{Ht.copy(m.main),e.face==="lower"&&Ht.lerp(m.face,Math.max(ty(H,Q,0,-.59,.8,.59,.09),pe(-Q,.78,.92))*pe(Rt,-.3,.12))});s.add(v,L,s.paint,0,0,0,We[0],We[1],We[2]).name="skull";let V=(H,Q,Rt,Ht=0)=>{let Et=new I(H,Q,Rt??Math.sqrt(Math.max(0,1-H*H-Q*Q))).normalize(),Gt=new I(Et.x*We[0],Et.y*We[1],Et.z*We[2]),Qt=new I(Gt.x/We[0]**2,Gt.y/We[1]**2,Gt.z/We[2]**2).normalize();return{p:Gt.addScaledVector(Qt,-Ht),n:Qt}},B=[],J=[.06,.07,.03],W=Tr(n.eye)>.06,tt=s.plain(u?"#FFF2EA":"#2E2430");for(let H of[-1,1]){let{p:Q,n:Rt}=V(H*T,A,null,.012),Ht=s.group(v,Q.x,Q.y,Q.z);Ht.quaternion.setFromUnitVectors(ff,Rt.clone().add(new I(0,0,.7)).normalize());let Et=s.group(Ht,0,0,0,"eye-open"),Gt=s.group(Ht,0,0,.012,"eye-happy"),Qt=s.group(Ht,0,0,.012,"eye-closed");u&&s.oval(Et,s.plain(wr(n.main,"#ffffff",.42)),0,0,-.004,J[0]*1.24,J[1]*1.22,J[2]*.7),s.oval(Et,s.plain(n.eye),0,0,0,...J),W&&s.oval(Et,s.plain("#1E1620"),0,-.002,J[2]*.72,.029,.04,.012),s.dot(Et,s.flat("#ffffff"),.022,.028,J[2]*.92,.021,.021,.01),s.dot(Et,s.flat("#ffffff",.85),-.022,-.03,J[2]*.85,.01,.01,.006),Pl(s,Gt,[[-.06,-.013,0],[-.032,.012,.006],[0,.021,.008],[.032,.012,.006],[.06,-.013,0]],.0125,tt),Pl(s,Qt,[[-.06,.002,0],[-.03,-.0175,.006],[0,-.0233,.008],[.03,-.0175,.006],[.06,.002,0]],.0115,tt),Gt.visible=Qt.visible=!1,Ht.userData.parts={open:Et,happy:Gt,closed:Qt},B.push(Ht)}let ut={short:.085,medium:.095,long:.145}[e.muzzle]??.085,nt={short:[.17,.115,.135],medium:[.18,.125,.16],long:[.185,.13,.21]}[e.muzzle]||[.17,.115,.135],Mt=-We[1]*({short:.4,medium:.43,long:.46}[e.muzzle]??.4),ot=Math.sqrt(1-(Mt/We[1])**2)*We[2]+ut-nt[2];ey(s.add(v,Rl(o(32),o(24),null,(H,Q,Rt,Ht)=>Ht.copy(m.muzzle)),s.paint,0,Mt,ot,...nt),We,.85).name="muzzle";let X=(H,Q,Rt)=>[H*nt[0],Mt+Q*nt[1],ot+Math.sqrt(Math.max(0,1-H*H-Q*Q))*nt[2]+Rt],j=X(0,.5,-.01),pt=e.muzzle==="short"?.9:1;s.add(v,Rl(o(24),o(16),(H,Q)=>1+.13*Math.sin(3*Math.atan2(Q,H))*(H*H+Q*Q)),s.plain(n.nose),j[0],j[1]+.003,j[2],.0585*pt,.0445*pt,.042*pt),s.dot(v,s.flat("#ffffff",.6),-.018*pt,j[1]+.017,j[2]+.031,.014,.008,.005);let at=s.plain(l);Il(s,v,[X(0,.18,.002),X(0,-.08,.002)],.007,at);for(let H of[-1,1])Pl(s,y,[X(0,-.08,.002),X(H*.2,-.24,.002),X(H*.42,-.06,.002)],.007,at);{let H=[],Q=[];for(let Qt=0;Qt<=5;Qt++)for(let Ee=0;Ee<=12;Ee++){let Xt=Ee/12*2-1,ce=-.06-.116*(1-Xt*Xt),Pe=-.06-.52*(1-Xt*Xt);if(H.push(...X(.39*Xt,ce+(Pe-ce)*Qt/5,.005)),Qt&&Ee){let tn=Qt*13+Ee,Re=tn-1,Ue=tn-13,Xe=Ue-1;Q.push(Xe,Re,Ue,Ue,Re,tn)}}let Et=new be;Et.setAttribute("position",new Zt(H,3)),Et.setIndex(Q),Et.computeVertexNormals(),s.add(F,Et,s.plain("#7A2F43"));let Gt=X(0,-.6,0);s.oval(F,s.plain("#F38BA0"),Gt[0],Gt[1],Gt[2],.037,.028,.014)}let It=s.oval(v,s.plain("#F38BA0"),0,Mt-nt[1]*.72,ot+nt[2]*.62,.042,.022,.05);It.rotation.x=.45,It.visible=!1;for(let H of[-1,1]){let Q=V(H*C,x,null,-.003),Rt=new Ae().setFromUnitVectors(ff,Q.n);s.dot(v,s.flat("#FF9DB2",.45),Q.p.x,Q.p.y,Q.p.z,.0567,.0333,.005).quaternion.copy(Rt),s.dot(S,s.flat("#FF8FA8",.42),Q.p.x+Q.n.x*.002,Q.p.y+Q.n.y*.002,Q.p.z+Q.n.z*.002,.058,.036,.005).quaternion.copy(Rt)}let kt=[];{let H=[[1,0],[.94,.2],[.74,.45],[.46,.72],[.16,.94],[.01,1]],Q=.102,Rt=.19,Ht=[[.92,-.6],[1.02,-.28],...H];for(let Et of[-1,1]){let Gt=V(Et*.52,.79,.1,0),Qt=s.group(v,Gt.p.x,Gt.p.y,Gt.p.z),Ee=n.ear,Xt=s.add(Qt,new Gi(Ht.map(([tn,Re])=>new ht(tn*Q,Re*Rt)),22),s.std(Ee),0,0,0);Xt.scale.z=.68,s.oval(Qt,s.plain(d(Ee)),0,Rt*.4,Q*.68*.52,Q*.5,Rt*.32,Q*.1);let ce=-Et*.3,Pe=Et*.28;Qt.rotation.set(0,Pe,ce),Qt.userData.pid=Et<0?En.earL:En.earR,kt.push({g:Qt,rx:0,ry:Pe,rz:ce,x:0,vx:0})}}let zt=jo(bf,Bs,[-.52,.2+xe,-.32],[.52,.8+xe,.62],Qo.mane,(H,Q,Rt,Ht,Et,Gt,Qt)=>{Qt.copy(m.body).lerp(m.ruff,pe(Rt,-.05,.25))}),Kt=s.add(p,zt,s.skin);Kt.name="mane",Kt.userData.pid=En.torso;let et=t&&t.kind==="scarf"?t.p||{}:null,lt=[];if(et){let H=(et.tri||[et.c,et.c,et.c]).map(Ue=>new Pt(Ue)),Q=51,Rt=[[1,0],[.67,0],[.33,0],[0,0],[-.33,0],[-.67,0],[-1,0],[-1,1],[0,1],[1,1]],Ht=new I,Et=new I,Gt=pf(Rt.length,Q*3,(Ue,Xe)=>{let[qe,Je]=Rt[Math.round(Ue*Rt.length)%Rt.length],dn=Xe*Math.PI*2,Vs=(Je?-.014:.011+.006*(1-qe*qe))-.1*qe*ie.hb;return df(dn,Et).addScaledVector(Ul(dn,Ht),Vs).addScaledVector(Yo,qe*ie.hb).clone()},(Ue,Xe,qe)=>qe.copy(H[Math.floor(Xe*Q+1e-6)%3]),!0,{loop:!0,hard:!0}),Qt=s.add(p,Gt,s.cloth);Qt.name="band",Qt.userData.pid=En.band;let Ee=.52,Xt=df(Ee).addScaledVector(Ul(Ee),.034).addScaledVector(Yo,-.012),ce=ay(Ee),Pe=Ul(Ee),tn=s.add(p,s.sphere,s.std(et.c||"#ffffff"),Xt.x,Xt.y,Xt.z,.052,.047,.04);tn.quaternion.setFromRotationMatrix(new re().makeBasis(ce,Yo,Pe)),tn.userData.pid=En.knot;let Re=[0,0,0,0,0];[[.25,.25,.085,En.endA,.012],[-.32,.19,.078,En.endB,0]].forEach(([Ue,Xe,qe,Je,dn],Vs)=>{let ni=[],E=[],z=Xt.clone().addScaledVector(Yo,-.02).addScaledVector(Pe,.012),$=new I(0,-1,0).addScaledVector(Pe,.5).addScaledVector(ce,Ue).normalize();for(let Wt=0;Wt<=14;Wt++){Wt&&(z.addScaledVector($,Xe/14),$.lerp(sn.set(0,-1,0).addScaledVector(ce,Ue*.35),.3).normalize());for(let jt=0;jt<4;jt++){let se=Bs(z.x,z.y,z.z)-(.03+dn);Sr(Bs,z.x,z.y,z.z,.008,Re),se<0&&z.addScaledVector(sn.set(Re[0],Re[1],Re[2]),-se)}Sr(Bs,z.x,z.y,z.z,.02,Re),ni.push(z.clone()),E.push(new I(Re[0],Re[1],Re[2]))}let Y=s.group(p,Xt.x,Xt.y,Xt.z,"scarf-end"+Vs),k=Wt=>Ns.subVectors(ni[Math.min(14,Wt+1)],ni[Math.max(0,Wt-1)]).normalize(),mt=Wt=>{let jt=k(Wt).clone(),se=new I().crossVectors(jt,E[Wt]).normalize(),De=new I().crossVectors(se,jt).normalize();return{t:jt,w:se,n:De}},St=ni.map((Wt,jt)=>mt(jt)),Ut=Wt=>qe*(.6+.4*pe(Wt,0,.3))*.5,Bt=pf(14,8,(Wt,jt)=>{let se=Math.round(Wt*14),De=Math.round(jt*8)%8,oe=De>=4,Ot=oe?(7-De)/3:De/3,pn=St[se];return ni[se].clone().sub(Xt).addScaledVector(pn.w,(Ot*2-1)*Ut(Wt)).addScaledVector(pn.n,(oe?-.006:.006)+.008*Math.sin(Ot*Math.PI)*(oe?0:1))},(Wt,jt,se)=>se.copy(H[[1,2,0][Math.floor(Wt*Xe/.04)%3]]),!0,{hard:!0}),Yt=s.add(Y,Bt,s.cloth);Yt.userData.pid=Je;let Jt=s.plain(et.tri?et.tri[0]:wr(et.c,"#2A1E2A",.3)),Ft=St[14];for(let Wt of[-.6,0,.6]){let jt=ni[14].clone().sub(Xt).addScaledVector(Ft.w,Wt*Ut(1)),se=jt.clone().addScaledVector(Ft.t,.034);Il(s,Y,[jt.toArray(),se.toArray()],.008,Jt).userData.pid=Je}Y.userData.pid=Je,lt.push({g:Y,ax:0,az:0,vx:0,vz:0,len:Xe})})}let U=s.group(g,...Zo,"tail");U.userData.pid=En.tail,U.rotation.order="YXZ";let Ct=jo(Sf,Vl,[-.26,.38+xe,-.64],[.26,.92+xe,-.1],Qo.tail,(H,Q,Rt,Ht,Et,Gt,Qt)=>Qt.copy(m.tail));Ct.translate(-Zo[0],-Zo[1],-Zo[2]),s.add(U,Ct,s.paint).name="plume";let rt=s.plain(wr(n.paws,jx,.36));In.forEach((H,Q)=>{if(M[Q].userData.pid=En.torso,!H.hind)for(let Rt of[-1,1]){let Ht=[.62,.3,-.02,-.3].map(Et=>{let Gt=Rt*.34,Qt=Math.sqrt(Math.max(0,1-Gt*Gt-Et*Et));return[H.paw[0]+Gt*H.pawR[0],H.paw[1]+Et*H.pawR[1],H.paw[2]+Qt*H.pawR[2]+.0015]});Il(s,M[Q],Ht,.0048,rt)}}),iy(a),ny(a,new Set([a,_,p,g,U,v,y,F,S,...M,...B,...B.flatMap(H=>Object.values(H.userData.parts)),...kt.map(H=>H.g),...lt.map(H=>H.g)]),new Set([It])),ry(v,We);let _t=new Pt,ft=jo(yf,xf,[-.46,-.03,-.54],[.46,.72+xe,.46],Qo.torso,(H,Q,Rt,Ht,Et,Gt,Qt)=>{let Ee=1-pe(Math.abs(H),.11,.2),Xt=Q-xe,ce=Math.max(pe(-Et,.45,.85)*pe(Xt,.1,.17)*Ee,pe(Gt,.45,.85)*(1-pe(Xt,.36,.52))*pe(Xt,.16,.22)*Ee);Qt.copy(m.body).lerp(m.chest,.9*ce)},.0015),Dt=ft.attributes.position.count,dt=ft.attributes.position.array,P=new Uint16Array(Dt*4),w=new Float32Array(Dt*4),G=16,N=new Float32Array(G),Z=[0,0,0],q=[9,9,9,9];for(let H=0;H<Dt;H++){let Q=dt[H*3],Rt=dt[H*3+1],Ht=dt[H*3+2];N.fill(0);let Et=Cr(Q,Rt,Ht),Gt=0;for(let Xt=0;Xt<4;Xt++)q[Xt]=Q>0!=In[Xt].s>0&&Math.abs(Q)>.1?9:(Bl(In[Xt],Q,Rt,Ht,Z),yn(yn(Z[0],Z[1],.02),Z[2],.03));if(In.forEach((Xt,ce)=>{if(q[ce]>8)return;Bl(Xt,Q,Rt,Ht,Z);let Pe=q[ce],tn=1;for(let dn=0;dn<4;dn++)dn!==ce&&(tn*=pe(q[dn]-Pe,-.02,.02));let Re=pe(Et-Pe,-.035,.03)*tn,Ue=0;Xt.hn&&(Ue=1-pe(jn(Q-Xt.hn[0],Rt-Xt.hn[1],Ht-Xt.hn[2],zs[0],zs[1],zs[2]),-.03,.05));let Xe=pe(Z[0]-Z[1],-.03,.03),qe=pe(Z[1]-Z[2],-.02,.025),Je=2+ce*3;N[Je]=Re*(1-Xe),N[Je+1]=Re*Xe*(1-qe),N[Je+2]=Re*Xe*qe,Gt+=N[Je]+N[Je+1]+N[Je+2],Xt.hn&&(N[12+ce]=Ue*(1-Re),Gt+=N[12+ce])}),Gt>1){for(let Xt=2;Xt<G;Xt++)N[Xt]/=Gt;Gt=1}let Qt=1-pe(Ht,-.17,.06);N[0]=(1-Gt)*(1-Qt),N[1]=(1-Gt)*Qt;let Ee=0;for(let Xt=0;Xt<4;Xt++){let ce=0;for(let Pe=1;Pe<G;Pe++)N[Pe]>N[ce]&&(ce=Pe);P[H*4+Xt]=ce,w[H*4+Xt]=N[ce],Ee+=N[ce],N[ce]=-1}for(let Xt=0;Xt<4;Xt++)w[H*4+Xt]=Math.max(0,w[H*4+Xt])/Ee}ft.setAttribute("skinIndex",new ge(P,4)),ft.setAttribute("skinWeight",new ge(w,4)),sy(ft,En.torso);let gt=[],ct=H=>{let Q=new or;return Q.name=H,a.add(Q),gt.push(Q),Q},xt=ct("b-chest"),wt=ct("b-pelvis"),st=In.map((H,Q)=>({L:H,upper:ct("b-up"+Q),lower:ct("b-low"+Q),paw:ct("b-paw"+Q),j0:fn(H.j0),j1:fn(H.j1),j2:fn(H.j2),dirU:fn(H.j1).sub(fn(H.j0)).normalize(),dirL:fn(H.j2).sub(fn(H.j1)).normalize(),pole:fn(H.pole),home:fn(H.j2)})),Tt=[ct("b-hn2"),ct("b-hn3")];a.updateMatrixWorld(!0);let Nt=new bo(gt),Lt=new Cs(ft,s.skin);Lt.name="torso",Lt.castShadow=!0,Lt.receiveShadow=!1,Lt.frustumCulled=!1,a.add(Lt),Lt.bind(Nt,new re),of(a,s.ink);let vt=[];for(let H=0;H<Dt;H++){let Q=dt[H*3],Rt=dt[H*3+1],Ht=dt[H*3+2];Ht<-.05&&Cr(Q,Rt,Ht)<.015&&vt.push(Q,Rt,Ht)}let $t=.1,qt=H=>{let Q=new Ae().setFromAxisAngle(Ri,-H),Rt=new Ae().setFromAxisAngle(Ri,-(H+$t)),Ht=Ci.clone().sub(Rn).applyQuaternion(Q).add(Rn),Et=9;for(let Gt=0;Gt<vt.length;Gt+=3)sn.set(vt[Gt],vt[Gt+1],vt[Gt+2]).sub(Ci).applyQuaternion(Rt).add(Ht),sn.y<Et&&(Et=sn.y);return Et},Vt=0,O=1.2;for(let H=0;H<22;H++){let Q=(Vt+O)/2;qt(Q)>.012?Vt=Q:O=Q}let yt=Vt,K=.4,it=Math.max(0,.012-qt(yt+K)),At=In.map(H=>{if(!H.hind)return[H.s*.09,ks,H.foot[2]-.005];let Q=new Ae().setFromAxisAngle(Ri,-yt),Rt=new Ae().setFromAxisAngle(Ri,-(yt+$t)),Ht=Ci.clone().sub(Rn).applyQuaternion(Q).add(Rn),Et=fn(H.j0).sub(Ci).applyQuaternion(Rt).add(Ht);return[H.s*(Math.abs(Et.x)+.155),ks,Et.z+.17]});return a.userData.height=.33+xe,a.userData.ink=s.ink,a.userData.flats=s.flats,a.userData.size={H:.33+xe,BW:ei[0],BH:ei[1],BL:ei[2],HR:We,headY:Bn[1],headZ:Bn[2],top:Bn[1]+We[1]+.2,fit:Bn[1]-xe+We[1]+.1},a.userData.rig3={head:v,eyes:B,ears:kt,tongue:It,mouthW:y,mouthO:F,blush:S,chestG:_,pelvisG:g,neckG:p,pawG:M,tailG:U,ends:lt,bChest:xt,bPelvis:wt,legRig:st,hnBones:Tt,skeleton:Nt,skin:Lt,sitC:yt,sitP:$t,sitFoot:At,begA:K,begLift:it,lieDrop:.13+xe,seed:Qx(n.main)[0]%17/10,st:null},na(a,0,0,{sit:0}),a}function ea(i){let t=i.userData.rig3;t&&t.skeleton&&t.skeleton.dispose(),Qu(i)}var Nl=[.105,.22,.47],Us=.58,uy=.33,fy=[0,.5,.56,.06],dy=[[.12,.045,.5],[-.12,.045,.5],[.26,.045,.07],[-.26,.045,.07]],vn=new I,Ce=new I,$o=new I,Fs=new I,Cn=new I,Ar=new I,ve=new I,ti=new Ae,Ki=new Ae,Jo=new Ae,Ko=new Ae,Er=new I,mf=new I(...ie.c),py=new I(Bn[0]-ie.c[0],Bn[1]-ie.c[1],Bn[2]-ie.c[2]),my=.5,Ei=(i,t,e)=>i+(t-i)*e;function gy(i){return{phi:0,v:0,dropF:0,dropH:0,legs:i.legRig.map(t=>({p:t.home.clone(),sw:null,cyc:-1,lift:0,pitch:0})),bounce:0,bounceV:0,lastBy:0,wagT:0}}function _y(i,t,e,n,s,r,o){let a=Math.max(1,Math.ceil(o/.012)),c=o/a;for(let h=0;h<a;h++)i[e]+=(-s*s*(i[t]-n)-2*r*s*i[e])*c,i[t]+=i[e]*c}function na(i,t,e,n={}){let s=i.userData.rig3;if(!s)return;let r=s.st||(s.st=gy(s)),o=!!n.calm,a=o?0:t;e=Qi(e||0,0,.1);let c=nn(n.lie),h=nn(n.sit)*(1-c),f=nn(n.sleep),d=n.happy||0,u=Math.max(0,n.air||0),l=pe(u,.03,.14),m=nn(n.crouch),_=nn(n.land),g=(1-h)*(1-c),p=nn(n.beg)*h,M=nn(n.bow)*g*(1-l),v=nn(n.headDrop)*(1-l),y=nn(n.sad),F=nn(n.wag),S=n.dx||0,T=n.dz||0,A=n.dth||0,b=Math.cos(A),x=Math.sin(A),C=e>0?S/e:0,R=e>0?T/e:0,D=e>0?A/e:0,L=Math.hypot(C,R),V=L+Math.abs(D)*.2;r.v+=(L-r.v)*(1-Math.exp(-e*10));let B=g<.5||l>.5,J=V>.05&&!B,W=Qi(V/uy,1.5,3.6);J&&(r.phi+=W*e);let tt=0;for(let N of r.legs)N.sw&&tt++;let ut=N=>{let Z=N.x-S,q=N.z-T;N.x=Z*b-q*x,N.z=Z*x+q*b};r.legs.forEach((N,Z)=>{let q=s.legRig[Z].home;N.sw?ut(N.sw.from):ut(N.p);let gt=r.phi+fy[Z],ct=Math.floor(gt),xt=gt-ct;if(!N.sw){let wt=Math.hypot(N.p.x-q.x,N.p.z-q.z);(J?xt>=Us&&N.cyc!==ct||wt>.14:wt>.02&&tt===0)?(N.sw={t:0,dur:J?Math.max(.1,(1-(xt>=Us?xt:Us))/W):.15,from:N.p.clone(),lift:J?.034+.04*nn(r.v/.8):.026},N.cyc=ct,tt++):(N.pitch=J?.3*pe(xt,Us-.1,Us):0,N.lift=0)}if(N.sw){let wt=N.sw;wt.t+=e/wt.dur;let st=nn(wt.t),Tt=st*st*(3-2*st),Nt=0,Lt=0;if(J){let vt=Us/(2*W);Nt=(C+D*q.z)*vt,Lt=(R-D*q.x)*vt;let $t=Math.hypot(Nt,Lt);$t>.11&&(Nt*=.11/$t,Lt*=.11/$t)}N.p.x=wt.from.x+(q.x+Nt-wt.from.x)*Tt,N.p.z=wt.from.z+(q.z+Lt-wt.from.z)*Tt,N.lift=wt.lift*Math.pow(Math.sin(Math.PI*Math.pow(st,.85)),.9),N.pitch=.55*(1-st)*Math.sin(Math.PI*Math.pow(st,.6))+.3*(1-pe(st,0,.25))-.2*pe(st,.5,.85)*(1-pe(st,.88,1)),wt.t>=1&&(N.sw=null,N.lift=0,N.pitch=0)}});let nt=pe(r.v,.04,.35)*g*(1-l),Mt=r.phi*Math.PI*2,ot=o?0:Math.sin(a*(f>.5?1.5:2.3)),X=s.sitC*h+s.begA*p,j=(s.sitC+s.sitP)*h+s.begA*p,pt=Math.cos(Mt-.44*Math.PI*2),at=nt*(.012+.014*(1+Math.cos(2*Mt-1.04*Math.PI))),It=-s.lieDrop*c+u-.05*m-.05*Math.sin(Math.PI*_)+.003*ot*(1-l)-at+s.begLift*p-.17*M-.035*v*g;ti.setFromAxisAngle(Ri,-X-.04*m+.05*l+.46*M+.1*v*g).premultiply(Jo.setFromAxisAngle(Xo,.03*nt*pt)),Ki.setFromAxisAngle(Ri,-j+.06*m-.08*l+.12*M).premultiply(Jo.setFromAxisAngle(Xo,-.075*nt*pt)),Cn.copy(Rn),Cn.x+=.006*nt*Math.sin(Mt-.3),Cn.y+=It,Cn.z+=-.012*h,Ar.copy(Ci).sub(Rn).applyQuaternion(ti).add(Cn);let kt=0,zt=0;B||s.legRig.forEach((N,Z)=>{let q=r.legs[Z];if(q.sw)return;let gt=!N.L.hind,ct=(N.L.a+N.L.b)*.985;gt?vn.copy(N.j0).sub(Rn).applyQuaternion(ti).add(Cn):vn.copy(N.j0).sub(Ci).applyQuaternion(Ki).add(Ar);let xt=(vn.x-q.p.x)**2+(vn.z-q.p.z)**2,wt=vn.y-(ks+Math.sqrt(Math.max(0,ct*ct-xt)));gt?kt=Math.max(kt,wt):zt=Math.max(zt,wt)});let Kt=1-Math.exp(-e*28);r.dropF+=(Math.min(.06,kt)-r.dropF)*Kt,r.dropH+=(Math.min(.06,zt)-r.dropH)*Kt,Cn.y-=r.dropF,Ar.y-=r.dropH,s.bChest.quaternion.copy(ti),s.bChest.position.copy(Cn).sub(ve.copy(Rn).applyQuaternion(ti)),s.bPelvis.quaternion.copy(Ki),s.bPelvis.position.copy(Ar).sub(ve.copy(Ci).applyQuaternion(Ki)),s.chestG.position.copy(s.bChest.position),s.chestG.quaternion.copy(ti),s.pelvisG.position.copy(s.bPelvis.position),s.pelvisG.quaternion.copy(Ki),s.legRig.forEach((N,Z)=>{let q=r.legs[Z],gt=N.L,ct=!gt.hind;ct?vn.copy(N.j0).sub(Rn).applyQuaternion(ti).add(Cn):vn.copy(N.j0).sub(Ci).applyQuaternion(Ki).add(Ar);let xt=q.pitch;if(Ce.set(q.p.x,ks+q.lift+Math.max(0,.1*Math.sin(q.pitch)),q.p.z),Fs.copy(N.pole),h>0){let wt=s.sitFoot[Z];Ce.x=Ei(Ce.x,wt[0],h),Ce.z=Ei(Ce.z,wt[2],h),Ce.y=Ei(Ce.y,wt[1],h)+.03*Math.sin(Math.PI*h),ct||Fs.lerp(ve.set(gt.s*.6,.7,.2),h)}if(c>0){let wt=dy[Z];Ce.x=Ei(Ce.x,wt[0],c),Ce.z=Ei(Ce.z,wt[2],c),Ce.y=Ei(Ce.y,wt[1],c),ct?Fs.lerp(ve.set(gt.s*.3,.9,.3),c):Fs.lerp(ve.set(gt.s*.9,.35,0),c)}if(ct&&p>0&&(ve.set(gt.s*Nl[0],Nl[1]+xe,Nl[2]).sub(Rn).applyQuaternion(ti).add(Cn),ve.y+=.03*Math.sin(a*9+(gt.s>0?0:Math.PI))*nn(n.paw),Ce.lerp(ve,p),xt=Ei(xt,1.05,p),Fs.lerp(ve.set(gt.s*.55,-.5,.65),p)),ct&&M>0&&(Ce.z+=.15*M,Ce.x+=gt.s*.02*M),l>0&&(ve.copy(vn),ve.y-=ct?.25:.24,ve.z+=ct?.11:-.12,Ce.lerp(ve,l),xt=Ei(xt,ct?.5:.65,l)),ve.copy(Ce),gf(vn,Ce,gt.a,gt.b,Fs,$o),q.err=ve.distanceTo(Ce),N.upper.quaternion.setFromUnitVectors(N.dirU,ve.subVectors($o,vn).normalize()),N.upper.position.copy(vn).sub(ve.copy(N.j0).applyQuaternion(N.upper.quaternion)),!ct){let wt=s.hnBones[Z-2],st=1+.36*h;wt.quaternion.copy(Ki).slerp(N.upper.quaternion,.35),wt.scale.setScalar(st),wt.position.copy(vn).sub(ve.copy(N.j0).multiplyScalar(st).applyQuaternion(wt.quaternion)),wt.position.x+=gt.s*.07*h}N.lower.quaternion.setFromUnitVectors(N.dirL,ve.subVectors(Ce,$o).normalize()),N.lower.position.copy($o).sub(ve.copy(N.j1).applyQuaternion(N.lower.quaternion)),N.paw.quaternion.setFromAxisAngle(Ri,xt),!ct&&h>0&&N.paw.quaternion.premultiply(Jo.setFromAxisAngle(Xo,gt.s*.32*h)),N.paw.position.copy(Ce).sub(ve.copy(N.j2).applyQuaternion(N.paw.quaternion)),s.pawG[Z].position.copy(N.paw.position),s.pawG[Z].quaternion.copy(N.paw.quaternion)});let et=It-r.dropF,lt=e>0?Qi((et-r.lastBy)/e,-3,3):0;r.lastBy=et,_y(r,"bounce","bounceV",o?0:-lt*.05,16,.32,e);let U=s.head,Ct=.13*f;Ko.setFromAxisAngle(Ri,-my*X-.04*m+.05*l+.2*M+.3*v).premultiply(Jo.setFromAxisAngle(Xo,.03*nt*pt)),Er.copy(mf).sub(Rn).applyQuaternion(ti).add(Cn),Er.y-=.07*f+.07*v,Er.z+=.02*f+.03*v,s.neckG.quaternion.copy(Ko),s.neckG.position.copy(Er).sub(ve.copy(mf).applyQuaternion(Ko)),ve.copy(py).applyQuaternion(Ko).add(Er);let rt=nn(n.chew),_t=Math.sin(a*19);U.position.set(ve.x*.5,ve.y-(Ct-.07*f)+.004*ot-.15*v+.008*rt*_t,ve.z+.03*f+.07*v),U.rotation.set((n.pitch||0)+.028*nt*Math.sin(Mt*2+.6)+.1*f+.05*m-.06*l+.62*v+.1*y+.03*rt*_t+(nt>.1?0:.012*Math.sin(a*1.65)),n.yaw||0,(n.roll||0)+(nt>.1||f>.1?0:.03*Math.sin(a*1.34)));let ft=d>.3||F>.3,Dt=ft?7.4:nt>.5?6:3.4;r.wagT+=e*Dt*(o?0:1);let dt=Math.sin(r.wagT)*(ft?1:.55)*(1-.9*f)*(1-.7*y);s.tailG.rotation.set(j*.8+.25*c-.2*l+r.bounce*1.2-.35*y-.12*M,dt*.3+.5*h,dt*.3-.95*h-.3*c),s.ears.forEach((N,Z)=>{let q=Z?1:-1,gt=n.ear?Math.sin(n.ear*Math.PI*5)*.24*(1-n.ear):0;N.g.rotation.set(N.rx-r.bounce*2.2-.22*y,N.ry,N.rz+(Z===0?gt:0)-q*(d>.5?.07:0)-q*.3*y+q*.02*Math.sin(a*1.1+Z))}),s.ends.forEach((N,Z)=>{let q=Qi(r.bounce*3.2+nt*.05*Math.sin(Mt*2+Z)+.5*l,-.03,.9);N.g.rotation.set(-q*.8,0,q*.5+nt*.04*Math.sin(Mt+Z*1.3))});let P=o?0:Math.max(0,1-Math.abs((a+s.seed)%4.3-3.6)/.11),w=f>.5||n.eyes==="closed"?"closed":d>.5||n.eyes==="happy"?"happy":"open",G=f>.5?!1:rt>.5?_t>.1:(n.mouth||0)>.5||w==="happy";for(let N of s.eyes){let Z=N.userData.parts;Z.open.visible=w==="open",Z.happy.visible=w==="happy",Z.closed.visible=w==="closed",Z.open.scale.y=1-.92*P}s.mouthW.visible=!G,s.mouthO.visible=G,s.blush.visible=w==="happy",s.tongue&&(s.tongue.visible=!!n.pant&&w!=="closed"&&!G)}var xy={torsoPuff:yf,torsoSmooth:xf,manePuff:bf,maneSmooth:Bs,tailPuff:Sf,tailSmooth:Vl,sdfMesh:jo,collarD:vf,plugD:Mf,coreD:Cr,LEGS:In,RING:ie,CELL:Qo};var Af=i=>!!i&&i.breedId==="pomeranian",ia={bsit:1,bup:1,bdown:1},wf={sit:1,down:1,sleep:1,side:1,beg:1,cheer:1,lean:1},Tf=.5,sa=.62,yy=.6,vy={sit:1.1,paw:1.6,down:1.5,spin:1,bigjump:.9,high:1.6,roll:1.3,bow:1.4,dance:1.8,bang:2.2,stretch:1.6,punch:1.5};function Ef(i,t,e){let n={g:new Es,m:null,S:1,u:2.5,v:2.5,yaw:0,want:0,move:null,pose:null,sit:1,lie:0,sleep:0,beg:0,bow:0,drop:0,sad:0,jump:-1,jumpDur:.62,jumpH:1,land:0,spin:0,spinning:!1,lookAt:0,pitch:0,roll:0,ear:0,earAt:5,bedY:0,mv:[0,0,0],tilt:-1,lean:0,leanTo:0,req:null,air:0,gest:null,gestT:0,trick:null,trickT:0,eatT:0,ball:null,shake:0,faceCam:0,first:!0,tint:null,wasBusy:!1,wasHappy:!1};i.add(n.g);let s=new I,r=new I;n.mount=(u,l)=>{n.m&&(ea(n.m),n.g.remove(n.m),n.m=null),n.g.overrideMaterial=br();let m=n.m=Hl(u,l),_=m.userData.size;n.S=Nn/(_.fit||_.headY+_.HR[1]+.1),m.scale.setScalar(n.S),n.g.add(m),n.light()},n.light=()=>{if(!n.m)return;let u=Ai.day;kl(n.m,zl(new Pt(u.hemi[0]),new Pt(u.hemi[1]),u.hemi[2],new Pt(u.sun[0]),u.sun[1],u.fill)),Ol(n.m,t.tint())};function o(u,l){let m=t.n;for(let _=0;_<2;_++){for(let g of t.obstacles){let p=g.r+Tf,M=u-g.u,v=l-g.v,y=Math.hypot(M,v);if(!(y>=p)){if(y<.35){let F=g.id==="bowl",S=F?g.u-e.cam.position.x:m/2-g.u,T=F?g.v-e.cam.position.z:m/2-g.v,A=Math.hypot(S,T)||1,b=F?1:1-y/.35;M=_e(M/(y||1),S/A,b),v=_e(v/(y||1),T/A,b),y=Math.hypot(M,v)||1}u=g.u+M/y*p,l=g.v+v/y*p}}u=ye(u,sa,m-sa),l=ye(l,sa,m-sa)}return[u,l]}function a(u,l){for(let m of t.obstacles){let _=m.r+Tf,g=u-m.u,p=l-m.v,M=Math.hypot(g,p);M<_&&M>.001&&(u=m.u+g/M*_,l=m.v+p/M*_)}return[u,l]}n.moveTo=(u,l,m)=>{let _=n.req&&Math.hypot(u-n.req[0],l-n.req[1])<.05;if(n.req=[u,l],_&&!n.first&&!(m>0))return;let[g,p]=o(u,l),M=Math.hypot(g-n.u,p-n.v);if(n.first||!(m>0)){n.first=!1,n.move=null,M>.02&&(n.u=g,n.v=p,n.m&&n.m.userData.rig3&&(n.m.userData.rig3.st=null));return}if(M<.02){n.move=null;return}let v=m/1e3,y=Math.abs(Si(Math.atan2(g-n.u,p-n.v),n.yaw)),F=M<.3,S=F?0:Math.min(v*.35,y/7+(n.sit>.5||n.lie>.5?.18:0));n.move={fu:n.u,fv:n.v,tu:g,tv:p,t:0,dur:v,wait:S,small:F,turn:y}},n.event=(u,l)=>{u==="jump"?(c(.62,1),!n.move&&!ia[n.pose]&&(n.faceCam=1)):u==="tilt"?(n.tilt=0,!n.move&&!ia[n.pose]&&(n.faceCam=1)):u==="pounce"?c(.42,.45):u==="spin"?(c(1,.7),n.spinning=!0):u==="trick"?(n.trick=l,n.trickT=0,l==="bigjump"?c(.9,1.9):l==="spin"?(c(1,.7),n.spinning=!0):l==="high"&&c(.5,.5,.25),n.faceCam=1):u==="trickEnd"?n.trick===l&&(n.trick=null):u==="face"&&n.lie<.5&&(n.faceCam=1)};function c(u,l,m){n.jump=-(m||0)/u-1e-6,m||(n.jump=0),n.jumpDur=u,n.jumpH=l,n.jumpWait=m||0}n.setLean=u=>{n.leanTo=u==null?0:ye(u,-1,1)};function h(u){let m=new fr(.19,3),_=m.attributes.position,g=new Float32Array(_.count*3),p=new Pt,M=new fr(1,0),v=M.attributes.position,y=u?"#F497B0":"#FFFFFF",F=u?"#B5577A":"#2E2A33";for(let T=0;T<_.count;T++){s.fromBufferAttribute(_,T).normalize();let A=0;for(let b=0;b<v.count;b++){let x=s.dot(r.fromBufferAttribute(v,b).normalize());x>A&&(A=x)}p.set(u?Math.sin(s.y*16+s.x*5)>.55?F:y:A>.935?F:y),g[T*3]=p.r,g[T*3+1]=p.g,g[T*3+2]=p.b}M.dispose(),m.setAttribute("color",new ge(g,3));let S=new we(m,new vi({vertexColors:!0,roughness:.6}));return S.castShadow=!0,S.receiveShadow=!1,S}n.toy=(u,l,m,_)=>{let g=t.n;if(u==="add"){n.ball&&n.toy("remove");let p=h(!!_),M=e.yawFrom(n.u,n.v),v=ye(n.u+Math.sin(M)*1.1,.3,g-.3),y=ye(n.v+Math.cos(M)*1.1,.3,g-.3);i.add(p),p.position.set(v,2.4,y),n.ball={m:p,fx:v,fz:y,tx:v,tz:y,fy:2.4,t:0,dur:.55,out:-1,roll:0}}else if(u==="to"&&n.ball){let p=n.ball,M=e.yawFrom(l,m);p.fx=p.m.position.x,p.fz=p.m.position.z,p.fy=p.m.position.y,p.tx=ye(l+Math.sin(M)*.66,.3,g-.3),p.tz=ye(m+Math.cos(M)*.66,.3,g-.3),p.t=0,p.dur=.8}else u==="remove"&&n.ball&&n.ball.out<0&&(n.ball.out=0)};function f(u){let l=n.ball;if(!l)return!1;if(l.out>=0)return l.out+=u/.3,l.m.scale.setScalar(Math.max(.001,1-l.out)),l.out>=1&&(i.remove(l.m),l.m.geometry.dispose(),l.m.material.dispose(),n.ball=null),!0;if(l.t>=l.dur)return!1;l.t=Math.min(l.dur,l.t+u);let m=l.t/l.dur,_=1-Math.pow(1-m,2.4),g=_e(l.fx,l.tx,_),p=_e(l.fz,l.tz,_),M=Math.abs(Math.sin(m*Math.PI*2.5))*.75*(1-m)*(1-m),v=Math.hypot(g-l.m.position.x,p-l.m.position.z);return l.m.position.set(g,.19+_e(Math.max(0,l.fy-.19),0,Math.min(1,m*3))+M,p),v>1e-4&&Math.hypot(l.tx-l.fx,l.tz-l.fz)>.001&&l.m.rotateOnWorldAxis(s.set(l.tz-l.fz,0,-(l.tx-l.fx)).normalize(),v/.19),!0}n.update=(u,l,m,_)=>{let g=n.m;if(!g)return!1;let p=n.S,M=t.n,v=m.pose||"sit",y=!1,F=!1,S=n.u,T=n.v,A=n.yaw,b=!1;if(v!==n.pose){let Vt=n.pose;n.pose=v,b=!0,ia[v]?n.want=-Math.PI/2:wf[v]&&(!Vt||!wf[Vt])&&(n.faceCam=v==="sleep"?2:1)}n.gest!==(m.gest||null)&&(n.gest=m.gest||null,n.gestT=0,n.gest==="ear"&&(n.ear=.001)),n.gest&&(n.gestT+=u),n.trick&&(n.trickT+=u,n.trickT>(vy[n.trick]||1.5)+.4&&(n.trick=null));let x=n.move;if(x){x.t+=u;let Vt=Oo((x.t-x.wait)/Math.max(.05,x.dur-x.wait)),O=_e(Vt,bl(Vt),.65),yt=a(_e(x.fu,x.tu,O),_e(x.fv,x.tv,O));n.u=yt[0],n.v=yt[1];let K=x.tu-n.u,it=x.tv-n.v;!x.small&&Math.hypot(K,it)>.1&&(n.want=Math.atan2(K,it)),x.t>=x.dur&&(n.u=x.tu,n.v=x.tv,n.move=null),F=!x.small,y=!0}let C=t.obstacles[0],R=m.expr==="eat"&&C&&Math.hypot(n.u-C.u,n.v-C.v)<1.4,D=e.yawFrom(n.u,n.v),L=m.expr==="happy";L&&!n.wasHappy&&!m.busy&&(n.faceCam=n.faceCam||1),n.move||(R?n.want=Math.atan2(C.u-n.u,C.v-n.v):n.ball&&(v==="bow"||v==="stand")&&m.busy?n.want=Math.atan2(n.ball.tx-n.u,n.ball.tz-n.v):!ia[v]&&(n.sleep<.5||n.faceCam===2)&&(m.busy&&!n.faceCam&&(!n.wasBusy||x||b||Math.abs(Si(D,n.want))>.9)&&(n.faceCam=1),n.faceCam&&(n.want=D+(n.faceCam===2?Math.sin(l*7.3)>0?.5:-.5:0))),n.faceCam=0),n.wasBusy=!!m.busy,n.wasHappy=L;let V=Si(n.want,n.yaw),B=!x||x.small,J=B&&Math.abs(V)>yy,W=B?3.8*(J?1-.85*Math.max(n.sit,n.lie):1):Math.max(4.2,x.turn/Math.max(.12,x.wait)*1.25);n.yaw+=_?V:ye(V*8,-W,W)*u,Math.abs(V)>.01&&(y=!0);{let Vt=n.u-S,O=n.v-T,yt=Math.cos(n.yaw),K=Math.sin(n.yaw);n.mv[0]=(Vt*yt-O*K)/p,n.mv[1]=(Vt*K+O*yt)/p,n.mv[2]=n.yaw-A}let tt=0,ut=0,nt=0,Mt=0,ot=0,X=null,j=0,pt=m.expr==="happy"?1:0,at=m.wag?1:0,It=m.expr==="eat"?1:0,kt=m.expr==="sad"?1:0,zt=0,Kt=null,et=0,lt=0,U=0,Ct=0,rt=!0;switch(v){case"sit":case"lean":tt=1;break;case"down":ut=1;break;case"bdown":ut=1,rt=!1;break;case"sleep":ut=1,Ct=1;break;case"side":ut=1,pt=1,at=1;break;case"beg":tt=1,nt=1,j=1;break;case"cheer":tt=1,nt=1,j=1,pt=1;break;case"bow":Mt=1,at=1;break;case"bsit":tt=1,rt=!1;break;case"bup":tt=1,rt=!1,X=-.4;break}(m.sleeping||m.expr==="sleep")&&(Ct=ut?1:Ct),R?(n.eatT+=u,tt=0,nt=0,ot=n.eatT%1.8<.95?1:0,y=!0):n.eatT=0;let _t=n.gest,ft=n.gestT,Dt=Vt=>Math.sin(Math.PI*Oo(ft/Vt));if(_t==="look")U=Math.sin(ft/1.8*Math.PI*2)*.6,rt=!1;else if(_t==="yawn"){let Vt=Dt(1.6);zt=Vt>.35?1:0,Kt=Vt>.5?"closed":null,X=-.3*Vt}else _t==="shake"?n.shake=Dt(.8):_t==="scratch"?(lt=.26*Dt(1.7),U=.05*Math.sin(ft*30)):_t==="tailup"?at=1:_t==="pant"?(et=1,at=1):_t==="lick"?et=ft<.8?1:0:_t==="stretch"?Mt=Dt(1.9)>.25?1:0:_t==="sniff"?(ot=Dt(1.6)>.2?.9:0,U=.1*Math.sin(ft*8),rt=!1):_t==="lookup"&&(X=-.45*Dt(1.3),rt=!1);_t!=="shake"&&(n.shake=0);let dt=n.trick,P=n.trickT;dt&&(pt=1,dt==="sit"?(tt=1,ut=0):dt==="paw"||dt==="punch"?(tt=1,nt=.75,j=1):dt==="down"?(ut=1,tt=0):dt==="high"?(tt=1,nt=1):dt==="roll"?(ut=1,tt=0,at=1):dt==="bow"||dt==="stretch"?(Mt=1,tt=0):dt==="dance"?(tt=1,nt=1,j=1,U=.25*Math.sin(P*7)):dt==="bang"?(ut=1,tt=0,P>.35&&(Ct=1,pt=0)):(dt==="bigjump"||dt==="spin")&&(tt=0),y=!0);let w=n.jump>=0||n.jumpWait>0;(F||w&&!dt)&&(tt=0,ut=0,nt=0,Mt=w?0:Mt),Math.abs(V)>.3&&!F&&((n.sit<.5||J)&&(tt=0),(n.lie<.5||J)&&(ut=0),nt=0);let N=_?1:wi(u,5),Z=_?1:wi(u,7),q=n.sit+n.lie+n.beg+n.bow+n.drop;n.sit=_e(n.sit,tt,N),n.lie=_e(n.lie,ut,Z),n.sleep=_e(n.sleep,Ct,Z),n.beg=_e(n.beg,nt,Z),n.bow=_e(n.bow,Mt,Z),n.drop=_e(n.drop,ot,Z),n.sad=_e(n.sad,kt,N),Math.abs(n.sit+n.lie+n.beg+n.bow+n.drop-q)>2e-4&&(y=!0);let gt=t.bed,ct=Math.hypot(n.u-gt.u,n.v-gt.v)<.7,xt=n.bedY;n.bedY=_e(n.bedY,ct?.17:0,Z),Math.abs(n.bedY-xt)>1e-4&&(y=!0);let wt=0,st=0,Tt=0;if(n.jumpWait>0)n.jumpWait-=u,n.jumpWait<=0&&(n.jumpWait=0,n.jump=0),y=!0;else if(n.jump>=0){n.jump+=u/n.jumpDur;let Vt=n.jump;Vt>=1?(n.jump=-1,n.land=1,n.spinning=!1):(wt=(Vt<.2?0:2*((Vt-.2)/.8)*(1-(Vt-.2)/.8))*n.jumpH,st=_?0:Vt<.2?Math.sin(Vt/.2*Math.PI/2):Math.max(0,1-(Vt-.2)*7),n.spinning&&(Tt=Math.PI*2*bl(Oo((Vt-.15)/.75)))),y=!0}n.land>0&&(n.land=Math.max(0,n.land-u/.3),y=!0);let Nt=Si(e.yawFrom(n.u,n.v),n.yaw),Lt=!F&&n.lie<.5&&rt&&n.drop<.3,vt=_?1:wi(u,5);n.lookAt=_e(n.lookAt,Lt&&Math.abs(Nt)<2?ye(Nt,-.7,.7):0,vt);let $t=e.elevFrom(n.u,Nn*.8+n.bedY,n.v);n.pitch=_e(n.pitch,X??(Lt&&Math.abs(Nt)<1.6?-ye($t*.6,-.1,.34):0),vt),n.tilt>=0&&(n.tilt+=u,n.tilt>=1?n.tilt=-1:(lt+=.3*Math.sin(Math.PI*n.tilt)*(Math.sin(l*3.1)>=0,1),y=!0)),n.lean=_e(n.lean,n.leanTo,vt),l>n.earAt&&!_&&!_t&&(n.ear=.001,n.earAt=l+4+Math.random()*6),n.ear>0&&(n.ear+=u/.7,n.ear>=1&&(n.ear=0),y=!0);let qt=n.shake?Math.sin(l*46)*.06*n.shake:0;return n.shake&&(y=!0),n.g.position.set(n.u,0,n.v),n.g.rotation.y=n.yaw+Tt+qt,g.position.set(0,n.bedY,0),g.rotation.set(0,0,qt*.8),g.scale.setScalar(p),na(g,l,u,{sit:n.sit,lie:n.lie,sleep:n.sleep,happy:pt,yaw:n.lookAt+U+.32*n.lean,pitch:n.pitch,roll:lt+.1*n.lean,ear:n.ear,calm:_,dx:n.mv[0],dz:n.mv[1],dth:n.mv[2],air:wt/p,crouch:st,land:_?0:n.land,beg:n.beg,paw:j,bow:n.bow,headDrop:n.drop,chew:It,mouth:zt,eyes:Kt,wag:at,sad:n.sad,pant:et}),f(u)&&(y=!0),(pt||at||It||j&&n.beg>.3)&&(y=!0),n.air=wt,y};let d=new Ae;return n.points=u=>{u.feet.set(n.u,n.bedY,n.v),u.mid&&u.mid.set(n.u,Nn*.5+n.bedY,n.v);let l=n.m&&n.m.userData.rig3;return l?(l.head.updateWorldMatrix(!0,!1),l.head.getWorldPosition(u.head),l.head.getWorldQuaternion(d),u.mouth.set(0,-.14,.42).multiplyScalar(n.S).applyQuaternion(d).add(u.head),u.top.copy(u.head),u.top.y+=.36*n.S,u):(u.head.set(n.u,Nn*.7,n.v),u.mouth.copy(u.head),u.top.set(n.u,Nn,n.v),u)},n.petScene=n.g,n.dispose=()=>{n.m&&(ea(n.m),n.g.remove(n.m),n.m=null),n.ball&&(i.remove(n.ball.m),n.ball.m.geometry.dispose(),n.ball.m.material.dispose(),n.ball=null),i.remove(n.g)},n}var Wl=Gl;var Cf="r1";function My(i){let t=i.canvas,e=new Mo({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.outputColorSpace=Ie,e.shadowMap.enabled=!0,e.shadowMap.type=cl,e.toneMapping=ll,e.toneMappingExposure=1,e.setClearColor(0,0);let n=Math.min(8,e.capabilities.getMaxAnisotropy()),s=new Es,r=zu(s,n),o=Hu(r),a=Ef(s,r,o),c=new Tn(4,4,{samples:0,minFilter:cn,magFilter:cn,generateMipmaps:!1}),h=new ht,f=new I,d=Math.tan(yr*bi/2),u={feet:new I,mid:new I,head:new I,mouth:new I,top:new I},l=()=>({x:0,y:0,z:0}),m={feet:l(),mid:l(),head:l(),mouth:l(),top:l(),ppu:1,active:!1},_={u:0,v:0,y:0},g=0,p=!0,M=!1,v=!1,y=1,F=1,S=!0,T={version:Cf,lost:!1},A=R=>{R.preventDefault(),T.lost=!0,i.onLost&&i.onLost()};t.addEventListener("webglcontextlost",A);function b(){if(!a.m)return;let R=o.cam;e.getDrawingBufferSize(h),(c.width!==h.x||c.height!==h.y)&&c.setSize(h.x,h.y),f.set(a.u,Nn*.5+a.bedY+(a.air||0),a.v);let D=R.position.distanceTo(f),L=-f.applyMatrix4(R.matrixWorldInverse).z;Wl.setPetView(a.m,c.texture,h.x,h.y,h.y/(2*d*D),.9,L-1.3,L+1.3),R.layers.set(Wl.PET_ID_LAYER),e.setRenderTarget(c),e.setClearColor(0,1),e.render(a.petScene,R),e.setClearColor(0,0),e.setRenderTarget(null),R.layers.set(0)}function x(){e.setPixelRatio(ye(Math.min(y,2)*F,.5,2)),e.setSize(o.W,o.H,!1)}function C(){M||!v||T.lost||(b(),e.render(s,o.cam))}return T.resize=(R,D,L)=>{o.resize(Math.round(R),Math.round(D)),y=L>0?L:1,x()},T.setQuality=(R,D)=>{F=ye(R||1,.5,1),x(),D!=null&&!!D!==S&&(S=!!D,r.lights.sun.castShadow=S,e.shadowMap.needsUpdate=!0,r.dirty=!0),C()},T.setRoom=R=>{let D=r.n,L=!r.room;r.set(R),a.light(),(L||r.n!==D)&&(p=!0)},T.setTod=R=>{r.setTod(R),a.light()},T.setBowl=R=>r.setBowl(R),T.setPhoto=R=>r.setPhoto(R),T.setPet=(R,D)=>{a.mount(R,D),r.dirty=!0},T.moveTo=(R,D,L)=>a.moveTo(R,D,L),T.event=(R,D)=>a.event(R,D),T.toy=(R,D,L,V)=>a.toy(R,D,L,V),T.setLean=R=>a.setLean(R),T.orbit=(R,D)=>o.orbit(R,D),T.turn=R=>o.turn(R),T.setZoom=R=>{o.z=ye(+R||0,0,1)},T.setView=(R,D)=>o.setView(R,D),T.setQuarter=R=>o.setQuarter(R),T.view=()=>({az:o.az,el:o.el,z:o.z,quarter:o.quarter(),turned:o.turned()}),T.snap=()=>{p=!0},T.pet=()=>({u:a.u,v:a.v,yaw:a.yaw,moving:!!a.move}),T.frame=(R,D,L)=>{if(M)return m;D=D||{};let V=!!D.calm;R=ye(+R||0,0,.1),g+=R;let B=!1;return p&&(_.u=a.u,_.v=a.v,_.y=a.bedY,o.snap(),o.update(0,_,!0),r.update(0,g,o.cam,!0,!0),o.snap(),o.update(0,_,!0),p=!1,B=!0),a.update(R,g,D,V)&&(B=!0),_.u=a.u,_.v=a.v,_.y=a.bedY,o.update(R,_,V)&&(B=!0),r.update(R,g,o.cam,V,!1)&&(B=!0),a.points(u),o.project(u.feet.x,u.feet.y,u.feet.z,m.feet),o.project(u.head.x,u.head.y,u.head.z,m.head),o.project(u.mouth.x,u.mouth.y,u.mouth.z,m.mouth),o.project(u.top.x,u.top.y,u.top.z,m.top),o.project(u.mid.x,u.mid.y,u.mid.z,m.mid),m.ppu=o.ppu(m.mid.z),L!==!1&&(b(),e.render(s,o.cam),v=!0),m.active=B,m},T.dispose=()=>{if(!M){M=!0,t.removeEventListener("webglcontextlost",A);try{a.dispose(),r.dispose(),c.dispose(),e.dispose(),e.getContext().isContextLost()||e.forceContextLoss()}catch{}}},T._={renderer:e,scene:s,R:r,C:o,P:a},T}return Lf(by);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
