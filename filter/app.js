(()=>{var T0=0,Vd=1,R0=2;var Xo=1,C0=2,Ca=3,Zr=0,Fn=1,ei=2,As=0,Ia=1,Hd=2,Wd=3,Xd=4,I0=5;var Ts=100,P0=101,L0=102,D0=103,N0=104,F0=200,U0=201,O0=202,B0=203,qd=204,$d=205,k0=206,z0=207,G0=208,V0=209,H0=210,W0=211,X0=212,q0=213,$0=214,uc=0,dc=1,fc=2,ga=3,pc=4,mc=5,gc=6,_c=7,Yd=0,Y0=1,Z0=2,$i=0,Zd=1,jd=2,Kd=3,Jd=4,Qd=5,ef=6,tf=7;var nf=300,xr=301,jr=302,qo=303,$o=304,vc=1e3,Bi=1001,_a=1002,Xt=1003,Yc=1004;var rf=1005;var xn=1006,j0=1007;var yr=1008;var ti=1009,sf=1010,af=1011,Pa=1012,Zc=1013,Ei=1014,oi=1015,wi=1016,jc=1017,Kc=1018,Rs=1020,of=35902,lf=35899,cf=1021,hf=1022,Ai=1023,Vi=1026,Yi=1027,uf=1028,Jc=1029,Kr=1030,Qc=1031;var eh=1033,Yo=33776,Zo=33777,jo=33778,Ko=33779,th=35840,nh=35841,ih=35842,rh=35843,sh=36196,ah=37492,oh=37496,lh=37488,ch=37489,Jo=37490,hh=37491,uh=37808,dh=37809,fh=37810,ph=37811,mh=37812,gh=37813,_h=37814,vh=37815,xh=37816,yh=37817,Mh=37818,Sh=37819,bh=37820,Eh=37821,wh=36492,Ah=36494,Th=36495,Rh=36283,Ch=36284,Qo=36285,Ih=36286;var yo=2300,xc=2301,lc=2302,Ld=2303,Dd=2400,Nd=2401,Fd=2402;var K0=3200;var df=0,J0=1,Mr="",jn="srgb",Ms="srgb-linear",Mo="linear",Ct="srgb";var cc=7680;var Q0=519,eg=512,tg=513,ng=514,ff=515,ig=516,rg=517,pf=518,mf=519,sg=35044;var gf="300 es",ai=2e3,So=2001;function _y(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var vy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vy.Float16Array=Float16Array);function xy(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function va(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ag(){let t=va("canvas");return t.style.display="block",t}var jm={},xa=null;function _f(...t){let e="THREE."+t.shift();xa?xa("log",e,...t):console.log(e,...t)}function og(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Qe(...t){t=og(t);let e="THREE."+t.shift();if(xa)xa("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Ze(...t){t=og(t);let e="THREE."+t.shift();if(xa)xa("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function ki(...t){let e=t.join(" ");e in jm||(jm[e]=!0,Qe(...t))}function lg(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var cg={[uc]:uc,[fc]:gc,[pc]:pc,[ga]:mc,[dc]:dc,[gc]:fc,[_c]:_c,[mc]:ga},Hi=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ad=Math.PI/180,yc=180/Math.PI;function La(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[t&255]+wn[t>>8&255]+wn[t>>16&255]+wn[t>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[n&63|128]+wn[n>>8&255]+"-"+wn[n>>16&255]+wn[n>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function dt(t,e,n){return Math.max(e,Math.min(n,t))}function yy(t,e){return(t%e+e)%e}function od(t,e,n){return(1-n)*t+n*e}function Ph(t){return Math.pow(2,Math.floor(Math.log2(t)))}function vf(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function My(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=vf(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Sy(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=vf(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var pe=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(u!==v||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let _=1-o;if(g<.9995){let w=Math.acos(g),T=Math.sin(w);_=Math.sin(_*w)/T,o=Math.sin(o*w)/T,l=l*_+d*o,c=c*_+f*o,h=h*_+p*o,u=u*_+v*o}else{l=l*_+d*o,c=c*_+f*o,h=h*_+p*o,u=u*_+v*o;let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[n]=o*p+h*u+l*f-c*d,e[n+1]=l*p+h*d+c*u-o*f,e[n+2]=c*p+h*f+o*d-l*u,e[n+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Km.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Km.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ld.copy(this).projectOnVector(e),this.sub(ld)}reflect(e){return this.sub(ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ld=new F,Km=new Tn,it=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=r[0],g=r[3],_=r[6],w=r[1],T=r[4],E=r[7],A=r[2],M=r[5],m=r[8];return s[0]=a*v+o*w+l*A,s[3]=a*g+o*T+l*M,s[6]=a*_+o*E+l*m,s[1]=c*v+h*w+u*A,s[4]=c*g+h*T+u*M,s[7]=c*_+h*E+u*m,s[2]=d*v+f*w+p*A,s[5]=d*g+f*T+p*M,s[8]=d*_+f*E+p*m,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=n*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(h*n-r*l)*v,e[5]=(r*s-o*n)*v,e[6]=f*v,e[7]=(i*l-c*n)*v,e[8]=(a*n-i*s)*v,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cd.makeScale(e,n)),this}rotate(e){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cd.makeRotation(-e)),this}translate(e,n){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cd=new it,Jm=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qm=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function by(){let t={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ct&&(r.r=gr(r.r),r.g=gr(r.g),r.b=gr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(r.r=ma(r.r),r.g=ma(r.g),r.b=ma(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mr?Mo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ms]:{primaries:e,whitePoint:i,transfer:Mo,toXYZ:Jm,fromXYZ:Qm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:Jm,fromXYZ:Qm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),t}var mt=by();function gr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ma(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var ta,Mc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ta===void 0&&(ta=va("canvas")),ta.width=e.width,ta.height=e.height;let r=ta.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ta}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=va("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=gr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(gr(n[i]/255)*255):n[i]=gr(n[i]);return{data:n,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ey=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=La(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(hd(r[a].image)):s.push(hd(r[a]))}else s=hd(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function hd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Mc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var wy=0,ud=new F,Rn=class t extends Hi{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Bi,r=Bi,s=xn,a=yr,o=Ai,l=ti,c=t.DEFAULT_ANISOTROPY,h=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=La(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ud).x}get height(){return this.source.getSize(ud).y}get depth(){return this.source.getSize(ud).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Qe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Qe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vc:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vc:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=nf;Rn.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=dt(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(c+1)/2,E=(f+1)/2,A=(_+1)/2,M=(h+d)/4,m=(u+v)/4,S=(p+g)/4;return T>E&&T>A?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=M/i,s=m/i):E>A?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=M/r,s=S/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=m/s,r=S/s),this.set(i,r,s,n),this}let w=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this.w=dt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this.w=dt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends Hi{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Bt(0,0,e,n),this.scissorTest=!1,this.viewport=new Bt(0,0,e,n),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Rn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new ya(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Sc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},bo=class extends Rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends Rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,h,u,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,u,d,f,p,v,g)}set(e,n,i,r,s,a,o,l,c,h,u,d,f,p,v,g){let _=this.elements;return _[0]=e,_[4]=n,_[8]=i,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=p,_[11]=v,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/na.setFromMatrixColumn(e,0).length(),s=1/na.setFromMatrixColumn(e,1).length(),a=1/na.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+p*c,n[5]=d-v*c,n[9]=-o*l,n[2]=v-d*c,n[6]=p+f*c,n[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;n[0]=d+v*o,n[4]=p*o-f,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=f*o-p,n[6]=v+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;n[0]=d-v*o,n[4]=-a*u,n[8]=p+f*o,n[1]=f+p*o,n[5]=a*h,n[9]=v-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;n[0]=l*h,n[4]=p*c-f,n[8]=d*c+v,n[1]=l*u,n[5]=v*c+d,n[9]=f*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;n[0]=l*h,n[4]=v-d*u,n[8]=p*u+f,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*u+p,n[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+v,n[5]=a*h,n[9]=f*u-p,n[2]=p*u-f,n[6]=o*h,n[10]=v*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ay,e,Ty)}lookAt(e,n,i){let r=this.elements;return Yn.subVectors(e,n),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),zr.crossVectors(i,Yn),zr.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),zr.crossVectors(i,Yn)),zr.normalize(),Fl.crossVectors(Yn,zr),r[0]=zr.x,r[4]=Fl.x,r[8]=Yn.x,r[1]=zr.y,r[5]=Fl.y,r[9]=Yn.y,r[2]=zr.z,r[6]=Fl.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],g=i[10],_=i[14],w=i[3],T=i[7],E=i[11],A=i[15],M=r[0],m=r[4],S=r[8],I=r[12],R=r[1],D=r[5],O=r[9],N=r[13],B=r[2],V=r[6],Y=r[10],z=r[14],J=r[3],W=r[7],Q=r[11],fe=r[15];return s[0]=a*M+o*R+l*B+c*J,s[4]=a*m+o*D+l*V+c*W,s[8]=a*S+o*O+l*Y+c*Q,s[12]=a*I+o*N+l*z+c*fe,s[1]=h*M+u*R+d*B+f*J,s[5]=h*m+u*D+d*V+f*W,s[9]=h*S+u*O+d*Y+f*Q,s[13]=h*I+u*N+d*z+f*fe,s[2]=p*M+v*R+g*B+_*J,s[6]=p*m+v*D+g*V+_*W,s[10]=p*S+v*O+g*Y+_*Q,s[14]=p*I+v*N+g*z+_*fe,s[3]=w*M+T*R+E*B+A*J,s[7]=w*m+T*D+E*V+A*W,s[11]=w*S+T*O+E*Y+A*Q,s[15]=w*I+T*N+E*z+A*fe,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],_=e[15],w=l*f-c*d,T=o*f-c*u,E=o*d-l*u,A=a*f-c*h,M=a*d-l*h,m=a*u-o*h;return n*(v*w-g*T+_*E)-i*(p*w-g*A+_*M)+r*(p*T-v*A+_*m)-s*(p*E-v*M+g*m)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],_=e[15],w=n*o-i*a,T=n*l-r*a,E=n*c-s*a,A=i*l-r*o,M=i*c-s*o,m=r*c-s*l,S=h*v-u*p,I=h*g-d*p,R=h*_-f*p,D=u*g-d*v,O=u*_-f*v,N=d*_-f*g,B=w*N-T*O+E*D+A*R-M*I+m*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(o*N-l*O+c*D)*V,e[1]=(r*O-i*N-s*D)*V,e[2]=(v*m-g*M+_*A)*V,e[3]=(d*M-u*m-f*A)*V,e[4]=(l*R-a*N-c*I)*V,e[5]=(n*N-r*R+s*I)*V,e[6]=(g*E-p*m-_*T)*V,e[7]=(h*m-d*E+f*T)*V,e[8]=(a*O-o*R+c*S)*V,e[9]=(i*R-n*O-s*S)*V,e[10]=(p*M-v*E+_*w)*V,e[11]=(u*E-h*M-f*w)*V,e[12]=(o*I-a*D-l*S)*V,e[13]=(n*D-i*I+r*S)*V,e[14]=(v*T-p*A-g*w)*V,e[15]=(h*A-u*T+d*w)*V,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,v=a*h,g=a*u,_=o*u,w=l*c,T=l*h,E=l*u,A=i.x,M=i.y,m=i.z;return r[0]=(1-(v+_))*A,r[1]=(f+E)*A,r[2]=(p-T)*A,r[3]=0,r[4]=(f-E)*M,r[5]=(1-(d+_))*M,r[6]=(g+w)*M,r[7]=0,r[8]=(p+T)*m,r[9]=(g-w)*m,r[10]=(1-(d+v))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=na.set(r[0],r[1],r[2]).length(),o=na.set(r[4],r[5],r[6]).length(),l=na.set(r[8],r[9],r[10]).length();s<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,n.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=ai,l=!1){let c=this.elements,h=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r),p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===ai)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===So)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=ai,l=!1){let c=this.elements,h=2/(n-e),u=2/(i-r),d=-(n+e)/(n-e),f=-(i+r)/(i-r),p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===ai)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===So)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},na=new F,xi=new Lt,Ay=new F(0,0,0),Ty=new F(1,1,1),zr=new F,Fl=new F,Yn=new F,e0=new Lt,t0=new Tn,Wi=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return e0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(e0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return t0.setFromEuler(this),this.setFromQuaternion(t0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ry=0,n0=new F,ia=new Tn,ur=new Lt,Ul=new F,fo=new F,Cy=new F,Iy=new Tn,i0=new F(1,0,0),r0=new F(0,1,0),s0=new F(0,0,1),a0={type:"added"},Py={type:"removed"},ra={type:"childadded",child:null},dd={type:"childremoved",child:null},fd=!0,pd=!0,Xi=class t extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=La(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new F,n=new Wi,i=new Tn,r=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new it}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=fd,this.matrixWorldAutoUpdate=pd,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ia.setFromAxisAngle(e,n),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,n){return ia.setFromAxisAngle(e,n),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(i0,e)}rotateY(e){return this.rotateOnAxis(r0,e)}rotateZ(e){return this.rotateOnAxis(s0,e)}translateOnAxis(e,n){return n0.copy(e).applyQuaternion(this.quaternion),this.position.add(n0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(i0,e)}translateY(e){return this.translateOnAxis(r0,e)}translateZ(e){return this.translateOnAxis(s0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ul.copy(e):Ul.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(fo,Ul,this.up):ur.lookAt(Ul,fo,this.up),this.quaternion.setFromRotationMatrix(ur),r&&(ur.extractRotation(r.matrixWorld),ia.setFromRotationMatrix(ur),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a0),ra.child=e,this.dispatchEvent(ra),ra.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Py),dd.child=e,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a0),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,Cy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,Iy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pd=e}};Xi.DEFAULT_UP=new F(0,1,0);var zi=class extends Xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ly={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=n.getJointPose(v,i),_=this._getHandJoint(c,v);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ly)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},hg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},ms={h:0,s:0,l:0};function md(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var St=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=mt.workingColorSpace){return this.r=e,this.g=n,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=mt.workingColorSpace){if(e=yy(e,1),n=dt(n,0,1),i=dt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=md(a,s,e+1/3),this.g=md(a,s,e),this.b=md(a,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,n=jn){function i(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=jn){let i=hg[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return mt.workingToColorSpace(An.copy(this),e),Math.round(dt(An.r*255,0,255))*65536+Math.round(dt(An.g*255,0,255))*256+Math.round(dt(An.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=mt.workingColorSpace){mt.workingToColorSpace(An.copy(this),n);let i=An.r,r=An.g,s=An.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=mt.workingColorSpace){return mt.workingToColorSpace(An.copy(this),n),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=jn){mt.workingToColorSpace(An.copy(this),e);let n=An.r,i=An.g,r=An.b;return e!==jn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+n,yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(yi),e.getHSL(ms),yi.s===0&&(yi.h=ms.h),ms.s===0&&(ms.h=yi.h);let i=od(yi.h,ms.h,n),r=od(yi.s,ms.s,n),s=od(yi.l,ms.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new St;St.NAMES=hg;var wo=class extends Xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Mi=new F,dr=new F,gd=new F,fr=new F,sa=new F,aa=new F,o0=new F,_d=new F,vd=new F,xd=new F,yd=new Bt,Md=new Bt,Sd=new Bt,Ao=class t{constructor(e=new F,n=new F,i=new F){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Mi.subVectors(e,n),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Mi.subVectors(r,n),dr.subVectors(i,n),gd.subVectors(e,n);let a=Mi.dot(Mi),o=Mi.dot(dr),l=Mi.dot(gd),c=dr.dot(dr),h=dr.dot(gd),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fr.x),l.addScaledVector(a,fr.y),l.addScaledVector(o,fr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return yd.setScalar(0),Md.setScalar(0),Sd.setScalar(0),yd.fromBufferAttribute(e,n),Md.fromBufferAttribute(e,i),Sd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yd,s.x),a.addScaledVector(Md,s.y),a.addScaledVector(Sd,s.z),a}static isFrontFacing(e,n,i,r){return Mi.subVectors(i,n),dr.subVectors(e,n),Mi.cross(dr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Mi.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;sa.subVectors(r,i),aa.subVectors(s,i),_d.subVectors(e,i);let l=sa.dot(_d),c=aa.dot(_d);if(l<=0&&c<=0)return n.copy(i);vd.subVectors(e,r);let h=sa.dot(vd),u=aa.dot(vd);if(h>=0&&u<=h)return n.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(sa,a);xd.subVectors(e,s);let f=sa.dot(xd),p=aa.dot(xd);if(p>=0&&f<=p)return n.copy(s);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(aa,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return o0.subVectors(s,r),o=(u-h)/(u-h+(f-p)),n.copy(r).addScaledVector(o0,o);let _=1/(g+v+d);return a=v*_,o=d*_,n.copy(i).addScaledVector(sa,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wr=class{constructor(e=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Si.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Si.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Si.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ol.copy(i.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(po),Bl.subVectors(this.max,po),oa.subVectors(e.a,po),la.subVectors(e.b,po),ca.subVectors(e.c,po),!bd(Dy,oa,la,ca,Bl)))return!1;Gr.subVectors(la,oa),Vr.subVectors(ca,la),gs.subVectors(oa,ca);let n=[0,-Gr.z,Gr.y,0,-Vr.z,Vr.y,0,-gs.z,gs.y,Gr.z,0,-Gr.x,Vr.z,0,-Vr.x,gs.z,0,-gs.x,-Gr.y,Gr.x,0,-Vr.y,Vr.x,0,-gs.y,gs.x,0];return bd(n,oa,la,ca,Bl)?(kl.crossVectors(Gr,Vr),n=[kl.x,kl.y,kl.z],bd(n,oa,la,ca,Bl)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pr=[new F,new F,new F,new F,new F,new F,new F,new F],Si=new F,Ol=new Wr,oa=new F,la=new F,ca=new F,Gr=new F,Vr=new F,gs=new F,po=new F,Bl=new F,kl=new F,_s=new F,Dy=[1,0,0,0,1,0,0,0,1];function bd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){_s.fromArray(t,s);let o=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),l=e.dot(_s),c=n.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new F,zl=new pe,Ny=0,Gi=class extends Hi{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ny++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=sg,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?vf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)zl.fromBufferAttribute(this,n),zl.applyMatrix3(e),this.setXY(n,zl.x,zl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix3(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix4(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyNormalMatrix(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.transformDirection(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):My(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):Sy(e,this.array)}};var To=class extends Gi{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Ro=class extends Gi{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var vn=class extends Gi{constructor(e,n,i){super(new Float32Array(e),n,i)}},Fy=new Wr,mo=new F,Ed=new F,Sa=class{constructor(e=new F,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Fy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let n=mo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(mo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(Ed)),this.expandByPoint(mo.copy(e.center).sub(Ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Uy=0,si=new Lt,wd=new Xi,ha=new F,Zn=new Wr,go=new Wr,Ui=new F,Gl=new F,Vl=new F,qi=class t extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=La(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_y(e)?Ro:To)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,n,i){return si.makeTranslation(e,n,i),this.applyMatrix4(si),this}scale(e,n,i){return si.makeScale(e,n,i),this.applyMatrix4(si),this}lookAt(e){return wd.lookAt(e),wd.updateMatrix(),this.applyMatrix4(wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vn(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gl.addVectors(this.boundingBox.min,Zn.min),Vl.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Gl),this.boundingBox.expandByPoint(Vl)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sa);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];go.setFromBufferAttribute(o),this.morphTargetsRelative?(Gl.addVectors(Zn.min,go.min),Vl.addVectors(Zn.max,go.max),Zn.expandByPoint(Gl),Zn.expandByPoint(Vl)):(Zn.expandByPoint(go.min),Zn.expandByPoint(go.max))}Zn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ui.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ui));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ui.fromBufferAttribute(o,c),l&&(ha.fromBufferAttribute(e,c),Ui.add(ha)),r=Math.max(r,i.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Gi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new F,l[I]=new F;let h=new F,u=new F,d=new F,f=new pe,p=new pe,v=new pe,g=new F,_=new F;function w(I,R,D){c[I]=c[R]=c[D]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(s,I),p.fromBufferAttribute(s,R),v.fromBufferAttribute(s,D),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(O),_.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(O),o[I].add(g),o[R].add(g),o[D].add(g),l[I].add(_),l[R].add(_),l[D].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,R=T.length;I<R;++I){let D=T[I],O=D.start,N=D.count;for(let B=O,V=Math.min(e.count,O+N);B<V;B+=3)w(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new F,A=new F,M=new F,m=new F;function S(I){M.fromBufferAttribute(r,I),m.copy(M);let R=o[I];E.copy(R),E.sub(M.multiplyScalar(M.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(m.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(m,E).normalize()),A.crossVectors(m,R);let O=A.dot(l[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,O)}for(let I=0,R=i.count;I<R;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Gi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ui.fromBufferAttribute(e,n),Ui.normalize(),e.setXYZ(n,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let _=0;_<h;_++)d[p++]=c[f++]}return new Gi(d,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ad=new F,Oy=new F,By=new it,bi=class{constructor(e=new F(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Ad.subVectors(i,n).cross(Oy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(Ad),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||By.getNormalMatrix(e),r=this.coplanarPoint(Ad).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ky=0,Ss=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=La(),this.name="",this.type="Material",this.blending=Ia,this.side=Zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qd,this.blendDst=$d,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Q0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cc,this.stencilZFail=cc,this.stencilZPass=cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Qe(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Qe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new St().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var mr=new F,Td=new F,Hl=new F,Wl=new F,Ec=class{constructor(e=new F,n=new F(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=mr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,n),mr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Td.copy(e).add(n).multiplyScalar(.5),Hl.copy(n).sub(e).normalize(),Wl.copy(this.origin).sub(Td);let s=e.distanceTo(n)*.5,a=-this.direction.dot(Hl),o=Wl.dot(this.direction),l=-Wl.dot(Hl),c=Wl.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Td).addScaledVector(Hl,d),f}intersectSphere(e,n){if(e.radius<0)return null;mr.subVectors(e.center,this.origin);let i=mr.dot(this.direction),r=mr.dot(mr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,n,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=n.x-a.x,v=n.y-a.y,g=n.z-a.z,_=i.x-a.x,w=i.y-a.y,T=i.z-a.z,E=Math.abs(l),A=Math.abs(c),M=Math.abs(h),m,S,I,R,D,O,N,B,V,Y,z,J;if(E>=A&&E>=M?(I=l,O=u,V=p,J=_,l>=0?(m=c,S=h,R=d,D=f,N=v,B=g,Y=w,z=T):(m=h,S=c,R=f,D=d,N=g,B=v,Y=T,z=w)):A>=M?(I=c,O=d,V=v,J=w,c>=0?(m=h,S=l,R=f,D=u,N=g,B=p,Y=T,z=_):(m=l,S=h,R=u,D=f,N=p,B=g,Y=_,z=T)):(I=h,O=f,V=g,J=T,h>=0?(m=l,S=c,R=u,D=d,N=p,B=v,Y=_,z=w):(m=c,S=l,R=d,D=u,N=v,B=p,Y=w,z=_)),I===0)return null;let W=m/I,Q=S/I,fe=1/I,we=R-W*O,tt=D-Q*O,$=N-W*V,ve=B-Q*V,Ce=Y-W*J,Ge=z-Q*J,xe=Ce*ve-Ge*$,ke=we*Ge-tt*Ce,ee=$*tt-ve*we;if(r){if(xe<0||ke<0||ee<0)return null}else if((xe<0||ke<0||ee<0)&&(xe>0||ke>0||ee>0))return null;let re=xe+ke+ee;if(re===0)return null;let Te=fe*(xe*O+ke*V+ee*J);return(re>0?Te<0:Te>0)?null:this.at(Te/re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ba=class extends Ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},l0=new Lt,vs=new Ec,Xl=new Sa,c0=new F,ql=new F,$l=new F,Yl=new F,h0=new F,u0=new F,d0=new F,Zl=new pe,jl=new pe,Kl=new pe,Rd=new Bt,Jl=new Bt,f0=new F,Ql=new F,yn=class extends Xi{constructor(e=new qi,n=new ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);let l=this.morphTargetInfluences;if(a&&l){Jl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Rd.fromBufferAttribute(a[c],n),o?Jl.addScaledVector(Rd,u):Jl.addScaledVector(Rd.sub(i),u))}i.add(Jl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(Xl.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Xl,c0)===null||vs.origin.distanceToSquared(c0)>(e.far-e.near)**2))&&(l0.copy(s).invert(),vs.copy(e.ray).applyMatrix4(l0),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,vs)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],_=a[g.materialIndex],w=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=w,A=T;E<A;E+=3){let M=o.getX(E),m=o.getX(E+1),S=o.getX(E+2);r=ec(this,_,e,i,c,h,u,M,m,S),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,_=v;g<_;g+=3){let w=o.getX(g),T=o.getX(g+1),E=o.getX(g+2);r=ec(this,a,e,i,c,h,u,w,T,E),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],_=a[g.materialIndex],w=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=w,A=T;E<A;E+=3){let M=E,m=E+1,S=E+2;r=ec(this,_,e,i,c,h,u,M,m,S),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,_=v;g<_;g+=3){let w=g,T=g+1,E=g+2;r=ec(this,a,e,i,c,h,u,w,T,E),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function zy(t,e,n,i,r,s,a,o){let l;if(e.side===Fn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Zr,o),l===null)return null;Ql.copy(o),Ql.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Ql);return c<n.near||c>n.far?null:{distance:c,point:Ql.clone(),object:t}}function ec(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,ql),t.getVertexAttribute("position",l,$l),t.getVertexAttribute("position",c,Yl);let h=zy(t,e,n,i,ql,$l,Yl,f0);if(h){let u=new F;Ao.getBarycoord(f0,ql,$l,Yl,u),r&&(t.getVertexAttribute("uv",o,Zl),t.getVertexAttribute("uv",l,jl),t.getVertexAttribute("uv",c,Kl),h.uv=new pe().addScaledVector(Zl,u.x).addScaledVector(jl,u.y).addScaledVector(Kl,u.z)),s&&(t.getVertexAttribute("uv1",o,Zl),t.getVertexAttribute("uv1",l,jl),t.getVertexAttribute("uv1",c,Kl),h.uv1=new pe().addScaledVector(Zl,u.x).addScaledVector(jl,u.y).addScaledVector(Kl,u.z)),a&&(t.getVertexAttribute("normal",o,h0),t.getVertexAttribute("normal",l,u0),t.getVertexAttribute("normal",c,d0),h.normal=new F().addScaledVector(h0,u.x).addScaledVector(u0,u.y).addScaledVector(d0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ao.getNormal(ql,$l,Yl,d.normal),h.face=d,h.barycoord=u}return h}var wc=class extends Rn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Xt,h=Xt,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=new Sa,Gy=new pe(.5,.5),tc=new F,bs=class{constructor(e=new bi,n=new bi,i=new bi,r=new bi,s=new bi,a=new bi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ai,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],v=s[9],g=s[10],_=s[11],w=s[12],T=s[13],E=s[14],A=s[15];if(r[0].setComponents(c-a,f-h,_-p,A-w).normalize(),r[1].setComponents(c+a,f+h,_+p,A+w).normalize(),r[2].setComponents(c+o,f+u,_+v,A+T).normalize(),r[3].setComponents(c-o,f-u,_-v,A-T).normalize(),i)r[4].setComponents(l,d,g,E).normalize(),r[5].setComponents(c-l,f-d,_-g,A-E).normalize();else if(r[4].setComponents(c-l,f-d,_-g,A-E).normalize(),n===ai)r[5].setComponents(c+l,f+d,_+g,A+E).normalize();else if(n===So)r[5].setComponents(l,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let n=Gy.distanceTo(e.center);return xs.radius=.7071067811865476+n,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},p0=new Lt,Ac=class t{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let s=n[r];p0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new bs),i[r].setFromProjectionMatrix(p0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new bs),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new t().copy(this)}};var Co=class extends Rn{constructor(e=[],n=xr,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Es=class extends Rn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _r=class extends Rn{constructor(e,n,i=Ei,r,s,a,o=Xt,l=Xt,c,h=Vi,u=1){if(h!==Vi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:u};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},Io=class extends _r{constructor(e,n=Ei,i=xr,r,s,a=Xt,o=Xt,l,c=Vi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Po=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xr=class t extends qi{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,n,e,a,s,0),p("z","y","x",1,-1,i,n,-e,a,s,1),p("x","z","y",1,1,e,i,n,r,a,2),p("x","z","y",1,-1,e,i,-n,r,a,3),p("x","y","z",1,-1,e,n,i,r,s,4),p("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vn(c,3)),this.setAttribute("normal",new vn(h,3)),this.setAttribute("uv",new vn(u,2));function p(v,g,_,w,T,E,A,M,m,S,I){let R=E/m,D=A/S,O=E/2,N=A/2,B=M/2,V=m+1,Y=S+1,z=0,J=0,W=new F;for(let Q=0;Q<Y;Q++){let fe=Q*D-N;for(let we=0;we<V;we++){let tt=we*R-O;W[v]=tt*w,W[g]=fe*T,W[_]=B,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[_]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(we/m),u.push(1-Q/S),z+=1}}for(let Q=0;Q<S;Q++)for(let fe=0;fe<m;fe++){let we=d+fe+V*Q,tt=d+fe+V*(Q+1),$=d+(fe+1)+V*(Q+1),ve=d+(fe+1)+V*Q;l.push(we,tt,ve),l.push(tt,$,ve),J+=6}o.addGroup(f,J,I),f+=J,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Lo=class t extends qi{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,v=[],g=i/2,_=0;w(),a===!1&&(e>0&&T(!0),n>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new vn(u,3)),this.setAttribute("normal",new vn(d,3)),this.setAttribute("uv",new vn(f,2));function w(){let E=new F,A=new F,M=0,m=(n-e)/i;for(let S=0;S<=s;S++){let I=[],R=S/s,D=R*(n-e)+e;for(let O=0;O<=r;O++){let N=O/r,B=N*l+o,V=Math.sin(B),Y=Math.cos(B);A.x=D*V,A.y=-R*i+g,A.z=D*Y,u.push(A.x,A.y,A.z),E.set(V,m,Y).normalize(),d.push(E.x,E.y,E.z),f.push(N,1-R),I.push(p++)}v.push(I)}for(let S=0;S<r;S++)for(let I=0;I<s;I++){let R=v[I][S],D=v[I+1][S],O=v[I+1][S+1],N=v[I][S+1];(e>0||I!==0)&&(h.push(R,D,N),M+=3),(n>0||I!==s-1)&&(h.push(D,O,N),M+=3)}c.addGroup(_,M,0),_+=M}function T(E){let A=p,M=new pe,m=new F,S=0,I=E===!0?e:n,R=E===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=r;O++){let B=O/r*l+o,V=Math.cos(B),Y=Math.sin(B);m.x=I*Y,m.y=g*R,m.z=I*V,u.push(m.x,m.y,m.z),d.push(0,R,0),M.x=V*.5+.5,M.y=Y*.5*R+.5,f.push(M.x,M.y),p++}for(let O=0;O<r;O++){let N=A+O,B=D+O;E===!0?h.push(B,B+1,N):h.push(B+1,B,N),S+=3}c.addGroup(_,S,E===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new pe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new F,r=[],s=[],a=[],o=new F,l=new Lt;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(dt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(dt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ea=class extends Jn{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new pe){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends Ea{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xf(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var m0=new F,g0=new F,Cd=new xf,Id=new xf,Pd=new xf,Rc=class extends Jn{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new F){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(g0.subVectors(r[0],r[1]).add(r[0]),c=g0);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(m0.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=m0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Cd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,g),Id.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,g),Pd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Cd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Id.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Pd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Cd.calc(l),Id.calc(l),Pd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _0(t,e,n,i,r){let s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function Vy(t,e){let n=1-t;return n*n*e}function Hy(t,e){return 2*(1-t)*t*e}function Wy(t,e){return t*t*e}function vo(t,e,n,i){return Vy(t,e)+Hy(t,n)+Wy(t,i)}function Xy(t,e){let n=1-t;return n*n*n*e}function qy(t,e){let n=1-t;return 3*n*n*t*e}function $y(t,e){return 3*(1-t)*t*t*e}function Yy(t,e){return t*t*t*e}function xo(t,e,n,i,r){return Xy(t,e)+qy(t,n)+$y(t,i)+Yy(t,r)}var Do=class extends Jn{constructor(e=new pe,n=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new pe){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(xo(e,r.x,s.x,a.x,o.x),xo(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends Jn{constructor(e=new F,n=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new F){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(xo(e,r.x,s.x,a.x,o.x),xo(e,r.y,s.y,a.y,o.y),xo(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Jn{constructor(e=new pe,n=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new pe){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new pe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends Jn{constructor(e=new F,n=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new F){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new F){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Jn{constructor(e=new pe,n=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new pe){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(vo(e,r.x,s.x,a.x),vo(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends Jn{constructor(e=new F,n=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new F){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(vo(e,r.x,s.x,a.x),vo(e,r.y,s.y,a.y),vo(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new pe){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(_0(o,l.x,c.x,h.x,u.x),_0(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new pe().fromArray(r))}return this}},Ud=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Rc,CubicBezierCurve:Do,CubicBezierCurve3:Cc,EllipseCurve:Ea,LineCurve:No,LineCurve3:Ic,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:Pc,SplineCurve:Uo}),Lc=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ud[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new Ud[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Oo=class extends Lc{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new No(this.currentPoint.clone(),new pe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new Fo(this.currentPoint.clone(),new pe(e,n),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new Do(this.currentPoint.clone(),new pe(e,n),new pe(i,r),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new Uo(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let c=new Ea(e,n,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wa=class extends Oo{constructor(e){super(e),this.uuid=La(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new Oo().fromJSON(r))}return this}};function Zy(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=ug(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=e2(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let h=o,u=l;for(let d=n;d<r;d+=n){let f=t[d],p=t[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Bo(s,a,n,o,l,c,0),a}function ug(t,e,n,i,r){let s;if(r===u2(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=v0(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=v0(a/i|0,t[a],t[a+1],s);return s&&Aa(s,s.next)&&(zo(s),s=s.next),s}function ws(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Aa(n,n.next)||Wt(n.prev,n,n.next)===0)){if(zo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Bo(t,e,n,i,r,s,a){if(!t)return;!a&&s&&s2(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?Ky(t,i,r,s):jy(t)){e.push(l.i,t.i,c.i),zo(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=Jy(ws(t),e),Bo(t,e,n,i,r,s,2)):a===2&&Qy(t,e,n,i,r,s):Bo(ws(t),e,n,i,r,s,1);break}}}function jy(t){let e=t.prev,n=t,i=t.next;if(Wt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&_o(r,o,s,l,a,c,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ky(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Wt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),v=Math.max(o,l,c),g=Math.max(h,u,d),_=Od(f,p,e,n,i),w=Od(v,g,e,n,i),T=t.prevZ,E=t.nextZ;for(;T&&T.z>=_&&E&&E.z<=w;){if(T.x>=f&&T.x<=v&&T.y>=p&&T.y<=g&&T!==r&&T!==a&&_o(o,h,l,u,c,d,T.x,T.y)&&Wt(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=f&&E.x<=v&&E.y>=p&&E.y<=g&&E!==r&&E!==a&&_o(o,h,l,u,c,d,E.x,E.y)&&Wt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=_;){if(T.x>=f&&T.x<=v&&T.y>=p&&T.y<=g&&T!==r&&T!==a&&_o(o,h,l,u,c,d,T.x,T.y)&&Wt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=w;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=g&&E!==r&&E!==a&&_o(o,h,l,u,c,d,E.x,E.y)&&Wt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Jy(t,e){let n=t;do{let i=n.prev,r=n.next.next;!Aa(i,r)&&fg(i,n,n.next,r)&&ko(i,r)&&ko(r,i)&&(e.push(i.i,n.i,r.i),zo(n),zo(n.next),n=t=r),n=n.next}while(n!==t);return ws(n)}function Qy(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l2(a,o)){let l=pg(a,o);a=ws(a,a.next),l=ws(l,l.next),Bo(a,e,n,i,r,s,0),Bo(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function e2(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=ug(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(o2(c))}r.sort(t2);for(let s=0;s<r.length;s++)n=n2(r[s],n);return n}function t2(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function n2(t,e){let n=i2(t,e);if(!n)return e;let i=pg(n,t);return ws(i,i.next),ws(n,n.next)}function i2(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(Aa(t,n))return n;do{if(Aa(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&dg(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let u=Math.abs(r-n.y)/(i-n.x);ko(n,t)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&r2(a,n)))&&(a=n,h=u)}n=n.next}while(n!==o);return a}function r2(t,e){return Wt(t.prev,t,e.prev)<0&&Wt(e.next,t,t.next)<0}function s2(t,e,n,i){let r=t;do r.z===0&&(r.z=Od(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,a2(r)}function a2(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function Od(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function o2(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function dg(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function _o(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&dg(t,e,n,i,r,s,a,o)}function l2(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!c2(t,e)&&(ko(t,e)&&ko(e,t)&&h2(t,e)&&(Wt(t.prev,t,e.prev)||Wt(t,e.prev,e))||Aa(t,e)&&Wt(t.prev,t,t.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Aa(t,e){return t.x===e.x&&t.y===e.y}function fg(t,e,n,i){let r=ic(Wt(t,e,n)),s=ic(Wt(t,e,i)),a=ic(Wt(n,i,t)),o=ic(Wt(n,i,e));return!!(r!==s&&a!==o||r===0&&nc(t,n,e)||s===0&&nc(t,i,e)||a===0&&nc(n,t,i)||o===0&&nc(n,e,i))}function nc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function ic(t){return t>0?1:t<0?-1:0}function c2(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&fg(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ko(t,e){return Wt(t.prev,t,t.next)<0?Wt(t,e,t.next)>=0&&Wt(t,t.prev,e)>=0:Wt(t,e,t.prev)<0||Wt(t,t.next,e)<0}function h2(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function pg(t,e){let n=Bd(t.i,t.x,t.y),i=Bd(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function v0(t,e,n,i){let r=Bd(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function zo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Bd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u2(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var kd=class{static triangulate(e,n,i=2){return Zy(e,n,i)}},ys=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];x0(e),y0(i,e);let a=e.length;n.forEach(x0);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,y0(i,n[l]);let o=kd.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function x0(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function y0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Go=class t extends qi{constructor(e=new wa([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new vn(r,3)),this.setAttribute("uv",new vn(s,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:f-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,_=n.extrudePath,w=n.UVGenerator!==void 0?n.UVGenerator:d2,T,E=!1,A,M,m,S;if(_){T=_.getSpacedPoints(h),E=!0,d=!1;let Z=_.isCatmullRomCurve3?_.closed:!1;A=_.computeFrenetFrames(h,Z),M=new F,m=new F,S=new F}d||(g=0,f=0,p=0,v=0);let I=o.extractPoints(c),R=I.shape,D=I.holes;!ys.isClockWise(R)&&(R=R.reverse());for(let Z=0,ae=D.length;Z<ae;Z++){let se=D[Z];ys.isClockWise(se)&&(D[Z]=se.reverse())}function N(Z){let se=10000000000000001e-36,be=Z[0];for(let he=1;he<=Z.length;he++){let $e=he%Z.length,Ue=Z[$e],st=Ue.x-be.x,ct=Ue.y-be.y,_t=st*st+ct*ct,P=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(be.x),Math.abs(be.y)),Vt=se*P*P;if(_t<=Vt){Z.splice($e,1),he--;continue}be=Ue}}N(R),D.forEach(N);let B=D.length,V=R;for(let Z=0;Z<B;Z++){let ae=D[Z];R=R.concat(ae)}function Y(Z,ae,se){return ae||Ze("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ae,se)}let z=R.length;function J(Z,ae,se){let be,he,$e,Ue=Z.x-ae.x,st=Z.y-ae.y,ct=se.x-Z.x,_t=se.y-Z.y,P=Ue*Ue+st*st,Vt=Ue*_t-st*ct;if(Math.abs(Vt)>Number.EPSILON){let je=Math.sqrt(P),Et=Math.sqrt(ct*ct+_t*_t),ue=ae.x-st/je,Rt=ae.y+Ue/je,We=se.x-_t/Et,Ke=se.y+ct/Et,b=((We-ue)*_t-(Ke-Rt)*ct)/(Ue*_t-st*ct);be=ue+Ue*b-Z.x,he=Rt+st*b-Z.y;let x=be*be+he*he;if(x<=2)return new pe(be,he);$e=Math.sqrt(x/2)}else{let je=!1;Ue>Number.EPSILON?ct>Number.EPSILON&&(je=!0):Ue<-Number.EPSILON?ct<-Number.EPSILON&&(je=!0):Math.sign(st)===Math.sign(_t)&&(je=!0),je?(be=-st,he=Ue,$e=Math.sqrt(P)):(be=Ue,he=st,$e=Math.sqrt(P/2))}return new pe(be/$e,he/$e)}let W=[];for(let Z=0,ae=V.length,se=ae-1,be=Z+1;Z<ae;Z++,se++,be++)se===ae&&(se=0),be===ae&&(be=0),W[Z]=J(V[Z],V[se],V[be]);let Q=[],fe,we=W.concat();for(let Z=0,ae=B;Z<ae;Z++){let se=D[Z];fe=[];for(let be=0,he=se.length,$e=he-1,Ue=be+1;be<he;be++,$e++,Ue++)$e===he&&($e=0),Ue===he&&(Ue=0),fe[be]=J(se[be],se[$e],se[Ue]);Q.push(fe),we=we.concat(fe)}let tt;if(g===0)tt=ys.triangulateShape(V,D);else{let Z=[],ae=[];for(let se=0;se<g;se++){let be=se/g,he=f*Math.cos(be*Math.PI/2),$e=p*Math.sin(be*Math.PI/2)+v;for(let Ue=0,st=V.length;Ue<st;Ue++){let ct=Y(V[Ue],W[Ue],$e);ke(ct.x,ct.y,-he),be===0&&Z.push(ct)}for(let Ue=0,st=B;Ue<st;Ue++){let ct=D[Ue];fe=Q[Ue];let _t=[];for(let P=0,Vt=ct.length;P<Vt;P++){let je=Y(ct[P],fe[P],$e);ke(je.x,je.y,-he),be===0&&_t.push(je)}be===0&&ae.push(_t)}}tt=ys.triangulateShape(Z,ae)}let $=tt.length,ve=p+v;for(let Z=0;Z<z;Z++){let ae=d?Y(R[Z],we[Z],ve):R[Z];E?(m.copy(A.normals[0]).multiplyScalar(ae.x),M.copy(A.binormals[0]).multiplyScalar(ae.y),S.copy(T[0]).add(m).add(M),ke(S.x,S.y,S.z)):ke(ae.x,ae.y,0)}for(let Z=1;Z<=h;Z++)for(let ae=0;ae<z;ae++){let se=d?Y(R[ae],we[ae],ve):R[ae];E?(m.copy(A.normals[Z]).multiplyScalar(se.x),M.copy(A.binormals[Z]).multiplyScalar(se.y),S.copy(T[Z]).add(m).add(M),ke(S.x,S.y,S.z)):ke(se.x,se.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){let ae=Z/g,se=f*Math.cos(ae*Math.PI/2),be=p*Math.sin(ae*Math.PI/2)+v;for(let he=0,$e=V.length;he<$e;he++){let Ue=Y(V[he],W[he],be);ke(Ue.x,Ue.y,u+se)}for(let he=0,$e=D.length;he<$e;he++){let Ue=D[he];fe=Q[he];for(let st=0,ct=Ue.length;st<ct;st++){let _t=Y(Ue[st],fe[st],be);E?ke(_t.x,_t.y+T[h-1].y,T[h-1].x+se):ke(_t.x,_t.y,u+se)}}}Ce(),Ge();function Ce(){let Z=r.length/3;if(d){let ae=0,se=z*ae;for(let be=0;be<$;be++){let he=tt[be];ee(he[2]+se,he[1]+se,he[0]+se)}ae=h+g*2,se=z*ae;for(let be=0;be<$;be++){let he=tt[be];ee(he[0]+se,he[1]+se,he[2]+se)}}else{for(let ae=0;ae<$;ae++){let se=tt[ae];ee(se[2],se[1],se[0])}for(let ae=0;ae<$;ae++){let se=tt[ae];ee(se[0]+z*h,se[1]+z*h,se[2]+z*h)}}i.addGroup(Z,r.length/3-Z,0)}function Ge(){let Z=r.length/3,ae=0;xe(V,ae),ae+=V.length;for(let se=0,be=D.length;se<be;se++){let he=D[se];xe(he,ae),ae+=he.length}i.addGroup(Z,r.length/3-Z,1)}function xe(Z,ae){let se=Z.length;for(;--se>=0;){let be=se,he=se-1;he<0&&(he=Z.length-1);for(let $e=0,Ue=h+g*2;$e<Ue;$e++){let st=z*$e,ct=z*($e+1),_t=ae+be+st,P=ae+he+st,Vt=ae+he+ct,je=ae+be+ct;re(_t,P,Vt,je)}}}function ke(Z,ae,se){l.push(Z),l.push(ae),l.push(se)}function ee(Z,ae,se){Te(Z),Te(ae),Te(se);let be=r.length/3,he=w.generateTopUV(i,r,be-3,be-2,be-1);Ie(he[0]),Ie(he[1]),Ie(he[2])}function re(Z,ae,se,be){Te(Z),Te(ae),Te(be),Te(ae),Te(se),Te(be);let he=r.length/3,$e=w.generateSideWallUV(i,r,he-6,he-3,he-2,he-1);Ie($e[0]),Ie($e[1]),Ie($e[3]),Ie($e[1]),Ie($e[2]),Ie($e[3])}function Te(Z){r.push(l[Z*3+0]),r.push(l[Z*3+1]),r.push(l[Z*3+2])}function Ie(Z){s.push(Z.x),s.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return f2(n,i,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ud[r.type]().fromJSON(r)),new t(i,e.options)}},d2={generateTopUV:function(t,e,n,i,r){let s=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new pe(s,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],f=e[r*3+1],p=e[r*3+2],v=e[s*3],g=e[s*3+1],_=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-u),new pe(d,1-p),new pe(v,1-_)]:[new pe(o,1-l),new pe(h,1-u),new pe(f,1-p),new pe(g,1-_)]}};function f2(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var vr=class t extends qi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=n/l,f=[],p=[],v=[],g=[];for(let _=0;_<h;_++){let w=_*d-a;for(let T=0;T<c;T++){let E=T*u-s;p.push(E,-w,0),v.push(0,0,1),g.push(T/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let w=0;w<o;w++){let T=w+c*_,E=w+c*(_+1),A=w+1+c*(_+1),M=w+1+c*_;f.push(T,E,M),f.push(E,A,M)}this.setIndex(f),this.setAttribute("position",new vn(p,3)),this.setAttribute("normal",new vn(v,3)),this.setAttribute("uv",new vn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};function Cs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(M0(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(M0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function In(t){let e={};for(let n=0;n<t.length;n++){let i=Cs(t[n]);for(let r in i)e[r]=i[r]}return e}function M0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function p2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function yf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var mg={clone:Cs,merge:In},m2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m2,this.fragmentShader=g2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=p2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(r.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dc=class extends Cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nc=class extends Ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fc=class extends Ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ua(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function rc(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var qr=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break n}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends qr{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nd:s=e,o=2*n-i;break;case Fd:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nd:a=e,l=2*i-n;break;case Fd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),v=p*p,g=v*p,_=-d*g+2*d*v-d*p,w=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*v+.5*p,E=f*g-f*v;for(let A=0;A!==o;++A)s[A]=_*a[h+A]+w*a[c+A]+T*a[l+A]+E*a[u+A];return s}},Oc=class extends qr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Bc=class extends qr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kc=class extends qr{interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-n)/(r-n),v=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*v+a[l+g]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],_=f*d+p*2,w=u[_],T=u[_+1],E=e*d+p*2,A=h[E],M=h[E+1],m=v2(i,n,w,A,r);s[p]=gg(m,v,T,M,g)}return s}};function gg(t,e,n,i,r){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*i+t*t*t*r}function _2(t,e,n,i,r){let s=1-t;return 3*s*s*(n-e)+6*s*t*(i-n)+3*t*t*(r-i)}function v2(t,e,n,i,r){let s=(t-e)/(r-e);for(let a=0;a<8;a++){let o=gg(s,e,n,i,r)-t;if(Math.abs(o)<1e-10)break;let l=_2(s,e,n,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Qn=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(n,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),rc(e.settings)&&(i.settings={inTangents:ua(e.settings.inTangents,Array),outTangents:ua(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new kc(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case yo:n=this.InterpolantFactoryMethodDiscrete;break;case xc:n=this.InterpolantFactoryMethodLinear;break;case lc:n=this.InterpolantFactoryMethodSmooth;break;case Ld:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return lc;case this.InterpolantFactoryMethodBezier:return Ld}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;rc(this.settings)&&(S0(this.settings.inTangents,e),S0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;rc(this.settings)&&(b0(this.settings.inTangents,e),b0(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&xy(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===lc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=n[u+p];if(v!==n[d+p]||v!==n[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,rc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function S0(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function b0(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=xc;var $r=class extends Qn{constructor(e,n,i){super(e,n,i)}};$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=yo;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Qn{constructor(e,n,i,r){super(e,n,i,r)}};zc.prototype.ValueTypeName="color";var Gc=class extends Qn{constructor(e,n,i,r){super(e,n,i,r)}};Gc.prototype.ValueTypeName="number";var Vc=class extends qr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Vo=class extends Qn{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends Qn{constructor(e,n,i){super(e,n,i)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=yo;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Qn{constructor(e,n,i,r){super(e,n,i,r)}};Hc.prototype.ValueTypeName="vector";var hc={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(E0(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!E0(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function E0(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wc=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_g=new Wc,Ta=class{constructor(e){this.manager=e!==void 0?e:_g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=new WeakMap,Xc=class extends Ta{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=hc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(a),s.manager.itemEnd(e)},0);else{let u=da.get(a);u===void 0&&(u=[],da.set(a,u)),u.push({onLoad:n,onError:r})}return a}let o=va("img");function l(){h(),n&&n(this);let u=da.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}da.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),hc.remove(`image:${e}`);let d=da.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}da.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hc.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ho=class extends Ta{constructor(e){super(e)}load(e,n,i,r){let s=new Rn,a=new Xc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}};var sc=new F,ac=new Tn,Oi=new F,Wo=class extends Xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,ac,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,ac,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(sc,ac,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,ac,Oi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Hr=new F,w0=new pe,A0=new pe,Nn=class extends Wo{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=yc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yc*2*Math.atan(Math.tan(ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,n){return this.getViewBounds(e,w0,A0),n.subVectors(A0,w0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(ad*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var qc=class extends Wo{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var fa=-90,pa=1,Ra=class extends Xi{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Nn(fa,pa,e,n);r.layers=this.layers,this.add(r);let s=new Nn(fa,pa,e,n);s.layers=this.layers,this.add(s);let a=new Nn(fa,pa,e,n);a.layers=this.layers,this.add(a);let o=new Nn(fa,pa,e,n);o.layers=this.layers,this.add(o);let l=new Nn(fa,pa,e,n);l.layers=this.layers,this.add(l);let c=new Nn(fa,pa,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===So)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},$c=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mf="\\[\\]\\.:\\/",x2=new RegExp("["+Mf+"]","g"),Sf="[^"+Mf+"]",y2="[^"+Mf.replace("\\.","")+"]",M2=/((?:WC+[\/:])*)/.source.replace("WC",Sf),S2=/(WCOD+)?/.source.replace("WCOD",y2),b2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sf),E2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sf),w2=new RegExp("^"+M2+S2+b2+E2+"$"),A2=["material","materials","bones","map"],oc=["__proto__","constructor","prototype"],zd=class{constructor(e,n,i){let r=i||Ot.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ot=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x2,"")}static parseTrackName(e){let n=w2.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);A2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(oc.includes(i)||oc.includes(n.objectIndex)||oc.includes(r)||oc.includes(s)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=zd;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gT=new Float32Array(1);var Gd=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}};function bf(t,e,n,i){let r=T2(i);switch(n){case cf:return t*e;case uf:return t*e/r.components*r.byteLength;case Jc:return t*e/r.components*r.byteLength;case Kr:return t*e*2/r.components*r.byteLength;case Qc:return t*e*2/r.components*r.byteLength;case hf:return t*e*3/r.components*r.byteLength;case Ai:return t*e*4/r.components*r.byteLength;case eh:return t*e*4/r.components*r.byteLength;case Yo:case Zo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case jo:case Ko:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case nh:case rh:return Math.max(t,16)*Math.max(e,8)/4;case th:case ih:return Math.max(t,8)*Math.max(e,8)/2;case sh:case ah:case lh:case ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case oh:case Jo:case hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case wh:case Ah:case Th:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Qo:case Ih:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function T2(t){switch(t){case ti:case sf:return{byteLength:1,components:1};case Pa:case af:case wi:return{byteLength:2,components:1};case jc:case Kc:return{byteLength:2,components:4};case Ei:case Zc:case oi:return{byteLength:4,components:1};case of:case lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kg(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function C2(t){let e=new WeakMap;function n(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=t.HALF_FLOAT;else if(h instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=t.SHORT;else if(h instanceof Uint32Array)p=t.UNSIGNED_INT;else if(h instanceof Int32Array)p=t.INT;else if(h instanceof Int8Array)p=t.BYTE;else if(h instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(r);let f=0;for(let p=1;p<d.length;p++){let v=d[f],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let g=d[p];t.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var I2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P2=`#ifdef USE_ALPHAHASH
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
#endif`,L2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,O2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B2=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,k2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H2=`#ifdef USE_IRIDESCENCE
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
#endif`,W2=`#ifdef USE_BUMPMAP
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
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Q2=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,e3=`vec3 transformedNormal = objectNormal;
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
#endif`,t3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s3="gl_FragColor = linearToOutputTexel( gl_FragColor );",a3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,l3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c3=`#ifdef USE_ENVMAP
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
#endif`,h3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,M3=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,S3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,T3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,R3=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,I3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,L3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k3=`#if defined( USE_POINTS_UV )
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
#endif`,z3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H3=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X3=`#ifdef USE_MORPHTARGETS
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
#endif`,q3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Y3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Z3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J3=`#ifdef USE_NORMALMAP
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
#endif`,Q3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,sM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,fM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,pM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,mM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gM=`#ifdef USE_SKINNING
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
#endif`,_M=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vM=`#ifdef USE_SKINNING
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
#endif`,xM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bM=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,EM=`#ifdef USE_TRANSMISSION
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
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,RM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,CM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IM=`uniform sampler2D t2D;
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FM=`#include <common>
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
}`,UM=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,OM=`#define DISTANCE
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
}`,BM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GM=`uniform float scale;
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
}`,VM=`uniform vec3 diffuse;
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
}`,HM=`#include <common>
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#define LAMBERT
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
}`,qM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,$M=`#define MATCAP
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
}`,YM=`#define MATCAP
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
}`,ZM=`#define NORMAL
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
}`,jM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,KM=`#define PHONG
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
}`,JM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,QM=`#define STANDARD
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
}`,eS=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,tS=`#define TOON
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
}`,nS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,iS=`uniform float size;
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
}`,rS=`uniform vec3 diffuse;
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
}`,sS=`#include <common>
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
}`,aS=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,oS=`uniform float rotation;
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
}`,lS=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:I2,alphahash_pars_fragment:P2,alphamap_fragment:L2,alphamap_pars_fragment:D2,alphatest_fragment:N2,alphatest_pars_fragment:F2,aomap_fragment:U2,aomap_pars_fragment:O2,batching_pars_vertex:B2,batching_vertex:k2,begin_vertex:z2,beginnormal_vertex:G2,bsdfs:V2,iridescence_fragment:H2,bumpmap_pars_fragment:W2,clipping_planes_fragment:X2,clipping_planes_pars_fragment:q2,clipping_planes_pars_vertex:$2,clipping_planes_vertex:Y2,color_fragment:Z2,color_pars_fragment:j2,color_pars_vertex:K2,color_vertex:J2,common:Q2,defaultnormal_vertex:e3,displacementmap_pars_vertex:t3,displacementmap_vertex:n3,emissivemap_fragment:i3,emissivemap_pars_fragment:r3,colorspace_fragment:s3,colorspace_pars_fragment:a3,envmap_fragment:o3,envmap_common_pars_fragment:l3,envmap_pars_fragment:c3,envmap_pars_vertex:h3,envmap_physical_pars_fragment:M3,envmap_vertex:u3,fog_vertex:d3,fog_pars_vertex:f3,fog_fragment:p3,fog_pars_fragment:m3,gradientmap_pars_fragment:g3,lightmap_pars_fragment:_3,lights_lambert_fragment:v3,lights_lambert_pars_fragment:x3,lights_pars_begin:y3,lights_toon_fragment:S3,lights_toon_pars_fragment:b3,lights_phong_fragment:E3,lights_phong_pars_fragment:w3,lights_physical_fragment:A3,lights_physical_pars_fragment:T3,lights_fragment_begin:R3,lights_fragment_maps:C3,lights_fragment_end:I3,lightprobes_pars_fragment:P3,logdepthbuf_fragment:L3,logdepthbuf_pars_fragment:D3,logdepthbuf_pars_vertex:N3,logdepthbuf_vertex:F3,map_fragment:U3,map_pars_fragment:O3,map_particle_fragment:B3,map_particle_pars_fragment:k3,metalnessmap_fragment:z3,metalnessmap_pars_fragment:G3,morphinstance_vertex:V3,morphcolor_vertex:H3,morphnormal_vertex:W3,morphtarget_pars_vertex:X3,morphtarget_vertex:q3,normal_fragment_begin:$3,normal_fragment_maps:Y3,normal_pars_fragment:Z3,normal_pars_vertex:j3,normal_vertex:K3,normalmap_pars_fragment:J3,clearcoat_normal_fragment_begin:Q3,clearcoat_normal_fragment_maps:eM,clearcoat_pars_fragment:tM,iridescence_pars_fragment:nM,opaque_fragment:iM,packing:rM,premultiplied_alpha_fragment:sM,project_vertex:aM,dithering_fragment:oM,dithering_pars_fragment:lM,roughnessmap_fragment:cM,roughnessmap_pars_fragment:hM,shadowmap_pars_fragment:uM,shadowmap_pars_vertex:dM,shadowmap_vertex:fM,shadowmask_pars_fragment:pM,skinbase_vertex:mM,skinning_pars_vertex:gM,skinning_vertex:_M,skinnormal_vertex:vM,specularmap_fragment:xM,specularmap_pars_fragment:yM,tonemapping_fragment:MM,tonemapping_pars_fragment:SM,transmission_fragment:bM,transmission_pars_fragment:EM,uv_pars_fragment:wM,uv_pars_vertex:AM,uv_vertex:TM,worldpos_vertex:RM,background_vert:CM,background_frag:IM,backgroundCube_vert:PM,backgroundCube_frag:LM,cube_vert:DM,cube_frag:NM,depth_vert:FM,depth_frag:UM,distance_vert:OM,distance_frag:BM,equirect_vert:kM,equirect_frag:zM,linedashed_vert:GM,linedashed_frag:VM,meshbasic_vert:HM,meshbasic_frag:WM,meshlambert_vert:XM,meshlambert_frag:qM,meshmatcap_vert:$M,meshmatcap_frag:YM,meshnormal_vert:ZM,meshnormal_frag:jM,meshphong_vert:KM,meshphong_frag:JM,meshphysical_vert:QM,meshphysical_frag:eS,meshtoon_vert:tS,meshtoon_frag:nS,points_vert:iS,points_frag:rS,shadow_vert:sS,shadow_frag:aS,sprite_vert:oS,sprite_frag:lS},nl=class extends Kn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Co(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xr(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:As});s.uniforms.tEquirect.value=n;let a=new yn(r,s),o=n.minFilter;return n.minFilter===yr&&(n.minFilter=xn),new Ra(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},Nh=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Ra(1,10,null),this._boxMesh=new yn(new Xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===xr||e.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fh(t,e,n){return new nl(t,{minFilter:yr,generateMipmaps:e,type:wi,colorSpace:Ms,depthBuffer:n})}function Na(t,e,n){return new Cn({name:t,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:n,side:Fn,blending:As,depthTest:!1,depthWrite:!1})}function vg(t){return Na(t+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xg(t){return Na(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cS=256,yg=256,hS=512,Af=class{constructor(e){this._cubeMapGenerator=new Nh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Ph(6/s),16),cS),o=Math.min(2*a,yg),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Fh(a,!1,!1),i.texture.minFilter=xn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,r=e.mapping===xr||e.mapping===jr?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(Ph(r),yg),hS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function uS(){return Na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ee={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ji={basic:{uniforms:In([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:In([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:In([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:In([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:In([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new St(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:In([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:In([Ee.points,Ee.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:In([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:In([Ee.common,Ee.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:In([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:In([Ee.sprite,Ee.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:In([Ee.common,Ee.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:In([Ee.lights,Ee.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ji.physical={uniforms:In([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Lh={r:0,b:0,g:0},dS=new Lt,zg=new it;zg.set(-1,0,0,0,1,0,0,0,1);function fS(t,e,n,i,r,s){let a=new St(0),o=r===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function v(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let m=M.mapping;(m===xr||m===jr||m===qo||m===$o)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));let S=A.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==S){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Af(t)),m.renderTarget=p.fromTexture(M,S,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function _(A){let M=!1,m=v(A);m===null?T(a,o):m&&m.isColor&&(T(m,1),M=!0);let S=t.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function w(A,M){let m=v(M);m&&m.isCubeTexture?(c===void 0&&(c=new yn(new Xr(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Cs(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dS.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zg),c.material.toneMapped=mt.getTransfer(m.colorSpace)!==Ct,(h!==m||u!==m.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=t.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new yn(new vr(2,2),new Cn({name:"BackgroundMaterial",uniforms:Cs(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=mt.getTransfer(m.colorSpace)!==Ct,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,M){A.getRGB(Lh,yf(t)),n.buffers.color.setClear(Lh.r,Lh.g,Lh.b,M,s)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:_,addToRenderList:w,dispose:E}}function pS(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(D,O,N,B,V){let Y=!1,z=u(D,B,N,O);s!==z&&(s=z,c(s.object)),Y=f(D,B,N,V),Y&&p(D,B,N,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,E(D,O,N,B),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function c(D){return t.bindVertexArray(D)}function h(D){return t.deleteVertexArray(D)}function u(D,O,N,B){let V=B.wireframe===!0,Y=i[O.id];Y===void 0&&(Y={},i[O.id]=Y);let z=D.isInstancedMesh===!0?D.id:0,J=Y[z];J===void 0&&(J={},Y[z]=J);let W=J[N.id];W===void 0&&(W={},J[N.id]=W);let Q=W[V];return Q===void 0&&(Q=d(l()),W[V]=Q),Q}function d(D){let O=[],N=[],B=[];for(let V=0;V<n;V++)O[V]=0,N[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:B,object:D,attributes:{},index:null}}function f(D,O,N,B){let V=s.attributes,Y=O.attributes,z=0,J=N.getAttributes();for(let W in J)if(J[W].location>=0){let fe=V[W],we=Y[W];if(we===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(we=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(we=D.instanceColor)),fe===void 0||fe.attribute!==we||we&&fe.data!==we.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function p(D,O,N,B){let V={},Y=O.attributes,z=0,J=N.getAttributes();for(let W in J)if(J[W].location>=0){let fe=Y[W];fe===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor));let we={};we.attribute=fe,fe&&fe.data&&(we.data=fe.data),V[W]=we,z++}s.attributes=V,s.attributesNum=z,s.index=B}function v(){let D=s.newAttributes;for(let O=0,N=D.length;O<N;O++)D[O]=0}function g(D){_(D,0)}function _(D,O){let N=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;N[D]=1,B[D]===0&&(t.enableVertexAttribArray(D),B[D]=1),V[D]!==O&&(t.vertexAttribDivisor(D,O),V[D]=O)}function w(){let D=s.newAttributes,O=s.enabledAttributes;for(let N=0,B=O.length;N<B;N++)O[N]!==D[N]&&(t.disableVertexAttribArray(N),O[N]=0)}function T(D,O,N,B,V,Y,z){z===!0?t.vertexAttribIPointer(D,O,N,V,Y):t.vertexAttribPointer(D,O,N,B,V,Y)}function E(D,O,N,B){v();let V=B.attributes,Y=N.getAttributes(),z=O.defaultAttributeValues;for(let J in Y){let W=Y[J];if(W.location>=0){let Q=V[J];if(Q===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let fe=Q.normalized,we=Q.itemSize,tt=e.get(Q);if(tt===void 0)continue;let $=tt.buffer,ve=tt.type,Ce=tt.bytesPerElement,Ge=ve===t.INT||ve===t.UNSIGNED_INT||Q.gpuType===Zc;if(Q.isInterleavedBufferAttribute){let xe=Q.data,ke=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,ee=Q.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)_(W.location+re,xe.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let re=0;re<W.locationSize;re++)g(W.location+re);t.bindBuffer(t.ARRAY_BUFFER,$);for(let re=0;re<W.locationSize;re++)T(W.location+re,we/W.locationSize,ve,fe,ke*Ce,(ee+we/W.locationSize*re)*Ce,Ge)}else{if(Q.isInstancedBufferAttribute){for(let xe=0;xe<W.locationSize;xe++)_(W.location+xe,Q.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xe=0;xe<W.locationSize;xe++)g(W.location+xe);t.bindBuffer(t.ARRAY_BUFFER,$);for(let xe=0;xe<W.locationSize;xe++)T(W.location+xe,we/W.locationSize,ve,fe,we*Ce,we/W.locationSize*xe*Ce,Ge)}}else if(z!==void 0){let fe=z[J];if(fe!==void 0)switch(fe.length){case 2:t.vertexAttrib2fv(W.location,fe);break;case 3:t.vertexAttrib3fv(W.location,fe);break;case 4:t.vertexAttrib4fv(W.location,fe);break;default:t.vertexAttrib1fv(W.location,fe)}}}}w()}function A(){I();for(let D in i){let O=i[D];for(let N in O){let B=O[N];for(let V in B){let Y=B[V];for(let z in Y)h(Y[z].object),delete Y[z];delete B[V]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let N in O){let B=O[N];for(let V in B){let Y=B[V];for(let z in Y)h(Y[z].object),delete Y[z];delete B[V]}}delete i[D.id]}function m(D){for(let O in i){let N=i[O];for(let B in N){let V=N[B];if(V[D.id]===void 0)continue;let Y=V[D.id];for(let z in Y)h(Y[z].object),delete Y[z];delete V[D.id]}}}function S(D){for(let O in i){let N=i[O],B=D.isInstancedMesh===!0?D.id:0,V=N[B];if(V!==void 0){for(let Y in V){let z=V[Y];for(let J in z)h(z[J].object),delete z[J];delete V[Y]}delete N[B],Object.keys(N).length===0&&delete i[O]}}}function I(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function mS(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function gS(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(m){return!(m!==Ai&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ti&&m!==oi&&!S&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),T=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:E,maxSamples:A,samples:M}}function _S(t){let e=this,n=null,i=0,r=!1,s=!1,a=new bi,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,_=t.get(u);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let w=s?0:i,T=w*4,E=_.clippingState||null;l.value=E,E=h(p,d,T,f);for(let A=0;A!==T;++A)E[A]=n[A];_.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let _=f+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<_)&&(g=new Float32Array(_));for(let T=0,E=f;T!==v;++T,E+=4)a.copy(u[T]).applyMatrix4(w,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Mg=256,vS=3,xS=20,Gg=256,Vg=16,yS=3,MS=new F,SS=new St,Uh=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=MS}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(SS));let g=new Ra(i,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Mg,Ph(e))}_fromTexture(e,n){e.mapping===xr||e.mapping===jr?this._setSize(e.image.length===0?Mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=Fh(e,!1,!1),i=Math.log2(e)-vS;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fh(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bS(),this._integrationMaterial=ES());let n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Vg);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-yS)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(Gg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=wS());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function bS(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ES(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wS(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function AS(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===qo||f===$o)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new nl(p.height);return v.fromEquirectangularTexture(t,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===qo||f===$o,v=f===xr||f===jr;if(p||v){let g=n.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Uh(t)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{let w=d.image;return p&&w&&w.height>0||v&&w&&l(w)?(i===null&&(i=new Uh(t)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===qo?d.mapping=xr:f===$o&&(d.mapping=jr),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function TS(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&ki("WebGLRenderer: "+i+" extension not supported."),r}}}function RS(t,e,n,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let v=s.get(p);v&&(e.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),n.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)e.update(v[g],t.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,_=0;if(g===void 0)return;let w=v!==null?v.count:g.count-1,T=g.count>=65535?Ro:To,E=new T(Math.ceil(w/3)*6,1),A=E.array;if(v!==null){let m=v.array;_=v.version;for(let S=0,I=0;S<w;S+=3){let R=m[S+0],D=m[S+1],O=m[S+2];A[I++]=R,A[I++]=D,A[I++]=D,A[I++]=O,A[I++]=O,A[I++]=R}}else{_=g.version;for(let m=0,S=0;m<w;m+=3){let I=m+0,R=m+1,D=m+2;A[S++]=I,A[S++]=R,A[S++]=R,A[S++]=D,A[S++]=D,A[S++]=I}}E.version=_;let M=s.get(p);M&&e.remove(M),s.set(p,E)}function d(p){let v=s.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in r){let v=r[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function CS(t,e,n){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,s,u*a),n.update(d,i,1)}function c(u,d,f){f!==0&&(t.drawElementsInstanced(i,d,s,u*a,f),n.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];n.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function IS(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function PS(t,e,n){let i=new WeakMap,r=new Bt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let E=o.attributes.position.count*T,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let M=new Float32Array(E*A*4*u),m=new bo(M,E,A,u);m.type=oi,m.needsUpdate=!0;let S=T*4;for(let R=0;R<u;R++){let D=g[R],O=_[R],N=w[R],B=E*A*4*R;for(let V=0;V<D.count;V++){let Y=V*S;f===!0&&(r.fromBufferAttribute(D,V),M[B+Y+0]=r.x,M[B+Y+1]=r.y,M[B+Y+2]=r.z,M[B+Y+3]=0),p===!0&&(r.fromBufferAttribute(O,V),M[B+Y+4]=r.x,M[B+Y+5]=r.y,M[B+Y+6]=r.z,M[B+Y+7]=0),v===!0&&(r.fromBufferAttribute(N,V),M[B+Y+8]=r.x,M[B+Y+9]=r.y,M[B+Y+10]=r.z,M[B+Y+11]=N.itemSize===4?r.w:1)}}d={count:u,texture:m,size:new pe(E,A)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function LS(t,e,n,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}var DS={[Zd]:"LINEAR_TONE_MAPPING",[jd]:"REINHARD_TONE_MAPPING",[Kd]:"CINEON_TONE_MAPPING",[Jd]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[tf]:"NEUTRAL_TONE_MAPPING",[Qd]:"CUSTOM_TONE_MAPPING"};function NS(t,e,n,i,r,s){let a=new Kn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qi;h.setAttribute("position",new vn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vn([0,2,0,0,2,0],2));let u=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new yn(h,u),f=new qc(-1,1,1,-1,0,1),p=null,v=null,g=!1,_,w=null,T=[],E=!1,A=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let S=0;S<T.length;S++){let I=T[S];I.setSize&&I.setSize(M,m)}},this.setEffects=function(M){T=M,E=T.length>0&&T[0].isRenderPass===!0;let m=a.width,S=a.height;T.length>0&&o===null&&(o=new Kn(m,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(m,S,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new _r(m,S),s===!0&&(c.format=Yi,c.type=Rs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){let D=T[R];D.setSize&&D.setSize(m,S),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===$i&&T.length===0)return!1;if(w=m,m!==null){let S=m.width,I=m.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return E===!1&&M.setRenderTarget(a),_=M.toneMapping,M.toneMapping=$i,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=_,g=!0;let m=performance.now(),S=(m-A)/1e3;A=m;let I=a,R=o;for(let D=0;D<T.length;D++){let O=T[D];O.enabled!==!1&&(O.render(M,R,I,S),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},mt.getTransfer(p)===Ct&&(u.defines.SRGB_TRANSFER="");let D=DS[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(w),M.render(d,f),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Hg=new Rn,Wg=new _r(1,1),Xg=new Io(1),qg=new bo,$g=new bc,Yg=new Co,Sg=[],bg=[],Eg=new Float32Array(16),wg=new Float32Array(9),Ag=new Float32Array(4);function Fa(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=Sg[r];if(s===void 0&&(s=new Float32Array(r),Sg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function cn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function hn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Bh(t,e){let n=bg[e];n===void 0&&(n=new Int32Array(e),bg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function FS(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function US(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(cn(n,e))return;t.uniform2fv(this.addr,e),hn(n,e)}}function OS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(cn(n,e))return;t.uniform3fv(this.addr,e),hn(n,e)}}function BS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(cn(n,e))return;t.uniform4fv(this.addr,e),hn(n,e)}}function kS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(cn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),hn(n,e)}else{if(cn(n,i))return;Ag.set(i),t.uniformMatrix2fv(this.addr,!1,Ag),hn(n,i)}}function zS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(cn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),hn(n,e)}else{if(cn(n,i))return;wg.set(i),t.uniformMatrix3fv(this.addr,!1,wg),hn(n,i)}}function GS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(cn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),hn(n,e)}else{if(cn(n,i))return;Eg.set(i),t.uniformMatrix4fv(this.addr,!1,Eg),hn(n,i)}}function VS(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function HS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(cn(n,e))return;t.uniform2iv(this.addr,e),hn(n,e)}}function WS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(cn(n,e))return;t.uniform3iv(this.addr,e),hn(n,e)}}function XS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(cn(n,e))return;t.uniform4iv(this.addr,e),hn(n,e)}}function qS(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function $S(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(cn(n,e))return;t.uniform2uiv(this.addr,e),hn(n,e)}}function YS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(cn(n,e))return;t.uniform3uiv(this.addr,e),hn(n,e)}}function ZS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(cn(n,e))return;t.uniform4uiv(this.addr,e),hn(n,e)}}function kh(t){return t.version===0&&(t.compareFunction=mf,t.needsUpdate=!0),t}function jS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=kh(Wg):s=Hg,n.setTexture2D(e||s,r)}function KS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||$g,r)}function JS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=kh(Xg):s=Yg,n.setTextureCube(e||s,r)}function QS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||qg,r)}function eb(t){switch(t){case 5126:return FS;case 35664:return US;case 35665:return OS;case 35666:return BS;case 35674:return kS;case 35675:return zS;case 35676:return GS;case 5124:case 35670:return VS;case 35667:case 35671:return HS;case 35668:case 35672:return WS;case 35669:case 35673:return XS;case 5125:return qS;case 36294:return $S;case 36295:return YS;case 36296:return ZS;case 35678:case 36198:case 36298:case 36306:case 35682:return jS;case 35679:case 36299:case 36307:return KS;case 35680:case 36300:case 36308:case 36293:return JS;case 36289:case 36303:case 36311:case 36292:return QS}}function tb(t,e){t.uniform1fv(this.addr,e)}function nb(t,e){let n=Fa(e,this.size,2);t.uniform2fv(this.addr,n)}function ib(t,e){let n=Fa(e,this.size,3);t.uniform3fv(this.addr,n)}function rb(t,e){let n=Fa(e,this.size,4);t.uniform4fv(this.addr,n)}function sb(t,e){let n=Fa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ab(t,e){let n=Fa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ob(t,e){let n=Fa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function lb(t,e){t.uniform1iv(this.addr,e)}function cb(t,e){t.uniform2iv(this.addr,e)}function hb(t,e){t.uniform3iv(this.addr,e)}function ub(t,e){t.uniform4iv(this.addr,e)}function db(t,e){t.uniform1uiv(this.addr,e)}function fb(t,e){t.uniform2uiv(this.addr,e)}function pb(t,e){t.uniform3uiv(this.addr,e)}function mb(t,e){t.uniform4uiv(this.addr,e)}function gb(t,e,n){let i=this.cache,r=e.length,s=Bh(n,r);cn(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=kh(Wg):a=Hg;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function _b(t,e,n){let i=this.cache,r=e.length,s=Bh(n,r);cn(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||$g,s[a])}function vb(t,e,n){let i=this.cache,r=e.length,s=Bh(n,r);cn(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=kh(Xg):a=Yg;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function xb(t,e,n){let i=this.cache,r=e.length,s=Bh(n,r);cn(i,s)||(t.uniform1iv(this.addr,s),hn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||qg,s[a])}function yb(t){switch(t){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return rb;case 35674:return sb;case 35675:return ab;case 35676:return ob;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return hb;case 35669:case 35673:return ub;case 5125:return db;case 36294:return fb;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return xb}}var Tf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=eb(n.type)}},Rf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=yb(n.type)}},Cf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},Ef=/(\w+)(\])?(\[|\.)?/g;function Tg(t,e){t.seq.push(e),t.map[e.id]=e}function Mb(t,e,n){let i=t.name,r=i.length;for(Ef.lastIndex=0;;){let s=Ef.exec(i),a=Ef.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Tg(n,c===void 0?new Tf(o,t,e):new Rf(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new Cf(o),Tg(n,u)),n=u}}}var Da=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);Mb(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function Rg(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Sb=37297,bb=0;function Eb(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Cg=new it;function wb(t){mt._getMatrix(Cg,mt.workingColorSpace,t);let e=`mat3( ${Cg.elements.map(n=>n.toFixed(4))} )`;switch(mt.getTransfer(t)){case Mo:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ig(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+Eb(t.getShaderSource(e),o)}else return s}function Ab(t,e){let n=wb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tb={[Zd]:"Linear",[jd]:"Reinhard",[Kd]:"Cineon",[Jd]:"ACESFilmic",[ef]:"AgX",[tf]:"Neutral",[Qd]:"Custom"};function Rb(t,e){let n=Tb[e];return n===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Dh=new F;function Cb(){mt.getLuminanceCoefficients(Dh);let t=Dh.x.toFixed(4),e=Dh.y.toFixed(4),n=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function Pb(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Lb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function tl(t){return t!==""}function Pg(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(t){return t.replace(Db,Nb)}function Nb(t,e){let n=lt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return If(n)}var Fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dg(t){return t.replace(Fb,Ub)}function Ub(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ng(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ob={[Xo]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function Bb(t){return Ob[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kb={[jr]:"ENVMAP_MODE_REFRACTION"};function zb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":kb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gb={[Yd]:"ENVMAP_BLENDING_MULTIPLY",[Y0]:"ENVMAP_BLENDING_MIX",[Z0]:"ENVMAP_BLENDING_ADD"};function Vb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Gb[t.combine]||"ENVMAP_BLENDING_NONE"}function Hb(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=Bb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zb(n),u=Vb(n),d=Ib(n),f=Pb(s),p=r.createProgram(),v,g,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(tl).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(tl).join(`
`),g.length>0&&(g+=`
`)):(v=[Ng(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),g=[Ng(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$i?"#define TONE_MAPPING":"",n.toneMapping!==$i?lt.tonemapping_pars_fragment:"",n.toneMapping!==$i?Rb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Ab("linearToOutputTexel",n.outputColorSpace),Cb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(tl).join(`
`)),a=If(a),a=Pg(a,n),a=Lg(a,n),o=If(o),o=Pg(o,n),o=Lg(o,n),a=Dg(a),o=Dg(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=_+v+a,T=_+g+o,E=Rg(r,r.VERTEX_SHADER,w),A=Rg(r,r.FRAGMENT_SHADER,T);r.attachShader(p,E),r.attachShader(p,A),n.index0AttributeName!==void 0?r.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function M(R){if(t.debug.checkShaderErrors){let D=r.getProgramInfoLog(p)||"",O=r.getShaderInfoLog(E)||"",N=r.getShaderInfoLog(A)||"",B=D.trim(),V=O.trim(),Y=N.trim(),z=!0,J=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,p,E,A);else{let W=Ig(r,E,"vertex"),Q=Ig(r,A,"fragment");Ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+W+`
`+Q)}else B!==""?Qe("WebGLProgram: Program Info Log:",B):(V===""||Y==="")&&(J=!1);J&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:V,prefix:v},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(E),r.deleteShader(A),m=new Da(r,p),S=Lb(r,p)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(p,Sb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=A,this}var Wb=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Lf(e),n.set(e,i)),i}},Lf=class{constructor(e){this.id=Wb++,this.code=e,this.usedTimes=0}};function Xb(t){return t===Kr||t===Jo||t===Qo}function qb(t,e,n,i,r,s){let a=new Eo,o=new Pf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,S,I,R,D,O){let N=R.fog,B=D.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||V,Y),J=d[m.type],W=i.precision;m.precision!==null&&(W=i.getMaxPrecision(m.precision),W!==m.precision&&Qe("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=Q!==void 0?Q.length:0,we=0;B.morphAttributes.position!==void 0&&(we=1),B.morphAttributes.normal!==void 0&&(we=2),B.morphAttributes.color!==void 0&&(we=3);let tt,$,ve,Ce;if(J){let Se=ji[J];tt=Se.vertexShader,$=Se.fragmentShader}else{tt=m.vertexShader,$=m.fragmentShader;let Se=o.getVertexShaderStage(m),ot=o.getFragmentShaderStage(m);o.update(m,Se,ot),ve=Se.id,Ce=ot.id}let Ge=t.getRenderTarget(),xe=t.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,ee=D.isBatchedMesh===!0,re=!!m.map,Te=!!m.matcap,Ie=!!z,Z=Ie&&z.isPMREMTexture===!0,ae=!!m.aoMap,se=!!m.lightMap,be=!!m.bumpMap&&m.wireframe===!1,he=!!m.normalMap,$e=!!m.displacementMap,Ue=!!m.emissiveMap,st=!!m.metalnessMap,ct=!!m.roughnessMap,_t=m.anisotropy>0,P=m.clearcoat>0,Vt=m.diffuseRoughness>0,je=m.dispersion>0,Et=m.retroreflectivity>0,ue=m.iridescence>0,Rt=m.sheen>0,We=m.transmission>0,Ke=_t&&!!m.anisotropyMap,b=P&&!!m.clearcoatMap,x=P&&!!m.clearcoatNormalMap,U=P&&!!m.clearcoatRoughnessMap,te=Vt&&!!m.diffuseRoughnessMap,K=ue&&!!m.iridescenceMap,oe=ue&&!!m.iridescenceThicknessMap,le=Rt&&!!m.sheenColorMap,X=Rt&&!!m.sheenRoughnessMap,j=!!m.specularMap,me=!!m.specularColorMap,Pe=!!m.specularIntensityMap,C=We&&!!m.transmissionMap,q=We&&!!m.thicknessMap,ne=!!m.gradientMap,ce=!!m.alphaMap,ye=m.alphaTest>0,Me=!!m.alphaHash,Je=!!m.extensions,ie=$i;m.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(ie=t.toneMapping);let at=Z?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Be={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:tt,fragmentShader:$,defines:m.defines,customVertexShaderID:ve,customFragmentShaderID:Ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:ee,batchingColor:ee&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,outputColorSpace:Ge===null?t.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:re,matcap:Te,envMap:Ie,envMapMode:Ie&&z.mapping,envMapPMREM:Z,envMapMaxLod:Z?at.length-1:null,envMapSize:Z?at[0].width:null,aoMap:ae,lightMap:se,bumpMap:be,normalMap:he,displacementMap:$e,emissiveMap:Ue,normalMapObjectSpace:he&&m.normalMapType===J0,normalMapTangentSpace:he&&m.normalMapType===df,packedNormalMap:he&&m.normalMapType===df&&Xb(m.normalMap.format),metalnessMap:st,roughnessMap:ct,anisotropy:_t,anisotropyMap:Ke,clearcoat:P,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:Vt,diffuseRoughnessMap:te,dispersion:je,retroreflection:Et,iridescence:ue,iridescenceMap:K,iridescenceThicknessMap:oe,sheen:Rt,sheenColorMap:le,sheenRoughnessMap:X,specularMap:j,specularColorMap:me,specularIntensityMap:Pe,transmission:We,transmissionMap:C,thicknessMap:q,gradientMap:ne,opaque:m.transparent===!1&&m.blending===Ia&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:ye,alphaHash:Me,combine:m.combine,mapUv:re&&f(m.map.channel),aoMapUv:ae&&f(m.aoMap.channel),lightMapUv:se&&f(m.lightMap.channel),bumpMapUv:be&&f(m.bumpMap.channel),normalMapUv:he&&f(m.normalMap.channel),displacementMapUv:$e&&f(m.displacementMap.channel),emissiveMapUv:Ue&&f(m.emissiveMap.channel),metalnessMapUv:st&&f(m.metalnessMap.channel),roughnessMapUv:ct&&f(m.roughnessMap.channel),anisotropyMapUv:Ke&&f(m.anisotropyMap.channel),clearcoatMapUv:b&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(m.sheenRoughnessMap.channel),specularMapUv:j&&f(m.specularMap.channel),specularColorMapUv:me&&f(m.specularColorMap.channel),specularIntensityMapUv:Pe&&f(m.specularIntensityMap.channel),transmissionMapUv:C&&f(m.transmissionMap.channel),thicknessMapUv:q&&f(m.thicknessMap.channel),alphaMapUv:ce&&f(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(he||_t),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(re||ce),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&he===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:we,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:ie,decodeVideoTexture:re&&m.map.isVideoTexture===!0&&mt.getTransfer(m.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ue&&m.emissiveMap.isVideoTexture===!0&&mt.getTransfer(m.emissiveMap.colorSpace)===Ct,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ei,flipSided:m.side===Fn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Je&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&m.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function v(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)S.push(I),S.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(g(S,m),_(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function _(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function w(m){let S=d[m.type],I;if(S){let R=ji[S];I=mg.clone(R.uniforms)}else I=m.uniforms;return I}function T(m,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Hb(t,S,m,r),c.push(I),h.set(S,I)),I}function E(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:w,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:M}}function $b(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Yb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Fg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ug(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,g,_){let w=t[e];return w===void 0?(w={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:_},t[e]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=p,w.materialVariant=a(d),w.groupOrder=v,w.renderOrder=d.renderOrder,w.z=g,w.group=_),e++,w}function l(d,f,p,v,g,_,w){w.reversedDepth===!0&&(g=-g);let T=o(d,f,p,v,g,_);p.transmission>0?i.push(T):p.transparent===!0?r.push(T):n.push(T)}function c(d,f,p,v,g,_){let w=o(d,f,p,v,g,_);p.transmission>0?i.unshift(w):p.transparent===!0?r.unshift(w):n.unshift(w)}function h(d,f){n.length>1&&n.sort(d||Yb),i.length>1&&i.sort(f||Fg),r.length>1&&r.sort(f||Fg)}function u(){for(let d=e,f=t.length;d<f;d++){let p=t[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function Zb(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new Ug,t.set(i,[a])):r>=s.length?(a=new Ug,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function jb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new F,color:new St};break;case"SpotLight":n={position:new F,direction:new F,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new St,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new St,groundColor:new St};break;case"RectAreaLight":n={color:new St,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function Kb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Jb=0;function Qb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function eE(t){let e=new jb,n=Kb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new Lt,a=new Lt;function o(c){let h=0,u=0,d=0,f=0,p=0,v=0,g=0,_=0,w=0,T=0,E=0,A=0,M=0,m=0,S=0,I=0;c.sort(Qb);for(let D=0,O=c.length;D<O;D++){let N=c[D],B=N.color,V=N.intensity,Y=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Kr?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*V,u+=B.g*V,d+=B.b*V;else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,Q=n.get(N);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=z;let fe=W.getViewportCount();for(let we=0;we<fe;we++)i.sunShadowMatrix[v+we]=W.getMatrix(we),i.sunShadowCascade[v+we]=W._cascadeData[we];v+=fe,p++}i.sun[f]=J,f++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,Q=n.get(N);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=N.shadow.matrix,A++}i.directional[g]=J,g++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(B).multiplyScalar(V),J.distance=Y,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,i.spot[w]=J;let W=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,W.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[w]=W.matrix,N.castShadow){let Q=n.get(N);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[w]=Q,i.spotShadowMap[w]=z,m++}w++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(B).multiplyScalar(V),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=J,T++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let W=N.shadow,Q=n.get(N);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[_]=Q,i.pointShadowMap[_]=z,i.pointShadowMatrix[_]=N.shadow.matrix,M++}i.point[_]=J,_++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(V),J.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[E]=J,E++}}T>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==_||R.spotLength!==w||R.rectAreaLength!==T||R.hemiLength!==E||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=g,i.spot.length=w,i.rectArea.length=T,i.point.length=_,i.hemi.length=E,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=g,R.pointLength=_,R.spotLength=w,R.rectAreaLength=T,R.hemiLength=E,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=S,i.version=Jb++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,g=0,_=h.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){let E=c[w];if(E.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(_),u++}else if(E.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(_),d++}else if(E.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(_),p++}else if(E.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(_),a.identity(),s.copy(E.matrixWorld),s.premultiply(_),a.extractRotation(s),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(_),f++}else if(E.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:i}}function Og(t){let e=new eE(t),n=[],i=[],r=[];function s(u){h.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tE(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Og(t),e.set(r,[o])):s>=a.length?(o=new Og(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var nE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rE=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],sE=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Bg=new Lt,el=new F,wf=new F;function aE(t,e,n){let i=new bs,r=new pe,s=new pe,a=new Bt,o=new Nc,l=new Fc,c={},h=n.maxTextureSize,u={[Zr]:Fn,[Fn]:Zr,[ei]:ei},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:nE,fragmentShader:iE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new qi;p.setAttribute("position",new Gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new yn(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let _=this.type;this.render=function(M,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===C0&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xo);let I=t.getRenderTarget(),R=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),O=t.state;O.setBlending(As),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=_!==this.type;N&&m.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=M.length;B<V;B++){let Y=M[B],z=Y.shadow;if(z===void 0){Qe("WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let J=z.getFrameExtents();r.multiply(J),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/J.x),r.x=s.x*J.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/J.y),r.y=s.y*J.y,z.mapSize.y=s.y));let W=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ca){if(Y.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Kn(r.x,r.y,{format:Kr,type:wi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),z.map.texture.name=Y.name+".shadowMap",z.map.depthTexture=new _r(r.x,r.y,oi),z.map.depthTexture.name=Y.name+".shadowMapDepth",z.map.depthTexture.format=Vi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt}else Y.isPointLight?(z.map=new nl(r.x),z.map.depthTexture=new Io(r.x,Ei)):(z.map=new Kn(r.x,r.y),z.map.depthTexture=new _r(r.x,r.y,Ei)),z.map.depthTexture.name=Y.name+".shadowMap",z.map.depthTexture.format=Vi,this.type===Xo?(z.map.depthTexture.compareFunction=W?pf:ff,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Y.isPointLight!==!0&&z.updateMatrices(Y,S);let fe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let we=0;we<Q;we++){let tt=z.getCamera(we);if(Y.isPointLight){let $=z.camera,ve=z.matrix,Ce=Y.distance||$.far;Ce!==$.far&&($.far=Ce,$.updateProjectionMatrix()),el.setFromMatrixPosition(Y.matrixWorld),$.position.copy(el),wf.copy($.position),wf.add(rE[we]),$.up.copy(sE[we]),$.lookAt(wf),$.updateMatrixWorld(),ve.makeTranslation(-el.x,-el.y,-el.z),Bg.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bg,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,we),t.clear();else{we===0&&(t.setRenderTarget(z.map),t.clear());let $=z.getViewport(we);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),O.viewport(a)}i=z.getFrustum(we),E(m,S,tt,Y,fe,this.type)}z.isPointLightShadow!==!0&&this.type===Ca&&w(z,S),z.needsUpdate=!1}_=this.type,g.needsUpdate=!1,t.setRenderTarget(I,R,D)};function w(M,m){let S=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Kn(r.x,r.y,{format:Kr,type:wi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(m,null,S,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(m,null,S,f,v,null)}function T(M,m,S,I){let R=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=R.uuid,N=m.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let V=B[N];V===void 0&&(V=R.clone(),B[N]=V,m.addEventListener("dispose",A)),R=V}if(R.visible=m.visible,R.wireframe=m.wireframe,I===Ca?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:u[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=t.properties.get(R);O.light=S}return R}function E(M,m,S,I,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ca)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let B=e.update(M),V=M.material;if(Array.isArray(V)){let Y=B.groups;for(let z=0,J=Y.length;z<J;z++){let W=Y[z],Q=V[W.materialIndex];if(Q&&Q.visible){let fe=T(M,Q,I,D);M.onBeforeShadow(t,M,m,S,B,fe,W),t.renderBufferDirect(S,null,B,fe,M,W),M.onAfterShadow(t,M,m,S,B,fe,W)}}}else if(V.visible){let Y=T(M,V,I,D);M.onBeforeShadow(t,M,m,S,B,Y,null),t.renderBufferDirect(S,null,B,Y,M,null),M.onAfterShadow(t,M,m,S,B,Y,null)}}let N=M.children;for(let B=0,V=N.length;B<V;B++)E(N[B],m,S,I,R,D)}function A(M){M.target.removeEventListener("dispose",A);for(let S in c){let I=c[S],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function oE(t,e){function n(){let C=!1,q=new Bt,ne=null,ce=new Bt(0,0,0,0);return{setMask:function(ye){ne!==ye&&!C&&(t.colorMask(ye,ye,ye,ye),ne=ye)},setLocked:function(ye){C=ye},setClear:function(ye,Me,Je,ie,at){at===!0&&(ye*=ie,Me*=ie,Je*=ie),q.set(ye,Me,Je,ie),ce.equals(q)===!1&&(t.clearColor(ye,Me,Je,ie),ce.copy(q))},reset:function(){C=!1,ne=null,ce.set(-1,0,0,0)}}}function i(){let C=!1,q=!1,ne=null,ce=null,ye=null;return{setReversed:function(Me){if(q!==Me){let Je=e.get("EXT_clip_control");Me?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),q=Me;let ie=ye;ye=null,this.setClear(ie)}},getReversed:function(){return q},setTest:function(Me){Me?xe(t.DEPTH_TEST):ke(t.DEPTH_TEST)},setMask:function(Me){ne!==Me&&!C&&(t.depthMask(Me),ne=Me)},setFunc:function(Me){if(q&&(Me=cg[Me]),ce!==Me){switch(Me){case uc:t.depthFunc(t.NEVER);break;case dc:t.depthFunc(t.ALWAYS);break;case fc:t.depthFunc(t.LESS);break;case ga:t.depthFunc(t.LEQUAL);break;case pc:t.depthFunc(t.EQUAL);break;case mc:t.depthFunc(t.GEQUAL);break;case gc:t.depthFunc(t.GREATER);break;case _c:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ce=Me}},setLocked:function(Me){C=Me},setClear:function(Me){ye!==Me&&(ye=Me,q&&(Me=1-Me),t.clearDepth(Me))},reset:function(){C=!1,ne=null,ce=null,ye=null,q=!1}}}function r(){let C=!1,q=null,ne=null,ce=null,ye=null,Me=null,Je=null,ie=null,at=null;return{setTest:function(Be){C||(Be?xe(t.STENCIL_TEST):ke(t.STENCIL_TEST))},setMask:function(Be){q!==Be&&!C&&(t.stencilMask(Be),q=Be)},setFunc:function(Be,Se,ot){(ne!==Be||ce!==Se||ye!==ot)&&(t.stencilFunc(Be,Se,ot),ne=Be,ce=Se,ye=ot)},setOp:function(Be,Se,ot){(Me!==Be||Je!==Se||ie!==ot)&&(t.stencilOp(Be,Se,ot),Me=Be,Je=Se,ie=ot)},setLocked:function(Be){C=Be},setClear:function(Be){at!==Be&&(t.clearStencil(Be),at=Be)},reset:function(){C=!1,q=null,ne=null,ce=null,ye=null,Me=null,Je=null,ie=null,at=null}}}let s=new n,a=new i,o=new r,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,g=!1,_=null,w=null,T=null,E=null,A=null,M=null,m=null,S=new St(0,0,0),I=0,R=!1,D=null,O=null,N=null,B=null,V=null,Y=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=J>=2);let Q=null,fe={},we=t.getParameter(t.SCISSOR_BOX),tt=t.getParameter(t.VIEWPORT),$=new Bt().fromArray(we),ve=new Bt().fromArray(tt);function Ce(C,q,ne,ce){let ye=new Uint8Array(4),Me=t.createTexture();t.bindTexture(C,Me),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Je=0;Je<ne;Je++)C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY?t.texImage3D(q,0,t.RGBA,1,1,ce,0,t.RGBA,t.UNSIGNED_BYTE,ye):t.texImage2D(q+Je,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ye);return Me}let Ge={};Ge[t.TEXTURE_2D]=Ce(t.TEXTURE_2D,t.TEXTURE_2D,1),Ge[t.TEXTURE_CUBE_MAP]=Ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[t.TEXTURE_2D_ARRAY]=Ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ge[t.TEXTURE_3D]=Ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(t.DEPTH_TEST),a.setFunc(ga),he(!1),$e(Vd),xe(t.CULL_FACE),se(As);function xe(C){h[C]!==!0&&(t.enable(C),h[C]=!0)}function ke(C){h[C]!==!1&&(t.disable(C),h[C]=!1)}function ee(C,q){return C===t.FRAMEBUFFER?d[t.DRAW_FRAMEBUFFER]===q&&d[t.READ_FRAMEBUFFER]===q?!1:(t.bindFramebuffer(t.FRAMEBUFFER,q),d[t.DRAW_FRAMEBUFFER]=q,d[t.READ_FRAMEBUFFER]=q,!0):d[C]===q?!1:(t.bindFramebuffer(C,q),d[C]=q,!0)}function re(C){return C===t.FRAMEBUFFER&&(C=t.DRAW_FRAMEBUFFER),d[C]||null}function Te(C,q){let ne=p,ce=!1;if(C){ne=f.get(q),ne===void 0&&(ne=[],f.set(q,ne));let ye=C.textures;if(ne.length!==ye.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let Me=0,Je=ye.length;Me<Je;Me++)ne[Me]=t.COLOR_ATTACHMENT0+Me;ne.length=ye.length,ce=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,ce=!0);ce&&t.drawBuffers(ne)}function Ie(C){return v!==C?(t.useProgram(C),v=C,!0):!1}let Z={[Ts]:t.FUNC_ADD,[P0]:t.FUNC_SUBTRACT,[L0]:t.FUNC_REVERSE_SUBTRACT};Z[D0]=t.MIN,Z[N0]=t.MAX;let ae={[F0]:t.ZERO,[U0]:t.ONE,[O0]:t.SRC_COLOR,[qd]:t.SRC_ALPHA,[H0]:t.SRC_ALPHA_SATURATE,[G0]:t.DST_COLOR,[k0]:t.DST_ALPHA,[B0]:t.ONE_MINUS_SRC_COLOR,[$d]:t.ONE_MINUS_SRC_ALPHA,[V0]:t.ONE_MINUS_DST_COLOR,[z0]:t.ONE_MINUS_DST_ALPHA,[W0]:t.CONSTANT_COLOR,[X0]:t.ONE_MINUS_CONSTANT_COLOR,[q0]:t.CONSTANT_ALPHA,[$0]:t.ONE_MINUS_CONSTANT_ALPHA};function se(C,q,ne,ce,ye,Me,Je,ie,at,Be){if(C===As){g===!0&&(ke(t.BLEND),g=!1);return}if(g===!1&&(xe(t.BLEND),g=!0),C!==I0){if(C!==_||Be!==R){if((w!==Ts||A!==Ts)&&(t.blendEquation(t.FUNC_ADD),w=Ts,A=Ts),Be)switch(C){case Ia:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hd:t.blendFunc(t.ONE,t.ONE);break;case Wd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Xd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ze("WebGLState: Invalid blending: ",C);break}else switch(C){case Ia:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hd:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Wd:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xd:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",C);break}T=null,E=null,M=null,m=null,S.set(0,0,0),I=0,_=C,R=Be}return}ye=ye||q,Me=Me||ne,Je=Je||ce,(q!==w||ye!==A)&&(t.blendEquationSeparate(Z[q],Z[ye]),w=q,A=ye),(ne!==T||ce!==E||Me!==M||Je!==m)&&(t.blendFuncSeparate(ae[ne],ae[ce],ae[Me],ae[Je]),T=ne,E=ce,M=Me,m=Je),(ie.equals(S)===!1||at!==I)&&(t.blendColor(ie.r,ie.g,ie.b,at),S.copy(ie),I=at),_=C,R=!1}function be(C,q){C.side===ei?ke(t.CULL_FACE):xe(t.CULL_FACE);let ne=C.side===Fn;q&&(ne=!ne),he(ne),C.blending===Ia&&C.transparent===!1?se(As):se(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let ce=C.stencilWrite;o.setTest(ce),ce&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),st(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xe(t.SAMPLE_ALPHA_TO_COVERAGE):ke(t.SAMPLE_ALPHA_TO_COVERAGE)}function he(C){D!==C&&(C?t.frontFace(t.CW):t.frontFace(t.CCW),D=C)}function $e(C){C!==T0?(xe(t.CULL_FACE),C!==O&&(C===Vd?t.cullFace(t.BACK):C===R0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ke(t.CULL_FACE),O=C}function Ue(C){C!==N&&(z&&t.lineWidth(C),N=C)}function st(C,q,ne){C?(xe(t.POLYGON_OFFSET_FILL),(B!==q||V!==ne)&&(B=q,V=ne,a.getReversed()&&(q=-q,ne=-ne),t.polygonOffset(q,ne))):ke(t.POLYGON_OFFSET_FILL)}function ct(C){C?xe(t.SCISSOR_TEST):ke(t.SCISSOR_TEST)}function _t(C){C===void 0&&(C=t.TEXTURE0+Y-1),Q!==C&&(t.activeTexture(C),Q=C)}function P(C,q,ne){ne===void 0&&(Q===null?ne=t.TEXTURE0+Y-1:ne=Q);let ce=fe[ne];ce===void 0&&(ce={type:void 0,texture:void 0},fe[ne]=ce),(ce.type!==C||ce.texture!==q)&&(Q!==ne&&(t.activeTexture(ne),Q=ne),t.bindTexture(C,q||Ge[C]),ce.type=C,ce.texture=q)}function Vt(){let C=fe[Q];C!==void 0&&C.type!==void 0&&(t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function je(){try{t.compressedTexImage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function Et(){try{t.compressedTexImage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function ue(){try{t.texSubImage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function Rt(){try{t.texSubImage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function We(){try{t.compressedTexSubImage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function Ke(){try{t.compressedTexSubImage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function b(){try{t.texStorage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function x(){try{t.texStorage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function U(){try{t.texImage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function te(){try{t.texImage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function K(C){return u[C]!==void 0?u[C]:t.getParameter(C)}function oe(C,q){u[C]!==q&&(t.pixelStorei(C,q),u[C]=q)}function le(C){$.equals(C)===!1&&(t.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function X(C){ve.equals(C)===!1&&(t.viewport(C.x,C.y,C.z,C.w),ve.copy(C))}function j(C,q){let ne=c.get(q);ne===void 0&&(ne=new WeakMap,c.set(q,ne));let ce=ne.get(C);ce===void 0&&(ce=t.getUniformBlockIndex(q,C.name),t.uniformBlockBinding(q,ce,ce),ne.set(C,ce))}function me(C,q,ne){let ye=c.get(q).get(C);l[ye]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,ye,ne),l[ye]=ne)}function Pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,fe={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,_=null,w=null,T=null,E=null,A=null,M=null,m=null,S=new St(0,0,0),I=0,R=!1,D=null,O=null,N=null,B=null,V=null,$.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:ke,bindFramebuffer:ee,getBoundFramebuffer:re,drawBuffers:Te,useProgram:Ie,setBlending:se,setMaterial:be,setFlipSided:he,setCullFace:$e,setLineWidth:Ue,setPolygonOffset:st,setScissorTest:ct,activeTexture:_t,bindTexture:P,unbindTexture:Vt,compressedTexImage2D:je,compressedTexImage3D:Et,texImage2D:U,texImage3D:te,pixelStorei:oe,getParameter:K,updateUBOMapping:j,uniformBlockBinding:me,texStorage2D:b,texStorage3D:x,texSubImage2D:ue,texSubImage3D:Rt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ke,scissor:le,viewport:X,reset:Pe}}function lE(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(b=>p.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,x){return g?new OffscreenCanvas(b,x):va("canvas")}function w(b,x,U){let te=1,K=Ke(b);if((K.width>U||K.height>U)&&(te=U/Math.max(K.width,K.height)),te<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let oe=Math.floor(te*K.width),le=Math.floor(te*K.height);d===void 0&&(d=_(oe,le));let X=x?_(oe,le):d;return X.width=oe,X.height=le,X.getContext("2d").drawImage(b,0,0,oe,le),Qe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+oe+"x"+le+")."),X}else return"data"in b&&Qe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function T(b){return b.type===oi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function E(b){t.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?t.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(b,x,U,te,K,oe=!1){if(b!==null){if(t[b]!==void 0)return t[b];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let le;te&&(le=e.get("EXT_texture_norm16"),le||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=x;if(x===t.RED&&(U===t.FLOAT&&(X=t.R32F),U===t.HALF_FLOAT&&(X=t.R16F),U===t.UNSIGNED_BYTE&&(X=t.R8),U===t.UNSIGNED_SHORT&&le&&(X=le.R16_EXT),U===t.SHORT&&le&&(X=le.R16_SNORM_EXT)),x===t.RED_INTEGER&&(U===t.UNSIGNED_BYTE&&(X=t.R8UI),U===t.UNSIGNED_SHORT&&(X=t.R16UI),U===t.UNSIGNED_INT&&(X=t.R32UI),U===t.BYTE&&(X=t.R8I),U===t.SHORT&&(X=t.R16I),U===t.INT&&(X=t.R32I)),x===t.RG&&(U===t.FLOAT&&(X=t.RG32F),U===t.HALF_FLOAT&&(X=t.RG16F),U===t.UNSIGNED_BYTE&&(X=t.RG8),U===t.UNSIGNED_SHORT&&le&&(X=le.RG16_EXT),U===t.SHORT&&le&&(X=le.RG16_SNORM_EXT)),x===t.RG_INTEGER&&(U===t.UNSIGNED_BYTE&&(X=t.RG8UI),U===t.UNSIGNED_SHORT&&(X=t.RG16UI),U===t.UNSIGNED_INT&&(X=t.RG32UI),U===t.BYTE&&(X=t.RG8I),U===t.SHORT&&(X=t.RG16I),U===t.INT&&(X=t.RG32I)),x===t.RGB_INTEGER&&(U===t.UNSIGNED_BYTE&&(X=t.RGB8UI),U===t.UNSIGNED_SHORT&&(X=t.RGB16UI),U===t.UNSIGNED_INT&&(X=t.RGB32UI),U===t.BYTE&&(X=t.RGB8I),U===t.SHORT&&(X=t.RGB16I),U===t.INT&&(X=t.RGB32I)),x===t.RGBA_INTEGER&&(U===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),U===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),U===t.UNSIGNED_INT&&(X=t.RGBA32UI),U===t.BYTE&&(X=t.RGBA8I),U===t.SHORT&&(X=t.RGBA16I),U===t.INT&&(X=t.RGBA32I)),x===t.RGB&&(U===t.UNSIGNED_SHORT&&le&&(X=le.RGB16_EXT),U===t.SHORT&&le&&(X=le.RGB16_SNORM_EXT),U===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),U===t.UNSIGNED_INT_10F_11F_11F_REV&&(X=t.R11F_G11F_B10F)),x===t.RGBA){let j=oe?Mo:mt.getTransfer(K);U===t.FLOAT&&(X=t.RGBA32F),U===t.HALF_FLOAT&&(X=t.RGBA16F),U===t.UNSIGNED_BYTE&&(X=j===Ct?t.SRGB8_ALPHA8:t.RGBA8),U===t.UNSIGNED_SHORT&&le&&(X=le.RGBA16_EXT),U===t.SHORT&&le&&(X=le.RGBA16_SNORM_EXT),U===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),U===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function m(b,x){let U;return b?x===null||x===Ei||x===Rs?U=t.DEPTH24_STENCIL8:x===oi?U=t.DEPTH32F_STENCIL8:x===Pa&&(U=t.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ei||x===Rs?U=t.DEPTH_COMPONENT24:x===oi?U=t.DEPTH_COMPONENT32F:x===Pa&&(U=t.DEPTH_COMPONENT16),U}function S(b,x){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==Xt&&b.minFilter!==xn?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function I(b){let x=new WeakRef(b);i.get(b).__ref=x,p.add(x),v.register(b,x,x)}function R(b){let x=i.get(b).__ref;x!==void 0&&(p.delete(x),v.unregister(x))}function D(b){N(b.target)}function O(b){B(b.target)}function N(b){b.removeEventListener("dispose",D),R(b),Y(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function B(b){b.removeEventListener("dispose",O),R(b),J(b)}function V(){for(let b of p){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):N(x))}p.clear(),u.clear()}function Y(b){let x=i.get(b);if(x.__webglInit===void 0)return;let U=b.source,te=f.get(U);if(te){let K=te[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(b),Object.keys(te).length===0&&f.delete(U)}i.remove(b)}function z(b){let x=i.get(b);t.deleteTexture(x.__webglTexture);let U=b.source,te=f.get(U);delete te[x.__cacheKey],a.memory.textures--}function J(b){let x=i.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&N(U),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let oe=0;oe<x.__webglFramebuffer[K].length;oe++)t.deleteFramebuffer(x.__webglFramebuffer[K][oe]);else t.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&t.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)t.deleteFramebuffer(x.__webglFramebuffer[K]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&t.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&t.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&t.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let te=b.textures;for(let K=0,oe=te.length;K<oe;K++){let le=i.get(te[K]);le.__webglTexture&&(t.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(te[K])}i.remove(b)}let W=0;function Q(){W=0}function fe(){return W}function we(b){W=b}function tt(){let b=W;return b>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,b}function $(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function ve(b,x){let U=i.get(b);if(b.isVideoTexture&&Rt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let te=b.image;if(te===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{se(U,b,x);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,U.__webglTexture,t.TEXTURE0+x)}function Ce(b,x){let U=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){se(U,b,x);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,U.__webglTexture,t.TEXTURE0+x)}function Ge(b,x){let U=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){se(U,b,x);return}n.bindTexture(t.TEXTURE_3D,U.__webglTexture,t.TEXTURE0+x)}function xe(b,x){let U=i.get(b);if(b.version>0&&U.__version!==b.version){be(U,b,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+x)}let ke={[vc]:t.REPEAT,[Bi]:t.CLAMP_TO_EDGE,[_a]:t.MIRRORED_REPEAT},ee={[Xt]:t.NEAREST,[Yc]:t.NEAREST_MIPMAP_NEAREST,[rf]:t.NEAREST_MIPMAP_LINEAR,[xn]:t.LINEAR,[j0]:t.LINEAR_MIPMAP_NEAREST,[yr]:t.LINEAR_MIPMAP_LINEAR},re={[eg]:t.NEVER,[mf]:t.ALWAYS,[tg]:t.LESS,[ff]:t.LEQUAL,[ng]:t.EQUAL,[pf]:t.GEQUAL,[ig]:t.GREATER,[rg]:t.NOTEQUAL};function Te(b,x){let U=x.magFilter,te=x.minFilter;if(x.type===oi&&x.format!==Vi&&x.format!==Yi&&e.has("OES_texture_float_linear")===!1&&((U!==Xt||te!==Xt&&te!==Yc)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Xt,te=te!==Xt&&te!==xn&&x.mipmaps.length>0?Yc:Xt),t.texParameteri(b,t.TEXTURE_WRAP_S,ke[x.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,ke[x.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,ke[x.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,ee[U]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,ee[te]),x.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,re[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Xt||x.minFilter!==rf&&x.minFilter!==yr||x.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(b,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ie(b,x){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",D),I(x));let te=x.source,K=f.get(te);K===void 0&&(K={},f.set(te,K));let oe=$(x);if(oe!==b.__cacheKey){K[oe]===void 0&&(K[oe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,U=!0),K[oe].usedTimes++;let le=K[b.__cacheKey];le!==void 0&&(K[b.__cacheKey].usedTimes--,le.usedTimes===0&&z(x)),b.__cacheKey=oe,b.__webglTexture=K[oe].texture}return U}function Z(b,x,U){return Math.floor(Math.floor(b/U)/x)}function ae(b,x,U,te){let oe=b.updateRanges;if(oe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,U,te,x.data);else{oe.sort((Pe,C)=>Pe.start-C.start);let le=0;for(let Pe=1;Pe<oe.length;Pe++){let C=oe[le],q=oe[Pe],ne=C.start+C.count,ce=Z(q.start,x.width,4),ye=Z(C.start,x.width,4);q.start<=ne+1&&ce===ye&&Z(q.start+q.count-1,x.width,4)===ce?C.count=Math.max(C.count,q.start+q.count-C.start):(++le,oe[le]=q)}oe.length=le+1;let X=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),me=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let Pe=0,C=oe.length;Pe<C;Pe++){let q=oe[Pe],ne=Math.floor(q.start/4),ce=Math.ceil(q.count/4),ye=ne%x.width,Me=Math.floor(ne/x.width),Je=ce,ie=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(t.UNPACK_SKIP_ROWS,Me),n.texSubImage2D(t.TEXTURE_2D,0,ye,Me,Je,ie,U,te,x.data)}b.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,X),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,me)}}function se(b,x,U){let te=t.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=t.TEXTURE_3D);let K=Ie(b,x),oe=x.source;n.bindTexture(te,b.__webglTexture,t.TEXTURE0+U);let le=i.get(oe);if(oe.version!==le.__version||K===!0){if(n.activeTexture(t.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ie=mt.getPrimaries(mt.workingColorSpace),at=x.colorSpace===Mr?null:mt.getPrimaries(x.colorSpace),Be=x.colorSpace===Mr||ie===at?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment);let j=w(x.image,!1,r.maxTextureSize);j=We(x,j);let me=s.convert(x.format,x.colorSpace),Pe=s.convert(x.type),C=M(x.internalFormat,me,Pe,x.normalized,x.colorSpace,x.isVideoTexture);Te(te,x);let q,ne=x.mipmaps,ce=x.isVideoTexture!==!0,ye=le.__version===void 0||K===!0,Me=oe.dataReady,Je=S(x,j);if(x.isDepthTexture)C=m(x.format===Yi,x.type),ye&&(ce?n.texStorage2D(t.TEXTURE_2D,1,C,j.width,j.height):n.texImage2D(t.TEXTURE_2D,0,C,j.width,j.height,0,me,Pe,null));else if(x.isDataTexture)if(ne.length>0){ce&&ye&&n.texStorage2D(t.TEXTURE_2D,Je,C,ne[0].width,ne[0].height);for(let ie=0,at=ne.length;ie<at;ie++)q=ne[ie],ce?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,q.width,q.height,me,Pe,q.data):n.texImage2D(t.TEXTURE_2D,ie,C,q.width,q.height,0,me,Pe,q.data);x.generateMipmaps=!1}else ce?(ye&&n.texStorage2D(t.TEXTURE_2D,Je,C,j.width,j.height),Me&&ae(x,j,me,Pe)):n.texImage2D(t.TEXTURE_2D,0,C,j.width,j.height,0,me,Pe,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ce&&ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Je,C,ne[0].width,ne[0].height,j.depth);for(let ie=0,at=ne.length;ie<at;ie++)if(q=ne[ie],x.format!==Ai)if(me!==null)if(ce){if(Me)if(x.layerUpdates.size>0){let Be=bf(q.width,q.height,x.format,x.type);for(let Se of x.layerUpdates){let ot=q.data.subarray(Se*Be/q.data.BYTES_PER_ELEMENT,(Se+1)*Be/q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,Se,q.width,q.height,1,me,ot)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,j.depth,me,q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ie,C,q.width,q.height,j.depth,0,q.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,j.depth,me,Pe,q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ie,C,q.width,q.height,j.depth,0,me,Pe,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ce&&ye&&n.texStorage2D(t.TEXTURE_2D,Je,C,ne[0].width,ne[0].height);for(let ie=0,at=ne.length;ie<at;ie++)q=ne[ie],x.format!==Ai?me!==null?ce?Me&&n.compressedTexSubImage2D(t.TEXTURE_2D,ie,0,0,q.width,q.height,me,q.data):n.compressedTexImage2D(t.TEXTURE_2D,ie,C,q.width,q.height,0,q.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,q.width,q.height,me,Pe,q.data):n.texImage2D(t.TEXTURE_2D,ie,C,q.width,q.height,0,me,Pe,q.data)}else if(x.isDataArrayTexture)if(ce){if(ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Je,C,j.width,j.height,j.depth),Me)if(x.layerUpdates.size>0){let ie=bf(j.width,j.height,x.format,x.type);for(let at of x.layerUpdates){let Be=j.data.subarray(at*ie/j.data.BYTES_PER_ELEMENT,(at+1)*ie/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,at,j.width,j.height,1,me,Pe,Be)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,me,Pe,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,me,Pe,j.data);else if(x.isData3DTexture)ce?(ye&&n.texStorage3D(t.TEXTURE_3D,Je,C,j.width,j.height,j.depth),Me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,me,Pe,j.data)):n.texImage3D(t.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,me,Pe,j.data);else if(x.isFramebufferTexture){if(ye)if(ce)n.texStorage2D(t.TEXTURE_2D,Je,C,j.width,j.height);else{let ie=j.width,at=j.height;for(let Be=0;Be<Je;Be++)n.texImage2D(t.TEXTURE_2D,Be,C,ie,at,0,me,Pe,null),ie>>=1,at>>=1}}else if(x.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ie=t.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ie){ie.appendChild(j),u.add(x),ie.onpaint=ot=>{let tn=ot.changedElements;for(let _i of u)tn.includes(_i.image)&&(_i.needsUpdate=!0)},ie.requestPaint();return}let at;try{at=ie.getElementImageDefaultSize(j)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ie.requestPaint();return}let Be=Math.ceil(at.width),Se=Math.ceil(at.height);if(Be===0||Se===0)return;(ye||b.__width!==Be||b.__height!==Se)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Be,Se,0,t.RGBA,t.UNSIGNED_BYTE,null),b.__width=Be,b.__height=Se),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:Be,height:Se}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ce&&ye){let ie=Ke(ne[0]);n.texStorage2D(t.TEXTURE_2D,Je,C,ie.width,ie.height)}for(let ie=0,at=ne.length;ie<at;ie++)q=ne[ie],ce?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,me,Pe,q):n.texImage2D(t.TEXTURE_2D,ie,C,me,Pe,q);x.generateMipmaps=!1}else if(ce){if(ye){let ie=Ke(j);n.texStorage2D(t.TEXTURE_2D,Je,C,ie.width,ie.height)}Me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me,Pe,j)}else n.texImage2D(t.TEXTURE_2D,0,C,me,Pe,j);T(x)&&x.mipmapsAutoUpdate===!0&&E(te),le.__version=oe.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function be(b,x,U){if(x.image.length!==6)return;let te=Ie(b,x),K=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,b.__webglTexture,t.TEXTURE0+U);let oe=i.get(K);if(K.version!==oe.__version||te===!0){n.activeTexture(t.TEXTURE0+U);let le=mt.getPrimaries(mt.workingColorSpace),X=x.colorSpace===Mr?null:mt.getPrimaries(x.colorSpace),j=x.colorSpace===Mr||le===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let me=x.isCompressedTexture||x.image[0].isCompressedTexture,Pe=x.image[0]&&x.image[0].isDataTexture,C=[];for(let Se=0;Se<6;Se++)!me&&!Pe?C[Se]=w(x.image[Se],!0,r.maxCubemapSize):C[Se]=Pe?x.image[Se].image:x.image[Se],C[Se]=We(x,C[Se]);let q=C[0],ne=s.convert(x.format,x.colorSpace),ce=s.convert(x.type),ye=M(x.internalFormat,ne,ce,x.normalized,x.colorSpace),Me=x.isVideoTexture!==!0,Je=oe.__version===void 0||te===!0,ie=K.dataReady,at=S(x,q);Te(t.TEXTURE_CUBE_MAP,x);let Be;if(x.isDepthTexture){if(ye=m(x.format===Yi,x.type),Je)if(Me)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ye,q.width,q.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,q.width,q.height,0,ne,ce,null)}else if(me){Me&&Je&&n.texStorage2D(t.TEXTURE_CUBE_MAP,at,ye,q.width,q.height);for(let Se=0;Se<6;Se++){Be=C[Se].mipmaps;for(let ot=0;ot<Be.length;ot++){let tn=Be[ot];x.format!==Ai?ne!==null?Me?ie&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,0,0,tn.width,tn.height,ne,tn.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,ye,tn.width,tn.height,0,tn.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,0,0,tn.width,tn.height,ne,ce,tn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,ye,tn.width,tn.height,0,ne,ce,tn.data)}}}else{if(Be=x.mipmaps,Me&&Je){Be.length>0&&at++;let Se=Ke(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,at,ye,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Pe){Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,C[Se].width,C[Se].height,ne,ce,C[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,C[Se].width,C[Se].height,0,ne,ce,C[Se].data);for(let ot=0;ot<Be.length;ot++){let _i=Be[ot].image[Se].image;Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,0,0,_i.width,_i.height,ne,ce,_i.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,ye,_i.width,_i.height,0,ne,ce,_i.data)}}else{Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne,ce,C[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,ne,ce,C[Se]);for(let ot=0;ot<Be.length;ot++){let tn=Be[ot];Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,0,0,ne,ce,tn.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,ye,ne,ce,tn.image[Se])}}}T(x)&&x.mipmapsAutoUpdate===!0&&E(t.TEXTURE_CUBE_MAP),oe.__version=K.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function he(b,x,U,te,K,oe){let le=s.convert(U.format,U.colorSpace),X=s.convert(U.type),j=M(U.internalFormat,le,X,U.normalized,U.colorSpace),me=i.get(x),Pe=i.get(U);if(Pe.__renderTarget=x,!me.__hasExternalTextures){let C=Math.max(1,x.width>>oe),q=Math.max(1,x.height>>oe);K===t.TEXTURE_3D||K===t.TEXTURE_2D_ARRAY?n.texImage3D(K,oe,j,C,q,x.depth,0,le,X,null):n.texImage2D(K,oe,j,C,q,0,le,X,null)}n.bindFramebuffer(t.FRAMEBUFFER,b),ue(x)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,K,Pe.__webglTexture,0,Et(x)):(K===t.TEXTURE_2D||K>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,K,Pe.__webglTexture,oe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function $e(b,x,U){if(t.bindRenderbuffer(t.RENDERBUFFER,b),x.depthBuffer){let te=x.depthTexture,K=te&&te.isDepthTexture?te.type:null,oe=m(x.stencilBuffer,K),le=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ue(x)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Et(x),oe,x.width,x.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,Et(x),oe,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,oe,x.width,x.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,b)}else{let te=x.textures;for(let K=0;K<te.length;K++){let oe=te[K],le=s.convert(oe.format,oe.colorSpace),X=s.convert(oe.type),j=M(oe.internalFormat,le,X,oe.normalized,oe.colorSpace);ue(x)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Et(x),j,x.width,x.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,Et(x),j,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,j,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ue(b,x,U){let te=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(x.depthTexture);K.__renderTarget=x;let oe=te?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||oe.width!==x.width||oe.height!==x.height)&&(oe.width=x.width,oe.height=x.height,x.depthTexture.needsUpdate=!0),te?xe(x.depthTexture,0):ve(x.depthTexture,0);let le=K.__webglTexture,X=Et(x),j=te?t.TEXTURE_CUBE_MAP_POSITIVE_X+U:t.TEXTURE_2D,me=x.depthTexture.format===Yi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(x.depthTexture.format===Vi)ue(x)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,j,le,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,me,j,le,0);else if(x.depthTexture.format===Yi)ue(x)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,j,le,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,me,j,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(b){let x=i.get(b),U=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let te=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",K)};te.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=te}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let te=0;te<6;te++)Ue(x.__webglFramebuffer[te],b,te);else b.texture.mipmaps.length>0?Ue(x.__webglFramebuffer[0],b,0):Ue(x.__webglFramebuffer,b,0);else if(U){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=t.createRenderbuffer(),$e(x.__webglDepthbuffer[te],b,!1);else{let K=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,K,t.RENDERBUFFER,oe)}}else if(b.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),$e(x.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,K,t.RENDERBUFFER,oe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ct(b,x,U){let te=i.get(b);x!==void 0&&he(te.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),U!==void 0&&st(b)}function _t(b){let x=b.texture,U=i.get(b),te=i.get(x);b.addEventListener("dispose",O),I(b);let K=b.textures,oe=b.isWebGLCubeRenderTarget===!0,le=K.length>1;if(le||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=x.version,a.memory.textures++),oe){U.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){U.__webglFramebuffer[X]=[];for(let j=0;j<x.mipmaps.length;j++)U.__webglFramebuffer[X][j]=t.createFramebuffer()}else U.__webglFramebuffer[X]=t.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)U.__webglFramebuffer[X]=t.createFramebuffer()}else U.__webglFramebuffer=t.createFramebuffer();if(le)for(let X=0,j=K.length;X<j;X++){let me=i.get(K[X]);me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture(),a.memory.textures++)}if(b.samples>0&&ue(b)===!1){U.__webglMultisampledFramebuffer=t.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let X=0;X<K.length;X++){let j=K[X];U.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,U.__webglColorRenderbuffer[X]);let me=s.convert(j.format,j.colorSpace),Pe=s.convert(j.type),C=M(j.internalFormat,me,Pe,j.normalized,j.colorSpace,b.isXRRenderTarget===!0),q=Et(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,C,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,U.__webglColorRenderbuffer[X])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=t.createRenderbuffer(),$e(U.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(oe){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),Te(t.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)he(U.__webglFramebuffer[X][j],b,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else he(U.__webglFramebuffer[X],b,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);T(x)?E(t.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),n.unbindTexture()}else if(le){for(let X=0,j=K.length;X<j;X++){let me=K[X],Pe=i.get(me),C=t.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(C=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(C,Pe.__webglTexture),Te(C,me),he(U.__webglFramebuffer,b,me,t.COLOR_ATTACHMENT0+X,C,0),T(me)&&E(C)}n.unbindTexture()}else{let X=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(X=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(X,te.__webglTexture),Te(X,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)he(U.__webglFramebuffer[j],b,x,t.COLOR_ATTACHMENT0,X,j);else he(U.__webglFramebuffer,b,x,t.COLOR_ATTACHMENT0,X,0);T(x)?E(X):x.mipmaps.length>0&&t.texParameteri(X,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),n.unbindTexture()}b.depthBuffer&&st(b)}function P(b){let x=b.textures;for(let U=0,te=x.length;U<te;U++){let K=x[U];if(T(K)&&K.mipmapsAutoUpdate===!0){let oe=A(b),le=i.get(K).__webglTexture;n.bindTexture(oe,le),E(oe),n.unbindTexture()}}}let Vt=[];function je(b){if(b.samples>0){if(ue(b)===!1){let x=b.textures,U=b.width,te=b.height,K=t.COLOR_BUFFER_BIT,oe=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=i.get(b),X=x.length>1;if(X)for(let me=0;me<x.length;me++)n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let me=0;me<x.length;me++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=t.STENCIL_BUFFER_BIT)),X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,le.__webglColorRenderbuffer[me]);let Pe=i.get(x[me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Pe,0)}t.blitFramebuffer(0,0,U,te,0,0,U,te,K,t.NEAREST),l===!0&&(Vt.length=0,Vt.push(t.COLOR_ATTACHMENT0+me),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Vt.push(oe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Vt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let me=0;me<x.length;me++){n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,le.__webglColorRenderbuffer[me]);let Pe=i.get(x[me]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,Pe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function Et(b){return Math.min(r.maxSamples,b.samples)}function ue(b){let x=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Rt(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function We(b,x){let U=b.colorSpace,te=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Ms&&U!==Mr&&(mt.getTransfer(U)===Ct?(te!==Ai||K!==ti)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",U)),x}function Ke(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=Q,this.getTextureUnits=fe,this.setTextureUnits=we,this.setTexture2D=ve,this.setTexture2DArray=Ce,this.setTexture3D=Ge,this.setTextureCube=xe,this.rebindTextures=ct,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ue,this.dispose=V}function cE(t,e){function n(i,r=Mr){let s,a=mt.getTransfer(r);if(i===ti)return t.UNSIGNED_BYTE;if(i===jc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===of)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===lf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===sf)return t.BYTE;if(i===af)return t.SHORT;if(i===Pa)return t.UNSIGNED_SHORT;if(i===Zc)return t.INT;if(i===Ei)return t.UNSIGNED_INT;if(i===oi)return t.FLOAT;if(i===wi)return t.HALF_FLOAT;if(i===cf)return t.ALPHA;if(i===hf)return t.RGB;if(i===Ai)return t.RGBA;if(i===Vi)return t.DEPTH_COMPONENT;if(i===Yi)return t.DEPTH_STENCIL;if(i===uf)return t.RED;if(i===Jc)return t.RED_INTEGER;if(i===Kr)return t.RG;if(i===Qc)return t.RG_INTEGER;if(i===eh)return t.RGBA_INTEGER;if(i===Yo||i===Zo||i===jo||i===Ko)if(a===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Yo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Yo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===nh||i===ih||i===rh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===th)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===ah||i===oh||i===lh||i===ch||i===Jo||i===hh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sh||i===ah)return a===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===oh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return s.COMPRESSED_R11_EAC;if(i===ch)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Jo)return s.COMPRESSED_RG11_EAC;if(i===hh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh||i===yh||i===Mh||i===Sh||i===bh||i===Eh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===uh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Ah||i===Th)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wh)return a===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===Qo||i===Ih)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var hE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uE=`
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

}`,Df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Po(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Cn({vertexShader:hE,fragmentShader:uE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new yn(new vr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nf=class extends Hi{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Df,_={},w=n.getContextAttributes(),T=null,E=null,A=[],M=[],m=new pe,S=null,I=null,R=new Nn;R.viewport=new Bt;let D=new Nn;D.viewport=new Bt;let O=[R,D],N=new $c,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ve=A[$];return ve===void 0&&(ve=new Ma,A[$]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function($){let ve=A[$];return ve===void 0&&(ve=new Ma,A[$]=ve),ve.getGripSpace()},this.getHand=function($){let ve=A[$];return ve===void 0&&(ve=new Ma,A[$]=ve),ve.getHandSpace()};function Y($){let ve=M.indexOf($.inputSource);if(ve===-1)return;let Ce=A[ve];Ce!==void 0&&(Ce.update($.inputSource,$.frame,c||a),Ce.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",J);for(let $=0;$<A.length;$++){let ve=M[$];ve!==null&&(M[$]=null,A[$].disconnect(ve))}B=null,V=null,g.reset();for(let $ in _)delete _[$];if(e.setRenderTarget(T),f=null,d=null,u=null,r=null,E=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",z),r.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ge=null,xe=null;w.depth&&(xe=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ce=w.stencil?Yi:Vi,Ge=w.stencil?Rs:Ei);let ke={colorFormat:n.RGBA8,depthFormat:xe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ke),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Kn(d.textureWidth,d.textureHeight,{format:Ai,type:ti,depthTexture:new _r(d.textureWidth,d.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,Ce),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Kn(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),tt.setContext(r),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let ve=0;ve<$.removed.length;ve++){let Ce=$.removed[ve],Ge=M.indexOf(Ce);Ge>=0&&(M[Ge]=null,A[Ge].disconnect(Ce))}for(let ve=0;ve<$.added.length;ve++){let Ce=$.added[ve],Ge=M.indexOf(Ce);if(Ge===-1){for(let ke=0;ke<A.length;ke++)if(ke>=M.length){M.push(Ce),Ge=ke;break}else if(M[ke]===null){M[ke]=Ce,Ge=ke;break}if(Ge===-1)break}let xe=A[Ge];xe&&xe.connect(Ce)}}function W($,ve){ve===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ve.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ve=$.near,Ce=$.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),N.near=D.near=R.near=ve,N.far=D.far=R.far=Ce,(B!==N.near||V!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,V=N.far),N.layers.mask=$.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Ge=$.parent,xe=N.cameras;W(N,Ge);for(let ke=0;ke<xe.length;ke++)W(xe[ke],Ge);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),Q($,N,Ge)};function Q($,ve,Ce){Ce===null?$.matrix.copy(ve.matrixWorld):($.matrix.copy(Ce.matrixWorld),$.matrix.invert(),$.matrix.multiply(ve.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ve.projectionMatrix),$.projectionMatrixInverse.copy(ve.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=yc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return _[$]};let fe=null;function we($,ve){if(h=ve.getViewerPose(c||a),p=ve,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Ge=!1;Ce.length!==N.cameras.length&&(N.cameras.length=0,Ge=!0);for(let re=0;re<Ce.length;re++){let Te=Ce[re],Ie=null;if(f!==null)Ie=f.getViewport(Te);else{let ae=u.getViewSubImage(d,Te);Ie=ae.viewport,re===0&&(e.setRenderTargetTextures(E,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(E))}let Z=O[re];Z===void 0&&(Z=new Nn,Z.layers.enable(re),Z.viewport=new Bt,O[re]=Z),Z.matrix.fromArray(Te.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Te.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),re===0&&(N.matrix.copy(Z.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ge===!0&&N.cameras.push(Z)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let re=u.getDepthInformation(Ce[0]);re&&re.isValid&&re.texture&&g.init(re,r.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let re=0;re<Ce.length;re++){let Te=Ce[re].camera;if(Te){let Ie=_[Te];Ie||(Ie=new Po,_[Te]=Ie);let Z=u.getCameraImage(Te);Ie.sourceTexture=Z}}}}for(let Ce=0;Ce<A.length;Ce++){let Ge=M[Ce],xe=A[Ce];Ge!==null&&xe!==void 0&&xe.update(Ge,ve,c||a)}fe&&fe($,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),p=null}let tt=new kg;tt.setAnimationLoop(we),this.setAnimationLoop=function($){fe=$},this.dispose=function(){}}},dE=new Lt,Zg=new it;Zg.set(-1,0,0,0,1,0,0,0,1);function fE(t,e){function n(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,yf(t)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function r(g,_,w,T,E){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(g,_):_.isMeshLambertMaterial?(s(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(g,_),u(g,_)):_.isMeshPhongMaterial?(s(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(g,_),d(g,_),_.isMeshPhysicalMaterial&&f(g,_,E)):_.isMeshMatcapMaterial?(s(g,_),p(g,_)):_.isMeshDepthMaterial?s(g,_):_.isMeshDistanceMaterial?(s(g,_),v(g,_)):_.isMeshNormalMaterial?s(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,w,T):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,n(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Fn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,n(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Fn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,n(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,n(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let w=e.get(_),T=w.envMap,E=w.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(dE.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zg),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,w,T){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*w,g.scale.value=T*.5,_.map&&(g.map.value=_.map,n(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function u(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,w){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,n(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Fn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,_){_.matcap&&(g.matcap.value=_.matcap)}function v(g,_){let w=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pE(t,e,n,i){let r={},s={};function a(w,T){let E=T.program;i.uniformBlockBinding(w,E,r[w.id])}function o(w,T){let E=r[w.id];E===void 0&&(p(w),E=l(w),r[w.id]=E,w.addEventListener("dispose",g));let A=T.program;i.updateUBOMapping(w,A);let M=e.render.frame;s[w.id]!==M&&(c(w),s[w.id]=M)}function l(w){let T=t.createBuffer(),E=w.__size,A=w.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,E,A),t.bindBuffer(t.UNIFORM_BUFFER,null),T}function c(w){let T=r[w.id],E=w.uniforms,A=w.__cache;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let M=0,m=E.length;M<m;M++){let S=E[M];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)h(S[I],M,I,A);else h(S,M,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(w,T,E,A){if(d(w,T,E,A)===!0){let M=w.__offset,m=w.value;if(Array.isArray(m)){let S=0;for(let I=0;I<m.length;I++){let R=m[I],D=v(R,!0);u(R,w.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,w.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,M,w.__data)}}function u(w,T,E){typeof w=="number"||typeof w=="boolean"?T[E]=w:w.isMatrix3?(T[E]=w.elements[0],T[E+1]=w.elements[1],T[E+2]=w.elements[2],T[E+3]=0,T[E+4]=w.elements[3],T[E+5]=w.elements[4],T[E+6]=w.elements[5],T[E+7]=0,T[E+8]=w.elements[6],T[E+9]=w.elements[7],T[E+10]=w.elements[8],T[E+11]=0):ArrayBuffer.isView(w)?T.set(w.subarray(0,T.length-E),E):w.toArray(T,E)}function d(w,T,E,A){let M=w.value,m=T+"_"+E;if(Array.isArray(M)){A[m]===void 0&&(A[m]=[]);let S=A[m],I=!1;for(let R=0;R<M.length;R++)f(M[R],S,R)===!0&&(I=!0);return I}return f(M,A,m)}function f(w,T,E){if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:ArrayBuffer.isView(w)?T[E]=w.slice():T[E]=w.clone(),!0;{let A=T[E];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(A.equals(w)===!1)return A.copy(w),!0}}return!1}function p(w){let T=w.uniforms,E=0,A=16;for(let m=0,S=T.length;m<S;m++){let I=Array.isArray(T[m])?T[m]:[T[m]];for(let R=0,D=I.length;R<D;R++){let O=I[R],N=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[m])||Array.isArray(O.value),V=E;for(let z=0,J=N.length;z<J;z++){let W=N[z],Q=v(W,B),fe=E%A,we=fe%Q.boundary,tt=fe+we;E+=we,tt!==0&&A-tt<Q.storage&&(E+=A-tt),z===0&&(V=E),E+=Q.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((E-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let M=E%A;return M>0&&(E+=A-M),w.__size=E,w.__cache={},this}function v(w,T){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",w),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(w){let T=w.target;T.removeEventListener("dispose",g),t.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function _(){for(let w in r)t.deleteBuffer(r[w]);r={},s={}}return{bind:a,update:o,dispose:_}}var mE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function gE(){return Zi===null&&(Zi=new wc(mE,16,16,Kr,wi),Zi.name="DFG_LUT",Zi.minFilter=xn,Zi.magFilter=xn,Zi.wrapS=Bi,Zi.wrapT=Bi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var Oh=class{constructor(e={}){let{canvas:n=ag(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ti}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,g=new Set([eh,Qc,Jc]),_=new Set([ti,Ei,Pa,Rs,jc,Kc]),w=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,m=[],S=[],I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,N=null,B=null,V=null;this._outputColorSpace=jn;let Y=0,z=0,J=null,W=-1,Q=null,fe=new Bt,we=new Bt,tt=null,$=new St(0),ve=0,Ce=n.width,Ge=n.height,xe=1,ke=null,ee=null,re=new Bt(0,0,Ce,Ge),Te=new Bt(0,0,Ce,Ge),Ie=!1,Z=new bs,ae=new Ac,se=!1,be=!1,he=new Lt,$e=new F,Ue=new Bt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function _t(){return J===null?xe:1}let P=i;function Vt(y,L){return n.getContext(y,L)}let je,Et,ue,Rt,We,Ke,b,x,U,te,K,oe,le,X,j,me,Pe,C,q,ne,ce,ye,Me;try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",at,!1),n.addEventListener("webglcontextrestored",Be,!1),n.addEventListener("webglcontextcreationerror",Se,!1),P===null){let L="webgl2";if(P=Vt(L,y),P===null)throw Vt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(y){throw n.removeEventListener("webglcontextlost",at,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),Ze("WebGLRenderer: "+y.message),y}function Je(){je=new TS(P),je.init(),ce=new cE(P,je),Et=new gS(P,je,e,ce),ue=new oE(P,je),Et.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),N=P.createFramebuffer(),B=P.createFramebuffer(),V=P.createFramebuffer(),Rt=new IS(P),We=new $b,Ke=new lE(P,je,ue,We,Et,ce,Rt),b=new AS(R),x=new C2(P),ye=new pS(P,x),U=new RS(P,x,Rt,ye),te=new LS(P,U,x,ye,Rt),C=new PS(P,Et,Ke),j=new _S(We),K=new qb(R,b,je,Et,ye,j),oe=new fE(R,We),le=new Zb,X=new tE(je),Pe=new fS(R,b,ue,te,p,l),me=new aE(R,te,Et),Me=new pE(P,Rt,Et,ue),q=new mS(P,je,Rt),ne=new CS(P,je,Rt),Rt.programs=K.programs,R.capabilities=Et,R.extensions=je,R.properties=We,R.renderLists=le,R.shadowMap=me,R.state=ue,R.info=Rt}v!==ti&&(I=new NS(v,n.width,n.height,o,r,s));let ie=new Nf(R,P);this.xr=ie,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=je.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=je.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(y){y===void 0||y===xe||(xe=y,this.setSize(Ce,Ge,!1))},this.getSize=function(y){return y.set(Ce,Ge)},this.setSize=function(y,L,H=!0){if(ie.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=y,Ge=L,n.width=Math.floor(y*xe),n.height=Math.floor(L*xe),H===!0&&(n.style.width=y+"px",n.style.height=L+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(Ce*xe,Ge*xe).floor()},this.setDrawingBufferSize=function(y,L,H){Ce=y,Ge=L,xe=H,n.width=Math.floor(y*H),n.height=Math.floor(L*H),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(v===ti){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(fe)},this.getViewport=function(y){return y.copy(re)},this.setViewport=function(y,L,H,k){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,L,H,k),ue.viewport(fe.copy(re).multiplyScalar(_t()).round())},this.getScissor=function(y){return y.copy(Te)},this.setScissor=function(y,L,H,k){y.isVector4?Te.set(y.x,y.y,y.z,y.w):Te.set(y,L,H,k),ue.scissor(we.copy(Te).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(y){ue.setScissorTest(Ie=y)},this.setOpaqueSort=function(y){ke=y},this.setTransparentSort=function(y){ee=y},this.getClearColor=function(y){return y.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,H=!0){let k=0;if(y){let G=!1;if(J!==null){let ge=J.texture.format;G=g.has(ge)}if(G){let ge=J.texture.type,De=_.has(ge),_e=Pe.getClearColor(),Ae=Pe.getClearAlpha(),Xe=_e.r,nt=_e.g,pt=_e.b;De?(w[0]=Xe,w[1]=nt,w[2]=pt,w[3]=Ae,P.clearBufferuiv(P.COLOR,0,w)):(T[0]=Xe,T[1]=nt,T[2]=pt,T[3]=Ae,P.clearBufferiv(P.COLOR,0,T))}else k|=P.COLOR_BUFFER_BIT}L&&(k|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){n.removeEventListener("webglcontextlost",at,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),I!==null&&I.dispose(),Pe.dispose(),le.dispose(),X.dispose(),Ke.dispose(),We.dispose(),b.dispose(),te.dispose(),U.dispose(),ye.dispose(),Me.dispose(),K.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",zm),ie.removeEventListener("sessionend",Gm),ds.stop()};function at(y){y.preventDefault(),_f("WebGLRenderer: Context Lost."),D=!0}function Be(){_f("WebGLRenderer: Context Restored."),D=!1;let y=Rt.autoReset,L=me.enabled,H=me.autoUpdate,k=me.needsUpdate,G=me.type;Je(),Rt.autoReset=y,me.enabled=L,me.autoUpdate=H,me.needsUpdate=k,me.type=G}function Se(y){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ot(y){let L=y.target;L.removeEventListener("dispose",ot),tn(L)}function tn(y){_i(y),We.remove(y)}function _i(y){let L=We.get(y).programs;L!==void 0&&(L.forEach(function(H){K.releaseProgram(H)}),(y.isShaderMaterial||y.isNodeMaterial)&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,H,k,G,ge){L===null&&(L=st);let De=G.isMesh&&G.matrixWorld.determinantAffine()<0,_e=py(y,L,H,k,G);ue.setMaterial(k,De);let Ae=H.index,Xe=1;if(k.wireframe===!0){if(Ae=U.getWireframeAttribute(H),Ae===void 0)return;Xe=2}let nt=H.drawRange,pt=H.attributes.position,Oe=nt.start*Xe,ut=(nt.start+nt.count)*Xe;ge!==null&&(Oe=Math.max(Oe,ge.start*Xe),ut=Math.min(ut,(ge.start+ge.count)*Xe)),Ae!==null?(Oe=Math.max(Oe,0),ut=Math.min(ut,Ae.count)):pt!=null&&(Oe=Math.max(Oe,0),ut=Math.min(ut,pt.count));let qt=ut-Oe;if(qt<0||qt===1/0)return;ye.setup(G,k,_e,H,Ae);let Nt,Pt=q;if(Ae!==null&&(Nt=x.get(Ae),Pt=ne,Pt.setIndex(Nt)),G.isMesh)k.wireframe===!0?(ue.setLineWidth(k.wireframeLinewidth*_t()),Pt.setMode(P.LINES)):Pt.setMode(P.TRIANGLES);else if(G.isLine){let bn=k.linewidth;bn===void 0&&(bn=1),ue.setLineWidth(bn*_t()),G.isLineSegments?Pt.setMode(P.LINES):G.isLineLoop?Pt.setMode(P.LINE_LOOP):Pt.setMode(P.LINE_STRIP)}else G.isPoints?Pt.setMode(P.POINTS):G.isSprite&&Pt.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let bn=G._multiDrawStarts,Ne=G._multiDrawCounts,Dn=G._multiDrawCount,wt=Ae?x.get(Ae).bytesPerElement:1,fs=We.get(k).currentProgram.getUniforms();for(let En=0;En<Dn;En++)fs.setValue(P,"_gl_DrawID",En),Pt.render(bn[En]/wt,Ne[En])}else if(G.isInstancedMesh)Pt.renderInstances(Oe,qt,G.count);else if(H.isInstancedBufferGeometry){let bn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ne=Math.min(H.instanceCount,bn);Pt.renderInstances(Oe,qt,Ne)}else Pt.render(Oe,qt)};function km(y,L,H,k){O!==null&&y.isNodeMaterial&&O.setObject(k,y),se===!0&&j.setState(y,H,!1),y.transparent===!0&&y.side===ei&&y.forceSinglePass===!1?(y.side=Fn,y.needsUpdate=!0,uo(y,L,k),y.side=Zr,y.needsUpdate=!0,uo(y,L,k),y.side=ei):uo(y,L,k)}this.compile=function(y,L,H=null){H===null&&(H=y),O!==null&&O.renderStart(y,L,H),M=X.get(H),M.init(L),S.push(M),H.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),y!==H&&y.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),be=this.localClippingEnabled,se=j.init(this.clippingPlanes,be),se===!0&&j.setGlobalState(this.clippingPlanes,L),O!==null&&me.render(M.state.shadowsArray,H,L);let k=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ge=G.material;if(ge)if(Array.isArray(ge))for(let De=0;De<ge.length;De++){let _e=ge[De];km(_e,H,L,G),k.add(_e)}else km(ge,H,L,G),k.add(ge)}),M=S.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(y,L,H=null){let k=this.compile(y,L,H);return new Promise(G=>{function ge(){if(k.forEach(function(De){let Ae=We.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&k.delete(De)}),k.size===0){G(y);return}setTimeout(ge,10)}je.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let rd=null;function dy(y){rd&&rd(y)}function zm(){ds.stop()}function Gm(){ds.start()}let ds=new kg;ds.setAnimationLoop(dy),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(y){rd=y,ie.setAnimationLoop(y),y===null?ds.stop():ds.start()},ie.addEventListener("sessionstart",zm),ie.addEventListener("sessionend",Gm),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(y,L);let H=ie.enabled===!0&&ie.isPresenting===!0,k=I!==null&&(J===null||H)&&I.begin(R,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(L),L=ie.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,L,J),M=X.get(y,S.length),M.init(L),M.state.textureUnits=Ke.getTextureUnits(),S.push(M),he.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ae.setFromArrayCamera(L):Z.setFromProjectionMatrix(he,ai,L.reversedDepth),be=this.localClippingEnabled,se=j.init(this.clippingPlanes,be),A=le.get(y,m.length),A.init(),m.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let De=R.xr.getDepthSensingMesh();De!==null&&sd(De,L,-1/0,R.sortObjects)}sd(y,L,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(ke,ee),ct=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ct&&Pe.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),se===!0&&j.beginShadows();let G=M.state.shadowsArray;if(me.render(G,y,L),se===!0&&j.endShadows(),(k&&I.hasRenderPass())===!1){let De=A.opaque,_e=A.transmissive;if(M.setupLights(),L.isArrayCamera){let Ae=L.cameras;if(_e.length>0)for(let Xe=0,nt=Ae.length;Xe<nt;Xe++){let pt=Ae[Xe];Hm(De,_e,y,pt)}ct&&Pe.render(y);for(let Xe=0,nt=Ae.length;Xe<nt;Xe++){let pt=Ae[Xe];Vm(A,y,pt,pt.viewport)}}else _e.length>0&&Hm(De,_e,y,L),ct&&Pe.render(y),Vm(A,y,L)}J!==null&&z===0&&(Ke.updateMultisampleRenderTarget(J),Ke.updateRenderTargetMipmap(J)),k&&I.end(R),y.isScene===!0&&y.onAfterRender(R,y,L),ye.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(M=S[S.length-1],Ke.setTextureUnits(M.state.textureUnits),se===!0&&j.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,O!==null&&O.renderEnd()};function sd(y,L,H,k){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let De=L.isArrayCamera?ae:Z;if(!y.frustumCulled||y.intersectsFrustum(De)){k&&Ue.setFromMatrixPosition(y.matrixWorld).applyMatrix4(he);let _e=te.update(y),Ae=y.material;Ae.visible&&A.push(y,_e,Ae,H,Ue.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let De=L.isArrayCamera?ae:Z;if(!y.frustumCulled||y.intersectsFrustum(De)){let _e=te.update(y),Ae=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ue.copy(y.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ue.copy(_e.boundingSphere.center)),Ue.applyMatrix4(y.matrixWorld).applyMatrix4(he)),Array.isArray(Ae)){let Xe=_e.groups;for(let nt=0,pt=Xe.length;nt<pt;nt++){let Oe=Xe[nt],ut=Ae[Oe.materialIndex];ut&&ut.visible&&A.push(y,_e,ut,H,Ue.z,Oe,L)}}else Ae.visible&&A.push(y,_e,Ae,H,Ue.z,null,L)}}}let ge=y.children;for(let De=0,_e=ge.length;De<_e;De++)sd(ge[De],L,H,k)}function Vm(y,L,H,k){let{opaque:G,transmissive:ge,transparent:De}=y;M.setupLightsView(H),se===!0&&j.setGlobalState(R.clippingPlanes,H),k&&ue.viewport(fe.copy(k)),G.length>0&&Dl(G,L,H),ge.length>0&&Dl(ge,L,H),De.length>0&&Dl(De,L,H),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Hm(y,L,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[k.id]===void 0){let Oe=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[k.id]=new Kn(1,1,{generateMipmaps:!0,type:Oe?wi:ti,minFilter:yr,samples:Math.max(4,Et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let ge=M.state.transmissionRenderTarget[k.id],De=k.viewport||fe;ge.setSize(De.z*R.transmissionResolutionScale,De.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Xe=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor($),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),ct&&Pe.render(H);let nt=R.toneMapping;R.toneMapping=$i;let pt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),M.setupLightsView(k),se===!0&&j.setGlobalState(R.clippingPlanes,k),Dl(y,H,k),Ke.updateMultisampleRenderTarget(ge),Ke.updateRenderTargetMipmap(ge),je.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ut=0,qt=L.length;ut<qt;ut++){let Nt=L[ut],{object:Pt,geometry:bn,material:Ne,group:Dn}=Nt;if(Ne.side===ei&&Pt.layers.test(k.layers)){let wt=Ne.side;Ne.side=Fn,Ne.needsUpdate=!0,Wm(Pt,H,k,bn,Ne,Dn),Ne.side=wt,Ne.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ke.updateMultisampleRenderTarget(ge),Ke.updateRenderTargetMipmap(ge))}R.setRenderTarget(_e,Ae,Xe),R.setClearColor($,ve),pt!==void 0&&(k.viewport=pt),R.toneMapping=nt}function Dl(y,L,H){let k=L.isScene===!0?L.overrideMaterial:null;for(let G=0,ge=y.length;G<ge;G++){let De=y[G],{object:_e,geometry:Ae,group:Xe}=De,nt=De.material;nt.allowOverride===!0&&k!==null&&(nt=k),_e.layers.test(H.layers)&&Wm(_e,L,H,Ae,nt,Xe)}}function Wm(y,L,H,k,G,ge){O!==null&&G.isNodeMaterial&&O.setObject(y,G),y.onBeforeRender(R,L,H,k,G,ge),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(R,L,H,k,y,ge),G.transparent===!0&&G.side===ei&&G.forceSinglePass===!1?(G.side=Fn,G.needsUpdate=!0,R.renderBufferDirect(H,L,k,G,y,ge),G.side=Zr,G.needsUpdate=!0,R.renderBufferDirect(H,L,k,G,y,ge),G.side=ei):R.renderBufferDirect(H,L,k,G,y,ge),y.onAfterRender(R,L,H,k,G,ge)}function Xm(y){let L=0;for(let H of y)H.texture!==null&&L++;return L}function uo(y,L,H){L.isScene!==!0&&(L=st);let k=We.get(y),G=M.state.lights,ge=M.state.shadowsArray,De=G.state.version,_e=K.getParameters(y,G.state,ge,L,H,M.state.lightProbeGridArray),Ae=K.getProgramCacheKey(_e),Xe=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let nt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=b.get(y.envMap||k.environment,nt),k.envMapRotation=k.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Xe===void 0&&(y.addEventListener("dispose",ot),Xe=new Map,k.programs=Xe,k.programVariants=new Map);let pt=Xe.get(Ae);if(pt!==void 0){if(k.currentProgram===pt&&k.lightsStateVersion===De)return $m(y,_e),pt}else _e.uniforms=K.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,H,_e),y.onBeforeCompile(_e,R),pt=K.acquireProgram(_e,Ae),Xe.set(Ae,pt),k.uniforms=_e.uniforms;let Oe=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Oe.clippingPlanes=j.uniform),$m(y,_e),k.needsLights=gy(y),k.lightsStateVersion=De,k.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.sunLights.value=G.state.sun,Oe.sunLightShadows.value=G.state.sunShadow,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.sunShadowMatrix.value=G.state.sunShadowMatrix,Oe.sunShadowCascade.value=G.state.sunShadowCascade,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=Xm(M.state.lightProbeGridArray),k.currentProgram=pt,k.uniformsList=null,pt}function fy(y,L,H,k,G){let ge=We.get(y),De=ge.currentProgram.id+","+k+","+G,_e=ge.programVariants.get(De);return _e===void 0?(_e=uo(y,L,H),ge.programVariants.set(De,_e)):(ge.currentProgram=_e,ge.uniformsList=null,ge.outputColorSpace=k,ge.toneMapping=G),_e}function qm(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=Da.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function $m(y,L){let H=We.get(y);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function py(y,L,H,k,G){L.isScene!==!0&&(L=st),Ke.resetTextureUnits();let ge=L.fog,De=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,_e=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:mt.workingColorSpace,Ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Xe=b.get(k.envMap||De,Ae),nt=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pt=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Oe=!!H.morphAttributes.position,ut=!!H.morphAttributes.normal,qt=!!H.morphAttributes.color,Nt=$i;k.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let Pt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bn=Pt!==void 0?Pt.length:0,Ne=We.get(k),Dn=M.state.lights;if(se===!0&&(be===!0||y!==Q)){let Ut=y===Q&&k.id===W;j.setState(k,y,Ut)}let wt=!1,fs=!1;k.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Dn.state.version||G.isBatchedMesh&&Ne.batching===!1||!G.isBatchedMesh&&Ne.batching===!0||G.isBatchedMesh&&Ne.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ne.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ne.instancing===!1||!G.isInstancedMesh&&Ne.instancing===!0||G.isSkinnedMesh&&Ne.skinning===!1||!G.isSkinnedMesh&&Ne.skinning===!0||G.isInstancedMesh&&Ne.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ne.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ne.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ne.instancingMorph===!1&&G.morphTexture!==null||Ne.envMap!==Xe||k.fog===!0&&Ne.fog!==ge||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==j.numPlanes||Ne.numIntersection!==j.numIntersection)||Ne.vertexAlphas!==nt||Ne.vertexTangents!==pt||Ne.morphTargets!==Oe||Ne.morphNormals!==ut||Ne.morphColors!==qt||Ne.morphTargetsCount!==bn||Ne.numLightProbeGrids!==Xm(M.state.lightProbeGridArray)?wt=!0:(Ne.outputColorSpace!==_e||Ne.toneMapping!==Nt)&&(fs=!0):(wt=!0,Ne.__version=k.version);let En=Ne.currentProgram;(wt===!0||fs===!0)&&(En=fs===!0?fy(k,L,G,_e,Nt):uo(k,L,G),O&&k.isNodeMaterial&&O.onUpdateProgram(k,En,Ne));let Nl=!1,kr=!1,ps=!1,Mt=En.getUniforms(),_n=Ne.uniforms;if(ue.useProgram(En.program)&&(Nl=!0,kr=!0,ps=!0),k.id!==W&&(W=k.id,kr=!0),Nl||Q!==y){ue.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Mt.setValue(P,"projectionMatrix",y.projectionMatrix),Mt.setValue(P,"viewMatrix",y.matrixWorldInverse);let ln=Mt.map.cameraPosition;ln!==void 0&&ln.setValue(P,$e.setFromMatrixPosition(y.matrixWorld)),Et.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,kr=!0,ps=!0)}if(Ne.needsLights&&(Dn.state.sunShadowMap.length>0&&Mt.setValue(P,"sunShadowMap",Dn.state.sunShadowMap,Ke),Dn.state.directionalShadowMap.length>0&&Mt.setValue(P,"directionalShadowMap",Dn.state.directionalShadowMap,Ke),Dn.state.spotShadowMap.length>0&&Mt.setValue(P,"spotShadowMap",Dn.state.spotShadowMap,Ke),Dn.state.pointShadowMap.length>0&&Mt.setValue(P,"pointShadowMap",Dn.state.pointShadowMap,Ke)),G.isSkinnedMesh){Mt.setOptional(P,G,"bindMatrix"),Mt.setOptional(P,G,"bindMatrixInverse");let Ut=G.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Mt.setValue(P,"boneTexture",Ut.boneTexture,Ke))}G.isBatchedMesh&&(Mt.setOptional(P,G,"batchingTexture"),Mt.setValue(P,"batchingTexture",G._matricesTexture,Ke),Mt.setOptional(P,G,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",G._indirectTexture,Ke),Mt.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",G._colorsTexture,Ke));let vi=H.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&C.update(G,H,En),(kr||Ne.receiveShadow!==G.receiveShadow)&&(Ne.receiveShadow=G.receiveShadow,Mt.setValue(P,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(_n.envMapIntensity.value=L.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=gE()),kr){if(Mt.setValue(P,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&my(_n,ps),ge&&k.fog===!0&&oe.refreshFogUniforms(_n,ge),oe.refreshMaterialUniforms(_n,k,xe,Ge,M.state.transmissionRenderTarget[y.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Ut=E,ln=0;for(let Fi of M.state.lightProbeGridArray)Fi.texture!==null&&(Ut.textures[ln]=Fi.texture,Ut.min[ln]=Fi.boundingBox.min,Ut.max[ln]=Fi.boundingBox.max,Ut.resolution[ln]=Fi.resolution,Ut.intensity[ln]=Fi.intensity,ln++);for(let Fi in Ut)Ut[Fi].length=ln;_n.probesSH.value=Ut.textures,_n.probesMin.value=Ut.min,_n.probesMax.value=Ut.max,_n.probesResolution.value=Ut.resolution,_n.probesIntensity.value=Ut.intensity}Da.upload(P,qm(Ne),_n,Ke)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Da.upload(P,qm(Ne),_n,Ke),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Mt.setValue(P,"center",G.center),Mt.setValue(P,"modelViewMatrix",G.modelViewMatrix),Mt.setValue(P,"normalMatrix",G.normalMatrix),Mt.setValue(P,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let Ut=k.uniformsGroups;for(let ln=0,Fi=Ut.length;ln<Fi;ln++){let Zm=Ut[ln];Me.update(Zm,En),Me.bind(Zm,En)}}return En}function my(y,L){y.ambientLightColor.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function gy(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,L,H){let k=We.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),We.get(y.texture).__webglTexture=L,We.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let H=We.get(y);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,H=0){J=y,Y=L,z=H;let k=null,G=!1,ge=!1;if(y){let _e=We.get(y);if(_e.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(P.FRAMEBUFFER,_e.__webglFramebuffer),fe.copy(y.viewport),we.copy(y.scissor),tt=y.scissorTest,ue.viewport(fe),ue.scissor(we),ue.setScissorTest(tt),W=-1;return}else if(_e.__webglFramebuffer===void 0)Ke.setupRenderTarget(y);else if(_e.__hasExternalTextures)Ke.rebindTextures(y,We.get(y.texture).__webglTexture,We.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let nt=y.depthTexture;if(_e.__boundDepthTexture!==nt){if(nt!==null&&We.has(nt)&&(y.width!==nt.image.width||y.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(y)}}let Ae=y.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ge=!0);let Xe=We.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Xe[L])?k=Xe[L][H]:k=Xe[L],G=!0):y.samples>0&&Ke.useMultisampledRTT(y)===!1?k=We.get(y).__webglMultisampledFramebuffer:Array.isArray(Xe)?k=Xe[H]:k=Xe,fe.copy(y.viewport),we.copy(y.scissor),tt=y.scissorTest}else fe.copy(re).multiplyScalar(xe).round(),we.copy(Te).multiplyScalar(xe).round(),tt=Ie;if(H!==0&&(k=N),ue.bindFramebuffer(P.FRAMEBUFFER,k)&&ue.drawBuffers(y,k),ue.viewport(fe),ue.scissor(we),ue.setScissorTest(tt),G){let _e=We.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e.__webglTexture,H)}else if(ge){let _e=L;for(let Ae=0;Ae<y.textures.length;Ae++){let Xe=We.get(y.textures[Ae]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ae,Xe.__webglTexture,H,_e)}}else if(y!==null&&H!==0){let _e=We.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_e.__webglTexture,H)}W=-1};function Ym(y){let L=We.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=Et.textureFormatReadable(y.format),L.__typeReadable=Et.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,H,k,G,ge,De,_e=0){if(!(y&&y.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=We.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Xe=ue.getBoundFramebuffer(P.READ_FRAMEBUFFER);ue.bindFramebuffer(P.READ_FRAMEBUFFER,Ae);try{let nt=y.textures[_e],pt=nt.format,Oe=nt.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e);let ut=Ym(nt);if(ut.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-k&&H>=0&&H<=y.height-G&&P.readPixels(L,H,k,G,ce.convert(pt),ce.convert(Oe),ge)}finally{ue.bindFramebuffer(P.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(y,L,H,k,G,ge,De,_e=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=We.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(L>=0&&L<=y.width-k&&H>=0&&H<=y.height-G){let Xe=ue.getBoundFramebuffer(P.READ_FRAMEBUFFER);ue.bindFramebuffer(P.READ_FRAMEBUFFER,Ae);let nt=y.textures[_e],pt=nt.format,Oe=nt.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e);let ut=Ym(nt);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.bufferData(P.PIXEL_PACK_BUFFER,ge.byteLength,P.STREAM_READ),P.readPixels(L,H,k,G,ce.convert(pt),ce.convert(Oe),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(P.READ_FRAMEBUFFER,Xe);let Nt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await lg(P,Nt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ge),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(qt),P.deleteSync(Nt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,H=0){let k=Math.pow(2,-H),G=Math.floor(y.image.width*k),ge=Math.floor(y.image.height*k),De=L!==null?L.x:0,_e=L!==null?L.y:0;Ke.setTexture2D(y,0),ue.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,De,_e,G,ge),ue.unbindTexture()},this.copyTextureToTexture=function(y,L,H=null,k=null,G=0,ge=0){let De,_e,Ae,Xe,nt,pt,Oe,ut,qt,Nt=y.isCompressedTexture?y.mipmaps[ge]:y.image;if(H!==null)De=H.max.x-H.min.x,_e=H.max.y-H.min.y,Ae=H.isBox3?H.max.z-H.min.z:1,Xe=H.min.x,nt=H.min.y,pt=H.isBox3?H.min.z:0;else{let Mt=Math.pow(2,-G);De=Math.floor(y.width*Mt),_e=Math.floor(y.height*Mt),y.isDataArrayTexture?Ae=Nt.depth:y.isData3DTexture?Ae=Math.floor(Nt.depth*Mt):Ae=1,Xe=0,nt=0,pt=0}k!==null?(Oe=k.x,ut=k.y,qt=k.z):(Oe=0,ut=0,qt=0);let Pt=ce.convert(L.format),bn=ce.convert(L.type),Ne;L.isData3DTexture?(Ke.setTexture3D(L,0),Ne=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ke.setTexture2DArray(L,0),Ne=P.TEXTURE_2D_ARRAY):(Ke.setTexture2D(L,0),Ne=P.TEXTURE_2D),ue.activeTexture(P.TEXTURE0),ue.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),ue.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ue.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);let Dn=ue.getParameter(P.UNPACK_ROW_LENGTH),wt=ue.getParameter(P.UNPACK_IMAGE_HEIGHT),fs=ue.getParameter(P.UNPACK_SKIP_PIXELS),En=ue.getParameter(P.UNPACK_SKIP_ROWS),Nl=ue.getParameter(P.UNPACK_SKIP_IMAGES);ue.pixelStorei(P.UNPACK_ROW_LENGTH,Nt.width),ue.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Nt.height),ue.pixelStorei(P.UNPACK_SKIP_PIXELS,Xe),ue.pixelStorei(P.UNPACK_SKIP_ROWS,nt),ue.pixelStorei(P.UNPACK_SKIP_IMAGES,pt);let kr=y.isDataArrayTexture||y.isData3DTexture,ps=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let Mt=We.get(y),_n=We.get(L),vi=We.get(Mt.__renderTarget),Ut=We.get(_n.__renderTarget);ue.bindFramebuffer(P.READ_FRAMEBUFFER,vi.__webglFramebuffer),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let ln=0;ln<Ae;ln++)kr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.get(y).__webglTexture,G,pt+ln),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.get(L).__webglTexture,ge,qt+ln)),P.blitFramebuffer(Xe,nt,Xe+De,nt+_e,Oe,ut,Oe+De,ut+_e,P.DEPTH_BUFFER_BIT,P.NEAREST);ue.bindFramebuffer(P.READ_FRAMEBUFFER,null),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||We.has(y)){let Mt=We.get(y),_n=We.get(L);ue.bindFramebuffer(P.READ_FRAMEBUFFER,B),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,V);for(let vi=0;vi<Ae;vi++)kr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.__webglTexture,G,pt+vi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mt.__webglTexture,G),ps?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_n.__webglTexture,ge,qt+vi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_n.__webglTexture,ge),G!==0?P.blitFramebuffer(Xe,nt,Xe+De,nt+_e,Oe,ut,Oe+De,ut+_e,P.COLOR_BUFFER_BIT,P.NEAREST):ps?P.copyTexSubImage3D(Ne,ge,Oe,ut,qt+vi,Xe,nt,De,_e):P.copyTexSubImage2D(Ne,ge,Oe,ut,Xe,nt,De,_e);ue.bindFramebuffer(P.READ_FRAMEBUFFER,null),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ps?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Ne,ge,Oe,ut,qt,De,_e,Ae,Pt,bn,Nt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(Ne,ge,Oe,ut,qt,Nt.width,Nt.height,Ae,Pt,Nt.data):P.texSubImage3D(Ne,ge,Oe,ut,qt,De,_e,Ae,Pt,bn,Nt):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ge,Oe,ut,De,_e,Pt,bn,Nt.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ge,Oe,ut,Nt.width,Nt.height,Pt,Nt.data):P.texSubImage2D(P.TEXTURE_2D,ge,Oe,ut,De,_e,Pt,bn,Nt);ue.pixelStorei(P.UNPACK_ROW_LENGTH,Dn),ue.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wt),ue.pixelStorei(P.UNPACK_SKIP_PIXELS,fs),ue.pixelStorei(P.UNPACK_SKIP_ROWS,En),ue.pixelStorei(P.UNPACK_SKIP_IMAGES,Nl),ge===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&P.generateMipmap(Ne),ue.unbindTexture()},this.initRenderTarget=function(y){We.get(y).__webglFramebuffer===void 0&&Ke.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ke.setTextureCube(y,0):y.isData3DTexture?Ke.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ke.setTexture2DArray(y,0):Ke.setTexture2D(y,0),ue.unbindTexture()},this.resetState=function(){Y=0,z=0,J=null,ue.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),n.unpackColorSpace=mt._getUnpackColorSpace()}};var Wa=typeof self<"u"?self:{};function g1(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=Wa,r=0;r<n.length;r++)if((i=i[n[r]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function zt(t,e){t=t.split(".");for(var n,i=Wa;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function Is(){throw Error("Invalid UTF8")}function jg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var Ff,vE,zh=void 0,xE=typeof TextDecoder<"u",yE=typeof TextEncoder<"u";function _1(t){if(yE)t=(vE||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let r=0;r<t.length;r++){var e=t.charCodeAt(r);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&r<t.length){let s=t.charCodeAt(++r);if(s>=56320&&s<=57343){e=1024*(e-55296)+s-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}r--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var Kg=g1(748402147,!0),ME=g1(1904398745,!1);function Jg(){var t=Wa.navigator;return t&&(t=t.userAgent)?t:""}function Mu(t){return Mu[" "](t),t}Mu[" "]=function(){};var v1={},ll=null;function SE(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),r=0;return(function(s,a){function o(c){for(;l<s.length;){let h=s.charAt(l++),u=ll[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}x1();for(var l=0;;){let c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,function(s){i[r++]=s}),r!==n?i.subarray(0,r):i}function x1(){if(!ll){ll={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));v1[n]=i;for(let r=0;r<i.length;r++){let s=i[r];ll[s]===void 0&&(ll[s]=r)}}}}var bE=typeof Uint8Array<"u",y1=!(Jg().indexOf("Trident")!=-1||Jg().indexOf("MSIE")!=-1)&&typeof btoa=="function",Qg=/[-_.]/g,EE={"-":"+",_:"/",".":"="};function wE(t){return EE[t]||""}function M1(t){if(!y1)return SE(t);t=Qg.test(t)?t.replace(Qg,wE):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function gp(t){return bE&&t!=null&&t instanceof Uint8Array}var Xa={};function _p(t){S1(Xa);var e=t.h;return(e=e==null||gp(e)?e:typeof e=="string"?M1(e):null)==null?e:t.h=e}var AE,Qi=class{j(){return new Uint8Array(_p(this)||0)}constructor(t,e){if(S1(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function ks(){return AE||=new Qi(null,Xa)}function S1(t){if(t!==Xa)throw Error("illegal external caller")}function b1(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var TE=void 0;function pl(t){return b1(t=Error(t),"warning"),t}function qa(t,e){if(t!=null){var n=TE??={},i=n[t]||0;i>=e||(n[t]=i+1,b1(t=Error(),"incident"),(function(r){Wa.setTimeout(()=>{throw r},0)})(t))}}function Hs(){return typeof BigInt=="function"}var Qa=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Lr(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var is,RE=Lr("jas",void 0,!0),e_=Lr(void 0,"0di"),il=Lr(void 0,"1oa"),er=Lr(void 0,Symbol()),CE=Lr(void 0,"0ub"),IE=Lr(void 0,"0ubs"),Xf=Lr(void 0,"0ubsb"),PE=Lr(void 0,"0actk"),E1=Lr("m_m","Oa",!0),w1={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},A1=Object.defineProperties,Fe=Qa?RE:"Fa",t_=[];function xl(t,e){Qa||Fe in t||A1(t,w1),t[Fe]|=e}function an(t,e){Qa||Fe in t||A1(t,w1),t[Fe]=e}function eo(t){return xl(t,34),t}function ml(t){return xl(t,8192),t}function vp(t,e){return 2&e&&(t|=2),1|t}an(t_,7),is=Object.freeze(t_);var T1={};function $a(t){return t!=null&&t[E1]===T1}function On(t,e){return e===void 0?t.j!==zs&&!!(2&t.B[Fe]):!!(2&e)&&t.j!==zs}var zs={};function Su(t,e){if(t!=null){if(typeof t=="string")t=t?new Qi(t,Xa):ks();else if(!(t instanceof Qi))if(gp(t))t=t.length?new Qi(new Uint8Array(t),Xa):ks();else{if(!e)throw Error();t=void 0}}return t}var Qh=class{constructor(e,n,i){this.h=e,this.j=n,this.i=i}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}};function R1(t,e,n){var i,r=128&e?0:-1,s=t.length;(i=!!s)&&(i=(i=t[s-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=s+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-r,t[e]);if(i){t=t[s-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}Object.freeze({});var LE={};function rs(t){return 128&t?LE:void 0}function bu(t){return t.Na=!0,t}var DE=bu(t=>typeof t=="number"),n_=bu(t=>typeof t=="string"),NE=bu(t=>typeof t=="boolean"),Eu=typeof Wa.BigInt=="function"&&typeof Wa.BigInt(0)=="bigint";function Yt(t){var e=t;if(n_(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(DE(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Eu?BigInt(t):t=NE(t)?t?"1":"0":n_(t)?t.trim()||"0":String(t)}var qf=bu(t=>Eu?t>=UE&&t<=BE:t[0]==="-"?i_(t,FE):i_(t,OE)),FE=Number.MIN_SAFE_INTEGER.toString(),UE=Eu?BigInt(Number.MIN_SAFE_INTEGER):void 0,OE=Number.MAX_SAFE_INTEGER.toString(),BE=Eu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function i_(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if(i>r)return!1;if(i<r)return!0}}var C1,kE=typeof Uint8Array.prototype.slice=="function";function Ws(t,e,n){var i=t<0;i&&(t=0-t);var r=t>>>0;return t=(t-r)/4294967296>>>0,i?yp(r,t,e,n):e.call(n,r,t)}function xp(t){var e=C1||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function I1(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Gs(t,e)}function zE(t,e){return Yt(Hs()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Gs(t,e))}function GE(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=I1(t,e))=="number"?n?-t:t:n?"-"+t:t}function P1(t,e){return Hs()?Yt(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Yt(wu(t,e))}function Gs(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Hs()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+r_(n)+r_(t));return n}function r_(t){return t=String(t),"0000000".slice(t.length)+t}function wu(t,e){return 2147483648&e?Hs()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+yp(t,e,Gs):Gs(t,e)}function Xs(t,e,n){if(t.length<16)return Ws(Number(t),e,n);if(Hs())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),r=0,s=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)s*=1e6,(r=1e6*r+Number(t.slice(o,l)))>=4294967296&&(s+=Math.trunc(r/4294967296),r>>>=0),s>>>=0;return i?yp(r,s,e,n):e.call(n,r,s)}function yp(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function Ti(t){return Array.prototype.slice.call(t)}function L1(t){return(function(e,n=`unexpected value ${e}!`){throw Error(n)})(t,"Unknown format requested type for int64")}var Ds=typeof BigInt=="function"?BigInt.asIntN:void 0,cl=typeof BigInt=="function"?BigInt.asUintN:void 0,Ri=Number.isSafeInteger,yl=Number.isFinite,ss=Math.trunc,VE=Yt(0);function $f(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function ii(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function eu(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var HE=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function to(t){switch(typeof t){case"bigint":return!0;case"number":return yl(t);case"string":return HE.test(t);default:return!1}}function Cr(t){if(t!=null){if(!yl(t))throw pl("enum");t|=0}return t}function qs(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return yl(t)?0|t:void 0}function D1(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return yl(t)?t>>>0:void 0}function N1(t,e){if(e??=1024,!to(t))throw pl("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return tu(t);case"bigint":return String(Ds(64,t));default:return Yf(t)}case 1024:switch(n){case"string":return B1(t);case"bigint":return Yt(Ds(64,t));default:return Yt(Ri(t)?t:Yf(t))}case 0:switch(n){case"string":return tu(t);case"bigint":return Yt(Ds(64,t));default:return Mp(t)}default:return L1(e)}}function Uf(t){return t==null?t:N1(t)}function F1(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function U1(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function Mp(t){return t=ss(t),Ri(t)?t:Ws(t,GE)}function O1(t){return(t=ss(t))>=0&&Ri(t)?t:Ws(t,I1)}function Yf(t){return t=ss(t),Ri(t)?String(t):Ws(t,wu)}function s_(t){return(t=ss(t))>=0&&Ri(t)?String(t):Ws(t,Gs)}function tu(t){var e=ss(Number(t));return Ri(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),U1(t)?t:Xs(t,wu))}function B1(t){var e=ss(Number(t));return Ri(e)?Yt(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Hs()?Yt(Ds(64,BigInt(t))):Yt(U1(t)?t:Xs(t,wu)))}function Zf(t){var e=ss(Number(t));return Ri(e)&&e>=0?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),F1(t)?t:Xs(t,Gs))}function nu(t){var e=typeof t;return t==null?t:e==="bigint"?Yt(Ds(64,t)):to(t)?e==="string"?B1(t):Yt(Ri(t)?t:Yf(t)):void 0}function Sp(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Yt(Ds(64,t));if(to(t)){if(e==="string")return tu(t);if(e==="number")return Mp(t)}}function k1(t){if(t==null||typeof t=="string"||t instanceof Qi)return t}function z1(t){if(typeof t!="string")throw Error();return t}function Ar(t){if(t!=null&&typeof t!="string")throw Error();return t}function Sn(t){return t==null||typeof t=="string"?t:void 0}function bp(t,e,n,i){return $a(t)?t:Array.isArray(t)?((i=(n=0|t[Fe])|32&i|2&i)!==n&&an(t,i),new e(t)):(n?2&i?((t=e[e_])||(eo((t=new e).B),t=e[e_]=t),e=t):e=new e:e=void 0,e)}function WE(t,e,n){return e?N1(t,1024):nu(t)??(n?VE:void 0)}function XE(t){return t}var qE={},$E=(function(){try{return Mu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),ul=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},YE=$E?(Object.setPrototypeOf(ul.prototype,Map.prototype),Object.defineProperties(ul.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),ul):class extends Map{constructor(){super()}};function a_(t){return t}function Of(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}var ZE,Ir=class extends YE{constructor(t,e,n=a_,i=a_){super(),this.N=0|t[Fe],this.P=e,this.aa=n,this.pa=this.P?jE:i;for(let r=0;r<t.length;r++){let s=t[r],a=n(s[0],!1,!0),o=s[1];e?o===void 0&&(o=null):o=i(s[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}da(t){return ml(Array.from(super.entries(),t))}clear(){Of(this),super.clear()}delete(t){return Of(this),super.delete(this.aa(t,!0,!1))}entries(){if(this.P){var t=super.keys();t=new Qh(t,KE,this)}else t=super.entries();return t}values(){if(this.P){var t=super.keys();t=new Qh(t,Ir.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.P?super.forEach((n,i,r)=>{t.call(e,r.get(i),i,r)}):super.forEach(t,e)}set(t,e){return Of(this),(t=this.aa(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.pa(e,!0,!0,this.P,!1,this.N))}Ka(t){var e=this.aa(t[0],!1,!0);t=t[1],t=this.P?t===void 0?null:t:this.pa(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.aa(t,!1,!1))}get(t){t=this.aa(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.P;return n?((n=this.pa(e,!1,!0,n,this.Da,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function jE(t,e,n,i,r,s){return t=bp(t,i,n,s),r&&(t=wp(t)),t}function KE(t){return[t,this.get(t)]}function o_(){return ZE||=new Ir(eo([]),void 0,void 0,void 0,qE)}function Au(t){return er?t[er]:void 0}function iu(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}Ir.prototype.toJSON=void 0;var JE,QE,ew,jf=class{};function tw(t,e){e<100||qa(IE,1)}function Tu(t,e,n,i){var r=i!==void 0;i=!!i;var s,a=er;!r&&Qa&&a&&(s=t[a])&&iu(s,tw),a=[];var o=t.length;s=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var u=o&&t[o-1];u!=null&&typeof u=="object"&&u.constructor===Object?s=--o:u=void 0,!c||128&e||r||(l=!0,s=(JE??XE)(s-h,h,t,u,void 0)+h)}e=void 0;for(var d=0;d<o;d++){let f=t[d];if(f!=null&&(f=n(f,i))!=null)if(c&&d>=s){let p=d-h;(e??={})[p]=f}else a[d]=f}if(u)for(let f in u){if((o=u[f])==null||(o=n(o,i))==null)continue;let p;d=+f,c&&!Number.isNaN(d)&&(p=d+h)<s?a[p]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[s]=e),r&&(n=er)&&(t=Au(t))&&t instanceof jf&&(a[n]=(function(f){var p=new jf;return iu(f,(v,g,_)=>{p[g]=Ti(_)}),p.h=f.h,p})(t)),a}function nw(t){return t[0]=gl(t[0]),t[1]=gl(t[1]),t}function gl(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return qf(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Fe];return t.length===0&&1&e?void 0:Tu(t,e,gl)}if($a(t))return G1(t);if(t instanceof Qi){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(y1){for(var n="",i=0,r=e.length-10240;i<r;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),x1(),n=v1[n],i=Array(Math.floor(e.length/3)),r=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var s=e[c],a=e[c+1],o=e[c+2],l=n[s>>2];s=n[(3&s)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+s+a+o}switch(l=0,o=r,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||r;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+r}e=i.join("")}t=t.h=e}return t}return t instanceof Ir?t=t.size!==0?t.da(nw):void 0:void 0}return t}function G1(t){return Tu(t=t.B,0|t[Fe],gl)}function Ns(t,e){return V1(t,e[0],e[1])}function V1(t,e,n,i=0){if(t==null){var r=32;n?(t=[n],r|=128):t=[],e&&(r=-16760833&r|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(r=0|t[Fe],Kg&&1&r)throw Error("rfarr");if(2048&r&&!(2&r)&&(function(){if(Kg)throw Error("carr");qa(PE,5)})(),256&r)throw Error("farr");if(64&r)return(r|i)!==r&&an(t,r|i),t;if(n&&(r|=128,n!==t[0]))throw Error("mid");e:{r|=64;var s=(n=t).length;if(s){var a=s-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&r?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(s=+o)<a&&(n[s+e]=l[o],delete l[o]);r=-16760833&r|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,s-(128&r?0:-1)))>1024)throw Error("spvt");r=-16760833&r|(1023&o)<<14}}}return an(t,64|r|i),t}function iw(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Fe];return t.length===0&&1&n?void 0:l_(t,n,e)}if($a(t))return c_(t);if(t instanceof Ir){if(2&(e=t.N))return t;if(!t.size)return;if(n=eo(t.da()),t.P)for(t=0;t<n.length;t++){let i=n[t],r=i[1];r=r==null||typeof r!="object"?void 0:$a(r)?c_(r):Array.isArray(r)?l_(r,0|r[Fe],!!(32&e)):void 0,i[1]=r}return n}return t instanceof Qi?t:void 0}function l_(t,e,n){return 2&e||(!n||4096&e||16&e?t=no(t,e,!1,n&&!(16&e)):(xl(t,34),4&e&&Object.freeze(t))),t}function Ep(t,e,n){return t=new t.constructor(e),n&&(t.j=zs),t.o=zs,t}function c_(t){var e=t.B,n=0|e[Fe];return On(t,n)?t:Ap(t,e,n)?Ep(t,e):no(e,n)}function H1(t){var e=t.B,n=0|e[Fe];return Ap(t,e,n)?Ep(t,e,!0):new t.constructor(no(e,n,!1))}function no(t,e,n,i){return i??=!!(34&e),t=Tu(t,e,iw,i),i=32,n&&(i|=2),an(t,e=16769217&e|i),t}function wp(t){var e=t.B,n=0|e[Fe];return On(t,n)?Ap(t,e,n)?Ep(t,e,!0):new t.constructor(no(e,n,!1)):t}function io(t){if(t.j!==zs)return!1;var e=t.B;return xl(e=no(e,0|e[Fe]),2048),t.B=e,t.j=void 0,t.o=void 0,!0}function $s(t){if(!io(t)&&On(t,0|t.B[Fe]))throw Error()}function as(t,e){e===void 0&&(e=0|t[Fe]),32&e&&!(4096&e)&&an(t,4096|e)}function Ap(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(an(e,2|n),t.j=zs,!0)}var W1=Yt(0),Jr={};function Ht(t,e,n,i){if((e=tr(t.B,e,void 0,i))!==null||n&&t.o!==zs)return e}function tr(t,e,n,i){if(e===-1)return null;var r=e+(n?0:-1),s=t.length-1;if(!(s<1+(n?0:-1))){if(r>=s){var a=t[s];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(r!==s)return;n=a}}else n=t[r];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[r]=i,i}return n}}function rt(t,e,n,i){$s(t);var r=t.B;return sn(r,0|r[Fe],e,n,i),t}function sn(t,e,n,i,r){var s=n+(r?0:-1),a=t.length-1;if(a>=1+(r?0:-1)&&s>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return s<=a?(t[s]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Fe])>>14&1023||536870912)?i!=null&&(t[a+(r?0:-1)]={[n]:i}):t[s]=i),e)}function X1(t,e){return $a(t=tr(t.B,e))||Array.isArray(t)}function q1(t,e,n){return X1(t,e=j1(t,n)===e?e:-1)}function Ps(t,e,n,i,r){var s=t.B,a=0|s[Fe];i=i&&i!==4?i!==1&&(t?On(t,a):2&a)?1:i:4,r=!!r||i===3,i===2&&io(t)&&(a=0|(s=t.B)[Fe]);var o=(t=Tp(s,e))===is?7:0|t[Fe],l=vp(o,a),c=!(4&l);if(c){let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(an(t,l),2&l&&Object.freeze(t)),$1(t,l,s,a,e,i,c,r)}function $1(t,e,n,i,r,s,a,o){var l=e,c=Ya(e);return c&&s===2&&(t=Ti(t),l=0,e=Fs(e,i),i=sn(n,i,r,t),c=!1),c||(s===1||s===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&an(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&an(t,e))),2&e||!(4096&e||16&e)||as(n,i),t}function Tp(t,e,n){return t=tr(t,e,n),Array.isArray(t)?t:is}function Ya(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function Y1(t){return Su(t,!0)}function Z1(t){t=Ti(t);for(let e=0;e<t.length;e++){let n=t[e]=Ti(t[e]);Array.isArray(n[1])&&(n[1]=eo(n[1]))}return ml(t)}function ka(t,e,n,i){$s(t),sn(t=t.B,0|t[Fe],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function os(t,e,n){if(2&e)throw Error();var i=rs(e),r=Tp(t,n,i),s=r===is?7:0|r[Fe],a=vp(s,e);return(2&a||Ya(a)||16&a)&&(a===s||Ya(a)||an(r,a),r=Ti(r),s=0,a=Fs(a,e),sn(t,e,n,r,i)),(a&=-1549)!==s&&an(r,a),r}function j1(t,e){return Cp(Rp(t=t.B),t,void 0,e)}function Rp(t){if(Qa)return t[il]??(t[il]=new Map);if(il in t)return t[il];var e=new Map;return Object.defineProperty(t,il,{value:e}),e}function K1(t,e,n,i,r){var s=Rp(t),a=Cp(s,t,e,n,r);return a!==i&&(a&&(e=sn(t,e,a,void 0,r)),s.set(n,i)),e}function Cp(t,e,n,i,r){var s=t.get(i);if(s!=null)return s;s=0;for(let a=0;a<i.length;a++){let o=i[a];tr(e,o,r)!=null&&(s!==0&&(n=sn(e,n,s,void 0,r)),s=o)}return t.set(i,s),s}function Ip(t,e,n){var i=0|t[Fe],r=rs(i),s=tr(t,n,r);if($a(s)){if(!On(s))return io(s),s.B;var a=s.B}else Array.isArray(s)&&(a=s,2&i&&eo(a));if(a){let o=0|a[Fe];2&o&&(a=no(a,o))}return(a=Ns(a,e))!==s&&sn(t,i,n,a,r),a}function rw(t,e,n,i,r){var s=!1;if(i=(function(a,o,l,c){return tr(a,o,l,c)})(t,i,r,a=>{var o=bp(a,n,!1,e);return s=o!==a&&o!=null,o}),i!=null)return s&&!On(i)&&as(t,e),i}function Tt(t,e,n,i){var r=t.B,s=0|r[Fe];if((e=rw(r,s,e,n,i))==null)return e;if(!On(t,s=0|r[Fe])){let a=wp(e);a!==e&&(io(t)&&(s=0|(r=t.B)[Fe]),as(r,s=sn(r,s,n,e=a,i)))}return e}function J1(t,e,n,i,r,s,a,o){s=s&&s!==4?s!==1&&(t?On(t,n):2&n)?1:s:4,a=!!a||s===3;var l=!!o&&!(t?On(t,n):2&n);(s===2||l)&&t&&io(t)&&(n=0|(e=t.B)[Fe]);var c=(t=Tp(e,r))===is?7:0|t[Fe],h=vp(c,n);if(o=!(4&h)){var u=t,d=n;let f=!!(2&h);f&&(d|=2);let p=!f,v=!0,g=0,_=0;for(;g<u.length;g++){let w=bp(u[g],i,!1,d);if(w instanceof i){if(!f){let T=On(w);p&&=!T,v&&=T}u[_++]=w}}_<g&&(u.length=_),h|=4,h=v?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(an(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(s===1||s===4&&(2&h||!(16&h)&&32&n)))){for(Ya(h)&&(t=Ti(t),h=Fs(h,n),n=sn(e,n,r,t)),i=t,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=wp(u))&&(i[c]=h);l|=8,an(t,h=l=i.length?4096|l:-4097&l)}return $1(t,h,e,n,r,s,o,a)}function Ys(t,e,n){var i=t.B;return J1(t,i,0|i[Fe],e,n,void 0,!1,!0)}function Q1(t){return t==null&&(t=void 0),t}function qe(t,e,n,i,r){return rt(t,n,i=Q1(i),r),i&&!On(i)&&as(t.B),t}function Tr(t,e,n,i){e:{var r=i=Q1(i);$s(t);let s=t.B,a=0|s[Fe];if(r==null){let o=Rp(s);if(Cp(o,s,a,n)!==e)break e;o.set(n,0)}else a=K1(s,a,n,e);sn(s,a,e,r)}return i&&!On(i)&&as(t.B),t}function Kf(t,e,n){$s(t);var i=t.B,r=0|i[Fe];if(n==null)sn(i,r,e);else{var s=n===is?7:0|n[Fe],a=s,o=Ya(s),l=o||Object.isFrozen(n),c=!0,h=!0;for(let d=0;d<n.length;d++){var u=n[d];o||(u=On(u),c&&=!u,h&&=u)}o||(s=c?13:5,s=h?-4097&s:4096|s),l&&s===a||(n=Ti(n),a=0,s=Fs(s,r)),s!==a&&an(n,s),r=sn(i,r,e,n),2&s||!(4096&s||16&s)||as(i,r)}return t}function Fs(t,e){return-273&(2&e?2|t:-3&t)}function ru(t,e,n,i){$s(t);var r=t.B;t=J1(t,r,0|r[Fe],n,e,2,!0),i=i??new n,t.push(i),e=n=t===is?7:0|t[Fe],(i=On(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&an(t,n),i||as(r)}function ui(t,e,n){return qs(Ht(t,e,n))}function Un(t,e){return Ht(t,e,void 0,ii)??0}function Jf(t,e,n,i){return Tt(t,e,n=j1(t,i)===n?n:-1,void 0)}function Ci(t,e,n){if(n!=null){if(typeof n!="number"||!yl(n))throw pl("int32");n|=0}rt(t,e,n)}function Xh(t,e,n){return rt(t,e,n==null?n:(function(i){if(s??=1024,!to(i))throw pl("uint64");var r=typeof i;switch(s){case 512:switch(r){case"string":return Zf(i);case"bigint":return String(cl(64,i));default:return s_(i)}case 1024:switch(r){case"string":var s=ss(Number(i));return Ri(s)&&s>=0?i=Yt(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=Hs()?Yt(cl(64,BigInt(i))):Yt(F1(i)?i:Xs(i,Gs))),i;case"bigint":return Yt(cl(64,i));default:return Yt(i>=0&&Ri(i)?i:s_(i))}case 0:switch(r){case"string":return Zf(i);case"bigint":return Yt(cl(64,i));default:return O1(i)}default:return L1(s)}})(n))}function He(t,e,n){rt(t,e,n==null?n:$f(n))}function di(t,e,n){ka(t,e,Ar(n),"")}function su(t,e,n){{$s(t);let a=t.B,o=0|a[Fe];if(n==null)sn(a,o,e);else{var i=t=n===is?7:0|n[Fe],r=Ya(t),s=r||Object.isFrozen(n);for(r||(t=0),s||(n=Ti(n),i=0,t=Fs(t,o),s=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,r=0;r<n.length;r++){let l=n[r],c=z1(l);Object.is(l,c)||(s&&(n=Ti(n),i=0,t=Fs(t,o),s=!1),n[r]=c)}t!==i&&(s&&(n=Ti(n),t=Fs(t,o)),an(n,t)),sn(a,o,e,n)}}}function Ru(t,e,n){$s(t),Ps(t,e,Sn,2,!0).push(z1(n))}var Ua=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function Cu(t,e){if(typeof t=="string")return new Ua(M1(t),e);if(Array.isArray(t))return new Ua(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Ua(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Ua(t,!1);if(t.constructor===Qi)return e=_p(t)||new Uint8Array(0),new Ua(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Ua(t,!1);throw Error()}function Pp(t,e){var n=0,i=0,r=0,s=t.j,a=t.h;do{var o=s[a++];n|=(127&o)<<r,r+=7}while(r<32&&128&o);if(r>32)for(i|=(127&o)>>4,r=3;r<32&&128&o;r+=7)i|=(127&(o=s[a++]))<<r;if(Us(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function Lp(t){for(var e=0,n=t.h,i=n+10,r=t.j;n<i;){let s=r[n++];if(e|=s,!(128&s))return Us(t,n),!!(127&e)}throw Error()}function Pr(t){return ev(t,!1)}function ev(t,e){var n=t.j,i=t.h,r=n[i++],s=127&r;if(128&r&&(s|=(127&(r=n[i++]))<<7,128&r&&(s|=(127&(r=n[i++]))<<14,128&r&&(s|=(127&(r=n[i++]))<<21,128&r)))){if(s|=(r=n[i++])<<28,e){if(240&r)throw Error()}else if(128&r&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return Us(t,i),s}function nr(t){return Pr(t)>>>0}function au(t){return Pp(t,P1)}function Qf(t){var e=t.j,n=t.h,i=e[n+0],r=e[n+1],s=e[n+2];return e=e[n+3],Us(t,t.h+4),(i|r<<8|s<<16|e<<24)>>>0}function ou(t){var e=Qf(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function sw(t){return Pr(t)}function Us(t,e){if(t.h=e,e>t.i)throw Error()}function tv(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.i)throw Error();return t.h=e,n}function nv(t,e){if(e==0)return ks();var n=tv(t,e);return t.fa&&t.v?n=t.j.subarray(n,n+e):(t=t.j,n=n===(e=n+e)?new Uint8Array(0):kE?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?ks():new Qi(n,Xa)}var aw=class{constructor(t,e,n,i){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(t,e,n,i)}init(t,e,n,{fa:i=!1,oa:r=!1}={}){this.fa=i,this.oa=r,t&&(t=Cu(t,this.oa),this.j=t.buffer,this.v=t.h,this.o=e||0,this.i=n!==void 0?this.o+n:this.j.length,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},h_=[],Za=0;function iv(t,e,n,i){if(lu.length){let r=lu.pop();return r.C(i),r.h.init(t,e,n,i),r}return new ow(t,e,n,i)}function rv(t){t.h.clear(),t.i=-1,t.j=-1,lu.length<100&&lu.push(t)}function sv(t){var e=t.h;if(e.h==e.i)return!1;t.o=t.h.h;var n=ME?ev(t.h,!0)>>>0:nr(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.i=e,t.j=n,!0}function qh(t){try{switch(t.j){case 0:t.j!=0?qh(t):Lp(t.h);break;case 1:var e=t.h;Us(e,e.h+8);break;case 2:if(t.j!=2)qh(t);else{var n=nr(t.h),i=t.h;Us(i,i.h+n)}break;case 5:var r=t.h;Us(r,r.h+4);break;case 3:av();let s=t.i;try{for(;;){if(!sv(t))throw Error();if(t.j==4){if(t.i!=s)throw Error();break}qh(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Za>0&&Za--}break;default:throw Error()}}catch(s){throw s instanceof RangeError?new SyntaxError:s}}function av(){if(Za>=100)throw new SyntaxError;Za++}function Ml(t,e,n){var i=t.h.i,r=nr(t.h),s=(r=t.h.h+r)-i;if(s<=0&&(t.h.i=r,n(e,t,void 0,void 0,void 0),s=r-t.h.h),s)throw Error();return t.h.h=r,t.h.i=i,e}function Dp(t){var e=nr(t.h),n=tv(t=t.h,e);if(t=t.j,xE){var i,r=t;(i=Ff)||(i=Ff=new TextDecoder("utf-8",{fatal:!0})),e=n+e,r=n===0&&e===r.length?r:r.subarray(n,e);try{var s=i.decode(r)}catch(o){if(zh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),zh=!0}catch{zh=!1}}throw!zh&&(Ff=void 0),o}}else{e=(s=n)+e,n=[];let o,l=null;for(;s<e;){var a=t[s++];a<128?n.push(a):a<224?s>=e?Is():(o=t[s++],a<194||(192&o)!=128?(s--,Is()):n.push((31&a)<<6|63&o)):a<240?s>=e-1?Is():(o=t[s++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[s++]))!=128?(s--,Is()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?s>=e-2?Is():(o=t[s++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[s++]))!=128||(192&(r=t[s++]))!=128?(s--,Is()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&r,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Is(),n.length>=8192&&(l=jg(l,n),n.length=0)}s=jg(l,n)}return s}function Np(t){var e=nr(t.h);return nv(t.h,e)}function Sl(t,e,n){var i=nr(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var ow=class{constructor(t,e,n,i){if(h_.length){let r=h_.pop();r.init(t,e,n,i),t=r}else t=new aw(t,e,n,i);this.h=t,this.o=this.h.h,this.j=this.i=-1,this.C(i)}C({ua:t=!1}={}){this.ua=t}},lu=[];function lw(t,e){return new cu(t,e)}function cw(t,e){return new hu(t,e)}function hw(t){return new cu(4294967295&t,Math.floor(t/4294967296))}var uw,cu=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function dw(t){return new hu(4294967295&t,Math.floor(t/4294967296))}var fw,u_,d_,f_,Bf,p_,rl,Gh,hu=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function ov(t,e,n){return typeof BigInt64Array<"u"?(rl||(rl=new BigInt64Array(1),Gh=new Uint32Array(rl.buffer),rl[0]=BigInt(1),p_=Gh[0]===1),rl[0]=t,new e(Gh[t=p_?0:1],Gh[1-t])):(Bf||(u_=BigInt(Number.MIN_SAFE_INTEGER),d_=BigInt(Number.MAX_SAFE_INTEGER),f_=BigInt(4294967295),Bf=BigInt(32)),t>=u_&&t<=d_?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&f_),Number(t>>Bf))))}function ts(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function _l(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function ro(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function bl(t,e){if(e>=0)ro(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var pw=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function lv(t,e){ts(this,t,e)}function mw(t,e){var n=e>>31;ts(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function ja(t,e){e.length!==0&&(t.i.push(e),t.j+=e.length)}function kn(t,e,n){ro(t.h,8*e+n)}function Fp(t,e){return kn(t,e,2),e=t.h.end(),ja(t,e),e.push(t.j),e}function Up(t,e){var n=e.pop();for(n=t.j+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.j++;e.push(n),t.j++}function cv(t,e,n){if(n!=null)switch(kn(t,e,0),typeof n){case"number":Ws(n,lv,t.h);break;case"bigint":e=ov(n,hu,dw),ts(t.h,e.j,e.h);break;default:e=n?/^-?\d+$/.test(n)?Xs(n,cw):null:fw||=new hu(0,0),ts(t.h,e.j,e.h)}}function El(t,e,n){kn(t,e,2),ro(t.h,n.length),ja(t,t.h.end()),ja(t,n)}function uu(t,e,n,i){n!=null&&(e=Fp(t,e),i(n,t),Up(t,e))}var gw=class{constructor(){this.i=[],this.j=0,this.h=new pw}};function pi(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var Op=pi(),hv=pi(),Bp=pi(),Iu=pi(),kp=pi(),Pu=pi(),_w=pi(),vw=pi(),Lu=pi(),xw=pi(),Du=pi(),zp=pi();function Dr(t,e,n){var i=t.B;er&&er in i&&(i=i[er])&&delete i[e.h],i=rs(0|t.B[Fe]),e.j?e.o(t,e.j,e.h,n,i):e.o(t,e.h,n,i)}var Re=class{constructor(t,e){this.B=V1(t,e,void 0,2048)}toJSON(){return G1(this)}v(){var t=dA,e=this.B,n=t.h,i=er;return Qa&&i&&e[i]?.[n]!=null&&qa(CE,3),e=rs(0|this.B[Fe]),t.j?t.i(this,t.j,t.h,e):t.i(this,t.h,t.defaultValue,e)}};Re.prototype[E1]=T1,Re.prototype.toString=function(){return this.B.toString()};var so=class{constructor(t,e,n){this.h=t,this.j=e,t=Op,this.i=!!t&&n===t||!1}};function Nu(t,e){return new so(t,e,Op)}function uv(t,e,n,i,r){uu(t,n,mv(e,i),r)}var dv,fv,yw=Nu(function(t,e,n,i,r){return t.j===2&&(Ml(t,Ip(e,i,n),r),!0)},uv),Mw=Nu(function(t,e,n,i,r){return t.j===2&&(Ml(t,Ip(e,i,n),r),!0)},uv),Fu=Symbol(),Uu=Symbol(),ep=Symbol(),m_=Symbol(),g_=Symbol();function Zs(t,e,n,i){var r=i[t];if(r)return r;(r={}).Ca=i,r.ba=(function(u){switch(typeof u){case"boolean":return QE||=[0,void 0,!0];case"number":return u>0?void 0:u===0?ew||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var s=i[1],a=1;s&&s.constructor===Object&&(r.extensions=s,typeof(s=i[++a])=="function"&&s.length>0&&(r.va=!0,dv??=s,fv??=i[a+1],s=i[a+=2]));for(var o={};s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)o[s[l]]=s;s=i[++a]}for(l=1;s!==void 0;){let u;typeof s=="number"&&(l+=s,s=i[++a]);var c=void 0;if(s instanceof so?u=s:(u=yw,a--),u?.i){s=i[++a],c=i;var h=a;typeof s=="function"&&(s=s(),c[h]=s),c=s}for(h=l+1,typeof(s=i[++a])=="number"&&s<0&&(h-=s,s=i[++a]);l<h;l++){let d=o[l];c?n(r,l,u,c,d):e(r,l,u,d)}}return i[t]=r}function pv(t){return Array.isArray(t)?t[0]instanceof so?t:[Mw,t]:[t,void 0]}function mv(t,e){return t instanceof Re?t.B:Array.isArray(t)?Ns(t,e):void 0}function Gp(t,e,n,i){var r=n.h;t[e]=i?(s,a,o)=>r(s,a,o,i):r}function Vp(t,e,n,i,r){var s,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||=Zs(Uu,Gp,Vp,i).ba,s||=Hp(i),r)}function Hp(t){var e=t[ep];if(e!=null)return e;var n=Zs(Uu,Gp,Vp,t);return e=n.va?(i,r)=>dv(i,r,n):(i,r)=>{e:{av();try{for(;sv(r)&&r.j!=4;){let d=r.i,f=n[d];if(f==null){let p=n.extensions;if(p){let v=p[d];if(v){let g=bw(v);g!=null&&(f=n[d]=g)}}}if(f==null||!f(r,i,d)){var s=r;let p=s.o;if(qh(s),s.ua)var a=void 0;else{let v=s.h.h-p;s.h.h=p,a=nv(s.h,v)}s=void 0;var o=i,l=d,c=a;c&&((s=o[er]??(o[er]=new jf))[l]??(s[l]=[])).push(c)}}let u=Au(i);u&&(u.h=n.Ca[g_]);var h=!0;break e}catch(u){throw u instanceof RangeError?new SyntaxError:u}finally{Za>0&&Za--}h=void 0}return h},t[ep]=e,t[g_]=Sw.bind(t),e}function Sw(t,e,n,i){var r=this[Uu],s=this[ep],a=Ns(void 0,r.ba),o=Au(t);if(o){var l=!1,c=r.extensions;if(c){if(r=(h,u,d)=>{if(d.length!==0)if(c[u])for(let f of d){h=iv(f);try{l=!0,s(a,h)}finally{rv(h)}}else i?.(t,u,d)},e==null)iu(o,r);else if(o!=null){let h=o[e];h&&r(o,e,h)}if(l){let h=0|t[Fe];if(2&h&&2048&h&&!n?.Qa)throw Error();let u=rs(h),d=(f,p)=>{if(tr(t,f,u)!=null){if(n?.Pa===1)return;throw Error()}p!=null&&(h=sn(t,h,f,p,u)),delete o[f]};e==null?R1(a,0|a[Fe],(f,p)=>{d(f,p)}):d(e,tr(a,e,u))}}}}function bw(t){var e=(t=pv(t))[0].h;if(t=t[1]){let n=Hp(t),i=Zs(Uu,Gp,Vp,t).ba;return(r,s,a)=>e(r,s,a,i,n)}return e}function Ou(t,e,n){t[e]=n.j}function Bu(t,e,n,i){var r,s,a=n.j;t[e]=(o,l,c)=>a(o,l,c,s||=Zs(Fu,Ou,Bu,i).ba,r||=gv(i))}function gv(t){var e=t[m_];if(!e){let n=Zs(Fu,Ou,Bu,t);e=(i,r)=>_v(i,r,n),t[m_]=e}return e}function _v(t,e,n){R1(t,0|t[Fe],(i,r)=>{if(r!=null){var s=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=pv(l))[0].j;if(l=l[1]){let h=gv(l),u=Zs(Fu,Ou,Bu,l).ba;l=a.va?fv(u,h):(d,f,p)=>c(d,f,p,u,h)}else l=c;return a[o]=l}})(n,i);s?s(e,r,i):i<500||qa(Xf,3)}}),(t=Au(t))&&iu(t,(i,r,s)=>{for(ja(e,e.h.end()),i=0;i<s.length;i++)ja(e,_p(s[i])||new Uint8Array(0))})}var Ew=Yt(0);function Nr(t,e,n){if(Array.isArray(e)){var i=0|e[Fe];if(4&i)return e;for(var r=0,s=0;r<e.length;r++){let a=t(e[r]);a!=null&&(e[s++]=a)}return s<r&&(e.length=s),t=1|i,n&&(t=-1537&t|4),t!==i&&an(e,t),n&&2&t&&Object.freeze(e),e}}var vv=(t,e)=>{var n=new gw;_v(t.B,n,Zs(Fu,Ou,Bu,e)),ja(n,n.h.end()),t=new Uint8Array(n.j);var i=(e=n.i).length,r=0;for(let s=0;s<i;s++){let a=e[s];t.set(a,r),r+=a.length}return n.i=[t],t};function en(t,e,n){return new so(t,e,n)}function Fr(t,e,n){return new so(t,e,n)}function fn(t,e,n){sn(t,0|t[Fe],e,n,rs(0|t[Fe]))}var ww=Nu(function(t,e,n,i,r){if(t.j!==2)return!1;if(t=Ti(t=Ml(t,Ns([void 0,void 0],i),r)),r=rs(i=0|e[Fe]),2&i)throw Error();var s=tr(e,n,r);if(s instanceof Ir)2&s.N?((s=s.da()).push(t),sn(e,i,n,s,r)):s.Ka(t);else if(Array.isArray(s)){var a=0|s[Fe];8192&a||an(s,a|=8192),2&a&&sn(e,i,n,s=Z1(s),r),s.push(t)}else sn(e,i,n,ml([t]),r);return!0},function(t,e,n,i,r){if(e instanceof Ir)e.forEach((s,a)=>{uu(t,n,Ns([a,s],i),r)});else if(Array.isArray(e)){for(let s=0;s<e.length;s++){let a=e[s];Array.isArray(a)&&uu(t,n,Ns(a,i),r)}ml(e)}});function xv(t,e,n){(e=ii(e))!=null&&(kn(t,n,5),_l(t.h,xp(e)))}function Wp(t,e,n){(e=Sp(e))!=null&&cv(t,n,e)}function yv(t,e,n){(e=qs(e))!=null&&e!=null&&(kn(t,n,0),bl(t.h,e))}function Mv(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(kn(t,n,0),t.h.h.push(e?1:0))}function Sv(t,e,n){(e=Sn(e))!=null&&El(t,n,_1(e))}function bv(t,e,n,i,r){uu(t,n,mv(e,i),r)}function Xp(t,e,n){(e=k1(e))!=null&&El(t,n,Cu(e,!0).buffer)}function Ev(t,e,n){(e=D1(e))!=null&&e!=null&&(kn(t,n,0),ro(t.h,e))}function wv(t,e,n){(e=qs(e))!=null&&(e=parseInt(e,10),kn(t,n,0),bl(t.h,e))}function Av(t,e,n){return(t.j===5||t.j===2)&&(e=os(e,0|e[Fe],n),t.j==2?Sl(t,ou,e):e.push(ou(t.h)),!0)}function Tv(t,e,n){return t.j===0&&(fn(e,n,au(t.h)),!0)}function Rv(t,e,n){return(t.j===0||t.j===2)&&(e=os(e,0|e[Fe],n),t.j==2?Sl(t,Pr,e):e.push(Pr(t.h)),!0)}function Cv(t,e,n){return t.j===2&&(fn(e,n,(t=Np(t))===ks()?void 0:t),!0)}var __=en(function(t,e,n){if(t.j!==1)return!1;var i=t.h;t=Qf(i);var r=Qf(i);i=2*(r>>31)+1;var s=r>>>20&2047;return t=4294967296*(1048575&r)+t,fn(e,n,s==2047?t?NaN:i*(1/0):s==0?5e-324*i*t:i*Math.pow(2,s-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=ii(e))!=null&&(kn(t,n,1),t=t.h,(n=C1||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),_l(t,e),_l(t,n))},xw),Zt=en(function(t,e,n){return t.j===5&&(fn(e,n,ou(t.h)),!0)},xv,Lu),Aw=Fr(Av,function(t,e,n){if((e=Nr(ii,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(kn(i,r,5),_l(i.h,xp(s)))}},Lu),qp=Fr(Av,function(t,e,n){if((e=Nr(ii,e,!0))!=null&&e.length)for(kn(t,n,2),ro(t.h,4*e.length),n=0;n<e.length;n++)_l(t.h,xp(e[n]))},Lu),Tw=en(function(t,e,n){return t.j===5&&(fn(e,n,(t=ou(t.h))===0?void 0:t),!0)},xv,Lu),sl=en(function(t,e,n){return Tv(t,e,n)},Wp,Pu),kt=en(function(t,e,n){return Tv(t,e,n)},Wp,Pu),Rw=Fr(function(t,e,n){return t.j!==0&&t.j!==2?t=!1:(e=os(e,0|e[Fe],n),t.j==2?Sl(t,au,e):e.push(au(t.h)),t=!0),t},function(t,e,n){if((e=Nr(Sp,e,!1))!=null)for(let i=0;i<e.length;i++)cv(t,n,e[i])},Pu),$h=en(function(t,e,n){return t.j!==0?e=!1:(fn(e,n,(t=au(t.h))===Ew?void 0:t),e=!0),e},Wp,Pu),du=en(function(t,e,n){return t.j!==0?t=!1:(fn(e,n,Pp(t.h,zE)),t=!0),t},function(t,e,n){if(e=(function(i){if(i==null)return i;var r=typeof i;if(r==="bigint")return Yt(cl(64,i));if(to(i)){if(r==="string")return Zf(i);if(r==="number")return O1(i)}})(e),e!=null&&e!=null)switch(kn(t,n,0),typeof e){case"number":Ws(e,lv,t.h);break;case"bigint":n=ov(e,cu,hw),ts(t.h,n.j,n.h);break;default:n=e?/^\d+$/.test(e)?Xs(e,lw):null:uw||=new cu(0,0),ts(t.h,n.j,n.h)}},_w),ht=en(function(t,e,n){return t.j===0&&(fn(e,n,Pr(t.h)),!0)},yv,Iu),v_=Fr(Rv,function(t,e,n){if((e=Nr(qs,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(kn(i,r,0),bl(i.h,s))}},Iu),ao=Fr(Rv,function(t,e,n){if((e=Nr(qs,e,!0))!=null&&e.length){n=Fp(t,n);for(let i=0;i<e.length;i++)bl(t.h,e[i]);Up(t,n)}},Iu),Ls=en(function(t,e,n){return t.j===0&&(fn(e,n,(t=Pr(t.h))===0?void 0:t),!0)},yv,Iu),Ye=en(function(t,e,n){return t.j===0&&(fn(e,n,Lp(t.h)),!0)},Mv,hv),Os=en(function(t,e,n){return t.j===0&&(fn(e,n,(t=Lp(t.h))===!1?void 0:t),!0)},Mv,hv),un=Fr(function(t,e,n){return t.j===2&&(t=Dp(t),os(e,0|e[Fe],n).push(t),!0)},function(t,e,n){if((e=Nr(Sn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&El(i,r,_1(s))}},Bp),Er=en(function(t,e,n){return t.j===2&&(fn(e,n,(t=Dp(t))===""?void 0:t),!0)},Sv,Bp),de=en(function(t,e,n){return t.j===2&&(fn(e,n,Dp(t)),!0)},Sv,Bp),Gt=(function(t,e,n=Op){return new so(t,e,n)})(function(t,e,n,i,r){return t.j===2&&(i=Ns(void 0,i),os(e,0|e[Fe],n).push(i),Ml(t,i,r),!0)},function(t,e,n,i,r){if(Array.isArray(e)){for(let s=0;s<e.length;s++)bv(t,e[s],n,i,r);1&(t=0|e[Fe])||an(e,1|t)}}),bt=Nu(function(t,e,n,i,r,s){if(t.j!==2)return!1;var a=0|e[Fe];return K1(e,a,s,n,rs(a)),Ml(t,e=Ip(e,i,n),r),!0},bv),za=en(function(t,e,n){return t.j===2&&(fn(e,n,Np(t)),!0)},Xp,Du),Iv=Fr(function(t,e,n){return t.j===2&&(t=Np(t),os(e,0|e[Fe],n).push(t),!0)},function(t,e,n){if((e=Nr(k1,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&El(i,r,Cu(s,!0).buffer)}},Du),Pv=en(function(t,e,n){return t.j===0&&(fn(e,n,nr(t.h)),!0)},Ev,kp),Cw=Fr(function(t,e,n){return(t.j===0||t.j===2)&&(e=os(e,0|e[Fe],n),t.j==2?Sl(t,nr,e):e.push(nr(t.h)),!0)},function(t,e,n){if((e=Nr(D1,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(kn(i,r,0),ro(i.h,s))}},kp),Iw=en(function(t,e,n){return t.j===0&&(fn(e,n,(t=nr(t.h))===0?void 0:t),!0)},Ev,kp),Le=en(function(t,e,n){return t.j===0&&(fn(e,n,Pr(t.h)),!0)},wv,zp),Yh=en(function(t,e,n){return t.j===0&&(fn(e,n,(t=Pr(t.h))===0?void 0:t),!0)},wv,zp),Pw=en(function(t,e,n){return t.j!==0?t=!1:(fn(e,n,(function(i){return Pp(i,(r,s)=>{var a=-(1&r);return P1(r=(r>>>1|s<<31)^a,s>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=Sp(e))!=null&&e!=null)switch(kn(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),ts(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),ts(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:Xs(e,mw,t.h)}},vw),tp=class{constructor(e,n){this.h=e,this.j=n,this.i=Tt,this.o=qe,this.defaultValue=void 0}register(){Mu(this)}};function ir(t,e){return new tp(t,e)}function ls(t,e){return(n,i)=>{e:{let s={oa:!0};i&&Object.assign(s,i),n=iv(n,void 0,void 0,s);try{let a=new t,o=a.B;Hp(e)(o,n);var r=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{rv(n)}r=void 0}return r}}function $p(t){return e=>vv(e,t)}function ku(t){return function(){return vv(this,t)}}var Lw=[0,za,Iv,Ye,de],Dw=[0,Er,[0,Yh,[0,$h,Ls],Yh,-1,[0,Le],Yh,-1],en(Cv,Xp,Du)],kf,x_=class extends Re{constructor(t){super(t)}},y_=[0,Er,en(Cv,function(t,e,n){if(e!=null){if(e instanceof Re){let i=e.Ra;return void(i?(e=i(e),e!=null&&El(t,n,Cu(e,!0).buffer)):qa(Xf,3))}if(Array.isArray(e))return void qa(Xf,3)}Xp(t,e,n)},Du)],Nw=[0,1,[0,12,ht,10,Ye],[0,7,[0,ht,-1]]],M_=globalThis.trustedTypes,Fw=class{constructor(t){this.h=t}toString(){return this.h+""}};function S_(t){var e;return kf===void 0&&(kf=(function(){var n=null;if(!M_)return n;try{let i=r=>r;n=M_.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=kf)?e.createScriptURL(t):t,new Fw(t)}function Uw(t,...e){if(e.length===0)return S_(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return S_(n)}var Lv=[0,ht,Le,Ye,-1,ao,Le,-1,Ye,-1],Dv=[0,Le,-1,Ye],Nv=class extends Re{constructor(t){super(t)}},Fv=[0,Ye,de,Ye,Le,-1,Fr(function(t,e,n){return(t.j===0||t.j===2)&&(e=os(e,0|e[Fe],n),t.j==2?Sl(t,sw,e):e.push(Pr(t.h)),!0)},function(t,e,n){if((e=Nr(qs,e,!0))!=null&&e.length){n=Fp(t,n);for(let i=0;i<e.length;i++)bl(t.h,e[i]);Up(t,n)}},zp),de,-1,[0,Ye,-1],Le,Ye,-1,Dv],Ow=class extends Re{constructor(t){super(t)}},Bw=class extends Re{constructor(t){super(t)}},Uv=class extends Re{constructor(t){super(t)}h(){return X1(this,9)}},Ov=[0,3,Ye,-1,2,[0,[2],ht,bt,[0,Pv]],[0,Le,Ye,Le,Ye,Le,4,[0,Ye,de,-1,Ye,ht,-1,Ye],Le,Ye,-4,Le,un,Ye,un,Ye,-1,ht,Ye,-3,[0,Ye,ht],[0,de,ht,-1],[0,Ye],[0,Ye,-1],[0,Ye,ht,-1]],[0,[3,4],de,-1,bt,[0,ht,Le],bt,[0,Le,-2]],[0],de,Ye],Bv=[0,de,-2],b_=class extends Re{constructor(t){super(t)}},kv=[0],kw=class extends Re{constructor(t){super(t)}},zv=[0,ht,Ye,1,Ye,-4],Ii=class extends Re{constructor(t){super(t,2)}},dn={};dn[336783863]=[0,de,Ye,-1,ht,[0,[1,2,3,4,5,6,7,8,9],bt,kv,bt,Fv,bt,Bv,bt,zv,bt,Lv,bt,[0,de,-2],bt,[0,de,Le],bt,Ov,bt,Dv],[0,de],Ye,[0,[1,3],[2,4],bt,[0,ao],-1,bt,[0,un],-1,Gt,[0,de,-1]],de];var E_=[0,$h,-1,Os,-3,$h,ao,Er,Ls,$h,-1,Os,Ls,Os,-2,Er];function Kt(t,e){Ru(t,3,e)}function At(t,e){Ru(t,4,e)}var ri=class extends Re{constructor(t){super(t,500)}C(t){return qe(this,0,7,t)}},dl=[-1,{}],w_=[0,de,1,dl],A_=[0,de,un,dl];function Pi(t,e){ru(t,1,ri,e)}function on(t,e){Ru(t,10,e)}function It(t,e){Ru(t,15,e)}var mi=class extends Re{constructor(t){super(t,500)}C(t){return qe(this,0,1001,t)}},Gv=[-500,Gt,[-500,Er,-1,un,-3,[-2,dn,Ye],Gt,y_,Ls,-1,w_,A_,Gt,[0,Er,Os],Er,E_,Ls,un,987,un],4,Gt,[-500,de,-1,[-1,{}],998,de],Gt,[-500,de,un,-1,[-2,{},Ye],997,un,-1],Ls,Gt,[-500,de,un,dl,998,un],un,Ls,w_,A_,Gt,[0,Er,-1,dl],un,-2,E_,Er,-1,Os,[0,Os,Iw],978,dl,Gt,y_];mi.prototype.h=ku(Gv);var zw=ls(mi,Gv),Gw=class extends Re{constructor(t){super(t)}},Vv=class extends Re{constructor(t){super(t)}h(){return Ys(this,Gw,1)}},Hv=[0,Gt,[0,ht,Zt,de,-1]],zu=ls(Vv,Hv),Vw=class extends Re{constructor(t){super(t)}},Hw=class extends Re{constructor(t){super(t)}},zf=class extends Re{constructor(t){super(t)}i(){return Tt(this,Vw,2)}h(){return Ys(this,Hw,5)}},Wv=ls(class extends Re{constructor(t){super(t)}},[0,un,ao,qp,[0,Le,[0,ht,-3],[0,Zt,-3],[0,ht,-1,[0,Gt,[0,ht,-2]]],Gt,[0,Zt,-1,de,Zt]],de,-1,kt,Gt,[0,ht,Zt],un,kt]),Ww=class extends Re{constructor(t){super(t)}},Ga=ls(class extends Re{constructor(t){super(t)}},[0,Gt,[0,Zt,-4]]),Xw=class extends Re{constructor(t){super(t)}},wl=ls(class extends Re{constructor(t){super(t)}},[0,Gt,[0,Zt,-4]]),qw=class extends Re{constructor(t){super(t)}},$w=[0,ht,-1,qp,Le],Xv=class extends Re{constructor(t){super(t)}};Xv.prototype.h=ku([0,Zt,-4,kt]);var Yw=class extends Re{constructor(t){super(t)}},Zw=ls(class extends Re{constructor(t){super(t)}},[0,Gt,[0,1,ht,de,Hv],kt]),jw=class extends Re{constructor(t){super(t)}},Kw=class extends Re{constructor(t){super(t)}h(){var t=Ht(this,1,void 0,Y1);return t??ks()}},Jw=class extends Re{constructor(t){super(t)}},Zh=[1,2],Qw=ls(class extends Re{constructor(t){super(t)}},[0,Gt,[0,Zh,bt,[0,qp],bt,[0,za],ht,de],kt]),Yp=class extends Re{constructor(t){super(t)}},qv=[0,de,ht,Zt,un,-1],T_=class extends Re{constructor(t){super(t)}},eA=[0,Ye,-1],fu=class extends Re{constructor(t){super(t)}h(){return q1(this,2,Rr)}i(){return Jf(this,Uv,6,Rr)}},Rr=[1,2,3,4,5,6],pu=class extends Re{constructor(t){super(t)}h(){return Ht(this,1,void 0,Y1)!=null}i(){return Sn(Ht(this,2))!=null}},Jt=class extends Re{constructor(t){super(t)}},$v=[0,za,de,[0,ht,kt,-1],[0,du,kt]],Qt=[0,$v,Ye,[0,Rr,bt,zv,bt,Fv,bt,Lv,bt,kv,bt,Bv,bt,Ov],Le],tA=$p(Qt),Gu=class extends Re{constructor(t){super(t)}},Zp=[0,Qt,Zt,-1,ht],nA=ir(502141897,Gu);dn[502141897]=Zp;var iA=ls(class extends Re{constructor(t){super(t)}},[0,[0,Le,-1,Aw,Cw],$w]),Yv=class extends Re{constructor(t){super(t)}},Zv=class extends Re{constructor(t){super(t)}},np=[0,Qt,Zt,[0,Qt],Ye],rA=ir(508968150,Zv);dn[508968150]=[0,Qt,Zp,np,Zt,[0,[0,$v]]],dn[508968149]=np;var Oa=class extends Re{constructor(t){super(t)}i(){return Tt(this,Yp,2)}h(){rt(this,2)}},jv=[0,Qt,qv];dn[478825465]=jv;var sA=class extends Re{constructor(t){super(t)}},Kv=class extends Re{constructor(t){super(t)}},jp=class extends Re{constructor(t){super(t)}},Kp=class extends Re{constructor(t){super(t)}},Jv=class extends Re{constructor(t){super(t)}},R_=[0,Qt,[0,Qt],jv,-1],Qv=[0,Qt,Zt,ht],Jp=[0,Qt,Zt],ex=[0,Qt,Qv,Jp,Zt],aA=ir(479097054,Jv);dn[479097054]=[0,Qt,ex,R_],dn[463370452]=R_,dn[464864288]=Qv;var oA=ir(462713202,Kp);dn[462713202]=ex,dn[474472470]=Jp;var lA=class extends Re{constructor(t){super(t)}},tx=class extends Re{constructor(t){super(t)}},nx=class extends Re{constructor(t){super(t)}},ix=class extends Re{constructor(t){super(t)}},Qp=[0,Qt,Zt,-1,ht],ip=[0,Qt,Zt,Ye];ix.prototype.h=ku([0,Qt,Jp,[0,Qt],Zp,np,Qp,ip]);var rx=class extends Re{constructor(t){super(t)}},cA=ir(456383383,rx);dn[456383383]=[0,Qt,qv];var sx=class extends Re{constructor(t){super(t)}},hA=ir(476348187,sx);dn[476348187]=[0,Qt,eA];var uA=class extends Re{constructor(t){super(t)}},C_=class extends Re{constructor(t){super(t)}},ax=[0,Le,-1],dA=ir(458105876,class extends Re{constructor(t){super(t)}h(){var t=this.B,e=0|t[Fe],n=On(this,e);return t=(function(i,r,s,a){var o=C_;!a&&io(i)&&(s=0|(r=i.B)[Fe]);var l=tr(r,2);if(i=!1,l==null){if(a)return o_();l=[]}else if(l.constructor===Ir){if(!(2&l.N)||a)return l;l=l.da()}else Array.isArray(l)?i=!!(2&l[Fe]):l=[];if(a){if(!l.length)return o_();i||(i=!0,eo(l))}else i&&(i=!1,ml(l),l=Z1(l));return!i&&32&s&&xl(l,32),s=sn(r,s,2,a=new Ir(l,o,WE,void 0)),i||as(r,s),a})(this,t,e,n),!n&&C_&&(t.Da=!0),t}});dn[458105876]=[0,ax,ww,[!0,kt,[0,de,-1,un]],[0,ao,Ye,Le],Ye];var ox=class extends Re{constructor(t){super(t)}},fA=ir(458105758,ox);dn[458105758]=[0,Qt,de,ax];var pA=class extends Re{constructor(t){super(t)}},mA=class extends Re{constructor(t){super(t)}},gA=class extends Re{constructor(t){super(t)}},_A=$p([0,Gt,[0,Yh,Gt,[0,Tw,-1],Os]]),lx=class extends Re{constructor(t){super(t)}},vA=ir(443442058,lx);dn[443442058]=[0,Qt,de,ht,Zt,un,-1,Ye,Zt],dn[514774813]=Qp;var cx=class extends Re{constructor(t){super(t)}},xA=ir(516587230,cx);function rp(t,e){return e=e?H1(e):new Yp,t.displayNamesLocale!==void 0?rt(e,1,Ar(t.displayNamesLocale)):t.displayNamesLocale===void 0&&rt(e,1),t.maxResults!==void 0?Ci(e,2,t.maxResults):"maxResults"in t&&rt(e,2),t.scoreThreshold!==void 0?He(e,3,t.scoreThreshold):"scoreThreshold"in t&&rt(e,3),t.categoryAllowlist!==void 0?su(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&rt(e,4),t.categoryDenylist!==void 0?su(e,5,t.categoryDenylist):"categoryDenylist"in t&&rt(e,5),e}function hx(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function em(t,e=-1,n=""){return{categories:t.map(i=>({index:ui(i,1)??0??-1,score:Un(i,2)??0,categoryName:Sn(Ht(i,3))??""??"",displayName:Sn(Ht(i,4))??""??""})),headIndex:e,headName:n}}function yA(t){var e={classifications:Ys(t,Yw,1).map(n=>em(Tt(n,Vv,4)?.h()??[],ui(n,2)??0,Sn(Ht(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(qf(n)?n=Number(n):(n=Ds(64,n),n=qf(n)?Number(n):String(n)),n):to(n)?typeof n=="number"?Mp(n):tu(n):void 0})(Ht(t,2,void 0,nu))!=null&&(e.timestampMs=hx(Ht(t,2,void 0,nu)??W1)),e}function ux(t){var e=Ps(t,3,ii),n=Ps(t,2,qs),i=Ps(t,1,Sn),r=Ps(t,9,Sn),s={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)s.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:r[a]??""});if((e=Tt(t,zf,4)?.i())&&(s.boundingBox={originX:ui(e,1,Jr)??0,originY:ui(e,2,Jr)??0,width:ui(e,3,Jr)??0,height:ui(e,4,Jr)??0,angle:0}),Tt(t,zf,4)?.h().length)for(let a of Tt(t,zf,4).h())s.keypoints.push({x:Ht(a,1,Jr,ii)??0,y:Ht(a,2,Jr,ii)??0,score:Ht(a,4,Jr,ii)??0,label:Sn(Ht(a,3,Jr))??""});return s}function Al(t){var e=[];for(let n of Ys(t,Xw,1))t={x:Un(n,1)??0,y:Un(n,2)??0,z:Un(n,3)??0,visibility:Un(n,4)??0},Ht(n,5,void 0,ii)!=null&&(t.presence=Un(n,5)??0),e.push(t);return e}function Va(t){var e=[];for(let n of Ys(t,Ww,1))t={x:Un(n,1)??0,y:Un(n,2)??0,z:Un(n,3)??0,visibility:Un(n,4)??0},Ht(n,5,void 0,ii)!=null&&(t.presence=Un(n,5)??0),e.push(t);return e}function I_(t){return Array.from(t,e=>e>127?e-256:e)}function P_(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,r=0;for(let s=0;s<t.length;s++)n+=t[s]*e[s],i+=t[s]*t[s],r+=e[s]*e[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}function L_(t){!t.h&&t.j.length>0&&(t.h=!0,t.j.shift()())}dn[516587230]=[0,Qt,Qp,ip,Zt],dn[518928384]=ip;var MA=class{constructor(){this.h=!1,this.j=[]}};function Ba(t,e,n){n=`wasm${n?"_module":""}_internal`;var i="https://www.gstatic.com/mediapipe/tasks-{task}/1.5.0".replace("{task}",t),r=e==null;return e=r?i:e,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`,...r?{crossOriginStorage:"*"}:{}})}function Bs(t,e=!1){return Ba("vision",t,e)}var es=class{};async function Ha(t,e,n){if(e!==void 0)t={O:t,value:e};else{if(typeof t=="object"&&t!==null&&"wasmLoaderPath"in t&&"wasmBinaryPath"in t)throw Error("Missing required argument after WasmFileset.");t={value:t}}var{O:i,value:r}=t;return{O:i??await n(),value:r}}function D_(t){return rt(new sp,1,Cr(t))}es.forMaskTracker=function(t,e=!1){return Ba("mask_tracker",t??Uw``,e)},es.forVisionTasks=Bs,es.forTextTasks=function(t,e=!1){return Ba("text",t,e)},es.forRetrievalTasks=function(t,e=!1){return Ba("retrieval",t,e)},es.forDecisionTasks=function(t,e=!1){return Ba("decision",t,e)},es.forAudioTasks=function(t,e=!1){return Ba("audio",t,e)};var sp=class extends Re{constructor(t){super(t)}},SA=class extends Re{constructor(t){super(t)}},N_=[0,Le,2,du,-2,kt,Gt,[0,Le,kt]],bA=class extends Re{constructor(t){super(t)}},EA=class extends Re{constructor(t){super(t)}};function ap(t,e){return rt(t,1,Cr(e))}function op(t,e){return rt(t,2,Cr(e))}var lp=class extends Re{constructor(t){super(t)}},mu=[3,4,5,6,7],wA=class extends Re{constructor(t){super(t)}},dx=class extends Re{constructor(t){super(t)}};dx.prototype.h=ku([0,[0,Le,de,-3,Le],[0,mu,Le,-1,bt,[0,Le,de,du],bt,N_,bt,[0,1,N_],bt,[0,Le],bt,[0,Le,de,du]]]);var AA=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,r=this.h&&!i?new AbortController:void 0,s=r&&t.na>0?setTimeout(()=>{r.abort()},t.na):void 0;try{let a=await fetch(t.url,{method:t.Ja,headers:{...t.Ia},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.na&&r?r.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(s)}}},TA=class extends Re{constructor(t){super(t,38)}},F_=[-4,{},Nw,Le,Dw],U_=[0,de,Le,1,de,-1,Le,1,Le,1,kt],O_=[0,Le,de,-2],B_=[0,de,Le],k_=[0,de,Le],z_=[0,Ye,-3],G_=[0,Le,de,-1,kt,ht,-1,de,-5,Gt,[0,de,-4],-1,Ye,[0,Ye,-3],Le],RA=class extends Re{constructor(t){super(t,19)}},CA=$p([-19,{},[0,Le,1,[0,de,-6,kt,ht,de,-1,kt],1,[0,de,1,de,-5],de,-1,[0,Le,de,-8],[0,de,-3],[0,de,Le,de,-2],[0,de,-1,Le,de,-1,Le,de,-1,[0,Gt,[0,de,-1],Ye,de,-5],[0,Le,Ye,ht,-2]],kt,[0,de,-3,kt,ht,de,-1],[0,Le,de,-1],[0,de,-9],[0,de,-6,Le,de,1,de,Ye,Le,-1,Ye,de,-2,Le,de,Le,de,ht,-1],1,[0,Le],1,[0,de,-4],1,U_,[0,[1,2,3,4,5,6],bt,U_,bt,B_,bt,k_,bt,[0,Le],bt,G_,bt,O_],B_,k_,G_,[0,[0,Le,de,-1,kt,ht,-1,de,-4,Gt,[0,de,-4],-1,1,z_],[0,Le,de,-1,kt,ht,-1,de,-4,z_]],O_,[0,de,[0,ht,-3,Le],Le,-2,[0,ht,-1],Ye],4,[0,de,Le,de,-1,kt,Le,de,-1,Le,ht,-1]],Le,Gt,[-38,{},sl,de,Gt,[0,de,-1],za,1,za,[0,un,-1,v_,Rw,-1],de,[0,ht,de,-1],Ye,ht,kt,de,-1,Pw,Lw,sl,za,Le,v_,kt,-1,[0,Le,-1],de,Ye,de,ao,de,-1,__,1,__,F_,Ye,[0,Le,[0,Zt,ht,-2],[0,Zt]],[0,Le,kt],de],sl,Iv,de,-1,sl,Le,-1,[0,Ye,-1,Le,Ye],[0,kt,-1,de],[0,sl,Ye,kt],kt,1,Pv,1,F_]),IA=class{constructor(t){this.j=[],this.o=new AA,this.i=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.j.length===0)t?.();else{var n=this.j;this.j=[],n=(function(i){var r=new RA;return Kf(r=rt(r,2,Cr(1786)),3,i)})(n),n=CA(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",Ja:"POST",na:1e4,body:n,Ma:2,Ia:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.i},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},gu=class{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}};function cp(t,e){var n=new dx;n=qe(n,0,1,t.A),n=qe(n,0,2,e),e=rt(e=new TA,6,Su(n=n.h(),!1)),(t=t.m).error||t.j.push(e)}function V_(t,e){var n={V:e.V-t.i.V,X:e.X-t.i.X,W:e.W-t.i.W,S:e.S-t.i.S,Y:e.Y-t.i.Y,T:e.T,Z:e.Z},i=op(ap(new lp,t.D),1);n=fx(t,n),cp(t,i=Tr(i,4,mu,n)),t.i=e}function fx(t,e){var n=new SA;return t=rt(n,1,Cr(t.F)),t=Xh(t=rt(t,7,Uf(e.S)),5,e.T),t=Xh(t,6,e.Z),e.W>0&&Xh(t,4,e.Y/e.W),e.V!==0&&(n=rt(n=D_(3),2,Uf(e.V)),ru(t,8,sp,n)),e.X!==0&&(e=rt(n=D_(4),2,Uf(e.X)),ru(t,8,sp,e)),t}var PA=class{constructor(t,e,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new gu,this.i=new gu,this.m=new IA(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;case"MaskTracker":return 35;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new wA,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=rt(t,1,Cr(e)),t=rt(t,2,Ar("")),t=rt(t,3,Ar("")),t=rt(t,4,Ar("1.5.0")),t=rt(t,5,Ar("")),this.A=rt(t,6,Cr((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ja(){var t=new EA;t=Xh(t=rt(t,1,Cr(this.F)),3,performance.now()-this.u),cp(this,t=Tr(op(ap(new lp,this.D),0),3,mu,t)),this.o=performance.now()}ka(t){++this.h.V,this.j.set(t,performance.now())}la(t){++this.h.X,this.j.set(t,performance.now())}ma(t){var e=this.j.get(t);if(e!==void 0&&(this.j.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.o+3e4)){for(let[n,i]of this.j.entries())t=n,i<e&&(this.h.S++,this.j.delete(t));e={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),V_(this,e)}}ia(){var t={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};V_(this,t);var e=new bA;e=qe(e,0,2,t=fx(this,t)),cp(this,e=Tr(t=op(ap(new lp,this.D),2),5,mu,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};function px(t,e,n){return new PA(t,e,n)}function mx(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function fl(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function gx(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function Gf(t,e){var n=await fetch(t);if(!n.ok)throw Error(`${e} ${t} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function LA(t,e,n,i,r){if(t=await(async function(s,a,o,l){try{var c=await s.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((s=fl(h))==="TypeError"||s==="SyntaxError")throw h;return void(s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){fl(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(gx(r)),i=!0,await t.close()}catch(s){if(i||typeof t.abort!="function"||await t.abort(s).catch(()=>{}),(r=fl(s))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,s)}}}async function _x(t,e,n,i="Failed to fetch:"){e=e.toLowerCase();var r=mx();if(!r)return Gf(t,i);var s=await(async function(a,o){try{var l=await a.getFileHandle({algorithm:"SHA-256",value:o})}catch(c){if((a=fl(c))==="NotFoundError")return{status:"miss"};if(a==="TypeError"||a==="SyntaxError")throw c;return a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"}}if(!l||typeof l.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await l.getFile()}}catch(c){return(a=fl(c))==="NotFoundError"?{status:"miss"}:(a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"})}})(r,e);return s.status==="unavailable"?Gf(t,i):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(i=await Gf(t,i),await LA(r,t,e,n,i),i)}function tm(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function H_(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",r=>{i(r)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function nm(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Ve(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.l.stringToNewUTF8(e)),t.l._free(e)}function vx(t,e,n){if(!t.l.canvas)throw Error("No OpenGL canvas configured.");if(n?t.l._bindTextureToStream(n):t.l._bindTextureToCanvas(),!(n=t.l.canvas.getContext("webgl2")||t.l.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,r]=nm(e);return!t.i||i===t.l.canvas.width&&r===t.l.canvas.height||(t.l.canvas.width=i,t.l.canvas.height=r),[i,r]}function W_(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let r=0;r<e.length;r++)i[r]=t.l.stringToNewUTF8(e[r]);e=t.l._malloc(4*i.length),t.l.HEAPU32.set(i,e>>2),n(e);for(let r of i)t.l._free(r);t.l._free(e)}function Ki(t,e,n){t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=n}function Qr(t,e,n){var i=[];t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=(r,s,a)=>{s?(n(i,a),i=[]):i.push(r)}}var xx=class{constructor(t,e){this.i=!0,this.l=t,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream=="function",e!==void 0?this.l.canvas=e:tm()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.l.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.l._malloc(n);this.l.HEAPU8.set(t,i),e?this.l._changeBinaryGraph(n,i):this.l._changeTextGraph(n,i),this.l._free(i)}configureAudio(t,e,n,i,r){this.l._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ve(this,i||"input_audio",s=>{Ve(this,r=r||"audio_header",a=>{this.l._configureAudio(s,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.i=t}setAutoRenderToScreen(t){this.l._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.l.gpuOriginForWebTexturesIsBottomLeft=t}ga(t){Ki(this,"__graph_config__",e=>{t(e)}),Ve(this,"__graph_config__",e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(t){this.l.errorListener=t}attachEmptyPacketListener(t,e){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,r){var s=4*t.length;this.j!==s&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(s),this.j=s),this.l.HEAPF32.set(t,this.h/4),Ve(this,i,a=>{this.l._addAudioToInputStream(this.h,e,n,a,r)})}addGpuBufferToStream(t,e,n){Ve(this,e,i=>{var[r,s]=vx(this,t,i);this.l._addBoundTextureToStream(i,r,s,n)})}addBoolToStream(t,e,n){Ve(this,e,i=>{this.l._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Ve(this,e,i=>{this.l._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Ve(this,e,i=>{this.l._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Ve(this,e,i=>{this.l._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Ve(this,e,i=>{this.l._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Ve(this,e,i=>{Ve(this,t,r=>{this.l._addStringToInputStream(r,i,n)})})}addStringRecordToStream(t,e,n){Ve(this,e,i=>{W_(this,Object.keys(t),r=>{W_(this,Object.values(t),s=>{this.l._addFlatHashMapToInputStream(r,s,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Ve(this,n,r=>{Ve(this,e,s=>{var a=this.l._malloc(t.length);this.l.HEAPU8.set(t,a),this.l._addProtoToInputStream(a,t.length,s,r,i),this.l._free(a)})})}addEmptyPacketToStream(t,e){Ve(this,t,n=>{this.l._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Ve(this,e,i=>{var r=this.l._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.l._addBoolVectorEntry(r,s);this.l._addBoolVectorToInputStream(r,i,n)})}addDoubleVectorToStream(t,e,n){Ve(this,e,i=>{var r=this.l._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.l._addDoubleVectorEntry(r,s);this.l._addDoubleVectorToInputStream(r,i,n)})}addFloatVectorToStream(t,e,n){Ve(this,e,i=>{var r=this.l._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.l._addFloatVectorEntry(r,s);this.l._addFloatVectorToInputStream(r,i,n)})}addIntVectorToStream(t,e,n){Ve(this,e,i=>{var r=this.l._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.l._addIntVectorEntry(r,s);this.l._addIntVectorToInputStream(r,i,n)})}addUintVectorToStream(t,e,n){Ve(this,e,i=>{var r=this.l._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.l._addUintVectorEntry(r,s);this.l._addUintVectorToInputStream(r,i,n)})}addStringVectorToStream(t,e,n){Ve(this,e,i=>{var r=this.l._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Ve(this,s,a=>{this.l._addStringVectorEntry(r,a)});this.l._addStringVectorToInputStream(r,i,n)})}addBoolToInputSidePacket(t,e){Ve(this,e,n=>{this.l._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Ve(this,e,n=>{this.l._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Ve(this,e,n=>{this.l._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Ve(this,e,n=>{this.l._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Ve(this,e,n=>{this.l._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Ve(this,e,n=>{Ve(this,t,i=>{this.l._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Ve(this,n,i=>{Ve(this,e,r=>{var s=this.l._malloc(t.length);this.l.HEAPU8.set(t,s),this.l._addProtoToInputSidePacket(s,t.length,r,i),this.l._free(s)})})}addBoolVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.l._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.l._addBoolVectorEntry(i,r);this.l._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.l._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.l._addDoubleVectorEntry(i,r);this.l._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.l._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.l._addFloatVectorEntry(i,r);this.l._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.l._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.l._addIntVectorEntry(i,r);this.l._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.l._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.l._addUintVectorEntry(i,r);this.l._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Ve(this,e,n=>{var i=this.l._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Ve(this,r,s=>{this.l._addStringVectorEntry(i,s)});this.l._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){Ki(this,t,e),Ve(this,t,n=>{this.l._attachBoolListener(n)})}attachBoolVectorListener(t,e){Qr(this,t,e),Ve(this,t,n=>{this.l._attachBoolVectorListener(n)})}attachIntListener(t,e){Ki(this,t,e),Ve(this,t,n=>{this.l._attachIntListener(n)})}attachIntVectorListener(t,e){Qr(this,t,e),Ve(this,t,n=>{this.l._attachIntVectorListener(n)})}attachUintListener(t,e){Ki(this,t,e),Ve(this,t,n=>{this.l._attachUintListener(n)})}attachUintVectorListener(t,e){Qr(this,t,e),Ve(this,t,n=>{this.l._attachUintVectorListener(n)})}attachDoubleListener(t,e){Ki(this,t,e),Ve(this,t,n=>{this.l._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){Qr(this,t,e),Ve(this,t,n=>{this.l._attachDoubleVectorListener(n)})}attachFloatListener(t,e){Ki(this,t,e),Ve(this,t,n=>{this.l._attachFloatListener(n)})}attachFloatVectorListener(t,e){Qr(this,t,e),Ve(this,t,n=>{this.l._attachFloatVectorListener(n)})}attachStringListener(t,e){Ki(this,t,e),Ve(this,t,n=>{this.l._attachStringListener(n)})}attachStringVectorListener(t,e){Qr(this,t,e),Ve(this,t,n=>{this.l._attachStringVectorListener(n)})}attachProtoListener(t,e,n){Ki(this,t,e),Ve(this,t,i=>{this.l._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){Qr(this,t,e),Ve(this,t,i=>{this.l._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.l._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ki(this,t,(i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,r)}),Ve(this,t,i=>{this.l._attachAudioListener(i,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},yx=async(t,e,n,i,r)=>{if(e&&await H_(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var s,a=!1,o=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await H_(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let u=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,r&&r.crossOriginStorage!==void 0&&r.crossOriginStorage!==!1&&!r.instantiateWasm&&!l?.instantiateWasm){let f=r,p=typeof f.locateFile=="function"?v=>f.locateFile(v):void 0;(s=await(async function(v){var g=v.scope===!1?void 0:v.scope;if(g!==void 0&&mx()){if(v.wasmHash){var _=(function(A,M){var m=A?.split(/[?#]/)[0],S=m?.slice(m.lastIndexOf("/")+1),I=S&&/\.m?js$/.test(S)?S.replace(/\.m?js$/,".wasm"):"module.wasm";return M?M(I):A&&m!==void 0?(A=A.slice(m.length),S&&/\.m?js$/.test(S)?`${m.replace(/\.m?js$/,".wasm")}${A}`:`${m.slice(0,m.lastIndexOf("/")+1)}${I}${A}`):I})(v.La,v.locateFile);v=await _x(_,v.wasmHash,g,"Failed to fetch Wasm binary:");var w,T=await WebAssembly.compile(gx(v)),E=!1;return(v=new Promise((A,M)=>{w=M})).catch(()=>{}),{instantiateWasm:(A,M)=>{var m=T;return E||!m||(async()=>{try{let S=await WebAssembly.instantiate(m,A);E||M(S,m)}catch(S){E||w?.(S)}finally{T=w=void 0}})(),{}},Ea:v,cancel(){E=!0,T=w=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:r.crossOriginStorage,wasmHash:h,La:e?.toString(),locateFile:p}))&&(r={...f,...p?{locateFile:p}:{},instantiateWasm:s.instantiateWasm})}l&&r&&(l.locateFile=r.locateFile,r.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=r.mainScriptUrlOrBlob),r.instantiateWasm&&(l.instantiateWasm=r.instantiateWasm));let d=u(l??r);var c=s?await Promise.race([d,s.Ea]):await d}finally{s?.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};function Mx(t){return class extends t{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function Sx(t){return class extends t{Ha(){this.l._registerModelResourcesGraphService()}}}var DA=Mx(Sx(xx)),NA=class extends DA{};async function FA(t,e,n,i){return(function(r,s){s=s.runningMode??"";var a=r.h.ha();r.j=px(r.D(),s,a)})(t=await yx(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function jh(t,e,n,i){return FA(t,e,n,i)}function Vh(t,e,n){try{t.h.l.FS_unlink(`/${n}`)}catch{}t.h.l.FS_createDataFile("/",n,e,!0,!1,!0),hp(t,`/${n}`)}function hp(t,e){var n=Tt(t.baseOptions,pu,1)||new pu;typeof e=="string"?(rt(n,2,Ar(e)),rt(n,1)):e instanceof Uint8Array&&(rt(n,1,Su(e,!1)),rt(n,2)),qe(t.baseOptions,0,1,n)}function X_(t){try{let e=t.K.length;if(e===1)throw Error(t.K[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.K.map(n=>n.message).join(", "))}finally{t.K=[]}}function ze(t,e){t.H=Math.max(t.H,e)}function im(t,e){t.F=new ri,di(t.F,2,"PassThroughCalculator"),Kt(t.F,"free_memory"),At(t.F,"free_memory_unused_out"),on(e,"free_memory"),Pi(e,t.F)}function _u(t,e){Kt(t.F,e),At(t.F,e+"_unused_out")}function rm(t){t.h.addBoolToStream(!0,"free_memory",t.H)}var vu=class{constructor(t){this.h=t,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(t,e=!0,n=!1,i=!1){if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");var r=t.baseOptions?(function(s){var a=s.crossOriginStorage===!1?void 0:s.crossOriginStorage;if(s.modelAssetSha256!==void 0){if(typeof s.modelAssetSha256!="string"||s.modelAssetSha256.length===0)throw Error("baseOptions.modelAssetSha256 must be a non-empty string.");var o=s.modelAssetSha256.toLowerCase()}var l=!!s.modelAssetPath;if(s=!!s.modelAssetBuffer,o!==void 0&&!l)throw Error("baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.");if(a!==void 0){if(s)throw Error("baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.");if(!l)throw Error("baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.");if(o===void 0)throw Error("baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.")}return{wa:o,scope:a}})(t.baseOptions):{};if(e){let s=t.baseOptions||{};if(!(Tt(this.baseOptions,pu,1)?.h()||Tt(this.baseOptions,pu,1)?.i()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(o,l,c=!1){var h=Tt(o.baseOptions,fu,3);if(!h){var u=h=new fu,d=new b_;Tr(u,4,Rr,d)}"delegate"in l&&(l.delegate==="GPU"?(l=h,u=new Nv,Tr(l,2,Rr,u)):(l=h,u=new b_,Tr(l,4,Rr,u))),c&&(c=h.i(),l=h.h()||c?.h()===!0,c=new Uv,l?qe(c,0,9,l=new Bw):qe(c,0,8,l=new Ow),Tr(h,6,Rr,c)),qe(o.baseOptions,0,3,h)})(this,s,i);let a=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return r.scope!==void 0&&r.wa!==void 0?_x(s.modelAssetPath.toString(),r.wa,r.scope).then(o=>{Vh(this,o,a),this.o(),this.J()}):fetch(s.modelAssetPath.toString()).then(o=>{if(o.ok)return o.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${o.status})`)}).then(o=>{Vh(this,new Uint8Array(o),a),this.o(),this.J()});if(s.modelAssetBuffer instanceof Uint8Array)n?Vh(this,s.modelAssetBuffer,a):hp(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(o){for(var l=[],c=0;;){let{done:h,value:u}=await o.read();if(h)break;l.push(u),c+=u.length}if(l.length===0)return new Uint8Array(0);if(l.length===1)return l[0];o=new Uint8Array(c),c=0;for(let h of l)o.set(h,c),c+=h.length;return o})(s.modelAssetBuffer).then(o=>{n?Vh(this,o,a):hp(this,o),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var t;if(this.h.ga(e=>{t=zw(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.K.push(Error(i))}),this.h.Ha(),this.h.setGraph(t,e),this.j?.ja(),this.F=void 0,this.H=0,X_(this)}finishProcessing(t){this.h.finishProcessing(),X_(this),this.j&&t!==void 0&&this.j.ma(t)}close(){this.F=void 0,this.j?.ia(),this.j?.close(),this.h.closeGraph()}};vu.prototype.close=vu.prototype.close;var UA=["shader-f16","subgroups"],OA=["maxBufferSize","maxStorageBufferBindingSize","maxStorageBuffersPerShaderStage","maxComputeWorkgroupStorageSize","maxTextureDimension2D"];async function BA(t){var e=typeof navigator<"u"?navigator.gpu:void 0;t=(function(i){i=[i];var r=globalThis.Module;return typeof r=="object"&&r!=null&&i.push(r),i})(t);var n=t[0].preinitializedWebGPUDevice;if(!n){if(!e)return!1;try{let i=await e.requestAdapter({powerPreference:"high-performance"});if(!i||(function(s){return!!s.isFallbackAdapter||(s=s.info,/swiftshader|llvmpipe|software|lavapipe/i.test(`${s?.vendor??""} ${s?.architecture??""} ${s?.description??""}`))})(i))return!1;e={};let r=i.limits;for(let s of OA){let a=r[s];typeof a=="number"&&(e[s]=a)}if(!(n=await i.requestDevice({requiredFeatures:UA.filter(s=>i.features.has(s)),requiredLimits:e})).adapterInfo&&i.info)try{Object.defineProperty(n,"adapterInfo",{value:i.info,writable:!0,configurable:!0})}catch{}}catch(i){return console.warn("WebGPU device initialization failed:",i),!1}}for(let i of t)i.preinitializedWebGPUDevice=n;return!0}function Bn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}var up=class{constructor(e,n,i,r){this.h=e,this.j=n,this.o=i,this.i=r}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}};function q_(t,e,n){var i=t.h;if(n=Bn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.j,n),n}function $_(t,e){var n=t.h,i=Bn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var r=Bn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.K),n.vertexAttribPointer(t.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var s=Bn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new up(n,i,r,s)}function sm(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function Tl(t,e,n,i){return sm(t,e),t.j||(t.o(),t.H()),n?(t.m||(t.m=$_(t,!0)),n=t.m):(t.F||(t.F=$_(t,!1)),n=t.F),e.useProgram(t.j),n.bind(),t.i(),t=i(),n.h.bindVertexArray(null),t}function ns(t,e,n){return sm(t,e),t=Bn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Vu(t,e,n){sm(t,e),t.D||(t.D=Bn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function am(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var js=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.j=Bn(t.createProgram(),"Failed to create WebGL program"),this.U=q_(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.R=q_(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.j),!t.getProgramParameter(this.j,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.j)}`);this.K=t.getAttribLocation(this.j,"aVertex"),this.J=t.getAttribLocation(this.j,"aTex")}H(){}i(){}close(){if(this.j){let t=this.h;t.deleteProgram(this.j),t.deleteShader(this.U),t.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},kA=class extends js{A(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.u=ns(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=ns(this,t,t.NEAREST)}o(){super.o();var t=this.h;this.I=Bn(t.getUniformLocation(this.j,"backgroundTexture"),"Uniform location"),this.M=Bn(t.getUniformLocation(this.j,"colorMappingTexture"),"Uniform location"),this.L=Bn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.I,1),t.uniform1i(this.M,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}},zA=class extends js{A(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=ns(this,t),t.activeTexture(t.TEXTURE2),this.u=ns(this,t)}o(){super.o();var t=this.h;this.L=Bn(t.getUniformLocation(this.j,"defaultTexture"),"Uniform location"),this.I=Bn(t.getUniformLocation(this.j,"overlayTexture"),"Uniform location"),this.G=Bn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.G,0),t.uniform1i(this.L,1),t.uniform1i(this.I,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}};function wr(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function dp(t){var e=wr(t,1);if(!e){if(e=wr(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=Ka(t);var n=om(t);if(Vu(n,i,bx(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<e.length;++r,s+=4)e[r]=n[s]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function bx(t){var e=wr(t,2);if(!e){let n=Ka(t);e=wx(t);let i=dp(t),r=Ex(t);n.texImage2D(n.TEXTURE_2D,0,r,t.width,t.height,0,n.RED,n.FLOAT,i),fp(t)}return e}function Ka(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=Bn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function Ex(t){if(t=Ka(t),!Hh)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Hh=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Hh=t.R16F}return Hh}function om(t){return t.o||(t.o=new js),t.o}function wx(t){var e=Ka(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=wr(t,2);return n||(n=ns(om(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function fp(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}var Hh,rn=class{constructor(t,e,n,i,r,s,a){this.h=t,this.v=e,this.m=n,this.canvas=i,this.o=r,this.width=s,this.height=a,this.m&&--Y_===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!wr(this,0)}H(){return!!wr(this,1)}D(){return!!wr(this,2)}A(){return(e=wr(t=this,0))||(e=dp(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}u(){return dp(this)}j(){return bx(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=Ka(this),r=om(this);i.activeTexture(i.TEXTURE1),n=ns(r,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let s=Ex(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Vu(r,i,n),Tl(r,i,!1,()=>{wx(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),fp(this)}),am(r),fp(this)}}t.push(n)}return new rn(t,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&Ka(this).deleteTexture(wr(this,2)),Y_=-1}};rn.prototype.close=rn.prototype.close,rn.prototype.clone=rn.prototype.F,rn.prototype.getAsWebGLTexture=rn.prototype.j,rn.prototype.getAsFloat32Array=rn.prototype.u,rn.prototype.getAsUint8Array=rn.prototype.A,rn.prototype.hasWebGLTexture=rn.prototype.D,rn.prototype.hasFloat32Array=rn.prototype.H,rn.prototype.hasUint8Array=rn.prototype.J;var Y_=250,GA={color:"white",lineWidth:4,radius:6};function Vf(t){return{...GA,fillColor:(t=t||{}).color,...t}}function Sr(t,e){return t instanceof Function?t(e):t}function Z_(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function al(t){if(!t.i)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.i}function vl(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function j_(t,e,n){if(e.D())n(e.j());else{let i=e.H()?e.u():e.A();t.o=t.o??new js;let r=vl(t);n((t=new rn([i],e.v,!1,r.canvas,t.o,e.width,e.height)).j()),t.close()}}function K_(t,e,n,i){var r=(function(o){return o.h||(o.h=new kA),o.h})(t),s=vl(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;Tl(r,s,!0,()=>{(function(l,c,h,u){var d=l.h;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,l.u),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),l.G&&(function(f,p){if(f!==p)return!1;f=f.entries(),p=p.entries();for(let[v,g]of f){f=v;let _=g,w=p.next();if(w.done)return!1;let[T,E]=w.value;if(f!==T||_[0]!==E[0]||_[1]!==E[1]||_[2]!==E[2]||_[3]!==E[3])return!1}return!!p.next().done})(l.G,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v);else{l.G=u;let f=Array(1024).fill(0);u.forEach((p,v)=>{if(p.length!==4)throw Error(`Color at index ${v} is not a four-channel value.`);f[4*v]=p[0],f[4*v+1]=p[1],f[4*v+2]=p[2],f[4*v+3]=p[3]}),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(r,e,a,i),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4);var o=r.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function J_(t,e,n,i){var r=vl(t),s=(function(l){return l.j||(l.j=new zA),l.j})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Tl(s,r,!0,()=>{var l=s.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,s.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,s.u),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4),r.bindTexture(r.TEXTURE_2D,null),(l=s.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}var zn=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.i=t,this.v=e):this.v=t}A(t,e){if(t){var n=al(this);e=Vf(e),n.save();var i=n.canvas,r=0;for(let s of t)n.fillStyle=Sr(e.fillColor,{index:r,from:s}),n.strokeStyle=Sr(e.color,{index:r,from:s}),n.lineWidth=Sr(e.lineWidth,{index:r,from:s}),(t=new Path2D).arc(s.x*i.width,s.y*i.height,Sr(e.radius,{index:r,from:s}),0,2*Math.PI),n.fill(t),n.stroke(t),++r;n.restore()}}u(t,e,n){if(t&&e){var i=al(this);n=Vf(n),i.save();var r=i.canvas,s=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=Sr(n.color,{index:s,from:e,to:o}),i.lineWidth=Sr(n.lineWidth,{index:s,from:e,to:o}),i.moveTo(e.x*r.width,e.y*r.height),i.lineTo(o.x*r.width,o.y*r.height)),++s,i.stroke()}i.restore()}}D(t,e){var n=al(this);e=Vf(e),n.save(),n.beginPath(),n.lineWidth=Sr(e.lineWidth,{}),n.strokeStyle=Sr(e.color,{}),n.fillStyle=Sr(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}m(t,e,n=[0,0,0,255]){this.i?(function(i,r,s,a){var o=vl(i);j_(i,r,l=>{K_(i,l,s,a),(l=al(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):K_(this,t.j(),n,e)}F(t,e,n){this.i?(function(i,r,s,a){var o=vl(i);j_(i,r,l=>{J_(i,l,s,a),(l=al(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):J_(this,t.j(),e,n)}close(){this.h?.close(),this.h=void 0,this.j?.close(),this.j=void 0,this.o?.close(),this.o=void 0}};function Ji(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Ax(t){var e=Ji(t,0);if(!e){e=Ja(t);let n=Hu(t),i=new Uint8Array(t.width*t.height*4);Vu(n,e,Kh(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),am(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function Kh(t){var e=Ji(t,2);if(!e){let n=Ja(t);e=Jh(t);let i=Ji(t,1)||Ax(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),hl(t)}return e}function Ja(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.j||(t.j=Bn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.j}function Hu(t){return t.i||(t.i=new js),t.i}function Jh(t){var e=Ja(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Ji(t,2);return n||(n=ns(Hu(t),e),t.h.push(n),t.o=!0),e.bindTexture(e.TEXTURE_2D,n),n}function hl(t){t.j.bindTexture(t.j.TEXTURE_2D,null)}function Q_(t){var e=Ja(t);return Tl(Hu(t),e,!0,()=>(function(n,i){var r=n.canvas;if(r.width===n.width&&r.height===n.height)return i();var s=r.width,a=r.height;return r.width=n.width,r.height=n.height,n=i(),r.width=s,r.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}zn.prototype.close=zn.prototype.close,zn.prototype.drawConfidenceMask=zn.prototype.F,zn.prototype.drawCategoryMask=zn.prototype.m,zn.prototype.drawBoundingBox=zn.prototype.D,zn.prototype.drawConnectors=zn.prototype.u,zn.prototype.drawLandmarks=zn.prototype.A,zn.lerp=function(t,e,n,i,r){return Z_(i*(1-(t-e)/(n-e))+r*(1-(n-t)/(n-e)),i,r)},zn.clamp=Z_;var Mn=class{constructor(t,e,n,i,r,s,a){this.h=t,this.v=e,this.o=n,this.canvas=i,this.i=r,this.width=s,this.height=a,(this.v||this.o)&&--e1===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!Ji(this,0)}m(){return!!Ji(this,1)}D(){return!!Ji(this,2)}H(){return Ax(this)}A(){var t=Ji(this,1);return t||(Kh(this),Jh(this),t=Q_(this),hl(this),this.h.push(t),this.v=!0),t}u(){return Kh(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=Ja(this),r=Hu(this);i.activeTexture(i.TEXTURE1),n=ns(r,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Vu(r,i,n),Tl(r,i,!1,()=>{Jh(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),hl(this)}),am(r),hl(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Kh(this),Jh(this),n=Q_(this),hl(this)}t.push(n)}return new Mn(t,this.m(),this.D(),this.canvas,this.i,this.width,this.height)}close(){this.v&&Ji(this,1).close(),this.o&&Ja(this).deleteTexture(Ji(this,2)),e1=-1}};Mn.prototype.close=Mn.prototype.close,Mn.prototype.clone=Mn.prototype.F,Mn.prototype.getAsWebGLTexture=Mn.prototype.u,Mn.prototype.getAsImageBitmap=Mn.prototype.A,Mn.prototype.getAsImageData=Mn.prototype.H,Mn.prototype.hasWebGLTexture=Mn.prototype.D,Mn.prototype.hasImageBitmap=Mn.prototype.m,Mn.prototype.hasImageData=Mn.prototype.J;var e1=250;function Li(...t){return t.map(([e,n])=>({start:e,end:n}))}var t1,VA=Sx((t1=Mx(xx),class extends t1{get qa(){return this.l}Ba(t,e,n){Ve(this,e,i=>{var[r,s]=vx(this,t,i);this.qa._addBoundTextureAsImageToStream(i,r,s,n)})}sa(t,e){Ki(this,t,e),Ve(this,t,n=>{this.qa._attachImageListener(n)})}ta(t,e){Qr(this,t,e),Ve(this,t,n=>{this.qa._attachImageVectorListener(n)})}})),rr=class extends VA{};async function lm(t,e,n){return jh(t,n.canvas??(tm()?void 0:document.createElement("canvas")),e,n)}async function sr(t,e,n){var{O:i,value:r}=await Ha(e,n,()=>Bs());return lm(t,i,r)}async function ar(t,e,n){var{O:i,value:r}=await Ha(e,n,()=>Bs());return lm(t,i,{baseOptions:{modelAssetBuffer:r}})}async function or(t,e,n){var{O:i,value:r}=await Ha(e,n,()=>Bs());return lm(t,i,{baseOptions:{modelAssetPath:r}})}function Tx(t,e,n,i){if(t.j&&i!==void 0){var r=Tt(t.baseOptions,fu,3);r?.h()||r?.i()?.h()?t.j.la(i):t.j.ka(i)}if(t.ca){if(r=new Xv,n?.regionOfInterest){if(!t.Aa)throw Error("This task doesn't support region-of-interest.");let s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");He(r,1,(s.left+s.right)/2),He(r,2,(s.top+s.bottom)/2),He(r,4,s.right-s.left),He(r,3,s.bottom-s.top)}else He(r,1,.5),He(r,2,.5),He(r,4,1),He(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(He(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[s,a]=nm(e);n=Un(r,4)*s/a,He(r,4,Un(r,3)*a/s),He(r,3,n)}}t.h.addProtoToStream(r.h(),"mediapipe.NormalizedRect",t.ca,i)}t.h.Ba(e,t.za,i??performance.now()),t.finishProcessing(i)}function lr(t,e,n){if(t.L)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Tx(t,e,n,t.H+1)}function cr(t,e,n,i){if(!t.L)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Tx(t,e,n,i)}function xu(t,e,n,i){var r=e.data,s=e.width,a=s*(e=e.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==a)throw Error("Unsupported channel count: "+r.length/a);return t=new rn([r],n,!1,t.h.l.canvas,t.U,s,e),i?t.F():t}var fi=class extends vu{constructor(t,e,n,i){super(t),this.h=t,this.za=e,this.ca=n,this.Aa=i,this.U=new js,this.L=!1}v(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.L=!!t.runningMode&&t.runningMode!=="IMAGE",rt(this.baseOptions,2,eu(this.L))),t.canvas!==void 0&&this.h.l.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.v(t,e,n,i)}close(){this.U.close(),super.close()}};fi.prototype.close=fi.prototype.close;var li=class extends fi{constructor(t,e){super(new rr(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},qe(t=this.i=new Gu,0,1,e=new Jt),He(this.i,2,.5),He(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Tt(this.i,Jt,1)}set baseOptions(t){qe(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&He(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&He(this.i,3,t.minSuppressionThreshold??.3),this.v(t)}u(t,e){return this.m={detections:[]},lr(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},cr(this,t,n,e),this.m}o(){var t=new mi;on(t,"image_in"),on(t,"norm_rect_in"),It(t,"detections");var e=new Ii;Dr(e,nA,this.i);var n=new ri;di(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Kt(n,"IMAGE:image_in"),Kt(n,"NORM_RECT:norm_rect_in"),At(n,"DETECTIONS:detections"),n.C(e),Pi(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=Wv(s),this.m.detections.push(ux(i));ze(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};li.prototype.detectForVideo=li.prototype.A,li.prototype.detect=li.prototype.u,li.prototype.setOptions=li.prototype.C,li.createFromModelPath=function(t,e){return or(li,t,e)},li.createFromModelBuffer=function(t,e){return ar(li,t,e)},li.createFromOptions=function(t,e){return sr(li,t,e)};var cm=Li([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),hm=Li([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),um=Li([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Rx=Li([474,475],[475,476],[476,477],[477,474]),dm=Li([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),fm=Li([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Cx=Li([469,470],[470,471],[471,472],[472,469]),pm=Li([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Ix=[...cm,...hm,...um,...dm,...fm,...pm],Px=Li([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function n1(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var vt=class extends fi{constructor(t,e){super(new rr(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,qe(t=this.i=new Zv,0,1,e=new Jt),this.A=new Yv,qe(this.i,0,3,this.A),this.u=new Gu,qe(this.i,0,2,this.u),Ci(this.u,4,1),He(this.u,2,.5),He(this.A,2,.5),He(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Tt(this.i,Jt,1)}set baseOptions(t){qe(this.i,0,1,t)}C(t){return"numFaces"in t&&Ci(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&He(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&He(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&He(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.v(t)}G(t,e){return n1(this),lr(this,t,e),this.m}I(t,e,n){return n1(this),cr(this,t,n,e),this.m}o(){var t=new mi;on(t,"image_in"),on(t,"norm_rect"),It(t,"face_landmarks");var e=new Ii;Dr(e,rA,this.i);var n=new ri;di(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Kt(n,"IMAGE:image_in"),Kt(n,"NORM_RECT:norm_rect"),At(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),Pi(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,r)=>{for(let s of i)i=wl(s),this.m.faceLandmarks.push(Al(i));ze(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{ze(this,i)}),this.outputFaceBlendshapes&&(It(t,"blendshapes"),At(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,r)=>{if(this.outputFaceBlendshapes)for(let s of i)i=zu(s),this.m.faceBlendshapes.push(em(i.h()??[]));ze(this,r)}),this.h.attachEmptyPacketListener("blendshapes",i=>{ze(this,i)})),this.outputFacialTransformationMatrixes&&(It(t,"face_geometry"),At(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,r)=>{if(this.outputFacialTransformationMatrixes)for(let s of i)(i=Tt(i=iA(s),qw,2))&&this.m.facialTransformationMatrixes.push({rows:ui(i,1)??0??0,columns:ui(i,2)??0??0,data:Ps(i,3,ii).slice()??[]});ze(this,r)}),this.h.attachEmptyPacketListener("face_geometry",i=>{ze(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};vt.prototype.detectForVideo=vt.prototype.I,vt.prototype.detect=vt.prototype.G,vt.prototype.setOptions=vt.prototype.C,vt.createFromModelPath=function(t,e){return or(vt,t,e)},vt.createFromModelBuffer=function(t,e){return ar(vt,t,e)},vt.createFromOptions=function(t,e){return sr(vt,t,e)},vt.FACE_LANDMARKS_LIPS=cm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",vt.FACE_LANDMARKS_LIPS),vt.FACE_LANDMARKS_LEFT_EYE=hm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",vt.FACE_LANDMARKS_LEFT_EYE),vt.FACE_LANDMARKS_LEFT_EYEBROW=um,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",vt.FACE_LANDMARKS_LEFT_EYEBROW),vt.FACE_LANDMARKS_LEFT_IRIS=Rx,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",vt.FACE_LANDMARKS_LEFT_IRIS),vt.FACE_LANDMARKS_RIGHT_EYE=dm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",vt.FACE_LANDMARKS_RIGHT_EYE),vt.FACE_LANDMARKS_RIGHT_EYEBROW=fm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",vt.FACE_LANDMARKS_RIGHT_EYEBROW),vt.FACE_LANDMARKS_RIGHT_IRIS=Cx,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",vt.FACE_LANDMARKS_RIGHT_IRIS),vt.FACE_LANDMARKS_FACE_OVAL=pm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",vt.FACE_LANDMARKS_FACE_OVAL),vt.FACE_LANDMARKS_CONTOURS=Ix,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",vt.FACE_LANDMARKS_CONTOURS),vt.FACE_LANDMARKS_TESSELATION=Px,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",vt.FACE_LANDMARKS_TESSELATION);var mm=Li([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function i1(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function r1(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function s1(t,e=!0){var n=[];for(let r of t){var i=zu(r);t=[];for(let s of i.h())i=e&&ui(s,1)!=null?ui(s,1)??0:-1,t.push({score:Un(s,2)??0,index:i,categoryName:Sn(Ht(s,3))??""??"",displayName:Sn(Ht(s,4))??""??""});n.push(t)}return n}var Gn=class extends fi{constructor(t,e){super(new rr(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],qe(t=this.m=new Jv,0,1,e=new Jt),this.A=new Kp,qe(this.m,0,2,this.A),this.G=new jp,qe(this.A,0,3,this.G),this.u=new Kv,qe(this.A,0,2,this.u),this.i=new sA,qe(this.m,0,3,this.i),Ci(this.u,3,1),He(this.u,2,.5),He(this.A,4,.5),He(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Tt(this.m,Jt,1)}set baseOptions(t){qe(this.m,0,1,t)}C(t){if("numHands"in t&&Ci(this.u,3,t.numHands??1),"minHandDetectionConfidence"in t&&He(this.u,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&He(this.A,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&He(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Oa,n=e,i=rp(t.cannedGesturesClassifierOptions,Tt(this.i,Oa,3)?.i());qe(n,0,2,i),qe(this.i,0,3,e)}else"cannedGesturesClassifierOptions"in t&&Tt(this.i,Oa,3)?.h();return t.customGesturesClassifierOptions?(qe(n=e=new Oa,0,2,i=rp(t.customGesturesClassifierOptions,Tt(this.i,Oa,4)?.i())),qe(this.i,0,4,e)):"customGesturesClassifierOptions"in t&&Tt(this.i,Oa,4)?.h(),this.v(t)}I(t,e){return i1(this),lr(this,t,e),r1(this)}M(t,e,n){return i1(this),cr(this,t,n,e),r1(this)}o(){var t=new mi;on(t,"image_in"),on(t,"norm_rect"),It(t,"hand_gestures"),It(t,"hand_landmarks"),It(t,"world_hand_landmarks"),It(t,"handedness");var e=new Ii;Dr(e,aA,this.m);var n=new ri;di(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Kt(n,"IMAGE:image_in"),Kt(n,"NORM_RECT:norm_rect"),At(n,"HAND_GESTURES:hand_gestures"),At(n,"LANDMARKS:hand_landmarks"),At(n,"WORLD_LANDMARKS:world_hand_landmarks"),At(n,"HANDEDNESS:handedness"),n.C(e),Pi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=wl(s),this.landmarks.push(Al(i));ze(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{ze(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=Ga(s),this.worldLandmarks.push(Va(i));ze(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{ze(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,r)=>{this.gestures.push(...s1(i,!1)),ze(this,r)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{ze(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{this.handedness.push(...s1(i)),ze(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function a1(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}Gn.prototype.recognizeForVideo=Gn.prototype.M,Gn.prototype.recognize=Gn.prototype.I,Gn.prototype.setOptions=Gn.prototype.C,Gn.createFromModelPath=function(t,e){return or(Gn,t,e)},Gn.createFromModelBuffer=function(t,e){return ar(Gn,t,e)},Gn.createFromOptions=function(t,e){return sr(Gn,t,e)},Gn.HAND_CONNECTIONS=mm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Gn.HAND_CONNECTIONS);var Vn=class extends fi{constructor(t,e){super(new rr(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],qe(t=this.i=new Kp,0,1,e=new Jt),this.u=new jp,qe(this.i,0,3,this.u),this.m=new Kv,qe(this.i,0,2,this.m),Ci(this.m,3,1),He(this.m,2,.5),He(this.u,2,.5),He(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Tt(this.i,Jt,1)}set baseOptions(t){qe(this.i,0,1,t)}C(t){return"numHands"in t&&Ci(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&He(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&He(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&He(this.u,2,t.minHandPresenceConfidence??.5),this.v(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],lr(this,t,e),a1(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],cr(this,t,n,e),a1(this)}o(){var t=new mi;on(t,"image_in"),on(t,"norm_rect"),It(t,"hand_landmarks"),It(t,"world_hand_landmarks"),It(t,"handedness");var e=new Ii;Dr(e,oA,this.i);var n=new ri;di(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Kt(n,"IMAGE:image_in"),Kt(n,"NORM_RECT:norm_rect"),At(n,"LANDMARKS:hand_landmarks"),At(n,"WORLD_LANDMARKS:world_hand_landmarks"),At(n,"HANDEDNESS:handedness"),n.C(e),Pi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=wl(s),this.landmarks.push(Al(i));ze(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{ze(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=Ga(s),this.worldLandmarks.push(Va(i));ze(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{ze(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{var s=this.handedness,a=s.push,o=[];for(let l of i){i=zu(l);let c=[];for(let h of i.h())c.push({score:Un(h,2)??0,index:ui(h,1)??0??-1,categoryName:Sn(Ht(h,3))??""??"",displayName:Sn(Ht(h,4))??""??""});o.push(c)}a.call(s,...o),ze(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Vn.prototype.detectForVideo=Vn.prototype.G,Vn.prototype.detect=Vn.prototype.A,Vn.prototype.setOptions=Vn.prototype.C,Vn.createFromModelPath=function(t,e){return or(Vn,t,e)},Vn.createFromModelBuffer=function(t,e){return ar(Vn,t,e)},Vn.createFromOptions=function(t,e){return sr(Vn,t,e)},Vn.HAND_CONNECTIONS=mm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",Vn.HAND_CONNECTIONS);var Lx=Li([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function o1(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function l1(t){try{if(!t.G)return t.i;t.G(t.i)}finally{rm(t)}}function Wh(t,e){t=wl(t),e.push(Al(t))}var gt=class extends fi{constructor(t,e){super(new rr(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,qe(t=this.m=new ix,0,1,e=new Jt),this.M=new jp,qe(this.m,0,2,this.M),this.ya=new lA,qe(this.m,0,3,this.ya),this.u=new Gu,qe(this.m,0,4,this.u),this.I=new Yv,qe(this.m,0,5,this.I),this.A=new tx,qe(this.m,0,6,this.A),this.R=new nx,qe(this.m,0,7,this.R),He(this.u,2,.5),He(this.u,3,.3),He(this.I,2,.5),He(this.A,2,.5),He(this.A,3,.3),He(this.R,2,.5),He(this.M,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Tt(this.m,Jt,1)}set baseOptions(t){qe(this.m,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&He(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&He(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&He(this.I,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&He(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&He(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&He(this.R,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&He(this.M,2,t.minHandLandmarksConfidence??.5),this.v(t)}ea(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,o1(this),lr(this,t,i),l1(this)}xa(t,e,n,i){var r=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,o1(this),cr(this,t,r,e),l1(this)}o(){var t=new mi;on(t,"input_frames_image"),It(t,"pose_landmarks"),It(t,"pose_world_landmarks"),It(t,"face_landmarks"),It(t,"left_hand_landmarks"),It(t,"left_hand_world_landmarks"),It(t,"right_hand_landmarks"),It(t,"right_hand_world_landmarks");var e=new Ii,n=new x_;di(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(r,s){if(s!=null)if(Array.isArray(s))rt(r,2,Tu(s,0,gl));else{if(!(typeof s=="string"||s instanceof Qi||gp(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ka(r,2,Su(s,!1),ks())}})(n,this.m.h());var i=new ri;di(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),ru(i,8,x_,n),Kt(i,"IMAGE:input_frames_image"),At(i,"POSE_LANDMARKS:pose_landmarks"),At(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),At(i,"FACE_LANDMARKS:face_landmarks"),At(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),At(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),At(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),At(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),Pi(t,i),im(this,t),this.h.attachProtoListener("pose_landmarks",(r,s)=>{Wh(r,this.i.poseLandmarks),ze(this,s)}),this.h.attachEmptyPacketListener("pose_landmarks",r=>{ze(this,r)}),this.h.attachProtoListener("pose_world_landmarks",(r,s)=>{var a=this.i.poseWorldLandmarks;r=Ga(r),a.push(Va(r)),ze(this,s)}),this.h.attachEmptyPacketListener("pose_world_landmarks",r=>{ze(this,r)}),this.outputPoseSegmentationMasks&&(At(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),_u(this,"pose_segmentation_mask"),this.h.sa("pose_segmentation_mask",(r,s)=>{this.i.poseSegmentationMasks=[xu(this,r,!0,!this.G)],ze(this,s)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",r=>{this.i.poseSegmentationMasks=[],ze(this,r)})),this.h.attachProtoListener("face_landmarks",(r,s)=>{Wh(r,this.i.faceLandmarks),ze(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",r=>{ze(this,r)}),this.outputFaceBlendshapes&&(It(t,"extra_blendshapes"),At(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(r,s)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(r=zu(r),a.push(em(r.h()??[]))),ze(this,s)}),this.h.attachEmptyPacketListener("extra_blendshapes",r=>{ze(this,r)})),this.h.attachProtoListener("left_hand_landmarks",(r,s)=>{Wh(r,this.i.leftHandLandmarks),ze(this,s)}),this.h.attachEmptyPacketListener("left_hand_landmarks",r=>{ze(this,r)}),this.h.attachProtoListener("left_hand_world_landmarks",(r,s)=>{var a=this.i.leftHandWorldLandmarks;r=Ga(r),a.push(Va(r)),ze(this,s)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",r=>{ze(this,r)}),this.h.attachProtoListener("right_hand_landmarks",(r,s)=>{Wh(r,this.i.rightHandLandmarks),ze(this,s)}),this.h.attachEmptyPacketListener("right_hand_landmarks",r=>{ze(this,r)}),this.h.attachProtoListener("right_hand_world_landmarks",(r,s)=>{var a=this.i.rightHandWorldLandmarks;r=Ga(r),a.push(Va(r)),ze(this,s)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",r=>{ze(this,r)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};gt.prototype.detectForVideo=gt.prototype.xa,gt.prototype.detect=gt.prototype.ea,gt.prototype.setOptions=gt.prototype.C,gt.createFromModelPath=function(t,e){return or(gt,t,e)},gt.createFromModelBuffer=function(t,e){return ar(gt,t,e)},gt.createFromOptions=function(t,e){return sr(gt,t,e)},gt.HAND_CONNECTIONS=mm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",gt.HAND_CONNECTIONS),gt.POSE_CONNECTIONS=Lx,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",gt.POSE_CONNECTIONS),gt.FACE_LANDMARKS_LIPS=cm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",gt.FACE_LANDMARKS_LIPS),gt.FACE_LANDMARKS_LEFT_EYE=hm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",gt.FACE_LANDMARKS_LEFT_EYE),gt.FACE_LANDMARKS_LEFT_EYEBROW=um,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",gt.FACE_LANDMARKS_LEFT_EYEBROW),gt.FACE_LANDMARKS_LEFT_IRIS=Rx,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",gt.FACE_LANDMARKS_LEFT_IRIS),gt.FACE_LANDMARKS_RIGHT_EYE=dm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",gt.FACE_LANDMARKS_RIGHT_EYE),gt.FACE_LANDMARKS_RIGHT_EYEBROW=fm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",gt.FACE_LANDMARKS_RIGHT_EYEBROW),gt.FACE_LANDMARKS_RIGHT_IRIS=Cx,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",gt.FACE_LANDMARKS_RIGHT_IRIS),gt.FACE_LANDMARKS_FACE_OVAL=pm,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",gt.FACE_LANDMARKS_FACE_OVAL),gt.FACE_LANDMARKS_CONTOURS=Ix,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",gt.FACE_LANDMARKS_CONTOURS),gt.FACE_LANDMARKS_TESSELATION=Px,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",gt.FACE_LANDMARKS_TESSELATION);var ci=class extends fi{constructor(t,e){super(new rr(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},qe(t=this.i=new rx,0,1,e=new Jt)}D(){return"ImageClassifier"}get baseOptions(){return Tt(this.i,Jt,1)}set baseOptions(t){qe(this.i,0,1,t)}C(t){return qe(this.i,0,2,rp(t,Tt(this.i,Yp,2))),this.v(t)}u(t,e){return this.m={classifications:[]},lr(this,t,e),this.m}A(t,e,n){return this.m={classifications:[]},cr(this,t,n,e),this.m}o(){var t=new mi;on(t,"input_image"),on(t,"norm_rect"),It(t,"classifications");var e=new Ii;Dr(e,cA,this.i);var n=new ri;di(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Kt(n,"IMAGE:input_image"),Kt(n,"NORM_RECT:norm_rect"),At(n,"CLASSIFICATIONS:classifications"),n.C(e),Pi(t,n),this.h.attachProtoListener("classifications",(i,r)=>{this.m=yA(Zw(i)),ze(this,r)}),this.h.attachEmptyPacketListener("classifications",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ci.prototype.classifyForVideo=ci.prototype.A,ci.prototype.classify=ci.prototype.u,ci.prototype.setOptions=ci.prototype.C,ci.createFromModelPath=function(t,e){return or(ci,t,e)},ci.createFromModelBuffer=function(t,e){return ar(ci,t,e)},ci.createFromOptions=function(t,e){return sr(ci,t,e)};var ni=class extends fi{constructor(t,e){super(new rr(t,e),"image_in","norm_rect",!0),this.i=new sx,this.embeddings={embeddings:[]},qe(t=this.i,0,1,e=new Jt)}D(){return"ImageEmbedder"}get baseOptions(){return Tt(this.i,Jt,1)}set baseOptions(t){qe(this.i,0,1,t)}C(t){var e=this.i,n=Tt(this.i,T_,2);return n=n?H1(n):new T_,t.l2Normalize!==void 0?rt(n,1,eu(t.l2Normalize)):"l2Normalize"in t&&rt(n,1),t.quantize!==void 0?rt(n,2,eu(t.quantize)):"quantize"in t&&rt(n,2),qe(e,0,2,n),this.v(t)}m(t,e){return lr(this,t,e),this.embeddings}u(t,e,n){return cr(this,t,n,e),this.embeddings}o(){var t=new mi;on(t,"image_in"),on(t,"norm_rect"),It(t,"embeddings_out");var e=new Ii;Dr(e,hA,this.i);var n=new ri;di(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Kt(n,"IMAGE:image_in"),Kt(n,"NORM_RECT:norm_rect"),At(n,"EMBEDDINGS:embeddings_out"),n.C(e),Pi(t,n),this.h.attachProtoListener("embeddings_out",(i,r)=>{i=Qw(i),this.embeddings=(function(s){return{embeddings:Ys(s,Jw,1).map(a=>{var o={headIndex:ui(a,3)??0??-1,headName:Sn(Ht(a,4))??""??""};if(q1(a,1,Zh))a=Ps(a=Jf(a,jw,1,Zh),1,ii),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Jf(a,Kw,2,Zh)?.h()?.j()??l}return o}),timestampMs:hx(Ht(s,2,void 0,nu)??W1)}})(i),ze(this,r)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ni.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=P_(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=P_(I_(t.quantizedEmbedding),I_(e.quantizedEmbedding))}return t},ni.prototype.embedForVideo=ni.prototype.u,ni.prototype.embed=ni.prototype.m,ni.prototype.setOptions=ni.prototype.C,ni.createFromModelPath=function(t,e){return or(ni,t,e)},ni.createFromModelBuffer=function(t,e){return ar(ni,t,e)},ni.createFromOptions=function(t,e){return sr(ni,t,e)};var pp=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function HA(t){var e=(function(n){return Ys(n,ri,1)})(t.ga()).filter(n=>(Sn(Ht(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Tt(e[0],Ii,7)?.v()?.h()??new Map).forEach((n,i)=>{t.u[Number(i)]=Sn(Ht(n,1))??""})}function c1(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function h1(t){try{let e=new pp(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{rm(t)}}pp.prototype.close=pp.prototype.close;var Hn=class extends fi{constructor(t,e){super(new rr(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new ox,this.I=new uA,qe(this.i,0,3,this.I),qe(t=this.i,0,1,e=new Jt)}D(){return"ImageSegmenter"}get baseOptions(){return Tt(this.i,Jt,1)}set baseOptions(t){qe(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?rt(this.i,2,Ar(t.displayNamesLocale)):"displayNamesLocale"in t&&rt(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.v(t)}J(){HA(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,c1(this),lr(this,t,i),h1(this)}G(t,e,n,i){var r=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,c1(this),cr(this,t,r,e),h1(this)}A(){return this.u}o(){var t=new mi;on(t,"image_in"),on(t,"norm_rect");var e=new Ii;Dr(e,fA,this.i);var n=new ri;di(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Kt(n,"IMAGE:image_in"),Kt(n,"NORM_RECT:norm_rect"),n.C(e),Pi(t,n),im(this,t),this.outputConfidenceMasks&&(It(t,"confidence_masks"),At(n,"CONFIDENCE_MASKS:confidence_masks"),_u(this,"confidence_masks"),this.h.ta("confidence_masks",(i,r)=>{this.confidenceMasks=i.map(s=>xu(this,s,!0,!this.m)),ze(this,r)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],ze(this,i)})),this.outputCategoryMask&&(It(t,"category_mask"),At(n,"CATEGORY_MASK:category_mask"),_u(this,"category_mask"),this.h.sa("category_mask",(i,r)=>{this.categoryMask=xu(this,i,!1,!this.m),ze(this,r)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,ze(this,i)})),It(t,"quality_scores"),At(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,r)=>{this.qualityScores=i,ze(this,r)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Hn.prototype.getLabels=Hn.prototype.A,Hn.prototype.segmentForVideo=Hn.prototype.G,Hn.prototype.segment=Hn.prototype.segment,Hn.prototype.setOptions=Hn.prototype.C,Hn.createFromModelPath=function(t,e){return or(Hn,t,e)},Hn.createFromModelBuffer=function(t,e){return ar(Hn,t,e)},Hn.createFromOptions=function(t,e){return sr(Hn,t,e)};var WA={0:0,1:1,2:2,3:3};function Hf(){return tm()?void 0:document.createElement("canvas")}var Wn=class extends vu{constructor(t,e){super(new NA(t,e)),this.u=new js,this.delegate="CPU",this.i=0,this.baseOptions=new Jt,this.A=this.m=0}D(){return"InteractiveSegmenter"}get l(){return this.h.l}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.v(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=nm(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ga:s,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(s%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${s} is not a multiple of the number of pixels (${a*o}).`);if((s/=a*o)!==4&&s!==3&&s!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${s}. Expected 1, 3, or 4.`);return s})({Ga:t.length,width:e,height:n});var r=this.l._malloc(t.length);if(this.l.HEAPU8.set(t,r),this.m=r,!this.l._interactive_segmenter_set_image(this.i,r,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(l){l=l.map(({isCompleted:h,brushMode:u,point:d})=>{u=WA[u]??0,d=d.map(({x:p,y:v})=>{var g=new pA;return ka(g,1,p==null?p:$f(p),0),ka(g,2,v==null?v:$f(v),0),g});var f=new mA;return ka(f,3,eu(h),!1),ka(f,1,Cr(u),0),Kf(f,2,d),f});var c=new gA;return Kf(c,1,l),_A(c)})(t);t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t);var n=this.l._malloc(12),i=n+4,r=n+8,s=0,a=this.A++;try{if(this.j&&(this.delegate==="GPU"?this.j.la(a):this.j.ka(a)),(s=this.l._interactive_segmenter_segment(this.i,t,e.length,n,i,r))===0)throw Error("Segmentation failed.");this.j?.ma(a);let l=this.l.HEAPU32[n/4],c=this.l.HEAPU32[i/4];var o=new Float32Array(this.l.HEAPU8.buffer,s,this.l.HEAPU32[r/4]/4);let h=new Float32Array(o);if(o=l*c,(h instanceof Uint8Array||h instanceof Float32Array)&&h.length!==o)throw Error("Unsupported channel count: "+h.length/o);return new rn([h],!0,!1,this.h.l.canvas??void 0,this.u,l,c)}finally{t!==0&&this.l._free(t),n!==0&&this.l._free(n),s!==0&&this.l._free(s)}}o(){this.i!==0&&(this.j?.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var t=new fu;if(this.delegate==="GPU"){var e=new Nv;Tr(t,2,Rr,e)}else Ci(e=new kw,1,4),Tr(t,1,Rr,e);if(qe(this.baseOptions,0,3,t),t=tA(this.baseOptions),e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e),this.i=this.l._interactive_segmenter_create(e,t.length),this.l._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.j?.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};async function XA(t){var e=t.modelAssetBuffer;if(t=t.modelAssetPath,e&&t)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer.");if(e instanceof Uint8Array)return e;if(e)return(async function(n){for(var i=[],r=0;;){let{done:s,value:a}=await n.read();if(s)break;i.push(a),r+=a.byteLength}n=new Uint8Array(r),r=0;for(let s of i)n.set(s,r),r+=s.byteLength;return n})(e);if(!t)throw Error("Specify either baseOptions.modelAssetPath or modelAssetBuffer.");if(!(e=await fetch(t.toString())).ok)throw Error(`Failed to fetch model (${e.status}): ${t}`);return new Uint8Array(await e.arrayBuffer())}function Vs(t,e){if(!Number.isInteger(e)||e<=0||e>2**31-1)throw Error(`Cannot allocate ${e} bytes of Wasm memory.`);if(!(t=t._malloc(e)))throw Error(`Failed to allocate ${e} bytes of Wasm memory.`);return t}function ol(t){if(!Number.isInteger(t)||t<-(2**31)||t>2**31-1)throw Error(`The object id must be a 32-bit integer, got ${t}.`)}async function Wf(t,e){var n=e.baseOptions??{},i=(function(u){if((u=u??"GPU")!=="CPU"&&u!=="GPU")throw Error(`Unsupported delegate: ${String(u)}`);return u})(n.delegate),r=e.gpuOptions?.device,s=(function(u){switch(u){case"NONE":return 0;case"OBJECT_MASKS":return 1;case"CATEGORY_MASK":return 2;default:throw Error(`Unsupported maskType: ${u}`)}})(e.maskType??"OBJECT_MASKS"),a=e.maskColors??[];for(var o of a)if(o.length!==4)throw Error("Each maskColors entry must be [r, g, b, a].");if((n=await XA(n)).byteLength===0)throw Error("The model asset is empty.");(o=await yx($t,t.wasmLoaderPath,null,null,{locateFile:u=>u.endsWith(".wasm")?t.wasmBinaryPath.toString():u})).delegate=i,o.i=px("MaskTracker","VIDEO",o.ha());var l=o.h,c=0,h=0;try{if(i==="GPU"&&r)l.preinitializedWebGPUDevice=r;else if(i==="GPU"){let d=l.preinitializedWebGPUDevice!==void 0;if(!await BA(l))throw Error("The GPU delegate needs WebGPU on a hardware GPU, which is not available.");d||(o.u=l.preinitializedWebGPUDevice??null)}if(c=Vs(l,n.byteLength),l.HEAPU8.set(n,c),a.length>0)for(h=Vs(l,4*a.length*4),r=0;r<a.length;++r)l.HEAPF32.set(a[r],(h>>2)+4*r);let u=await l.ccall("mask_tracker_create","number","number number number number number number number".split(" "),[c,n.byteLength,i==="GPU"?1:0,s,e.enableRoiTracking===!1?0:1,h,a.length],{async:!0});if(!u)throw Error(`MaskTracker.create failed: ${gm(o)}`);return o.handle=u,o.i.ja(),o}catch(u){try{o.i.close()}finally{Dx(o)}throw u}finally{c&&l._free(c),h&&l._free(h)}}function gm(t,e=0){return t.D.splice(e).join(" ")||"Unknown error"}function Dx(t){var e=t.u;e&&(t.u=null,(t=t.h).preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),t=typeof(t=globalThis.Module)=="object"&&t!==null?t:null,t?.preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),e.destroy())}function yu(t,e,n,i,r){var s=t.D.length;if(n=t.h.ccall(n,"number",i,r),t=gm(t,s),!n)throw Error(`${e} failed: ${t}`)}function br(t){if(!t.handle||t.m)throw Error("MaskTracker is closed.")}function u1(t,e,n,i,r){var s=r.positivePoints??[],a=r.negativePoints??[],o=s.length+a.length,l=0;try{if(o>0){let h=(l=Vs(t.h,3*o*4))>>2;for(let u=0;u<s.length;++u)t.h.HEAPF32[h]=s[u].x,t.h.HEAPF32[h+1]=s[u].y,t.h.HEAPF32[h+2]=1,h+=3;for(s=0;s<a.length;++s)t.h.HEAPF32[h]=a[s].x,t.h.HEAPF32[h+1]=a[s].y,t.h.HEAPF32[h+2]=0,h+=3}let c=r.box;yu(t,e,n,"number number number number number number number number number".split(" "),[t.handle,i,l,o,c?1:0,c?c.left:0,c?c.top:0,c?c.right:0,c?c.bottom:0])}finally{l&&t.h._free(l)}}function d1(t,e,n,i,r){var s=r.positiveStrokes??[];r=r.negativeStrokes??[];var a=[...s,...r],o=0;for(var l of a)o+=l.points.length;var c=l=0;try{a.length>0&&(l=Vs(t.h,4*a.length)),o>0&&(c=Vs(t.h,2*o*4)),o=c>>2;for(let h=0;h<a.length;++h){let u=a[h].points;t.h.HEAP32[(l>>2)+h]=u.length;for(let d of u)t.h.HEAPF32[o]=d.x,t.h.HEAPF32[o+1]=d.y,o+=2}yu(t,e,n,"number number number number number number".split(" "),[t.handle,i,c,l,s.length,r.length])}finally{l&&t.h._free(l),c&&t.h._free(c)}}function f1(t){if(!t.H){t.H=!0;try{if(t.j&&(t.h._free(t.j),t.j=0,t.F=0),t.handle){let e=t.handle;t.handle=0,t.h.ccall("mask_tracker_close",null,["number"],[e])}}finally{try{t.i?.ia(),t.i?.close()}finally{Dx(t)}}}}Wn.prototype.close=Wn.prototype.close,Wn.prototype.segment=Wn.prototype.segment,Wn.prototype.setImage=Wn.prototype.G,Wn.prototype.setOptions=Wn.prototype.C,Wn.createFromModelPath=async function(t,e){var{O:n,value:i}=await Ha(t,e,()=>Bs());return jh(Wn,Hf(),n,{baseOptions:{modelAssetPath:i}})},Wn.createFromModelBuffer=async function(t,e){var{O:n,value:i}=await Ha(t,e,()=>Bs());return jh(Wn,Hf(),n,{baseOptions:{modelAssetBuffer:i}})},Wn.createFromOptions=async function(t,e){var{O:n,value:i}=await Ha(t,e,()=>Bs());return t=i.canvas??Hf(),jh(Wn,t,n,i)};var $t=class{constructor(t){this.handle=0,this.delegate="GPU",this.J=0,this.u=null,this.U=new MA,this.H=this.m=this.A=!1,this.F=this.j=0,this.v=this.o=null,this.D=[],this.h=t,this.h.errorListener=(e,n)=>{this.D.push(n)}}G(t,e){br(this),ol(t),u1(this,`addObject(${t})`,"mask_tracker_add_object",t,e)}L(t,e){br(this),ol(t),d1(this,`addObjectFromStrokes(${t})`,"mask_tracker_add_object_from_strokes",t,e)}ca(t,e){br(this),ol(t),u1(this,`updateObject(${t})`,"mask_tracker_update_object",t,e)}ea(t,e){br(this),ol(t),d1(this,`updateObjectFromStrokes(${t})`,"mask_tracker_update_object_from_strokes",t,e)}M(){return br(this),this.h.ccall("mask_tracker_supports_strokes","number",["number"],[this.handle])!==0}I(t){br(this),ol(t),yu(this,`removeObject(${t})`,"mask_tracker_remove_object",["number","number"],[this.handle,t])}K(){br(this),yu(this,"reset()","mask_tracker_reset",["number"],[this.handle])}async R(t,e){if(br(this),!Number.isFinite(e)||Math.abs(e)>Number.MAX_SAFE_INTEGER)throw Error(`timestampMs must be a finite number, got ${e}.`);var n=(function(a,o){if(typeof ImageData<"u"?o instanceof ImageData:"data"in o)return o;var l=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoWidth:o.width,c=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoHeight:o.height;if(l<=0||c<=0)throw Error("Input video/canvas has zero dimensions.");if(!a.o)if(typeof document<"u"){var h=document.createElement("canvas");a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}else{if(typeof OffscreenCanvas>"u")throw Error("Canvas is not supported in this environment.");h=new OffscreenCanvas(l,c),a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}if(a.o.width===l&&a.o.height===c||(a.o.width=l,a.o.height=c),!a.v)throw Error("Failed to obtain 2D canvas context.");return a.v.clearRect(0,0,l,c),a.v.drawImage(o,0,0,l,c),a.v.getImageData(0,0,l,c)})(this,t);t=n.width;var i=n.height,r=n.data,s=r.byteLength;if(!(r instanceof Uint8ClampedArray)||t<=0||i<=0||s!==t*i*4)throw Error("The input image must hold 8-bit RGBA pixels.");return await(async function(a,o){return new Promise((l,c)=>{a.j.push(()=>{o().then(l,c).finally(()=>{a.h=!1,L_(a)})}),L_(a)})})(this.U,()=>(async function(a,o,l){br(a);var c=o.width,h=o.height,u=(o=o.data).byteLength;u>a.F&&(a.j&&(a.h._free(a.j),a.j=0,a.F=0),a.j=Vs(a.h,u),a.F=u),a.h.HEAPU8.set(o,a.j),a.A=!0;try{var d=a.J++;a.delegate==="GPU"?a.i?.la(d):a.i?.ka(d);try{var f=await a.h.ccall("mask_tracker_track_for_video","number","number number number number number number".split(" "),[a.handle,a.j,u,c,h,l],{async:!0})}catch(E){throw a.D.length=0,E}if(!f)throw Error(`trackForVideo() failed: ${gm(a)}`);a.D.length=0,a.i?.ma(d);let p=a.h.ccall("mask_tracker_result_object_count","number",["number"],[a.handle]),v=a.h.ccall("mask_tracker_result_mask_width","number",["number"],[a.handle]),g=a.h.ccall("mask_tracker_result_mask_height","number",["number"],[a.handle]),_=Vs(a.h,28);c=_+4,h=[];try{for(d=0;d<p;++d){if(!a.h.ccall("mask_tracker_result_object_meta","number",["number","number","number","number"],[a.handle,d,_,c]))throw Error(`trackForVideo() failed to read object ${d}.`);f=c>>2;let E,A=a.h.ccall("mask_tracker_result_object_mask_ptr","number",["number","number"],[a.handle,d]);if(A&&v>0&&g>0){let M=new Uint8ClampedArray(v*g*4);M.set(a.h.HEAPU8.subarray(A,A+M.length)),E=new ImageData(M,v,g)}h.push({id:a.h.HEAP32[_>>2],score:a.h.HEAPF32[f],iouPrediction:a.h.HEAPF32[f+1],boundingBox:{left:a.h.HEAPF32[f+2],top:a.h.HEAPF32[f+3],right:a.h.HEAPF32[f+4],bottom:a.h.HEAPF32[f+5]},mask:E})}}finally{a.h._free(_)}let w,T=a.h.ccall("mask_tracker_result_category_mask_ptr","number",["number"],[a.handle]);if(T&&v>0&&g>0){let E=new Uint8ClampedArray(v*g*4);E.set(a.h.HEAPU8.subarray(T,T+E.length)),w=new ImageData(E,v,g)}return{objects:h,categoryMask:w,timestampMs:l}}finally{if(a.A=!1,a.m)try{f1(a)}catch(p){console.error("MaskTracker.close() failed:",p)}}})(this,n,e))}close(){this.m||(this.m=!0,this.A||f1(this))}ha(){if(typeof this.h._mediapipeLoggerGetEncodedApiKey=="function")try{let t=this.h._mediapipeLoggerGetEncodedApiKey();return t?atob(this.h.UTF8ToString(t)):void 0}catch{}}};$t.prototype.close=$t.prototype.close,$t.prototype.trackForVideo=$t.prototype.R,$t.prototype.reset=$t.prototype.K,$t.prototype.removeObject=$t.prototype.I,$t.prototype.supportsStrokes=$t.prototype.M,$t.prototype.updateObjectFromStrokes=$t.prototype.ea,$t.prototype.updateObject=$t.prototype.ca,$t.prototype.addObjectFromStrokes=$t.prototype.L,$t.prototype.addObject=$t.prototype.G,$t.createFromModelBuffer=function(t,e,n="GPU"){return Wf(t,{baseOptions:{modelAssetBuffer:e,delegate:n}})},$t.createFromModelPath=function(t,e,n="GPU"){return Wf(t,{baseOptions:{modelAssetPath:e,delegate:n}})},$t.createFromOptions=Wf;var hi=class extends fi{constructor(t,e){super(new rr(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},qe(t=this.i=new lx,0,1,e=new Jt)}D(){return"ObjectDetector"}get baseOptions(){return Tt(this.i,Jt,1)}set baseOptions(t){qe(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?rt(this.i,2,Ar(t.displayNamesLocale)):"displayNamesLocale"in t&&rt(this.i,2),t.maxResults!==void 0?Ci(this.i,3,t.maxResults):"maxResults"in t&&rt(this.i,3),t.scoreThreshold!==void 0?He(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&rt(this.i,4),t.categoryAllowlist!==void 0?su(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&rt(this.i,5),t.categoryDenylist!==void 0?su(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&rt(this.i,6),this.v(t)}u(t,e){return this.m={detections:[]},lr(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},cr(this,t,n,e),this.m}o(){var t=new mi;on(t,"input_frame_gpu"),on(t,"norm_rect"),It(t,"detections");var e=new Ii;Dr(e,vA,this.i);var n=new ri;di(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Kt(n,"IMAGE:input_frame_gpu"),Kt(n,"NORM_RECT:norm_rect"),At(n,"DETECTIONS:detections"),n.C(e),Pi(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=Wv(s),this.m.detections.push(ux(i));ze(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{ze(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};hi.prototype.detectForVideo=hi.prototype.A,hi.prototype.detect=hi.prototype.u,hi.prototype.setOptions=hi.prototype.C,hi.createFromModelPath=function(t,e){return or(hi,t,e)},hi.createFromModelBuffer=function(t,e){return ar(hi,t,e)},hi.createFromOptions=function(t,e){return sr(hi,t,e)};var mp=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function p1(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function m1(t){try{let e=new mp(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{rm(t)}}mp.prototype.close=mp.prototype.close;var Pn=class extends fi{constructor(t,e){super(new rr(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,qe(t=this.i=new cx,0,1,e=new Jt),this.A=new nx,qe(this.i,0,3,this.A),this.m=new tx,qe(this.i,0,2,this.m),Ci(this.m,4,1),He(this.m,2,.5),He(this.A,2,.5),He(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Tt(this.i,Jt,1)}set baseOptions(t){qe(this.i,0,1,t)}C(t){return"numPoses"in t&&Ci(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&He(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&He(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&He(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.v(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,p1(this),lr(this,t,i),m1(this)}I(t,e,n,i){var r=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,p1(this),cr(this,t,r,e),m1(this)}o(){var t=new mi;on(t,"image_in"),on(t,"norm_rect"),It(t,"normalized_landmarks"),It(t,"world_landmarks"),It(t,"segmentation_masks");var e=new Ii;Dr(e,xA,this.i);var n=new ri;di(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Kt(n,"IMAGE:image_in"),Kt(n,"NORM_RECT:norm_rect"),At(n,"NORM_LANDMARKS:normalized_landmarks"),At(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),Pi(t,n),im(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,r)=>{this.landmarks=[];for(let s of i)i=wl(s),this.landmarks.push(Al(i));ze(this,r)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],ze(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,r)=>{this.worldLandmarks=[];for(let s of i)i=Ga(s),this.worldLandmarks.push(Va(i));ze(this,r)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],ze(this,i)}),this.outputSegmentationMasks&&(At(n,"SEGMENTATION_MASK:segmentation_masks"),_u(this,"segmentation_masks"),this.h.ta("segmentation_masks",(i,r)=>{this.segmentationMasks=i.map(s=>xu(this,s,!0,!this.u)),ze(this,r)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],ze(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Pn.prototype.detectForVideo=Pn.prototype.I,Pn.prototype.detect=Pn.prototype.G,Pn.prototype.setOptions=Pn.prototype.C,Pn.createFromModelPath=function(t,e){return or(Pn,t,e)},Pn.createFromModelBuffer=function(t,e){return ar(Pn,t,e)},Pn.createFromOptions=function(t,e){return sr(Pn,t,e)},Pn.POSE_CONNECTIONS=Lx,zt("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",Pn.POSE_CONNECTIONS);var Ft=t=>document.getElementById(t),qn=new URLSearchParams(location.search),jt={eyes:qn.get("eyes")||"real",mirror:qn.get("mirror")==="1"||!!qn.get("obs")&&qn.get("mirror")!=="0",size:+(qn.get("size")||1),mouth:+(qn.get("mouth")||1)},Nx=qn.get("test")&&qn.get("force")?JSON.parse(qn.get("force")):null,qA=700,$A=6,YA=2e4,gi=Ft("cam"),jx=Ft("out"),yt=document.createElement("canvas"),Kx=yt.getContext("2d",{willReadFrequently:!1}),co=new Oh({canvas:jx,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});co.setClearColor(0,0);co.outputColorSpace=Ms;var Im=2,Jx=2*Math.atan(Math.tan(63/2*Math.PI/180)/Im)*180/Math.PI,Pm=new wo,us=new Nn(Jx,16/9,1,1e3),Qs=new Es(yt);Qs.generateMipmaps=!1;Qs.minFilter=xn;var Lm=new yn(new vr(2,2),new Cn({uniforms:{t:{value:Qs}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);}"}));Lm.frustumCulled=!1;Lm.renderOrder=-10;Pm.add(Lm);var ZA=1.045,ft={w:24.4,top:17,bot:-12.2,zf:3.4,zb:-15.2},Dm=1.08,Qu=(t,e)=>{let n=Math.min(1,Math.max(0,(e-ft.bot)/(ft.top-ft.bot))),i=Math.min(1,Math.abs(t)/(ft.w/2));return 2.6*(1-n)**3*(1-i*i)},Qx=(t,e)=>ft.zf+.5+Qu(t,e),ey=ft.zf+.85,jA=-6.2,Nm={value:0},ty={value:0},Ll={value:1},ny=t=>{let e=new Ho().load(t);return e.wrapS=e.wrapT=_a,e.anisotropy=8,e},iy=ny("paper.jpg"),ry=ny("relief1.png");function KA(){let t=ft.top-ft.bot,e=ft.zf-ft.zb,n=new Xr(ft.w,t,e,20,20,8);n.translate(0,(ft.top+ft.bot)/2,(ft.zf+ft.zb)/2);let i=n.attributes.position;for(let r=0;r<i.count;r++){let s=i.getX(r),a=i.getY(r),o=i.getZ(r),l=s,c=Math.sin(s*.21+a*.33+1)*Math.cos(a*.19-o*.22),h=Math.sin(a*.61+o*.4)*Math.cos(s*.47+o*.3),u=Math.sin(a*1.9+o*.8),d=(a-ft.bot)/t,f=.958*ZA*(1+.112*Math.max(0,(d-.35)/.65)**1.5),p=(o-ft.zb)/e,v=(o-(ft.zf+ft.zb)/2)/(e/2);p>.99?o+=Qu(l,a):p<.01&&(o-=Qu(l,a)*.7),Math.abs(l)>ft.w*.49&&(s+=Math.sign(l)*-2.4*(1-d)**2*(1-Math.abs(v))),s=s*f+c*.13+h*.18+u*.05+Math.sin(a*.55+(l>0?.6:2.4))*.13,o+=c*.18+h*.12,a<ft.top-.1&&a>ft.bot+.1?a+=h*.1:a+=Math.sin(s*.27+o*.2)*.2+Math.sin(s*.9+(a>0?0:1.3))*.13-(a>0?.35*Math.max(Math.abs(l)/(ft.w/2)-.8,0)*5*.5:0),i.setXYZ(r,s,a,o)}return n.computeVertexNormals(),n}var sy=`uniform sampler2D t,rl;uniform float mir;vec3 sheet(vec2 u,vec2 v){float m=texture2D(rl,u).b/.70;vec3 f=pow(texture2D(t,v).rgb/vec3(.886,.729,.608),vec3(.5));
 return vec3(.862,.698,.548)*f*pow(vec3(m),vec3(.90,1.,1.16));}`,JA=new Cn({side:ei,uniforms:{mir:Ll,nod:Nm,push:ty,t:{value:iy},rl:{value:ry},H:{value:ft.top-ft.bot},bot:{value:ft.bot},W:{value:ft.w}},vertexShader:`#define ZF ${(ft.zf-.4).toFixed(2)}
uniform float nod,push;varying vec3 P,O;void main(){P=position;O=normal;vec3 q=position;float d=max(nod,0.),e=max(-nod,0.);
  if(q.y>3.)q.y+=(q.y-3.)*.05*d;if(q.z<ZF)q.z+=(q.z-ZF)*(.15*d+.26*e);float back=smoothstep(5.,-14.,position.z)*smoothstep(0.,15.,position.y);q.x*=1.+.10*min(d,1.)*back;q.y+=4.7*min(d,1.)*back;q.z+=push*smoothstep(0.,ZF,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,fragmentShader:sy+`uniform float H,bot,W;varying vec3 P,O;
 void main(){vec3 a=abs(O);float px=P.x*mir;bool f=a.z>max(a.x,a.y),sd=a.x>a.y&&!f;if(O.y<-.6)discard;      // open bottom
  float v=(P.y-bot)/H,dz=(P.z+4.3)/19.4+.5;vec2 u,g;                                      // the painted front sits at .174-.826 across, 0-.761 up
  if(f){u=vec2(.174+.652*(px/W+.5),v*.761);g=P.xy/19.;}
  else if(sd){float q=px>0.?.04+.50*(1.-dz):.97-.50*(1.-dz);u=vec2(.174+.652*q,v*.761);g=vec2(P.z,P.y)/19.;}   // the same sheet runs on round the corner
  else{u=vec2(.174+.652*(px/W+.5),.06+.17*dz);g=P.xz/19.;}
  vec3 c=sheet(u,g);
  if(!gl_FrontFacing){float m=dot(c,vec3(.333))/.70;c=mix(vec3(.45,.375,.30),vec3(.33,.265,.20),smoothstep(bot,bot+11.,P.y))*mix(.9,1.08,smoothstep(.8,1.15,m));c=mix(c,vec3(.80,.64,.49),smoothstep(bot+.5,bot+.2,P.y)*.9);}   // inside, with the pale cut edge
  else{
   if(sd){float x=(P.z+4.3)/9.7,tri=.30-(1.-v)-.30*abs(x);c*=1.-.02*smoothstep(-.02,.02,tri);c*=1.-.035*exp(-pow((x-.03*sin(P.y*.5))/.03,2.))*step(tri,0.);}   // faint fold down the side
   if(!f&&!sd){float z=P.z-B0+.2*sin(P.x*.5);c*=1.-.07*exp(-pow(z/.32,2.));}
   float e=H+bot-P.y;if(f)c*=1.+.05*exp(-pow((e-.25)/.22,2.))-.07*smoothstep(.12,-.1,e);   // only the top edge shows a fold, the side corners are round
   c*=1.-.12*smoothstep(bot+.35,bot+.05,P.y);}
  gl_FragColor=vec4(c,1.);}`.replace("B0","(-8.)")});function QA(){let i=new wa;i.moveTo(-4.4,0),i.lineTo(-4.4,-9.8+1.2),i.lineTo(-4.4+1.1,-9.8),i.lineTo(4.4-1.1,-9.8),i.lineTo(4.4,-9.8+1.2),i.lineTo(4.4,0),i.lineTo(3.1,0),i.lineTo(3.1,-9.8+1.8),i.quadraticCurveTo(3.1,-9.8+1.3,3.1-.5,-9.8+1.3),i.lineTo(-3.1+.5,-9.8+1.3),i.quadraticCurveTo(-3.1,-9.8+1.3,-3.1,-9.8+1.8),i.lineTo(-3.1,0),i.closePath();let r=new Go(i,{depth:.12,bevelEnabled:!1,curveSegments:4}),s=r.attributes.position;return r}var eT=new Cn({side:ei,uniforms:{mir:Ll,t:{value:iy},rl:{value:ry}},vertexShader:"varying vec3 P;void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:sy+`varying vec3 P;void main(){float px=P.x*mir;vec3 c=sheet(vec2(.30+px*.022,.42+P.y*.030),P.xy/19.)*1.045;float l=px+3.75;
  if(px<0.){float q=P.y+.55-.45*l;c*=1.-.20*smoothstep(.0,.05,-q)*smoothstep(-1.0,-.1,q);c*=1.+.07*smoothstep(.9,1.5,-q);}   // small fold at the top of one strap
  gl_FragColor=vec4(c,1.);}`}),Sm=class{constructor(e=1.1,n=.35){this.mc=e,this.b=n,this.x=null}f(e,n){if(!this.x||this.x.length!==e.length)return this.x=[...e],this.d=e.map(()=>0),this.x;let i=s=>{let a=6.2832*s*n;return a/(a+1)},r=i(1);for(let s=0;s<e.length;s++)this.d[s]+=r*((e[s]-this.x[s])/n-this.d[s]),this.x[s]+=i(this.mc+this.b*Math.abs(this.d[s]))*(e[s]-this.x[s]);return this.x}reset(){this.x=null}},Il=class{constructor(e){this.far=e,this.x=null,this.soft=0,this.shake=0,this.pd=null}set(e){this.x=[...e],this.v=e.map(()=>0),this.soft=1}f(e,n){if(!this.x)return this.set(e),this.soft=0,this.x;let i=this.x.map((c,h)=>c+this.v[h]*n),r=e.map((c,h)=>c-i[h]),s=Math.hypot(...r);this.pd&&s>this.far*.35?this.shake+=((r.reduce((c,h,u)=>c+h*this.pd[u],0)<0?1:0)-this.shake)*.22:this.shake*=.97,this.pd=r;let a=Math.min(1,s/(this.far*(1+6*Math.max(0,this.shake-.3))));this.soft=Math.max(0,this.soft-n/.3);let o=(.28+.72*a*a)*(1-.8*this.soft),l=(.06+.24*a*a)*(1-this.soft);return this.v=this.v.map((c,h)=>(c+r[h]*l/n)*.97),this.x=i.map((c,h)=>c+r[h]*o)}},Xn=11,bm=5,tT=[[438,505,"387 500 396 482 412 470 432 465 455 465 474 467 485 476 488 492 486 512 488 524 480 537 462 543 438 544 416 538 401 526 392 513"],[590,505,"540 496 542 477 556 467 580 465 606 466 630 467 640 476 641 496 641 516 636 531 618 541 594 546 568 541 549 528 541 512"]];function Fx(t){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d",{willReadFrequently:!0}),[r,s,a]=tT[t],o=.0392*256/bm,l=a.split(" ").map(Number),c=[];for(let A=0;A<l.length;A+=2){let M=l[A]-r,m=l[A+1]-s,S=1/Math.hypot(M/52,m/40),I=1+(S-1)*.06;c.push([M*I*o+256/2,m*I*o+256/2])}let h=41+t*7,u=()=>(h=h*16807%2147483647)/2147483647-.5,d=[];c.forEach((A,M)=>{let m=c[(M+c.length-1)%c.length],S=c[(M+1)%c.length],I=[(m[0]+A[0])/2,(m[1]+A[1])/2],R=[(A[0]+S[0])/2,(A[1]+S[1])/2];for(let D=0;D<1;D+=.125){let O=1-D;d.push([O*O*I[0]+2*O*D*A[0]+D*D*R[0],O*O*I[1]+2*O*D*A[1]+D*D*R[1]])}}),i.fillStyle="#f00",i.beginPath();let f=0,p=0;d.forEach((A,M)=>{let m=d[(M+1)%d.length];if(f+=Math.hypot(m[0]-A[0],m[1]-A[1]),M&&f<4+5*(u()+.5))return;f=0,p=p*.45+u()*5.2;let S=A[0]-256/2,I=A[1]-256/2,R=1+p/Math.hypot(S,I);i.lineTo(256/2+S*R,256/2+I*R)}),i.closePath(),i.fill();let v=i.getImageData(0,0,256,256),g=(A,M)=>A>=0&&M>=0&&A<256&&M<256&&v.data[(M*256+A)*4+3]>127,_=(A,M,m,S)=>{let I=0;for(;g(A,M);)A+=m,M+=S,I++;return I},w=(A,M,m)=>(A=Math.min(1,Math.max(0,(A-M)/(m-M))),A*A*(3-2*A)),T=new Float32Array(256*256);for(let A=0;A<256;A++)for(let M=0;M<256;M++)if(g(M,A)){let m=_(M,A,0,-1),S=_(M,A,0,1),I=_(M,A,-1,0),R=_(M,A,1,0);T[A*256+M]=w(m,-14,92)*(.52+.48*w(Math.min(I,R),-5,46))*(.84+.16*w(S,-3,22))}for(let A=0;A<256;A++)for(let M=0;M<256;M++){let m=0,S=0;for(let R=-4;R<=4;R++)for(let D=-4;D<=4;D++)g(M+D,A+R)&&(m+=T[(A+R)*256+M+D],S++);let I=(A*256+M)*4;v.data[I]=v.data[I+3],v.data[I+1]=S?255*m/S:0,v.data[I+2]=0,v.data[I+3]=255}i.putImageData(v,0,0);let E=new Es(n);return E.generateMipmaps=!0,E.minFilter=yr,E}var Cl=[{o:33,i:133,s:-1,brow:[70,63,105,66,107]},{o:263,i:362,s:1,brow:[300,293,334,296,336]}],ay=[Fx(0),Fx(1)],hs=[0,1].map(()=>{let t=new zi;t.matrixAutoUpdate=!1,t.visible=!1,t.add(new yn(KA(),JA));let e=new zi;t.add(e);let n=new yn(QA(),eT);n.position.set(0,-9,Qx(3.75,-9)-.15),n.rotation.x=-.3,n.renderOrder=1,e.add(n);let i=document.createElement("canvas");i.width=i.height=1024;let r=new Es(i);r.anisotropy=4;let s=new vr(24,24,24,24),a=s.attributes.position;for(let u=0;u<a.count;u++)a.setZ(u,Qu(a.getX(u),a.getY(u)));let o=new yn(s,new ba({map:r,transparent:!0,depthWrite:!1,premultipliedAlpha:!1}));o.position.set(0,0,ft.zf+.55),o.renderOrder=3,e.add(o);let l=Cl.map(({s:u},d)=>{let f=new yn(new vr(bm,bm,1,1),new Cn({transparent:!0,depthWrite:!1,uniforms:{t:{value:Qs},nod:Nm,sg:{value:u},left:{value:0},map:{value:ay[d]},mir:Ll,R:{value:new pe(1,1)},c:{value:new pe},up:{value:new pe(0,1)},ow:{value:new pe(1,0)},n:{value:1},nose:{value:new Array(Xn).fill(9)},edge:{value:new Array(Xn).fill(9)}},vertexShader:"uniform float nod,sg,left;varying vec2 p;void main(){p=uv;vec3 q=position;q.y*=1.+.06*max(nod,0.);q.y+=(min(nod,0.)*.13+max(nod,0.)*.11*left)*q.x*sg;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:`uniform sampler2D t,map;uniform float mir;uniform vec2 R,c,up,ow;uniform float n,edge[${Xn}],nose[${Xn}];varying vec2 p;
   void main(){vec4 q=texture2D(map,vec2(mir>0.?p.x:1.-p.x,p.y));if(q.r<.02)discard;
   // edge[] is the outline of his face on this side, bottom to top. Past it: the inside of the bag, never the room.
   vec2 h=gl_FragCoord.xy-c*R;float v=clamp((dot(h,up)/n+.25)/.5,0.,1.)*float(${Xn-1}),f=floor(v);int i=int(f);float o=mix(edge[i],edge[min(i+1,${Xn-1})],v-f);
   vec3 k=mix(vec3(.34,.27,.20),texture2D(t,gl_FragCoord.xy/R).rgb,smoothstep(-3.5,3.5,min(o*n-dot(h,ow),mix(nose[i],nose[min(i+1,${Xn-1})],v-f)*n+dot(h,ow))));
   gl_FragColor=vec4(k*mix(vec3(.24,.17,.10),vec3(1.05,1.02,.97),pow(q.g,.6)),smoothstep(.25,.75,q.r));}`}));return f.renderOrder=2,f.position.set(u*3,2,ey),e.add(f),f}),c=new Lo(4.6,4.8,7,20,1,!0);c.translate(0,-3.5,0);let h=new yn(c,new Cn({uniforms:{t:{value:Qs},R:{value:new pe(1,1)},ch:{value:new pe},up:{value:new pe(0,1)},n:{value:1}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D t;uniform vec2 R,ch,up;uniform float n;void main(){float d=dot(ch-gl_FragCoord.xy,up)/n;if(d<.015)discard;gl_FragColor=vec4(texture2D(t,gl_FragCoord.xy/R).rgb*mix(.55,1.,smoothstep(.015,.16,d)),1.);}"}));return h.position.set(0,-5.5,-4.5),h.visible=!1,t.add(h),Pm.add(t),{o:t,front:e,push:0,far:0,zh:0,neck:h,cv:i,x:i.getContext("2d"),tx:r,eyes:l,pos:null,quat:null,scl:null,fB:new Sm(.8,.6),fP:new Il(.6),fZ:new Il(9),fQ:new Il(.05),mu:null,muN:0,angry:0,lift:0,open:0,talk:!1,round:0,pose:{brow:{now:0,next:0,t:0},mouth:{now:0,next:0,t:0}},shut:[],fit:0,roll:0,nod:0,spot:[2.98,2],cx:0,k:1,mp:null,grow:1}}),$n=t=>new Path2D(t),Js=[[489,533,$n("M146 338C165 300 200 256 290 250C345 250 400 268 418 300C422 322 400 326 385 318C350 296 320 285 285 286C240 290 205 325 175 350C160 360 142 356 146 338Z"),$n("M524 305C528 275 580 242 650 238C710 238 760 280 792 318C796 334 782 338 768 332C735 308 710 275 650 272C610 272 585 292 555 314C538 322 524 318 524 305Z")],[526,558,$n("M200 338C215 295 260 225 345 208C390 206 430 225 448 250C400 243 350 250 300 272C260 295 235 312 212 338C204 342 198 342 200 338Z"),$n("M563 248C585 222 620 210 660 210C730 215 778 270 815 326C818 332 812 334 806 328C770 295 730 255 680 248C640 243 600 243 563 248Z")],[518,508,$n("M150 387C180 360 215 300 275 298C330 300 390 350 450 388C470 392 480 388 493 385C485 415 470 430 440 430C400 425 370 405 340 380C300 355 270 350 240 352C210 358 180 378 150 387Z"),$n("M540 385C560 394 575 392 590 385C640 350 700 300 755 298C805 302 842 350 880 387C845 376 815 352 780 351C740 350 710 365 680 390C650 415 620 430 590 429C560 425 545 408 540 385Z")]],nT=[[465,238,null,null],[461,236,$n("M250 240C252 205 285 182 340 180C420 177 540 177 620 178C655 182 673 200 672 226C670 262 645 280 600 286C520 292 400 294 320 293C280 288 250 270 250 240Z"),$n("M283 213Q310 194 360 193L610 189Q640 191 648 203L440 206ZM285 268L640 260Q620 278 560 280L340 286Q300 282 285 268Z")],[456,225,$n("M243 235C243 180 265 100 370 98L480 90C560 88 620 90 645 130C665 165 675 200 668 235C660 290 650 320 590 338C530 352 480 350 400 359C330 358 290 330 265 300C245 275 243 260 243 235Z"),$n("M270 158C285 125 320 113 370 111L480 107C560 105 610 108 628 125Q642 140 648 153C560 146 400 146 270 158ZM280 300C380 285 520 288 640 292C620 325 570 330 520 335C460 340 400 344 360 338C320 330 300 318 280 300Z")],[479,250,$n("M315 330C315 230 330 160 370 115C400 85 440 84 480 82C540 82 560 100 585 140C620 200 640 270 643 320C645 380 620 425 565 437C520 442 440 442 390 437C330 425 315 380 315 330Z"),$n("M335 213C345 165 370 125 400 110C440 97 520 95 545 111C573 130 595 170 602 210Q598 222 590 208C570 170 560 145 530 134C500 126 440 126 410 140C385 155 365 190 348 212Q338 220 335 213ZM345 370Q360 362 385 378C430 392 520 392 560 376Q590 362 600 372C602 395 575 416 540 423C500 427 430 427 400 423C365 415 345 395 345 370Z")]],qu=Js.map(([,,t,e],n)=>{let s=document.createElement("canvas");s.width=960,s.height=640;let a=s.getContext("2d",{willReadFrequently:!0});a.fillStyle=a.strokeStyle="#000",a.lineWidth=2,a.lineJoin="round",a.filter="blur(6px)";for(let u of[t,e])a.fill(u),a.stroke(u);a.filter="none";let o=7+n,l=()=>(o=o*16807%2147483647)/2147483647,c=a.getImageData(0,0,960,640),h=new Float32Array(960*640);for(let u=0;u<640;u++){let d=0;for(let f=0;f<960;f++)d+=(l()*2-1-d)*.22,h[u*960+f]=d}for(let u=1;u<639;u++)for(let d=0;d<960;d++){let f=(u*960+d)*4,p=c.data[f+3]/255,v=(h[u*960+d]+.6*h[(u-1)*960+d]+.6*h[(u+1)*960+d])*.55,g=p+v*.55*(1-Math.abs(p*2-1)),_=Math.min(1,Math.max(0,(g-.47)/.24));c.data[f]=10,c.data[f+1]=7,c.data[f+2]=6,c.data[f+3]=255*_*(.93+.07*Math.min(1,p+v*.5))}return a.putImageData(c,0,0),s});for(let t of[!0,!1]){let e=document.createElement("canvas");e.width=960,e.height=640;let n=e.getContext("2d"),i=518,r=(s,a,o,l)=>{n.save(),n.beginPath(),n.rect(s?i:0,0,s?960-i:i,640),n.clip(),n.drawImage(a,o,l),n.restore()};r(!t,qu[2],0,0),r(t,qu[0],Js[2][0]-Js[0][0],Js[2][1]-Js[0][1]-34),qu.push(e)}function iT(t,e){let n=t.x,i=1024,r=i/24;if(n.clearRect(0,0,i,i),!e)return void(t.tx.needsUpdate=!0);n.save(),n.translate(i/2,i/2),n.scale(r,-r);let s=Ll.value,a="#090604";n.lineCap="round",n.lineJoin="round",n.strokeStyle=a,n.fillStyle=a;let o=e.k,l=e.one||(e.angry?2:e.lift?1:0),c=Js[l]||Js[2];n.save(),n.translate(e.cx,e.eye[0][1]+.2*o),n.scale(.0151*o*s,-.0151*o),n.translate(-c[0],-c[1]),n.drawImage(qu[l],0,0),n.restore(),jt.eyes!=="real"&&e.eye.forEach((d,f)=>{let p=Math.max(.12,1.7*(1-e.blink[f]));n.save(),n.beginPath(),n.ellipse(d[0],d[1],2.5,p,0,0,7),n.fillStyle="#fff",n.fill(),n.save(),n.clip(),n.fillStyle=a,n.beginPath(),n.arc(d[0]+e.look[f][0],d[1]+e.look[f][1],1.05,0,7),n.fill(),n.restore(),n.lineWidth=.42,n.stroke(),n.restore()});let h=nT[e.talk?e.round?3:e.open?2:1:0],u=.0119*o;n.save(),n.translate(e.cx,e.eye[0][1]+jA*o),n.scale(u*s,-u),n.translate(-h[0],-h[1]),h[2]?(n.fill(h[2]),n.globalCompositeOperation="destination-out",n.fill(h[3])):(n.lineWidth=17,n.stroke($n("M290 241C340 240 380 234 420 233C450 235 480 240 510 238C560 233 600 233 640 233")),n.lineWidth=20,n.stroke($n("M249 163C290 170 295 225 288 262C282 300 270 318 257 330M674 151C648 178 640 210 642 240C646 275 660 300 678 318"))),n.restore(),n.restore(),t.tx.needsUpdate=!0}var Em=new Lt,wm=new Lt,Di=new F,xt=new Tn,$u=new F,Ni=new F,Ur=new F,oy=[];for(let t of[-1,1])for(let e of[ft.bot,ft.top])for(let n of[ft.zb,ft.zf])oy.push([t*ft.w*.47,e,n]);function rT(t){t=[...t].sort((i,r)=>i[0]-r[0]||i[1]-r[1]);let e=(i,r,s)=>(r[0]-i[0])*(s[1]-i[1])-(r[1]-i[1])*(s[0]-i[0]),n=i=>{let r=[];for(let s of i){for(;r.length>1&&e(r[r.length-2],r[r.length-1],s)<=0;)r.pop();r.push(s)}return r.pop(),r};return n(t).concat(n(t.reverse()))}var Yu=(t,e)=>t.every((n,i)=>{let r=t[(i+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=0}),ea,hr,Zu=0,et=null,sT=0,Dt=1/30,Ux=0,ju=0,Ku=0,Ox=0,gn="off",Wu=0,_m=performance.now(),Bx=0,Or=0,kx=0,vm=window.__stats={shown:0,held:0,hidden:0,log:[]},Am=0;function lo(t){t!==gn&&(t==="follow"&&(Am++,setTimeout(()=>Am--,4e3)),gn=t,Ft("st").className=t,Ft("st").textContent={ok:"Beg melekat",follow:"Muka terlindung, beg ikut badan",hold:"Muka hilang, gambar dibekukan",hide:"Kamera disorok",off:"Belum mula"}[t])}function nd(){co.setRenderTarget(null),co.clear()}function Pl(t){return rT(oy.map(e=>(Ni.set(e[0],e[1],e[2]===ft.zf?ft.zf+t.push:e[2]).applyMatrix4(t.o.matrix).project(us),[Ni.x,Ni.y])))}var Br=t=>[t.x*2-1,1-t.y*2],zx=(t,e)=>{t.push=e,ty.value=e,t.front.position.z=e,t.front.updateMatrixWorld(!0)};function ed(t,e=1){t.o.matrix.compose(t.pos,t.quat,$u.copy(t.scl).multiplyScalar(Dm*jt.size*e)),t.o.updateMatrixWorld(!0),t.o.visible=!0}function Gx(t){Ni.set(t.x*2-1,1-t.y*2,.5).unproject(us).applyMatrix4(wm),Ur.set(0,0,0).applyMatrix4(wm);let e=(ey-Ur.z)/(Ni.z-Ur.z);return[Ur.x+(Ni.x-Ur.x)*e,Ur.y+(Ni.y-Ur.y)*e]}var aT=new Tn,oT=new Tn,mn=new Wi,Ln=(t,e,n)=>Math.max(e,Math.min(n,t)),lT=.15,xm=11;function cT(t,e,n,i,r){let s=Ln(i/lT+4,0,xm-1),a=Math.min(xm-2,Math.floor(s)),o=s-a,l=t.shut,c=f=>{for(let p=0;p<xm;p++)for(let v of[f-p,f+p])if(l[v]?.n>.3)return l[v];return null},h=f=>{let p=l[f]?.n>.3?l[f]:c(f);return p?[p.g,p.j]:[Math.min(e,.02),Math.min(n,.04)]};if(r<.4){let f=o<.5?a:a+1,p=l[f];if(!p){let g=h(f);p=l[f]={g:Math.min(e,Math.max(g[0],.02)+.02),j:Math.min(n,Math.max(g[1],.03)+.03),n:0}}p.n+=Dt;let v=(g,_)=>g+(_-g)*Math.min(1,_<g?Dt/.12:Dt/(p.n<1.5?1.2:45));p.g=Math.min(.09,v(p.g,e)),p.j=Math.min(.14,v(p.j,n))}let u=h(a),d=h(a+1);return[u[0]+(d[0]-u[0])*o,u[1]+(d[1]-u[1])*o]}var hT=.58,Tm=(t,e,n)=>1-n*(1-Ln((t/e)**2,.07,1)),Rm=t=>{let e=Ln((Math.abs(t)-.6)/.35,0,1);return e*e*(3-2*e)};function uT(t,e,n){Em.fromArray(n.facialTransformationMatrixes[e].data),Em.decompose(Di,xt,$u),Ur.copy(Di).normalize(),Di.z*=Im,xt.premultiply(oT.setFromUnitVectors(Ur,Ni.copy(Di).normalize())),mn.setFromQuaternion(xt,"YXZ");let i=mn.x;t.far+=(Rm(mn.y)-t.far)*Math.min(1,Dt/.1),mn.x*=mn.x>0?hT+.2*t.far:1;{let ee=Math.abs(mn.y);mn.y=Math.sign(mn.y)*Math.min(Math.max(ee,1.25),ee+.6*Math.max(0,ee-.95))}mn.z+=t.roll,xt.setFromEuler(mn),t.quat&&t.quat.dot(xt)<0&&xt.set(-xt.x,-xt.y,-xt.z,-xt.w);let r=n.faceLandmarks[e],s=t.fQ.f([xt.x,xt.y,xt.z,xt.w],Dt);xt.set(...s).normalize(),t.scl=(t.scl||$u.clone()).lerp($u,.2);{let ee=Math.abs(Di.z);t.zh=!t.zh||t.far<.05||ee<t.zh?ee:t.zh+(ee-t.zh)*Math.min(1,Dt/(.1+8*t.far)),Di.multiplyScalar(t.zh/ee)}let[a,o]=t.fP.f([Di.x/Di.z*100,Di.y/Di.z*100],Dt),[l]=t.fZ.f([Di.z],Dt),c=[a*l/100,o*l/100,l];if(t.far>.02&&t.pos&&t.quat){let ee=ft.w*t.scl.x*Dm*jt.size,re=Tm(Math.hypot(c[0]-t.pos.x*l/t.pos.z,c[1]-t.pos.y*l/t.pos.z)/ee,.09,t.far);for(let Ie of[0,1])c[Ie]=(Ie?t.pos.y:t.pos.x)*l/t.pos.z*(1-re)+c[Ie]*re;let Te=2*Math.acos(Math.min(1,Math.abs(t.quat.dot(xt))));t.quat.dot(xt)<0&&xt.set(-xt.x,-xt.y,-xt.z,-xt.w),xt.copy(t.quat.clone().slerp(xt,Tm(Te,.26,t.far)))}let h=new F(...c),u=xt.clone();if(t.land>0&&t.pos&&t.quat){let ee=Math.min(1,Dt/Math.max(.02,t.land*.45));t.land-=Dt,c[0]=t.pos.x*c[2]/t.pos.z*(1-ee)+c[0]*ee,c[1]=t.pos.y*c[2]/t.pos.z*(1-ee)+c[1]*ee,t.quat.dot(xt)<0&&xt.set(-xt.x,-xt.y,-xt.z,-xt.w),xt.copy(t.quat.clone().slerp(xt,ee))}else t.land=0;t.pos=new F(...c),t.quat=xt.clone(),t.grow+=(1+.06*t.far-t.grow)*Math.min(1,Dt/.4);{let ee=Ln(i>0?(i-.04)/.42:(i+.04)/.4,-1.2,1.3)*(Math.abs(i)>.04?1:0);t.nod+=(ee-t.nod)*Math.min(1,Dt/.06),Nm.value=t.nod}ed(t,t.grow);{let ee=1.2*t.far;zx(t,Math.max(ee,t.push-Dt*(t.far>.02?.8:12)))}let d=Pl(t),f=r.every(ee=>Yu(d,Br(ee)));if(!f&&t.land>0&&(t.land=0,t.pos.copy(h),t.quat.copy(u),ed(t,t.grow),d=Pl(t),f=r.every(ee=>Yu(d,Br(ee)))),t.far>.02)for(let ee=0;ee<8&&!f;ee++)zx(t,t.push+.6),d=Pl(t),f=r.every(re=>Yu(d,Br(re)));let p={};(n.faceBlendshapes[e]?.categories||[]).forEach(ee=>p[ee.categoryName]=ee.score);let v=ee=>p[ee]||0,g=(ee,re)=>Math.hypot((r[ee].x-r[re].x)*yt.width,(r[ee].y-r[re].y)*yt.height),_=g(33,263),w=(ee,re,Te)=>{let Ie=(r[re].x+r[Te].x)/2*yt.width,Z=(r[re].y+r[Te].y)/2*yt.height,ae=(r[263].x-r[33].x)*yt.width/_,se=(r[263].y-r[33].y)*yt.height/_;return((r[ee].x*yt.width-Ie)*se-(r[ee].y*yt.height-Z)*ae)/_},T=[(w(107,33,133)+w(336,263,362)+w(55,33,133)+w(285,263,362))/4,g(55,285)/_,(v("browDownLeft")+v("browDownRight"))/2,(w(105,33,133)+w(334,263,362))/2,(v("browInnerUp")+v("browOuterUpLeft")+v("browOuterUpRight"))/3,g(61,291)/_,(w(107,33,133)+w(105,33,133))/2,(w(336,263,362)+w(334,263,362))/2,v("browDownLeft")-v("browDownRight"),v("browOuterUpRight")-v("browOuterUpLeft")],E=t.fB.f(T,Dt),A=Math.abs(2*(t.quat.w*t.quat.y-t.quat.x*t.quat.z)),M=Math.abs(2*(t.quat.w*t.quat.x+t.quat.y*t.quat.z));if(t.mu||(t.mu=[...E]),t.muN+=Dt,A<.3&&M<.35){let ee=t.pose.brow.now===0,re=t.muN<1.5?.15:ee?Dt/6:Dt/60;t.mu=t.mu.map((Te,Ie)=>Te+(E[Ie]-Te)*Ln(re,0,1))}t.mp==null?t.mp=i:A<.3&&(t.mp+=(i-t.mp)*Math.min(1,Dt/(t.muN<1.5?.4:8))*(Math.abs(i-t.mp)<.2?1:.1));let m=E.map((ee,re)=>ee-t.mu[re]),S=(ee,re,Te)=>(ee=Ln((ee-re)/(Te-re),0,1),ee*ee*(3-2*ee)),I=1-S(Math.max(A,M),.35,.6),R=S((-m[0]/.045+-m[1]/.05+m[2]/.3)/2,.3,.85)*I*(1-S(i-(t.mp??0),.12,.32)),D=S((m[3]/.07+m[4]/.35)/2,.45,1.05)*I*(1-R),O=(ee,re,Te=.06)=>{let Ie=t.pose[ee];return re===Ie.now?Ie.t=0:re===Ie.next?Ie.t+=Dt:(Ie.next=re,Ie.t=Dt),Ie.t>=Te&&(Ie.now=re,Ie.t=0),Ie.now},N=(m[6]-m[7])/.06,B=(m[8]/.3+m[9]/.35)/2,V=(N*B>0?Math.sign(N)*Math.min(Math.abs(N),Math.abs(B)):0)*(1-S(Math.max(A,M*.6),.18,.38)),Y=V>0===jt.mirror?3:4,z=t.pose.brow.now,J=O("brow",t.muN<1?0:Math.abs(V)>(z>2?.32:.55)?Y:R>(z===2?.33:.52)?2:D>(z===1?.3:.5)?1:0,R>.33&&z!==2||Math.abs(V)>.32&&z<3?.15:.06);t.angry=J===2?1:0,t.lift=J===1?1:0;let W=(ee,re)=>Math.hypot((r[ee].x-r[re].x)*yt.width,(r[ee].y-r[re].y)*yt.height,(r[ee].z-r[re].z)*yt.width),Q=W(13,14)/W(61,291),fe=v("jawOpen"),we=t.pose.mouth.now,[tt,$]=cT(t,Q,fe,i,A),ve=Q-tt,Ce=fe-$,Ge=(ee,re,Te,Ie,Z)=>ve*jt.mouth>(we>=ee?Te:re)||Ce*jt.mouth>(we>=ee?Z:Ie),xe=(t.muN>1&&-m[5]/t.mu[5]>(we===3?.1:.16)||v("mouthFunnel")>(we===3?.16:.26))&&ve*jt.mouth>.06,ke=O("mouth",Ge(3,.3,.19,.38,.25)||xe?3:Ge(2,.115,.075,.18,.125)?2:Ge(1,.024,.013,.05,.028)?1:0);if(window.__m=[Q,tt,fe,$,i,m[0],m[1],m[2],V,ke,J,N,B].map(ee=>+ee.toFixed(3)),t.talk=ke>0,t.open=[0,0,.95,.95][ke],t.round=ke===3?1:0,t.F={cx:t.cx,k:t.k,eye:[[t.cx-t.spot[0],t.spot[1]],[t.cx+t.spot[0],t.spot[1]]],angry:t.angry,lift:t.lift,one:J>2?J:0,open:t.open,talk:t.talk,round:t.round,blink:["Right","Left"].map(ee=>Math.min(1,v("eyeBlink"+ee)*1.3)),look:["Right","Left"].map((ee,re)=>[(v("eyeLookOut"+ee)-v("eyeLookIn"+ee))*(re?1:-1)*1.2,(v("eyeLookUp"+ee)-v("eyeLookDown"+ee))*.8])},Nx&&Object.assign(t.F,Nx),window.__F=t.F,iT(t,t.F),t.fit<2&&A<.25&&M<.35){wm.copy(t.o.matrix).invert();let ee=Cl.map(Te=>{let Ie=Gx(r[Te.o]),Z=Gx(r[Te.i]);return[(Ie[0]+Z[0])/2,(Ie[1]+Z[1])/2]}),re=t.fit===0?1:.12;t.fit+=Dt;{let Te=Math.atan2(ee[1][1]-ee[0][1],ee[1][0]-ee[0][0])+t.roll;t.roll+=(Ln(Te*.5,-.08,.08)-t.roll)*re}t.spot[0]+=(Ln((ee[1][0]-ee[0][0])/2,2.2,3.7)-t.spot[0])*re,t.cx+=(Ln((ee[1][0]+ee[0][0])/2,-.5,.5)-t.cx)*re,t.k=Ln(t.spot[0]/2.98,.88,1.12),t.spot[1]+=(Ln((ee[0][1]+ee[1][1])/2-.3,1,3.4)-t.spot[1])*re}{let ee=yt.width,re=yt.height,Te=r[10],Ie=r[152],Z=t.neck.material.uniforms,ae=(Te.x-Ie.x)*ee,se=(Ie.y-Te.y)*re,be=Math.hypot(ae,se);t.neck.visible=!0,t.neck.quaternion.copy(t.quat).invert().slerp(aT,.25),Z.R.value.set(ee,re),Z.ch.value.set(Ie.x*ee,(1-Ie.y)*re),Z.up.value.set(ae/be,se/be),Z.n.value=be}return t.eyes.forEach((ee,re)=>{ee.visible=jt.eyes==="real";{let b=jt.mirror?1-re:re;ee.material.uniforms.map.value=ay[b],ee.material.uniforms.left.value=b?0:1}ee.position.set(t.cx+(re?1:-1)*t.spot[0],t.spot[1],Qx(t.spot[0],t.spot[1])+.15),ee.scale.setScalar(t.k);let Te=ee.material.uniforms;Te.R.value.set(yt.width,yt.height);let Ie=yt.width,Z=yt.height,ae=b=>[b.x*Ie,(1-b.y)*Z],se=ae(r[10]),be=ae(r[152]),he=Math.hypot(se[0]-be[0],se[1]-be[1]),$e=[(se[0]-be[0])/he,(se[1]-be[1])/he],Ue=re?1:-1,st=[$e[1]*Ue,-$e[0]*Ue],ct=ae(r[Cl[re].o]),_t=ae(r[Cl[re].i]),P=[(ct[0]+_t[0])/2,(ct[1]+_t[1])/2],Vt=(r[454].z-r[234].z)*Ue>.02,je=new Array(Xn).fill(-9);{for(let b of r){let x=ae(b),U=x[0]-P[0],te=x[1]-P[1],K=((U*$e[0]+te*$e[1])/he+.25)/.5*(Xn-1),oe=(U*st[0]+te*st[1])/he;for(let le=Math.max(0,Math.ceil(K-.55));le<=Math.min(Xn-1,Math.floor(K+.55));le++)oe>je[le]&&(je[le]=oe)}for(let b=0;b<Xn;b++)je[b]<-8&&(je[b]=Math.max(je[b-1]??-9,je[b+1]??-9));for(let b=0;b<Xn;b++)je[b]=je[b]<-8?9:je[b]+(Vt?-.002:.035)}let Et=Te.edge.value;Te.edge.value=je.map((b,x)=>Math.abs(b-Et[x])<.1?Et[x]+(b-Et[x])*.5:b),Te.c.value.set(P[0]/Ie,P[1]/Z),Te.up.value.set(...$e),Te.ow.value.set(...st),Te.n.value=he;let ue=b=>{let x=ae(b),U=x[0]-P[0],te=x[1]-P[1];return[((U*$e[0]+te*$e[1])/he+.25)/.5*(Xn-1),-(U*st[0]+te*st[1])/he]},Rt=[1,4,5,195,197,6,168].map(b=>ue(r[b])),We=ue(r[Cl[re].i])[1]+.012,Ke=Vt?.25*(1-S(A,.16,.3)):0;Te.nose.value=Te.nose.value.map((b,x)=>{let U=x<=Rt[0][0]?Rt[0][1]:Rt[Rt.length-1][1];for(let K=0;K<Rt.length-1;K++){let[oe,le]=Rt[K],[X,j]=Rt[K+1];if(x>=oe&&x<=X&&X>oe){U=le+(j-le)*(x-oe)/(X-oe);break}}let te=Vt?Math.min(We-.02,U-.04)+Ke:Math.max(We,U-.012);return b>8?te:b+(te-b)*.6})}),f}var oo=document.createElement("canvas"),Ks=oo.getContext("2d"),dT=new F,Vx=new Tn,ym=new Lt,cs=new F,Mm=new Tn,Hx=new F,Xu=0,Wx=[.5,.5],Rl=0;function fT(t){let e=yt.width,n=yt.height,i=Xu,r=Wx;if(Rl>1){let c=hr&&id(),h=c&&ho(c[2])&&ho(c[5]);h&&(r=[c[0].x,c[0].y]),i=[h?qx(Xx(c[5],c[2],e,n),0):0,0,Xu][Rl%3],Rl>45&&(Xu=0)}let s=yt;i&&((oo.width!==e||oo.height!==n)&&(oo.width=e,oo.height=n),Ks.setTransform(1,0,0,1,0,0),Ks.fillStyle="#777",Ks.fillRect(0,0,e,n),Ks.translate(r[0]*e,r[1]*n),Ks.rotate(-i),Ks.translate(-r[0]*e,-r[1]*n),Ks.drawImage(yt,0,0),s=oo);let a=ea.detectForVideo(s,t);if(!a||!a.faceLandmarks.length)return Rl++,a;if(Rl=0,i){let c=Math.cos(i),h=Math.sin(i),u=r[0]*e,d=r[1]*n,f=n/2/Math.tan(63/2*Math.PI/180),p=(v,g)=>[u+(v-u)*c-(g-d)*h,d+(v-u)*h+(g-d)*c];a.faceLandmarks=a.faceLandmarks.map(v=>v.map(g=>{let[_,w]=p(g.x*e,g.y*n);return{...g,x:_/e,y:w/n}})),a.facialTransformationMatrixes=a.facialTransformationMatrixes.map(v=>{ym.fromArray(v.data).decompose(cs,Mm,Hx);let g=-cs.z,[_,w]=p(e/2+cs.x*f/g,n/2-cs.y*f/g);return cs.x=(_-e/2)*g/f,cs.y=(n/2-w)*g/f,Vx.setFromAxisAngle(dT.copy(cs).normalize(),i),Mm.premultiply(Vx),ym.compose(cs,Mm,Hx),{...v,data:ym.toArray()}})}let o=a.faceLandmarks[0],l=Xx(o[33],o[263],e,n);return Wx=[o[6].x,o[6].y],Xu=qx(l,i),a}var Xx=(t,e,n,i)=>Math.atan2((e.y-t.y)*i,(e.x-t.x)*n),qx=(t,e)=>Math.abs(t)<(e?.22:.3)?0:!e||Math.abs(t-e)>.16?t:e,$x=-1,Yx=null,id=()=>($x!==Or&&($x=Or,Yx=hr.detectForVideo(yt,Or).landmarks[0]),Yx),ho=t=>(t.visibility??1)>.55,Fm=t=>{let e=Math.hypot(t[11].x-t[12].x,(t[11].y-t[12].y)*yt.height/yt.width),n={x:(t[7].x+t[8].x)/2,y:(t[7].y+t[8].y)/2},i=[0,2,5,7,8].reduce((r,s)=>[r[0]+t[s].x/5,r[1]+t[s].y/5],[0,0]);return{n:Br(t[0]),m:Br(n),c:Br({x:i[0],y:i[1]}),sh:e,off:(t[0].x-n.x)/e}},Ju=.3;function Zx(t){let e=hs[0];if(!hr||!et||!e.pos||t-Zu>YA)return!1;let n=id();if(!n||![0,2,5,11,12].every(_=>ho(n[_])))return!1;let i=Fm(n);if(gn!=="follow"&&gn!=="hold"||!et.go){let _=Rm(mn.setFromQuaternion(e.quat,"YXZ").y)>.15;et.go=_?{k:"m",at:i.m,sh:i.sh,pos:e.pos.clone()}:{k:"c",at:et.c,sh:et.sh,pos:et.pos},et.last=i.n,et.z=1,et.chase=0,et.o=[],et.since=t,et.h=[],e.fP.shake=e.fQ.shake=.6}let r=et.z+=(Ln(et.go.sh/i.sh,.8,1.15)-et.z)*.06;if(Math.hypot(i.n[0]-et.last[0],i.n[1]-et.last[1])>.22)return!1;let s=Math.tan(Jx/2*Math.PI/180);Ni.copy(et.go.pos).project(us),et.h.push(i[et.go.k]),et.h.length>5&&et.h.shift();let a=_=>et.h.map(w=>w[_]).sort((w,T)=>w-T)[et.h.length>>1],o=[a(0),a(1)],l=Ni.x+o[0]-et.go.at[0],c=Ni.y+o[1]-et.go.at[1],h=et.go.pos.z*r,[u,d]=e.fP.f([-s*us.aspect*l*100,-s*c*100],Dt);{let _=ft.w*e.scl.x*Dm*jt.size,w=u*h/100,T=d*h/100,E=e.pos.x*h/e.pos.z,A=e.pos.y*h/e.pos.z,M=Math.min(et.go.k==="m"?1:.4,Tm(Math.hypot(w-E,T-A)/_,et.go.k==="m"?.1:.08,et.go.k==="m"?1:.93));e.pos.set(E+(w-E)*M,A+(T-A)*M,h)}mn.setFromQuaternion(e.quat,"YXZ"),et.o.push(i.off),et.o.length>9&&et.o.shift();let f=Math.asin(Ln([...et.o].sort((_,w)=>_-w)[et.o.length>>1]/Ju,-.97,.97)),p=f-mn.y;et.chase=Math.abs(p)>.6&&(Math.abs(mn.y)<.6||Math.abs(f)<.35||f*mn.y<0)||et.chase>.35&&Math.abs(p)>.1?et.chase+Dt:0,et.chase>.35&&(mn.y+=p*Math.min(1,Dt/.3),e.quat.setFromEuler(mn)),e.far+=(Rm(mn.y)-e.far)*Math.min(1,Dt/.1),t-et.since>200&&(e.grow+=(1.1-.04*e.far-e.grow)*Math.min(1,Dt/.25)),ed(e,e.grow);let v=Pl(e);e.neck.visible=!1;let g=()=>n.slice(0,11).every(_=>Yu(v,Br(_)));return g()||(e.pos.set(-h*s*us.aspect*l,-h*s*c,h),e.grow=1.16,ed(e,e.grow),v=Pl(e)),e.eyes.forEach((_,w)=>{let T=_.material.uniforms,E=yt.width,A=yt.height,M=n[w?2:5],m=n[w?7:8],S=((m.x-M.x)*E*T.ow.value.x-(m.y-M.y)*A*T.ow.value.y)/T.n.value;T.c.value.set(M.x,1-M.y),T.nose.value.fill(9),T.edge.value=T.edge.value.map((I,R)=>Ln(S,0,.45)*(1-.35*Math.abs(R/(Xn-1)*2-1)**2)-.02)}),g()?(et.last=i.n,e.land=.5,e.fZ.set([e.pos.z]),e.fP.soft=0,e.zh=Math.abs(e.pos.z),e.fQ.set([e.quat.x,e.quat.y,e.quat.z,e.quat.w]),!0):!1}function pT(t){if(!t)return[];let e=t.faceLandmarks,n=r=>Math.hypot(r[234].x-r[454].x,r[234].y-r[454].y)+.02,i=t.facialTransformationMatrixes.map((r,s)=>s);if(i.length>1&&Math.hypot(e[0][1].x-e[1][1].x,e[0][1].y-e[1][1].y)<.6*Math.max(n(e[0]),n(e[1]))&&(i=[0]),i.length>1&&hs[0].pos){let r=i.map(s=>new F().setFromMatrixPosition(Em.fromArray(t.facialTransformationMatrixes[s].data)).multiply(new F(1,1,Im)).distanceTo(hs[0].pos));r[1]<r[0]&&(i=[1,0])}return i}var pn={size:0,at:-1e9,ratio:0};function mT(t,e,n){let i=t.facialTransformationMatrixes[e].data,r=t.faceLandmarks[e],s=1/Math.max(1,Math.abs(i[14])),a=n-pn.at,o=()=>(pn.size=s,pn.at=n,!0);if(!pn.size||a>2e4||a<200&&gn==="ok"&&s>pn.size*.88)return o();let l=hr&&id(),c=l&&ho(l[11])&&ho(l[12])?Fm(l).sh:0;if(gn==="hide"&&s>pn.size*.8)return o();if(c&&pn.ratio){let h=Br(l[0]),u=Br(r[1]);return a<3e3&&Math.hypot(h[0]-u[0],h[1]-u[1])>.35?!1:s>pn.size*.85?(pn.ratio+=(s/c-pn.ratio)*.1,o()):s/c<pn.ratio*.8?!1:o()}return s>pn.size*(a<3e3?.85:.7)?o():!1}var ly=!!qn.get("obs");function cy(t=gi,e=gi.videoWidth,n=gi.videoHeight,i=performance.now()){if(!e)return;let r=0,s=n;ly&&n>e*9/16&&(n=2*Math.floor(e*9/32)-2,r=(s-n)/2),(yt.width!==e||yt.height!==n)&&(yt.width=e,yt.height=n,co.setSize(e,n,!1),us.aspect=e/n,us.updateProjectionMatrix(),Qs.dispose()),Kx.drawImage(t,0,r,e,n,0,0,e,n),Or=Math.max(Or+1,i);let a;try{a=fT(Or)}catch(f){a=null,console.error(f)}Dt=Ln((i-Ux)/1e3,.008,.1),Ux=i;let o=pT(a);o.length&&!mT(a,o[0],i)&&(o=[]);let l=!1,c="ok";if(gn==="follow"&&o.length&&++Ox<(Am>2?10:et?.since&&i-et.since<600?3:6)){hs.forEach(p=>p.o.visible=!1);let f=Zu;Zx(i)&&(l=!0,c="follow",o=[]),Zu=f}else(!o.length||gn!=="follow")&&(Ox=0);let h=o.length,u=l;if(l=l||h>0,u||hs.forEach((f,p)=>{f.o.visible=!1,p<h?l=uT(f,o[p],a)&&l:(p||h)&&(f.pos=null)}),!u)if(l){if(Zu=i,et&&(et.go=null),hr&&sT++%6===0){let f=id();if(f&&h===1&&[0,11,12].every(p=>ho(f[p]))){let p=Fm(f),v=pn.size/p.sh;pn.ratio=pn.ratio?pn.ratio+(v-pn.ratio)*.05:v,et={...p,last:p.n,z:1,pos:hs[0].pos.clone()};{let g=mn.setFromQuaternion(hs[0].quat,"YXZ").y;Math.abs(g)>.35&&Math.abs(g)<1&&(Ju=Ln(Ju+(p.off/Math.sin(g)-Ju)*.1,.15,.6))}}else et=null}}else kx<2&&(gn==="ok"||gn==="follow"||gn==="hold"&&et?.go)&&(hs.forEach(f=>f.o.visible=!1),Zx(i)&&(l=!0,c="follow"));h&&(kx=h),Ku=l?Ku+1:0;let d=gn==="ok"||gn==="follow"||c==="follow"?1:i-ju<1500?2:$A;if(l&&Ku>=d?(Qs.needsUpdate=!0,co.render(Pm,us),ju=i,lo(c),vm.shown++):gn!=="off"&&gn!=="hide"&&i-ju<qA?(lo("hold"),vm.held++):(nd(),lo("hide"),vm.hidden++,et=null),Wu++,i-_m>1e3&&(Bx=Wu*1e3/(i-_m),Wu=0,_m=i,Ft("fps").textContent=Bx.toFixed(0)+" fps"),window.__m&&Wu%3===0){let f=window.__m,p=v=>v.toFixed(3);Ft("num").textContent=`bibir ${p(f[0])} (tutup ${p(f[1])})  rahang ${p(f[2])} (tutup ${p(f[3])})  tunduk ${p(f[4])}  gaya mulut ${f[9]}  kening ${p(f[5])} ${p(f[6])} ${p(f[7])} beza ${p(f[11])} ${p(f[12])} ${p(f[8])} gaya ${f[10]}`}}var Cm=0;function td(){Cm=performance.now(),cy(),gi.requestVideoFrameCallback?gi.requestVideoFrameCallback(td):requestAnimationFrame(td)}qn.get("test")||setInterval(()=>{(gn==="ok"||gn==="follow")&&performance.now()-ju>3e3&&(nd(),lo("hide"))},500);async function hy(){let t=(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind==="videoinput");Ft("dev").innerHTML="",t.forEach((e,n)=>{let i=document.createElement("option");i.value=e.deviceId,i.textContent=e.label||"Kamera "+(n+1),Ft("dev").append(i)})}async function Um(t){gi.srcObject?.getTracks().forEach(e=>e.stop()),nd(),Ku=0,lo("hide"),pn.size=pn.ratio=0,gi.srcObject=await navigator.mediaDevices.getUserMedia({audio:!1,video:{deviceId:t?{exact:t}:void 0,width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}}}),await gi.play()}var Om=()=>{jx.style.transform=jt.mirror?"scaleX(-1)":"",Ll.value=jt.mirror?-1:1,Ft("eyes").textContent=jt.eyes==="real"?"Mata: sebenar":"Mata: lukisan",Ft("mir").textContent=jt.mirror?"Mirror: ON":"Mirror: OFF"};Ft("eyes").onclick=()=>{jt.eyes=jt.eyes==="real"?"drawn":"real",Om()};Ft("mir").onclick=()=>{jt.mirror=!jt.mirror,Om()};Ft("size").oninput=t=>jt.size=+t.target.value;Ft("size").value=jt.size;Ft("mouth").oninput=t=>jt.mouth=+t.target.value;Ft("mouth").value=jt.mouth;Ft("dev").onchange=t=>Um(t.target.value).catch(uy);addEventListener("keydown",t=>{(t.key==="h"||t.key==="H")&&document.body.classList.toggle("clean")});var uy=t=>{Ft("msg").textContent="Tak jadi: "+(t.name==="NotReadableError"?"kamera tengah dipakai app lain. Tutup OBS dan Studio dulu.":t.name==="NotAllowedError"?"kamera belum dibenarkan. Tekan ikon kamera kat address bar.":t.message)},Bm=async()=>{let t=await es.forVisionTasks("."),e=i=>vt.createFromOptions(t,{baseOptions:{modelAssetPath:"face_landmarker.task",delegate:i},runningMode:"VIDEO",numFaces:2,outputFaceBlendshapes:!0,outputFacialTransformationMatrixes:!0,minFaceDetectionConfidence:.5,minFacePresenceConfidence:.4,minTrackingConfidence:.4}),n=i=>Pn.createFromOptions(t,{baseOptions:{modelAssetPath:"pose.task",delegate:i},runningMode:"VIDEO",numPoses:1});try{hr=await n(qn.get("cpu")?"CPU":"GPU")}catch{try{hr=await n("CPU")}catch{hr=null}}try{return await e(qn.get("cpu")?"CPU":"GPU")}catch{return e("CPU")}};qn.get("test")&&(window.__load=async()=>{ea=await Bm(),Ft("start").style.display="none",gn="hide"},window.__dbg=t=>{Kx.drawImage(t,0,0),Or++;let e=ea.detectForVideo(yt,Or),n=hr&&hr.detectForVideo(yt,Or).landmarks[0];return JSON.stringify({faces:e.faceLandmarks.length,pose:n?[0,2,5,7,8,11,12].map(i=>[+n[i].x.toFixed(2),+n[i].y.toFixed(2),+(n[i].visibility??-1).toFixed(2)]):null})},window.__step=(t,e)=>(cy(t,t.width,t.height,e),gn));Ft("go").onclick=async()=>{Ft("go").disabled=!0,Ft("msg").textContent="Tengah sediakan filter...";try{ea||(ea=await Bm()),await Um(),await hy(),Ft("start").style.display="none",td()}catch(t){uy(t),Ft("go").disabled=!1}};Om();if(ly){document.body.classList.add("obs","clean");let t=s=>/obs.*virtual/i.test(s||""),e=s=>new Promise(a=>setTimeout(a,s)),n=s=>{Ft("num").textContent=s},i=async()=>(await navigator.mediaDevices.enumerateDevices()).filter(s=>s.kind==="videoinput"),r=async()=>{let s=await i();s.length&&!s.some(o=>o.label)&&((await navigator.mediaDevices.getUserMedia({video:!0})).getTracks().forEach(o=>o.stop()),s=await i());let a=s.find(o=>t(o.label));if(!a)throw Error("OBS Virtual Camera tak jumpa");if(await Um(a.deviceId),!t(gi.srcObject.getVideoTracks()[0]?.label))throw gi.srcObject.getTracks().forEach(o=>o.stop()),gi.srcObject=null,Error("kamera salah");await hy(),Ft("dev").value=a.deviceId};(async()=>{let s=!1;for(;;){try{ea||(n("Tengah sediakan filter..."),ea=await Bm());let a=gi.srcObject?.getVideoTracks()[0];(!a||a.readyState!=="live"||performance.now()-Cm>6e3)&&(await r(),Cm=performance.now(),s||(s=!0,td()))}catch(a){nd(),lo("hide"),n(a.message||String(a))}await e(2e3)}})()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
